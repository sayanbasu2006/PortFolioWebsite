# The House of Basu — Implementation Progress

**Date:** 2026-12-09

**Current milestone:** Phase 5 complete. The palace now includes Chapters I–VIII and the Royal Dossier.

**Scope:** Phase 5 adds Beyond the Palace, Royal Correspondence, the final chamber and the résumé archive. The master design specification is unchanged.

## Completed

- [x] Next.js 16.4.5 App Router, React 19.3.1, TypeScript 5.9.3, npm lockfile, production build, and modular source folders.
- [x] All eight specified palette colors and reusable typography tokens; dark obsidian, antique gold, parchment, burgundy and ivory styling.
- [x] Original intertwined SB vector emblem with laurel, circular engraving, gold/ink/seal variants, favicon, entrance and header applications.
- [x] Cinematic photographic-style Baroque portal: carved stone columns, gilded ornate walnut double doors, marble urns, and warm illuminated corridor.
- [x] Independent perspective-correct door leaves, thick edges, hinge origins, heavy easing, emblem illumination, camera push-in and cinematic reveal.
- [x] Skip introduction, replay, in-session intro bypass and reduced-motion fallback.
- [x] Chapter I — Royal Decree: authentic paper grain, ornamental frame, cylindrical rollers, metallic finials, changing lower-roll radius, rotational surface texture, moving curl shadow, SB wax seal and signature.
- [x] Native scroll-progress binding with anchored top roller on wide screens; real paper height reveal without scaling HTML text; reverse on upward scroll; natural-flow mobile version.
- [x] Responsive desktop/mobile structure, semantic content, gated keyboard focus, metadata and local asset provenance.

## Architectural decisions

- Use CSS 3D perspective and transform animations for the door motion. They are geometry-driven rather than a pre-rendered video or opacity-only transition.
- `RoyalScroll` maps measured scroll progress to pure geometry, then updates CSS custom properties in a passive scroll listener and requestAnimationFrame. A ResizeObserver recomputes manuscript dimensions. Desktop uses a sticky stage; mobile and short screens use natural document flow.
- Use accessible HTML for all manuscript prose. A direct-reading path and reduced-motion mode avoid clipping or long pinned travel.
- Keep animation dependencies minimal. Native scroll synchronization is intentionally used instead of GSAP/ScrollTrigger. The original platform font fallbacks are retained behind the licensed local WOFF2 typography system. No Tailwind, WebGL or overlapping animation library is needed for this scope.
- Original generated photographic-style assets and hand-authored SVG/CSS; optimized WebP, no hotlinks or reuse of reference-site photos. Classical urns replace figurative sculptures in the entrance. A separate interior crop supports mobile.
- All Phase 1 personal copy is supplied by the specification, stored in a single identity data file.

## Relevant paths

| File or directory | Responsibility |
| --- | --- |
| `DESIGN_SPEC.md` | Full unchanged 27-section master specification |
| `README.md` | Development and build commands |
| `src/app/layout.tsx`, `page.tsx` | App shell, metadata, root route |
| `src/app/globals.css` | Design tokens, layout, materials and motion |
| `src/components/palace/PalaceEntrance.tsx` | Intro lifecycle, skip, replay, session storage |
| `src/components/palace/PalaceDoors.tsx` | Independent mirrored leaves, hinges and light |
| `src/components/parchment/RoyalScroll.tsx` | Scroll binding, responsive measurement and live reveal |
| `src/components/parchment/ScrollRoller.tsx`, `Manuscript.tsx` | Roller layers, real text, signature and seal |
| `src/components/ui/Monogram.tsx`, `Flourish.tsx` | Original identity and ornamental SVG |
| `src/data/identity.ts` | Central brand and introduction copy |
| `src/lib/unroll.mjs` | Deterministic/clamped paper geometry |
| `scripts/unroll.test.mjs` | Geometry regression tests |
| `public/assets/ASSET_MANIFEST.md` | Asset provenance and rights notes |
| `public/assets/architecture/` | Optimized palace and door plates |
| `public/assets/textures/`, `ornaments/` | Paper grain and scalable emblem |

## Verification

