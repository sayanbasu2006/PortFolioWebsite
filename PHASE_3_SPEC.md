# THE HOUSE OF BASU
## PHASE III — THE ROYAL LIBRARY & THE CHAMBER OF RESEARCH

Read `DESIGN_SPEC.md` and `PROGRESS.md`.

Inspect the existing implementation and continue from the current project state.

Implement Phase 3 exclusively.

Preserve all existing functionality, including:

- Palace entrance.
- Scroll-driven palace door animation.
- Royal parchment unrolling.
- SB royal monogram.
- Global Imperial Renaissance typography.
- Latin inscriptions.
- Hall of Creations.
- Project exhibits and case studies.
- Existing navigation and animation systems.

Do not redesign completed sections unless a small modification is necessary for integration or bug fixing.

---

# PART A — THE ROYAL LIBRARY

## 1. Creative Direction

Create an immersive royal library inspired by the great Baroque libraries of Europe, Renaissance scholarly chambers and classical imperial architecture.

The library represents my technical knowledge, education, intellectual curiosity and ongoing pursuit of mastery.

The visitor should feel as though they are entering a private collection of ancient knowledge.

Chapter heading:

**CHAPTER III**

**BIBLIOTHECA REGIA**

**THE ROYAL LIBRARY**

Latin inscription:

**Sapere aude**

Translation: Dare to know.

Subtitle:

*Knowledge is the foundation upon which every creation stands.*

Do not implement this section as an ordinary technical skills grid.

---

## 2. Architectural Environment

Create a visually convincing library featuring:

- Tall, dark wooden bookshelves.
- Carved mahogany architectural elements.
- Corinthian marble columns.
- Antique gold ornamental details.
- Arched windows.
- Classical marble busts of scholars.
- Leather-bound books.
- Antique chandeliers.
- Warm candlelight.
- Reading desks.
- Ancient manuscripts.
- Engraved architectural inscriptions.
- Subtle floating dust illuminated by directional light.

Use deep perspective and foreground, midground and background layers to establish a convincing sense of physical space.

The environment should feel monumental but intimate.

Avoid generic fantasy illustrations, cartoon-like assets and excessive ornamentation.

Prefer high-quality layered visual assets over computationally expensive 3D environments unless real 3D materially improves the experience.

---

## 3. Transition from the Hall of Creations

Create a seamless scroll-driven transition from the sculpture gallery into the Royal Library.

As the visitor approaches the library:

- Gradually transition from marble gallery architecture to dark wooden library architecture.
- Introduce warm amber lighting.
- Reveal bookshelves through subtle depth and perspective movement.
- Reveal the chapter title as engraved gold lettering.
- Maintain the established cinematic pacing.

Do not create another loading screen or an unnecessarily long entrance animation.

Maintain natural scrolling and reverse animations where appropriate.

---

## 4. Interactive Royal Bookshelf

The bookshelf is the signature interaction of this chapter.

Create a collection of seven individually designed antique books representing different technical domains.

Each book must feature:

- Realistic leather cover.
- Embossed gold lettering.
- Decorative spine.
- Roman numeral.
- Distinct material colour.
- Natural shadows.
- Subtle signs of age.
- Engraved SB insignia where appropriate.

Books must physically appear to rest inside the bookshelf rather than floating as disconnected UI cards.

### Volume I — Codex Linguarum

The Book of Programming Languages.

Include:

- C
- C++
- Java
- Python
- JavaScript
- TypeScript
- SQL

Content should distinguish languages used in projects from languages currently being explored.

Cover design: Burgundy leather with antique gold lettering.

### Volume II — Architectura Systematum

The Book of Backend Engineering.

Include:

- Node.js
- Express.js
- FastAPI
- Flask
- RESTful APIs
- Backend architecture
- Database integration
- Server-side application development
- System design fundamentals

Connect relevant skills to actual projects.

Cover design: Black leather with bronze ornamentation.

### Volume III — Intelligentia Artificialis

The Book of Artificial Intelligence.

Include:

- Machine learning
- Classification
- Logistic regression
- Predictive modelling
- Retrieval-augmented generation
- Intelligent agents
- Data preprocessing
- Model evaluation
- Scikit-learn
- Pandas
- NumPy
- Matplotlib
- Streamlit

