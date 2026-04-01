# Story Wars — Synopsis v3 Idea Evaluation
**Date:** 2026-03-31
**Source:** story-wars-product-synopsis-v3.md
**Agent pipeline version:** orchestration_agent.md + full stack

---

## Orchestration Agent — Pre-Run Note

This document is v3 of a product synopsis. It is well-written and detailed. **That is not the same as validated.** The Orchestration Agent's primary job here is to separate what has been designed from what has been proven. The risk in a v3 document is that polished language creates the illusion of progress. Many of these ideas are sophisticated on paper and completely untested in reality. The pipeline will not advance anything on the strength of good writing alone.

---

## Idea List

| # | Idea | Final Stage | Progression |
|---|------|-------------|-------------|
| A | Core Weekly Loop — Prompt + Blind Submission + Monday Reveal | Market Tested | Advance with caution → PM Agent |
| B | Cinematic Reveal Experience — Sequential produced reveal with blind attribution | Solution Challenged | Advance → PM Agent |
| C | The Listener Role — Three-tier participation model | Solution Challenged | Advance → PM Agent |
| D | The Occasion Engine — Three-tier occasion system (Hard / Soft / Manufactured) | Market Tested | Advance (phased) → PM Agent |
| E | The Gift Flow / Gift SKU — Voice-recorded gift invitation as primary acquisition | Validation Planned | Advance → PM Agent |
| F | The Archive as Moat — Time-compounding switching cost | Problem Framed | Hold — Year 2+ story |
| G | The 80% Listen-Through Comment Gate | Not Worth Pursuing | Stop — design decision, not an idea candidate |
| H | Group Privacy Isolation Design | Not Worth Pursuing | Stop — fold into positioning |
| I | Points → Printed Book Pipeline | Not Worth Pursuing | Stop — premature by at least 12 months |
| J | Curated 4-Week Onboarding Arc | Validation Planned | Advance → PM Agent |

**Ideas sent to PM Agent: A, B, C, D, E, J**

---
---

# IDEA A — Core Weekly Loop: Prompt + Blind Submission + Monday Reveal

## Idea State Object

```
id: IDEA-A
name: Core Weekly Loop — Prompt + Blind Submission + Monday Reveal
stage: Market Tested
source: synopsis-v3 > "How The Core Loop Works", "The Submission Format"
prior_evaluation: IDEA-001 in idea-evaluation-2026-03-31.md
progression: Advance with caution → PM Agent
agents_run: [Orchestration, Market Reality, Solution Critic, Validation Plan]
delta_from_notes: Blind voting added. Listener role formalized. Reveal is now explicitly
                  "produced sequential episode" not just a playback. These are meaningful
                  design upgrades from the notes version.
blocking_risks:
  - Core loop still unvalidated (no pilot run)
  - Blind voting adds a week of friction — does voting close Sunday still leave time?
  - "Stories expire after 30 days" free tier creates urgency — but only if people care about the stories
sent_to_pm: true
```

---

## Orchestration Agent

### Current stage
Market Tested

### What we know
The loop is now more defined than in the notes: Friday prompt → Sunday close + blind voting → Monday sequential reveal. The blind voting mechanic is new — stories are heard and voted on before attribution reveals. This is a genuine creative addition that the notes didn't have. The document is v3, suggesting multiple design passes. The product logic is coherent.

### Biggest unresolved risk
The loop has never run. Every word in this document was written before a single group completed a single week. The blind voting assumption is untested — does a family group vote when they can't see who submitted? Does voting feel necessary or tedious? The "Sunday close" creates a hard deadline that real people may routinely miss.

### Recommended next agent
Solution Critic → Validation Plan

### What I want those agents to answer
1. Is blind voting load-bearing or decorative? What does voting enable that listening alone doesn't?
2. What happens to the reveal experience when only 2 out of 8 group members submit? Does the mechanic hold?
3. Is the Sunday deadline a feature (creates urgency) or a churn driver (people miss it and feel guilty)?
4. Can this entire loop be tested manually in 2 weeks with zero code?
5. What is the minimum submission rate that makes Monday's reveal worth opening?

### Progression decision
Advance with caution

### Why
The loop is more defined and more thoughtful than the notes version. The blind voting addition is a smart design bet. But this is still entirely on paper. Nothing advances before the manual pilot validates Week 1 → Week 3 submission rate.

---

## Solution Critic Agent

### Problem vs solution
- **Problem:** Families don't record stories; no tool makes the act feel like a ritual worth repeating.
- **Proposed solution:** Weekly voice prompt with blind submission, group voting, and a produced sequential reveal.

### What feels overbuilt
The voting mechanic is the main question. Voting requires: (a) everyone submits before Sunday, (b) members have time to listen to all stories and vote before the Monday reveal, (c) the group is large enough that the vote feels meaningful. For a 5-person family group, voting may feel performative — everyone knows whose voice is whose. The blindness assumption depends on families having voices they genuinely can't identify, which is more true of extended groups than nuclear families.

The "comments unlock after 80% listen-through" is a strong design rule but adds a layer to v1 that hasn't been tested.

### Simplest plausible version
Friday prompt via push/SMS. Voice memo reply by Sunday. Monday morning, app plays everyone's recordings in random order, names reveal after each plays. No voting. Just listening and a reveal. That's the product. Test whether that alone is compelling before adding votes.

### Hidden assumptions
- Groups are large enough that blind voting is genuinely blind (≥6 members)
- Members have time to listen to 4–8 voice stories of unknown length AND vote before Monday morning
- The guessing game creates tension rather than feeling like a chore
- Sunday is the right close day (not Saturday, not weekday)
- Families will maintain weekly submission cadence through school breaks, vacations, illness

### What to cut from v1
- Voting (test the reveal first without it; add voting in Week 4+ if groups ask for it)
- 80% listen-through gate on comments (add after core loop is validated)
- Text fallback submission (voice only in v1; introduces too many format decisions)
- Photo attachments (add in Phase 2)

### Recommended v1
Push prompt Friday. Voice submission only, no time cap, window closes Sunday. Monday: app plays recordings sequentially, random order, names reveal after each plays. No voting. Simple emoji reactions available immediately. That's it. If groups come back week 2, it works.

### Verdict
Somewhat overbuilt

### Why
The core loop is strong. The voting layer adds complexity before proving the reveal alone is compelling. Remove it from v1 and add it as an experiment only if groups in the pilot start asking "but who voted for what?"

---

## Validation Plan Agent

### Core hypothesis
A weekly blind voice submission + Monday reveal creates a genuine group ritual that sustains itself past Week 3 without external incentives.

### Riskiest assumption
That the Monday reveal creates enough pull that members open the app Monday morning rather than passively discovering it hours later. The scorecard defines this as a signal ("Reveal is the best moment" = groups open the app Monday morning). It's the right question. It hasn't been tested.

### Fastest validation test
Identical to prior evaluation: Manual WhatsApp pilot, 3 families, 3 weeks. Friday voice prompt sent manually. Sunday close. Monday "reveal" = founder stitches recordings into a single voice note and posts it as a playlist. Watch whether people listen immediately or skip it.

**One key addition from v3:** The reveal in v1 of the pilot should be the sequential-play format, not just a dump of recordings. That means the founder manually orders the recordings, adds a 2-second pause between them, and posts as a single file. This tests whether the "produced episode" feeling matters.