- `npm ci --offline`: successful, 60 packages installed.
- `npm run typecheck`: passed.
- `npm test`: 4/4 passed (paper endpoints, clamping, radius/rotation, reversibility, continuous damping and refresh-rate independence).
- `npm run build`: successful production build; root route statically prerendered.
- Local production server bind failed with EPERM due to the current execution environment; no localhost server was available.
- Tested actual React components and CSS via a locally bundled static Safari preview (not a Next.js HTTP/hydration test). Desktop: entrance, entry transition, scroll to full signature/seal, upward re-roll, replay, skip and session bypass verified. 390 × 844 mobile viewport: entrance, entry and reaching the end of the unrolled manuscript verified. The preview is kept in ignored `.preview/` and is not a deployment artifact.
- Reduced-motion behavior is implemented; no separate OS preference change or Lighthouse run was performed. No fabricated scores.

## Phase 1 animation refinement — 2026-11-30

- Replaced direct desktop scroll-to-progress jumps with frame-time-independent exponential damping (75 ms time constant, no spring overshoot); animation frames run only while the reveal is settling.
- The manuscript stays at its full natural size. A clipping boundary, translated lower roller, scaled cylinder, moving paper curl, and a separate shadow layer prevent per-frame height changes and whole-manuscript shadow filtering.
- The desktop scroll reveal has extra travel and a short final resting segment. Mobile retains natural-flow tracking so the paper edge follows the page rather than lagging behind it. Direct-reading/reduced-motion paths remain immediate.
- Safari regression preview: desktop 1100 × 800 produced 12 distinct eased reveal positions from a single programmatic scroll jump; desktop and mobile 390 × 800 both passed fixed-height, roller-alignment, reverse-without-overshoot, full-reveal and initial-state restoration checks.
- Rebuilt the local interactive preview; the production build and typecheck passed again. No new dependency added, and no later chapter work performed.

## Phase 2 — Hall of Creations (2026-11-30)

### Completed
- [x] Seamless natural-scroll transition from the Royal Decree to a monumental photographic-style palace gallery with Corinthian columns, classical marble busts, gilded arches and amber spotlights.
- [x] Original artwork for all six projects: CardioLens AI, Sepsis Early Warning RAG Assistant, Contest System, Aeronet, Resume ATS Parser and Treasure Hunt Pathfinding Visualizer.
- [x] Distinct alternating museum bays, engraved Roman numerals, artistic stone pedestals, illuminated plaques, catalogue navigation, hover/focus lighting and touch-friendly artwork buttons.
- [x] CardioLens principal exhibit with supplied held-out accuracy (80.3%), ROC-AUC (0.895), 61-record evaluation context, ICMR selection, research-use disclaimer and no publication claim.
- [x] Six accessible case study dialogs with native focus trapping, Escape/close and focus restoration; six dedicated static `/projects/[slug]` routes with return-to-exhibit deep links and unique metadata.
- [x] Shared technical architecture visualization for every project; actual Contest System schema entity names and supplied repository link; selectable conceptual six-VLAN Aeronet topology without invented addressing/configuration.
- [x] Responsive natural-flow mobile exhibits; lazy-loaded WebP artwork; one-time entrance motion with CSS reduced-motion overrides and simplified mobile effects.
- [x] Phase 1 identity, entrance, scroll geometry and artwork preserved. Only chapter navigation, gallery integration, direct hash handling and a redundant off-screen scroll-update guard were added to Phase 1 components.
- [x] No additional runtime dependencies; no subsequent chapter implemented.

### New paths
| Path | Responsibility |
|---|---|
| `src/app/gallery.css` | Chapter II isolated visual system and responsive styles |
| `src/data/projects.ts` | Six sourced project descriptions, features, metrics and links |
| `src/components/gallery/HallOfCreations.tsx` | Gallery layout, reveal observer and native case-study dialog |
| `src/components/gallery/GalleryEnvironment.tsx` | Cinematic chapter threshold |
| `src/components/gallery/GalleryExhibit.tsx` | Sculpture, pedestal, spotlight and plaque |
| `src/components/gallery/ProjectCaseStudy.tsx` | Reusable technical manuscript |
| `src/components/gallery/TechnicalArchitecture.tsx` | Conceptual architecture and contest entities |
| `src/components/gallery/ResearchMetrics.tsx` | Actual metric registers |
| `src/components/gallery/NetworkTopology.tsx` | Interactive logical AeroNet diagram |
| `src/app/projects/[slug]/page.tsx` | Six statically generated standalone case studies |
| `public/assets/gallery/` | Seven original optimized local WebP assets (about 880 KiB total) |
| `scripts/projects.test.mjs` | Data, asset and evidence regressions |
| `ASSET_REQUIREMENTS.md` | Outstanding authentic evidence and optional asset upgrades |

