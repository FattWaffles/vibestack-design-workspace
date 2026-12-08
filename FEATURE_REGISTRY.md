# Feature registry

Every capability asked for in the briefs, with one explicit status each. Nothing in the briefs is left out, and nothing here is a visual placeholder for a function.
The requirement text is `PRODUCT_SPEC.md`; if the two disagree, that file wins and this one is corrected in the same change.

## Status

| Status | Meaning | Evidence needed |
|---|---|---|
| Planned | Listed, no code | none |
| In development | Work has started | a branch |
| Implemented | The command exists, validates its input, can be undone, runs headless | passing tests, in the same commit |
| Verified | Its acceptance criteria in `ROADMAP.md` were run and passed | date and commit recorded in the Note column |
| Blocked | Cannot proceed | the blocker named in the Note column |

A menu item is enabled only when its capability is Implemented or Verified (`DECISIONS.md`, decision 7).

## Count on 2026-12-07

412 capabilities. Planned: 412. In development: 0. Implemented: 0. Verified: 0. Blocked: 0.
5 further rows marked "(menu)" are Object menu entries for a command already counted in section 6.

| Phase | Name | Capabilities first delivered |
|---:|---|---:|
| 0 | Verification spikes | 0 |
| 1 | Document, commands, minimal canvas | 69 |
| 2 | End-to-end proof of concept | 46 |
| 3 | Geometry engine | 60 |
| 4 | Appearance engine | 48 |
| 5 | Interface design | 22 |
| 6 | Agents and visual version control | 18 |
| 7 | Effects engine and dithering | 63 |
| 8 | Typography | 13 |
| 9 | Research, Prototype, Motion and Test modes | 16 |
| 10 | Color management, import and export | 24 |
| 11 | Advanced creative tools, charts and 3D | 29 |
| 12 | Desktop shell, deployment, shared libraries | 4 |

The Phase column is the phase in which a capability is first delivered. A note says where it is completed later.

## 1. Workspace shell

Brief: workspace list, and section A.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `shell.menu.file` | File menu | 1 | Planned |  |
| `shell.menu.edit` | Edit menu | 1 | Planned |  |
| `shell.menu.object` | Object menu | 1 | Planned | Fills as object commands land in Phases 1, 3, 4, 7 |
| `shell.menu.type` | Type menu | 1 | Planned | Fills in Phase 8 |
| `shell.menu.select` | Select menu | 1 | Planned |  |
| `shell.menu.effect` | Effect menu | 7 | Planned |  |
| `shell.menu.view` | View menu | 1 | Planned |  |
| `shell.menu.window` | Window menu | 1 | Planned |  |
| `shell.menu.agents` | Agents menu | 2 | Planned |  |
| `shell.menu.help` | Help menu | 1 | Planned |  |
| `shell.controlBar` | Context-sensitive horizontal control toolbar | 1 | Planned |  |
| `shell.toolRail` | Far-left vertical creative toolbar | 1 | Planned |  |
| `shell.toolFlyouts` | Nested tool flyouts | 1 | Planned |  |
| `shell.panel.layers` | Layers panel | 1 | Planned |  |
| `shell.panel.pages` | Pages panel | 1 | Planned |  |
| `shell.panel.components` | Components panel | 2 | Planned | Coded components listed in Phase 2, design components in Phase 5 |
| `shell.panel.assets` | Assets panel | 5 | Planned |  |
| `shell.panel.research` | Research panel | 9 | Planned |  |
| `shell.canvas` | Infinite, zoomable central canvas | 1 | Planned |  |
| `shell.inspector.geometry` | Inspector: geometry | 1 | Planned |  |
| `shell.inspector.typography` | Inspector: typography | 1 | Planned | Basic in Phase 1, full in Phase 8 |
| `shell.inspector.grids` | Inspector: grids | 5 | Planned |  |
| `shell.inspector.autoLayout` | Inspector: auto layout | 5 | Planned |  |
| `shell.inspector.constraints` | Inspector: constraints | 5 | Planned |  |
| `shell.inspector.appearance` | Inspector: appearance | 1 | Planned | Single fill and stroke in Phase 1, stacks in Phase 4 |
| `shell.inspector.behaviors` | Inspector: behaviors | 9 | Planned |  |
| `shell.inspector.specifications` | Inspector: specifications | 2 | Planned |  |
| `shell.drawer.agents` | Bottom drawer: agents | 2 | Planned |  |
| `shell.drawer.branches` | Bottom drawer: Git branches | 2 | Planned | Run branches in Phase 2, full branch tools in Phase 6 |
| `shell.drawer.history` | Bottom drawer: version history | 6 | Planned |  |
| `shell.drawer.terminal` | Bottom drawer: terminal output | 2 | Planned |  |
| `shell.drawer.testing` | Bottom drawer: testing | 2 | Planned |  |
| `shell.drawer.collapse` | Bottom drawer collapses | 2 | Planned |  |
| `shell.panels.resize` | Resizable panels | 1 | Planned |  |
| `shell.panels.dock` | Dockable panels | 1 | Planned |  |
| `shell.panels.collapse` | Collapsible panels | 1 | Planned |  |
| `shell.workspaces` | Customizable workspaces | 5 | Planned |  |
| `shell.shortcuts` | Customizable keyboard shortcuts | 5 | Planned |  |
| `shell.palette` | Command palette exposing all registered operations | 1 | Planned |  |
| `shell.contextMenus` | Context-sensitive right-click menus | 1 | Planned |  |
| `shell.plannedView` | Planned features shown only on request, greyed, with their status | 1 | Planned | Decision 7 |