Cover design: Deep emerald leather with gold scientific engravings.

### Volume IV — Scientia Datorum

The Book of Databases.

Include:

- MySQL
- MongoDB
- SQLite
- Supabase
- Relational database design
- Database normalization
- SQL queries
- Constraints
- Triggers
- Views
- Stored functions

Reference the Online Coding Contest Management System where relevant.

Cover design: Dark navy leather with silver and gold detailing.

### Volume V — Ars Algorithmica

The Book of Algorithms.

Include:

- Data structures
- Competitive programming
- Arrays
- Hashing
- Linked lists
- Trees
- Graphs
- Greedy algorithms
- Sliding window
- Searching and sorting
- Backtracking
- Algorithmic complexity

Reference LeetCode and Codeforces profiles.

Do not fabricate problem counts, ratings or achievements.

Cover design: Aged brown leather with mathematical engravings.

### Volume VI — Fundamenta Computationis

The Foundations of Computer Science.

Include:

- Operating systems
- Computer networks
- Theory of computation
- Database management systems
- Computer architecture
- Object-oriented programming
- Distributed systems fundamentals

Reference Aeronet for practical computer networking experience.

Cover design: Ivory parchment with bronze bindings.

### Volume VII — Instrumenta Artificis

The Engineer's Instruments.

Include:

- Git
- GitHub
- VS Code
- Cisco Packet Tracer
- Postman, if confirmed in the existing project data
- Jupyter
- Development and debugging tools actually used

Cover design: Charcoal leather with brass mechanical ornamentation.

Do not add technologies merely to make the collection look larger.

---

## 5. Physically Interactive Book Animation

Create a convincing antique book interaction.

When hovering or focusing on a book:

- The book subtly slides outward from the shelf.
- Its gold lettering receives a restrained lighting highlight.
- Its title becomes readable.
- A clear interaction affordance appears.

When selected:

1. The book slides out of the bookshelf.
2. It moves toward the foreground.
3. It rotates naturally into a readable position.
4. Its front cover physically opens.
5. Two parchment pages are revealed.
6. The technical content becomes accessible.

Implement using CSS 3D transforms, GSAP timelines or the existing animation infrastructure.

The animation must resemble a physical hardcover book opening, not a rectangular modal fading into view.

Include:

- Visible book thickness.
- Layered page edges.
- Realistic spine rotation.
- Correct transform origins.
- Shadows between pages.
- Subtle parchment curvature.
- Natural opening and closing easing.

Allow visitors to turn pages when multiple pages are necessary.

Provide accessible Next Page and Previous Page controls.

When closed, the book should return to its original bookshelf position.

Ensure the interaction works using:

- Mouse.
- Touch.
- Keyboard.
- Reduced-motion alternatives.

Do not make essential information dependent on animation.

---

## 6. Manuscript Page Design

Every opened book should reveal realistic aged parchment pages.

Include:

- Subtle paper grain.
- Imperfect paper edges where appropriate.
- Engraved page borders.
- Roman numeral page numbers.
- Decorative initial letters.
- Antique ink.
- Scientific illustrations.
- Elegant typographic hierarchy.

Use the existing typography system:

- Cinzel Decorative for monumental titles.
- Cinzel for book covers and headings.
- IM Fell English for manuscript styling.
- Cormorant Garamond for readable descriptions.
- Uncial Antiqua for selective ancient inscriptions.
- JetBrains Mono for code and technical details.

Present technical knowledge clearly.

Do not use fake proficiency percentages, progress bars or unsupported claims of expertise.

Where appropriate, organize content into:

- Technologies used.
- Concepts understood.
- Practical implementations.
- Areas currently being explored.
- Related project exhibits.

---

## 7. Education — The Scholar's Record

Create a dedicated scholarly manuscript or engraved academic plaque inside the Royal Library.

Display:

**SRM Institute of Science and Technology**

Computer Science and Engineering — Core

Undergraduate Student

Academic interests:

- Backend engineering.
- Artificial intelligence.
- Machine learning.
- Data structures and algorithms.
- Computer networks.
- Software engineering.
- Research-driven application development.

Only include academic dates, GPA and other numerical achievements if confirmed in existing data.

Avoid inventing educational distinctions.

Present education as part of the intellectual narrative rather than a generic résumé timeline.

---

