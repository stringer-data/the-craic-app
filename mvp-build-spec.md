# Story Wars — MVP Build Spec
**Version:** 1.1 (Mobile Web first; native later)
**Date:** 2026-03-31
**Purpose:** Everything needed to build Phase 2 MVP in Cursor. Phase 1 (manual WhatsApp pilot) must run first. This spec is written assuming the pilot has validated the core loop.

---

## Architecture Decision: Mobile Web First

**Ship a mobile-optimised Progressive Web App (PWA).** Build for mobile browser, not the App Store. Move to native in Phase 4 once the core loop is proven.

**Why mobile web first:**

| Benefit | Detail |
|---------|--------|
| No install friction | Organiser sends a link. Family opens it in Safari or Chrome. No App Store. The 68-year-old dad is in the product in 30 seconds. |
| Ship updates instantly | No App Store review delay. Fix a bug, push to Vercel, everyone has it in seconds. |
| Faster to build | No Expo configuration, no native build toolchain, no TestFlight. One codebase, one deploy target. |
| Gift flow is already web | The gift landing page was always going to be a web page. Now the whole product is. |
| Lower v1 cost | No Apple Developer account, no Google Play Console, no native build infrastructure. |

**What you give up temporarily:**

| Trade-off | Mitigation |
|-----------|------------|
| Push notifications unreliable on iOS Safari (unless PWA is installed) | Use SMS (Twilio) as primary notification channel in v1 |
| No lock-screen audio player | Acceptable for v1 — users tap into the app to play |
| Slightly more friction to "install" than a native app | Show a tasteful "Add to Home Screen" nudge after first submission; don't gate anything on it |
| No haptic feedback | Not load-bearing for v1 |

**The migration path is clean.** The entire backend (Supabase, API routes, data models) is identical between mobile web and native. Phase 4 is a UI rebuild in React Native that consumes the same API. Nothing in the backend needs to change.

---

## What You Are Building

A mobile-first web app that:
1. Sends an SMS prompt to a small private group every Friday
2. Lets every member tap a link, record a short voice response in their mobile browser, and submit by Sunday
3. Drops a sequential reveal Monday morning — stories play one by one, names reveal after each
4. Archives every story permanently for paid subscribers

The product is not a social network. It is a weekly ritual for people who already know and love each other.

---

## What You Are NOT Building in v1

Cut these completely. Do not scope them, do not scaffold them, do not leave "hooks" for them.

| Cut | Why |
|-----|-----|
| Native app (iOS / Android) | Phase 4 — prove the loop in mobile web first |
| Voting / blind voting | Unproven; test the reveal format first |
| Waveform UI | Premature production layer; validate the sequential format first |
| Countdown / simultaneous name reveal | Add the cinematic layer after the reveal format is proven |
| Weekly awards (Top Storyteller, Most Engaged) | High churn risk when participation is uneven |
| Points → book pipeline | Book doesn't exist; decouple the points mechanic |
| Occasion Engine Tier 2 and Tier 3 | Tier 2 needs event triggers; Tier 3 needs Year 1 of history |
| Custom prompts | Curated prompts are better in v1 |
| Photo attachments | Voice only in v1 |
| Text fallback submissions | Voice only; if someone can't record, they are a Listener |
| Cross-group profile or discovery | Never — privacy isolation is a design principle |
| Printed book add-on | Year 2+ product |
| Web Push notifications | Unreliable on iOS without PWA install; use SMS in v1 |

---

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | Next.js 14 (App Router) | React, SSR for marketing/landing pages, API routes for backend, Vercel deploys in seconds |
| Styling | Tailwind CSS | Fast, mobile-first, no CSS files to manage |
| Database + Auth + Storage | Supabase | Postgres + magic link auth + audio file storage in one; same stack survives the native migration |
| Audio recording | MediaRecorder API (browser-native) | No dependencies; works in Safari 14.5+ and Chrome; handle format differences server-side |
| Audio playback | HTML5 `<audio>` + custom UI | Simple, reliable, works everywhere |
| Notifications | Twilio SMS | Reaches everyone regardless of phone type or browser; the 68-year-old dad gets a text |
| Email | Resend | Transactional emails (magic links, invite notifications, expiry warnings) |
| Payments | Stripe | Gift SKU + annual subscription |
| Hosting | Vercel | One-command deploy, free tier, automatic preview URLs for every branch |
| Cron jobs | Vercel Cron (or Inngest for complex flows) | Runs Friday/Sunday/Monday jobs without a separate server |