### What to measure
- Submission rate Week 1 vs. Week 3 (primary)
- Time-to-open on the Monday reveal (do people listen Monday morning or Wednesday afternoon?)
- Does anyone ask "who told which story?" before the reveal (guessing game hypothesis)
- Emoji reactions per story (depth of engagement)
- Unprompted messages in the group after the reveal (organic discussion)
- Dropout timing (who leaves and when)

### Success criteria (from synopsis scorecard — using their own thresholds)
- 70%+ submission rate (synopsis says "Good Signal")
- Groups survive 8 weeks: 60%+ retention (synopsis says "Good Signal")
- Reveal is discovered Monday morning, not passively later

### Kill criteria
- Submission rate below 50% by Week 3
- Reveal generates no discussion or reaction
- Founding member (organizer) stops sending reminders to the group

### Time and effort
- **Time:** 3 weeks (extends to 8 for retention signal)
- **Code needed:** None
- **Manual effort:** ~2 hours/week per group

### Recommended next move
Run the pilot. 3 families. Start this week. Everything in v3 is a design document until a real family completes a real week.

---

## Final Progression Decision: **Advance with caution → PM Agent**

The loop is stronger and more thought-through than the notes version. The blind voting addition is worth testing but should be cut from v1 to isolate the reveal mechanic. Send to PM with explicit constraint: **scope to the pilot, not the full product.**

---
---

# IDEA B — Cinematic Reveal Experience

## Idea State Object

```
id: IDEA-B
name: Cinematic Reveal — Sequential produced reveal with blind attribution and countdown
stage: Solution Challenged
source: synopsis-v3 > "The Reveal Experience"
progression: Advance → PM Agent
agents_run: [Orchestration, Solution Critic, Brutal Friend]
blocking_risks:
  - Technically complex to build well (waveform, full-screen moment, countdown)
  - Emotional payoff is real but depends on sufficient submissions — thin groups break the effect
  - The "guessing game" only works if groups are large enough or mixed enough for genuine uncertainty
sent_to_pm: true
```

---

## Orchestration Agent

### Current stage
Solution Challenged

### What we know
The Monday reveal is designed as a produced sequential episode — not a list, not a feed. Full-screen moment for each story. Name placeholder. Waveform. Tap to play. Stories play one by one. After all play, a 3-2-1 countdown, and all names reveal simultaneously. The guessing game is built into the format. The archive is a library of episodes, not a feed of posts.

This is the most creatively differentiated idea in the entire document. No competitor does this. It's not a feature — it's the emotional product.

### Biggest unresolved risk
The experience depends entirely on sufficient group participation. A 3-person reveal feels thin. An 8-person reveal where 3 people submitted feels embarrassing for the 5 who didn't. The mechanic is sensitive to exactly the participation dynamics the notes flagged as the core churn risk.

### Recommended next agents
Solution Critic → Brutal Friend

### What I want those agents to answer
1. Is the simultaneous name reveal the right payoff, or does it actually diffuse the tension?
2. What does the reveal feel like when 3 out of 8 members submitted?
3. Is the "guessing game" genuinely surprising in a nuclear family (parents + 2-3 adult kids) where everyone knows each other's voices?
4. Can this experience be delivered well in a v1 app, or does it require production quality that's expensive to build?

### Progression decision
Advance

### Why
This is the most original idea in the document. The archive-as-episode-library framing is strong. The cinematic reveal mechanic is genuinely differentiated. It deserves to get to PM Agent.

---

## Solution Critic Agent

### Problem vs solution
- **Problem:** Async group content (WhatsApp voice notes, Marco Polo) delivers stories one at a time with no shared moment — there's no experience of encountering them together.
- **Proposed solution:** A produced sequential reveal that creates a shared real-time moment for a group that is physically apart.

### What feels overbuilt
The 3-2-1 countdown and simultaneous name reveal are high-polish production details. They're correct — that's probably the best version of the reveal. But building the waveform UI, full-screen playback, and countdown reveal is real engineering work. The question is whether the emotional payoff is proven before investing in that build.

The "guessing game is built into the format" claim is only true for groups that don't immediately recognize each other's voices. In a nuclear family (parents + 2-3 adult children), everyone knows each other's voice. The guessing game may only work in extended family or friend groups. This is worth testing before building the mechanic around it.

### Simplest plausible version
Sequential audio playlist. No waveform, no full-screen moment, no countdown. Just: Story 1 plays → "That was [Name]." Story 2 plays → "That was [Name]." Sequential attribution after each story. Test whether the sequential experience alone is compelling before adding the simultaneous reveal countdown.

### Hidden assumptions
- Groups are large and diverse enough for genuine voice-guessing
- The simultaneous reveal lands emotionally as intended (not anticlimactic)
- Members open the app together at the same time (the "real time" shared experience depends on this)
- The full-screen produced UI is necessary, not decorative

### What to cut from v1
- The countdown (test without it first)
- The waveform UI (not load-bearing in v1)
- The full-screen moment per story (add in Phase 2 after sequential playback is proven)

### Recommended v1
Sequential audio playlist with name reveals after each story. That's the test. If groups respond to the sequential format emotionally, then invest in the cinematic production layer.

### Verdict
Somewhat overbuilt

### Why
The core insight (sequential reveal, shared moment, attribution as payoff) is strong and worth building. The production layer around it is premature. Test the sequence before building the cinema.

---

## Brutal Friend Agent

### Immediate reaction
The reveal is the best idea in the document. The "guessing game is built into the format" line is the sharpest product insight anywhere in the synopsis — it describes a mechanic that creates tension without requiring extra features. Most apps have to bolt on a "who said this?" game. This one creates it structurally. That's a real insight.

### What is weak here
The simultaneous reveal — all names revealing at once after a countdown — is a beautiful idea that may land flat. The emotional payoff works when you've been guessing across multiple stories. If you guessed right on the first three, the reveal is a formality. If the group is small (4 people), there's almost no suspense.

### What feels fake-smart
"The group experiences the reveal together in real time even though they're in different locations." This only works if multiple people open the app at exactly the same time on Monday morning. Real families open apps at 7am, noon, and 9pm. There is no shared real-time experience unless the app actively creates it (group notifications, "X is listening right now" presence indicators). This line is aspirational, not technical.

### What the founder is probably avoiding
Admitting that the "cinematic" quality of the reveal depends heavily on build quality, which is expensive. The v3 document describes the experience as designed, not as built. The gap between "plays like a produced episode" in the document and "plays like a produced episode" in a v1 React Native app is significant. This is real work.

### Best version of this idea
Focus on the sequential reveal mechanic (not the production layer) and the guessing game tension. Test it manually first. If the guessing game creates genuine "I didn't expect that!" moments in pilot groups, invest in the cinematic production layer. If groups don't engage with the guessing element, strip back to plain sequential playback.

### Final call
Has potential — with one significant technical debt warning

---

## Final Progression Decision: **Advance → PM Agent**

The cinematic reveal is the most differentiating idea in the document and worth building. The v1 recommendation is to build the sequential reveal without the full production layer, validate the emotional response, then invest in waveforms and countdowns. PM Agent should scope this as a phased build.

