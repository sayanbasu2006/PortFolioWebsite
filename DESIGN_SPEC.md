# THE HOUSE OF BASU — Personal Portfolio Website

## 1. Objective

Design and develop an exceptionally premium, immersive, cinematic personal portfolio website for Sayan Basu.

The website must not resemble a conventional software developer portfolio. Instead, it should feel like entering an ancient royal palace that houses the knowledge, creations, research, achievements and personality of its owner.

The experience should combine:

- Baroque royal palace architecture
- Renaissance art and scientific manuscripts
- Ancient Roman marble sculptures
- Medieval royal parchment scrolls
- Classical imperial typography
- Luxury editorial design
- Modern cinematic web interactions

The final result should aspire to the visual craftsmanship of an Awwwards-level website while maintaining professional credibility, usability and performance.

Do not create a generic portfolio with a royal background. Build an entirely original digital experience around the concept.

---

## 2. Brand Identity

**Website name:** THE HOUSE OF BASU

**Owner:** Sayan Basu

**Royal motto:** Ingenium · Disciplina · Ambitio

**Translation:** Intellect · Discipline · Ambition

**Primary tagline:** Driven by curiosity. Defined by discipline.

**Professional identity:** Engineer · Researcher · Competitive Programmer

**Design philosophy:** A palace of intellect, creation and ambition.

The website should communicate intelligence, confidence, ambition, sophistication, curiosity, competitiveness and attention to detail.

Avoid making the website feel narcissistic or portraying its owner as a literal king. Royalty should be expressed through artistic direction, architecture and craftsmanship rather than exaggerated titles.

---

## 3. Technology Stack

Use the following technologies where appropriate:

- Next.js with App Router
- TypeScript
- Tailwind CSS
- GSAP
- GSAP ScrollTrigger
- Framer Motion
- Lenis smooth scrolling
- Three.js
- React Three Fiber
- React Three Drei
- Lucide icons where necessary
- SVG for intricate ornamental details
- CSS shaders or WebGL for selective visual effects

Use reusable components, modular architecture and production-quality engineering practices.

Use server components where possible and client components only where interactivity requires them.

Do not introduce unnecessary dependencies or overlapping animation systems.

---

## 4. Visual Design System

### Colour Palette

- Obsidian: #0B0A09
- Royal Gold: #C5A059
- Dark Antique Gold: #8B6B35
- Parchment: #E8D7B5
- Burgundy: #641C27
- Marble White: #D9D5CC
- Antique Bronze: #71543A
- Candlelight: #F2C879

Gold should look aged, metallic and refined, not bright yellow.

### Typography

Use an appropriate combination of:

- Cinzel Decorative for monumental chapter titles.
- Cinzel for major headings.
- Cormorant Garamond for elegant editorial content.
- EB Garamond for manuscript-inspired text.
- Inter for technical information requiring high readability.
- JetBrains Mono for code, model metrics and technical specifications.

Establish a consistent typographic hierarchy.

Use engraved, embossed and letterpress effects selectively.

### Materials and Textures

Incorporate realistic representations of:

- Black marble
- White Carrara marble
- Aged parchment
- Antique gold
- Carved stone
- Burgundy velvet
- Dark polished wood
- Bronze
- Wax seals
- Handcrafted paper

The materials must appear sophisticated and physically believable.

Avoid cartoon graphics, artificial-looking textures, excessive gradients and cheap fantasy-game aesthetics.

### Lighting

Use Renaissance-inspired chiaroscuro lighting:

- Deep shadows
- Directional warm lighting
- Candlelight
- Subtle volumetric light
- Golden highlights on ornaments
- Soft illumination on marble sculptures

Maintain readable foreground content throughout.

---

## 5. Custom Royal Identity and Monogram

Design a custom royal emblem based on the initials **SB**.

The emblem may incorporate:

- Intertwined S and B typography
- A symmetrical laurel wreath
- Fine ornamental flourishes
- Engraved metallic detailing
- A circular royal wax-seal variation

Create multiple implementations:

- Primary gold emblem
- Minimal monochrome emblem
- Wax seal version
- Website favicon
- Loading screen emblem
- Navigation emblem

Prefer custom SVG artwork for sharp rendering and scalability.

The emblem must look like a luxury heritage brand rather than a generic gaming clan logo.

