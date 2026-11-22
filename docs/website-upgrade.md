# AutoEvolve marketing website upgrade

## Scope and phases

The existing React/Vite marketing website is the base. The dashboard is a separate product; this upgrade does not modify its source or backend.

| Phase | Scope |
| --- | --- |
| 0 | Shared brand, accurate founder-led positioning, current product previews, real signup CTA, metadata, existing conversion behavior. |
| 1 | Refine hero and navigation using the approved light, product-led visual reference. |
| 2 | Restructure product storytelling around Commercial, Research, Contacts, Outreach, Replies and Workflows. Use actual application UI and focused crops. |
| 3 | Evidence and founder control, verified account-access information, FAQ and final CTA. |
| 4 | Refine signup, sign-in and verification screens. Preserve the original requests and session behavior. |
| 5 | Full production build, tests, accessibility/performance review, actual backend integration checks, staging and release. |

## Phase 0 implementation

- Use the exact original company artwork and the application light/dark logo variants; use the application favicon.
- Share light-theme tokens from the branded application: primary `#0964df`, text `#171923`, surface `#f8f9fb`, muted `#626775`, border `#e5e7eb`, white `#ffffff`.
- Keep the existing one-page section hierarchy and IDs. Update copy to the founder-led outbound journey and remove obsolete campaign/provider/plan claims.
- Feature the existing Phase 9 application Home preview, with Commercial, Companies, Outreach and Workflows in the product gallery. All figures are illustrative sample data, not customer results. Original JPEGs remain in the repository but are no longer used on the page.
- Replace disconnected demo CTAs with real `/signup` links. Preserve `?demo=1` and `#book-demo` as an informational dialog without any personal-data form or network call.
- Update metadata and social card. No Pexels or other external stock-image calls; no API credentials in source.
- Retain all original auth endpoints, payload expressions, verification flow, redirect, Cloudflare Pages proxy, CSP, asset paths, dependency versions, and routes. No backend or dashboard modifications.

## Verification and limitations

Phase 0 verification is isolated from production:

- All ten TypeScript source/test modules transpiled without syntax errors using the locally installed TypeScript compiler; this does not establish semantic type correctness.
- A browser preview renders the updated marketing and auth components using a locally available React 16 compatibility runtime (React 19 project dependencies and production font are not available). Button/dialog/icon compatibility primitives are used in the preview only, with no network or real authentication calls. The production project keeps its original React 19/Radix/Lucide stack.
- Sixteen route/viewport render checks: homepage, signup, signin, verify at 1440, 1024, 390 and 320 px. No horizontal document overflow, unloaded images or browser exceptions in the completed checks.
- Preview interactions: product tabs by pointer and keyboard, image expansion, legacy demo dialog without a form, mobile navigation and Escape, signup href checks. The preview is not a full accessibility or integration test.
- Updated existing marketing tests to reflect the intended new behavior; original auth tests untouched. They must still be run with the actual lockfile dependencies.
- Offline `npm ci` failed because required packages are not cached. The installed Node version is also below some transitive dependency engine requirements. Use a supported modern Node version and `npm ci` in the real project environment before production checks.

No production deployment has been made. Phase 1 starts from this package; full homepage restructuring is intentionally deferred.

## Complete homepage V2 (Phases 1–3)

- Replace the former long pipeline-oriented homepage with a light, product-led, split hero, four-link navigation, compact benefit strip, founder introduction, interactive product gallery, six-stage journey, two focused product detail examples, founder-control section, account creation, FAQ and final CTA.
- Keep existing in-page targets (`pipeline`, `workspace`, `use-cases`, `record`, `evaluate`, `faq`, `problem`) and the legacy demo deep links. The navigation links prioritize Product, How it works, Why AutoEvolve and FAQ. All signup CTAs use `/signup`; sign-in stays `/signin`.
- The four gallery tabs keep keyboard arrows/Home/End and full-size product dialogs. The homepage uses the actual branded application screenshots from Phase 9, with illustrative data clearly identified. Two additional WebP crops are taken from the actual Commercial and Outreach screenshots.
- New styling is scoped to `.marketing-v2`, leaving the authentication UI intact. No auth components, API request code, routing, provider proxy, dependency manifests, environment files, CSP or Vite config changed in V2.
- Optional real Pexels photograph: the founder-control section uses a local image when `founder-photo.ts` contains successfully retrieved metadata. Otherwise it uses the actual Outreach preview. No external photo fetch occurs at runtime and no credential is stored.
- The development-only `scripts/fetch-founder-photo.mjs` retrieves search results through the authenticated Pexels API, selects the requested photo ID (default 5273566, Monstera Production), validates the returned HTTPS JPEG and writes a local asset and source attribution. Run `node scripts/fetch-founder-photo.mjs` after setting `PEXELS_API_KEY` privately in your terminal; optionally set `PEXELS_QUERY` or `PEXELS_PHOTO_ID`. The key is not included in this repository or the browser bundle. Direct image retrieval was blocked by DNS in this environment; the optional photograph is not included in the delivered archive. See https://www.pexels.com/photo/businessman-working-on-laptop-at-table-in-office-5273566/.