### Actual verification
- TypeScript typecheck and compiler unused-local/parameter checks passed. **7/7** automated unit checks passed (four Phase 1 geometry/damping checks, three gallery data/asset/evidence checks).
- Production build succeeded, prerendering the root plus all six unique project routes.
- Safari local static React preview: checked desktop chapter navigation, full parchment unrolling into gallery, all six case-study opening and closing flows, Escape and focus restoration, gallery position restoration, actual CardioLens data, and Guest VLAN selection/route highlighting.
- Safari narrow viewport (390 × 844): checked gallery threshold, six-entry catalogue, CardioLens exhibit and sculpture click, case study layout, standalone local case preview and return link to the correct exhibit. Artwork and text stack without horizontal overflow in the inspected screens.
- Simulated reduced-motion preference in the local React preview: automatic gate bypass, full direct-reading parchment, six accessible exhibits, and no gallery entrance animation trigger passed. CSS media-query fallback is implemented; the actual OS preference was not changed.
- Both development and production localhost server attempts returned EPERM in this environment. Browser tests used the actual bundled React components/CSS in a local offline preview, not live Next.js HTTP hydration. The dedicated Next routes were verified in the production build.
- ESLint was not installed or cached and dependency registry access remains blocked; the compiler checks passed, but no ESLint result is claimed. No Lighthouse score fabricated.
- Original project screenshots, live deployment URLs and detailed evaluation curves were not supplied. No fake evidence, benchmark or repository link was added.

## Phase 2 refinement — Imperial typography and focus (2026-11-30)

- Fixed the oversized Close Exhibit outline by moving initial dialog focus to the catalogue label and using a restrained inset underline for keyboard focus. Escape/close retains the native dialog behavior and restores the originating control.
- All seven requested families are self-hosted in `public/assets/fonts/` (10 Latin WOFF2 faces; 551,504 bytes in total). Cinzel Decorative and Uncial Antiqua use locally renamed derived families, House Monument and House Inscription, to respect their reserved font names. The typefaces are genuine upstream glyphs, not approximations. Sources, upstream Git blob IDs, byte counts and license paths are recorded in `sources.json`; complete OFL texts accompany the fonts.
- Material roles and responsive type scale: `src/app/typography.css`, backed by global tokens in `src/app/globals.css`. Monumental Cinzel Decorative, engraved Cinzel, aged IM Fell English ink, Cormorant Garamond editorial text, selective Uncial inscriptions, Pinyon signatures and JetBrains Mono registers. Fonts are matched on demand with swap and only shared Cinzel is preloaded; no runtime dependency or external font request.
- `src/components/ui/LatinInscription.tsx` provides real text, `lang="la"` and English translations. Added the house motto, Ars et scientia and Ad maiora; translated inscriptions across the palace, parchment and collection. Exhibit and case-study section numerals remain Roman.
- Kept all technical prose in readable editorial or system faces. The compact laptop-height parchment has slightly wider measure and reduced ornamental whitespace to retain pinned scroll without shrinking body text or modifying animation physics.
- Added two asset/stylesheet regressions in `scripts/fonts.test.mjs`. Typecheck, all **9/9** tests and the production build passed; all six case-study routes remain prerendered.
- Browser checks confirmed all ten WOFF2 faces load; entrance opens normally, and tested headings/collection fit 1100 × 800 desktop and 390 × 800 mobile. The desktop scroll produced 14 distinct eased positions from one jump, retained accurate roller alignment, reversal, and full parchment fit. Both viewports passed all six dialog open/close and focus-restoration checks plus Guest VLAN selection. Mobile 390 × 844 visually verified the chapter title and CardioLens close control; Escape returned focus. Also refined the mobile catalogue label to keep exhibit numerals intact, and repeated both viewport regressions with full-dialog horizontal overflow checks; all passed. Offline React browser preview remains the verification surface because localhost HTTP binding is blocked.

## Phase 2 refinement — Continuous palace entrance (2026-11-30)

