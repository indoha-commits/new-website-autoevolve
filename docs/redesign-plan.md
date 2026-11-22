# AutoEvolve website — redesign record

Status: implemented. The approved direction is a six-stage recorded pipeline —
run leads the way a data team runs data: Ingest, Enrich, Qualify, Prepare,
Review, Publish. Every stage records what happened, and the next run starts
from that record. This supersedes the earlier five-stage loop proposal below.
Dashboard-console amendment: `#0F172A` is now the ink, console-mount, run-panel,
and primary-button tone; `#0C101D` is now the night base for the record band,
closing CTA, footer, overlay, and favicon. The page background, narrative,
forms, and most sections remain light.

---

## 1. What the current site is

A competent dark-hero SaaS page: navy header and hero, white body sections,
electric-blue accent, four product screenshots, eight sections, and a white
auth card on navy.

It works. It is also interchangeable with a hundred other B2B AI pages, and the
weakest parts are exactly the ones you named: type, copy, and spacing.

### The numbers

| Area | Current state |
| --- | --- |
| Font sizes in use | **31 distinct values** (8, 9, 10, 11, 12, 12.5 … 56, 62 px) |
| Spacing values in use | **49 distinct values** (1, 2, 3, 5, 7, 9, 11, 13, 17, 19, 22, 23, 27, 29 px …) |
| Corner radii | 6 base values (4, 6, 8, 10, 11, 16 px), used inconsistently between marketing and auth |
| Type families | Inter for everything |
| Uses of “connect*” on one page | **40** |
| Page height | 6,534 px desktop / 8,541 px mobile |
| Smallest text | 8 px (hero strip, footer), 9 px (mobile body copy) |

### Specific findings

**Typography**

- Inter everywhere: display, body, UI, labels. No display voice.
- `* { letter-spacing: 0 }` globally cancels the tight tracking that large
  headings need. The 56 px headline is tracked like 14 px body text.
- The scale is not a scale. 13/14/15/16/17 px are all used for body copy in
  different sections; 33/35/39/41/42/43/47/48/56/62 px are all used for
  headlines at different breakpoints.
- Body copy drops to 9–11 px inside mobile cards and labels. That is below a
  usable floor and fails WCAG expectations for normal text.
- Headlines are broken with hard `<br />` tags. On a 390 px screen the hero
  becomes “One AI / Growth / System.” and eats the entire first viewport.
- All-caps 8–10 px eyebrow labels above every section: a default AI-page tell,
  and unreadable at that size.
- Variable-font weights are used as 550 / 650 / 750 / 850, but the design
  doesn’t use the width axis, so the type still feels like one flat voice.

**Spacing**

- Sections are all `90px` regardless of weight. Hero, FAQ, and final CTA have
  no relationship to each other.
- Inside sections, spacing is ad hoc: 13 px under an eyebrow, 17 px after a
  heading, 22 px before a link, 23 px after a hero note, 27 px in the strip.
- No baseline rhythm, so elements never align across columns.
- The hero has three competing micro-captions (“Screenshot — the AutoEvolve
  workspace”, “Campaigns view”, “From the first brief…”, “Original product
  screenshot — enlarge…”). Four labels for one image.
- Two-column sections use a fixed 90 px gap while the type measure is
  450–480 px, producing long, loose lines.

**Structure and layout**

- Hero, Platform, and Product tour repeat the same four domains (sales,
  marketing, content, workflow). The page says the same thing three times in
  three card formats.
- Nine sections of equal visual weight; nothing is allowed to be the main
  event except the hero.
- Uniform rounded cards for use cases, uniform icon boxes for capabilities,
  uniform 6 px radius on every surface. No hierarchy through form.
- Numbered markers `01 / 02 / 03` are used for non-sequential content in
  Solutions and Evaluation. Numbers are only earned in the five-step process.
- Centered section headings appear next to left-aligned ones with no rule.
- The product screenshot — the strongest asset — is small, dark-on-dark, and
  surrounded by four labels. It reads as decoration rather than evidence.

