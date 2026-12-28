# CLAUDE.md

## Project Overview

This repository contains the personal portfolio website of Angelina
Deol, a Computer Science student at UIUC positioning herself as a
Software Engineer and Creative Developer.

The goal is to build a clean, polished, recruiter-friendly portfolio
with a distinctive, interactive 3D workstation.

Before making changes, read: - `DESIGN_SPEC.md` --- visual direction,
design requirements and interaction specifications. -
`IMPLEMENTATION_PLAN.md` --- phased implementation roadmap and
acceptance criteria.

These documents are the source of truth for the project.

------------------------------------------------------------------------

## 1. Core Development Principles

-   Prioritize functionality, visual quality and maintainability.
-   Keep the website professional, minimal and recruiter-friendly.
-   The conventional portfolio must remain usable without the 3D scene.
-   Avoid unnecessary complexity, dependencies and abstractions.
-   Do not over-engineer simple interactions.
-   Do not introduce features or redesign decisions that are not in the
    approved specifications.
-   Prefer modifying existing components over rewriting working code.
-   Make reasonable implementation decisions independently when they do
    not change the approved design or scope.

------------------------------------------------------------------------

## 2. Design References and Visual Direction

### Primary Website Reference

**Sierra McRay --- https://www.sierramcray.site/**

Use it as the reference for scrolling feel, large self-playing project
previews, and depth without clutter. The page scrolls
normally: no pinned sections, scroll hijacking or camera transitions.

**Important:** Do not reproduce her composition, illustrations, widget
designs, animation sequences or code. The result should feel
unmistakably like Angelina's portfolio.

### Our Original Concept

Angelina's portfolio will feature a stylized 3D workstation inspired by
polished isometric game environments.

The workstation should represent Angelina's combination of software
engineering, music, DJing and personal interests.

Its interactive elements are limited to: 1. Pet Coco (a black pug
sitting on the rug beside the chair). 2. Listen to DJ Andie's latest
mix. 3. Toggle the floor lamp, which switches the whole website between
Light Mode and Night Mode.

The monitor should display a VS Code-inspired coding environment.

There is no piano or piano keyboard in the scene.

### Visual Design Rules

-   Follow `DESIGN_SPEC.md` for all visual decisions.
-   Maintain a clean, sophisticated and recruiter-friendly website.
-   Keep the 3D workstation as the primary visual differentiator.
-   Use a stylized, polished 3D aesthetic with consistent geometry and
    materials.
-   Prefer generous whitespace and restrained typography.
-   Keep the website professional, with playful details introduced
    through the 3D scene.
-   Avoid excessive animations, gamification and unnecessary
    interactions.
-   Do not make the website feel like a game that recruiters need to
    navigate.
-   Avoid generic AI-generated portfolio aesthetics.
-   Do not introduce a new visual concept without asking Angelina.

------------------------------------------------------------------------

## 3. 3D Workstation Requirements

The workstation has exactly three interactive features:

### A. Pet Coco

-   Coco is a black pug sitting beside the chair on the rug. His model
    has no rig, so he has no sleeping or waking animation.
-   On click/tap the camera moves in close, then he does a small bounce
    and head tilt, a heart appears and the pug sound plays. The camera
    then zooms back out by itself; there are no extra controls.
-   Keep the interaction short and charming, not a complex pet
    simulation.

### B. Listen to DJ Andie's Latest Mix

-   Clicking/tapping the DJ controller starts the track, moves the
    camera in to the decks and floats a compact audio player above them.
-   "Stand up" zooms back out and docks the player to the bottom right,
    where it keeps playing. It also docks if the visitor scrolls away.
-   Audio file path: `/audio/dj-andie-mix.mp3`.
-   Include play/pause, progress, elapsed/total time and volume.
-   DJ jog wheels rotate while audio is playing.
-   Optional LEDs or a visualizer may respond to audio, but this is
    lower priority.
-   Audio starts only from that click, never on page load.
-   Every link, button and 3D object plays
    `/audio/clicksoundeffect.mp3` when clicked (`src/sounds.ts`).
-   If the audio file is missing, show a clear placeholder rather than a
    broken player.

### C. Toggle Light Mode / Night Mode

-   Clicking/tapping the floor lamp toggles between Light Mode and Night
    Mode.
-   The site and lamp start from the visitor's local time (Light Mode
    7am to 7pm, Night Mode otherwise) and follow it
    until they use the lamp.
-   Light Mode: bright scene background, normal ambient lighting and
    visibly unlit floor lamp.
-   Night Mode: the whole website switches to its dark theme, the lit
    lamp model replaces the unlit one, and warm light falls around the
    desk and Coco.