---
---

# IDEA C — The Listener Role (Three-Tier Participation Model)

## Idea State Object

```
id: IDEA-C
name: Listener Role — Three-tier participation model (Storyteller / Participant / Listener)
stage: Solution Challenged
source: synopsis-v3 > "The Participation Model"
progression: Advance → PM Agent
agents_run: [Orchestration, Problem Validator, Brutal Friend]
blocking_risks:
  - Risk of rationalizing non-participation as a feature rather than fixing engagement
  - If listeners are "valid," what stops everyone from becoming a listener?
  - The "Listener role" design philosophy has downstream implications for how awards, points,
    and the reveal are framed
sent_to_pm: true
```

---

## Orchestration Agent

### Current stage
Solution Challenged

### What we know
The synopsis makes a deliberate design decision: not every member needs to submit every week. Three tiers are defined — Storyteller (submits, votes, reacts), Participant (votes and reacts, submits occasionally), Listener (follows along, reacts, drops in). This is explicitly framed as "a feature, not a failure state."

### Biggest unresolved risk
This is a principled and thoughtful product decision, but it cuts in two directions. Done right, it reduces churn from non-submitting members who would otherwise feel guilty and leave. Done wrong, it creates an elegant justification for why low participation is fine — which means the product never fixes its retention problem.

### Recommended next agents
Problem Validator → Brutal Friend

### What I want those agents to answer
1. Is the "listener" behavior being observed in early analogues (WhatsApp voice groups, Marco Polo)? Or is this a speculative category?
2. What is the minimum Listener engagement (emoji reactions) that signals a healthy group vs. a zombie group?
3. Does formalizing the Listener role reduce churn, or does it just make churn invisible until the group collapses quietly?

### Progression decision
Advance

### Why
The insight behind this idea — that in small group social products, different members have different participation comfort levels and the product should accommodate that — is correct and important. It directly solves the "awards make non-submitters feel embarrassed" problem flagged in the notes.

---

## Problem Validator Agent

### Core problem
In small group social apps, uneven participation is the primary churn driver. The member who never submits feels guilty and eventually leaves. When they leave, the group shrinks, the remaining members feel worse, and the group collapses. The product currently has no way to retain the "quiet" member.

### Target user
The family member or friend who genuinely wants to be part of the group but is a natural consumer rather than a creator. They will never submit every week. They will enjoy listening. They will emoji-react. They will drop in when a prompt really moves them. Under the current model, they feel like failures. Under the Listener model, they feel like members.

### Current behavior
The quiet member lurks in group chats. They read but don't reply. They open Marco Polo but never record. They enjoy the content but the social pressure of "you're supposed to be doing this" drives them out.

### Pain assessment
- **Severity:** 4/5 — uneven participation is a real retention killer in small group social apps
- **Frequency:** 5/5 — every small social group has this dynamic
- **Urgency:** 3/5 — doesn't feel acute, but quietly kills groups over 6–8 weeks

### Evidence vs assumptions
**Evidence:**
- The notes explicitly identify "Week 8: awards become a mirror showing who participates and who doesn't" as a churn trigger
- BeReal's collapse was partly driven by social pressure to perform daily — opposite failure mode but same root
- Every small group product struggles with the lurker problem

**Assumptions:**
- That formalizing the Listener role reduces churn (vs. just making churn invisible)
- That emoji reactions from Listeners are enough to keep Storytellers submitting
- That Listeners will self-identify and stay engaged if their role feels valid

### What is still unclear
- What is the minimum Listener engagement that keeps the group healthy?
- Does a Storyteller feel motivated when their audience is primarily Listeners who only emoji-react?
- How do you design the Listener experience without it feeling like "second-class membership"?

### Verdict
Strong — this is an important product design decision, not just a nice-to-have

### Why
Every small group social app has this problem. None of them have solved it this way. Formalizing the Listener role is a low-cost design investment that could significantly improve Week 4–8 retention. It deserves to be P0 in the product design.

---

## Brutal Friend Agent

### Immediate reaction
This is a genuinely good insight and a rare case of a v3 document containing a non-obvious product decision. The instinct to validate the Listener role rather than shame them out of the app is correct. BeReal shamed its users into daily participation and lost 60%+ of its DAUs. This is the right lesson drawn from the right failure.

### What is weak here
The weakest version of this idea is using it as cover for a fundamental engagement problem. "Listeners are valid" can mean two things: (1) we've designed the product for different participation styles, so non-submitters stay and contribute in other ways, or (2) we've noticed low submission rates and we're reframing them as a feature to avoid fixing them. If it's (1), this is smart product design. If it's (2), it's self-deception with a good copywriting layer.

### What feels fake-smart
The three-tier naming (Storyteller / Participant / Listener) is clean but potentially artificial. In practice, the same person may be a Storyteller one week and a Listener the next. The categories are behavioral states, not user types. Treating them as stable roles may create UI complexity (do you label members by tier?) that adds no value.

### What the founder is probably avoiding
Asking: "Does a Storyteller keep submitting if most of their audience only emoji-reacts?" This is the load-bearing question. If submitters need voice replies or text comments to feel heard, Listener emoji reactions may not sustain them. The participation model only works if the Storyteller experience is satisfying even with a quiet audience.

### Best version of this idea
Don't label users by tier in the UI. Instead, design the product so all levels of participation feel valid. The Listener gets a notification that says "3 new stories in your group" not "you haven't submitted this week." The points system rewards votes and reactions. The reveal experience is worth watching even if you didn't submit. The Listener role is a design philosophy, not a UI label.

### Final call
Has potential — but the implementation matters as much as the insight

---

## Final Progression Decision: **Advance → PM Agent**

The Listener Role insight is one of the strongest in the document. It should be P0 in the product design — not as a UI label, but as a philosophy that shapes notifications, points, and how the product communicates about participation. PM Agent should translate it into specific design decisions.

---
---

# IDEA D — The Occasion Engine (Three-Tier Occasion System)

## Idea State Object

```
id: IDEA-D
name: Occasion Engine — Hard / Soft / Manufactured occasions as retention and acquisition backbone
stage: Market Tested
source: synopsis-v3 > "The Occasion Engine"
progression: Advance (phased — Tier 2 and 3 are strongest, prioritize accordingly) → PM Agent
agents_run: [Orchestration, Problem Validator, Market Reality, Solution Critic]
blocking_risks:
  - Tier 2 (Soft Occasions) requires calendar data or manual triggers — non-trivial to build
  - Tier 3 (Manufactured Occasions) requires 52 weeks of history to generate — only valuable at Year 1+
  - All three tiers are locked in the Family tier at $9.99/month — puts best retention mechanic behind paywall
sent_to_pm: true
```

---

## Orchestration Agent

### Current stage
Market Tested

### What we know
The Occasion Engine is a three-tier system: Hard Occasions (Christmas, birthdays — 8/year, acquisition moments), Soft Occasions (first day of school, a pet dies, someone moves out — 20–30/year, nobody markets to these), and Manufactured Occasions (streak milestones, first anniversary, "last year" resurface mechanic — creates habit through accumulated history). The synopsis claims the Occasion Engine is "the acquisition and retention backbone."