- The entrance and decree now occupy a single native document-scroll timeline. A responsive lead distance (640–1000 px, 880 px at an 800 px-high viewport) opens the mirrored 3D hinges progressively, fades the invitation and advances the camera into the corridor. The door layer dissolves above the already aligned, initially rolled parchment.
- The parchment's reveal starts at the exact entrance boundary; scrolling upward rewinds both interactions. The existing desktop damping and mobile natural-flow parchment behavior are preserved. The mobile stage is pinned only during the entrance lead.
- `src/lib/entrance.mjs` defines the pure, reversible timing geometry; `PalaceEntrance.tsx`, `RoyalScroll.tsx` and `globals.css` share the chapter marker and scroll distance. No click timer, extra scroll container, wheel interception or new dependencies. The click/keyboard CTA scrolls the same native timeline; skip, replay, deep links, session bypass and reduced-motion support remain.
- Focus transfer occurs after the inert state is committed, preventing the entry button from losing keyboard focus at the handoff.
- Typecheck, **12/12** automated tests and production build passed. Safari offline React preview regression at 1100 × 800 and 390 × 800 passed mirrored hinge transforms, partial/reverse motion, exact gate-to-parchment alignment, full and reverse parchment reveal, all six exhibit dialogs, Guest VLAN, CTA focus transfer, skip and replay. Desktop parchment retained 14 distinct eased positions from a single scroll jump.
- The browser preview is rebuilt. No new phase or change to the original master specification.

## Phase 3 — The Royal Library & Chamber of Research (2026-12-01)

### Completed
- [x] Original Baroque library and Renaissance scholar's-study architectural plates with warm lighting, natural scroll-progress approach/dissolve, subtle visible-only candlelight and translated Latin inscriptions.
- [x] Seven individual leather-bound volumes: Languages, Backend Engineering, AI, Databases, Algorithms, Computer Science Foundations and Engineer's Instruments; distinct material, gold tooling, SB monogram, Roman numeral and Latin title. 28 real content pages distinguish applied skills, study and actual projects.
- [x] Physical cabinet, recessed shelves, spine pull-out interaction; CSS 3D source-position flight, hinged cover opening, book thickness, dual parchment leaves, page turns and reverse return. Mobile uses one page at a time. Native dialog focus containment, Escape, close, keyboard controls, related exhibit/research links, scroll-position restoration and reduced-motion alternative.
- [x] Scholarly education record with confirmed SRM program/status and academic interests; no fabricated dates, GPA or proficiency percentages.
- [x] Research chamber with ICMR personal selection distinction (not certificate, publication or endorsement), CardioLens scientific folios, interactive methodology workflow, actual ROC/precision–recall/calibration curves, accessible numerical tables, confusion matrix, research limitations and proposed investigations.
- [x] Sepsis research manuscript linked to Exhibit II, three dated journal entries, an empty verified-publication register and engineer's philosophy.
- [x] Chapter navigation and deep links for III/IV, links from the preceding collection, and original door/scroll/gallery preserved.

### Content and evidence
- Inspected the current local CardioLens project report and saved `HeartDiseasePrediction/backend/artifacts/metrics.json` and `metadata.json` (model version **2.0-bb5ec8e04e**, trained 17 Nov 2026). The current model is calibrated out-of-fold voting of calibrated logistic regression, random forest and gradient boosting. On 61 reserved records, accuracy = **80.33%** (49/61), ROC-AUC = **0.8918** (older gallery value 0.895 superseded), Brier = 0.1394, ECE = 0.0690; matrix [[20,8],[4,29]] in saved disease-present/no-disease order. Positive class for exported curves is no disease. The report documents a generated visceral-fat example index among 14 inputs, not a genuinely measured training feature. The portfolio explicitly discloses this and no clinical validation.
- Copied aggregate evaluation only (18 ROC, 62 PR, 5 calibration points); no individual predictions, patient records, private clinical dataset or model binary. Numerical ROC integration matches the source AUC. Gallery and research summary both read the same aggregate data.
- ICMR selection date and project milestones come from the user's existing project history. No papers, official seals, institutional letters or clinical endorsements inferred.
- The original generated architectural plates and derivative heart folio are documented in `public/assets/ASSET_MANIFEST.md`; optional higher-resolution leather scans and artist-reviewed anatomical illustration are listed in `ASSET_REQUIREMENTS.md`. New WebP assets total approximately 439 KiB; no remote runtime asset or dependency.