---

## 6. Opening Experience — The Palace Gates

The first visit should begin with a cinematic palace entrance.

### Visual Composition

Create an imposing pair of symmetrical royal palace doors featuring:

- Dark carved wood or blackened bronze
- Antique gold ornamentation
- Monumental marble pillars
- Classical sculptures on either side
- Dramatic cinematic lighting
- The SB emblem at the centre

The environment should have a sense of realistic depth.

### Interaction

Display:

THE HOUSE OF BASU

Ingenium · Disciplina · Ambitio

[ ENTER THE PALACE ]

When the visitor clicks:

1. The royal emblem subtly illuminates.
2. The doors physically begin opening from the centre.
3. Warm golden light emerges from behind them.
4. The camera advances gently into the palace.
5. The next scene is revealed through a seamless cinematic transition.

Use transform origins, perspective, layered assets and appropriate easing to make the doors feel heavy and monumental.

Do not implement this as a basic opacity fade.

Include a clearly visible Skip Introduction option.

Returning visitors should be able to bypass the opening automatically using session or local storage preferences.

---

## 7. Chapter I — The Royal Decree

This is the primary introduction and one of the most important features of the website.

Create an authentic vertical royal parchment scroll with two physical rollers:

- One cylindrical roller at the top.
- One cylindrical roller at the bottom.
- Antique gold or carved wooden roller handles.
- A realistic aged parchment surface.
- Naturally curled parchment edges.
- Fine ornamental borders.
- A royal wax seal containing the SB emblem.

Initially, the parchment should appear rolled or partially closed.

As the visitor scrolls, the parchment must physically unroll vertically.

### Animation Requirements

Use GSAP ScrollTrigger to synchronize the unrolling animation with scroll progress.

- The upper roller remains visually anchored during the main reveal.
- The lower roller moves downward as the parchment expands.
- The rollers rotate naturally as paper is released.
- The visible parchment surface progressively increases.
- Shadows and curvature change dynamically.
- Text is revealed naturally within the newly exposed parchment.

The animation must reverse smoothly when scrolling upward.

Do not simply scale a rectangular image. The result should convincingly resemble a physical parchment scroll being opened.

### Parchment Content

ROYAL CHRONICLE — MMXXVI

SAYAN BASU

Engineer. Researcher. Competitive Programmer.

Driven by curiosity. Defined by discipline.

I am a Computer Science and Engineering undergraduate at SRM Institute of Science and Technology, passionate about building intelligent systems, scalable backend applications and meaningful research-driven solutions.

My interests lie at the intersection of software engineering, artificial intelligence, machine learning and algorithmic problem-solving.

I believe in continuously challenging my abilities, exploring the unknown and creating technology with purpose.

Ingenium · Disciplina · Ambitio

Include an elegant signature at the bottom.

All important text must be rendered as accessible HTML rather than embedded inside images.

---

## 8. Chapter II — The Hall of Creations

Create an immersive classical sculpture gallery for featured projects.

### Environment

The gallery should contain:

- Marble columns
- Classical sculptures
- Stone pedestals
- Ornate architectural frames
- Warm spotlights
- Engraved exhibit numbers
- Refined museum-style information plaques

Each major project should feel like an individually curated exhibit rather than a conventional rectangular portfolio card.

When a project is selected, transition into a detailed, readable technical case study.

### Featured Exhibit I — CardioLens AI

Create the most prominent exhibit for this project.

Visual inspiration:

- Classical anatomical sculptures
- Renaissance medical illustrations
- Anatomical heart engravings
- Leonardo da Vinci-inspired scientific manuscripts
- A heart sculpture displayed on a marble pedestal

Description:

A machine learning-powered cardiovascular risk assessment platform developed to support healthcare research through predictive analytics.

Features:

- Individual cardiovascular assessments
- Batch assessment processing
- Clinical data uploads
- Measurement history
- Feature contribution analysis
- Model evaluation
- PDF report generation

Research metrics:

- Held-out test accuracy: 80.3%
- ROC-AUC: 0.895

Technology:

Python, Scikit-learn, FastAPI, Next.js, Pandas, NumPy.

Clearly state that the application is research-oriented and is not a clinical diagnostic tool.

Provide interactive technical diagrams and model performance visualizations where actual data is available.