### Keep it simple
- No separate CMS for prompts — manage via Supabase Studio directly
- No AI features in v1
- No separate backend service — Next.js API routes handle everything
- One Supabase project, one Vercel project, one Twilio account

---

## Audio Recording — Web-Specific Notes

This is the most important technical decision in the mobile web build. Read carefully.

### Recording
```javascript
// Use MediaRecorder API directly — no libraries needed
const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
const recorder = new MediaRecorder(stream)
const chunks = []
recorder.ondataavailable = (e) => chunks.push(e.data)
recorder.onstop = () => {
  const blob = new Blob(chunks, { type: recorder.mimeType })
  // Upload blob to Supabase Storage
}
recorder.start()
```

### Format differences — handle on upload
```
iOS Safari  → outputs audio/mp4 (AAC codec) — good quality, reasonable file size
Android Chrome → outputs audio/webm (Opus codec) — good quality, smaller files
Desktop Chrome/Firefox → audio/webm

On the server (Next.js API route), run ffmpeg to normalise all uploads to audio/m4a.
Use fluent-ffmpeg on the server or run ffmpeg in a Vercel serverless function.
Store only the normalised .m4a file in Supabase Storage.
```

### iOS Safari quirks
- **Microphone permission must be triggered by a user gesture** (tap). Never call `getUserMedia` on page load. Show a "Tap to record" button first.
- **Test on a real iPhone**, not just the simulator. iOS Safari's WebKit has subtle audio bugs the simulator won't surface.
- **Silent mode**: if the iPhone is on silent, playback will still work (it uses the media audio channel, not the ringer channel) — but confirm this in testing.

### Recording screen UX for v1
```
State 1 — Idle:
  Large circular button: "Tap to record"
  Prompt text at top

State 2 — Recording:
  Button turns red, pulses
  Timer counting up (mm:ss)
  "Tap to stop"

State 3 — Preview:
  Playback bar (HTML5 audio)
  "Submit story" (primary CTA)
  "Record again" (secondary)

State 4 — Submitted:
  "Your story is in ✓"
  "Reveal drops Monday morning"
```

---

## Data Models

```sql
-- Users
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE,
  phone TEXT UNIQUE,               -- for SMS; at least one of email/phone required
  display_name TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Groups
CREATE TABLE groups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  created_by UUID REFERENCES users(id),
  invite_code TEXT UNIQUE NOT NULL,   -- 6-char alphanumeric
  timezone TEXT DEFAULT 'UTC',        -- e.g. 'America/New_York'
  subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'plus', 'family')),
  subscription_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Group membership
CREATE TABLE group_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  role TEXT DEFAULT 'member' CHECK (role IN ('owner', 'member')),
  joined_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(group_id, user_id)
);

-- Prompts
CREATE TABLE prompts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  text TEXT NOT NULL,
  week_number INT,                -- for curated onboarding arc (1–8)
  occasion_tag TEXT,              -- 'christmas', 'birthday', 'general', etc.
  is_onboarding BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Weekly rounds (one per group per week)
CREATE TABLE rounds (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  prompt_id UUID REFERENCES prompts(id),
  prompt_opens_at TIMESTAMPTZ NOT NULL,      -- Friday 9am group local time
  submissions_close_at TIMESTAMPTZ NOT NULL, -- Sunday 11:59pm
  reveal_at TIMESTAMPTZ NOT NULL,            -- Monday 8am
  status TEXT DEFAULT 'open' CHECK (status IN ('upcoming', 'open', 'closed', 'revealed')),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Stories (voice submissions)
CREATE TABLE stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  round_id UUID REFERENCES rounds(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  audio_url TEXT NOT NULL,            -- Supabase Storage URL (.m4a, normalised)
  audio_duration_seconds INT,
  original_mime_type TEXT,            -- log what the browser sent before normalisation
  is_revealed BOOLEAN DEFAULT false,  -- flipped true at reveal_at
  expires_at TIMESTAMPTZ,             -- null for paid; set to reveal_at + 30 days for free
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Reactions (emoji only in v1)
CREATE TABLE reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  story_id UUID REFERENCES stories(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  emoji TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(story_id, user_id, emoji)
);

-- Gift purchases
CREATE TABLE gifts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_user_id UUID REFERENCES users(id),
  group_id UUID REFERENCES groups(id),
  stripe_payment_intent_id TEXT UNIQUE,
  voice_message_url TEXT,            -- buyer's recorded voice intro (.m4a)
  redeemed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- SMS / contact log (for notification auditing)
CREATE TABLE notification_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  channel TEXT CHECK (channel IN ('sms', 'email')),
  type TEXT,                         -- 'friday_prompt', 'sunday_close', 'monday_reveal', etc.
  sent_at TIMESTAMPTZ DEFAULT now(),
  status TEXT                        -- 'sent', 'failed', 'delivered'
);
```