### New and modified paths
| Path | Responsibility |
| --- | --- |
| `PHASE_3_SPEC.md` | Detailed user-provided Phase III brief |
| `src/components/ui/ChapterThreshold.tsx` | Shared visible-only natural-scroll approach and gold chapter titles |
| `src/components/library/` | Living bookshelf, spine/cover art, physical reader, pages, education |
| `src/components/research/` | Scholar's chamber, ICMR distinction, research folios, plots and journal |
| `src/data/skills.ts`, `education.ts` | Central library and academic content |
| `src/data/research.ts`, `researchEvaluation.ts`, `researchJournal.ts` | Verified aggregate evidence, findings and dated record |
| `src/app/chapters.css` | Isolated Chapter III–IV CSS materials, layouts and motion |
| `src/components/palace/PalaceEntrance.tsx`, `HallOfCreations.tsx`, `src/app/layout.tsx` | Chapter integration, deep links and style import |
| `src/data/projects.ts` | Shared corrected current CardioLens held-out results |
| `scripts/phase3.test.mjs`, `scripts/projects.test.mjs` | Volume, source aggregate, image and gallery regressions |
| `public/assets/library/`, `research/`, `textures/leather-grain.svg` | Original optimized images and grain |

### Actual verification
- TypeScript and unused-local/unused-parameter checks passed. **15/15** automated tests passed. Production Next.js build passed with the root page and all six dedicated project routes statically prerendered.
- Safari offline React browser regression at **1100 × 800** and **390 × 800**: all existing fonts, door, camera, synchronized parchment, six exhibit dialogs and Aeronet selection passed. All **seven volumes on both viewports** passed flight/open, page turning, next/previous/end controls, close/cancel, focus and scroll restoration. A six-pixel expanded journal-marker overflow was found and fixed.
- Focused final Safari regressions on both viewport sizes passed shelf geometry, first and last book reader, real research charts, all four methodology steps, numerical table, three dated entries, corrected journal geometry, volume-to-research navigation, and runtime/console-error collection. Simulated reduced-motion preference passed immediate gate bypass, full parchment, immediate readable book and no turn sheet, close/focus. Actual OS motion preference was not changed.
- Visually checked desktop bookshelf, hardcover movement and open spread; mobile two-shelf layout and single-page reader at 390 × 844. Corrected repeated paper gradient and shortened mobile spine titles while preserving accessible full titles. The production server socket still returns EPERM in this environment; no live HTTP hydration result is claimed. ESLint is not installed, so no ESLint pass is claimed; TypeScript compiler checks passed. No Lighthouse score fabricated.

## Phase 3 refinement — Trackpad, keyboard and touch page turning (2026-12-01)

- Added horizontal two-finger trackpad swipe recognition to the existing physical reader. Positive horizontal wheel displacement advances; negative reverses. Axis discrimination, pixel/line/page-unit normalization, a deliberate movement threshold and gesture-idle reset suppress accidental vertical/diagonal scroll and momentum-driven multiple turns. Native vertical reading and pinch zoom remain available.
- Left/right arrow keys turn backward/forward from anywhere inside the open reader. Held-key repeats and simultaneous input during a turn are ignored. Touch horizontal swipes, visible shortcut hint, accessible keyshortcuts and previous/next buttons use the same physical animation and reduced-motion path.
- Hooks are scoped to the open native reader; listeners/timers are cleaned up on close. Focus remains in the reader across turns and restores to its shelf volume on dismissal.
- New `src/lib/page-turn.mjs` / `.d.mts` and `scripts/page-turn.test.mjs`; updated `BookReader.tsx` and `chapters.css`. TypeScript, unused-local/parameter checks, **19/19** automated tests and production build passed. Offline Safari event regressions passed desktop, mobile and simulated reduced motion (horizontal wheel accumulation, momentum, reverse, vertical/zoom, touch, key repeat and close cleanup); native right/left keyboard actions were directly confirmed. Physical Mac trackpad hardware was not exercised by the automation.
- The updated reader preview has been rebuilt. Phase 4 remains untouched.

### Live-site verification (2026-12-01)

- The existing Next.js development server responded in the browser at `http://localhost:3000/`. Verified the entrance CTA, Chapter III navigation, Volume I opening, forward and reverse arrow-key turns, and Escape dismissal; no browser console errors or warnings during the checks. Typecheck and all 19 automated tests passed again.
- Development logs show a blocked cross-origin HMR request from a network-IP origin. Localhost works without relaxing Next.js origin restrictions. Starting an additional server from the restricted execution environment still returns EPERM; the already-running server was left intact.

## Editorial and visual refinement — Chapters I–IV (2026-12-01)

