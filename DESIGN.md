# The Business Backpacker: design system

This top section is the locked system (Hallmark redesign, December 2026, branch `hallmark-redesign`). It overrides everything in the history below. New pages and changes use it as written.

## The system

**One stylesheet.** `site.css` styles every page. It replaced `styles.css` and `editorial.css`. Its first lines are the Hallmark stamp and the waivers on the record; keep them at the top. Every colour and font goes through a token in its `:root` block; no literal colour past it.

**Ground.** Dark racing green is the default ground (`--color-paper #1F3A2B`), with pale paper ink (`--color-ink #F1F4EC`). Marigold (`--color-accent #E0A43C`) is for actions, rules above lists and the hand-drawn marks, never body text on pale.

**Pale bands.** Add `.band-light` to a section to flip it onto pale paper. It redefines the same tokens, so buttons, rules, drawings, logos and focus rings follow without per-component colours. Pale bands carry proof (homepage logos and org chart), outcomes, "At a glance", writing, quotes and every contact block. Alternate dark and pale; never two pale bands back to back.

**Type.** Prata for headings (one weight, no italics), Manrope for everything else (400/500/700), Caveat only for short hand-written notes (`.hand-note`, `.bet-aka`, map dates). Labels are Manrope, a step smaller, sentence case, untracked. No uppercase eyebrows, no middle-dot meta strings (show separate facts as separate spans), no arrows glued to links.

**Layout.** `.container` caps at 1440px with 64/24/16px gutters. Page types:
- Homepage: full-screen hero (headline left, the live portrait right), pale proof band, the three bets, pale contact, sign-off.
- Inner page head (`.page-head`): h1 and lead on 7 columns, a drawing on 5.
- Index rows (Work cases, talks, results, FAQ, offers): a marigold rule on top, hairline between rows, Prata titles, small muted meta above.
- Case pages: reading header, two-column sections (h2 left, prose right), pale outcomes band, learnings as Prata pull quotes, prev/next, pale contact with the form.
- Contact block (`.contact.band-light`): heading block left, the sub, actions and fallback right. One booking link everywhere (cal.com strategy-call).

**Drawings.** Akshat's hand-drawn marks are the imagery: org chart, the three bet drawings, coffee glass, stage, flags, travel doodles, dog. They use the `--d-*` tokens so they recolour on pale. Photographs are documentary: no tape, no tilts.

**Chrome.** `nav.js` renders one row (wordmark, Work, Speaking, About, Book a call); `build.js` pre-renders it into every page. No hamburger.

## Motion

Motion is a separate layer on purpose: Hallmark sets the system, and `public/js/motion.js` (GSAP 3.13 with ScrollTrigger and SplitText, plus Lenis, all vendored in `public/vendor/`) adds the scroll story. Rules:
- The HTML and CSS are the finished page. The script sets its own start states, ends on the static state, never hides anything already on screen, and does nothing under `prefers-reduced-motion` or if the libraries fail to load.
- Transform and opacity only (plus stroke-dashoffset for drawings).
- Every page: the h1 rises line by line; rows, cards and section heads rise in as they arrive; outcome and follower numbers count up; the contact heading lights up word by word and its underline draws.
- Homepage: the org chart inks itself and steps through "your bet, Akshat, your team" with the scroll; logos drift (move the `img`, never its cell, or the multiply blend breaks); the three bets pin and slide sideways, each drawing acting out its problem. Under 60rem nothing pins; the drawings play once.
- About: the twelve-stop journey pins and runs sideways, the dashed route filling in (`.journey-wide`, 60rem wide and 44rem tall or more). Otherwise it stacks and each dashed connector draws with the scroll.
- `public/js/hero-motion.js` keeps the live portrait, coffee glass and their guard: a canvas the browser won't let us read keeps the plain photo.

## Checks before shipping a design change

`node build.js --strict`, then `node ~/.claude/skills/hallmark/scripts/sloplint.mjs <pages> --render`. Expected: 0 FAIL except 30a on the homepage obsession emojis, which Akshat chose to keep (recorded in the stamp). Check 320, 390, 1440 and 1920px, with motion on and with reduced motion.

---

# History