**Copy**

- The marketing site says “One AI Growth System… sales, marketing, content,
  business workflows.” The auth page says “One company, one daily
  evidence-to-publish loop.” Those are two different products.
- “Connected” appears 40 times. It has stopped meaning anything.
- Headlines are abstract two-word fragments: “More connected. More
  intentional.”, “A clearer path from idea to action.”, “The system behind your
  next move.”
- Caveats are repeated across the page (“Confirm current provider availability
  during your demo”, “should not be assumed to run every process
  autonomously”). Honesty is good; repeating it five times reads as doubt.
- “Book a demo” opens a form that admits it cannot book a demo.
- CTAs use four different verbs for the same action: Start free, Explore the
  platform, See the workspace, Book a demo.

**Accessibility and craft**

- 8–11 px text throughout.
- Focus outline uses brand blue on navy; contrast is marginal in the header.
- `aria-current="true"` is used on nav links (valid values are `page`,
  `step`, `location`, `date`, `time`, `true` — `true` is allowed, but `location`
  is the correct semantic for in-page sections).
- Auth input text is 14 px, which triggers iOS zoom on focus.
- No reduced-motion issue (that part is already handled well).
- The tab implementation is genuinely good: roving tabindex, arrow keys, proper
  roles. Keep it.

---

## 2. The redesign idea

**“The recorded pipeline, on paper.”**

The product is a dark, dense workspace. The site does not compete with it. The
site is the field manual: calm paper, sharp typography, real screenshots
mounted like specimens.

The organising idea is a **recorded pipeline**, not a generic growth loop.
Ingest → Enrich → Qualify → Prepare → Review → Publish. Outcomes attach to the
run that produced them, so each run has lineage, state, and feedback for the
next one. Review is the human gate, not an afterthought, and automation is a
stage rather than a black box. This reconciles the marketing and auth stories
around one pipeline and its run history.

Dashboard colour is used only as supporting evidence: console frames around the
product screenshots, a console run-log panel inside the night record band, and
the night base for the closing CTA and footer. The narrative, decisions,
forms, and most of the page remain on pipeline paper.

### Why this is not another default

| Default I rejected | Why | Chosen instead |
| --- | --- | --- |
| Navy + electric blue SaaS | The current site; indistinguishable | Pipeline paper, console ink, process red |
| Cream + serif + terracotta | The current AI-design cliché | Cool paper, no serif |
| Near-black + acid green | Trend, not subject | Dashboard night used only for proof, record, closing, and footer |
| Uniform card grid | Flattens hierarchy | Ruled index rows and one large specimen |
| Numbered 01/02/03 everywhere | Applied to non-sequences | Numbers only on sequential pipeline stages and run times |
| All-caps eyebrows | Decorative, unreadable | Sentence-case labels, or nothing |
| Monospace for “data” | Costume | Archivo with tabular numerals |

### Signature device (the one bold thing)

**The run rail.** A single 1 px rule with six stages: Ingest, Enrich, Qualify,
Prepare, Review, Publish. Ingest is live in process red. It appears small in
the hero and returns as the full six-stage section. Red otherwise appears only
for review-gate emphasis, validation, and focus. Everything else stays quiet.

---

## 3. Design tokens

### Colour

| Token | Hex | Role | Contrast |
| --- | --- | --- | --- |
| `--paper` | `#ECEEE8` | Page background | — |
| `--paper-bright` | `#F7F8F4` | Inputs, captions, light mounts | 16.7:1 with console ink |
| `--ink` / `--console` | `#0F172A` | Text, primary buttons, screenshot-console mounts | 16.7:1 on paper |
| `--muted` | `#55635B` | Secondary text | 5.4:1 on paper |
| `--surface` | `#DFE4DB` | Alternate sections, metadata bars | — |
| `--signal` | `#B83A2E` | Live pipeline station, focus, links | 4.9:1 on paper |
| `--deep` | `#0C101D` | Night record band, closing CTA, footer | — |
| `--deep-muted` | `#9AA8BE` | Secondary text on console night | 7.9:1 on console night |
| `--deep-signal` | `#E2695A` | Signal on console night | 5.8:1 on console night |