- Removed the replay control and its state/focus logic; retained scroll-driven doors, entry CTA, skip and reduced-motion paths. Four labelled navigation links retain Roman numerals and 44px minimum mobile targets.
- Shortened the entrance and royal decree; rewrote the introduction around actual projects and interests. Removed repeated mottos, generic slogans, duplicate object labels, watermarked exhibit numerals, redundant shelf index, empty publication/repository placeholders and artificial chapter particles. Kept selected translated Latin inscriptions, all chapter artwork and material-specific fonts.
- Replaced themed project aliases and manuscript page titles with clear technical names; presented named project index links and concrete project descriptions. Medical research metrics, data provenance, disclaimers and research-selection limitations are preserved.
- Made gallery reveal more restrained, corrected the full-screen reader's default browser focus border without changing control focus styles, and preserved book-opening and page-turn animations.
- Verified live narrow (372px) and desktop (1280px) layouts with no page overflow, new nav, full entrance and scroll reveal, project dialog open/close, forward/reverse arrow-key book turns and Escape, research chart selection, and no browser console errors. Typecheck, 19/19 automated tests and production build passed. No subsequent phase implemented.

## Phase 4 — The Hall of Honours & Arena of Intellect (2026-12-09)

- Chapter V contains the ICMR research-selection distinction, three certification and participation plaques, a competitive programming plaque, and an expandable marble chronicle. The ICMR entry is dated 23 November 2026, as recorded in the research journal. The other entries have no confirmed dates.
- The cabinet shows textual plaques because the project contains no authentic certificate files. When a genuine file is added under `public/assets/certificates/` and registered in `src/data/honours.ts`, the cabinet can show a framed image or supplied thumbnail and lazily open the original image or PDF. The viewer supports zoom, viewport fullscreen, original-file download, Escape and focus restoration. Inline PDFs depend on browser PDF support and have a direct-open fallback.
- Chapter VI contains engraved monuments and direct profile links for LeetCode, Codeforces and GitHub. Expandable metric lists indicate unavailable values. Live API integration remains scheduled for Phase 6.
- The labyrinth loads on request. It supports movable endpoints, walls, weight-5 tiles, keyboard editing, pause and resume, reset and five playback speeds. Uniform Cost Search and Greedy Best-First Search share the same four-neighbour cost model and report actual route cost and explored-node count. The default maze produced cost 19 over 104 explored nodes for UCS and cost 39 over 12 explored nodes for Greedy.
- Both chapters share `ChapterThreshold.tsx` for scroll approach and use original lazy-loaded WebP images, documented in `public/assets/ASSET_MANIFEST.md`. Visual references were generated as project artwork for a marble honours hall with robed laurel sculptures, and a Roman mathematics chamber with an inlaid mosaic and brass instruments. Phase 4 scoped styles are in `src/app/phase4.css`. The six-link glass navigation fits at 320 px by showing only the chapter links at the narrowest widths.
- Components are in `src/components/honours/` and `src/components/arena/`. Content is in `src/data/honours.ts` and `src/data/competitiveProfiles.ts`. Search and correctness tests are in `src/lib/labyrinth.mjs` and `scripts/labyrinth.test.mjs`.
- Verification passed for TypeScript, unused-symbol compiler checks, 23 automated tests and the production build. ESLint error checks passed across source and test scripts using a temporary recommended JS and TypeScript configuration. Browser checks covered the chapter links and anchors, chronicle disclosure, all three profile URLs, both algorithm results, pause and resume, keyboard and pointer edits, the 320 px layout, and the research/library regressions. A local-only image and PDF fixture checked viewer controls, original-file link targets and dialog focus, with reduced-motion playback simulated separately on that fixture page. The temporary route and files were removed before the final build.

## Phase 5 — Beyond the Palace, Royal Correspondence and Royal Dossier (2026-12-09)