Do not fabricate clinical results, validation studies or performance metrics.

### Featured Exhibit II — Sepsis Early Warning RAG Assistant

Visual inspiration:

- Ancient medical manuscripts
- Classical medical instruments
- Anatomical illustrations
- Scientific research journals

Description:

A healthcare research assistant exploring early sepsis risk assessment through clinical scoring systems and retrieval-augmented generation.

Clinical frameworks:

- NEWS2
- qSOFA
- SIRS

Technology:

Python, Streamlit, Retrieval-Augmented Generation.

### Featured Exhibit III — Online Coding Contest Management System

Visual inspiration:

- Ancient mechanical systems
- Mathematical engravings
- Architectural diagrams
- Renaissance engineering sketches

Description:

A full-stack platform for managing coding contests, problems, participants and submissions.

Technical features:

- RESTful backend APIs
- Relational database architecture
- Database normalization
- Constraints and triggers
- Stored functions
- Contest management
- Submission management

Technology:

Node.js, Express.js, TypeScript, React and MySQL.

Repository:

https://github.com/sayanbasu2006/OnlineCodingContestManagementSystem

### Featured Exhibit IV — Aeronet

Visual inspiration:

- Historical navigation maps
- Antique cartography
- Celestial navigation instruments
- Architectural network diagrams

Description:

A network infrastructure simulation implementing segmented communication and routing.

Technical features:

- Six VLANs
- IEEE 802.1Q trunking
- Router-on-a-stick
- Inter-VLAN routing
- Static and default routing
- NAT overload

Technology:

Cisco Packet Tracer, TCP/IP and networking protocols.

Include an interactive network topology diagram.

### Additional Exhibits

Include:

- Resume ATS Parser
- Treasure Hunt Pathfinding Visualizer

Allow these exhibits to expand into their own project details.

Every project case study should support:

- Project overview
- Problem statement
- Technical architecture
- Implementation details
- Technology stack
- Results
- Screenshots
- Repository links
- Live demonstration links where available

Do not invent repository URLs or live deployment links.

---

## 9. Chapter III — The Royal Library

Create a grand historical library inspired by Baroque architecture.

Include dark wooden bookshelves, classical columns, manuscripts, ancient books and warm candlelight.

Represent technical domains as volumes in a collection.

### Volume I — Languages

- C
- C++
- Java
- Python
- JavaScript
- TypeScript
- SQL

### Volume II — Backend Engineering

- Node.js
- Express.js
- FastAPI
- Flask
- REST APIs
- Backend architecture
- Database design

### Volume III — Artificial Intelligence

- Machine learning
- Predictive analytics
- Scikit-learn
- Pandas
- NumPy
- RAG
- Intelligent agents
- Model evaluation

### Volume IV — Databases

- MySQL
- MongoDB
- SQLite
- Supabase
- Relational database design

### Volume V — Computer Science

- Data structures and algorithms
- Computer networks
- Operating systems
- Theory of computation
- Database management systems
- System design

### Interaction

Visitors can select a book to reveal the corresponding knowledge domain.

Books may slide outward, open or transition into elegant manuscript pages.

Make interactions intuitive and keyboard-accessible.

Avoid fake percentage-based skill bars. Present actual skills, projects and areas of ongoing study instead.

---

## 10. Chapter IV — The Chamber of Research

Create a dedicated Renaissance scientific laboratory or scholar's chamber.

Use:

- Scientific manuscripts
- Anatomical drawings
- Brass instruments
- Mathematical annotations
- Candlelit writing desks
- Research journals
- Engraved illustrations

Prominently feature:

**Indian Council of Medical Research (ICMR)**

Sayan Basu has been selected for research work focused on heart disease prediction.

Include:

- Research interests
- Healthcare AI
- Predictive modelling
- Clinical data analysis
- Model evaluation
- Research methodology
- Current experiments
- Future research directions

Create an expandable research timeline and a journal system that can accommodate future publications.

Do not claim that any research paper has already been published unless verified publication details are explicitly supplied.

---

## 11. Chapter V — The Hall of Honours

Create a monumental hall dedicated to achievements.

Use:

- Golden laurel wreaths
- Marble plaques
- Medal display cases
- Museum lighting
- Engraved certificates
- Classical ornamental frames

Include:

- Selection for research work at ICMR
- Google AI Agent course certification
- Three NPTEL certifications
- Hackathon participation certificates
- Competitive programming achievements

Make individual certificates viewable when their actual images or PDFs are available.

Do not invent certificate titles, scores, ranks or hackathon victories.

---

## 12. Chapter VI — The Arena of Intellect

Create a competitive programming section inspired by Roman arenas and ancient mathematical chambers.

This section should communicate analytical ability and competitiveness.

### Competitive Programming Profiles

LeetCode:

https://leetcode.com/u/sayanbasu2006/

Codeforces:

https://codeforces.com/profile/Uncle_Jack07

GitHub:

https://github.com/sayanbasu2006

Include where reliably available:

- Problems solved
- Contest participation
- Current rating
- Maximum rating
- Contribution activity
- Programming activity
- Recent achievements

Use server-side fetching and caching for supported public APIs.

Handle API failures gracefully.

Never display fabricated live statistics or use random numbers as actual achievements.

Design graphs as engraved scientific illustrations integrated into the royal aesthetic.

Include a small interactive algorithm visualizer, such as sorting or pathfinding, if it can be implemented without negatively affecting performance.

---

## 13. Chapter VII — Beyond the Palace

Create a more personal section revealing the person behind the professional achievements.

Include:

- Passion for football
- Competitive mindset
- Continuous self-improvement
- Curiosity
- Discipline
- Personal ambitions
- Interests outside technology

Use an artistic combination of classical athletic sculptures, Renaissance sketches and modern editorial photography where supplied.

Potential section headline:

**The pursuit of excellence extends beyond the written code.**

Keep the writing authentic, mature and grounded.

Avoid exaggerated motivational clichés.

---

## 14. Chapter VIII — Royal Correspondence

Design the contact section around an antique writing desk.

Include:

- A handwritten-style letter
- Quill and ink
- Wax-sealed envelope
- Aged parchment
- Warm candlelight
- The SB monogram

### Contact Information

Email:

sayanbasu2006@gmail.com

LinkedIn:

https://linkedin.com/in/sayan-basu-310a4a376

GitHub:

https://github.com/sayanbasu2006

Instagram:

https://instagram.com/sayanbasu2006

### Interactive Contact Form

The form should resemble a physical letter being written.

Fields:

- Name
- Email address
- Subject
- Message

Button:

SEAL & SEND

After successful submission, animate the letter folding and receiving a royal wax seal.

Implement a secure working backend for contact submissions if an email provider is configured.

Validate input, prevent spam and protect credentials.

Do not show successful delivery unless the backend confirms it.

Provide a direct email alternative when the contact service is not configured.

---

## 15. The Royal Dossier — Résumé

Create a dedicated résumé viewing experience.

The résumé should appear inside an elegant manuscript frame.

Include:

- View Résumé
- Download PDF
- Print-friendly view

Preserve a professional, ATS-friendly résumé PDF.

Do not apply decorative royal formatting to the downloadable professional résumé itself.

Use an actual supplied résumé file rather than fabricating one.

---

## 16. Navigation System

Avoid a conventional bulky navigation bar.

Create a sophisticated chapter navigation system containing:

I — The Royal Decree

II — Creations

III — Library

IV — Research

V — Honours

VI — Arena

VII — Beyond the Palace

VIII — Correspondence

The desktop navigation may appear as a slim architectural sidebar with Roman numerals and an antique gold progress indicator.

Include:

- Active chapter indication
- Smooth section navigation
- Keyboard navigation
- Mobile navigation
- Direct section links
- Back-to-top interaction
- Command palette using Cmd/Ctrl + K

Keep navigation visible and intuitive enough that a recruiter never becomes lost.

---

## 17. Two Experience Modes

### Immersive Experience

The full cinematic palace experience with:

- Royal doors
- Scroll unrolling
- Sculptures
- Animated gallery exhibits
- Environmental lighting
- Architectural transitions
- Interactive manuscripts

### Recruiter View

A streamlined professional experience containing:

- Introduction
- Résumé
- Featured projects
- Research
- Technical skills
- Achievements
- Contact information

Recruiter View must be accessible immediately from the entrance screen and throughout the website.

Use the same visual identity but remove lengthy animations and unnecessary environmental elements.

Allow switching between both modes without losing access to content.

---