Rules:

- Primary buttons are **console ink on paper**, not red. Red is a state, not a brand
  wash.
- Use `#0C101D` for the night base and `#0F172A` for console mounts and the run
  panel; do not introduce additional dark neutrals.
- Links are ink with a 1 px underline; hover shifts to signal.
- Focus ring: 2 px signal, 2 px offset. On deep bands, use `--deep-signal`.
- No gradients, no glass, no glow.

### Typography

**Family: Archivo Variable** (`@fontsource-variable/archivo/wdth.css`).
Remove Inter.

Why Archivo: it was drawn for print and signage, it holds up at 13 px, and its
width axis (62–125%) gives a display voice without adding a second family. Set
the display at 110% width and text at 100% — the contrast is in the letterforms,
not in a decoration. It also avoids the Inter / Geist / Satoshi default.

| Token | Size | Line height | Tracking | Weight | Width | Use |
| --- | --- | --- | --- | --- | --- | --- |
| `display` | `clamp(44px, 7.2vw, 88px)` | 0.96 | −0.04em | 650 | 110% | Hero H1 only |
| `section-title` | `clamp(32px, 4.2vw, 56px)` | 1.02 | −0.03em | 620 | 106% | Section headings |
| `panel-title` | `clamp(24px, 2.6vw, 32px)` | 1.15 | −0.025em | 620 | 100% | Workspace and dialog headings |
| `row-title` | 19–24 px | 1.15–1.2 | −0.015 to −0.025em | 620 | 100% | Pipeline, checklist, and use-case titles |
| `lead` | `clamp(17px, 1.5vw, 20px)` | 1.55–1.6 | −0.005em | 400 | 100% | Hero and section intros |
| `body` | 16–17 px | 1.55–1.65 | 0 | 400 | 100% | Prose |
| `interaction` | 14 px | 1–1.5 | −0.01 to 0 | 550–650 | 100% | Buttons, tabs, nav, form actions |
| `compact` | 15 px | 1.5–1.55 | 0 | 400–500 | 100% | Bullets, captions, checklist prose |
| `metadata` | 13 px | 1.4–1.55 | 0–0.04em | 500–600 | 100% | Stage numbers, records, captions, form labels |

Rules:

- **No text below 13 px.** Ever. (12 px is only acceptable for legal copy if
  it is genuinely non-essential; this design uses 13 px.)
- Body measure: 64 ch. Intro measure: 52 ch. Hero lead: 46 ch.
- Sentence case only. No all-caps labels, no tracked-out eyebrows.
- Use `font-variant-numeric: tabular-nums` on stage numbers and data.
- No hard `<br />` in headlines. Let the measure create the rag; set
  `text-wrap: balance` on H1/H2 and `text-wrap: pretty` on paragraphs.
- One type family. No serif accent, no mono costume.

### Spacing

Section rhythm uses a 4 px base. Layout rhythm—not every border, icon, input,
or overlay offset—uses these tokens:

| Token | Value |
| --- | --- |
| `--space-1` | 4 px |
| `--space-2` | 8 px |
| `--space-3` | 12 px |
| `--space-4` | 16 px |
| `--space-5` | 24 px |
| `--space-6` | 32 px |
| `--space-7` | 48 px |
| `--space-8` | 64 px |
| `--space-9` | 96 px |
| `--space-10` | 128 px |

Component geometry such as 1 px rules, icon dimensions, input padding, dialog
offsets, and focus outlines remains exact rather than being forced onto rhythm
tokens.

Applied as:

- Section vertical rhythm: `clamp(64px, 8vw, 112px)`.
- Section heading → content: `--space-7` through `--space-8` (48–64 px).
- Block → block inside a section: `--space-6` (32 px).
- Grid gap: `--space-5` (24 px) desktop, `--space-4` (16 px) mobile.
- Prose blocks generally use `--space-4`–`--space-5`; captions and metadata use
  12–13 px roles.