---

## Core User Flows

### Flow 1 — Family Organizer Creates a Group

```
1. Organiser visits storywars.app in mobile browser
2. Signs up: enters email + name → magic link sent → taps link → signed in
3. Optionally adds phone number for SMS notifications (recommended, not required)
4. "Start a group" → enters group name → sets group timezone
5. App generates a 6-character invite code + shareable link
   e.g. storywars.app/join/ABC123
6. ONE TAP to share via the native share sheet (navigator.share API)
   — this drops the link straight into iMessage, WhatsApp, email, whatever they use
7. Organiser sees group home screen with first prompt queued + member count (1)
```

**Key design rule:** Step 6 uses the browser's native share sheet via `navigator.share()`. Do not build a custom share UI. One tap, native sheet, done.

---

### Flow 2 — Member Joins Group

```
1. Member receives invite link via SMS or iMessage from organiser
2. Taps link → opens storywars.app/join/ABC123 in mobile browser
   (no App Store, no download, immediate)
3. Enters name + email (or phone) → magic link → signed in
4. If a gift voice message exists: it plays automatically before anything else
5. Current prompt is visible with "Record your story" CTA
6. Optional: "Add to Home Screen" nudge shown after first submission
   (never shown on first visit — earn it)
```

**Key design rule:** Zero friction to join. No account required to see the invite page. Account required only when they tap "Record."

---

### Flow 3 — Weekly Submission (Friday → Sunday)

```
Friday ~9am (group's local timezone):
  → SMS: "Story Wars: This week's prompt is ready. [link]"
  → Email (if no phone): subject "This week's prompt" with link

Member taps link → recording screen loads immediately (deep link to the round)
  → Prompt text at top
  → "Tap to record" button
  → Records, previews, submits
  → Confirmation screen: "Your story is in ✓ — Reveal drops Monday morning"

Saturday 6pm (non-submitters only):
  → SMS: "There's still time to share your story this week. [link]"

Sunday 5pm (non-submitters only):
  → SMS: "Stories close tonight. One tap to record yours. [link]"

Sunday 11:59pm:
  → Cron job closes all open rounds
  → Round status → 'closed'
```

**SMS copy rule:** Never mention the group name. "Story Wars: [message]" prefix on all outbound SMS. Links are always deep links to the specific round or screen.

---

### Flow 4 — Monday Reveal

```
Monday ~8am (group's local timezone):
  → SMS to all group members: "Story Wars: This week's stories are in. [link]"
  → Link goes directly to the reveal screen

Reveal screen:
  → Stories in random order, names hidden ("Member 1", "Member 2", etc.)
  → Tap first card → audio plays inline (HTML5 audio, full-width player)
  → After audio ends → name + avatar fades in
  → "Next story" button → plays next, reveals next name
  → After all stories: emoji reaction tray unlocks on each story
  → Subtle "Add to Home Screen" nudge if not already installed

Stories move to Archive (or expire in 30 days for free tier)
```

**No page reload required between stories.** This is a client-side React flow — preload the next audio file while the current one plays so there's no gap.