- Chapter VII opens into a sunset Renaissance garden with classical sculpture, a fountain and cypresses. The courtyard includes the first-person narrative, a football exhibit with a midfield-to-right-flank tactical sketch, and architectural inscriptions for Ingenium, Disciplina and Ambitio. The photo gallery layout is ready when genuine photographs are supplied. Add them under `public/assets/personal/` and record their captions and alt text in the currently empty `personalPhotos` array in `src/data/closingChambers.ts`.
- Chapter VIII opens into a candlelit writing room. Its parchment form validates four fields, focuses the first error and retains input. Seal & Send prepares an encoded mailto draft and hands it to the visitor’s email app. The envelope folds and the SB seal appears when the draft is prepared. The status explains that the visitor sends it separately. The direct email, social links, reopen-draft and copy-letter actions are available. Email delivery and any delivery confirmation belong to the Phase 6 backend.
- The Royal Dossier has a stable URL at `/resume`. Supply the original ATS-friendly PDF at `public/assets/documents/sayan-basu-resume.pdf` and rebuild. The archive will embed the untouched document, offer its download, and route `/resume/print` to the plain PDF for printing. The current build displays an unavailable state because the original file has not been supplied. The print route returns to the dossier in that state.
- The closing chamber has the SB monogram, motto, Ad maiora inscription, contact and résumé links, and a back-to-top link. Desktop navigation includes eight chapters and a dedicated résumé link. Narrow screens use a keyboard-accessible chapter disclosure while keeping the résumé link visible. Both new thresholds reuse native scroll approach and reduced-motion styles.
- Main paths are `src/components/closing/`, `src/components/palace/PalaceNavigation.tsx`, `src/app/resume/`, `src/app/phase5.css`, `src/data/closingChambers.ts`, and `src/lib/correspondence.mjs`. The two original architectural WebP plates and their provenance are listed in `public/assets/ASSET_MANIFEST.md`.
- Verification passed for TypeScript, 26 automated tests, ESLint error checks under the temporary JavaScript/TypeScript configuration, and the production build. Production browser checks covered chapter transitions, navigation and Escape, the 320 px layout, validation, prefilled draft URL and field retention, contact link destinations and footer navigation. The supplied-PDF branch was verified with a temporary local PDF fixture, including the preview and download targets and the printing redirect. The fixture was removed before the final production build. The clean build showed the unavailable dossier with zero document actions and redirected the print route back to it. Final browser checks at 320, 1072 and 1181 px passed without overflow. The existing labyrinth still loaded, and validation focused the first invalid field below the fixed header. The production stylesheet includes the reduced-motion envelope end state.

## Phase 6 — Professional experience and live integrations (2026-12-09)

- `src/app/recruiter/page.tsx` opens directly to the professional dossier. It presents CardioLens AI, the Coding Contest Management System, Sepsis Early Warning and Aeronet using the palace's project records. Education, skills, research, achievements, profile and correspondence links use shared content modules. `src/app/research/page.tsx` reuses the research manuscript and journal.
- `src/components/professional/` contains the mode switch, command palette, header and Arena statistics. The mode choice is stored locally. Direct palace and chapter links take precedence over it. The palace navigation tracks the reading position and exposes chapter links in a keyboard-operable disclosure on narrow screens.
- `src/app/api/profiles/route.ts` and `src/lib/server/profile-feeds.mjs` validate and cache six independent GitHub and Codeforces resources. The Arena loads them on disclosure. Codeforces includes a dated rating plot, contest selector and table. Submission totals cover up to 500 recent submissions and distinguish accepted attempts from unique problems. LeetCode uses its direct profile link. GitHub has public activity, with no full contribution calendar.
- `src/app/api/contact/route.ts`, `src/lib/server/contact.mjs` and `src/components/closing/CorrespondenceForm.tsx` add optional Resend delivery, server-side limits, same-origin validation, a honeypot, in-memory throttling and idempotency. The wax seal now runs only after the provider accepts the message for delivery. The form keeps a prefilled email-draft fallback. Cache and rate-limit state live in each running instance and reset on restart.
- `src/lib/seo.ts`, `src/app/layout.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts` add page-specific metadata, Person JSON-LD, SB monogram favicon, and configured-origin sitemap and social URLs. `public/assets/og/house-of-basu.jpg` is documented in the asset manifest. Configuration is recorded in `.env.example` and `README.md`.
- Verification passed for TypeScript, **33 automated tests**, ESLint error checks with the temporary JavaScript/TypeScript configuration, production builds with and without a test origin, and whitespace checks. The lint configuration reported ten existing image-directive warnings. Browser checks covered desktop and narrow layouts, the local mode preference, chapter links and active indication, command search and Escape, browser focus restoration, the library reader, opening the labyrinth, form validation, profile disclosures, the live Codeforces chart and table, and the résumé unavailable state. The new header clipped at the narrowest width in the first check. It was corrected and retested. Production HTTP checks covered the main routes, dossier print redirect, preview image, robots and sitemap, and the disabled contact endpoint.
- Real provider smoke checks retrieved GitHub public repository count and events and Codeforces history and recent submissions. Some requests timed out in the local environment, including GitHub repository details and Codeforces user details. The UI returned independent unavailable states on those calls. Tests with provider fixtures cover valid output for those feeds, malformed responses, timeouts, rate limits and stale fallback. Contact tests cover server errors, anti-spam checks and response acceptance with a mocked provider. Live delivery was unverified because Resend credentials and a verified sender were unavailable.