- Header height: 72 px desktop / 64 px mobile.
- Container: `min(1240px, 100% - 64px)` desktop, `100% - 40px` mobile.
- Vertical spacing snaps to 4 px; favour 8 px multiples.

### Shape and depth

- Radius: **2 px** everywhere. Buttons are rectangles, not pills.
- Borders: 1 px, ink at 14% on paper, paper at 16–18% on deep, and paper at
  16–30% on console mounts.
- Shadows: none. The screenshot’s own edge and the 1 px rule create depth.
- Icons: 18/20 px strokes, ink. Icons never sit in coloured rounded squares.

### Motion

- One page-load moment: the run rail’s rule draws left-to-right (700 ms,
  `cubic-bezier(.2,.7,.2,1)`) and the first stage settles. This is the only
  non-user-triggered motion.
- Interactive feedback: 120 ms colour/border only.
- `prefers-reduced-motion: reduce` disables the rail animation and all
  transitions (already handled in the current CSS; keep it).

---

## 4. Layout

### Grid

12 columns, 24 px gutters, 1240 px max. Splits in use:

- Hero: 5 copy / 7 specimen.
- Problem: 3 headline / 8 explanation.
- Section intro: heading / intro, left aligned.
- Product tour: full-width specimen, then 7 detail / 5 points.
- Use cases: 3 equal columns separated by vertical 1 px rules — no cards.
- Pipeline: 6 stations across; 3 across below 800 px and 2 across below 620 px.
- Record: run table plus three lineage/state/feedback notes.
- Evaluate: heading/intro above a full-width checklist.
- FAQ: 4 heading / 7 explanatory items.
- Everything left aligned. No centered headings anywhere.

### Wireframes

**Hero**

```
┌─────────────────────────────────────────────────────────────────┐
│ AutoEvolve     Pipeline  Workspace  Use cases  Evaluate  FAQ    │
│                                            Sign in  [Request a demo] │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Run leads like                ┌────────────────────────────┐ │
│  a data team.                  │                            │ │
│                                │  Campaigns view            │ │
│  One recorded pipeline from    │  (product shot)            │ │
│  source to publish.            │                            │ │
│                                └────────────────────────────┘ │
│  [Start free]   [See the pipeline]  Campaigns view / all views │
│                                                                 │
│  01───────02────────03───────04────────05────────06            │
│  Ingest   Enrich    Qualify  Prepare   Review    Publish      │
│  Outcomes attach to the run, so the next one starts with evidence. │
└─────────────────────────────────────────────────────────────────┘
```

**Platform index (not cards)**

```
What the loop runs on.
Four capabilities, one shared record.

Research          Find companies, compare fit, and keep the signals
──────────────────────────────────────────────────────────────────
Contacts          Turn company context into qualified contacts
──────────────────────────────────────────────────────────────────
Campaigns         Keep briefs, scripts, assets, and publishing in sequence
──────────────────────────────────────────────────────────────────
Integrations      See what is connected, its health, and recent activity
```

**Product tour**

```
The workspace, view by view.
[Research] [Contacts] [Campaigns] [Integrations]
┌───────────────────────────────────────────────────────────────┐
│                   full-width screenshot                        │
└───────────────────────────────────────────────────────────────┘
Research                              ✓ Company research & signals
Start with the right opportunities.   ✓ Filters, fit scores, watchlists
Explore companies, compare fit…       ✓ Context for your next action
```

**Pipeline**

```
One pipeline. Six stages. Every one recorded.

01────────02────────03────────04────────05────────06
Ingest    Enrich    Qualify   Prepare   Review    Publish
Bring in  Add       Score     Draft     Put a     Send,
companies contacts  fit       outreach  human gate launch,
…         …         …         …         …         or sync
Recorded: source…   provider… score…    draft…    reviewer… channel…
Outcomes attach to the producing run, including replies and meetings.
```

**Run record (deep band)**