## 2. Workspace modes

Brief: workspace modes. One data model under all six.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `mode.research` | Research mode | 9 | Planned | Scope to confirm, open question 10 |
| `mode.design` | Design mode | 1 | Planned |  |
| `mode.prototype` | Prototype mode | 9 | Planned |  |
| `mode.motion` | Motion mode | 9 | Planned | Scope to confirm, open question 9 |
| `mode.build` | Build mode | 2 | Planned |  |
| `mode.test` | Test mode | 2 | Planned | Check results in Phase 2, full in Phase 9 |
| `mode.sharedModel` | All modes read and write one canonical project data model | 1 | Planned |  |

## 3. Creative tools: selection

Brief: section B, Selection.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `tool.select` | Selection | 1 | Planned |  |
| `tool.directSelect` | Direct selection | 1 | Planned |  |
| `tool.groupSelect` | Group selection | 3 | Planned |  |
| `tool.magicWand` | Magic wand | 3 | Planned |  |
| `tool.lasso` | Lasso | 3 | Planned |  |
| `tool.artboardSelect` | Artboard selection | 3 | Planned |  |
| `tool.multiSelect` | Multi-selection | 1 | Planned |  |
| `select.sameAttributes` | Selection by shared attributes | 3 | Planned |  |
| `select.saved` | Saved selections | 3 | Planned |  |

## 4. Creative tools: drawing

Brief: section B, Drawing.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `tool.pen` | Pen | 1 | Planned |  |
| `tool.curvature` | Curvature | 3 | Planned |  |
| `tool.pencil` | Pencil | 3 | Planned |  |
| `tool.brush` | Brush | 4 | Planned |  |
| `tool.blobBrush` | Blob brush | 4 | Planned |  |
| `tool.anchorEdit` | Anchor-point editing | 3 | Planned |  |
| `tool.smooth` | Smooth | 3 | Planned |  |
| `tool.join` | Join | 3 | Planned |  |
| `tool.pathEraser` | Path eraser | 3 | Planned |  |
| `tool.shaper` | Shaper | 11 | Planned |  |
| `tool.line` | Line | 1 | Planned |  |
| `tool.arc` | Arc | 3 | Planned |  |
| `tool.spiral` | Spiral | 3 | Planned |  |
| `tool.rectangle` | Rectangle | 1 | Planned |  |
| `tool.roundedRectangle` | Rounded rectangle | 1 | Planned |  |
| `tool.ellipse` | Ellipse | 1 | Planned |  |
| `tool.polygon` | Polygon | 3 | Planned |  |
| `tool.star` | Star | 3 | Planned |  |
| `tool.flare` | Flare | 11 | Planned |  |
| `tool.rectGrid` | Rectangular grid | 3 | Planned |  |
| `tool.polarGrid` | Polar grid | 3 | Planned |  |

## 5. Creative tools: transformation

Brief: section B, Transformation.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `tool.move` | Move | 1 | Planned |  |
| `tool.rotate` | Rotate | 1 | Planned |  |
| `tool.reflect` | Reflect | 3 | Planned |  |
| `tool.scale` | Scale | 1 | Planned |  |
| `tool.shear` | Shear | 3 | Planned |  |
| `tool.freeTransform` | Free transform | 3 | Planned |  |
| `tool.perspectiveTransform` | Perspective transform | 3 | Planned |  |
| `tool.reshape` | Reshape | 3 | Planned |  |
| `tool.width` | Variable-width stroke | 4 | Planned |  |
| `tool.warp` | Warp | 11 | Planned |  |
| `tool.twirl` | Twirl | 11 | Planned |  |
| `tool.pucker` | Pucker | 11 | Planned |  |
| `tool.bloat` | Bloat | 11 | Planned |  |
| `tool.scallop` | Scallop | 11 | Planned |  |
| `tool.crystallize` | Crystallize | 11 | Planned |  |
| `tool.wrinkle` | Wrinkle | 11 | Planned |  |
| `tool.puppetWarp` | Puppet warp | 11 | Planned |  |