# PART B — THE CHAMBER OF RESEARCH

## 8. Creative Direction

Build a Renaissance scientific research chamber inspired by historical scholars, anatomical studies, early laboratories and scientific discovery.

Chapter heading:

**CHAPTER IV**

**CAMERA SCIENTIAE**

**THE CHAMBER OF RESEARCH**

Latin inscription:

**Scientia potentia est**

Translation: Knowledge is power.

Subtitle:

*Where inquiry becomes discovery.*

The atmosphere should be more intimate and scientific than the Royal Library.

The chamber represents curiosity, experimentation, intellectual ambition and research.

---

## 9. Research Chamber Environment

Design a visually rich scientific study featuring:

- A dark wooden research desk.
- Anatomical heart illustrations.
- Renaissance scientific manuscripts.
- Brass scientific instruments.
- Antique magnifying glasses.
- Quill and ink.
- Classical sculptures.
- Architectural diagrams.
- Medical engravings.
- Scientific journals.
- Candlelight.
- Subtle atmospheric shadows.

Create a prominent anatomical heart sculpture or illustration illuminated by a focused warm light.

The scientific artwork should be visually accurate and respectful of medical research.

Avoid fantasy alchemy imagery, magical effects and fictional scientific claims.

---

## 10. Transition into the Chamber

Create a seamless transition from the Royal Library.

As the visitor progresses:

- Gradually reveal a more intimate scholar's study.
- Reduce the scale of the surrounding architecture.
- Introduce focused candlelight and research instruments.
- Reveal anatomical manuscripts.
- Transition from general technical knowledge to scientific inquiry.

Maintain continuous natural scrolling.

Do not introduce another forced entrance sequence.

---

## 11. ICMR Research Distinction

Create a prominent research manuscript or engraved academic distinction.

Display:

**INDIAN COUNCIL OF MEDICAL RESEARCH**

**ICMR**

Research focus:

Heart Disease Prediction Using Machine Learning

Status:

Selected for research work.

Suggested description:

Selected for research work focused on heart disease prediction, exploring the application of machine learning, predictive analytics and clinical data processing in cardiovascular healthcare research.

Present this distinction with restrained academic elegance.

Use:

- Aged parchment.
- Fine antique gold borders.
- Scientific anatomical illustrations.
- Engraved typography.
- An elegant research status indicator.

Do not:

- Claim a published research paper without verified publication information.
- Invent an official appointment letter.
- Fabricate an institutional certificate.
- Imply that CardioLens AI is officially endorsed by ICMR.
- Use government or institutional seals in a way that falsely implies endorsement.

Allow future publication details to be added through centralized research data.

---

## 12. CardioLens AI — Scientific Research Manuscript

Create the central research exhibit around CardioLens AI.

Title:

**CARDIOLENS AI**

Latin subtitle:

**Intelligentia in servitio vitae**

Translation: Intelligence in the service of life.

Description:

A machine learning-powered cardiovascular risk assessment platform developed to explore predictive modelling, clinical data analysis and healthcare AI.

Present the research through a structured scientific manuscript.

Include the following sections:

### Research Objective

Investigate the application of machine learning to cardiovascular risk assessment using structured clinical measurements.

### Methodology

Present the actual implemented methodology, including:

- Clinical data preprocessing.
- Feature preparation.
- Classification.
- Logistic regression, if confirmed as the selected model.
- Feature scaling.
- Stratified validation.
- Hyperparameter selection.
- Model evaluation.
- Probability calibration where implemented.

Inspect existing project documentation before making specific implementation claims.

### Current Model Evaluation

Use the following previously reported results, subject to verification against available project data:

- Accuracy: 80.3%.
- ROC-AUC: 0.895.
- Held-out test set: 61 records.

Clearly identify these as held-out evaluation results from the available model development work.

Do not imply independent clinical validation.

### Current Application Capabilities

- Individual risk assessment.
- Batch assessments.
- Clinical data uploads.
- Measurement history.
- Feature contribution analysis.
- Model evaluation.
- PDF report generation.

### Future Research Directions

- Larger and more diverse clinical datasets.
- External validation.
- Improved model calibration.
- Additional clinically relevant features.
- Investigation of visceral fat measurements.
- Explainable machine learning.
- Evaluation of alternative classification approaches.

