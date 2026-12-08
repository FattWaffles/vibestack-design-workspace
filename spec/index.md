# VibeStack Design Workspace

A unified professional creative development environment where design, research, vector illustration, interface design, motion graphics, functional node editing, formal behavioural specification, and autonomous multi-agent engineering coexist inside one local-first project. The creative application is the product and works on its own without AI; AI extends what the designer can do while keeping human creative authority intact.

**Product Pillars (14 total):** FigJam-style research and ideation; Figma-style visual and UI/UX design; component libraries and design systems; user stories and behavioural specifications; agent orchestration; parallel implementation and iteration; visual version control; functional application previews; testing and verification; Git integration; deployment; Illustrator-level vector illustration and brand identity work; After Effects-level motion graphics, animation, and compositing; and functional Blender-inspired node editing.

**Fixed Six-Column Workspace Architecture:** Top Illustrator-inspired traditional application menus (13 menus: File, Edit, Object, Type, Select, Composition, Layer, Effect, Animation, View, Window, Agents, Help) and contextual toolbar; left-to-right columns holding (1) Retractable Project Explorer, (2) Illustrator-style Creative Tool Rail (always visible beside the explorer), (3) Figma-style Layers, Components, and Assets panel, (4) Central Infinite Canvas, (5) Figma-style Property Inspector (never replaced by an agent chat window), and (6) Dedicated Agent Management Window; and a tabbed bottom dock under the canvas for the Timeline, Graph Editor, independently detachable Node Editor, Version History, and Technical Tools. Eleven customizable workspace presets rearrange visible tools and panels without altering the single canonical document format.

**Non-Negotiable Principles (24 total):** Human creative authority; professional manual creative tools; fixed default workspace architecture; retractable project organization; unified research and creative pages; Illustrator-level creative ambitions; Figma-level interface design ambitions; After Effects-level motion ambitions; functional Blender-inspired node editing; dedicated agent management; autonomous execution within approved permissions; editable outputs; reversible operations; traceable decisions; research-to-design-to-code continuity; local-first ownership; modular infrastructure; interoperability; reproducible results; transparent limitations; no fake functionality; no silent removal of requirements; no unnecessary approval interruptions; and no proprietary source-code reproduction.

**Reference Specification & Capability Registry:** The complete prose specifications live under `docs/` (`docs/PRODUCT_SPEC.md`, `docs/WORKSPACE_SPEC.md`, `docs/ARCHITECTURE.md`, `docs/MOTION_AND_NODES.md`, `docs/AGENT_PROTOCOL.md`, `docs/VIBESTACK_INTEGRATION.md`, `docs/DESIGN_SYSTEM.md`, `docs/ROADMAP.md`, and `docs/DECISIONS.md`). All 1,199 product, interface, architectural, and future capabilities across 62 sections and 19 phases are tracked in `registry/` and generated into `docs/FEATURE_REGISTRY.md` by `tools/build_registry.py`. The interactive single-file workspace prototype lives at `prototype/index.html` (mirrored at `prototype.html`).

**Formal Specification Modules:**

- [Shared Types](./shared/types.md)
- [Workspace Shell & Presets](./workspace/)
- [Shared Command Registry & Transactions](./commands/)
- [Unified Document & Research Continuity](./document/)
- [Persistent Trace Links & Drift Detection](./trace/)
- [Agent Run Lifecycle & Human-Gated Merge](./agents/)
- [Permission Policies & Non-Escalation](./permissions/)
- [Synchronized Motion & Expressions](./motion/)
- [Typed Node Graph Engine](./nodes/)
- [Design System Tokens, Appearance & Export](./designSystem/)