The Tier 2 Soft Occasions insight is the sharpest idea in the entire document: "No product sends you a prompt the week after grandma's funeral saying 'Tell a story about a time she made you laugh.' That product would be unforgettable." This is a real insight.

### Biggest unresolved risk
The three tiers are at very different stages of readiness and have very different build costs. Tier 1 (hard occasions) is trivially easy — it's a content calendar. Tier 2 (soft occasions) requires knowing when those events happen in a user's life — which means calendar integration or manual user input. Tier 3 (manufactured occasions) requires 52 weeks of history before it generates signal. The document treats them as a unified "engine" when they're actually three separate product bets with different timelines.

### Recommended next agents
Solution Critic (separate the three tiers) → Market Reality (is Tier 1 differentiated from StoryWorth?)

### What I want those agents to answer
1. Can Tier 1 (hard occasions) be differentiated from StoryWorth's existing birthday/holiday product?
2. Is Tier 2 (soft occasions) a feature or an entirely separate product experience?
3. Does Tier 3 (manufactured occasions) belong in v1 at all, given it requires Year 1 of history?
4. Should any Occasion Engine tier be on the free plan to drive acquisition rather than locked behind Family tier?

### Progression decision
Advance (phased)

### Why
The Tier 2 insight ("the week after grandma's funeral") is the most emotionally differentiated product moment in the document. It should be front and center, not buried in a three-tier system. Tier 1 is table stakes. Tier 3 is Year 2+ content. The document needs to be clearer about which tier is actually the moat.

---

## Problem Validator Agent

### Core problem
Group engagement in recurring social products collapses because there is no external forcing function between weeks. Occasions provide that forcing function — but most products only use the obvious ones (Christmas, birthdays), leaving dozens of high-emotion life moments unaddressed.

### Target user for Tier 2 specifically
Any family that has experienced a recent significant life event — a graduation, a loss, a move, a pet death, a retirement. These are moments when families want to process together but don't have a structured way to do it. The text / group chat doesn't do it. A prompt does.

### Pain assessment (Tier 2 specifically)
- **Severity:** 5/5 — these are genuine emotional moments
- **Frequency:** 4/5 — every family has 5–10 of these per year
- **Urgency:** 5/5 — the window for "tell a story about grandma" is brief; it recedes over time

### Evidence vs assumptions
**Evidence:**
- Grief support products and bereavement services exist and pay well — the need for structured emotional processing after a loss is real
- No product currently sends occasion-sensitive prompts tied to soft life events
- The "last year" resurface mechanic has a strong analogue in Timehop and Facebook Memories — both retained users through historical content resurfacing

**Assumptions:**
- That families will provide the calendar data needed to trigger Tier 2 events (not guaranteed)
- That the prompt timing for Tier 2 (e.g., "one week after grandma died") is right — grief timing varies widely
- That Tier 3 manufactured occasions feel meaningful rather than algorithmically hollow

### Verdict
Strong — particularly Tier 2 and 3. Tier 1 is table stakes.

---

## Market Reality Agent

### Alternatives
Tier 1 (hard occasions): StoryWorth does birthday/holiday prompts. Remento does occasions. This is the crowded corner.

Tier 2 (soft occasions): Nobody. Zero competitors identified that send a prompt the week after grandma's funeral. The "no product does this" claim in the synopsis appears accurate.

Tier 3 (manufactured occasions): Timehop, Facebook Memories. Not in the storytelling context. The "Tell the sequel" prompt is novel.

### Willingness to pay
The Tier 2 "grandma's funeral" moment is the premium product. It's worth $99/year. It can't be put a price on. The synopsis is right that $99/year "feels cheap" in that moment.

### Wedge
Tier 2 is a genuine wedge. Soft Occasions are an acquisition story that no competitor can tell. The acquisition narrative should be: "Story Wars is the only product that shows up at the moments nobody else does."

### Verdict
Strong wedge — specifically for Tier 2 / Soft Occasions

---

## Solution Critic Agent

### What feels overbuilt
The "engine" framing bundles three fundamentally different things: a content calendar (Tier 1), a calendar-integrated life event tracker (Tier 2), and a Year 1+ history resurface system (Tier 3). Calling this a single "engine" obscures the build complexity and timelines.

Tier 2 specifically: knowing when a family member's pet dies requires users to tell the app. This is non-trivial product design — you're asking families to log life events in the app. Some will. Many won't. The "trigger" for Soft Occasions has to be designed carefully.

Tier 3: completely dependent on Year 1 data accumulation. Cannot exist in v1 by definition.

### Recommended v1
Tier 1 only — curated occasion-aware prompts for Christmas, Thanksgiving, birthdays, Mother's/Father's Day. Manual, no triggers, just better prompts at the right time. Add Tier 2 trigger design in Phase 2 (once the core loop is validated and you understand how families use the app). Tier 3 is a Year 2 product.

### Verdict
Overbuilt as a v1 "engine" — Tier 1 is right for now, Tier 2 is Phase 2, Tier 3 is Year 2

---

## Final Progression Decision: **Advance (phased) → PM Agent**

Tier 2 is the most emotionally differentiated idea in the entire document. It should be positioned as the product's hero story and marketing hook. But the build sequence must be: Tier 1 first (it's a content calendar), Tier 2 when the core loop is validated and users are set up to log life events, Tier 3 only after Year 1. PM Agent should phase accordingly.

---
---

# IDEA E — The Gift Flow / Gift SKU

## Idea State Object

```
id: IDEA-E
name: Gift Flow / Gift SKU — Buyer records voice invitation, product introduces itself through a human voice
stage: Validation Planned
source: synopsis-v3 > "The Gift Flow", "The Business Model"
progression: Advance → PM Agent
agents_run: [Orchestration, Problem Validator, Market Reality, Validation Plan]
blocking_risks:
  - Gift flow depends on the buyer being willing to record a voice message (not everyone will)
  - November/December seasonality creates revenue concentration risk
  - Gift-to-retention conversion unknown — do gifted users stay after the gift period ends?
sent_to_pm: true
```

---

## Orchestration Agent

### Current stage
Validation Planned

### What we know
The gift flow is: buyer pays $49 → records a voice message explaining why they started this → sets the first prompt → invites members → invited members hear the buyer's voice before anything else in the app. The product introduces itself through a human voice, not a welcome email. The primary acquisition window is November/December (organizer mom in gift-buying mode).

This is the strongest acquisition idea in the document. It is specific (a defined user, a defined moment, a defined sequence), emotionally intelligent (voice message from a person you love beats a welcome email), and commercially coherent ($49 is under the "nice candle" threshold).

### Biggest unresolved risk
Whether buyers will record the voice message. The design assumes a buyer who is willing and comfortable recording a 30-second voice message for their family. This is a higher-friction entry point than clicking "Buy" and filling in names. The emotional payoff is worth it — but "worth it" has to be proven.

### Recommended next agents
Market Reality → Validation Plan

### What I want those agents to answer
1. Is the $49 gift SKU priced correctly relative to StoryWorth and Remento alternatives?
2. What percentage of gift buyers will actually record the voice message vs. skipping it?
3. How does gift-to-active-group conversion compare to organic sign-up conversion in analogous products?
4. Can the gift flow be tested before the app is built?

### Progression decision
Advance