### V2 verification

- 11 TypeScript modules transpiled without syntax errors; the optional Node retrieval script passed `node --check`.
- 16 isolated browser route/viewport checks (homepage, signup, signin, verify, at 1440/1024/390/320 px), no document overflow, browser exceptions, or unloaded images in the checks.
- Existing preview interaction checks: signup links, gallery pointer/keyboard navigation, screenshot expansion, mobile navigation/Escape and legacy demo information dialog. Updated marketing test source for the revised navigation and section structure; no auth test changes.
- The screenshot collection includes source-rendered desktop/mobile views and product/detail sections. Offline React 16 compatibility runtime substitutes for unavailable React 19 dependencies and some icon/dialog primitives. Production font, semantic type checking, Vitest, production accessibility and live authentication checks remain pending.
- `npm run build` was attempted; missing `vite/client` and `vitest/globals` types block it in this environment. No deployment performed. Auth conversion UI remains the Phase 0 version; full auth redesign (Phase 4) and production release review (Phase 5) are not part of this homepage package.

## Focused Phase 1 refinement (approved checklist, on top of V2)

This iteration treats the V2 homepage as the working baseline. It replaces only the header, hero and first transition; the detailed product gallery, six-stage journey, feature examples, founder-control section, FAQ, footer, authentication screens and routing remain as in V2.

- 70px desktop header with centered section navigation and existing signup/sign-in links; desktop Product disclosure and corresponding mobile product links activate existing gallery views. No new routes or network calls. Disclosure closes on Escape, outside pointer or focus movement, and layout breakpoint changes. Selected gallery tab receives focus. Existing hash anchors and active-section tracking remain.
- Centered two-sentence hero, 66px headline at 1440px, restrained navy typography, 18px supporting copy, 46px desktop CTA height, existing AutoEvolve blue palette. The real Home screenshot is framed at 1120px at a 1440px viewport. The same approved headline and brand artwork are retained.
- Responsive image uses a WebP conversion of the actual branded application mobile screenshot (390 × 844, not an AI-generated mockup) for widths up to 600px, retaining desktop screenshot above that width. Full-size preview opens the matching image. Sample data remains labeled in frame and caption.
- Replace the former benefit strip and standalone introduction with a connected four-stage Define / Discover / Connect / Learn rail linked to the existing gallery. Preserve the `problem` anchor and the original detailed six-stage `pipeline` section.
- Preserve the existing Pexels fallback and retrieval script. No new stock photo has been downloaded or embedded in this phase.

### Phase 1 verification

- Five isolated browser viewport checks at 1440, 1024, 768, 390 and 320px: no document horizontal overflow, unloaded images or browser exceptions; correct desktop/mobile hero asset selected. Full-width desktop hero and responsive/mobile screenshots included.
- Verified all four desktop dropdown links, Escape and focus return, outside-pointer dismissal, keyboard Tab navigation, mobile product link, mobile Escape dismissal, viewport-change dismissal, four transition links, hero Explore product navigation, gallery keyboard navigation and full-size responsive image dialog. Existing signup CTA href checked. Updated and added marketing Vitest test cases; auth tests untouched.
- Preview uses the locally available offline React 16 compatibility runtime and approximate icon/dialog primitives, not the production React 19/Radix/Lucide stack or installed Archivo font. The full production build, semantic type checking, complete accessibility review, auth integration tests and live deployment are not complete. Offline dependency installation fails with `ENOTCACHED`; `npm run build` fails because `vite/client` and `vitest/globals` type definitions are unavailable.
- Compared to V2, only `src/components/autoevolve.tsx`, `src/styles.css`, `src/test/autoevolve.test.tsx`, and this document are modified, plus the new `src/assets/current/home-mobile.webp`. No original files removed. Existing auth endpoints, proxy, routing, hosting configuration, package manifest, lockfile and environment files are unchanged. The production dashboard source is not modified.

## Phase 1.5 — Professional design cleanup (approved 13-point scope)

This pass consolidates the marketing presentation instead of adding sections. The approved centered hero, real logo, responsive application images and original conversion paths remain.