```
Every run leaves a record. Every record upgrades the next.

Time   Stage    Result        Record
09:14  Ingest   48 companies  inbound list v3
09:15  Enrich   132 contacts  Apollo, 96% matched
09:16  Qualify  29 passed     fit 70+, dedupe on
09:18  Prepare  29 drafts     direct tone, v2
09:31  Review   27 approved   2 returned, 0 rejected
09:32  Publish  27 sent       Resend, Q4 campaign

Lineage: where every record came from.
State: what was drafted, reviewed, or published.
Feedback: what the outcome changes in the next run.
```

---

## 5. Copy

### Voice

- Plain verbs. “Research, prepare, review, publish” — not “connect, orchestrate,
  leverage.”
- Sentence case. No exclamation marks. No “seamless”, “unlock”, “supercharge”.
- One idea per section. If a sentence could appear on any SaaS page, cut it.
- Maximum two sentences per paragraph; 64 ch measure.
- “Connected” appears at most twice on the whole site.
- Numbers only for real sequences.
- State the limitation once, in the place where it matters (the demo dialog).

### Section-by-section

The table below preserves the audit-stage proposal. It was superseded by the
approved six-stage pipeline narrative and the final copy below it.

| Where | Now | Proposed |
| --- | --- | --- |
| Nav | Platform · Solutions · How it works · Resources · About | Platform · How it works · Use cases · Evaluate · About |
| Hero eyebrow | THE CONNECTED GROWTH PLATFORM | *(removed)* |
| H1 | One AI Growth System. Every workflow, moving towards revenue. | **Run growth as one loop.** |
| Hero lead | Connect sales, marketing, content, and business workflows in one coordinated system—so your team can move from scattered activities to structured execution. | Research, outreach, campaigns, and publishing share one context. Review sits inside the handoff, so your team decides what ships. |
| Hero note | Connected workflows. Clear oversight. Your team in control. | Free workspace. No credit card. |
| CTAs | Start free / Explore the platform | Start free / See the product |
| Problem H2 | Your growth activities shouldn’t work in silos. | **Growth work shouldn’t live in five tabs.** |
| Problem body | Research in one place. Outreach in another… | Research lives in one tool. Contacts in another. Briefs, assets, and publishing somewhere else. AutoEvolve keeps the context attached to the work. |
| Platform H2 | The system behind your next move. | **What the loop runs on.** |
| Platform intro | From finding an opportunity to preparing a campaign… | Four capabilities, one shared record. |
| Tour H2 | See how the work comes together. | **The workspace, view by view.** |
| Tour intro | Explore the actual AutoEvolve product views. No disconnected feature list. | These are the actual product views. Open any one full size. |
| Use cases H2 | A connected approach to everyday growth. | **Where teams use it.** |
| Use case 1 | Build a structured prospecting process | **Prospecting** — Build a list you can defend. Company research, fit signals, and qualified contacts stay together. |
| Use case 2 | Prepare more relevant outreach | **Outreach** — Write with the context in view. Contact details and company research sit beside the draft. |
| Use case 3 | Coordinate campaigns and content | **Campaigns** — Move from brief to publish. Scripts, assets, review states, and results stay in sequence. |
| How H2 | A clearer path from idea to action. | **One loop, five checkpoints.** |
| How intro | Preparation is not execution. Review is a step, not an afterthought. | Every stage leaves a record. Review is a step, not an afterthought. |
| Steps | Set the context / Find opportunities / Prepare the work / Review & approve / Follow the status | **Evidence / Context / Prepare / Review / Publish** (one sentence each, see below) |
| Outcomes H2 | More connected. More intentional. | **What changes when the work shares one context.** |
| Evaluate H2 | Bring your real workflow. Ask the right questions. | **Bring your real workflow to the demo.** |
| Evaluate intro | A useful product evaluation starts with the way your business actually works—not a list of promises. | A product tour is easy. A useful evaluation starts with how your team actually works. |
| Evaluate items | Map your growth workflow / Define your review points / Check the connections | **The workflow** / **The review points** / **The connections** (one sentence each) |
| FAQ H2 | Good questions. Clear answers. | **Before you commit.** |
| FAQ intro | Get to know AutoEvolve before taking the next step. | Straight answers about what the product does and what it doesn’t. |
| Final CTA H2 | See your growth workflows in a whole new context. | **See your loop in the workspace.** |
| Final CTA body | Discover how AutoEvolve can fit the way your team works. | Bring one real workflow. We’ll map it to the product. |
| CTA button | Book a demo | **Request a demo** (honest until booking is connected) |
| Footer tagline | One AI Growth System. Connecting workflows towards revenue. | Research, outreach, campaigns, and publishing — one loop. |

