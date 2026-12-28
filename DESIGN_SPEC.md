# Portfolio Design Specification

**Owner:** Angelina Deol\
**Purpose:** Personal portfolio for full-time software engineering
opportunities and creative-developer positioning.\
**Primary implementation target:** React + TypeScript + Vite + React
Three Fiber.\
**Status:** Design direction approved; content and final assets can be
refined during implementation.

------------------------------------------------------------------------

## 1. Product vision

Create a clean, recruiter-friendly software engineering portfolio with
one memorable, playful 3D centerpiece: Angelina's personal workstation.

The portfolio should communicate:

-   **First:** Software engineer who builds useful, technically
    thoughtful products.
-   **Second:** Creative developer with interests in music, DJing, game design and visual aesthetics.
-   **Third:** A personable individual, represented by small details
    such as Coco, her black pug.

The 3D scene should add personality without making the website difficult
to navigate or turning the portfolio into a game.

### Core design principle

**Professional portfolio first; playful interactive detail second.**

A recruiter should be able to understand Angelina's role, scan selected
projects, review experience and find her résumé/contact details within
approximately 30 seconds, without interacting with the 3D scene.

------------------------------------------------------------------------

## 2. Audience and goals

### Primary audience

-   Software engineering recruiters and hiring managers.
-   Early-career engineering teams hiring new-grad candidates.
-   Technical founders and product-focused engineering teams.

### Primary user goals

1.  Understand who Angelina is and what kind of engineering she does.
2.  Quickly inspect her strongest projects and technical contributions.
3.  Review relevant work experience.
4.  Access résumé, GitHub, LinkedIn and email.
5.  Optionally explore the 3D workstation and its small interactions.

### Success criteria

-   Main navigation and project links work without 3D.
-   The website is readable and usable on mobile.
-   The 3D scene loads progressively and never blocks the page.
-   The 3D scene has a consistent, polished art direction.
-   Interactions are discoverable but optional.
-   No autoplay audio.

------------------------------------------------------------------------

## 3. Brand and visual direction

### Positioning

Use a natural, confident description such as:

> I'm a software engineer and creative developer who enjoys building
> useful things and exploring what's possible with technology.

Avoid positioning Angelina primarily as a DJ, musician, game developer
or designer. Those interests should add personality, while the projects
and experience establish engineering credibility.

### Primary Website Reference

**Sierra McRay --- https://www.sierramcray.site/**

Use it as the reference for scrolling feel, large self-playing project
previews, and depth without clutter. The page scrolls
normally: no pinned sections, scroll hijacking or camera transitions.

**Important:** Do not reproduce her composition, illustrations, widget
designs, animation sequences or code. The result should feel
unmistakably like Angelina's portfolio.

### Overall aesthetic

-   Clean, minimal, editorial website layout.
-   Stylized isometric 3D illustration inspired by polished indie-game
    environments and product dioramas.
-   Warm, curated materials rather than a generic programmer aesthetic.
-   Slightly playful, but not childish or overly gamified.
-   Generous whitespace and clear typography.
-   Restrained use of colour; let the 3D scene provide visual interest.

### Suggested palette

Use these as starting tokens and adjust only if needed for visual
consistency:

  Token            Suggested colour   Use
  ---------------- ------------------ -------------------------------
  Background       `#F4F2ED`          Main page background
  Surface          `#FBFAF7`          Cards and panels
  Primary text     `#282827`          Headlines and body text
  Secondary text   `#77736D`          Supporting copy
  Wood             `#9A6B4D`          Desk and wood details
  Warm accent      `#B96D54`          Small highlights
  Soft blue        `#C9DDE0`          3D scene backdrop
  Dark object      `#242426`          Chair, controller and details
  Tomato red       `#DC4438`          Rug, the workstation's signature accent
  Dark charcoal    `#353535`          Monitor frame and stand
  Earthy terracotta `#B77D53`         Incense props, matte ceramic
  Antique ochre    `#B69A68`          Tiny hardware accents on the DJ controller

The last four are applied as material overrides on the original models
(`palette` in `sceneConfig.ts`), as seen on screen in Light Mode.

Do not force all colours into every section. Keep the website mostly
neutral.

### Typography

Use a refined, readable sans-serif as the main typeface. A restrained
editorial serif may be used for one accent only if it improves the
design. Avoid decorative fonts, excessive font pairings and oversized
text that pushes important content below the fold.

------------------------------------------------------------------------

## 4. Hero section and 3D workstation