- Shared brand tokens are the sole source for marketing canvas, surface, ink, muted ink, border and blue. Remove the decorative eyebrow dot/pill, checkmark note, browser chrome, nested pale-blue showcase and repeated blue icon containers. Refine the hero to weight 580, tracking -0.035em and line height 1.11. Retain the approved headline.
- Product disclosure keeps neutral Lucide icons, consistent rightward navigation arrows and the existing keyboard and dismissal behavior. Gallery tabs become text and an underline. The four stage labels (Define / Discover / Connect / Learn) are integrated into the product gallery, replacing both repeated journey sections. Keep `#pipeline` at the introductory heading, `#problem` as a legacy alias, and `#workspace` at the gallery tabs. Retain all other original navigation anchors, including `#evaluate` on the final CTA.
- The two product examples use open editorial rows and actual crops, not tinted cards. FAQ uses divided details/summary rows. The final CTA incorporates account creation guidance. The founder-control section uses the actual Workflows preview as its fallback, avoiding a third Outreach illustration; the optional local Pexels photo integration remains intact.
- Rebuild the stylesheet into shared base/tokens, buttons/brand, dialog, existing authentication rules, and one scoped marketing system. Remove obsolete hero, pipeline, feature card and other earlier-generation overrides. Retain reduced-motion behavior and auth breakpoint rules. The production font and library dependencies are unchanged.
- Keep lazy loading for below-fold images. In full-page screenshot capture, explicitly scroll each image into view, await decoding, then return to the top. All seven rendered image elements loaded successfully in each of the five homepage viewports. All four gallery assets loaded on selection.
- Source and static contract verification: original Phase 1 auth component, API calls, payloads, App routing, proxy, CSP, dependency files, environment files, brand assets, existing screenshots and asset retrieval script unchanged. No network operation introduced or removed. Original dashboard source not modified.

### Phase 1.5 verification

- Five homepage viewport checks (1440/1024/768/390/320 px), nine auth route/viewport checks (signup, signin, verify at 1440/390/320 px). No horizontal document overflow or page exceptions in these checks. Existing anchors resolve. At 1440px the full homepage preview is 4588px tall versus approximately 6423px in the saved Phase 1 preview (approximately 29% shorter). Height depends on fonts and expanded states.
- All four product dropdown destinations, selected image loading, Escape and focus return, mobile product menu selection, keyboard gallery navigation, image expansion, FAQ opening, existing signup links and legacy anchors checked in the isolated preview. Updated original marketing tests for intentionally consolidated sections; auth tests untouched.
- Preview renders actual modified source with the existing offline compatibility runtime and approximate icon/dialog primitives. It is not the production React 19/Radix/Lucide/Archivo environment. Full production accessibility, semantic TypeScript, Vitest, and live authentication checks remain pending. `npm run build` still reports missing `vite/client` and `vitest/globals` types. No production deployment. Real Pexels photo retrieval remains outstanding, and no API key is present in the website source.

## Phase 2 — Product storytelling (approved 13-point checklist)

### Objectives and scope

1. Preserve Phase 1.5's actual brand, centered hero, neutral design tokens, navigation, typography and conversion paths.
2. Explain the real founder-led journey from market definition to customer conversations and learning.
3. Replace generic product overviews with actual source-rendered detail crops and full workspace previews.
4. Differentiate the four existing gallery views (Commercial, Companies, Outreach and Workflows) with concrete tasks.
5. Connect each capability to a founder decision rather than abstract automation claims.
6. Use dedicated mobile captures of the actual responsive application instead of scaling dense desktop UI to phone widths.
7. Keep the consolidated one-page structure: one four-tab gallery, two editorial examples and one founder-control section. No new standalone journey or feature-card grid.
8. Retain neutral surfaces and outline icons; keep image expansion controls outside the product captures.
9. Show company evidence, buyer mapping, distinct draft approval/sending, proposed validation experiments and governance limits.
10. Label illustrative sample data. Keep estimates distinct from measured results. Do not invent meeting projections, automated sending, customer logos or guaranteed outcomes.
11. Retain Start free, Explore product, existing gallery navigation and legacy section anchors.
12. Preserve auth API calls, payloads, routes, cookie forwarding, hosting configuration, dependencies and original dashboard source.
13. Verify responsive rendering, image dimensions/loading, keyboard gallery navigation, preview selection, dialogs and conversion links. Production dependency/build verification remains separate.

### Implemented changes

