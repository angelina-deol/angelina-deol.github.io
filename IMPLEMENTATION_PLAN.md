# Portfolio Implementation Plan

**Project:** Angelina Deol personal portfolio redesign\
**Primary tools:** Claude Code, React, TypeScript, Vite, React Three
Fiber\
**Companion document:** `DESIGN_SPEC.md`

This plan is intentionally phased to minimize unnecessary Claude Code
usage. Complete and verify each phase before moving to the next. Do not
build speculative features.

------------------------------------------------------------------------

## 0. Before coding: inspect and establish the project

### Tasks

1.  Inspect the existing repository, package manager, scripts,
    deployment setup and current portfolio.
2.  Identify reusable content, components, links and assets.
3.  Do not overwrite or remove existing work until its purpose is
    understood.
4.  Confirm whether the repository already uses React, TypeScript and
    Vite.
5.  Create a short implementation checklist based on `DESIGN_SPEC.md`.

### Deliverables

-   A brief summary of the current project structure.
-   A proposed minimal change plan.
-   A list of missing content/assets that require Angelina's input.

### Guardrails

-   Do not install dependencies before checking what is already present.
-   Do not migrate frameworks unless there is a concrete reason.
-   Do not start building the 3D scene yet.

------------------------------------------------------------------------

## 1. Build the conventional portfolio first

### Goal

Create a complete, responsive portfolio that works even with the 3D
scene completely disabled.

### Tasks

1.  Establish global styles, typography, colour tokens and spacing.
2.  Implement the header/navigation.
3.  Implement the hero section with concise software-engineering
    positioning.
4.  Implement selected project cards.
5.  Implement experience.
6.  Implement About, including the contact links.
7.  Add résumé, GitHub, LinkedIn and email links using verified URLs or
    clearly marked placeholders.
8.  Test desktop and mobile layouts.

### Suggested component structure

``` text
src/
  components/
    Header.tsx
    Hero.tsx
    ProjectCard.tsx
    Projects.tsx
    Experience.tsx
    About.tsx
    Footer.tsx
  data/
    projects.ts
    experience.ts
    site.ts
  styles/
    globals.css
  App.tsx
  main.tsx
```

Adjust this structure to fit the existing repository rather than forcing
a rewrite.

### Content requirements

-   Use the copy and content rules in `DESIGN_SPEC.md`.
-   Do not fabricate project metrics, dates or links.
-   Mark missing content with obvious placeholders and ask Angelina for
    it.
-   Keep project descriptions technically meaningful and concise.

### Acceptance criteria

-   All sections render and navigation anchors work.
-   All links are correct or clearly marked placeholders.
-   No 3D dependencies are required for the page to work.
-   Mobile layout is usable.
-   No major console errors.

**Checkpoint:** Commit this working conventional portfolio before
proceeding.

------------------------------------------------------------------------

## 1B. Project showcase

See "Hero scroll prompt and section tabs" and "Project showcase" in `DESIGN_SPEC.md`.
Normal page scroll only. Build with CSS, `IntersectionObserver` and
small React components; no animation library. Every demo must pause
off-screen, offer a pause control and respect `prefers-reduced-motion`.

------------------------------------------------------------------------

## 2. Prepare and validate 3D assets

### Goal

Assemble a cohesive workstation from lightweight GLB assets.

### Tasks

1.  Inventory all supplied models and images.
2.  Check each asset's license and attribution requirements.
3.  Confirm model orientation, scale, pivot and material quality.
4.  Inspect whether interactive parts are separate meshes:
    -   DJ jog wheels and any buttons/knobs needed for subtle animation.
    -   Lamp shade/bulb or light-emitting component, if included.
    -   Monitor screen.
    -   Coco's rig/animation parts, if the model is rigged.
5.  The scene has no piano or piano keyboard.
6.  If a model is missing, ask Angelina whether to source, substitute or
    omit it. Do not silently introduce unrelated props.
