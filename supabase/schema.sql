-- Story Wars MVP schema — run in Supabase SQL editor
-- Link app users to auth.users

CREATE TABLE public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  phone TEXT UNIQUE,
  display_name TEXT NOT NULL DEFAULT 'Member',
  avatar_url TEXT,
  timezone TEXT,
  sms_opted_out BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE public.groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_by UUID REFERENCES public.users(id),
  invite_code TEXT UNIQUE NOT NULL,
  timezone TEXT DEFAULT 'America/New_York',
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'plus', 'family')),
  subscription_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE public.group_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID REFERENCES public.groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member' CHECK (role IN ('owner', 'member')),
  joined_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(group_id, user_id)
);

CREATE TABLE public.prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text TEXT NOT NULL,
  week_number INT,
  occasion_tag TEXT,
  is_onboarding BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE public.rounds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID REFERENCES public.groups(id) ON DELETE CASCADE,
  prompt_id UUID REFERENCES public.prompts(id),
  prompt_opens_at TIMESTAMPTZ NOT NULL,
  submissions_close_at TIMESTAMPTZ NOT NULL,
  reveal_at TIMESTAMPTZ NOT NULL,
  status TEXT DEFAULT 'open' CHECK (status IN ('upcoming', 'open', 'closed', 'revealed')),
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE public.stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  round_id UUID REFERENCES public.rounds(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id),
  audio_url TEXT NOT NULL,
  audio_duration_seconds INT,
  original_mime_type TEXT,
  is_revealed BOOLEAN DEFAULT false,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(round_id, user_id)
);

CREATE TABLE public.reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  story_id UUID REFERENCES public.stories(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id),
  emoji TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(story_id, user_id, emoji)
);

CREATE TABLE public.gifts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_user_id UUID REFERENCES public.users(id),
  buyer_email TEXT,
  group_id UUID REFERENCES public.groups(id),
  stripe_payment_intent_id TEXT UNIQUE,
  stripe_checkout_session_id TEXT UNIQUE,
  voice_message_url TEXT,
  redeemed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE public.notification_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES public.users(id),
  channel TEXT CHECK (channel IN ('sms', 'email')),
  type TEXT,
  sent_at TIMESTAMPTZ DEFAULT now(),
  status TEXT
);

CREATE INDEX idx_group_members_user ON public.group_members(user_id);
CREATE INDEX idx_group_members_group ON public.group_members(group_id);
CREATE INDEX idx_rounds_group ON public.rounds(group_id);
CREATE INDEX idx_stories_round ON public.stories(round_id);
CREATE INDEX idx_groups_invite ON public.groups(invite_code);

-- New auth user → public.users
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, display_name)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'display_name', split_part(COALESCE(NEW.email, 'member'), '@', 1))
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Seed curated onboarding prompts (weeks 1–8)
INSERT INTO public.prompts (text, week_number, occasion_tag, is_onboarding) VALUES
('Tell us about a time something went completely wrong but you couldn''t stop laughing.', 1, 'general', true),
('Tell us something about yourself that would genuinely surprise the people in this group.', 2, 'general', true),
('Tell us about a moment that changed how you see the world — or someone in it.', 3, 'general', true),
('Tell us about a memory that involves at least one other person in this group.', 4, 'general', true),
('Tell us about a small ritual or habit that quietly makes your life better.', 5, 'general', true),
('Tell us about a place that feels like home — even if it isn''t where you live.', 6, 'general', true),
('Tell us about a song, book, or film that stuck with you and why.', 7, 'general', true),
('Tell us what you hope this group remembers about this year when you look back.', 8, 'general', true);

-- Backfill public.users for accounts that existed before this migration (trigger only runs on new signups)
INSERT INTO public.users (id, email, display_name)
SELECT
  id,
  email,
  COALESCE(raw_user_meta_data->>'display_name', split_part(COALESCE(email, 'member'), '@', 1))
FROM auth.users
ON CONFLICT (id) DO NOTHING;

-- Storage: create buckets in Dashboard → Storage (audio = private, avatars = public)
-- RLS: API routes use service role for uploads; optional policies for signed URLs later.