### Concept

A compact isometric workstation that feels like a carefully art-directed
scene from a cozy indie game.

It is **not** a full room, island, floating platform, record store or
elaborate game world. Keep the scene focused on one desk and a few
meaningful objects.

### Composition

The scene should include:

1.  **Wooden desk** --- central anchor of the composition.
2.  **Black ergonomic chair** --- positioned naturally in front of the
    desk.
3.  **Monitor** --- displays a convincing VS Code-inspired editor screen
    with a small code snippet. Do not use tiny unreadable fake UI; keep
    it simple and recognizable.
4.  **Keyboard and mouse** --- understated supporting objects.
5.  **DJ controller** --- on the desk to the left of the monitor, with two jog wheels and a
    few controls.
6.  **Floor lamp** --- to the right of the desk. Toggles the website
    between light and night modes.
7.  **Coco** --- a black pug sitting on the rug beside the chair.
8.  **Small personal details** --- optional and limited. Avoid clutter.

### Explicit exclusions

-   No microphone or microphone boom arm.
-   No separate large DJ deck that overwhelms the workstation; use a
    compact DJ controller.
-   No piano or piano keyboard in the workstation scene.
-   No excessive shelves, posters, plants, room walls or unrelated
    props.
-   No character avatar.
-   No floating island or platform.
-   No mandatory WASD controls or game-like navigation.
-   No elaborate loading screen.

### Camera and rendering

-   Isometric / three-quarter orthographic-style view.
-   Fixed initial camera angle, with only subtle optional drag/rotation
    if it does not interfere with usability.
-   Soft ambient shadows and restrained studio lighting.
-   Matte or lightly textured materials.
-   Consistent scale and stylized geometry across all assets.
-   The scene should be framed to leave enough whitespace around it.
-   Avoid photorealism; aim for polished, stylized 3D.

### Scene interaction principles

Only three interactions are required for the initial release:

#### A. Pet Coco

-   Coco sits beside the chair. His model has no rig, so there is no
    sleeping or waking animation.
-   On click/tap the camera moves in close, then he does a small bounce
    and head tilt, a heart appears and the pug sound plays. The camera
    then zooms back out by itself; there are no extra controls.
-   Keep the interaction short and charming, not a complex pet
    simulation.

Suggested accessible label: `Pet Coco`.

#### B. Listen to the latest DJ mix

-   Clicking/tapping the DJ controller starts the track, moves the
    camera in to the decks and floats a compact audio player above them.
-   "Stand up" zooms back out and docks the player to the bottom right,
    where it keeps playing. It also docks if the visitor scrolls away.
-   The player uses an audio file supplied by Angelina (placeholder
    path: `/audio/dj-andie-mix.mp3`).
-   Include play/pause, progress, elapsed/total time if available, and
    volume.
-   DJ jog wheels may rotate while audio is playing.
-   LEDs or a small visualizer may respond to the audio, but this is
    optional.
-   Audio starts only from that click, never on page load.
-   If the final mix file is not yet supplied, show a clear placeholder
    state and keep the interaction ready for the file.

Suggested accessible label: `Listen to my latest mix`.

#### C. Toggle the floor lamp / scene lighting mode

-   Clicking/tapping the floor lamp toggles between **Light Mode** and
    **Night Mode**.
-   In Light Mode, use the normal bright scene background and ambient
    lighting; the lamp is off.
-   In Night Mode, switch the whole website to its dark theme, swap in
    the lit lamp model, and create a warm pool of light around the desk
    and Coco.
-   The transition should be smooth and visually clear, but brief.
-   The lamp should visibly change state (emissive shade or bulb, plus
    appropriate scene lighting).
-   Keep this as a simple two-state toggle; apart from the starting
    mode below, no time-of-day system or complex lighting controls.
-   Start from the visitor's local time (Light Mode 7am to 7pm, Night
    Mode with the lamp on otherwise) and follow it
    until they use the lamp.

Suggested accessible label: `Toggle light and night mode`.

### Interaction and accessibility rules

-   Interactions must be optional.
-   Provide visible hover/focus affordances.
-   Use accessible HTML buttons as the actual controls; do not rely
    solely on clicking a 3D mesh.
-   Add keyboard support and meaningful accessible labels.
-   On touch devices, use tap interactions and avoid hover-only
    information.
-   Respect `prefers-reduced-motion`.
-   Provide a static image or simplified scene fallback if WebGL is
    unavailable or performance is poor.