-   Use a smooth, brief transition.
-   Preserve enough visibility and contrast to recognize and interact
    with the scene.
-   Keep this a simple two-state toggle; no other schedules or
    lighting presets.

### Explicit restrictions

-   No microphone.
-   No piano or piano keyboard, decorative or interactive.
-   No oversized DJ equipment.
-   No floating island, full navigable room or elaborate game world.
-   No character avatar.
-   No mandatory WASD controls or game-like navigation.
-   No autoplay audio.
-   No extra interactions unless Angelina approves them.

------------------------------------------------------------------------

## 4. Technical Guidelines

### Preferred stack

-   React
-   TypeScript
-   Vite
-   React Three Fiber
-   Drei
-   Three.js

Additional libraries should only be introduced when they provide clear
value. Inspect the existing project before adding dependencies.

### 3D assets

-   Prefer `.glb` models for runtime assets.
-   Keep `.blend` files as editable source files, not runtime assets.
-   Keep models and textures optimized.
-   Preserve separate meshes for interactive components such as DJ jog
    wheels, lamp parts and Coco's rigged parts where applicable.
-   Avoid unnecessarily complex geometry.
-   Check asset licenses and attribution requirements.
-   Do not replace supplied assets or reference images without a clear
    reason.

### Audio

-   Use the native HTML Audio API for DJ mix playback unless another
    library is genuinely necessary.
-   Keep the audio file separate from the 3D model.
-   Audio must always be user-initiated and controllable.
-   Handle a missing audio file gracefully.

### Code structure

-   Keep components modular and readable.
-   Separate 3D scene logic from conventional page content where
    practical.
-   Use shared state when multiple scene elements depend on the same
    state, especially for Light Mode/Night Mode.
-   Avoid unnecessary prop drilling and duplicated logic.
-   Handle missing assets and failed loading gracefully.

------------------------------------------------------------------------

## 5. Responsive Design and Accessibility

-   Support desktop, tablet and mobile.
-   Provide accessible HTML controls for all 3D interactions.
-   Support keyboard navigation and touch input.
-   Use meaningful accessible labels and expose toggle state (for
    example, `aria-pressed`).
-   Respect `prefers-reduced-motion`.
-   Ensure sufficient text contrast in both Light Mode and Night Mode.
-   Do not communicate state through colour alone.
-   Audio must never autoplay.
-   Provide a static or simplified fallback if WebGL is unavailable or
    performance is poor.
-   The website must remain navigable and useful without the 3D scene.

------------------------------------------------------------------------

## 6. Content Accuracy

-   Use the latest résumé and project information supplied by Angelina
    as the source of truth.
-   Never invent experience, achievements, project metrics, dates,
    employers or links.
-   Do not mention BioID or Boston Bioprocess.
-   Distinguish implemented features from planned features.
-   Keep copy natural, concise and technically meaningful.
-   Do not use exaggerated claims such as "expert", "industry-leading"
    or "revolutionary".
-   If information is missing, use a clearly marked placeholder or ask
    Angelina.

------------------------------------------------------------------------

## 7. Token and Workflow Efficiency

-   Inspect the existing repository before coding.
-   Check existing dependencies before installing new ones.
-   Follow `IMPLEMENTATION_PLAN.md` in order.
-   Work in small, independently verifiable phases.
-   Avoid unnecessary parallel agents and repeated exploration.
-   Do not regenerate assets or rewrite components without a clear
    reason.
-   Batch related visual corrections together.
-   Do not proceed to the next phase until the current phase builds
    successfully.
-   Maintain Git checkpoints between major phases.
-   Avoid repeatedly rereading large files when the relevant
    instructions are already available in the current context.
-   Do not spend time implementing out-of-scope features.

------------------------------------------------------------------------

## 8. Reporting Requirements

After completing each phase, briefly report: - What was implemented. -
Files created or modified. - Tests performed and their results. -
Remaining issues or missing inputs.

Do not claim something works unless it has been tested. Clearly
distinguish completed work from assumptions or placeholders.

------------------------------------------------------------------------

## 9. Starting Instructions

Your first task is to inspect the repository and read `DESIGN_SPEC.md`
and `IMPLEMENTATION_PLAN.md`.

Do not immediately start implementing.

First report: 1. Existing project architecture. 2. Current dependencies
and framework. 3. Existing reusable components. 4. Available 3D assets
and their formats. 5. Missing assets or information. 6. Recommended
implementation sequence based on the current repository.

Do not modify files or install dependencies during this initial
inspection.

After presenting the assessment, wait for Angelina's approval before
beginning implementation.