## 6. Creative tools: cutting and geometry

Brief: section B, Cutting and geometry. Commands of the same name are in section 11.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `tool.eraser` | Eraser | 3 | Planned |  |
| `tool.scissors` | Scissors | 3 | Planned |  |
| `tool.knife` | Knife | 3 | Planned |  |
| `tool.shapeBuilder` | Shape builder | 3 | Planned |  |
| `path.join` | Path joining | 3 | Planned |  |
| `path.split` | Path splitting | 3 | Planned |  |
| `path.compound` | Compound paths | 3 | Planned |  |
| `shape.boolean` | Boolean operations | 3 | Planned | The four commands are in section 11 |
| `path.simplify` | Path simplification | 3 | Planned | Example command in the brief |
| `path.offset` | Offset paths | 3 | Planned | Example command in the brief |
| `path.outlineStroke` | Stroke outlining, as editable vector geometry | 3 | Planned | Example command in the brief. Hard requirement |

## 7. Creative tools: painting and appearance

Brief: section B, Painting and appearance.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `tool.eyedropper` | Eyedropper | 4 | Planned |  |
| `paint.fill` | Fill | 1 | Planned |  |
| `paint.stroke` | Stroke | 1 | Planned |  |
| `tool.gradient` | Gradient | 4 | Planned |  |
| `tool.gradientMesh` | Gradient mesh | 4 | Planned |  |
| `tool.livePaint` | Live paint | 11 | Planned |  |
| `tool.blend` | Blend | 4 | Planned |  |
| `brush.custom` | Custom brushes | 4 | Planned |  |
| `pattern.use` | Patterns | 4 | Planned |  |
| `symbol.use` | Symbols | 5 | Planned | Same model as components |
| `style.graphic` | Graphic styles | 4 | Planned |  |

## 8. Creative tools: typography

Brief: section B, Typography.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `type.point` | Point text | 1 | Planned | With family, size, weight and alignment |
| `type.area` | Area text | 8 | Planned |  |
| `type.vertical` | Vertical text | 8 | Planned |  |
| `type.onPath` | Text on a path | 8 | Planned |  |
| `type.glyphs` | Individual glyph manipulation | 8 | Planned |  |
| `type.variableFonts` | Variable fonts | 8 | Planned |  |
| `type.openType` | OpenType features | 8 | Planned |  |
| `type.kerning` | Kerning | 8 | Planned |  |
| `type.tracking` | Tracking | 8 | Planned |  |
| `type.leading` | Leading | 8 | Planned |  |
| `type.ligatures` | Ligatures | 8 | Planned |  |
| `type.wrap` | Text wrapping | 8 | Planned |  |
| `type.threading` | Text threading | 8 | Planned |  |
| `text.createOutlines` | Conversion to outlines | 8 | Planned | Example command in the brief |

## 9. Creative tools: navigation and precision

Brief: section B, Navigation and precision.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `tool.hand` | Hand | 1 | Planned |  |
| `tool.zoom` | Zoom | 1 | Planned |  |
| `view.rotateCanvas` | Rotate canvas | 3 | Planned |  |
| `view.rulers` | Rulers | 3 | Planned |  |
| `view.guides` | Guides | 3 | Planned |  |
| `view.smartGuides` | Smart guides | 3 | Planned |  |
| `view.snapping` | Snapping | 3 | Planned | Pixel and object snapping basics in Phase 1 |
| `tool.measure` | Measurement | 3 | Planned |  |
| `tool.dimension` | Dimensioning | 11 | Planned |  |
| `view.perspectiveGrid` | Perspective grids | 11 | Planned |  |
| `artboard.manage` | Artboard management | 3 | Planned | A top-level frame is an artboard; create and resize in Phase 1 |

## 10. Symbols and data visualization

Brief: section B, Symbols and data visualization.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `symbol.reusable` | Reusable symbols | 5 | Planned | Same model as components |
| `symbol.distribute` | Symbol distribution | 11 | Planned |  |
| `symbol.transform` | Symbol transformations | 11 | Planned |  |
| `chart.editable` | Editable charts | 11 | Planned |  |
| `chart.dataDriven` | Data-driven graphics | 11 | Planned |  |
| `chart.generate` | Graph generation | 11 | Planned |  |

## 11. Object menu operations