### Why
This is the most actionable and differentiated acquisition idea in the document. It has a clear user (organizer mom), a clear moment (November/December), a clear product (voice-recorded gift invitation), and a compelling emotional hook. It should be P0 in the go-to-market strategy.

---

## Problem Validator Agent

### Core problem
Gift products in this category (StoryWorth, Remento) create a disconnect between the buyer (who is motivated) and the recipient (who has to do the work). The gift receiver opens a box and thinks "I'm supposed to do something with this." The product's value is deferred and the motivation fades before it converts to usage.

### Target user
The gift buyer: same family organizer from notes evaluation. She's buying a gift for her parents or her extended family. She's already thinking about family connection. She has done this before (StoryWorth, Chatbooks, Artifact) and it has partially worked.

### Current behavior
She buys a StoryWorth subscription as a Christmas gift, sends it to her mom, her mom answers 3 prompts, and it goes dormant. The experience is solo (one narrator) and doesn't involve the family. She's tried this before and it didn't stick.

### Pain assessment
- **Severity:** 4/5 — she genuinely wants this to work; the previous partial failures are painful
- **Frequency:** 3/5 — once or twice a year (Christmas, birthday), not daily
- **Urgency:** 5/5 — in November/December

### Evidence vs assumptions
**Evidence:**
- StoryWorth generates meaningful revenue through gift purchases — the market exists
- The organizer mom is established as a real paying user from notes evaluation
- "Someone who loves you started something for your family" is a specific, testable emotional hook

**Assumptions:**
- That buyers will record a voice message (not guaranteed — this is the central UX risk)
- That hearing the buyer's voice first improves activation and retention for invited members
- That $49 is the right gift price point (vs. StoryWorth's ~$99 one-time or Remento's pricing)

### What is still unclear
- What is the gift-to-active-group conversion rate?
- What happens when the buyer records a voice message but the invited family members don't activate within the first week?
- Is this a subscription renewal after 1 year (does the gift become a recurring subscription)?

### Verdict
Strong

### Why
The market exists (StoryWorth proves it). The differentiation is real (voice intro vs. email). The price is right. The target user is established. The November/December window is specific. This is the most actionable acquisition idea in the document.

---

## Market Reality Agent

### Alternatives
StoryWorth ($99 one-time, text, solo memoir). Remento (higher price, voice → book, premium positioning). This SKU at $49 undercuts both on price while offering a multi-player experience neither can replicate.

### Willingness to pay
$49 is correctly priced. "Less than a nice candle, more meaningful than a gift card" is a complete advertising sentence that would work in a Facebook ad. This is good positioning.

### Wedge
Strong. StoryWorth is solo. Remento is expensive and book-focused. The Story Wars gift SKU is the only gift product in the category that includes the entire family, not just one narrator. That's differentiating and defensible.

### Distribution reality
Facebook/Instagram ad targeting: women 35–55 who have purchased Chatbooks, Artifact, or StoryWorth. This is a well-defined audience that platforms can reach. The November/December window has precedent for high conversion in the gift category. Cost per group created under $10 is the metric to watch.

### Verdict
Strong wedge

---

## Validation Plan Agent

### Core hypothesis
The gift flow — specifically the buyer recording a personal voice message that plays first — improves activation and Week 1 submission rates among invited members compared to a standard invite link.

### Riskiest assumption
That buyers will actually record the voice message. The entire emotional experience depends on this step completing. If 40%+ of buyers skip it, the differentiating mechanism is lost.

### Fastest validation test
**Pre-launch:** Create a landing page for the gift SKU. Collect $49 payments via Stripe. Manually fulfill the gift experience: send the buyer a recording link (Voice Memo on iOS, Loom, etc.), compile the voice message + a prompt, send a manual invite to family members with the voice message attached. Run this for 10 gift buyers. Measure: % who record voice messages, % of invited members who activate, submission rate in the first week.

No app required. This is a concierge test.

### Success criteria
- 70%+ of buyers complete the voice message recording
- 60%+ of invited family members activate within 1 week
- First-week submission rate ≥ 60%