---

### Flow 5 — Gift Purchase Flow

```
Landing page: storywars.app/gift
  → Headline: "Give your family a year of Story Wars — $49"
  → Stripe Checkout (one click)
  → On success: redirect to storywars.app/gift/[giftId]/record

Record your voice message page:
  → "Record a message for your family — tell them why you started this"
  → Same recording UI as the main app (MediaRecorder)
  → 60 second max
  → Submit → stored in Supabase Storage

Set up the group:
  → Enter group name
  → Enter family member emails or phone numbers (comma-separated)
  → "Send invitations" button

Invitations sent:
  → SMS/email: "Someone who loves you started something for your family. [link]"
  → On first open: buyer's voice message plays before anything else
  → Group subscription set to 'plus' for 12 months

Backend:
  → Stripe webhook: payment_intent.succeeded → create group + gift record
  → At 11 months: email buyer AND group owner about renewal
```

**This entire flow is a web flow.** No app required to buy, record, or invite. The gift buyer may never install the app — that's fine.

---

### Flow 6 — Curated Onboarding Arc (Content, Not Code)

Every new group's first 8 prompts are drawn from a curated sequence via `is_onboarding = true` and `week_number` on the prompts table. No extra code — just a query: "give me the onboarding prompt for week N."

```
Week 1: Laughter / low barrier
  "Tell us about a time something went completely wrong but you couldn't stop laughing."

Week 2: Surprising personal revelation
  "Tell us something about yourself that would genuinely surprise the people in this group."

Week 3: Emotional depth
  "Tell us about a moment that changed how you see the world — or someone in it."

Week 4: Group connection
  "Tell us about a memory that involves at least one other person in this group."

Weeks 5–8: Highest-performing general prompts (from pilot data)
```

**Track every prompt** against submission rate, average audio duration, and reaction count. The sequence above is a hypothesis. Update it after 4 weeks of real data.

---

## Page / Route Structure

```
/ (marketing home)
/join/[code]         Group invite landing (no auth required to view)
/gift                Gift purchase landing page
/gift/[id]/record    Post-purchase voice message recorder
/gift/[id]/invite    Send family invitations

/app                 Auth-protected shell (client-side routing below)
/app/home            Group home — current prompt, submission CTA
/app/record/[roundId] Recording screen
/app/reveal/[roundId] Monday reveal screen
/app/archive         Past rounds list
/app/archive/[roundId] Single round stories (post-reveal)
/app/settings        Profile, notifications, subscription

/api/groups          Group CRUD
/api/rounds          Round management
/api/stories         Story upload + retrieval
/api/reactions       Emoji reactions
/api/gifts           Gift creation + voice upload
/api/webhooks/stripe Stripe payment events
/api/cron/friday     Create rounds + send Friday SMS
/api/cron/saturday   Saturday reminder SMS
/api/cron/sunday     Sunday close reminder + close rounds
/api/cron/monday     Reveal rounds + send Monday SMS
/api/cron/daily      Story expiry warnings + deletions
```

---

## SMS Notification Schedule

All times are in the group's configured timezone. Never mention group names in SMS copy.

| When | Recipients | SMS Copy |
|------|------------|----------|
| Friday 9am | All members | `Story Wars: This week's prompt is waiting. [link]` |
| Saturday 6pm | Non-submitters only | `Story Wars: There's still time to add your story this week. [link]` |
| Sunday 5pm | Non-submitters only | `Story Wars: Stories close tonight. Tap to record yours. [link]` |
| Monday 8am | All members | `Story Wars: This week's stories are ready. [link]` |
| 3 days before expiry | Story owner (free tier) | `Story Wars: One of your stories expires in 3 days. Upgrade to keep it. [link]` |

**SMS opt-out:** Include STOP instructions in all outbound SMS per Twilio/carrier requirements. Handle STOP replies by setting a `sms_opted_out = true` flag on the user and falling back to email.

---

## API Routes (Next.js)