Brief: section C. Every row is a command family in the registry.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `object.transform` | Transform: move, rotate, reflect, scale and shear by number, transform again, transform each | 3 | Planned | Move, scale, rotate in Phase 1 |
| `object.arrange` | Arrange and stacking order: bring to front, bring forward, send backward, send to back | 1 | Planned |  |
| `object.align` | Align | 1 | Planned |  |
| `object.distribute` | Distribute | 3 | Planned |  |
| `object.group` | Group | 1 | Planned |  |
| `object.ungroup` | Ungroup | 1 | Planned |  |
| `object.lock` | Lock | 1 | Planned |  |
| `object.unlock` | Unlock | 1 | Planned |  |
| `object.hide` | Hide | 1 | Planned |  |
| `object.reveal` | Reveal | 1 | Planned |  |
| `object.expand` | Expand | 4 | Planned |  |
| `appearance.expand` | Expand appearance: procedural appearances become editable geometry or raster data | 4 | Planned | Example command in the brief. Hard requirement |
| `object.flattenTransparency` | Flatten transparency | 10 | Planned |  |
| `object.rasterize` | Rasterize | 4 | Planned |  |
| `path.outlineStroke (menu)` | Outline stroke | 3 | Planned | Same command as section 6 |
| `path.offset (menu)` | Offset path | 3 | Planned | Same command as section 6 |
| `path.join (menu)` | Join paths | 3 | Planned | Same command as section 6 |
| `path.average` | Average paths | 3 | Planned |  |
| `path.simplify (menu)` | Simplify paths | 3 | Planned | Same command as section 6 |
| `path.addAnchors` | Add anchor points | 3 | Planned |  |
| `path.removeAnchors` | Remove anchor points | 3 | Planned |  |
| `path.convertAnchors` | Convert anchor points | 3 | Planned |  |
| `path.reverse` | Reverse path direction | 3 | Planned |  |
| `shape.booleanUnion` | Unite | 3 | Planned | Example command in the brief |
| `shape.booleanSubtract` | Subtract | 3 | Planned |  |
| `shape.booleanIntersect` | Intersect | 3 | Planned |  |
| `shape.booleanExclude` | Exclude | 3 | Planned |  |
| `pathfinder.divide` | Divide | 3 | Planned |  |
| `pathfinder.trim` | Trim | 3 | Planned |  |
| `pathfinder.merge` | Merge | 3 | Planned |  |
| `pathfinder.crop` | Crop | 3 | Planned |  |
| `pathfinder.outline` | Outline | 3 | Planned |  |
| `blend.make` | Blend objects | 4 | Planned |  |
| `blend.expand` | Expand blends | 4 | Planned |  |
| `object.envelopeDistort` | Envelope distortion | 11 | Planned |  |
| `mask.clipping` | Clipping masks | 4 | Planned | Frames clip their content from Phase 1 |
| `mask.opacity` | Opacity masks | 4 | Planned |  |
| `path.compound (menu)` | Compound paths: make and release | 3 | Planned | Same command as section 6 |
| `image.trace` | Image tracing | 11 | Planned |  |
| `gradient.createMesh` | Gradient mesh creation | 4 | Planned | Example command in the brief |
| `pattern.create` | Pattern creation | 4 | Planned |  |
| `repeat.radial` | Radial repetition | 7 | Planned |  |
| `repeat.grid` | Grid repetition | 7 | Planned |  |
| `repeat.mirror` | Mirrored repetition | 7 | Planned |  |
| `object.alongPath` | Objects distributed along paths | 7 | Planned |  |

## 12. Appearance and rendering engine

Brief: section D.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `appearance.stack.object` | Ordered, non-destructive appearance stack on an object | 4 | Planned |  |
| `appearance.stack.group` | Appearance stack on a group | 4 | Planned |  |
| `appearance.stack.fill` | Appearance stack on a fill | 4 | Planned |  |
| `appearance.stack.stroke` | Appearance stack on a stroke | 4 | Planned |  |
| `appearance.multipleFills` | Multiple fills | 4 | Planned |  |
| `appearance.multipleStrokes` | Multiple strokes | 4 | Planned |  |
| `stroke.alignment` | Stroke alignment | 4 | Planned |  |
| `stroke.caps` | Caps | 4 | Planned |  |
| `stroke.joins` | Joins | 4 | Planned |  |
| `stroke.miterLimit` | Miter limits | 4 | Planned |  |
| `stroke.dashes` | Dashed strokes | 4 | Planned |  |
| `stroke.arrowheads` | Arrowheads | 4 | Planned |  |
| `stroke.variableWidth` | Variable stroke widths | 4 | Planned |  |
| `stroke.brushProfiles` | Brush profiles | 4 | Planned |  |
| `appearance.opacity` | Opacity | 1 | Planned |  |
| `appearance.blendModes` | Blend modes | 4 | Planned |  |
| `appearance.masks` | Clipping and opacity masks | 4 | Planned | Same engine as mask.clipping and mask.opacity |
| `paint.gradient` | Gradients as paint | 4 | Planned |  |
| `paint.pattern` | Patterns as paint | 4 | Planned |  |
| `style.graphic.reuse` | Reusable graphic styles | 4 | Planned |  |
| `gradient.linear` | Linear gradient | 4 | Planned |  |
| `gradient.radial` | Radial gradient | 4 | Planned |  |
| `gradient.conic` | Conic gradient | 4 | Planned |  |
| `gradient.freeform` | Freeform gradient | 4 | Planned |  |
| `gradient.mesh` | Mesh gradient | 4 | Planned |  |
| `gradient.onStroke` | Gradient strokes | 4 | Planned |  |
| `gradient.colorStops` | Multiple color stops | 4 | Planned |  |
| `gradient.opacityStops` | Multiple opacity stops | 4 | Planned |  |
| `gradient.interpolation.rgb` | RGB interpolation | 4 | Planned |  |
| `gradient.interpolation.perceptual` | Perceptual interpolation | 4 | Planned |  |
| `gradient.dither` | Adjustable gradient dithering | 7 | Planned | Uses the dither engine |