- The four existing main gallery tabs and product-menu destinations remain unchanged. Commercial offers ICP criteria and priority-account previews, Outreach offers draft review and the reply inbox; their corresponding explanations and image captions update together. Company research shows the saved evidence drawer, and Workflows shows the proposed experiment and success threshold. The six-stage founder journey has not been reintroduced.
- The two existing editorial rows now focus on buyer recommendation evidence and score interpretation. Their layout alternates left/right on desktop and stacks in reading order on mobile. The Scores example switches between the actual cold-reply benchmark band and expected outreach outcomes; the latter explicitly leaves meetings unestimated. These are static source-derived demonstrations, not a live calculator or real account data.
- The founder-control section uses the existing optional, local Pexels integration if populated; otherwise it presents the actual resolved governance scope and limits, rather than duplicating the Workflows plan image. The photography retrieval script remains development-only. Photo retrieval is still unavailable in this environment, so no stock photograph or API credential is bundled.
- Every new detail visual has a dedicated mobile image, an actual asset dimension declaration and a caption. The gallery's Open full size control opens the associated desktop workspace or mobile detail, with matching alt text and dimensions. Editorial expansions open the original detail. The image dialog records the initiating focus target for Radix focus restoration; full production accessibility testing is outstanding.
- No new color tokens, dependencies or marketing sections were introduced. Header and hero visual treatment, FAQ, final conversion section, footer and authentication components are unchanged. New CSS stays within the existing scoped product/editorial rules.

### Asset provenance

The new WebP assets were captured from the final branded AutoEvolve dashboard source using the saved `autoevolve-brand-review/fixture.html` offline compatibility preview. These are screenshots of actual application components with isolated illustrative fixtures, not reconstructed application illustrations. The marketing website explicitly labels them as sample data. Product-detail captures remove only preview overlay/sticky outer chrome from the screenshot region; product styles and component content are preserved. Seeded draft/reply sample copy uses the AutoEvolve name rather than the old Indataflow placeholder. The shortlist shows two locally selected example accounts in an unsubmitted selection, not a real saved shortlist.

| Asset family | Captured component/state |
| --- | --- |
| `commercial-icp*` | Expanded ICP criteria; desktop full workspace and actual mobile profile |
| `commercial-selection*` | Actual top-50/selection controls, three passes and sample 2-of-5 selection; desktop table fits its source viewport and mobile shows the real selection-progress card |
| `companies-evidence-full`, `research-evidence*` | Company drawer Research tab / Website & directory evidence |
| `outreach-v2`, `outreach-message*` | Selected email draft and recipient context; actual mobile selected-message view |
| `replies`, `outreach-replies*` | Recorded inbound message, context and existing reply actions |
| `workflow-proposal*` | Stored validation-plan summary and limits |
| `research-buyer*` | Primary contact recommendation with evidence and unknowns |
| `commercial-range*` | Cold-reply benchmark range and recorded sample marker |
| `commercial-outcomes*` | Planned sends and expected reply journey; meetings not estimated |
| `workflow-governance*` | Validated workflow awaiting approval, resolved action and limits |

Original Phase 1.5 screenshots and logo files remain present and unmodified; all new assets are local and optimized WebP files. No runtime dependency on Pexels or external image services.

### Phase 2 verification

- All 13 TypeScript source/test/config modules transpiled with no syntax diagnostics. Checked 32 image dimension declarations against 28 distinct actual local asset files.
- 182 isolated browser assertions passed across 1440/1024/768/390/320 px homepage layouts, plus signup/signin/verify smoke layouts at 1440 and 390 px. Checks cover all main gallery and alternate views, appropriate responsive image selection, image decoding, no horizontal page overflow, browser exceptions, keyboard arrow/End navigation, desktop/mobile product menu destinations, image expansion and dismissal, legacy anchors and signup links.
- Five new marketing test declarations cover responsive product assets, priority-account selection, draft/reply switching, range/outcome examples and full-size preview dimensions. Existing auth test files are unchanged. The original marketing tests were retained, with the research-image assertion updated for the actual new asset.
- The full-page captures were made only after all displayed images decoded. The desktop page is approximately 5012px high at 1440px in the compatibility preview; it retains the six-section narrative and has not reintroduced a duplicate journey. The exact height varies with font and chosen gallery views.
- The review package contains actual modified-source screenshots with the inherited offline React 16 compatibility runtime. The installed production React 19, Radix, Lucide and Archivo rendering, semantic TypeScript, full Vitest/lint and live authentication integration tests remain unverified. `npm ci --offline --ignore-scripts` failed (`ENOTCACHED`); the build still reports missing `vite/client` and `vitest/globals` type declarations. Dependency engine warnings also indicate the deployment Node version should be checked against the locked dependencies. No dependencies were changed and no production deployment was performed.

## Phase 3.1 — final design refinement