Clearly distinguish completed functionality from planned research.

Visceral fat may currently be recorded as an optional measurement, but do not claim that the trained model uses it unless an updated trained model confirms this.

---

## 13. Interactive Scientific Visualizations

Design model evaluation visualizations that resemble engraved scientific diagrams on parchment.

Potential visualizations:

- ROC curve.
- Confusion matrix.
- Precision-recall curve.
- Calibration curve.
- Model evaluation summary.
- Feature contribution visualization.
- Data-processing pipeline.

Use real evaluation artifacts where available.

If numerical curve data is unavailable, display the verified summary metrics without fabricating curves or data points.

Make charts:

- Responsive.
- Accessible.
- Scientifically readable.
- Properly labelled.
- Consistent with the royal design system.

Use subtle antique gold, burgundy, dark ink and parchment tones.

Include a clear disclaimer:

CardioLens AI is a research-oriented machine learning application and is not a clinical diagnostic tool.

---

## 14. Sepsis Research Manuscript

Create a secondary scientific manuscript for the Sepsis Early Warning RAG Assistant.

Include:

- Research motivation.
- Early sepsis risk assessment.
- NEWS2.
- qSOFA.
- SIRS.
- Retrieval-augmented generation.
- Clinical information retrieval.
- Potential research applications.
- Current limitations.

Present the project as an exploration of healthcare AI rather than an independently validated clinical decision system.

Link it to its existing Hall of Creations exhibit.

Avoid duplicating the complete project case study.

---

## 15. The Research Journal

Create an expandable research journal representing ongoing scientific development.

The journal should resemble an antique leather-bound notebook resting on a scholar's desk.

When opened, visitors should be able to explore dated research entries.

Potential entry categories:

- Research milestones.
- Machine learning experiments.
- Model improvements.
- Dataset investigations.
- Evaluation findings.
- Technical challenges.
- Scientific observations.
- Future publications.

Only display actual entries supported by existing project information.

Do not generate fictional experiment dates, findings or publication records.

Create a reusable journal architecture so future entries can be added through a centralized data file or Markdown content.

---

## 16. The Engineer's Philosophy

Include a small engraved inscription inside the research chamber:

**Non scholae, sed vitae discimus.**

Translation:

We learn not for school, but for life.

Present a short personal statement connecting engineering, curiosity and scientific discovery.

Suggested content:

I approach engineering as a continuous process of questioning, experimentation and refinement. My interests extend beyond implementing algorithms to understanding how intelligent systems can address meaningful real-world problems.

Keep the writing grounded and authentic.

Avoid excessive self-praise or claims of exceptional scientific achievement.

---

# PART C — TECHNICAL IMPLEMENTATION

## 17. Component Architecture

Reuse the existing project architecture.

Potential components:

- `RoyalLibrary.tsx`
- `LibraryEnvironment.tsx`
- `RoyalBookshelf.tsx`
- `AncientBook.tsx`
- `BookSpine.tsx`
- `BookOpening.tsx`
- `ManuscriptPages.tsx`
- `ScholarRecord.tsx`
- `ResearchChamber.tsx`
- `ResearchDesk.tsx`
- `ResearchManuscript.tsx`
- `ScientificDiagram.tsx`
- `ResearchMetrics.tsx`
- `ResearchJournal.tsx`
- `JournalEntry.tsx`

Create or extend centralized content files:

- `skills.ts`
- `education.ts`
- `research.ts`
- `researchJournal.ts`

Avoid unnecessary abstraction and duplicated components.

Use existing design tokens, typography variables and animation utilities.

---

## 18. Animation Requirements

Prioritize physically believable interactions:

- Scroll-driven library entrance.
- Bookshelf depth and parallax.
- Book sliding.
- Book rotation.
- Hardcover opening.
- Manuscript page turning.
- Research manuscript reveal.
- Subtle candle flickering.
- Scientific illustration reveals.
- Scroll-driven chamber transitions.

Use GSAP and existing animation systems appropriately.

Animations must not create:

- Unexpected layout shifts.
- Horizontal overflow.
- Blank square boxes.
- Broken clipping.
- Overlapping content.
- Incorrect z-index stacking.
- Invisible interactive elements.
- ScrollTrigger positioning bugs.
- Unintended scroll locking.
- Hydration errors.