## Phase 6 handoff

- The original résumé PDF is required at `public/assets/documents/sayan-basu-resume.pdf`. The dossier route displays an unavailable state in the meantime.
- Configure the real `SITE_URL` when a public origin is known. Configure `RESEND_API_KEY` and `CONTACT_FROM` to enable contact delivery.
- Genuine personal photographs and redacted project screenshots can be added when supplied. Independent clinical evaluation remains future research.
- A comprehensive accessibility audit and Lighthouse measurement have not been performed.


## Phase 7 — Master refinement and production readiness

- Tightened the entrance copy and scroll distances, and reduced the parchment’s idle scroll distance. The doors retain their hinged geometry and reversible scroll coordinate. The gate keeps its final fade on ordinary scrolling and releases the next room’s artwork as the physical reveal begins.
- Fixed a desktop overflow that left the final header controls outside the glass rail. Kept native controls and visible focus, including mobile chapter navigation and search. Refined the glass material, rebalanced headings, cropped the artwork for mobile, removed duplicated labels, and gave the garden and writing room distinct compositions. Existing projects, research limits, profile links and achievements retain their source records.
- `src/app/page.tsx` now composes the server-rendered chapters around the interactive `PalaceEntrance` shell. Removed six scroll listeners and decorative animation from `ChapterThreshold.tsx`. The book reader, exhibit case study and command palette load on request. Contact availability is checked as the form approaches the viewport. The static stylesheet at `public/assets/palace-static.css` exposes the full decree and chapter links for visitors without JavaScript.
- Added themed error and not-found views and conservative response headers. Added a repository-local ESLint configuration and `npm run lint`. No runtime packages or audio were added. The nine compact architectural WebP derivatives inherit the provenance of the original generated plates. See `public/assets/ASSET_MANIFEST.md` for artwork and font sources.
- TypeScript, ESLint, 33 automated tests, `git diff --check`, and the production build passed. `npm audit` reported zero known dependency vulnerabilities. HTTP smoke checks passed for the 13 main routes and static resources, two real 404 responses, the new response headers and the unconfigured contact route.
- Browser regression covered all eight chapters at 1920, 1440, 1280, 1024, 768, 430, 390 and 360 CSS pixels. All 64 combinations passed page and header overflow checks. The final browser pass confirmed forward and reverse gate movement, keyboard entry, session bypass after reload, mobile Recruiter View, exhibit and book dialogs, arrow-key page turns and restored focus, Cmd/Ctrl+K search, field validation and the unsealed mail-draft fallback, the unavailable résumé, injected profile API failure and a simulated reduced-motion bypass. The source includes trackpad and touch gesture tests. Physical gesture hardware and a full screen-reader audit were outside this local pass.

### Local loading measurements

Production mode over loopback through a temporary instrumented proxy, using the browser Performance API and a mobile viewport. The final sample was a cold visit at 390 CSS pixels. These are single local samples and can vary with the browser, network and cache.

| Measure | Phase 6 baseline | Phase 7 final |
| --- | ---: | ---: |
| Initial JavaScript encoded body size | 582,217 B | 540,633 B |
| Initial image encoded body size | 417,928 B | 152,789 B |
| Initial fonts encoded body size | 551,504 B | 551,504 B |
| Largest Contentful Paint | 472 ms | 196 ms |
| Cumulative Layout Shift | 0 | 0.0047 |
| Opening-screen contact requests | 1 | 0 |

The final cold sample recorded zero long tasks. A separate repeat recorded one 81 ms long task. Lighthouse scores, field INP, frame-rate traces and browser memory measurements were unavailable in this setup. The app uses no WebGL.

### Release inputs

- Set `SITE_URL` to the real HTTPS origin before building. Deploy with Node.js 24 and review the hosted preview. No public deployment was made.
- The original résumé, certificates, personal photos and authentic project screenshots remain optional or pending assets. The dossier and honours use their existing honest fallback states. No document was fabricated.
- Resend delivery requires a verified sender and credentials. Provider receipt handling was tested with fixtures. Live email delivery remains unverified. GitHub and Codeforces can time out independently and retain their link and error states.