- Preserved the approved hero headline, logo, primary palette, product content, routes and conversion destinations. No new sections or assets.
- Moved the Home expansion button into its caption, outside the product image; retained the accessible name, existing preview handler and gallery link.
- Matched preview expansion controls at 40px minimum height and 13px text; normalized captions to 13px and aligned their actions. White gallery/editorial frames replace the former neutral-gray inset; existing screenshot colors are untouched.
- Balanced section headings, relaxed tracking to -0.03em, standardized intro measure to 62ch, and aligned editorial spacing to the existing scale.
- Stack the product, editorial, governance, FAQ and CTA grids at 820px instead of 760px; keep the approved hero breakpoint. Keep Start free visible at 320px with compact, nonwrapping header spacing. Alternate preview controls have 44px minimum height on mobile.
- Added a regression test for the Home expansion placement and dialog opening.
- Isolated Chromium review: 84 assertions passed across 1440, 1024, 820, 768, 390 and 320px; checked all four main gallery views and alternate previews at 1440, 768 and 390px. Images decoded and no horizontal document overflow or browser exceptions in these checks. Inspected desktop hero, tablet gallery, and 320px header; corrected initial small-screen CTA wrapping and repeated checks.
- Preview uses inherited React 16 compatibility code, substitute icons/dialogs and fallback font, with the modified marketing source transpiled into that fixture. It is not a production React 19 build; keyboard dialog dismissal/focus and production accessibility remain Phase 3.5 work.
- No claims, photography, authentication UX or backend contracts changed; those are separate subphases. Actual Pexels photograph remains unavailable.

## Phase 3.1B — visual expression and purposeful motion

- Approved reference direction: Amplitude for color and product staging, Dropbox motion guidelines for interaction feedback, Attio for product composition. Adapted these principles to the existing AutoEvolve brand rather than copying an external layout or creating a new product identity.
- Preserved the approved headline, actual logo, six-section architecture, all product assets and existing conversion links. Marketing-only tokens add pale blue `#EAF2FF` for the single product stage and deep navy `#0B1930` for founder control. The closing CTA uses the existing brand blue `#0964DF` with white text and a white primary button. Application and auth colors are unchanged.
- Increased the desktop hero cap to 76px, section headline cap to 52px and feature headline cap to 38px. Product and editorial section introductions now align heading left and description right; stack at <=820px. The legacy `#problem` anchor is absolutely positioned inside `#pipeline` so it does not occupy a grid cell. Retained the 320px header CTA and actual responsive images.
- Added three user-selected founder-control previews (Evidence, Preparation, Authorization), reusing the actual company research, draft review and governance assets. Default is Authorization. Preview clicks only change local presentation state; no network action or execution. Optional existing local Pexels-photo integration is retained (unpopulated); if a photo is configured it remains the visual instead of the three-view fallback.
- Motion is finite CSS animation and transitions: 420ms hero-copy reveal, 480ms product-stage reveal after 120ms, 220ms incoming story fade, 300ms incoming image fade, 180ms dropdown reveal/chevron transition, 160ms button color transition and 100ms press feedback, 200ms FAQ-answer reveal. No autoplay, scrolling animations or added dependencies. The native FAQ close remains immediate; existing Radix dialog open/close motion is retained. Image fades are incoming-only, not a simultaneous two-image crossfade. Desktop product stage reserves minimum height (700px) to reduce movement when switching views; tablet/mobile height follows the real image and text so no content is clipped. New animations run only when reduced motion is not requested. Existing global reduced-motion rules remain in place.
- Review: six viewport widths (1440, 1024, 820, 768, 390, 320) in isolated Chromium using the inherited React 16 preview, all main/alternate gallery views, founder-control selections, image decoding, document overflow, header CTA, and no page exceptions. Additional checks cover main gallery ArrowRight/End/Home focus, Product dropdown Escape/focus restoration, keyboard activation of Evidence, preview dialog via its close control, FAQ keyboard expansion, computed section colors, CTA href and reduced-motion/default-motion settled states. All passed. Source-rendered screenshots were captured with reduced motion for deterministic review. One new Vitest test covers the three control preview choices and sample-data label; the full test suite is not run.
- Visual fixes during review: corrected the legacy anchor's grid placement, adjusted trust heading width/size to avoid awkward three-line composition, and increased reserved desktop product stage height. No changes to authentication source, proxy, routes, dependencies, hosting, actual application source or image assets. No new network calls. Photography retrieval remains separate from this phase.
- Build gate: `npm ci --offline --no-audit --no-fund` failed with `ENOTCACHED` for `yocto-queue`; `npm run build` failed with missing `vite/client` and `vitest/globals` declarations. Locked dependency engine warnings remain with Node 22.16.0. Full production rendering (React 19/Radix/Lucide/Archivo), semantic TypeScript, Vitest, production dialog keyboard/focus and live authentication remain pending. No deployment.

## Phase 3.1B correction — integrated color (3.1C package label)