```
// Auth — handled by Supabase (magic link + session cookies)

// Groups
POST   /api/groups                  Create group
GET    /api/groups/[id]             Get group + members
POST   /api/groups/[id]/join        Join via invite code
GET    /api/groups/[id]/members     List members

// Rounds
GET    /api/groups/[id]/round/current   Active round for group
GET    /api/groups/[id]/rounds          All rounds (archive list)
GET    /api/rounds/[id]                 Round details

// Stories
POST   /api/rounds/[id]/stories         Upload story (multipart/form-data audio blob)
GET    /api/rounds/[id]/stories/mine    User's own submission this round
GET    /api/rounds/[id]/reveal          All revealed stories (only returns data after reveal_at)

// Reactions
POST   /api/stories/[id]/reactions      Add emoji
DELETE /api/stories/[id]/reactions/[emoji] Remove emoji

// Gifts
POST   /api/gifts                       Create gift after Stripe payment
POST   /api/gifts/[id]/voice            Upload buyer voice message
GET    /api/gifts/[id]                  Gift status

// Webhooks
POST   /api/webhooks/stripe             payment_intent.succeeded

// Cron (called by Vercel Cron — protected by CRON_SECRET env var)
GET    /api/cron/friday
GET    /api/cron/saturday
GET    /api/cron/sunday-reminder
GET    /api/cron/sunday-close
GET    /api/cron/monday
GET    /api/cron/daily-expiry
```

---

## Cron Jobs (Vercel Cron)

Add to `vercel.json`:

```json
{
  "crons": [
    { "path": "/api/cron/friday",           "schedule": "0 14 * * 5"  },
    { "path": "/api/cron/saturday",         "schedule": "0 23 * * 6"  },
    { "path": "/api/cron/sunday-reminder",  "schedule": "0 22 * * 0"  },
    { "path": "/api/cron/sunday-close",     "schedule": "59 23 * * 0" },
    { "path": "/api/cron/monday",           "schedule": "0 13 * * 1"  },
    { "path": "/api/cron/daily-expiry",     "schedule": "0 14 * * *"  }
  ]
}
```

These run in UTC — the times above approximate 9am Eastern for v1. In v1 all groups run on a single schedule. Per-group timezone support (convert 9am local to UTC per group) is Phase 3.

---

## Subscription Logic

Store subscription at the **group level**, not the user level. One paying member unlocks the archive for everyone in the group.

```
Free:
  - 1 group
  - Stories expire 30 days after reveal_at
  - Core loop: prompt, record, reveal, emoji reactions

Plus ($4.99/month or $49/year):
  - Unlimited groups
  - Permanent archive
  - Group-level: one Plus member covers all group members

Gift SKU ($49 one-time):
  - Creates a Plus group for 12 months
  - Buyer's voice message plays for all joining members on first open
  - Renewal email to buyer AND group owner at month 11
```

---

## PWA Configuration

Add these to ship a proper installable PWA. This is a 30-minute task, do it on Day 1.

```json
// public/manifest.json
{
  "name": "Story Wars",
  "short_name": "Story Wars",
  "start_url": "/app/home",
  "display": "standalone",
  "background_color": "#000000",
  "theme_color": "#000000",
  "icons": [
    { "src": "/icon-192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/icon-512.png", "sizes": "512x512", "type": "image/png" }
  ]
}
```

```html
<!-- in app/layout.tsx <head> -->
<link rel="manifest" href="/manifest.json" />
<meta name="theme-color" content="#000000" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
```

**"Add to Home Screen" nudge:** Show it once, after the user has submitted their first story. Not on first visit. Not as a modal. A small dismissible banner at the bottom of the confirmation screen.

---

## Listener Role — Design Rules

These are product design decisions, not engineering features. Apply them everywhere.

- **Never send "you haven't submitted" SMS.** Copy is always warm and invitational.
- **Emoji reactions earn engagement.** Non-submitters still matter. The home screen should feel alive to a Listener (recent reactions, countdown to reveal).
- **The home screen is useful to a Listener.** Show the current prompt + recent reactions + reveal countdown — not a blank state with "no submission yet."
- **No participation labels in the UI.** There is no "Listener badge." The role is a design philosophy, not a UI element.
- **The reveal is worth opening even if you didn't submit.** Design the reveal screen for the audience, not just the participants.

