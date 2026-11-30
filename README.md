# The House of Basu

A cinematic, Renaissance-inspired personal portfolio for Sayan Basu. **Phases 1–2**: the palace entrance, royal identity, Royal Decree and Hall of Creations.

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For an optimized production build:

```bash
npm run typecheck
npm test
npm run build
npm start
```

No environment variables are needed for Phases 1–2. The project is deployable as a standard Next.js App Router application; it has not been published.

## Structure

- `DESIGN_SPEC.md`: full original specification.
- `PROGRESS.md`: active milestone, architecture, completed work, tests and deferred tasks.
- `src/app/`: entry route, metadata and design tokens.
- `src/components/palace/`: scroll-driven entrance and independent 3D door leaves.
- `src/components/parchment/`: accessible manuscript, rollers, shadow and reversible scroll binding.
- `src/components/ui/`: original SB monogram and decorative linework.
- `src/components/gallery/`: museum environment, curated exhibits, case studies, metrics and interactive network topology.
- `src/app/gallery.css`: isolated Chapter II styles.
- `src/app/projects/[slug]/page.tsx`: six statically generated, shareable project case study routes.
- `src/data/projects.ts`: central exhibit copy, technical architecture, real metrics and supplied repository link.
- `src/data/identity.ts`: edit the name, motto, professional roles and introduction here.
- `src/lib/unroll.mjs`, `src/lib/entrance.mjs`: pure reversible scroll geometry shared with automated tests.
- `public/assets/`: optimized local artwork and source/rights manifest.

## Interaction

Scroll down to gradually open the gates, advance the camera, and dissolve into the Royal Decree. Keep scrolling to release the paper. Scroll upward to rewind both the parchment and the gates. **Scroll to enter** is a keyboard/click alternative that travels the same scroll timeline. **Skip introduction** reveals the complete manuscript immediately; **Replay entrance** returns to the gates. A session preference skips the opening on later page loads; reduced-motion users receive a non-animated fully readable decree.

Continue scrolling beyond the completed decree to enter **Chapter II — The Hall of Creations**. The chapter navigation and Roman-numeral catalogue also link directly to exhibits. Click the artwork or **Explore exhibit** for an accessible case-study dialog; close it or press Escape to return to the same gallery position. **Open dedicated case study** opens the corresponding shareable `/projects/[slug]` route. Aeronet has a selectable conceptual VLAN diagram.

The implementation uses CSS perspective and a frame-scheduled native scroll binding rather than overlapping animation runtimes. The original specification calls for GSAP ScrollTrigger; installation was unavailable in the offline development environment, so that binding is intentionally dependency-free and isolated.

Artwork provenance is listed in `public/assets/ASSET_MANIFEST.md`. The original graphics are project-specific generated architectural plates and custom vector ornaments. The Imperial typography system uses seven licensed, locally hosted WOFF2 families, with material-specific roles in `src/app/typography.css`. The browsers load matched faces with `font-display: swap`; only Cinzel is preloaded. Sources and SIL Open Font Licenses are included under `public/assets/fonts/`.

No Chapter III or later chapters, network services, live statistics, résumé or contact backend have been implemented. Case study screenshots and links are included only when supplied; see `ASSET_REQUIREMENTS.md` for outstanding authentic project materials.