This is the approved correction to 3.1B, not a new marketing phase. Reference: Aivox by Musa (https://dribbble.com/shots/26925025-Saas-Landing-Page) for blue atmosphere around product, Sync by Outcrowd (https://dribbble.com/shots/21628387-Sync-Landing-page-design-for-the-CRM-platform) for localized editorial product color. AutoEvolve's actual logo, product imagery, content, routes and controls remain unchanged.

- Continuous white marketing canvas; static radial blue atmosphere behind the hero, returning to white before the next section.
- Gallery copy and tabs on white; pale-blue gradient confined to the image stage, with a single white product frame.
- Founder-control text on white; deep navy confined to the interactive figure, including its controls and captions. White focus ring only inside this dark figure; default blue focus ring on light CTA.
- Open centered white CTA, existing blue signup and neutral exploration actions. No saturated full-width band.
- Existing type and animation system preserved; responsive stage padding and more compact authorization/CTA spacing.

Verification: actual stylesheet and unmodified component rendered with inherited offline compatibility runtime at 1440, 1024, 820, 768, 390, 320px. All six viewport checks passed, including decoded images, document overflow, main tabs, three founder controls, alternate ICP/reply/score views, reduced-motion setting, normal animation names, computed color placement, keyboard tab selection and signup target/color. Full desktop and mobile compositions visually reviewed before and after adjusting the radial fade and CTA spacing. The navy authorization view and desktop gallery/CTA were also inspected at full size. The responsive image assets are unchanged. No new marketing content or functional code changes.

Production build attempted: blocked by missing vite/client and vitest/globals type dependencies (TS2688). Full production runtime, font, accessibility, automated tests and live authentication remain pending. No deployment. The reference comparison is qualitative, not an exact reproduction of the referenced designs.


# AutoEvolve — final art-direction refinement (Phase 3.1D)

Baseline: corrected Phase 3.1B / phase31c. Only marketing CSS and this documentation are modified. No React logic, auth routes, endpoints, product assets, dependencies or deployment files changed.

## Checklist and evidence

1. Hero proportions — passed isolated screenshot review. 1440px: 76→66px, 580→500 weight, dashboard top 528→457px; width 1120→1160px. Primary CTA remains prominent; secondary is now plain text with a hover/focus affordance. See comparison-hero.png.
2. Hero color composition — passed isolated review. Static stronger radial atmosphere behind dashboard; fades to white at section end. White canvas remains. See hero-full-1440.png and overview.png.
3. Product depth — passed isolated review. Offset pale-blue pseudo-element behind foreground screenshot, asymmetric spacing and restrained shadow, no clipping of actual product. Research image alignment corrected after first screenshot. See gallery-1440.png and gallery-1-1440.png. Sync reference informs overlap, not its tablet frame or marketing metrics.
4. Founder-control depth — passed isolated review. White section, white tabs and captions, navy confined to offset pseudo-element behind actual image. No new dark card. See control-authorization-1440.png and mobile counterpart.
5. Typography — implemented and locally reviewed. 66px/500/1.11 hero, 46px main section maximum, 34px feature maximum, 18px lead. Browser fallback screenshot and separately captured local static Archiv0 (Archivo) face reviewed. Actual @fontsource-variable/archivo production rendering remains pending; no font files added or distributed. See archivo-before-1440.png and archivo-after-1440.png.
6. Interactions — passed isolated browser tests at 1440, 1024, 820, 768, 390, 320px. Gallery tabs, alternate ICP, reply and outcome views; three founder-control views; image decoding; overflow; reduced motion; normal entrance animation; hero image expansion/close control; keyboard ArrowRight; signup URL; localized background colors and overlap bounds. The existing compatibility runtime is not production React/Radix; full accessibility and live auth remain pending.
7. Complete composition — reviewed default full desktop and mobile captures plus before/after; Aivox and Sync actual Dribbble images consulted for proportions and layering respectively. Not a pixel match, and no claims of measured conversion improvement. See comparison-page.png, full-1440.png, full-390.png.

## References
- Aivox: https://dribbble.com/shots/26925025-Saas-Landing-Page
- Sync: https://dribbble.com/shots/21628387-Sync-Landing-page-design-for-the-CRM-platform

## Release limitations
Offline npm ci fails with ENOTCACHED (yocto-queue package); locked dependencies also warn about Node engine requirements. Production build attempted, did not complete. Existing npm manifests unchanged. Production font, semantic TypeScript, Vitest, full accessibility and backend integration remain pending. No deployment. No photography added; the existing Pexels integration remains unchanged. Review screenshots use actual source-rendered product assets with sample data and inherited offline compatibility runtime, not production.


# AutoEvolve — final product art direction / glass presentation (before Phase 3.2)

Baseline: final art-direction archive. Reference: Sync by Outcrowd (https://dribbble.com/shots/21628387-Sync-Landing-page-design-for-the-CRM-platform), with Aivox hero proportions retained. Apple-inspired glass refers to local translucent highlights, gradient depth and a glass rim; not a copy of Apple's system UI. No production dashboard, auth or hosting changes.

## Checklist

| Objective | Result and evidence |
| --- | --- |
| Bold feature headings, icons, short copy and CTA | Implemented. 650 weight, responsive 28–40px feature titles. Semantic Lucide icon in each gallery stage, buyer, benchmark and founder-control heading. Gallery CTA uses /signup; feature and control CTAs select existing gallery views. See gallery-0-1440.png and editorial-1440.png. |
| Glass-inspired product presentation | Implemented. Blue gradient offset backdrop, translucent inset highlight with optional CSS backdrop-filter, border and shadow. Hero gets a narrow translucent rim. Product images remain opaque, original and unobstructed. |
| Consistent colored backdrops across product-bearing sections | Implemented. Hero, four gallery views, two editorial examples and founder-control views share the material treatment; score image uses mirrored blue layering; founder uses navy gradient. White canvas, FAQ and closing CTA retained to avoid disconnected colored bands. |
| Preserve interaction and product credibility | Passed isolated checks: all original gallery and alternate states, founder-control states, image decoding, responsive images, existing signup URLs, contextual CTA navigation, keyboard tab changes, reduced motion and normal motion. Sample-data labels preserved. No new live action. |
| Review and correct screenshot issues | Completed isolated visual review. Initial Commercial heading wrapped awkwardly to three lines; shortened to “Choose your target accounts.” Replaced table-like supporting rows with a compact bullet list. Re-captured full pages and gallery. See comparison-gallery.png and comparison-page.png. |
| Responsive readability | Passed isolated browser checks at 1440, 1024, 820, 768, 390 and 320px; full-page desktop/mobile and detail screenshots captured after decoding. Extra contextual CTA and computed glass-style checks passed at 1440 and 390px. |
| Preserve architecture | All baseline files retained, only four changed; ZIP and patch checked. No endpoints, assets, dependencies, auth routes, proxy, or hosting config changed. |

## Decisions
- Use actual product images instead of glassifying or reconstructing the application UI. Visual overlays are behind images and pointer-events:none. Browsers without backdrop-filter retain gradients and translucent outlines.
- Primary gallery CTA is Start free (existing signup). Editorial and founder-control CTAs use the existing gallery navigation, not invented product routes. No new sections or autoplay.
- Existing body copy is condensed, but the original capability list and sample-data distinctions are retained. Existing founder-control details, approval boundaries and optional photo integration remain intact. The FAQ and final conversion copy are intentionally left for the planned phases.
- New regression test exercises CTA destinations and selected product icons; existing Commercial title assertion updated. No dependency added.

## Verification boundaries
Screenshots are rendered from the modified component and CSS in the inherited offline compatibility runtime, using existing local source-rendered dashboard images and illustrative sample data. Not deployed production. Syntax transpilation of 11 source/test modules passed. Full production React/Radix/Lucide/Archivo rendering, exact variable font, complete accessibility, Vitest and live authentication remain pending. The isolated browser tests are not equivalent to a production test run. Offline npm ci attempted and failed ENOTCACHED (yocto-queue); locked dependencies also require newer Node versions than 22.16.0 in some cases. npm run build attempted and failed on missing vite/client and vitest/globals. See logs. No deployment. No photography or API credentials added. No actual conversion results measured.

## Phase 3.2 — Product credibility and trust

Baseline: final glass-inspired website. Reference product: branded AutoEvolve frontend archive (the approved dashboard implementation), not a live backend or external marketing claims. The visual system, CSS, hero, existing product assets, navigation and authentication architecture remain unchanged. No new sections, endpoints, dependency changes or stock image assets.

### Claim-to-source audit

| Claim / correction | Dashboard source supporting the wording |
| --- | --- |
| ICP and ranked candidates; founder confirmation of shortlist; three passes, five picks per pass, weighted lock | `src/pages/commercial/icp.tsx`, `src/pages/commercial/shortlist.tsx` (ranked top-50, pain/budget/edge, lock result; skipped records possible) |
| Website and directory findings are source evidence, not fit scores; primary and backup recommendations; unknowns remain explicit | `src/pages/CompanyWorkspacePage.tsx` (source-check note, separate research sections, mapping); `src/components/ContactResolutionPanel.tsx` or the contact-resolution component (primary recommendation, reasons and unknowns); `src/pages/ContactsPage.tsx` (email verification and draft eligibility) |
| Review email and LinkedIn drafts; only approved email with a recipient can be sent through Outreach; separate send confirmation | `src/pages/OutreachPage.tsx`, `act`, draft action buttons and confirmation; backend response must confirm send |
| Eligible reply drafts come from the latest inbound interaction; existing meeting request for eligible contacts | `src/pages/RepliesPage.tsx`, `draft`, `can_draft_reply`, meeting disclosure |
| At least ten recorded sends for market comparison, comparison can still be unavailable; estimates are not observed results | `src/pages/commercial/scores.tsx`, `src/pages/commercial/wizard.tsx` (`BenchmarkCard`): external cold reply range, recorded rate marker, Sources & methodology, estimated reply bounds, meetings not estimated |
| Proposal generation does not execute; recorded provenance, known facts, assumptions, unknowns, validation, approval and explicit run | `src/pages/WorkflowsPage.tsx`, saved-plan detail, `govern`, lifecycle, simulation vs live action, resolved limits; run is subject to current limits and quotas |

### Verification and scope

- Updated product descriptions, bullet lists, existing image captions, founder-control text, and two factual FAQ answers; deferred broader FAQ/conversion rewrite to 3.3.
- Two regression tests added for communication/governance boundaries and the measured/estimated/unknown distinction. Existing tests and assets retained.
- The preview uses the inherited offline compatibility runtime. Browser scripts test 1440, 1024, 820, 768, 390, and 320px; all four gallery tabs, alternate account and communication views, score selection, three founder-control previews, image loading, keyboard navigation, reduced motion, contextual CTAs, and page overflow. Full production React/Radix and live backend verification are not implied.
- Founder photography optional: DNS lookup for api.pexels.com failed again; no key sent or stored, no photograph added. Existing real product fallback remains. If photo is added later, preserve the interactive governance demonstration rather than replace it.
- No production deployment; final build and full automated suite require the unavailable dependencies and supported Node version.

## Phase 3.3 — Conversion and authentication UI (OAuth deferred)

- Baseline: Phase 3.2. Keep the approved glass-inspired marketing design and product gallery. Hero and closing copy encourage direct free-account creation; footer includes the existing signup/sign-in links. The FAQ describes the existing email-verification path. No new conversion service or unverified live-availability claim.
- Signup and sign-in use a form-first layout, a locally bundled real Home screenshot with sample-data caption on desktop, and a single-column form on mobile. Google and GitHub controls are native disabled buttons with an explicit explanation that the providers are not connected. No guessed authorization URLs, provider SDKs, credentials or OAuth network requests. Backend integration and enablement are deferred.
- Keep the existing company name, email and password fields, their payloads, and the verification token flow. Add a password visibility button and form busy state. Verification uses a centered form without the promotional panel. The existing error and success states remain.
- Isolated Chromium review: homepage, signup, signin, login alias and verify at 1440, 1024, 820, 768, 390 and 320px; 30 route/viewport combinations without horizontal overflow. Mocked signup payload, verification token/request and success link, and sign-in error path passed. Provider controls are disabled and disclosed on both authentication pages. All displayed assets decoded in the preview. Reviewed desktop and mobile screenshots, simplified the verification page, and recaptured after corrections.
- Added two auth regression tests (disabled provider controls/no requests; password visibility preserves value/name). Full Vitest and production build are not certified by the offline preview. Existing email endpoints, postAuth, submit handler, App route declarations, Cloudflare proxy, dependency files, hosting and product assets are unchanged. OAuth implementation and live authentication are still outstanding. No deployment performed.

## Phase 3.5 — Final frontend quality assurance (no backend changes)

The approved Phase 3.3 visual baseline and the existing Aivox/Sync and glass-inspired art direction are preserved. This is a targeted accessibility and frontend verification pass, not a redesign. The main skip-link destination and mobile section destinations are focusable; mobile section links focus the destination after the menu closes. The existing Radix dialog close target is 44px, with heading clearance and a decorative icon excluded from the accessibility tree. Planned OAuth options are a named semantic group and remain disabled. Two regression tests and a provider-group assertion were added.

Verification: 30 route/viewport checks plus a grouped mocked-auth check, 210 interaction assertions, and 24 supplementary frontend assertions passed in the inherited offline browser preview. Eight resting-state screenshot pairs match Phase 3.3 pixel-for-pixel. The preview uses a compatibility runtime, not production React/Radix; the preview-only Button ref adapter was corrected to match the existing production Button, and its dialog close control was sized for review. Actual Radix focus trapping, Escape and restoration are still outstanding. Selected color contrast and local WebP dimensions were reviewed; production performance and complete accessibility have not been certified. 11 TypeScript modules passed syntax transpilation. Dependency installation remains blocked by missing cached `yocto-queue`; production TypeScript/build and Vitest cannot complete. The 24-point checklist has 18 scoped passes, five partial checks and one pending check. No live authentication, OAuth, API contract, proxy, backend, hosting configuration or deployment was changed. The owner retains responsibility for all backend integration.