7.  Optimize assets and textures.
8.  Use Blender only where adjustments are necessary; do not spend time
    custom-modelling every object if an appropriate asset exists.

### Suggested asset folders

``` text
public/
  models/
  textures/
  audio/
  images/
```

### Asset validation checklist

-   [ ] GLB loads in a simple test scene.
-   [ ] Materials and textures render correctly.
-   [ ] Scale is consistent with other assets.
-   [ ] Interactive meshes can be selected independently where needed.
-   [ ] File sizes are reasonable.
-   [ ] License information is recorded.
-   [ ] Coco model has an appropriate sitting pose.
-   [ ] DJ controller jog wheels can rotate independently, or a simple
    visual substitute is possible.
-   [ ] Lamp can be represented as on/off through its mesh material
    and/or a scene light.

**Checkpoint:** Produce a static asset preview before implementing
interactions.

------------------------------------------------------------------------

## 3. Build the static 3D workstation

### Goal

Match the approved composition before adding any interactive behavior.

### Tasks

1.  Add React Three Fiber and Drei only if not already installed.
2.  Create a dedicated `WorkstationScene` component.
3.  Load the GLB models.
4.  Set up an orthographic or orthographic-like camera.
5.  Position the desk, chair, monitor, keyboard, mouse, DJ controller,
    lamp and Coco.
6.  Set the scene background, lighting, shadows and contact shadows.
7.  Tune scale, object spacing and camera framing.
8.  Ensure the scene looks good at the intended desktop hero size.
9.  Add a poster/fallback image while the scene loads.
10. Add a graceful fallback when WebGL is unavailable.

### Suggested structure

``` text
src/
  components/
    workstation/
      WorkstationScene.tsx
      WorkstationCanvas.tsx
      WorkstationFallback.tsx
      Desk.tsx
      Monitor.tsx
      DJController.tsx
      Coco.tsx
      Lamp.tsx
      sceneConfig.ts
```

This is a suggested structure; combine files when that is simpler.

### Acceptance criteria

-   Scene composition matches the design specification.
-   No microphone is visible.
-   DJ controller is present but does not dominate the scene.
-   Coco is clearly recognizable as a black pug, sitting on the rug
    beside the chair.
-   Lamp is visible and its illuminated state can be represented.
-   No unnecessary room environment or extra props.
-   Lighting, shadows and materials are cohesive.
-   Scene does not block the rest of the page while loading.

**Checkpoint:** Commit the static scene before implementing
interactions.

------------------------------------------------------------------------

## 4. Implement the three core interactions

Implement each interaction independently and test it before starting the
next.

### 4A. Pet Coco

**Behavior** 1. Coco sits beside the chair. 2. Clicking/tapping
him zooms in, then triggers a small bounce and head tilt. 3. A heart
appears briefly and the pug sound plays. 4. The camera zooms back out.

**Implementation notes** - Prefer existing model animations if
available. - If the model has no rig, use a small transform animation
only if it looks natural. - Avoid building a custom character rig unless
absolutely necessary. - Add a normal HTML button/control for keyboard
and touch access. - If a natural animation is not feasible with the
supplied asset, keep Coco visible and use a simple tasteful response
rather than spending excessive time on rigging.

**Acceptance criteria** - Interaction works on desktop and touch. -
Animation is short and does not loop indefinitely. - No major
performance drop. - Static Coco remains visible if animation is
unavailable.

Suggested accessible label: `Pet Coco`.

### 4B. Listen to the latest DJ mix

**Behavior** 1. Clicking/tapping the DJ controller starts the track and
zooms in, with a floating audio player; "Stand up" zooms out and docks
it bottom right. 2. The player uses `/audio/dj-andie-mix.mp3` once Angelina
supplies the file. 3. Include play/pause, progress, elapsed/total time
and volume. 4. DJ jog wheels rotate while audio is playing. 5. Optional
LEDs or visualizer may respond to audio, but this is lower priority. 6.
Player can be closed without losing the rest of the page.