### Pipeline stage copy

1. **Ingest** — Bring in companies, lists, signals, and inbound leads from the
   sources you already use. Recorded: source, time, dedupe key.
2. **Enrich** — Add contacts, roles, firmographics, and verification state to
   every record. Recorded: provider, confidence, last checked.
3. **Qualify** — Score fit, apply exclusions, and keep the reasons behind each
   decision. Recorded: score, rules, version.
4. **Prepare** — Draft outreach, briefs, scripts, and assets in the same
   context. Recorded: draft, model, editor.
5. **Review** — Put a human gate before anything leaves the workspace.
   Recorded: reviewer, decision, diff.
6. **Publish** — Send, launch, or sync, and keep the result attached to the
   run. Recorded: channel, result, state.

Return line under the rail: “Outcomes attach to the run, so the next one
starts with evidence.”

### FAQ (six final items)

1. **What is AutoEvolve?**  
   A recorded pipeline for lead generation. Ingest, enrich, qualify, prepare,
   review, and publish share one workspace, and every stage leaves a record.

2. **How is this different from an AI SDR?**  
   Most tools automate the send. AutoEvolve records the whole run: where the
   lead came from, which provider enriched it, why it qualified, who approved
   the draft, and what happened after it shipped.

3. **What does the free workspace include?**  
   One company and one daily pipeline run, with 30 days of run history. No
   credit card.

3. **Which workflows does it support?**  
   Company research, contact qualification, outreach drafts, campaign briefs,
   script review, asset preparation, publishing states, performance views, and
   connection monitoring. Test your specific workflow in the demo.

4. **What does AI handle, and what needs approval?**  
   AI prepares drafts and organises context. Publishing follows the review gate
   you configure. The exact behavior depends on the workflow, so test yours in
   the demo.

5. **Which integrations are available?**  
   The current workspace shows Resend, Apollo, Hunter, OpenAI, Buffer, Tally,
   and Google Calendar. Confirm availability and setup for your account during
   evaluation.

6. **How should we evaluate it?**  
   Bring one source list, your qualification rules, the review gate your team
   needs, and the tools the run writes to. Then run a real workflow end to end.

### Auth alignment

The final auth pages use the same recorded-pipeline vocabulary as the marketing
page. The table below preserves the audit-stage proposal for context.

| Signup | Now | Proposed |
| --- | --- | --- |
| Eyebrow | FREE DAILY LOOP | *(removed)* |
| Title | Start your first loop. | Start your first loop. *(keep)* |
| Description | One company, one daily evidence-to-publish loop. No credit card, no shared demo workspace. | One company, one daily loop. Free, no credit card. |
| Bullets | One isolated company environment / Evidence, plan, workflow, and a real publish / Thirty days of loop history / No credit card required | One isolated company workspace / Evidence, plan, workflow, and publish / 30 days of loop history / No credit card |
| Submit | Create free account | Create free account *(keep)* |

Sign in: “Welcome back.” / “Sign in to your workspace.”  
Verify: “Confirm your email.” / “One click and your workspace is ready.”

Remove the “FREE DAILY LOOP”, “WELCOME BACK”, and “EMAIL VERIFICATION”
eyebrows. They are the same tell as the marketing eyebrows.

---

## 6. Structure changes

Current order:

1. Hero
2. Problem
3. Platform (four cards)
4. Product tour
5. Solutions (three cards)
6. How it works (five steps)
7. Outcomes (dark)
8. Evaluate
9. FAQ
10. Final CTA
11. Footer

Implemented order:

1. Hero + run rail
2. Problem (memory → recorded run)
3. Pipeline (six explicit stages and their records)
4. Workspace (four product views, one record)
5. Use cases (three columns, no cards, no sequence numbers)
6. Run record (deep band with illustrative run table)
7. Evaluate (source list, qualification rules, review gate, connections)
8. FAQ
9. Final CTA (deep band)
10. Footer

Changes made:

- Remove the hero bottom icon strip. It duplicates Pipeline and consumes
  prime space.
- Present Pipeline as six explicit cards/rows rather than Platform capability cards.
  Same product evidence, less furniture.
- Remove sequence markers from use cases and Evaluate. Keep numbers only
  on the six pipeline stages and run times.
- Keep one caption around the hero screenshot.
- Add a free-tier FAQ item to reconcile the auth page with the marketing page.
- Do not repeat the “booking is not connected” caveat on the page. Keep it in
  the dialog, once, and change the button to “Request a demo.”

Visual QA covered 1440 px desktop, 820 px tablet, 390 px mobile, desktop and
mobile demo dialogs, and the mobile signup page. QA fixes included stronger
header-toggle specificity and a coherent illustrative Review/Publish count.
Console amendment QA verified 1440 px and 390 px hero/workspace/record views,
the closing CTA and footer, light/dark contrast roles, and the dashboard
favicon; the main page remains predominantly light.

---

## 7. Implementation record

Completed in one full pass.

### Tokens and type

- `package.json`: add `@fontsource-variable/archivo`, remove
  `@fontsource-variable/inter`.
- `src/main.tsx`: import `@fontsource-variable/archivo/wdth.css`.
- `src/styles.css`: replace the token block with the palette, spacing, radius,
  and type scale above. Remove the legacy `:root`/`.dark` duplication and the
  `* { letter-spacing: 0 }` rule.
- `index.html`: update title, description, theme colour.

### Marketing page

- `src/components/autoevolve.tsx`: rewrite the section markup and copy;
  keep the tab keyboard logic, the demo dialog logic, the image dialog, the
  mobile menu focus handling, and the IntersectionObserver.
- Add the run rail (pure markup + CSS, no SVG dependency).
- Replace the skewed “A” with a small loop mark (SVG).
- `src/components/ui/button.tsx`: preserve the existing `brand` / `heroOutline` /
  `productTab` APIs while mapping them to ink, outline, and rule-underline
  styles. Remove the blue shadow.

### Auth page

- `src/components/auth.tsx`: copy changes above; remove eyebrows.
- Auth CSS: paper surface, 2 px radius, ink button, 16 px input text, 48 px
  input height, no oversized card radius.

### Quality gate

- Update tests that assert the old H1, nav labels, and demo wording.
- Visual check at 1440, 820, and 390 px, plus desktop/mobile dialogs and mobile
  signup.
- Keyboard behaviour retained for skip link, nav, tabs (arrow/Home/End),
  dialogs, and FAQ.
- Contrast model: body text ≥ 4.5:1; large/display and review-gate signal use
  ≥ 3:1 roles.
- Reduced-motion behaviour retained.
- Lint, typecheck, build, tests.

### What stays

- Routes and the `App.tsx` dispatch.
- Auth API calls and token handling.
- The four product screenshots.
- The honest demo/booking behaviour.
- The tab keyboard interaction and focus management.
- All current factual claims about the product (nothing invented).

---

## 8. Decisions

1. **Narrative.** Use the six-stage recorded pipeline as the site’s spine:
   Ingest, Enrich, Qualify, Prepare, Review, Publish.
2. **Colour.** Use pipeline paper with dashboard-console support:
   `#ECEEE8`, `#0F172A`, `#0C101D`, `#9AA8BE`, and process red.
3. **Logo.** Use the loop mark.
4. **Scope.** Build the full redesign in one pass.