Clean up GSAP timelines, event listeners and ScrollTrigger instances when components unmount.

Prevent duplicate animations during React development rendering.

---

## 19. Global Typography and Latin Inscriptions

Preserve the existing Imperial Renaissance typography system.

Use engraved Latin labels throughout the library and research chamber.

Recommended inscriptions:

- Sapere aude — Dare to know.
- Ars longa, vita brevis — Art is long, life is short.
- Scientia potentia est — Knowledge is power.
- Ad maiora — Towards greater things.
- Non scholae, sed vitae discimus — We learn not for school, but for life.

Provide English translations wherever necessary for usability.

Latin should enhance the atmosphere without replacing essential navigation or technical content.

---

## 20. Responsive and Accessible Experience

Desktop:

- Immersive architectural scenes.
- Interactive bookshelves.
- Realistic hardcover book animations.
- Double-page research manuscripts.

Mobile:

- Optimized library composition.
- Touch-friendly book selection.
- Single-page manuscript layouts where appropriate.
- Simplified animations.
- No excessive pinned scrolling.
- Readable text and controls.

Ensure keyboard navigation, focus management, accessible dialog behaviour and reduced-motion support.

When an opened book behaves as a modal, support Escape to close it and return focus to the selected book.

Ensure all educational, technical and research information remains available without WebGL or animation.

---

## 21. Asset Quality

Use realistic, appropriately licensed assets.

Required assets:

- Baroque library interior.
- Wooden bookshelves.
- Antique leather textures.
- Parchment textures.
- Book spine ornaments.
- Renaissance scientific study.
- Anatomical heart illustration or sculpture.
- Antique scientific instruments.
- Marble scholar busts.
- Research manuscripts.
- Decorative engraving elements.

Maintain the existing asset manifest.

Document missing premium assets in `ASSET_REQUIREMENTS.md`.

Do not pretend generic placeholder artwork is a completed high-quality artistic asset.

Optimize imagery and 3D assets for web delivery.

---

## 22. Performance

Maintain the performance of previously completed chapters.

- Lazy-load library and research assets.
- Load interactive components only when necessary.
- Avoid loading all book textures at maximum resolution.
- Suspend off-screen animations.
- Reuse existing textures and materials.
- Avoid unnecessary continuous WebGL rendering.
- Prevent excessive memory consumption.
- Maintain stable scroll positions.
- Avoid adding overlapping animation dependencies.

---

## 23. Token Optimization

My Codex usage allowance is limited.

Therefore:

- Do not repeat the entire project planning process.
- Read only relevant implementation files and specifications.
- Reuse completed components.
- Avoid rewriting working Phase 1 and Phase 2 features.
- Avoid generating multiple alternative implementations.
- Make reasonable design decisions independently.
- Prioritize the interactive bookshelf, physical book-opening animation and research chamber.
- Keep implementation summaries concise.
- Do not install unnecessary dependencies.

Implement the actual functioning sections rather than merely producing a plan.

---

## 24. Testing and Acceptance Criteria

Before completing Phase 3:

1. Verify that the palace entrance still works.
2. Verify that scroll-driven door animations still work.
3. Verify that the royal parchment animation remains functional.
4. Verify that the Hall of Creations remains intact.
5. Test the transition into the Royal Library.
6. Test every interactive book.
7. Test book opening, page turning and closing.
8. Test the transition into the Chamber of Research.
9. Verify the accuracy of research information.
10. Test the research journal.
11. Inspect desktop and mobile layouts.
12. Fix clipping, overflow, stacking and rendering defects.
13. Check browser console errors.
14. Verify reduced-motion functionality.
15. Run TypeScript checks.
16. Run lint checks.
17. Run the production build.

Update `PROGRESS.md` with:

- Completed Phase 3 functionality.
- New and modified files.
- Animation architecture.
- Content architecture.
- Asset licensing.
- Actual test results.
- Missing assets and known limitations.
- Remaining work for future phases.

Stop after completing Phase 3.

Do not implement the Hall of Honours, Arena of Intellect, personal section or Royal Correspondence.

The Royal Library should feel like a private imperial collection of intellectual knowledge.

The Chamber of Research should feel like a Renaissance scholar's study dedicated to modern scientific discovery.

Maintain exceptional visual craftsmanship throughout.