**Implementation notes** - Use the native HTML Audio API unless a
stronger requirement emerges. - Keep the mix file separate from the 3D
model. - Never play before that click. - If the audio file is absent, show a clear
placeholder and do not produce a broken player. - Do not implement DJ
mixing, cueing or track manipulation.

**Acceptance criteria** - Play/pause works. - Progress is accurate and
seekable. - Jog wheels stop when audio pauses or ends. - Audio can be
stopped and the player dismissed. - No autoplay.

Suggested accessible label: `Listen to my latest mix`.

### 4C. Toggle the floor lamp / lighting mode

**Behavior** 1. Clicking/tapping the floor lamp toggles between Light
Mode and Night Mode. 2. The initial mode matches the visitor's
local time (light 7am to 7pm). Light Mode: - Bright scene background. - Normal ambient/environment
lighting. - Floor lamp is visibly off. 3. Night Mode: - Switch
the whole website to its dark theme. - Swap in the lit lamp model. - Turn on the floor lamp. - Create a
warm, localized pool of light around the desk and Coco. - Preserve
enough visibility and contrast to recognize and interact with the scene.
4. Transition smoothly between modes. 5. The lamp shade/bulb should
visibly change to its illuminated state.

**Implementation notes** - Keep this a simple two-state toggle; do not
add scheduling, multiple lighting presets or complex controls. - Use a
single shared lighting-mode state so the lamp appearance, scene lighting
and any related UI update together. - If practical, persist the
visitor's selected mode for the current session only; do not add backend
storage. - Provide a normal HTML button/control with an accessible label
and clear state. - Respect `prefers-reduced-motion` by making the
transition immediate or substantially shorter.

**Acceptance criteria** - The initial mode matches the visitor's local time. - Clicking/tapping
the lamp reliably switches between Light Mode and Night Mode. - Lamp
appearance and overall scene lighting remain synchronized. - Both modes
preserve legibility and usability. - Transition is smooth and does not
cause noticeable frame drops. - The toggle works on touch and keyboard.

Suggested accessible label: `Toggle light and night mode`.

**Checkpoint:** Commit after all three interactions pass.

------------------------------------------------------------------------

## 5. Add small polish interactions

Only after the three core interactions work:

-   Add subtle hover/focus highlighting to Coco, DJ controller and lamp.
-   Add a gentle camera move when opening the DJ player, if it improves
    usability.
-   Add subtle idle movement only where it makes the scene feel alive.
-   Keep animations short and restrained.
-   Make the lamp's Light Mode/Night Mode transition feel polished
    without adding extra controls.

Do not add piano playback, collectibles, achievements, hidden quests, a
full navigation game, physics or unnecessary controls.

------------------------------------------------------------------------

## 6. Responsive behavior and accessibility

### Desktop

-   Full workstation scene.
-   Balanced hero copy and scene.
-   Three interaction controls remain easy to discover.

### Tablet

-   Reduce scene scale and adjust camera framing.
-   Maintain readable hero text.
-   Keep project cards and navigation intact.

### Mobile

-   Stack hero copy and scene.
-   Use simplified camera framing or a static fallback if necessary.
-   Provide large tap targets for Coco, DJ mix and lamp.
-   Do not require drag-to-rotate.
-   Ensure the DJ audio player fits the viewport.
-   Ensure the lighting toggle remains discoverable and usable.

### Accessibility

-   Use semantic buttons for all 3D interactions.
-   Add accessible labels and expose the lamp's current state (for
    example, `aria-pressed`).
-   Support keyboard focus and activation.
-   Respect `prefers-reduced-motion`.
-   Ensure sufficient text contrast in both Light Mode and Night Mode.
-   Do not communicate state through colour alone.
-   Audio must be user-initiated and controllable.
-   The website must remain navigable without WebGL.

