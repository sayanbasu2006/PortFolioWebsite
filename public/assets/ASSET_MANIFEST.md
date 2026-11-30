# House of Basu — Phases 1–2 asset manifest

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