------------------------------------------------------------------------

## 5. Website information architecture

Page order: hero with workstation, selected work, experience, about.
The page scrolls normally throughout. Projects, experience and
about share one tabbed area. Keep it easy to scan.

### Navigation

-   Angelina Deol wordmark/name.
-   My Work (opens Projects; Experience is a tab beside it)
-   About Me
-   Résumé (opens/downloads PDF)
-   LinkedIn (opens the profile in a new tab)

Keep navigation simple and consistent.

### Hero

-   Short greeting: `Hey, I'm Angelina!`
-   One-line lead: `I build AI you can trust, and have fun using.`
-   Under the lead, a quiet status line after a short accent rule:
    `Looking for new-grad roles`. No other supporting text or links.
-   Desktop: the large heading runs from the left to the centre with the
    lead left-aligned below it. The 3D workstation sits under the
    heading, from the centre to the right.
-   Phones: heading, lead, then the workstation across the full width.

### Hero scroll prompt and section tabs

A quiet "scroll for all my work" prompt closes the hero. The work opens
with one centred pill of three tabs: Projects, Experience, About Me.
Choosing one pushes that part of the page sideways to the new section;
the rest of the page stays put.
There is no "Selected work" heading and no skill filter.

### Project showcase

-   Each featured project has one large stage with its own animated,
    interactive demo of how it works, plus a view of the real app.
-   Cards stay still, with no entrance or floating movement. Demos play
    only while on screen, can be paused, and stop when the visitor takes
    over.
-   Demos are labelled as illustrations and never imply real results.
    Beyond the Audiogram is the exception: it shows the study's real
    results, taken from its `outputs/results.json`.
-   ClearAid: a short session records as a waveform, becomes the app's
    layered frequency graph, then a synopsis of what was measured.
-   Beyond the Audiogram: a data study with no app, so its stage has a
    single "Findings" view stepping through three conclusions.
-   Aurivo: a waveform sweeps into a spectrogram with model attention.
-   InterviewOS: a line of the candidate's own material becomes an
    interview question, across its three modes.
-   SoundCheck: compact placeholder until its details are supplied.
-   Reduced motion: no autoplay or entrance movement, same content.

### Selected work

Order: ClearAid, Beyond the Audiogram, InterviewOS, Aurivo, SoundCheck. Each card shows only the demo
stage, the project name with its major technologies as translucent
tags, a one-line tagline, and the live demo and GitHub links where available. A whole card fits on one screen.

Prioritize projects with meaningful engineering substance. Do not imply
that every project is production-ready or deployed if it is not.

Potential projects to consider: - **SoundCheck** --- hearing-aid
diagnostics / accessibility-focused project. Use only claims and
features that are actually implemented; clearly distinguish planned
features from working functionality. - **Aurivo** --- voice deepfake
detection. - **InterviewOS** --- personalized interview simulator. -
**Distributed Systems Learning Game / Cat Café** --- game-based
explanation of distributed systems. - Other projects can be added or
removed based on quality and current readiness.

Do not invent links, metrics, users, performance improvements or project
status. Use placeholders where information is missing.

### Experience

Each role is a floating card: dates on the left, then company, title and
short bullet points. The cards pop up one after another when the section
opens, float slightly and settle.

Keep this section concise and reverse chronological. Use the latest
résumé as the source of truth. Do not invent employer details, dates or
titles.

Known experience that may be included if confirmed against the current
résumé: - Mamsys --- AI Engineer Intern, 2026. - Mamsys --- R&D Software
Engineering Intern, 2025. - Techjockey --- Software Engineering Intern,
2024. - Cyran AI --- AI Research Intern, 2026, if relevant and included
in the latest résumé.

### About

Layout follows the structure of Sierra McRay's about section: name,
text, aspiration, self-scrolling tech stack (with arrows and a pause
button), résumé and contact cards, and a photo on the right. It uses
Angelina's own content and styling. The section is
sized so that all of it, links included, fits one screen; opening it
brings it fully into view. On phones the photo sits full width between
the name and the text, so the section scrolls.

Keep the text short and human. Mention interests such as music, DJing,
dance, game design and visual creativity without turning the section
into a long biography.

### Contact

No separate section. The cards in About Me link to: - Email - LinkedIn - GitHub - Résumé

------------------------------------------------------------------------

## 6. Technical direction

### Preferred stack

-   React
-   TypeScript
-   Vite
-   React Three Fiber
-   Drei
-   Three.js
-   Motion or Framer Motion for simple UI transitions
-   GSAP only if a specific camera transition genuinely needs it

