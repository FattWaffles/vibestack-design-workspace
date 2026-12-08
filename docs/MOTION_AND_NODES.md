# Motion and nodes

Supporting architecture for motion design, the node editor, expressions, effects and compositing, media, tracking and 3D. It details what `ARCHITECTURE.md` summarises and serves the requirements in `PRODUCT_SPEC.md` and the capabilities in `FEATURE_REGISTRY.md`. Where this file and `PRODUCT_SPEC.md` disagree, `PRODUCT_SPEC.md` wins.

Written 2026-12-07 after the Phase 0 experiments. Each part says what the probe **demonstrated** and what is **designed but untested**. The probe is throwaway code in `experiments/phase0/`; it is experimental infrastructure, not product code, and nothing here is a verified implementation.

Phases: the schema for channels, compositions and node graphs is in the document from Phase 1, as data. Editors arrive later: compositions, timeline, keyframes and graph editor in Phase 13; node editor, expressions and synchronized editing in Phase 14; motion effects, compositing, shape and type animation in Phase 15; media and the render queue in Phase 16; tracking, 2.5D and 3D in Phase 17.

## 1. Principles

1. **Animation is data in the document.** No editor owns it. The timeline, the graph editor, the node editor and the inspector are four views of the same records.
2. **Nothing is silently overwritten.** Adding an expression does not delete keyframes. Adding a node driver does not delete an expression. Switching editors changes what is shown, never what is stored.
3. **One fixed order decides the value.** Anyone can read, for any property at any time, which source produced the value on screen.
4. **Every change is a command.** Keyframes, easing, drivers, expressions, graph nodes and connections are edited through the shared command registry, by people and by agents alike, and are undoable.
5. **Evaluation is pure and repeatable.** The same document, time and seed give the same value on every machine. Randomness is always seeded.
6. **Engines are separate.** Motion evaluation, node evaluation, compositing, media decoding, tracking and 3D are different modules. The 2D renderer draws; it does not evaluate animation.

## 2. Animation data model (decision 27)

One **channel** per animated property of one node.

```ts
type Channel = {
  id: Id
  target: Id                 // the node
  property: string           // a path into the node, for example "opacity" or "transform.4"
  timeline: Id | null        // the composition whose clock this channel uses; null is the page clock
  keyframes?:  { enabled: boolean; keys: Keyframe[] }
  driver?:     { enabled: boolean; graph: Id; output: string }   // a node graph and its output node
  expression?: { enabled: boolean; source: string; seed: number }
}
type Keyframe = { t: number; v: number | number[]; interp: "linear" | "bezier" | "hold"; ease?: [x1, y1, x2, y2] }
```

The static value stays on the node itself. Playing an animation never rewrites it.

In the product, keyframes are records keyed by their own identifier, not array positions, so that two edits to different keyframes merge (rule 3 in `ARCHITECTURE.md`, "Keeping the document ready for collaboration"). The probe stores them as a sorted array, which is enough to test evaluation.

### Resolution order

```
base value on the node  ->  keyframes  ->  node graph driver  ->  expression  ->  interactive state
```

Each stage receives the value the earlier stages produced and may modify or replace it. A stage that is absent or switched off is skipped. This is the convention motion designers know: an expression sees the keyframed value as `value`.

- **Keyframes** replace the base value with the sampled value at the time asked.
- **Driver.** The graph is evaluated with the value so far on its "value in" node and the time on its "time" node. What reaches the output node becomes the value. A graph that ignores "value in" replaces the value; one that uses it modifies the value.
- **Expression.** Evaluated last of the stored sources, with `value` bound to the result so far.
- **Interactive state** (hover, pressed, a component state, a prototype interaction) applies only in a preview that is running interactively, on top of the animated value, and is never stored in the channel.

### Conflict rules