## 18. Animation and Interaction Direction

The animations should feel slow, deliberate, luxurious and physically natural.

Implement selectively:

- Palace doors opening
- Parchment scroll unrolling
- Sculpture parallax
- Realistic depth effects
- Engraved text reveals
- Manuscript page turning
- Wax seal stamping
- Candle flame flickering
- Soft floating dust particles
- Subtle cloth movement
- Museum exhibit illumination
- Architectural scene transitions
- Smooth camera movements

Do not animate every element continuously.

Avoid:

- Excessive bouncing
- Neon glowing effects
- Random floating technology icons
- Generic fade-in cards
- Distracting particle systems
- Excessive cursor effects
- Scroll hijacking
- Unskippable animations

Respect the prefers-reduced-motion accessibility setting.

All content must remain available when animation is disabled.

---

## 19. 3D Models and Artistic Assets

Use high-quality realistic visual assets where possible.

Required asset categories:

- Classical marble busts
- Renaissance sculptures
- Corinthian pillars
- Ornamental palace doors
- Antique parchment scrolls
- Royal wax seals
- Baroque ornamental frames
- Marble pedestals
- Antique books
- Candles and chandeliers
- Historical scientific instruments
- Anatomical heart illustrations
- Palace interiors
- Marble and parchment textures

Potential sources:

- The Metropolitan Museum of Art Open Access collection
- Smithsonian Open Access
- Wikimedia Commons
- Poly Haven
- Sketchfab models with appropriate licenses

Verify asset-specific licensing and attribution requirements.

Create a local asset manifest documenting source, author and license.

Store production assets locally where licensing permits rather than hotlinking unreliable external URLs.

Use original custom SVG ornaments where appropriate.

Optimize 3D assets using GLB/glTF, mesh compression and texture compression.

Use realistic 3D only where it materially improves the experience. Prefer optimized layered images and CSS perspective for background environments when visually comparable.

If suitable artwork is unavailable, use clearly identified temporary assets and document what must be replaced.

Do not pretend placeholder artwork is a finished premium visual.

---

## 20. Optional Sound Design

Include an optional atmospheric sound experience.

Potential sound categories:

- Classical orchestral ambience
- Palace doors opening
- Parchment movement
- Wax seal stamping
- Candlelit room ambience

Sound must be disabled by default.

Provide an accessible sound toggle and volume control.

Use only appropriately licensed or original audio.

Never autoplay sound without visitor interaction.

---

## 21. Responsive Design

The website must work across:

- Desktop monitors
- MacBooks
- Tablets
- Mobile phones

Desktop should deliver the richest cinematic experience.

Mobile should deliver a carefully redesigned experience rather than a compressed desktop layout.

On mobile:

- Simplify complex 3D environments.
- Reduce particle effects.
- Preserve the parchment interaction.
- Use optimized artwork.
- Avoid excessive pinned scrolling.
- Maintain readable typography.
- Ensure touch-friendly interactions.

Every core feature should remain accessible on mobile.

---

## 22. Performance Requirements

Despite the visual ambition, the website must remain fast and usable.

Implement:

- Lazy-loaded 3D scenes
- Dynamic imports
- Optimized AVIF and WebP images
- Responsive image sizes
- Font optimization
- Asset preloading only when justified
- Compressed 3D models
- GPU-efficient animations
- Adaptive rendering quality
- Device pixel ratio limits
- Automatic suspension of off-screen animations
- Graceful WebGL fallback
- Server-side API caching

Aim for:

- Lighthouse Performance: 90+ where feasible
- Accessibility: 95+
- SEO: 95+
- Best Practices: 95+

Target good Core Web Vitals.

Measure actual results rather than reporting unverified scores.

Do not sacrifice usability for visual effects.

---

## 23. SEO and Professional Features

Implement:

- Semantic HTML
- Open Graph metadata
- Social sharing image
- Favicon
- XML sitemap
- Robots.txt
- Structured Person data
- Descriptive project metadata
- Search-friendly URLs
- Accessible image descriptions

Suggested title:

Sayan Basu — The House of Basu | Engineer, Researcher & Competitive Programmer

Suggested description:

Explore the projects, research, technical expertise and achievements of Sayan Basu through an immersive Renaissance-inspired personal portfolio.

Ensure the professional content is indexable without depending on WebGL, animation or opening interactions.