---

## Privacy Isolation Rules

Enforce these in code.

- **No cross-group profile.** User identity in Group A is never surfaced in Group B.
- **No group count visible anywhere.** The UI never shows how many groups a user is in.
- **SMS copy never names the group.** "Story Wars: [message]" works for all groups a user belongs to.
- **Group switching is deliberate.** A group list exists but the app never volunteers it.

---

## Analytics — Instrument From Day 1

Use PostHog (self-hosted or cloud — cheapest at early stage). Do not defer this.

```javascript
// Events to capture

posthog.capture('group_created',          { group_id, created_by })
posthog.capture('member_joined',          { group_id, user_id, via })
  // via: 'invite_link' | 'gift' | 'direct'

posthog.capture('recording_started',      { round_id, group_id, user_id })
posthog.capture('recording_abandoned',    { round_id, group_id, user_id, seconds_recorded })
posthog.capture('story_submitted',        { round_id, group_id, user_id, duration_seconds })

posthog.capture('reveal_opened',          { round_id, group_id, user_id,
                                            minutes_since_reveal_dropped })
posthog.capture('story_played',           { story_id, round_id, group_id,
                                            listener_user_id, completed })
posthog.capture('reaction_added',         { story_id, round_id, group_id, emoji })

posthog.capture('gift_purchased',         { gift_id, buyer_user_id })
posthog.capture('gift_voice_recorded',    { gift_id })
posthog.capture('gift_member_activated',  { gift_id, new_user_id })

posthog.capture('subscription_started',  { group_id, tier,
                                           source }) // 'expiry_warning' | 'gift_renewal' | 'organic'

posthog.capture('pwa_installed',          { user_id })
posthog.capture('sms_opted_out',          { user_id })
```

**Weekly health dashboard — review every Monday:**

| Metric | Target | Kill signal |
|--------|--------|-------------|
| Submission rate (stories / members per round) | ≥70% | <50% |
| Week 3 submission rate vs. Week 1 | No drop | >15% drop |
| Reveal open rate | ≥70% | <50% |
| Time-to-reveal-open | ≤4hr after Monday drop | Passively discovered hours later |
| 8-week group survival | ≥60% | <40% |
| Recording abandonment rate | <30% | >50% |
| Gift voice message completion | ≥70% of buyers | <50% |
| Gift member activation (within 1 week) | ≥60% | <40% |

---

## 90-Day Build Phases

### Phase 1 — Manual Pilot (Run before writing code)
**Goal:** 10 families complete 3 weeks via WhatsApp

Run the whole thing manually — send prompts, collect replies, stitch the reveal. Exit criteria: 3+ groups at 70%+ submission rate in Week 3, one "I didn't know that about you" moment documented, one unsolicited "can I pay for this?"

### Phase 2 — Mobile Web MVP (This spec)
**Goal:** 50 active groups on the real app

Build: prompt delivery via SMS, voice recording (MediaRecorder), sequential reveal, family organiser onboarding, group invite via share sheet, curated onboarding arc, Listener role UX, gift flow (landing page + Stripe + voice recorder), basic archive.

Timeline: **4–5 weeks to live on Vercel.** No App Store, no review, no waiting.

### Phase 3 — Scale Prep
**Goal:** Ready for November/December gift season

- Per-group timezone support (convert cron times to local)
- Occasion Engine Tier 1 (holiday content calendar)
- Full comment system (text + voice, 80% listen-through gate)
- In-app gift purchase flow (no more separate web page)
- Blind voting experiment (A/B test one group with voting vs. one without)
- SMS → Web Push migration for users who install the PWA
- Performance pass (audio preloading, offline support via service worker)

### Phase 4 — Native App
**Goal:** App Store presence; native audio controls; haptics

**What migrates automatically (zero rewrite):**
- Entire Supabase backend (DB, auth, storage)
- All API routes → consumed identically by React Native fetch calls
- Business logic, subscription model, cron jobs