### Kill criteria
- Fewer than 50% of buyers record voice messages
- Invited member activation below 40% (means the voice invitation didn't convert)

### Time and effort
- **Time:** 2–3 weeks
- **Code needed:** Landing page + Stripe only
- **Manual effort:** High (concierge fulfillment for 10 buyers)

### Recommended next move
Run the concierge gift test in parallel with the pilot group test. These are the two fastest ways to validate the product before building.

---

## Final Progression Decision: **Advance → PM Agent**

The gift flow is the clearest acquisition path in the document. The concierge test can be run before the app is built. The $49 price point, the November/December window, and the "voice message first" onboarding are all well-specified. Send to PM with the brief: **the gift flow is P0 for go-to-market, not just a nice-to-have.**

---
---

# IDEA F — The Archive as Moat

## Idea State Object

```
id: IDEA-F
name: Archive as Moat — Time-compounding switching cost through irreplaceable voice archive
stage: Problem Framed
source: synopsis-v3 > "The Moat", "What It Is"
progression: Hold — Year 2+ story; cannot be a selling point before Year 1 retention is proven
agents_run: [Orchestration, Brutal Friend]
blocking_risks:
  - The moat only exists if users stay long enough to build an archive
  - "3 years of your family's voices" requires 3 years of retention
  - Selling the moat before proving the retention is backwards
sent_to_pm: false
```

---

## Orchestration Agent

### Current stage
Problem Framed

### What we know
"Meta can copy every feature. They cannot copy 3 years of your family's voices." The switching cost is the archive. The archive is the moat. Stories expire after 30 days on the free tier — the expiry creates urgency to convert to paid. Year 1 users are mildly locked in. Year 3 users are deeply locked in. Year 5 users are essentially permanent.

This is a structurally sound argument. The problem: it requires 3 years of retention to be true. The product has not yet had a single user complete a single week.

### Biggest unresolved risk
This is a Year 2+ narrative being used as a Year 0 selling point. The archive moat only exists if retention exists. Selling the archive before proving the core loop is a pitch, not a product strategy.

### Recommended next agent
Brutal Friend

### Progression decision
Hold

### Why
The insight is correct. The timing is wrong. This becomes a marketing and retention narrative the moment the first cohort of families completes 6 months. Until then, it's a hypothesis.

---

## Brutal Friend Agent

### Immediate reaction
The archive moat argument is logically correct and completely irrelevant to the next 90 days. You don't have an archive. You have a concept. The switching cost only works on users who have stayed long enough to have something worth switching away from. Your job right now is to get them to stay for 8 weeks. The archive story happens after that.

### What feels fake-smart
Framing the archive as "the moat" before the product has proven it can retain a single family for 30 days. Moats are built over time. Calling something a moat before it exists is a venture pitch, not a product strategy.

### What the founder is probably avoiding
Confronting the retention problem directly. The archive moat is a comforting long-term story that lets you avoid thinking about Week 3 submission rates. Both matter. The order matters more.

### Best version of this idea
The archive is the long-term story. Make it true by building the product that gets families to Week 52. Don't write about it in the product synopsis — put it in the Year 2 investor deck.

### Final call
Interesting but weak — as a current-state product decision

---

## Final Progression Decision: **Hold**

The archive moat is real and will be true if the product retains. It is not actionable now. Revisit after first cohort completes 6 months. The 30-day expiry mechanic (free → paid conversion trigger) is the right near-term expression of this idea — that belongs in the PM Agent output under pricing.

---
---

# IDEA G — The 80% Listen-Through Comment Gate

## Idea State Object

```
id: IDEA-G
name: 80% Listen-Through Comment Gate
stage: Not Worth Pursuing
source: synopsis-v3 > "The Comment System"
progression: Stop — design decision, not an idea candidate; fold into Idea A (core loop) or Idea B (reveal experience)
agents_run: [Orchestration]
blocking_risks:
  - Not an idea — it's a product design rule
sent_to_pm: false
```

---

## Orchestration Agent

### Current stage
Not Worth Pursuing (as standalone)

### What we know
Comments (text and voice) unlock only after 80% listen-through. The rationale is that this protects archive integrity — every comment was left by someone who genuinely heard the story. The design principle is sound and defensible. It distinguishes the archive from every other social platform where reactions are reflexive and contextless.

### Biggest unresolved risk
This is not an idea candidate. It is one design rule inside the comment system. Routing it through the full pipeline would be performative.

### Progression decision
Stop

### Why
Good product design decision. Wrong place for it in the pipeline. Fold it into the PM Agent output under the comment system feature writeup.

---

## Final Progression Decision: **Not Worth Pursuing as standalone**

Fold the 80% listen-through rule into the PM Agent output as a design constraint on the comment system. It's a strong product decision — it just doesn't need its own evaluation.

---
---

# IDEA H — Group Privacy Isolation Design

## Idea State Object

```
id: IDEA-H
name: Group Privacy Isolation — App never acknowledges cross-group membership
stage: Not Worth Pursuing
source: synopsis-v3 > "Group Privacy and Isolation"
progression: Stop — design principle and competitive positioning narrative, not an idea candidate
agents_run: [Orchestration]
blocking_risks:
  - Not an idea — it's a design constraint
  - The competitive positioning claim is real but belongs in marketing, not the idea pipeline
sent_to_pm: false
```

---

## Orchestration Agent

### Current stage
Not Worth Pursuing (as standalone)

### What we know
The design principle: each group is a completely isolated room. The app never surfaces cross-group awareness — no cross-group profile, no visible group count, no notification copy that implies other groups exist. The competitive claim: Meta structurally cannot make this promise credibly.

The privacy positioning is a legitimate competitive angle. The "Meta cannot credibly make this promise" insight is sharp and should be in the marketing brief.

### Progression decision
Stop

### Why
This is a product design constraint and a marketing angle, not an idea candidate. The Orchestration Agent should not run a problem validator on "privacy is a design principle." Fold it into the PM Agent output as a design constraint and into the competitive positioning brief.

---

## Final Progression Decision: **Not Worth Pursuing as standalone**

Strong positioning. Wrong pipeline for it. Fold into PM Agent as a design constraint and marketing angle.

---
---

# IDEA I — Points → Printed Book Pipeline

## Idea State Object

```
id: IDEA-I
name: Points → Printed Book Pipeline — Points accumulate toward a future printed book add-on
stage: Not Worth Pursuing
source: synopsis-v3 > "The Points System"
progression: Stop — premature by at least 12 months
agents_run: [Orchestration, Brutal Friend]
blocking_risks:
  - The book is explicitly not built yet
  - Points accumulating toward a future unbuilt product creates a credibility risk
  - The gamification value of the points system (5 pts submit / 1 pt vote) hasn't been tested
  - If the book never ships, points feel like a broken promise
sent_to_pm: false
```

---

## Orchestration Agent

### Current stage
Raw

### What we know
The points system rewards submission (5 pts) and voting (1 pt). Points accumulate toward discounts on a future printed book add-on. Progress is visible from Week 1 on the home screen. The book is explicitly a "future add-on" — it doesn't exist yet.

### Biggest unresolved risk
Asking users to accumulate points toward a product that doesn't exist is a promise. If the book ships late, or ships with a price that makes the points discount negligible, or doesn't ship at all, the points feel like fake currency. This creates brand trust risk.

### Recommended next agent
Brutal Friend

### Progression decision
Stop

### Why
The points mechanic (5 pts submit / 1 pt vote) can exist without the book reward. The book is a Year 2+ product. Don't couple the near-term gamification mechanic to an unbuilt long-term add-on before validating either.

---

## Brutal Friend Agent

### Immediate reaction
You're asking users to save up loyalty points for a product that doesn't exist yet, and you don't know if they'll still be using the app when it ships. This is the startup equivalent of giving someone airline miles on an airline that hasn't received its planes yet.

### What is weak here
The points → book pipeline is a bet on three sequential unproven things: (1) that points gamification drives meaningful behavior change in v1, (2) that the book is something users actually want when the app has been validating, and (3) that users will still be active when the book ships. Any one of those failing breaks the chain.

### What feels fake-smart
Attaching the points system to the book add-on makes the points system sound more strategic than it is. The points mechanic (submit = 5, vote = 1) is a straightforward engagement lever. It doesn't need a book to justify it. Calling it a "pipeline" adds complexity and creates a commitment the product can't guarantee.

### What the founder is probably avoiding
Acknowledging that the points system needs to be justified on its own terms — does 5 pts per submission actually change behavior? — before coupling it to a future product that may never ship.

### Best version of this idea
Remove the book from the points description entirely. Points accumulate and are visible. Their eventual redeemability can be defined once the core loop is validated and the book is real. In v1: submit and see your number go up. That's enough.

### Final call
Bad idea — as structured. The points mechanic may be fine; the book coupling is not.

---

## Final Progression Decision: **Not Worth Pursuing as structured**

Decouple the points mechanic from the book. Points as an engagement signal (visible progress on the home screen) can go to PM Agent as a standalone feature. The book coupling should be removed until the book is actually built.

---
---

# IDEA J — Curated 4-Week Onboarding Arc

## Idea State Object

```
id: IDEA-J
name: Curated 4-Week Onboarding Arc — Designed prompt sequence for new groups
stage: Validation Planned
source: synopsis-v3 > "Prompt Quality"
progression: Advance → PM Agent
agents_run: [Orchestration, Validation Plan]
blocking_risks:
  - The 4-week arc is designed but not tested
  - The prompt quality claim (tracked against submission rate, story length, comment volume)
    requires real data to execute — which means v1 needs analytics from day one
  - "Habit forms in the first 4 weeks or almost never does" is stated as fact, not as hypothesis
sent_to_pm: true
```

---

## Orchestration Agent

### Current stage
Validation Planned

### What we know
New groups get the highest-engagement prompts for their first 8 weeks, not random ones. The designed arc: Week 1 (laughter, low barrier) → Week 2 (surprising personal revelation) → Week 3 (emotional depth) → Week 4 (group connection). The rationale: "Habit forms in the first 4 weeks or it almost never does." Prompt quality is tracked against submission rate, average story length, and comment volume.

This is one of the most operationally practical ideas in the document. It requires no extra engineering — just intentional curation of which prompts go first. And it's directly testable in the manual pilot.

### Biggest unresolved risk
The 4-week arc is designed based on an assumption about how emotional depth should be sequenced. It may be wrong. Week 3 may need to be the funny week because that's when submission rates drop and humor re-engages. The arc is a good hypothesis — it needs to be tracked as a hypothesis, not treated as settled.

### Recommended next agent
Validation Plan

### Progression decision
Advance

### Why
Low cost, high signal, testable in the pilot. The curated onboarding arc should be running in Phase 1 (manual pilot) so that the best prompts are identified before the app is built.

---

## Validation Plan Agent

### Core hypothesis
A deliberately sequenced 4-week prompt arc (laughter → revelation → depth → connection) produces higher submission rates and retention in weeks 3 and 4 than random prompt selection.

### Riskiest assumption
That the designed emotional sequence is the right one, and that "laughter first" is universally the lowest-barrier entry point across different family types (multi-generational families vs. sibling groups vs. friend groups may need different openers).

### Fastest validation test
In the manual pilot: run two groups simultaneously with different prompt sequences. Group A gets the designed arc. Group B gets the prompts in a different order (e.g., emotional depth first). Compare Week 3 submission rates. Even with a small sample, directional signal is available.

Alternatively: start with the designed arc for all pilot groups, track submission rate per prompt, and iterate the sequence for the next cohort based on data.

### What to measure
- Submission rate per prompt in Week 1–4
- Average story length per prompt (longer = more engaged)
- Reaction count per story per prompt
- Drop-off timing in relation to specific prompts (did week 3 depth prompt kill a group?)

### Success criteria
- Week 1 and Week 2 submission rates above 70% using the designed arc
- No single prompt killing a group (no group goes from 70% to 20% in one week)
- Week 4 submission rate does not fall below Week 1 rate

### Kill criteria
- The designed arc produces no better retention than random prompt selection
- Week 3 (emotional depth) consistently kills submission rates

### Recommended next move
Run the manual pilot with the designed arc. Track every prompt against submission rate. This is the most valuable data you can collect before building the app — it tells you what the product says to new groups in their first 4 weeks.

---

## Final Progression Decision: **Advance → PM Agent**

Curated onboarding is a low-cost, high-signal product investment that should be P0 from Day 1. It requires curation effort, not engineering effort. PM Agent should treat the prompt arc as a content/product asset, not an afterthought.

---
---

# PM Agent Output

*Receiving Ideas A, B, C, D, E, J as joint input from synopsis-v3 evaluation.*
*Ideas F (Archive/Hold), G (Comment Gate/Fold), H (Privacy/Fold), I (Points-Book/Stop) handled below.*

---

## Executive summary

The synopsis v3 is a well-designed product document. The core loop is sound. The cinematic reveal is a genuine creative differentiation. The Listener Role is a smart retention insight. The gift flow is the strongest acquisition idea. The Occasion Engine Tier 2 ("the week after grandma's funeral") is the most emotionally differentiated moment in the document.

The biggest contradiction in v3: it simultaneously describes a validation-phase product (Phase 1 is a manual WhatsApp pilot) and a fully designed product with cinematic reveals, three-tier comment systems, occasion engines, and a points-to-book pipeline. These are incompatible stances. The PM Agent's job is to separate what gets built in Phase 1 (validate) from what gets built in Phase 2 (build MVP) from what is a Year 2+ investment.

Three things are not built in v1: the book, the Manufactured Occasions tier (requires Year 1 history), and the full cinematic production layer (waveform, countdown). Everything else is scoped below.

The biggest omission: the synopsis does not specify analytics requirements from Day 1. Prompt quality is tracked against submission rate, story length, and comment volume — but only if analytics are instrumented. This is a dependency that belongs in Phase 2.

---

## Backlog Table

| Feature | Problem | Target User | Priority | Scores (Pain/Freq/Biz/Fit/Feas/Found) | Confidence | Why Now | Dependencies | Success Metric |
|---|---|---|---|---|---|---|---|---|
| Weekly voice prompt delivery | No one wants to be the asker | Family organizer + all members | P0 | 5/5/5/5/4/5 = 4.8 | High | Core mechanism — nothing works without this | None | 70%+ submission rate in pilot |
| Voice recording (in-app, simple) | Friction-free capture is the product | All members, esp. 60+ users | P0 | 5/5/5/5/4/5 = 4.8 | High | Voice is the product — if recording is hard, there's no product | Prompt delivery | <2 min notification → submission |
| Sequential reveal with name attribution | Shared group moment; guessing game built in | All members | P0 | 5/4/5/5/3/5 = 4.5 | Medium | Core emotional payoff; differentiates from all competitors | Recording | Monday open rate; organic discussion after reveal |
| Curated 4-week onboarding arc | Habit forms in first 4 weeks or almost never | New groups | P0 | 5/5/5/5/5/5 = 5.0 | High | Requires no code; testable in pilot immediately | Prompt delivery | Week 1 vs. Week 4 submission rate delta |
| Gift flow / Gift SKU ($49) | Gift market exists; buyer records voice intro | Organizer mom (gift buyer) | P0 | 5/3/5/5/4/5 = 4.5 | High | Best defined acquisition path; testable pre-build via concierge | Prompt, recording | % buyers who complete voice message; activation rate of invited members |
| Family organizer onboarding | She is buyer AND installer — losing her loses the group | Family organizer | P0 | 4/4/5/5/4/5 = 4.5 | High | Every user enters through her | Prompt, recording | >80% complete group invite within 24 hrs |
| Listener role design (notifications, UX, copy) | Quiet members currently churn; redesign to retain them | Non-submitting members | P0 | 4/5/4/5/4/4 = 4.3 | Medium | Retention lever that requires no extra code — just product design choices | Prompt, recording, reveal | Week 4–8 emoji reaction rate from non-submitters |
| Blind voting (after reveal validation) | Competitive mechanic; enhances guessing game | All members | P1 | 3/4/4/4/3/3 = 3.5 | Low | Cut from v1; add only after sequential reveal proves emotional pull | Reveal | Voting participation rate; does it change story submission behavior? |
| Three-tier comment system (emoji / text / voice) | Deepens archive; protects reaction integrity via 80% gate | All members | P1 | 4/3/4/4/3/4 = 3.7 | Medium | Important for archive depth but not required for core loop validation | Reveal | Comment rate per story; voice reply rate |
| Occasion Engine — Tier 1 (Hard Occasions) | High-emotion moments drive acquisition and engagement | Family organizer | P1 | 3/3/4/4/4/4 = 3.7 | Medium | Differentiates from generic prompt apps; low build cost (content, not engineering) | Prompt delivery | Submission rate on occasion-tied prompts vs. generic prompts |
| Occasion Engine — Tier 2 (Soft Occasions) | Nobody markets to pet deaths, moves, funerals — we do | Groups with recent life events | P1 | 5/3/5/5/2/5 = 4.2 | Medium | Highest emotional differentiation in the product; requires trigger design | Core loop validation, calendar/event input | User-reported triggers; submission rate on occasion-triggered prompts |
| 30-day story expiry + archive upsell | Drives free → paid; archive wall sells itself | Free users | P1 | 3/3/4/4/3/4 = 3.5 | Medium | Requires retention to have conversion value | Core loop, archive | Free → Plus conversion rate; timing of conversion (which week) |
| Prompt analytics (submission rate, story length, comment volume per prompt) | Prompt quality is load-bearing; needs data to improve | Product team | P1 | 4/5/5/5/3/3 = 4.2 | High | Without this, prompt quality is guesswork | Core loop running | Prompt performance data in hand within 30 days of launch |
| Cinematic reveal production layer (waveform, full-screen, countdown) | Production quality signals the emotional weight of the moment | All members | P2 | 3/3/4/4/2/4 = 3.3 | Low | Validate the sequential reveal format first; add production layer after | Sequential reveal proven | Qualitative: does the reveal feel "cinematic"? |
| Occasion Engine — Tier 3 (Manufactured Occasions / "Last Year" resurface) | Habit through accumulated history | Year 1+ users | P2 | 4/3/4/4/2/4 = 3.5 | Low | Requires Year 1 of history — cannot exist in v1 by definition | 52 weeks of group history | Year-2 retention rate |
| Points system (visible progress on home screen) | Engagement signal; habit reinforcement | All members | P2 | 2/3/3/3/4/3 = 3.0 | Low | Decoupled from book; standalone value unproven | Core loop | Does seeing points change submission frequency? |
| Printed book add-on | Physical artifact from the archive | Long-term subscribers | P2 | 3/2/4/3/1/3 = 2.7 | Very low | Decouple from points system; ship only after Year 1 user base validated | Year 1 archive | % of Year 1 users who request book |

---

## Detailed Feature Writeups (Priority items)

### P0-1 — Curated 4-Week Onboarding Arc

**Why P0:** This is the highest-confidence, lowest-cost product investment in the entire document. It requires no engineering — just curation judgment. And it directly addresses the "habit forms in first 4 weeks or almost never" risk. The designed sequence (laughter → revelation → depth → connection) is a testable hypothesis that should be tracked from Day 1 of the manual pilot.

**Risks:** The sequence may be wrong. Week 3 emotional depth may be too early for some groups. This must be tracked per-prompt, not assumed.

**Suggested next step:** Start the manual pilot with the designed arc. Track submission rate per week. If Week 3 depth prompt kills a group, swap it for a humor prompt and note the finding. This data shapes the onboarding arc before the app is built.

**Success metric:** Week 1 submission rate ≥ 70%; Week 4 submission rate ≥ Week 1 rate. No single prompt causing a group to drop below 40%.

---

### P0-2 — Sequential Reveal (v1: no production layer)

**Why P0:** The reveal is the emotional product. Without a compelling Monday moment, the weekly cadence has no payoff and no reason to open the app. The v1 version should be sequential playback with name attribution after each story — no waveform, no countdown, no full-screen moment. Test whether the format creates emotional response before investing in production quality.

**Risks:** A thin reveal (2 submissions out of 8 expected) may be anticlimactic and drive churn. Need to design the minimum-submission threshold below which the reveal doesn't run (e.g., fewer than 3 submissions → reveal is held until the following Monday, with a message: "Not enough stories yet — keep collecting").

**Dependencies:** Voice recording, group creation, invite mechanic.

**Success metric:** Monday reveal open rate >70%; organic discussion (reactions, messages) within 30 minutes of reveal drop.

---

### P0-3 — Gift Flow (concierge test before build)

**Why P0:** The gift flow is the most actionable go-to-market path in the document and can be tested before the app is built. The key risk — whether buyers will record the voice message — is answerable in a 2-week concierge test. Run this in parallel with the pilot.

**v1 concierge test:** Landing page + Stripe. Manually fulfill: send buyer a recording link, compile voice message + first prompt, send email invite to family members with voice message attached. Run for 10 buyers. If 70%+ complete the voice message and 60%+ of invited members activate, build the gift flow into Phase 2.

**November/December window:** The document is right that this is the primary acquisition window. That means Phase 2 (MVP build) must complete before October to be ready for the gift season. Dates are a constraint.

**Success metric:** 70%+ buyer voice message completion; 60%+ invited member activation within 1 week.

---

### P0-4 — Listener Role Design (notifications and copy)

**Why P0:** This costs nothing to build. It's a product design decision about how notifications, home screen messaging, and the points system communicate to non-submitting members. The wrong version ("You haven't submitted this week!") creates guilt and churn. The right version ("3 new stories from your family — listen when you're ready") retains the quiet members who would otherwise leave by Week 4.

**Specific decisions to make:**
- Notification copy for non-submitters: never use "you haven't submitted" framing
- Home screen: show next prompt + recent activity without shaming non-submitters
- Points: voting and reacting earn points — the quiet member is not pointless
- Awards: Top Contributor rewards consistent presence, not just submission

**Success metric:** Week 4–8 emoji reaction rate from non-submitting members stays above 50%.

---

## Deduplication Notes

The synopsis consolidates several ideas from the notes evaluation into more developed form. Core Loop (notes IDEA-001) → synopsis IDEA-A (now includes blind voting). Family Organizer ICP (notes IDEA-005) → folded into Gift Flow and Family Organizer onboarding in the PM backlog. Occasion Triggers (notes IDEA-003) → Occasion Engine Tier 1/2/3 (much more developed). Spotlight Frame (notes IDEA-002) → subsumed into Listener Role design (the "ranked vs. seen" insight is expressed through the Listener role philosophy rather than as a separate experiment).

---

## Gaps and Contradictions

**Contradiction — build phase vs. design phase:** v3 describes Phase 1 as a manual WhatsApp pilot (correctly) but also specifies a three-tier comment system, an occasion engine, waveform UI, and a points pipeline. These cannot both be current priorities. The PM backlog above resolves this: P0 is for the pilot, P1 is for Phase 2 build, P2 is Year 2+.

**Gap — analytics from Day 1:** The document claims prompt quality is tracked against submission rate, story length, and comment volume. This is only possible if analytics are instrumented in Phase 2. This is a dependency that needs to be in the Phase 2 spec from the start — not added later.

**Gap — minimum viable group size:** The reveal mechanic, the guessing game, and the awards all assume a group of sufficient size. The document doesn't define the minimum group size below which the product doesn't work. This is a critical product spec gap. Hypothesis: minimum 4 members, ideal 6–10. Test in the pilot.

**Gap — subscription renewal:** The document specifies the gift SKU and the annual subscription but doesn't address what happens at renewal. Does the gifted subscription auto-renew? Who does the renewal email go to — the buyer or the members? This needs to be specified before November.

**Gap — friend groups:** The document identifies friend groups as a secondary expansion. But the product design — weekly prompts, Monday reveal, archive — applies equally to friend groups. The decision to "prove retention with families first" is correct, but the friend group expansion criteria are unspecified. What signal would trigger opening to friend groups?

**Missing:** Any consideration of what happens when a group member dies. The archive will eventually contain voice recordings of deceased family members. This is the most emotionally significant product moment the company will ever encounter and there is no design thinking around it. It needs to be addressed before launch, not after.

---

*End of evaluation. Six ideas advancing to PM: IDEA-A (Core Loop), IDEA-B (Cinematic Reveal), IDEA-C (Listener Role), IDEA-D (Occasion Engine, phased), IDEA-E (Gift Flow), IDEA-J (Onboarding Arc). Four ideas stopped or held: IDEA-F (Archive — hold), IDEA-G (Comment Gate — fold in), IDEA-H (Privacy — fold in), IDEA-I (Points-Book — stop, decouple).*
