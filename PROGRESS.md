# The House of Basu — Implementation Progress

**Date:** 2026-11-30  
**Current milestone:** Phase 2 — The Hall of Creations implemented, with global Imperial typography, focus refinements and continuous scroll-driven gates; stop here.  
**Scope authority:** Phase 1 combined the architectural foundation and both signature interactions. The user has now explicitly authorized Phase 2 — The Hall of Creations. The original, complete 28,019-byte `DESIGN_SPEC.md` remains unchanged. No Royal Library or later chapter is authorized.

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

## Deferred — require user instruction

- Chapter III onward: Royal Library, Research Chamber, Hall of Honours, Arena, Beyond the Palace and Correspondence.
- Working recruiter route, résumé PDF, verified live stats, API caching and contact delivery. Authentic screenshots, any confirmed additional repository/demo URLs, and actual ROC curve data can be added to the existing case studies when supplied.
- Assess GSAP ScrollTrigger integration only if native motion is insufficient; the requested local fonts are now implemented.
- Optional figurative sculpture assets, further scene refinement, sound, and richer 3D only if materially helpful.
- Final SEO metadata, Open Graph artwork, sitemap, robots, structured data, accessibility audit, real production HTTP smoke tests, lint, and Lighthouse measurement.
- Do not claim or fabricate research publications, certificates, live metrics or external links.

**Next session:** read this file first; refer only to relevant sections of `DESIGN_SPEC.md`. Do not re-analyze the entire project.
