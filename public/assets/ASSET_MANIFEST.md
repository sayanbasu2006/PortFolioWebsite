# House of Basu — Asset manifest

All production assets are local. No reference-site images were copied or hotlinked.

| Asset | Source / creator | Rights and use |
| --- | --- | --- |
| `architecture/palace-portal.webp` | Original AI-generated architecture artwork created for this project, 2026-11-30; source `generated_images/exec-d4bce1fd-d292-44f3-ad99-15c9354b486b.png` | Generated project artwork; no third-party photograph or stock license claimed. |
| `architecture/palace-corridor.webp` | Cropped and optimized derivative of the same original portal artwork | Same provenance as portal. |
| `architecture/door-leaf.webp` | Original AI-generated carved walnut and brass door artwork created for this project; source `generated_images/exec-97a01eab-3407-40f6-b0c9-66a3860fe26f.png` | Generated project artwork; the second leaf is mirrored in CSS. |
| `ornaments/monogram.svg` | Custom original SB path drawing, created for this project | Original project artwork; favicon. |
| `textures/parchment-grain.svg` | Original procedural SVG fibre and mottling texture | Original project artwork. |
| `src/components/ui/Monogram.tsx` and `Flourish.tsx` | Custom SVG path artwork created for this project | Original project artwork; color variants and flourishes. |

The user-supplied image references are artistic direction only. Classical marble urns on pedestals are used in the entrance artwork rather than figurative statues. Source images are retained for future resampling. The website uses locally hosted, licensed typefaces with system fallbacks.


## Phase 2: Hall of Creations

| Asset | Original source | Production dimensions |
| --- | --- | --- |
| `gallery/hall.webp` | Original AI-generated palace sculpture hall, 2026-11-30; `generated_images/exec-3b3ebfe3-41c8-4f39-8267-4e4dbad53266.png` | 1672 × 941 |
| `gallery/cardiolens.webp` | Original AI-generated Carrara marble and brass heart exhibit; `generated_images/exec-d7b27a23-0c87-4fb5-a39e-880f1fcca994.png` | 1000 × 1250 |
| `gallery/sepsis.webp` | Extract from original generated museum contact sheet; row 1, column 1 | 508 × 508 |
| `gallery/contest.webp` | Same sheet, row 1, column 2 | 508 × 508 |
| `gallery/aeronet.webp` | Same sheet, row 1, column 3 | 508 × 508 |
| `gallery/archive.webp` | Same sheet, row 2, column 1 | 508 × 508 |
| `gallery/pathfinder.webp` | Same sheet, row 2, column 2 | 508 × 508 |

The source contact sheet is `generated_images/exec-4adbfd6b-c893-49ee-b945-6e656236bbd2.png`. All seven Phase 2 images are original generated project artwork inspired by the user's visual examples, not third-party photographs, actual project screenshots, or reproductions of named artworks. No third-party license is claimed. Each was converted to WebP for local web delivery.


## Imperial typography (2026-11-30)

The seven requested typefaces are distributed as ten locally subsetted Latin WOFF2 files (551,504 bytes total) in `fonts/`. Each face's provenance, verified upstream Git blob SHA, family name, byte count, and license path appear in `fonts/sources.json`. Complete SIL Open Font License notices are in `fonts/licenses/`. All sources are from the official Google Fonts repository or the Cormorant project's upstream repository.

The OFL reserved names are respected: the derived Cinzel Decorative and Uncial Antiqua faces have been renamed internally to House Monument and House Inscription, respectively, while retaining their authentic designs. No font asset relies on a CDN at runtime.

## Phase 3 — The Royal Library & Chamber of Research (2026-12-01)

Original generated environment sheet: `generated_images/exec-f7b6b3ab-9d59-4a16-870b-02b7d5a35723.png`. Both scenes were generated specifically for this project using the user's supplied imagery as artistic direction, not copied reference photographs.

| Asset | Source and purpose |
| --- | --- |
| `library/library-interior.webp` | Top panel; original Baroque library with marble busts, candlelight and mahogany shelving. |
| `research/scholar-study.webp` | Bottom panel; original Renaissance scientific study, anatomical sculpture and journal. |
| `research/anatomical-folio.webp` | Cropped artistic anatomical folio from the bottom panel; explicitly not a medical reference. |
| `textures/leather-grain.svg` | Original procedural SVG grain; CSS creates all shelf, hardcover, gold tooling and layered page materials. |

The existing licensed fonts, custom monogram, parchment grain and original gallery art are reused. New WebP plates total approximately 439 KiB. No third-party photographic asset or external runtime asset request is introduced. Actual aggregate scientific evaluation curves are data, not artwork; provenance is documented in PROGRESS.md.

## Phase 4 — Hall of Honours & Arena of Intellect (2026-12-09)

| Production asset | Provenance and rights |
| --- | --- |
| `phase4/hall.webp` | Original generated project illustration of an imperial marble hall, robed laurel sculptures and burgundy display cabinets. Source `generated_images/exec-d98f6542-2052-44cf-855e-a8b0c932c350.png`. 1600 × 900 WebP, 232,414 bytes. |
| `phase4/arena.webp` | Original generated project illustration of a Roman mathematical chamber, geometric sculptures and a circular floor mosaic. Source `generated_images/exec-5a961364-7d29-4f55-ac86-29cdcfc5add7.png`. 1600 × 900 WebP, 285,650 bytes. |

Both plates were generated specifically for this portfolio. They contain architectural artwork only and use no third-party photo, reproduced document or institutional mark. Existing licensed local fonts, SB monogram and parchment grain supply the remaining visual materials. Certificate originals have not been provided in this project. Record the provenance of any certificate originals added later.

## Phase 5 — Beyond the Palace and Royal Correspondence (2026-12-09)

| Production asset | Provenance and rights |
| --- | --- |
| `phase5/garden.webp` | Original generated Renaissance garden illustration, including classical sculptures, a fountain, cypresses and a sunset loggia. Source `generated_images/exec-0808206f-2b92-4b7e-99f0-4201608ba5b3.png`. 1600 × 900 WebP, 261,060 bytes. |
| `phase5/writing-room.webp` | Original generated still life of a candlelit mahogany writing desk, parchment, quill and sealed envelopes. Source `generated_images/exec-17836b03-cd76-4e4f-bcb8-869a013ed5ec.png`. 1600 × 900 WebP, 118,542 bytes. |

The artwork depicts fictional architectural settings and classical sculpture. The football tactic is an original CSS diagram. The existing locally licensed fonts, parchment and leather textures, and SB monogram supply the remaining materials. The chapter illustrations use no third-party source requiring an on-page credit. No personal photographs or résumé PDF were supplied.

## Phase VI social sharing

| Asset | Source and rights |
| --- | --- |
| `og/house-of-basu.jpg` | Original editorial composition for this portfolio. Derived from the project's existing `architecture/palace-portal.webp` plate with new typography and a dark overlay. Same provenance as the portal plate. |

## Phase 7 — Responsive derivatives

The `-compact.webp` files beside the portal, door leaf, gallery hall, library, research study, honours hall, arena, garden and writing room are resized and recompressed derivatives of the matching WebP plates above. Each retains the creator and provenance of its source plate. The responsive doors keep the original hinge alignment. No new third-party attribution applies.

The palace still uses artistic architectural and sculptural illustrations. Replace generated plates only when a commissioned or appropriately licensed image fits the same scene and crop. Production assets omit unsupplied project screenshots, personal photographs and certificate scans.
