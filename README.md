# The House of Basu

A Renaissance-inspired portfolio for Sayan Basu. The palace presents eight immersive chapters. [Recruiter View](http://localhost:3000/recruiter) presents the same professional record in a direct, editorial layout.

## Local development

Use Node.js 24 and npm for local development and CI. Node.js 24.7 was used for the production checks.

```bash
npm ci
npm run dev
```

Open http://localhost:3000. For an optimized production build:

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

The site runs without credentials. Copy `.env.example` to `.env.local` to configure optional features. Use a Next.js deployment with a Node runtime to serve the profile and contact routes.

## Structure

- `DESIGN_SPEC.md`: full original specification.
- `PROGRESS.md`: active milestone, architecture, completed work, tests and deferred tasks.
- `src/app/`: entry route, metadata and design tokens.
- `src/components/palace/`: scroll-driven entrance and independent 3D door leaves.
- `src/components/parchment/`: accessible manuscript, rollers, shadow and reversible scroll binding.
- `src/components/ui/`: original SB monogram and decorative linework.
- `src/components/gallery/`: museum environment, curated exhibits, case studies, metrics and interactive network topology.
- `src/app/gallery.css`: isolated Chapter II styles.
- `src/app/chapters.css`: Chapter III–IV architecture, book physics and manuscript materials.
- `src/components/library/`: seven interactive volumes, accessible reader and scholarly record.
- `src/components/research/`: research distinction, manuscripts, saved evaluation visualizations and journal.
- `src/data/skills.ts`, `education.ts`, `research.ts`, `researchEvaluation.ts`, `researchJournal.ts`: centralized Phase III content.
- `PHASE_3_SPEC.md`: detailed Phase III brief.
- `src/app/projects/[slug]/page.tsx`: six statically generated, shareable project case study routes.
- `src/data/projects.ts`: central exhibit copy, technical architecture, real metrics and supplied repository link.
- `src/data/identity.ts`: edit the name, motto, professional roles and introduction here.
- `src/lib/unroll.mjs`, `src/lib/entrance.mjs`: pure reversible scroll geometry shared with automated tests.
- `public/assets/`: optimized local artwork and source/rights manifest.

## Interaction

Scroll down to gradually open the gates, advance the camera, and dissolve into the Royal Decree. Keep scrolling to release the paper. Scroll upward to rewind both the parchment and the gates. **Enter the palace** is a keyboard/click alternative that travels the same scroll timeline. **Skip introduction** reveals the complete manuscript immediately. A session preference skips the opening on later page loads; reduced-motion users receive a non-animated fully readable decree.

Continue scrolling beyond the completed decree to enter **Chapter II — The Hall of Creations**. The chapter navigation and labelled project index also link directly to exhibits. Click the artwork or **View project** for an accessible case-study dialog; close it or press Escape to return to the same gallery position. **Open dedicated case study** opens the corresponding shareable `/projects/[slug]` route. Aeronet has a selectable conceptual VLAN diagram.

Continue into **Chapter III — The Royal Library** to select a leather-bound volume, turn its manuscript pages with horizontal trackpad swipes, left/right arrow keys, touch swipes or the page controls, and close it with Escape or the close control. **Chapter IV — The Chamber of Research** provides the ICMR research distinction and actual aggregate CardioLens model evaluation curves; the latest model uses a generated visceral-fat index, not a patient-observed training feature.

The implementation uses CSS perspective and a frame-scheduled native scroll binding rather than overlapping animation runtimes. The original specification calls for GSAP ScrollTrigger; installation was unavailable in the offline development environment, so that binding is intentionally dependency-free and isolated.

Artwork provenance is listed in `public/assets/ASSET_MANIFEST.md`. The original graphics are project-specific generated architectural plates and custom vector ornaments. The Imperial typography system uses seven licensed, locally hosted WOFF2 families, with material-specific roles in `src/app/typography.css`. The browsers load matched faces with `font-display: swap`; only Cinzel is preloaded. Sources and SIL Open Font Licenses are included under `public/assets/fonts/`.

The Royal Library includes seven physical volumes with four manuscript pages each. The Chamber of Research presents the verified ICMR selection, aggregate model evaluation artifacts, scientific methods and dated journal. Case study screenshots and links are included when supplied. See `ASSET_REQUIREMENTS.md` for outstanding authentic project materials.

## Recruiter View and direct links

| Route | Content |
| --- | --- |
| `/` | Immersive palace. The landing page honours the last mode selected in this browser. |
| `/?view=palace` | Direct Palace entry. Chapter hashes such as `/#arena-of-intellect` also open the palace directly. |
| `/chapters` | Directory of all eight palace chapters. |
| `/recruiter` | Selected projects, education, technical skills, research, achievements, profiles and contact. |
| `/research` | Research selection, model evaluation and research journal. |
| `/projects/[slug]` | Shareable case study sourced from the palace exhibit catalogue. |
| `/resume` | Royal Dossier. Supply the original PDF at `public/assets/documents/sayan-basu-resume.pdf` and rebuild to enable view, download and print. |

Open search with **Cmd/Ctrl + K** or the search button. Use the arrow keys to move through results, Enter to follow a result and Escape to dismiss the palette.

## Configuration

| Variable | Purpose |
| --- | --- |
| `SITE_URL` | Public origin with scheme and host. Set before building to activate canonical and social image URLs, populate the sitemap and advertise it in `robots.txt`. Vercel production uses its assigned project domain when this value is empty and system environment variables are enabled. Other deployments omit the sitemap entries and absolute sharing URLs until an origin is configured. |
| `GITHUB_TOKEN` | Optional server-only token to raise the GitHub public REST rate limit. |
| `PROFILE_CACHE_SECONDS` | Fresh lifetime per source. Default 1,800 seconds, range 60–86,400. |
| `PROFILE_STALE_SECONDS` | Additional time to serve the last successful response after refresh fails. Default 86,400 seconds, range 0–604,800. |
| `PROFILE_TIMEOUT_MS` | Deadline for each upstream request. Default 4,500 ms, range 1,000–7,000. |
| `RESEND_API_KEY` | Server-only Resend key. Required with `CONTACT_FROM` for email delivery. |
| `CONTACT_FROM` | Verified Resend sender, for example `Portfolio <contact@example.org>`. |
| `CONTACT_TO` | Optional inbox override. Defaults to the public correspondence address. |
| `CONTACT_TRUSTED_IP_HEADER` | Optional single-IP header set and overwritten by a trusted proxy. Leave empty when requests can reach Next.js directly. |

### Live profile feeds

- GitHub REST supplies public repository counts, primary languages, stars, descriptions, up to five recently pushed non-fork repositories and recent public events. The Events API provides a subset of activity. A full contribution calendar is omitted.
- The Codeforces API supplies current and maximum rating, rank, rated contests and up to 500 recent submissions. The Arena shows distinct problems by Codeforces identifier and counts accepted attempts separately. The rating-history plot includes an interactive contest selector and a data table.
- LeetCode uses the public profile link. The Arena shows an unavailable state for its live statistics.
- The first expansion of a supported Arena disclosure requests the profile snapshot. Each upstream resource is validated and cached independently in the server process. Concurrent requests share refresh work. Rate limits respect provider retry hints and Codeforces requests are spaced at least 2.1 seconds apart. A failed refresh serves the last valid sample within the stale window. A cold instance has no prior sample.

### Royal Correspondence

The form checks whether Resend is configured. Without credentials it opens a prefilled email draft. With credentials it validates and submits JSON to the same-origin contact route. The route uses length limits, an origin check, a honeypot, per-sender and instance-wide limits, optional trusted-IP limits and a Resend idempotency key. Message contents remain in the request and delivery payload. The instance keeps only short-lived counters keyed by a digest. In-memory counters reset when the process restarts and are not shared across instances.

Wax sealing and confirmation only occur after Resend acknowledges the message for delivery. The form retains input when delivery fails, and visitors can open a draft instead. Test verification and remaining inputs are recorded in `PROGRESS.md`.

### Verification

TypeScript, 33 automated tests, ESLint error checks and the optimized build passed. The local browser verified mode switching, navigation, keyboard search, contact validation, Codeforces chart interaction and the résumé fallback. Upstream requests timed out intermittently. The app kept accessible profile links and resource-specific unavailable states. Real email delivery was unverified in the unconfigured environment.

## Production deployment

1. Connect the repository to a Next.js host with a Node.js runtime, such as Vercel, and select Node.js 24. The default npm build command is `npm run build`. For self-hosting, run `npm ci`, `npm run build` and `npm start`, then terminate HTTPS at the proxy or hosting platform.
2. Set `SITE_URL` to override the assigned Vercel production domain, or to supply the canonical HTTPS origin on other hosts. Configure the optional profile and contact variables from `.env.example` in the host’s environment settings. Keep the real values outside the repository and the browser bundle.
3. Check the Palace, Recruiter View, an exhibit deep link, the 404 page, `/sitemap.xml` and the correspondence fallback in the hosted preview. If enabling Resend, verify the sender and test acceptance with an authorised test letter.
4. Place any approved résumé, certificates and photographs at the documented asset paths before release. Update the asset manifest and rebuild.

## Maintaining the content

- Edit `src/data/projects.ts` for exhibit text and project links. The same records drive the Palace gallery, project case-study routes, Recruiter View and search.
- Edit `src/data/education.ts`, `skills.ts`, `honours.ts`, `research*.ts` and `closingChambers.ts` for education, skills, honours, research and personal information. Keep dates, evaluation samples and limitations aligned with the source material.
- Update `public/assets/ASSET_MANIFEST.md` when publishing a new visual. Mobile architecture plates use the matching `-compact.webp` files in the same directories.
- The main page server-renders its chapter content. The doors, scrolling parchment and other interactive components hydrate independently. The search palette and full exhibit and book readers load on demand. With JavaScript disabled, the static style exposes the decree, chapter links, and direct contact information.