**What gets rebuilt in React Native:**
- All screens and UI components (~6–8 weeks of focused work)
- Audio recording: `expo-av` replaces MediaRecorder
- Audio playback: `expo-av` replaces HTML5 audio (gains lock-screen player)
- Notifications: Expo Push replaces Twilio SMS (cheaper at scale)
- Share sheet: `expo-sharing` replaces `navigator.share`
- PWA manifest: replaced by `app.json` / `eas.json`

**The native app is a UI port, not a product rebuild.** The product has already been validated on web.

---

## Open Questions to Resolve Before Building

1. **Minimum viable group size.** Hypothesis: 4 members. Test in the pilot. Build a soft gate — onboarding asks the organiser to invite at least 3 more people before the first round starts.

2. **Timezone handling in v1.** All groups run on a single UTC-based schedule in v1 (approximate 9am Eastern). Capture the user's detected timezone at sign-up and store it — even if you don't use it yet. The data is free to collect and expensive to not have.

3. **What happens when a group member dies.** Policy decision: archived stories of deceased members are preserved permanently regardless of subscription tier, and never deleted even if the group's subscription lapses. Decide and document this before launch. It will come up.

4. **Subscription renewal for gifted groups.** Email buyer AND group owner at month 11. Both. Wire this in from the start — do not build it as an afterthought.

5. **Minimum submission threshold for reveal.** If only 1 person submits, run the reveal anyway with copy: "Only one story this week — sometimes that's the one that matters most." Never shame the group.

6. **ffmpeg on Vercel.** Vercel serverless functions have a 50MB limit on the deployment bundle. `fluent-ffmpeg` + ffmpeg binary may exceed this. Two options: (a) use `@ffmpeg/ffmpeg` (WebAssembly, runs in the function), or (b) use a lightweight external service like Cloudflare Workers with ffmpeg.wasm, or (c) store both formats and serve based on `Accept` header. Decide before starting the audio upload route.

---

## First Day in Cursor — Where to Start

```bash
# 1. Create Next.js project
npx create-next-app@latest story-wars \
  --typescript --tailwind --app --src-dir --import-alias "@/*"

# 2. Install dependencies
npm install @supabase/supabase-js @supabase/ssr \
  stripe twilio resend \
  fluent-ffmpeg     # or @ffmpeg/ffmpeg for serverless

# 3. Set up Supabase
# - Create project at supabase.com
# - Run the SQL schema above in the Supabase SQL editor
# - Enable Email (magic link) auth provider
# - Create Storage bucket: 'audio' (private, with RLS)
# - Create Storage bucket: 'avatars' (public)

# 4. Environment variables (.env.local)
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
RESEND_API_KEY=
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=
CRON_SECRET=           # random string to protect cron routes
NEXT_PUBLIC_APP_URL=   # https://storywars.app (or Vercel preview URL)

# 5. Build in this order:
#   a. Supabase auth (magic link) + session middleware
#   b. Group creation + 6-char invite code generation
#   c. Join group via /join/[code] page
#   d. Voice recording screen (MediaRecorder — test on real iPhone early)
#   e. Audio upload API route (multipart → Supabase Storage, ffmpeg normalise)
#   f. Home screen (current prompt, submission state)
#   g. Reveal screen (sequential playback + name reveal)
#   h. Twilio SMS sending utility (wrap in a single sendSMS(to, body) function)
#   i. Cron routes (friday, sunday-close, monday)
#   j. Archive tab (list of past rounds)
#   k. Gift flow (Stripe Checkout → voice record → invite)
#   l. PWA manifest + meta tags

# 6. Deploy to Vercel
vercel --prod
# Add crons to vercel.json
# Set all env vars in Vercel dashboard
# Point domain → Vercel

# 7. Do NOT build:
#   - Admin dashboard (use Supabase Studio directly until 50+ active groups)
#   - Voting, awards, points
#   - The book
#   - Web Push notifications (SMS is enough in v1)
#   - Any AI features
```

---

*This spec is derived from: notes.md (idea-evaluation-2026-03-31.md) and story-wars-product-synopsis-v3.md (synopsis-evaluation-2026-03-31.md). Build only what is in Phase 2. Everything else is Phase 3 or later. The native app is Phase 4 — the backend survives the migration unchanged.*