------------------------------------------------------------------------

## 7. Performance and final QA

### Performance tasks

-   Lazy-load the 3D scene.
-   Compress GLB assets and textures.
-   Avoid high-resolution textures unless needed.
-   Avoid expensive post-processing.
-   Reduce or pause rendering when off-screen or when the tab is hidden,
    where practical.
-   Use a lightweight fallback image.
-   Test on a mid-range laptop and mobile device.

### QA checklist

-   [ ] Website loads without waiting for the 3D scene.
-   [ ] All navigation links work.
-   [ ] All project links are accurate.
-   [ ] Résumé link works.
-   [ ] Desktop layout is polished.
-   [ ] Mobile layout is usable.
-   [ ] Coco interaction works or falls back gracefully.
-   [ ] DJ mix plays, pauses, seeks and stops correctly.
-   [ ] DJ jog wheels animate only while audio is playing.
-   [ ] The initial mode matches the visitor's local time.
-   [ ] Lamp toggle switches correctly between Light Mode and Night
    Mode.
-   [ ] Lamp appearance and scene lighting stay synchronized.
-   [ ] Both lighting modes preserve readability and usability.
-   [ ] No audio autoplays.
-   [ ] No microphone is present in the scene.
-   [ ] No piano or piano keyboard is present in the scene.
-   [ ] No major console errors.
-   [ ] No missing GLB files or textures.
-   [ ] WebGL fallback works.
-   [ ] Reduced-motion preference is respected.
-   [ ] Asset attribution is included where required.
-   [ ] Site is deployable using the existing deployment setup.

------------------------------------------------------------------------

## 8. Recommended build order and time budget

These are planning estimates, not guarantees.

  Phase                                Estimated focused time
  ---------------------------------- ------------------------
  Repository inspection and setup                  20--40 min
  Conventional portfolio                           2--3 hours
  Asset preparation and validation                 1--3 hours
  Static 3D workstation                            1--3 hours
  Coco interaction                                 30--90 min
  DJ mix player                                    30--60 min
  Lamp and lighting-mode toggle                    30--60 min
  Responsive polish and QA                         1--2 hours

The biggest variable is asset quality and whether the GLB models expose
separate meshes and usable animations.

### Time-saving priorities

1.  Finish the conventional site before 3D.
2.  Use existing assets wherever possible.
3.  Do not custom-model every object.
4.  Implement one interaction at a time.
5.  Do not add features outside the approved scope.
6.  Ask Angelina for missing content or assets rather than inventing
    them.
7.  Keep the first deployable version small; visual polish can continue
    after deployment.

------------------------------------------------------------------------

## 9. Instructions for Claude Code

Follow these rules throughout implementation:

1.  Read `DESIGN_SPEC.md` before coding.
2.  Read this plan and execute phases in order.
3.  Inspect the repository before changing it.
4.  Do not rewrite working code unnecessarily.
5.  Do not install dependencies without checking whether an equivalent
    is already present.
6.  Do not invent portfolio content, URLs, metrics or experience
    details.
7.  Do not introduce additional visual concepts or features without
    asking.
8.  Do not replace the approved workstation concept with a room, island,
    record store or unrelated scene.
9.  Keep the 3D scene secondary to the conventional portfolio content.
10. The only interactive scene features are: pet Coco, play the DJ mix,
    and toggle Light Mode/Night Mode using the lamp. Do not implement an
    interactive piano.
11. After each phase, report:
    -   What changed.
    -   Files added or modified.
    -   What was tested.
    -   What remains blocked or needs Angelina's input.
12. Run the project's existing lint, typecheck and build scripts where
    available.
13. Fix errors caused by your changes before moving to the next phase.
14. Commit-ready checkpoints should be maintained between phases.

**First action:** Inspect the repository and report the current
structure, existing stack, reusable components and missing assets. Do
not begin implementation until that inspection is complete.