## 13. Effects engine

Brief: section E. Built only after the geometry and appearance engines are verified.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `effect.system` | Modular effect system for vector and raster processing | 7 | Planned |  |
| `effect.nonDestructive` | Effects are non-destructive and reorderable in the appearance stack | 7 | Planned |  |
| `effect.reproducible` | Reproducible procedural effects: parameters and seed stored | 7 | Planned | Also required by section I of the brief |
| `effect.vector.offsetPath` | Vector effect: offset paths | 7 | Planned |  |
| `effect.vector.outlineStroke` | Vector effect: outline strokes | 7 | Planned |  |
| `effect.vector.transform` | Vector effect: transform | 7 | Planned |  |
| `effect.vector.roughen` | Vector effect: roughen | 7 | Planned |  |
| `effect.vector.zigzag` | Vector effect: zigzag | 7 | Planned |  |
| `effect.vector.twist` | Vector effect: twist | 7 | Planned |  |
| `effect.vector.puckerBloat` | Vector effect: pucker and bloat | 7 | Planned |  |
| `effect.vector.roundedCorners` | Vector effect: rounded corners | 7 | Planned |  |
| `effect.vector.warp` | Vector effect: warp | 7 | Planned |  |
| `effect.vector.distort` | Vector effect: distortion | 7 | Planned |  |
| `effect.vector.repeat` | Vector effect: repetition | 7 | Planned |  |
| `effect.vector.procedural` | Vector effect: procedural geometry | 7 | Planned |  |
| `effect.raster.gaussianBlur` | Raster effect: Gaussian blur | 7 | Planned |  |
| `effect.raster.motionBlur` | Raster effect: motion blur | 7 | Planned |  |
| `effect.raster.radialBlur` | Raster effect: radial blur | 7 | Planned |  |
| `effect.raster.sharpen` | Raster effect: sharpening | 7 | Planned |  |
| `effect.raster.grain` | Raster effect: grain | 7 | Planned |  |
| `effect.raster.noise` | Raster effect: noise | 7 | Planned |  |
| `effect.raster.pixelate` | Raster effect: pixelation | 7 | Planned |  |
| `effect.raster.halftone` | Raster effect: color halftone | 7 | Planned |  |
| `effect.raster.posterize` | Raster effect: posterization | 7 | Planned |  |
| `effect.raster.threshold` | Raster effect: threshold | 7 | Planned |  |
| `effect.raster.quantize` | Raster effect: color quantization | 7 | Planned |  |
| `effect.raster.chromaticAberration` | Raster effect: chromatic aberration | 7 | Planned |  |
| `effect.raster.displacement` | Raster effect: displacement | 7 | Planned |  |
| `effect.raster.glitch` | Raster effect: glitch effects | 7 | Planned |  |
| `effect.raster.textureOverlay` | Raster effect: texture overlays | 7 | Planned |  |
| `effect.raster.dropShadow` | Raster effect: drop shadows | 7 | Planned |  |
| `effect.raster.innerGlow` | Raster effect: inner glow | 7 | Planned |  |
| `effect.raster.outerGlow` | Raster effect: outer glow | 7 | Planned |  |
| `effect.dither.menu` | Dedicated Effect, Dither submenu | 7 | Planned |  |
| `effect.dither.inspector` | Editable dither effect inspector | 7 | Planned |  |
| `effect.dither.apply` | Apply dither | 7 | Planned | Example command in the brief |
| `effect.dither.update` | Update dither parameters | 7 | Planned | Example command in the brief |
| `effect.dither.bayer` | Ordered Bayer dithering | 7 | Planned |  |
| `effect.dither.floydSteinberg` | Floyd-Steinberg error diffusion | 7 | Planned |  |
| `effect.dither.atkinson` | Atkinson dithering | 7 | Planned |  |
| `effect.dither.random` | Random dithering | 7 | Planned |  |
| `effect.dither.blueNoise` | Blue-noise dithering | 7 | Planned |  |
| `effect.dither.palette.mono` | Monochromatic palettes | 7 | Planned |  |
| `effect.dither.palette.multi` | Multicolor palettes | 7 | Planned |  |
| `effect.dither.palette.custom` | Custom palette mapping | 7 | Planned |  |
| `effect.dither.bitDepth` | Adjustable bit depth | 7 | Planned |  |
| `effect.dither.pixelSize` | Pixel size | 7 | Planned |  |
| `effect.dither.threshold` | Threshold | 7 | Planned |  |
| `effect.dither.intensity` | Intensity | 7 | Planned |  |
| `effect.dither.seed` | Seed | 7 | Planned |  |
| `effect.dither.patternScale` | Pattern scale | 7 | Planned |  |
| `effect.dither.livePreview` | Live preview | 7 | Planned |  |
| `effect.dither.on.vector` | Dither on vector objects, non-destructive | 7 | Planned |  |
| `effect.dither.on.image` | Dither on images, non-destructive | 7 | Planned |  |
| `effect.dither.on.gradient` | Dither on gradients, non-destructive | 7 | Planned |  |
| `effect.dither.on.group` | Dither on groups, non-destructive | 7 | Planned |  |
| `effect.dither.on.artboard` | Dither on complete artboards, non-destructive | 7 | Planned |  |
| `three.extrude` | 3D: extrusion | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.bevel` | 3D: beveling | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.revolve` | 3D: revolving | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.inflate` | 3D: inflation | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.lighting` | 3D: lighting | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.materials` | 3D: material properties | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.textureMapping` | 3D: texture mapping | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.camera` | 3D: camera positioning | 11 | Planned | Render interface leaves room from Phase 4 |
| `three.perspective` | 3D: perspective | 11 | Planned | Render interface leaves room from Phase 4 |

## 14. Color management

Brief: section F.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `color.space.rgb` | RGB | 1 | Planned |  |
| `color.space.hsl` | HSL | 1 | Planned |  |
| `color.space.hsv` | HSV | 1 | Planned |  |
| `color.space.hex` | HEX | 1 | Planned |  |
| `color.space.cmyk` | CMYK | 10 | Planned |  |
| `color.space.lab` | Lab | 10 | Planned |  |
| `color.space.perceptual` | Perceptual color spaces (OKLCH, OKLab) | 2 | Planned | VibeStack tokens are oklch |
| `color.swatches.global` | Global swatches | 5 | Planned |  |
| `color.libraries` | Color libraries | 10 | Planned |  |
| `color.tokens` | Design tokens for color | 2 | Planned | Through VibeStack tokens.json |
| `color.semantic` | Semantic colors | 5 | Planned |  |
| `color.harmonies` | Color harmonies | 10 | Planned |  |
| `color.recolor` | Recolor artwork | 10 | Planned |  |
| `color.extractPalette` | Palette extraction | 10 | Planned |  |
| `color.spot` | Spot color architecture | 10 | Planned | Schema field reserved from Phase 1 |
| `color.icc` | ICC color-profile architecture | 10 | Planned | Schema field reserved from Phase 1 |
| `color.preview.print` | Print preview mode | 10 | Planned |  |
| `color.preview.screen` | Screen preview mode | 10 | Planned |  |

## 15. Interface design

Brief: section G.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `ui.frames` | Frames | 1 | Planned |  |
| `ui.nestedFrames` | Nested frames | 1 | Planned |  |
| `ui.responsive` | Responsive layouts | 5 | Planned |  |
| `layout.applyAutoLayout` | Auto layout | 5 | Planned | Example command in the brief |
| `ui.grids` | Grids | 5 | Planned |  |
| `ui.constraints` | Constraints | 5 | Planned |  |
| `ui.components` | Reusable components | 5 | Planned |  |
| `component.createVariant` | Variants | 5 | Planned | Example command in the brief |
| `ui.componentProperties` | Component properties | 5 | Planned |  |
| `ui.variables` | Variables | 5 | Planned |  |
| `ui.tokens` | Tokens | 5 | Planned | Color tokens in Phase 2 |
| `ui.themes` | Themes | 5 | Planned |  |
| `ui.overrides` | Overrides | 5 | Planned |  |
| `ui.sharedLibraries` | Shared libraries | 12 | Planned |  |
| `ui.interactiveStates` | Interactive states | 9 | Planned |  |
| `ui.prototypeConnections` | Prototype connections | 9 | Planned |  |
| `ui.vectorInComponents` | Vector artwork inside interface components stays editable | 5 | Planned |  |

## 16. Commands and agent access

Brief: section H, and the agent paragraph of the workspace brief. The twelve example command identifiers in the brief are rows in this registry: path.outlineStroke, path.offset, path.simplify (section 6), shape.booleanUnion, appearance.expand, gradient.createMesh (section 11), text.createOutlines (section 8), effect.dither.apply, effect.dither.update (section 13), component.createVariant, layout.applyAutoLayout (section 15), agent.createBranch (below).

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `cmd.registry` | Centralized registry of creative tools and commands | 1 | Planned |  |
| `cmd.validation` | Structured, validated command interface for every implemented operation | 1 | Planned |  |
| `cmd.surface.menus` | Menus invoke the command system | 1 | Planned |  |
| `cmd.surface.shortcuts` | Keyboard shortcuts invoke the command system | 1 | Planned |  |
| `cmd.surface.inspector` | The property inspector invokes the command system | 1 | Planned |  |
| `cmd.surface.agentTools` | Agent tools invoke the same command system | 6 | Planned |  |
| `cmd.surface.headless` | Headless command line runs the same commands | 1 | Planned | Needed for agents and tests |
| `agent.orchestration` | Agent orchestration: queue, status, stop, budgets | 2 | Planned | One run at a time in Phase 2, many in Phase 6 |
| `agent.assign.object` | Assignment scoped to individual objects | 6 | Planned |  |
| `agent.assign.component` | Assignment scoped to components | 6 | Planned |  |
| `agent.assign.frame` | Assignment scoped to frames | 2 | Planned |  |
| `agent.assign.story` | Assignment scoped to user stories | 2 | Planned |  |
| `agent.assign.application` | Assignment scoped to an entire application | 6 | Planned |  |
| `agent.isolation` | Isolated execution | 2 | Planned | Worktree and branch per run |
| `agent.parallel` | Parallel iterations | 6 | Planned |  |
| `agent.trace` | Traceable changes | 2 | Planned |  |
| `agent.accept` | Human-controlled acceptance | 2 | Planned |  |
| `agent.reject` | Human-controlled rejection | 2 | Planned |  |
| `agent.inspect` | Agents inspect objects | 6 | Planned |  |
| `agent.execute` | Agents execute permitted commands | 6 | Planned |  |
| `agent.alternatives` | Agents generate alternative versions | 6 | Planned |  |
| `agent.modifyParams` | Agents modify parameters | 6 | Planned |  |
| `agent.editableResults` | Agents return editable results | 6 | Planned |  |
| `agent.reversible` | Agent changes are reversible | 2 | Planned |  |
| `agent.isolatedUntilAccepted` | Agent changes stay isolated until the user accepts them | 2 | Planned |  |
| `agent.createBranch` | Create a branch for agent work | 2 | Planned | Example command in the brief |

## 17. Document and version architecture

Brief: section I, and the canonical data model of the first brief.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `doc.model` | Canonical data model connecting visual elements, components, user stories, specifications, generated code and versions | 1 | Planned | Schema in Phase 1, live links in Phase 2 |
| `doc.ids.object` | Persistent identifier for every object | 1 | Planned |  |
| `doc.ids.layer` | Persistent identifier for every layer | 1 | Planned |  |
| `doc.ids.component` | Persistent identifier for every component | 1 | Planned |  |
| `doc.ids.story` | Persistent identifier for every user story | 2 | Planned |  |
| `doc.ids.specification` | Persistent identifier for every specification | 2 | Planned |  |
| `doc.ids.artifact` | Persistent identifier for every implementation artifact | 2 | Planned |  |
| `doc.undoRedo` | Undo and redo | 1 | Planned |  |
| `doc.transactions` | Transaction-based editing | 1 | Planned |  |
| `version.snapshots` | Named snapshots | 2 | Planned |  |
| `version.branches` | Branches | 2 | Planned | Run branches in Phase 2, designer branches in Phase 6 |
| `version.visualDiff` | Visual diffs | 6 | Planned |  |
| `version.objectHistory` | Object-level change history | 6 | Planned |  |
| `version.selectiveAccept` | Selective acceptance of agent changes | 6 | Planned |  |
| `version.conflicts` | Conflict detection | 6 | Planned |  |
| `trace.designToCode` | Design-to-code traceability | 2 | Planned |  |
| `vcs.git` | Git integration | 2 | Planned |  |

## 18. VibeStack, build, preview, test and deploy

Brief: the product pillars and the proof of concept. Each row names what VibeStack provides in VIBESTACK_INTEGRATION.md.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `vs.setup` | First-run setup and health check | 2 | Planned | vibestack doctor |
| `vs.scaffold` | Create a project from a VibeStack template | 2 | Planned | create-vibestack |
| `story.author` | Write and edit user stories | 2 | Planned | spec files |
| `story.attach` | Attach a user story to an object, component or frame | 2 | Planned |  |
| `spec.view` | Read behavioral specifications: each rule shown as proved, simulated or assumed | 2 | Planned |  |
| `spec.signOff` | Review and sign off changed rules | 2 | Planned | vibestack accept, by a person only |
| `build.implement` | Invoke VibeStack to implement a story through an agent run | 2 | Planned |  |
| `build.check` | Run the check and show every stage | 2 | Planned | vibestack check |
| `build.counterexample` | Show a counterexample as the steps that break a rule | 6 | Planned |  |
| `preview.app` | Functional application preview beside the frame | 2 | Planned |  |
| `preview.device` | Preview on a phone, simulator or emulator | 9 | Planned | vibestack device |
| `test.verify` | Testing and verification: story journeys and page exploration results by story | 9 | Planned | vibestack qa, explore stage |
| `fidelity.report` | Design against build comparison | 2 | Planned | Side by side in Phase 2, overlay difference in Phase 6 |
| `tokens.bridge` | Edit design tokens with validation and live update in the preview | 2 | Planned |  |
| `catalog.sync` | Coded components listed with their props and stories | 2 | Planned | catalog.json |
| `proto.export` | Export a frame as prototype HTML for the agent | 2 | Planned |  |
| `proto.notes` | Pinned notes on a frame handed to the agent | 6 | Planned | prototype/.notes.json |
| `spec.stateGraph` | State machine view and step-through | 9 | Planned |  |
| `deploy.plan` | Deployment plan | 12 | Planned | pnpm deploy:plan |
| `deploy.run` | Deployment | 12 | Planned | pnpm run deploy |
| `vs.remote` | Run checks on remote boxes | 12 | Planned | vibestack remote |

## 19. Research, prototype and motion

Brief: the first product pillar and the mode list. The briefs do not itemise these modes, so the rows are the smallest reading and are marked for confirmation.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `research.board` | Research board: sticky notes, shapes, connectors, sections, text, images and links on the shared canvas | 9 | Planned | Scope to confirm |
| `research.evidence` | Link a research item to a user story as evidence | 9 | Planned | Scope to confirm |
| `prototype.play` | Play a prototype flow inside the workspace | 9 | Planned |  |
| `prototype.eventBinding` | Bind an interaction to a specified event of the application | 9 | Planned |  |
| `motion.timeline` | Timeline and keyframes for object properties | 9 | Planned | Scope to confirm |
| `motion.export` | Export motion | 9 | Planned | Scope to confirm |

## 20. Import and export

Brief: section J.

| ID | Capability | Phase | Status | Note |
|---|---|---:|---|---|
| `io.native` | Native project files | 1 | Planned |  |
| `io.svg.import` | SVG import | 3 | Planned |  |
| `io.svg.export` | SVG export | 3 | Planned |  |
| `io.pdf.import` | PDF import | 10 | Planned |  |
| `io.pdf.export` | PDF export | 10 | Planned |  |
| `io.png` | PNG | 2 | Planned | Export in Phase 2, import in Phase 10 |
| `io.jpeg` | JPEG | 10 | Planned |  |
| `io.webp` | WebP | 10 | Planned |  |
| `io.tiff` | TIFF | 10 | Planned |  |
| `io.eps` | EPS | 10 | Planned | No GPL code, decision 18 |
| `io.css` | CSS | 2 | Planned |  |
| `io.html` | HTML | 2 | Planned |  |
| `io.react` | React components | 6 | Planned | Written by agents from Phase 2 |
| `io.tokens` | Design tokens | 2 | Planned |  |
| `io.eval.ai` | Evaluate AI interoperability: format availability, licensing, feasibility | 10 | Planned | An evaluation, not a promise of support |
| `io.eval.psd` | Evaluate PSD interoperability: format availability, licensing, feasibility | 10 | Planned | An evaluation, not a promise of support |
| `io.eval.figma` | Evaluate Figma interoperability: format availability, licensing, feasibility | 10 | Planned | An evaluation, not a promise of support |
| `export.artboards` | Artboard export | 10 | Planned |  |
| `export.batch` | Batch export | 10 | Planned |  |
| `export.resolutions` | Multiple resolutions | 10 | Planned |  |
| `export.transparent` | Transparent backgrounds | 10 | Planned |  |
| `export.editableVector` | Editable vector output | 3 | Planned |  |

## Change log

- 2026-12-07: registry created from the four briefs. All capabilities Planned.