Avoid adding libraries without a clear requirement.

### 3D asset handling

-   Prefer `.glb` for web-ready assets.
-   Use Blender `.blend` files only as editable source assets, not as
    runtime assets.
-   Keep assets in `public/models/`.
-   Optimize meshes and textures before shipping.
-   Use separate meshes for DJ jog wheels, controller buttons and lamp
    components so their interactions can be implemented independently.
-   Keep Coco's model and animations lightweight.
-   Check model licenses and attribution requirements before use.

Suggested asset structure:

``` text
public/
  models/
    desk.glb
    chair.glb
    monitor.glb
    keyboard.glb
    mouse.glb
    dj-controller.glb
    coco.glb
    lamp.glb
  audio/
    dj-andie-mix.mp3
  images/
    projects/
```

Names are illustrative. Reuse combined models where sensible; do not
split every object into a separate file unnecessarily.

### Performance

-   The conventional website must render before the 3D scene finishes
    loading.
-   Lazy-load the 3D scene.
-   Use a lightweight poster/fallback image while loading.
-   Compress GLB files and textures.
-   Avoid large, unnecessary textures.
-   Pause or reduce rendering when the scene is off-screen or the tab is
    hidden where practical.
-   Avoid expensive post-processing.
-   Test on mobile and a mid-range laptop.
-   Ensure the site remains useful if WebGL fails.

------------------------------------------------------------------------

## 7. Responsive behavior

### Desktop

-   Show the full workstation composition.
-   Keep hero copy and scene balanced.
-   Allow the 3D scene to be explored without taking over the page.

### Tablet

-   Reduce scene scale and simplify camera framing.
-   Keep hero copy readable.
-   Preserve project cards and navigation.

### Mobile

-   Stack hero copy and 3D scene.
-   Use a simplified camera framing or static fallback.
-   Provide large, accessible tap targets for the three interactions.
-   Do not require drag gestures.
-   Audio player must remain usable without the 3D scene.

------------------------------------------------------------------------

## 8. Content and accuracy constraints

-   Use Angelina's latest résumé and supplied project information as the
    source of truth.
-   Do not invent project links, employers, dates, achievements or
    metrics.
-   Do not mention BioID.
-   Do not mention Boston Bioprocess.
-   Avoid exaggerated claims such as "expert", "industry-leading" or
    "revolutionary".
-   Do not describe planned SoundCheck features as already implemented.
-   Use concise, natural copy rather than generic AI-generated portfolio
    language.
-   Make the engineering work easy to evaluate: explain the problem,
    Angelina's contribution, technical decisions and outcomes.

------------------------------------------------------------------------

## 9. Out of scope for the first release

-   Full 3D room or navigable environment.
-   Avatar or character customization.
-   Achievements, collectibles or hidden quests.
-   Complex physics.
-   Multiplayer or backend accounts.
-   Music library/catalog functionality.
-   Full DJ mixing software.
-   Piano interaction or MIDI recording.
-   Elaborate day/night world states.
-   Complex scroll-driven 3D transitions.
-   Any interaction that delays access to projects or résumé.

------------------------------------------------------------------------

## 10. Definition of done

The portfolio is ready for initial deployment when:

-   [ ] Hero clearly identifies Angelina as a software engineer /
    creative developer.
-   [ ] Main navigation works.
-   [ ] Selected projects are readable and links are accurate.
-   [ ] Experience and résumé are accessible.
-   [ ] The workstation scene loads without blocking the page.
-   [ ] No microphone is present.
-   [ ] DJ controller is compact and does not dominate the workstation.
-   [ ] No piano or piano keyboard is present in the workstation scene.
-   [ ] Coco is clearly recognizable as a black pug.
-   [ ] Coco interaction works or has a graceful static fallback.
-   [ ] Floor lamp toggles cleanly between Light Mode and Night Mode.
-   [ ] Night Mode darkens the whole website and creates a warm pool of lamp light.
-   [ ] DJ mix player works with the supplied mix or displays a clear
    placeholder.
-   [ ] No audio autoplays.
-   [ ] Mobile layout is usable.
-   [ ] Keyboard navigation and reduced-motion preferences are
    respected.
-   [ ] No major console errors or broken assets.
-   [ ] The site remains usable when WebGL is unavailable.
-   [ ] The overall visual result is cohesive, minimal and
    recruiter-friendly.