## Architecture and audit
Static HTML and vanilla JavaScript, deployed through Vercel. (Historical: `styles.css` was the shared component system until the December 2026 redesign; `nav.js` injects navigation/footer. `data/cases.js` is the authoritative case content and `build.js` renders 17 case pages from `work/_template.html`, homepage featured entries, and Work categories. Keep BUILD markers intact. The two interactive tools have isolated inline styling and scoring logic. Contact forms, Cal.com, analytics, and embedded media are independent integrations.

The original layout constrained every page and eight navigation links to 720px, used repeating rounded cards and a continuously moving, greyed-out logo strip. Mobile navigation lacked expanded state and keyboard dismissal; several project links were pointer-only. The site already pre-renders cases and uses video facades and lazy images; preserve these advantages. External fonts, media, and booking still depend on third-party availability.

## Direction and implementation
Warm paper, espresso ink, burnt orange, the existing DM Serif Display / DM Sans / Caveat font families, fine editorial rules, deliberate asymmetric compositions. Keep all factual copy, metadata, routes, downloadable resources, case data, and integrations. The homepage adds an original lightweight SVG coffee/hand illustration, crossed-out signature, numbered field notes, a moving strip of unmodified logos, outcome-led dispatches, a speaking photograph, and a personal contact invitation. Shared rules carry the identity across all content pages and generated cases. No added client framework or production dependencies.

The appended house-system block in `styles.css` explicitly overrides legacy component styling while preserving component contracts. The original responsive rules remain available for specialist components such as About's journey photos. Shared navigation adds focus styling, a skip link, active-page semantics, mobile state, Escape dismissal, and keyboard activation for legacy click-only links.

## Validation
See final implementation notes for executed build, browser, accessibility, asset, and route checks. Browser verification scripts and screenshots are local to `/tmp/akshat-check`, avoiding production test dependencies. No lint or TypeScript setup existed in this vanilla JavaScript repository; syntax validation and production generation are the relevant native checks.

## Completed checks and remaining limits
- Ran the original site locally and captured a baseline before changes.
- Chromium checks across 12 representative routes at 1440, 1024, 768, and 390 pixels; desktop/mobile screenshots reviewed for every major page and both tools. No horizontal page overflow or JavaScript runtime errors.
- Every local HTML asset/link target resolves. All 17 generated case routes return HTTP 200 and retain a single H1.
- `npm run build` succeeds. All inline JavaScript blocks and JSON-LD parse; shared scripts pass Node syntax checks; `git diff --check` succeeds. There is no configured lint, TypeScript, or pre-existing test command.
- Axe scans include contrast checks across the 12 representative pages. First-party issues fixed: heading order, tool landmarks and contrast, scroll-region keyboard access, and main landmark naming. Remaining scan findings are inside third-party LinkedIn/Instagram iframe documents (missing image alternatives, player labels, heading order, duplicate landmarks), which this site cannot edit.
- Exercised both tools through to results and the agent picker's restart; verified result layouts at 390px. Verified menu expanded state/Escape dismissal and reduced motion.
- Verified contact success with an intercepted local network response (nothing sent). Restored native required-field validation and ensured the form hides on success. Live submission/delivery and actual booking were not performed.
- Verified deferred Cal.com mounting when the homepage booking disclosure opens. Added a direct booking fallback on pages with embeds. Fonts, social embeds, and calendar still require external providers; no blanket external-link availability guarantee.

## Changed files
`index.html`, `styles.css`, and new `public/images/field-marks.svg` implement the main identity. `nav.js`, `cal-embed.js`, and `contact-form.js` improve shared accessibility/loading/interaction. Work, Writing, Speaking, Content, and Side Quests move contact invitations beneath content. About and Method gain semantic heading refinements; both tools receive aligned colours, focus/reduced-motion support, and main landmarks. `build.js` and `work/_template.html` preserve generated-page semantics and add existing outcomes to homepage dispatches; all 17 case pages are regenerated. `resources.html` receives its new appearance through the shared stylesheet. `data/cases.js`, original logo/image files, SEO values, downloads, and scoring logic are unchanged.

Production deployment follows the Vercel integration on the GitHub `main` branch.

## Follow-up refinements
Removed the homepage geographic strip; shortened the human-gap and brand headings; restored continuous logos with pause/reduced-motion controls; positioned the speaking photo crop to retain headroom; updated all booking destinations and the shared embed to `akshatkharbanda/strategy-call`.

## Illustrations across the site
Added a shared, 9 KB SVG symbol file (`public/images/page-doodles.svg`) with seven page illustrations: country flags for Work, a 10/90 diagram for Method, a notebook and pen for Writing, a microphone for Speaking, conversation bubbles and a camera for Content, an open backpack for Side Quests, and a worksheet folder for Resources. The homepage Selected Work heading repeats the flags. Smaller quotation marks, pen strokes, route endpoints, step connectors, code brackets, sparks, and paper clips carry each visual theme into the page.

Illustrated introductions share a responsive component; mobile puts illustrations below the original introduction. Decorative figures are hidden from assistive technology and do not receive focus. The Method diagram has an accessible explanation. No new animation, raster downloads, JavaScript, or production dependencies. About, existing logos, copy, bookings, and tools are preserved.

Validation: all eight affected pages checked in Chromium at 1440, 1024, 768, and 390 pixels, with desktop and mobile illustrations visually reviewed. All retain a single H1 and have no page overflow or runtime errors. SVG parsed and referenced symbol IDs validated; generated Work route marks are maintained in both build output and fallback rendering.

## Alchemy rework (Oct 2026, branch `alchemy-rework`)
Behavioural-science pass: one primary CTA sitewide ("Book a call" in the nav, on About and, since 10 Dec 2026, under the homepage headline, because ~98% of LinkedIn visitors land on the homepage and few reach Operator; "Book a Shortlist call" on Operator, since Dec 2026), one low-commitment secondary ("Take the AI scorecard →", `10 questions · free · no email`), "How bets stall" (heading: "Every big bet needs ~~a name~~ Akshat on it."), a static logo wall directly under the proof numbers (muted, colour stamp on hover; the auto-scrolling marquee and a later route-map experiment were both retired), pratfalls, peak-end contact and sign-off. Weird elements are rationed: the homepage has exactly two (strikethrough signature, obsession line).

- **Editable copy lives in `data/site.js`** (obsessions, capacity, pratfalls, case artefacts). `build.js` renders it between `<!--BUILD:capacity|pratfalls|obsessions-->` markers. Don't hand-edit inside those markers.
- **Placeholders:** `[[AKSHAT: ...]]` anywhere in `data/site.js` or a served page renders as a yellow badge locally and on previews, and **fails the build when `VERCEL_ENV=production`** (or `node build.js --strict`). Emptying `pratfalls` hides that section entirely.
- **Honest scarcity:** the capacity line only renders when all values are set and before `validUntil`; after that the build hides it and warns.
- **Analytics events:** `cta_click {cta, section}` (hero, nav, about_intro, home_hero), `doodle_click {state, step}`, `consultation_click {source:'operator_contact'}` (Cal), `tool_entry_click {source:'operator_hero'|'operator_scorecard'|'not_found', tool}`, `mailto_click {location:'operator_contact'}`, `obsession_reroll`, `not_found {path}`. Note the existing `tool_entry_click {source:'chooser', tool:'operator'|'creator'}` is the homepage fork, not a tool.
- `404.html` uses absolute asset paths because Vercel serves it at any depth. `hello.js` (console note) loads on every page, tools and generated case pages included.

## Brand green (Dec 2026, branch `brand-green`)
Recoloured to match the LinkedIn banners. Spec colours: racing green `#1F3A2B` (background), marigold `#E0A43C` (accent), pale green `#DDE5DA` (text and illustrations). Fonts unchanged (DM Serif Display / DM Sans / Caveat).

- **Hybrid model.** Reading surfaces stay light (`#EEF2EA`, racing-green ink). Green bands: nav, footer, the hero on home/operator/creator (full-bleed via `box-shadow` + `clip-path`, no overflow), `.cta-block`, `.diagnostic-feature`.
- **Token flip, not per-component colours.** `styles.css` defines the light tokens on `:root, .light-scope` and redefines the same tokens on the green selectors. Anything built on `--text-*`, `--accent`, `--border*`, `--surface` flips automatically. Add `.green-scope` or `.light-scope` to a new element rather than hardcoding colours.
- **Marigold contrast.** Marigold on light is 1.7:1, so on light surfaces `--accent` is ochre `#8A5A0E` (small text) and `--accent-display` is `#A06A14` (24px+ only). Marigold proper is for green bands, buttons (`--marigold` fill, green text, 5.6:1) and decorative strokes. `--green`, `--marigold`, `--pale` are always the raw brand values.
- SVGs: `field-marks.svg#coffee` mirrors the banner (marigold disc, pale glass, green linework; steam/dashes use `currentColor`). `page-doodles.svg` uses `#C98A1E` accents. Tools carry their own token blocks; Cal embed brand colour is set in `cal-embed.js`.
- Checked: text-contrast scan over 15 pages (index, operator, creator, work, about, content, writing, speaking, sidequests, resources, method, 404, a case page, both tools) with zero first-party failures; mobile menu and 390px layouts reviewed.

## Pruning and scorecard (Dec 2026, same branch)
Driven by Vercel Analytics (5 Oct to 1 Dec 2026, ~360 visitors).

- **Pages removed:** Method, Writing, Content, Speaking, Side Quests, Resources, First-agent picker. Each has a permanent redirect in `vercel.json` (Method/Resources/picker → `/operator`, Writing/Content/Speaking → `/creator`, Side Quests → `/about`), with and without `.html`.
- **Merged content:** Creator now holds all six talks (real links), the three featured articles plus a "More bylines and press" list, and the upGrad series line. About holds "Picked up along the way" (credentials, builds, given back, taught) and a "Book a call" button after the intro.
- **Archived cases:** 8 cases carry `archived: true` in `data/cases.js`. `cases.js` exports only non-archived cases, so build, listings, sitemap and browser fallbacks all skip them; their URLs redirect to `/work`. Un-archive by deleting the flag and rebuilding.
- **Nav:** operator zone is Work · About · Book a call (footer: Writing & speaking). Creator zone is About · Let's talk (footer: Working with me).
- **Mobile homepage (≤700px):** pure-CSS reorder. `.chooser-intro`, `.chooser-hero-row` and its inner div become `display: contents`; `.chooser-wrap` is a one-column grid; a `::before` paints the green band behind rows 1 to 3 (label, headline, note); the doors are row 4; obsession and coffee art follow on light tokens. Every item must have `grid-column: 1` or the band pushes it into an implicit column.
- **AI Scorecard (`tools/adoption-scorecard`):** now 3 questions, one option per situation (ideas / head / pilot). Majority wins; a three-way split goes to question 1. Events: `tool_start`, `tool_answer {q, step, situation}`, `tool_complete {situation}`, `consultation_click {source:'scorecard_result', situation}`, all with `version:'3q'`.

## About as the entity page (Dec 2026, branch `about-entity-page`)
About is the page AI answers cite for "who is Akshat Kharbanda", so it carries plain facts as well as the voice. Order (Akshat, 10 Dec): the personal half first (intro, At a glance, the travel map, Picked up along the way), then the business sections at the bottom (What I do with how pricing works, What people say, Results so far, Questions people ask). Quotes are verbatim LinkedIn recommendations; mark cuts with "…". Results use public figures only, each linked to its case.

- **One-liner:** `ONE_LINER` in `data/person.js` is the Person `description`. Keep it word for word the same as the first FAQ answer, `llms.txt`, the GitHub profile README and the Substack about page.
- **FAQ schema comes from the visible FAQ.** `build.js` reads each `<h3 class="faq-q">` + `<p class="faq-a">` pair on about.html into FAQPage JSON-LD and fails the build if none are found. Edit the page, never the schema.
- **Freshness:** bump `ABOUT_UPDATED` in `data/person.js` when About content changes. It drives the visible "Last updated" line and ProfilePage `dateModified`.
- FAQ answers are third person on purpose (the sentence a model lifts); the rest of the page stays first person.

## Motion hero (Dec 2026, branch `motion-hero`)
Akshat wanted the site to stop feeling "vibe-coded". His references were era.world (handmade, paper) and Scrolltide's Heliotrope (a two-tone dithered bust that follows the cursor). Heliotrope is a paid template, so this is an original take: no code or assets from it.

- **Portrait:** `public/images/akshat-coffee.{jpg,webp}` is a 4:5 crop of his Jan 2026 latte photo. `public/js/hero-motion.js` prints it on a canvas as an ordered dither in marigold and pale on racing green. A head-and-shoulders mask drops the café background. On load it prints top to bottom. The cursor develops the real photo inside a soft circle, throws off a few marigold sparks, and tilts the print up to 7°. On touch screens the print runs when the portrait first scrolls into view, then develops the face once on its own; tapping develops it again.
- **Live glass:** the `field-marks.svg#coffee` drawing is inlined on the homepage. Steam leans toward the cursor, the glass tilts, and the drink sloshes on scroll or on "shake for another", settling level on a damped spring. The shake-for-another-obsession button is unchanged.
- **Type:** headline words rise from behind their line. The signature's "Artificial" is struck through live, then "Akshat" and the hand note write in.
- **Phones:** the portrait and glass stay below the doors so the mobile door-click measurement isn't disturbed. The print sits on its own green plate there.
- **Fallbacks:** without JS the plain photo shows. With reduced motion the dither is static, the reveal still works on hover, and nothing animates by itself. A CSS failsafe shows the headline after 1.6s if the script never runs. Loops pause off-screen, and there are no dependencies (GSAP and Lenis were considered and weren't needed).
- **Operator (`public/js/motion.js`):** live on Operator only. Akshat reviewed About and Work on the preview (10 Dec) and chose not to ship motion there, but the script still contains their code paths (reveals, travel-map route, photo drops), so adding the script tag and the inline `js` class to those pages turns them on. It's one shared script keyed off classes the pages already have, so `build.js` output is untouched. Page titles rise word by word. Blocks fade up in staggered batches as they enter, and the `rv` classes are removed afterwards so hover transitions still work. On Operator, each "How bets stall" failure is struck through in ochre as its row arrives, then the offer slides in beside it; the evidence numbers count up, and the org-chart doodle inks itself before the gap pops in. On About, the dashed route between stops draws with scroll (a mask over the dashed path), the prints drop in and settle, and the photo blocks drift slightly slower than the page. Anything already on screen at load is left visible (no flicker). Nothing is hidden until the script runs (`.motion-ready`), and reduced motion skips the whole script.

## One menu, no doors (Dec 2026, branch `simplify-sitemap`)
Analytics, 16 Nov to 16 Dec 2026: 102 homepage visitors, 34 picked a door (33%), zero clicks on the homepage "Book a call". Visitors arrive from LinkedIn wanting to know who Akshat is, not to choose between "work with me" and "create with me". So the fork is gone.

- **Sitemap:** `/` (hero + the old Operator pitch) · `/work` (+ case pages) · `/speaking` (was `/creator`) · `/about` · `/tools/adoption-scorecard` (not in the menu). `operator.html` is deleted; `creator.html` was renamed `speaking.html`.
- **One menu everywhere** (`nav.js`, no zones): Work · Speaking · About · Book a call. Book a call goes to `/#contact`. Footer keeps Book a call plus socials.
- **Homepage:** current headline kept ("I build the system behind your biggest global bet"); the parenthetical became Operator's who-it's-for line. Below the hero: evidence strip, logo wall, "Every big bet needs Akshat on it" stall table, Dispatches, the open-letter contact band, the sign-off dog. Operator's org-chart doodle was dropped; the scorecard moved from a hero button to one line under the stall table. Body classes `home page-chooser page-home` (`.page-chooser` = hero styles, `.page-home` = what used to be `.page-operator`).
- **One booking link:** every CTA uses `strategy-call`, including Speaking (was `content-call`).
- **build.js:** featured cases, capacity and pratfalls now render into `index.html`; Service JSON-LD moved to `/` (`/#service`); Speaking keeps the ProfilePage schema.
- **Redirects:** `/operator` → `/`, `/creator` → `/speaking`; everything that pointed at either now points straight at the new target (no chains).
- **Events renamed:** `consultation_click {source:'home_contact'|'speaking_contact'}`, `mailto_click {location:'home_contact'}`, `cta_click {section:'speaking_hero'}`, `tool_entry_click {source:'home_stall'}`. The `tool_entry_click {source:'chooser'}` door event no longer fires. Baseline to beat: homepage → any booking click.
- **"Every big bet" section, round 2 (same branch):** the four-row stall table became three picture cards, problem first, ~80 words in all (was ~200). Each card: an inline SVG doodle in the site's ink + marigold + Caveat style (labels max 3 words, after the team-hub "How it works" guides), a small service tag (AI transformation / AI adoption / AI builds), the buyer's problem as the title, one line on what Akshat does, one proof link to the matching case. Then one line, "Most teams are two of these at once.", Book a call and the scorecard link. The evidence strip was removed because its numbers now sit on the cards. The org-chart doodle sits beside the section heading and draws when scrolled into view (`.will-draw` → `.is-drawing` in motion.js). Offer names (Shortlist, Business Case, First Version, Next Bet, Executive AI Session) now appear only on About. New events: `cta_click {section:'home_bets'}`, `tool_entry_click {source:'home_bets'}`.
- **Round 3 (same branch):** heading "Every big bet needs ~~a name~~ Akshat on it" removed. The org-chart doodle now sits beside the logo wall in one `.proof-band` (4-column logos on desktop, 3 on phones). Card titles are no longer AI-only ("Too many ideas", "Launched. Then ignored.", "It all lives in one head"); service tags removed; the cards section has a visually hidden h2. Dispatches from the field and the "Most teams are two of these" close are removed, so the cards lead straight into the contact band. `buildIndex()` skips when `index.html` has no `BUILD:featured-cases` markers. The homepage no longer links the scorecard. Homepage is now about 200 words.
- **Round 4:** the proof band is top-aligned (doodle left, logos right), and the doodle has its own label ("Every big bet needs an owner") at the same height as "Across classrooms & boardrooms". The cards carry the service names again, cheekily, as a marigold Caveat line above each title: "your CEO calls it **AI Transformation**", "your CHRO calls it **AI Adoption**", "your COO calls it **AI Delivery**" (`.bet-aka`). Who calls it what echoes the org chart doodle.