| Situation | Rule |
|---|---|
| A keyframe is added to a property that has an expression or a driver | The keyframe is stored. The later stage still decides what is shown. Nothing is removed |
| A value is typed in the inspector while a later stage decides the result | The base value is stored, and the command result carries a warning that names the deciding stage. The inspector shows the warning beside the field |
| An expression is applied to a property that has keyframes or a driver | It is added as the last stage. The earlier sources remain and feed it |
| A driver is attached to a property that has keyframes | It is added after the keyframes and receives their value on "value in" |
| The user wants one source only | Each stage has its own on and off switch, which is a command and undoes. Off is not deleted |
| Node or expression output must become editable keyframes | An explicit convert-to-keyframes command samples the resolved value over a range at a frame rate, writes keyframes, and switches the driver and expression off while keeping them. One undo brings the live sources back. Keyframes already on the channel are replaced by the sampled ones, so the result of the command must carry a warning that gives the number of keyframes replaced. In the probe they are replaced with no warning and only undo restores them; switching the driver back on without undo runs it on top of the converted values. The warning is designed, not in the probe |
| An expression reads a property that reads it back | Evaluation stops with an error that names the cycle. It never hangs |
| A graph drives the property it reads | Allowed only through "value in", which is the value before the driver. Reading the final value of the driven property is a cycle and is refused |
| Two channels for the same node, property and timeline | Not allowed. The commands find the existing channel and extend it |
| A syntax error in an expression, or an invalid graph | The command fails and the document is unchanged |

### What the inspector shows

For a selected property: the final value at the current time; the stage that produced it; the value at every stage; a marker for each stage present (keyframes, driver, expression) with its switch; and the warning when the field being typed in is shadowed. The data for all of this is returned by one evaluation call.

**Demonstrated.** `experiments/phase0/src/motion.ts` implements the order for base, keyframes, driver and expression and returns `{ value, resolvedBy, stages }`. The test "14. keyframes, a node graph and an expression drive one property without overwriting each other" adds all three sources to one channel, checks the value and the deciding stage after each, checks the shadow warning from `node.setProperty` ("shadowed: the base value was stored, but expression decides what is shown"), switches stages off and on, converts to 61 keyframes with `animation.bake`, and restores the live driver with one undo. "14. a property link cycle is an error, not a hang" covers the cycle rule. "11. animation data exists and evaluates with no editor attached, and survives a save" covers linear, Bezier and hold keyframes, a save and reload, and that the base value is untouched.