---

## 24. Code Architecture

Organize the application into maintainable modules.

Suggested structure:

```text
src/
  app/
    page.tsx
    layout.tsx
    globals.css
    recruiter/
    projects/
    research/
    api/

  components/
    palace/
      PalaceEntrance.tsx
      PalaceDoors.tsx
      PalaceLighting.tsx
      Sculpture.tsx

    parchment/
      RoyalScroll.tsx
      ScrollRoller.tsx
      WaxSeal.tsx
      Manuscript.tsx

    sections/
      RoyalDecree.tsx
      HallOfCreations.tsx
      RoyalLibrary.tsx
      ResearchChamber.tsx
      HallOfHonours.tsx
      ArenaOfIntellect.tsx
      BeyondThePalace.tsx
      RoyalCorrespondence.tsx

    navigation/
    animations/
    ui/
    three/

  data/
    projects.ts
    skills.ts
    research.ts
    achievements.ts
    socialLinks.ts

  hooks/
  lib/
  styles/
  types/

public/
  assets/
    sculptures/
    architecture/
    textures/
    ornaments/
    manuscripts/
    models/
    audio/
    certificates/
    documents/
```

Keep personal content in centralized data files so that projects, certificates, research and achievements can be updated easily.

Avoid monolithic components and duplicated styling.

---

## 25. Non-Negotiable Design Rules

DO NOT create:

- A generic developer portfolio with a royal wallpaper.
- A conventional hero section with a profile picture and gradient background.
- Generic shadcn cards with gold borders.
- A childish medieval game interface.
- A fantasy RPG dashboard.
- Excessive gold ornamentation.
- Fake live statistics.
- Fake certifications or research publications.
- AI-generated placeholder content presented as real achievements.
- Unnecessary loading screens.
- Broken or decorative-only interactions.
- An experience that requires a powerful computer to access basic information.

The aesthetic balance should be approximately:

- 40% Baroque royal architecture
- 25% Renaissance scientific artistry
- 20% Classical Roman sculpture
- 15% Medieval manuscript craftsmanship

Maintain approximately 70% visual restraint and 30% historical ornamentation.

Every detail should feel intentional.

---

## 26. Implementation Strategy

Begin by inspecting the existing repository, if one exists.

Then implement the project in the following order:

**Phase 1:** Establish project architecture, global design system, typography, colour palette, asset strategy and custom SB identity.

**Phase 2:** Build the cinematic palace entrance and realistic royal parchment unrolling interaction. Prioritize achieving exceptional visual quality in these two signature experiences.

**Phase 3:** Build the Hall of Creations, Royal Library, Research Chamber and other primary sections.

**Phase 4:** Implement project case studies, developer statistics, contact functionality and Recruiter View.

**Phase 5:** Add refined transitions, 3D assets, optional sound and environmental effects.

**Phase 6:** Optimize responsiveness, performance, accessibility and SEO.

**Phase 7:** Run the application, test interactions and inspect the rendered website at desktop and mobile viewport sizes.

Do not stop after generating a plan or creating a basic scaffold.

Implement the actual functioning website.

Make reasonable engineering decisions independently while preserving the creative direction.

---

## 27. Final Acceptance Criteria

The website is complete only when:

- The palace entrance works correctly.
- The royal doors open with convincing physical movement.
- The parchment scroll realistically unrolls using scroll progress.
- The SB emblem is implemented consistently.
- Every chapter is accessible.
- Featured project case studies work.
- Research and achievements are accurately represented.
- Recruiter View is functional.
- Mobile layouts are polished.
- Reduced-motion accessibility works.
- External links are correct.
- Contact functionality handles success and failure accurately.
- No console errors remain.
- Production build succeeds.
- TypeScript and lint checks pass.
- Core interactions have been tested.

Provide a README explaining local development, asset licensing, environment variables, content updates and deployment.

At completion, report:

1. What has been implemented.
2. Which files and components were created.
3. Actual build and test results.
4. Any unavailable assets or missing personal information.
5. Known limitations.
6. Instructions for running and deploying the website.

The final experience should make visitors feel that they have entered a meticulously crafted palace of knowledge, engineering, research and ambition.

Build THE HOUSE OF BASU as a distinctive personal digital identity, not merely a portfolio website.