**Designed but untested.** The interactive state stage. Keyframes as records keyed by identifier. Spring curves from the graph editor, stored as a further interpolation kind on the keyframe with its own parameters (suspected shape, not in the probe's keyframe type). Spatial interpolation and motion paths (a position channel whose path through space is itself a Bezier path), roving keyframes, automatic Bezier handles, keyframe sequencing, staggering and looping as commands. Value types beyond numbers and number lists: colors with a color space, paths for morphing, text ranges.

## 3. Compositions and nested timelines

A **composition** is an ordinary node. It can sit on any page, be copied between pages, be linked to research or stories, and be used as a layer in another composition.

```ts
type Composition = Node & { kind: "composition"; size: [w, h]; frameRate: number; duration: number; layers: Layer[] }
type Layer = { id: Id; source: Id; start: number; inPoint: number; outPoint: number; stretch: number; parentLayer?: Id }
```

- **What a layer may reference.** Any node: a path, a group, a frame, text, an image, a video or audio asset, a component instance, or another composition. Solids, nulls, adjustment layers, cameras and lights are node kinds added in Phases 13 to 17.
- **Whose clock.** A channel names its timeline. Channels of a composition are evaluated at that composition's time. The page clock (`timeline: null`) serves interface animation outside any composition.
- **Time mapping.** A layer whose source is another composition is sampled at `local = (t - start) / stretch`. A layer is active while `inPoint <= t < outPoint`.
- **Time remapping** is a channel on the layer whose value is the local time, which replaces the formula above when present. Time stretch is the `stretch` field.
- **Reuse.** The same composition can be a layer many times, at different starts and speeds.
- **Safety.** A composition cannot contain itself, directly or through another. The command refuses, and the sampler also stops at a nesting depth limit.
- **Precompose** is a command that moves selected layers into a new composition and leaves one layer in their place. Identifiers of the moved objects do not change.
- **Parenting** (`parentLayer`) composes transforms at evaluation time and is stored as a link, not baked into values.
- Work areas, markers, proxies, preview quality and viewer resolution are view and render settings stored beside the composition, not in channels.

**Demonstrated.** "12. compositions are reusable objects, and nested timelines map time": an inner composition placed at 1 s and half speed gives the inner value for 0.5 s at outer time 2 s; the inner composition contributes nothing before its layer starts; the same composition reused as a second layer gives the right value there; a composition placed inside itself is refused; the document with both compositions saves and restores equal.

**Designed but untested.** Time remap channels, parenting, null, adjustment, camera and light layers, track mattes, trimming and splitting commands, precompose, markers, proxies, more than two levels of nesting under load.

## 4. Four views of the same data

| View | Reads | Writes through commands |
|---|---|---|
| Timeline | Compositions, layers, in and out points, keyframe times, markers | Layer order, trim, split, start, stretch, keyframe time and copy, parenting |
| Graph editor | The keys of selected channels as value curves and speed curves | Key values, interpolation, easing handles, influence |
| Node editor | Node graphs, which are nodes in the document, and the channels they drive | Nodes, parameters, connections, groups, the driver stage of a channel |
| Inspector | The resolved value and every stage | Base values, single keys, expressions, stage switches |

Selection, playhead position, zoom of each view and panel arrangement are interface state. They are not in the document.

Because all four call the same commands, an agent assigned to improve an animation uses the same operations, on a branch of the document, and its alternative versions can be compared and accepted like any other proposal (`AGENT_PROTOCOL.md`).

**Demonstrated.** The probe has no interface at all, and every operation above that exists in it is a command in `experiments/phase0/src/commands.ts` (`animation.addKeyframe`, `animation.setInterpolation`, `animation.applyExpression`, `animation.setDriver`, `animation.setStageEnabled`, `animation.bake`, `composition.create`, `layer.add`, `graph.createNode`, `graph.connectSockets`, `graph.evaluate`). The registry in `FEATURE_REGISTRY.md` gives the final identifiers for seven of these. It has no command row yet for `animation.setDriver`, `animation.setStageEnabled`, `animation.bake` and `layer.add`; their behaviour is carried by the rows of registry sections 41 and 33, and their command rows are still to be added in Phases 13 and 14.

**Designed but untested.** The four views themselves, speed graphs, comparison of several properties, and editing at interactive rates.

## 5. Node engine (decision 28)

The node editor has a real evaluation engine, the product's own. A library draws the editor (xyflow is the candidate); it holds no graph logic.

### Typed data flow

- A node type declares its input sockets, each with a type and a default, its output sockets, and what it reads from the evaluation context (time, the incoming value, the seed).
- Socket types in the probe: number, two-component vector, color, boolean. Planned: three-component vector, geometry (paths), image, material, field, text, event.
- **Conversion rule.** No implicit conversion. A connection is valid only between equal types; the error tells the user to add a conversion node. Conversion nodes are ordinary nodes, so every conversion is visible in the graph.
- One connection per input. An unconnected input uses its inline parameter, then its default.

### Validation

A graph is checked on every edit and before every evaluation: unknown node types, missing sockets, type mismatches, a second connection to one input, and cycles. An edit that would make the graph invalid fails as a command and leaves the graph as it was. Errors name the node or connection, so the editor can mark it.

### Evaluation order, dependency tracking and cache

- Order is topological, and stable for the same graph.
- Only the nodes the requested output depends on are evaluated.
- Each node's result is cached under a key made of its type, its parameters, its resolved input values and the context values it declared it reads. Asking the same question again evaluates nothing. Changing one input re-evaluates only what is downstream of it.
- A muted node passes nothing on; its consumers fall back to their defaults. Bypass, which passes the first matching input through, is planned as a separate switch.

### Feedback loops

A cycle is rejected. A loop is allowed only through an explicit **previous frame** node, which outputs the value its input had at the previous evaluated time step and so breaks the cycle in time. A graph that contains one is evaluated in time order from the start of its work area, and its results are cached per frame. This node is designed, not built.

### Groups, subgraphs and libraries

A group is a graph with its own declared input and output sockets, stored as a node graph in the document and referenced by identifier. Using it in another graph creates an instance, like a component. Groups nest, cannot contain themselves, and are validated against their declared interface. Node libraries and presets are documents of groups. Frames, comments and reroutes are editor objects stored with the graph and ignored by evaluation.

### Node categories and what each needs from the engine

| Category | Examples from the specification | Needs |
|---|---|---|
| Events | Click, hover, scroll, drag, keyboard, pointer movement, page load, state changes, timeline events, data changes | Event sockets and an interactive runtime; only in previews that run interactively |
| Transform | Position, rotation, scale, skew, perspective | Number, vector and matrix sockets |
| Geometry | Shape generation, path manipulation, booleans, extrusion, morphing, repetition, deformation | A geometry socket and the geometry kernel; morph, trim and dash are available from the renderer's path functions |
| Appearance | Color, opacity, fill, stroke, gradients, patterns, blur, dither, noise, blending | Color and image sockets; effects as nodes (section 7) |
| Timing | Time, delay, duration, loops, sequences, stagger, time remapping, frame sampling | The time context; evaluation of an upstream node at another time |
| Physics | Springs, bounce, elasticity, inertia, gravity, friction, damping | Closed forms where they exist; the previous frame node for simulation |
| Mathematics | Arithmetic, trigonometry, noise, random, interpolation, range mapping, vectors | Number and vector sockets; seeded noise |
| Logic | Conditions, comparisons, switches, state machines, event routing | Boolean sockets; state held through the previous frame node |
| Data | Variables, design tokens, component properties, application state, authorised external data | Read access to the document through declared inputs; external data only through a permission |
| Compositing | Image inputs, masks, alpha, blend operations, color correction, channels, render passes | Image sockets backed by GPU textures |
| Outputs | Object properties, geometry, materials, animation channels, component states, rendered frames, application behaviours | Output nodes bound to a channel (the driver stage), to a node's geometry, or to a render target |

**Demonstrated.** `experiments/phase0/src/graph.ts`, about 130 lines. "13. a typed node graph evaluates a simple animation, in order, with a cache": a seven-node graph computes `value in + 10 * sin(time * 2)`; a repeat evaluation runs 0 nodes with 7 cache hits; changing only the incoming value runs 3 nodes and reuses 4; the command an agent or menu would call returns the same number. "13. the graph refuses wrong types, double connections, unknown nodes and cycles": each bad edit fails and the graph stays valid. The probe's node types are time, value in, constant, math, map range, seeded noise, a closed-form spring, greater than, switch, combine, mix color, color constant and three outputs: 15 in all. The tests create only time, math, value in, the number output and combine; the other types are defined and not run.

**Designed but untested.** The previous frame node and any simulation. Geometry, image, material and event sockets. Groups and subgraphs. Bypass. Evaluation on the GPU. Performance of large graphs: the probe finds a node's connections by scanning the list, which is fine for a sketch and too slow for thousands of nodes. Evaluating an upstream node at another time. The editor interface.

## 6. Expressions (decision 29)

A constrained language of the product's own. There is no JavaScript evaluation, no `eval`, no function constructor.

- **Grammar.** Numbers; lists of numbers; the names `time`, `value` and `PI`; unary minus and not; arithmetic, power and remainder; comparisons; and, or; the conditional `a ? b : c`; function calls. No assignment, no loops, no member access, no strings except as the two quoted arguments of `prop`.
- **Functions.** `sin`, `cos`, `abs`, `floor`, `round`, `sqrt`, `min`, `max`, `clamp`, `linear`, `ease`, `random`, `noise`, `wiggle`, `valueAtTime`, `loopOut`, `prop`. These are the probe's set; the product adds more by registering them, each with a declared signature.
- **Equivalents asked for.** Wiggle: `wiggle(frequency, amplitude)`. Loop: `loopOut(period)`. Value at time: `valueAtTime(t)`. Linear interpolation: `linear(t, tMin, tMax, a, b)`. Easing: `ease(...)`. Property linking: `prop("node id", "property")`. Conditional behaviour: the conditional operator. Seeded randomness: `random` and `noise` take the channel's seed.
- **Budgets.** Source length is capped. Evaluation counts steps and stops past a limit. With no loops and no recursion, every expression ends.
- **No way out.** The evaluator walks a syntax tree and can reach only the names and functions in its own tables. It has no access to the file system, the network, the process, the host page or the document beyond `prop` and `valueAtTime`. `prop` must accept only the identifier of a node that exists in the document (its own key, never an inherited name) and only a property the schema marks as animatable.
- **Inputs planned.** Variables and tokens, component states, audio amplitude and data inputs arrive as further read-only names, each granted through the same permission model as commands.
- **Node equivalents.** Every expression function has a node of the same meaning where that is feasible, and "convert expression to nodes" is a planned command for the subset that maps one to one.

**Demonstrated.** `experiments/phase0/src/expr.ts`, about 140 lines. "expressions: the sandbox has no way out": arithmetic, conditional, `loopOut`, list arithmetic and seeded `wiggle` give the expected values; sixteen hostile inputs (process access, `require`, `import`, `fetch`, `globalThis`, `constructor`, `__proto__`, function expressions, assignment, statement sequences, `eval`, the function constructor, inherited method names) are all refused; an over-long expression is refused. The suite ran with a stand-in for the property link (`prop` always returned 0), so the real link is not covered. The probe's resolver (`readProperty` in `experiments/phase0/src/motion.ts`) follows any dotted path on a plain object, so `prop("constructor", "length")` is suspected to return a value from a host object; hostile `prop` inputs against the real resolver are not tested yet. A deliberate code break that let unknown names fall through to the host's globals was caught by this test; the break and the failing output were not recorded.

**Designed but untested.** Audio and data inputs. Expression-driven text selectors. Conversion between expressions and nodes. A formal argument that the language cannot be made to consume unbounded memory through large lists.

## 7. Effects and compositing

An effect is one registered definition with a parameter schema, used in three places:

1. As an item in an appearance stack, on an object, group, fill or stroke (`ARCHITECTURE.md`, section 4).
2. As a layer effect or an adjustment layer in a composition.
3. As a node in a compositing graph, with image sockets.

Every parameter of an effect is a property like any other, so it can be keyframed, driven by nodes and expressions, saved as a preset and changed by an agent through commands. Stacks are non-destructive; Expand Appearance and render are the only operations that bake them.

- **Per-pixel effects** (color correction, channel operations, ordered and blue-noise dithering, keying, most stylisation) are shader programs on the GPU with a CPU reference.
- **Neighbourhood effects** (blurs, sharpening, glow, displacement, distortion) are image filters or multi-pass shaders.
- **Sequential effects** (error-diffusion dithering) run on the CPU in a worker and are cached.
- **Temporal effects** (echo, frame blending, posterize time, time displacement, motion trails) need frames at other times, so they depend on the frame cache in section 9. Its part for rendered composition frames is built in Phase 15 with these effects; decoded media frames join it in Phase 16. Optical flow is a separate engine (section 10).
- **Mattes and masks.** Track mattes, alpha and luma mattes and animated masks are compositing operations on offscreen layers.

**Demonstrated** in `experiments/phase0/results/render-probe.json`: blur as an image filter; an opacity mask built with an offscreen layer; multiply blending inside an appearance stack; ordered, Floyd-Steinberg, Atkinson and seeded random dithering that leave the source untouched and repeat exactly; and a runtime shader for ordered dithering whose output equals the CPU reference on every pixel of the test image.

**Designed but untested.** Every other effect family in the specification; effects as graph nodes; animated effect parameters; temporal effects; keying; motion blur; lookup tables.

## 8. Shape animation and type animation

- **Shape animation** is built on the geometry kernel: trim paths, repeaters, merge paths, offset, round corners, pucker and bloat, twist, wiggle paths, wiggle transforms, zigzag, and path morphing are path operators whose parameters are animatable properties, kept live until expanded. Animated stroke widths, dash patterns and gradients are ordinary channels on appearance items.
- **Type animation** is built on the text engine. Text stays editable. A selector (range, random, or driven by an expression) gives each character, word or line a weight, and animators apply position, rotation, scale, opacity, tracking and baseline changes by that weight at draw time. Variable font axes are properties and animate like any other. Text on a path, glyph manipulation and text reveals are built the same way: the path, the glyph outlines and the reveal amount are animatable properties, and the text stays text. All three are designed, not tested.

**Demonstrated** in the render probe: the renderer interpolates between two paths of the same structure, trims a path to a fraction of its length and dashes a path, each returning a path; paragraph layout returns glyph runs with positions, including for Arabic.

**Designed but untested.** Everything else here, including per-character animation, selectors, morphing between paths of different structure, and all path operators except trim, dash and offset.

## 9. Media pipeline (decision 33)

Media processing is its own module. The renderer does not decode or encode.

| Stage | Design | Status |
|---|---|---|
| Import | Video, audio and image sequences are assets stored by content hash outside the document, with relinking by hash and by path | Designed |
| Decode | The platform's decoders through WebCodecs, read from containers by a muxing library (Mediabunny is the candidate, MPL-2.0, used unmodified) | Candidate; not run |
| Frames to the renderer | A decoded video frame becomes a texture for the 2D renderer | The renderer's interface for this exists in the full build (demonstrated present, not exercised) |
| Frame cache | Decoded and rendered frames cached by composition, time and a hash of everything they depend on, with a memory budget and disk spill | Designed |
| Proxies | Lower-resolution copies made in the background and used when preview quality is reduced | Designed |
| Audio | Decode to samples; waveforms; scrubbing; volume and fade channels; an analysis pass that writes amplitude, frequency bands and beats as read-only channels that expressions and nodes can use | Designed |
| Render queue | Jobs of composition, range, resolution, frame rate, quality and format, run in the background in the host process, with progress, cancel, logs and cache management. The CPU reference path renders, so output is the same on every machine | Designed |
| Still and sequence export | PNG, JPEG and WebP from the renderer's encoders | Demonstrated |
| Video export | MP4, MOV and WebM through platform encoders; GIF and APNG through small writers | Candidate; not run |
| Animation exchange | Lottie as import and export target, checked with the renderer's Lottie player; CSS, SVG and JavaScript animation as exports of the subset each can express | Designed; the player is present in the full build |

Codec licensing, from `REPOSITORY_AUDIT.md`:

- Using the platform's encoders means the product ships none. Which codecs a device offers must be asked at run time, with WebM or a PNG sequence as the fallback. demonstrated in documentation for the interfaces (read, nothing run), suspected for device coverage.
- FFmpeg, if ever needed, runs as a separate program in an LGPL build, without the GPL or nonfree switches. `ffmpeg.wasm` is not used: its core is GPL. demonstrated by reading the licence texts, nothing run.
- ProRes and transparent video have no dependable browser route and need native work in the desktop shell. suspected.
- Whether any patent fee can reach the product for H.264, H.265 or AAC output made by a platform encoder was not settled. unverified.

Exports are labelled as one of three kinds: an editable export (a file another tool can keep editing), a rendered output (pixels or frames), or an executable application (what a build run produces). An export never drops an unsupported effect silently: the export report lists each object that was rasterised, approximated or left out.

## 10. Tracking, 2.5D and 3D (decision 34)

- **Tracking and video analysis** are a separate engine that reads frames and writes results into the document through commands: tracks become keyframe channels, masks become mask nodes, and tracked data can be linked to any property. Candidates are OpenCV for point and planar tracking and stabilisation, and MediaPipe for segmentation and landmarks, both Apache-2.0; model files have their own terms, which are unread. Models stay on the machine. The 2D renderer provides none of this (demonstrated by its type definitions).
- **2.5D** (flat layers in space with a camera) stays in the 2D renderer, with depth sorting, while layers do not intersect.
- **3D** (extrusion with lighting, materials, imported assets, particles, render passes) uses a separate engine whose output is composited as a layer. three.js and Babylon.js are the candidates. A spike must show that a frame can be shared with the 2D renderer without a slow copy.
- Material graphs are node graphs with material sockets, evaluated by the 3D engine's own material system through an adapter.

All of this is designed, not tested. Full parity with a 3D modelling and simulation program is not a goal of the first product.

## 11. What the renderer gives and does not give

| Gives (seen in the Phase 0 probe) | Does not give |
|---|---|
| Path interpolation between paths of the same structure | Animation evaluation of any kind |
| Trim and dash as path results | Video decode or encode, audio |
| Runtime shaders for per-pixel effects | Tracking, optical flow, segmentation |
| Image filters, blend modes, offscreen layers for masks and mattes | A 3D scene, lights or a depth buffer |
| Video frames as textures (interface present) | A particle system (absent in the 0.42 full build) |
| Lottie playback (interface present) | Glyph outlines, which Create Outlines and some type animation need |
| PNG, JPEG and WebP encoding | GIF, APNG and video containers |

## 12. Open points for review

1. The resolution order in section 2 is a proposal. It matches the convention of motion tools, and it is now tested, but it is Josie's to confirm.
2. Whether "value in" is the only allowed way for a graph to read the property it drives.
3. The first set of socket types, and whether geometry and image sockets come in Phase 14 or with compositing in Phase 15.
4. Which effects must run live on the GPU and which may be cached CPU results.
5. Whether the node editor may use a React, Svelte or Vue library, or must be drawn by the product's own renderer.
