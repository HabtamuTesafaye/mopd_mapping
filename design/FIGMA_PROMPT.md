# Figma AI prompt: DPMES System Map

Paste the prompt below into Figma's AI design agent (Figma Make, or First Draft). The design principles and tokens after it are the reference: attach them too, or paste them as a follow-up if the first result drifts.

---

## The prompt

> Design a desktop and mobile web app called **DPMES System Map**: a reference map that developers open when they are lost in a group of government monitoring and evaluation systems. It answers three questions in under ten seconds: *what is this part, what does it do, and where does it live in the other systems?*
>
> **Concept: a transit map of software systems.** Each system is a coloured line (green: DPMES Classic, blue: Time-Series, violet: National Portal). Each part of a system (Plan, KPI, Indicator, Role assignment, Monitoring record…) is a station. Where the same thing exists in two systems, draw a dashed transfer line between the stations, with small interchange rings at each end. This metaphor is the one bold element. Keep everything else quiet, precise and civic.
>
> **Screens (light and dark mode for each):**
> 1. **Atlas (home).** Full-bleed zoomable map canvas on a cool grey paper background with a faint dot grid. Three system clusters side by side, each with its name in its line colour and its one-line question underneath. Floating controls: a search field top-left ("Find a page, role or part"), zoom buttons bottom-left (+, −, Show all), a line key bottom-right. Clicking a station dims everything unrelated and opens a detail panel.
> 2. **Detail panel.** Right-side panel 400px wide (bottom sheet on mobile). Shows: system tag with line swatch; part name as heading; sections "What it is", "What it does", "Connected to" (chips with a coloured left edge), "In the other systems", "Pages that use it"; footer links "Show on the Atlas", "Open diagram".
> 3. **Big picture.** Opens with one large statement in heavy type: "Define each indicator once, collect it where it happens, and trust it everywhere." Then: three columns "What each system answers" (each with a thick top rule in its line colour, the question in large type, a summary, and what it falls short on), a "Where each part ends up" diagram (rows, three columns, hub in the middle), a before/after table, two route diagrams for "Performance tracking" and "Time tracking" drawn as vertical transit lines with station dots, and an indented ladder from Federal to Woreda.
> 4. **System page** (one per system). Thick line-colour bar, system name, its question in the line colour, a summary, a facts row (Built for, Used by, Falls short or Adds, Built with). A sticky sub-navigation. Sections: Data model (entity diagram with clickable boxes), How work flows (numbered steps along a horizontal coloured line), Pages (grouped list, each row marked "Changes data" or "Read only"), Roles (grouped list), Who sees what (role × page matrix with filled dots for "can act" and rings for "view only").
>
> **Style:** typeface Public Sans throughout (weights 400–800, tabular numbers). Sentence case everywhere. No all-caps labels, no eyebrow labels above headings, no monospace mini-labels, no middle-dot separators, no gradient washes, no identical rounded cards with soft shadows. Use rules, line colours and whitespace to show structure. Follow the tokens and principles attached.
>
> **Build it properly:** 8-point spacing grid, auto layout on every frame, components with variants (station node: default / hover / selected / dimmed; chip; nav item: default / current; button), and colour and type as Figma variables with Light and Dark modes. Desktop frame 1440 wide, mobile frame 390 wide.

---

## Design principles

1. **One metaphor, used consistently.** Systems are lines; parts are stations; equivalents are transfers. Every view reuses it: the nav (line swatches), section rules (line-colour bars), steps (stations on a line), the map itself. Nothing else competes with it.
2. **Answer "what is this?" first.** Every part, page and role has a one-line "what it is" and "what it does". Names come from what users recognize, not from code.
3. **Structure is information.** Numbers appear only on real sequences (workflow steps). Borders and rules separate groups; they are not decoration. A colour always means a system or a state, never "accent for fun".
4. **Quiet surfaces, loud lines.** Neutral, cool backgrounds and dark ink; saturated colour only on lines, stations and the system names.
5. **Focus on demand.** Selecting something dims everything unrelated and highlights its connections. The page is complete and readable before any interaction.
6. **Built to grow.** Layouts work for 3 systems or 8: clusters flow left to right, colours come from a fixed palette of six lines, sections are repeatable modules.
7. **Readable anywhere.** Light and dark modes are designed, not inverted. Contrast meets WCAG AA. Mobile keeps every feature: the panel becomes a bottom sheet, wide diagrams scroll inside their frame.

## Tokens

### Colour

| Token | Light | Dark | Use |
|---|---|---|---|
| ground | `#EDF1F3` | `#10161B` | Page background (cool map paper) |
| paper | `#FFFFFF` | `#172028` | Panels, map canvas, boxes |
| wash | `#E2E8EB` | `#1D2832` | Hover, selected, subtle fills |
| rule | `#C9D3D9` | `#2C3A46` | Borders and dividers |
| ink | `#17212B` | `#E5EBEF` | Main text |
| ink-2 | `#51606E` | `#9CABB8` | Secondary text, transfer lines |
| focus | `#0B5FD6` | `#7FB0FF` | Keyboard focus ring |
| line-1 green | `#1B7A4B` | `#49C486` | DPMES Classic |
| line-2 blue | `#1F56B0` | `#6D9CF2` | Time-Series |
| line-3 violet | `#7B3AA3` | `#BB8EE0` | National Portal |
| line-4 amber | `#B0640C` | `#E7A54A` | Next system |
| line-5 brick | `#B23A2E` | `#EF7C6E` | Next system |
| line-6 teal | `#0D7680` | `#4EC3CC` | Next system |
| warn | `#A8321F` | `#FF9A88` | "Changes data", "Falls short" |
| warn-bg | `#FBE8E4` | `#3A1F1B` | Background behind warn text |

### Type (Public Sans)

| Style | Size / line height | Weight | Tracking |
|---|---|---|---|
| Statement | 56 / 58 | 800 | −3% |
| H1 | 44 / 48 | 800 | −1.5% |
| H2 | 26 / 31 | 750 | −1.5% |
| H3 | 17 / 23 | 700 | 0 |
| Lead | 19 / 29 | 400 | 0 |
| Body | 16 / 26 | 400 | 0 |
| Small | 14 / 20 | 500–650 | 0 |
| Diagram title | 14.5 | 700 | 0 |
| Diagram detail | 12 | 400 | 0 |

### Space and shape

- Spacing: 4, 8, 12, 16, 24, 32, 48, 56, 72.
- Radius: 6 for controls and chips, 12 for panels and frames, 22 for map clusters. Station boxes 8; role stations are pills.
- Line weights: system line 6px in UI, 2.6px for main data paths in diagrams, 1.5px for other links; transfers 1.6px dashed 6/5.
- One shadow only, on the floating detail panel.

## Components to build

- **Station node**: title, up to three detail lines, line-colour stroke. Variants: default, hover, selected (thicker stroke and wash fill), dimmed (16% opacity), key part (thicker stroke plus a 4px inner bar), role (pill shape), inferred (dashed stroke).
- **Transfer line**: dashed, with interchange rings at both ends. Label appears only when highlighted.
- **Nav item**: line swatch (short bar ending in a ring) plus label. States: default, hover, current.
- **Chip**: system-coloured left edge, used for "Connected to" links.
- **Step rail**: horizontal (system pages) or vertical (tracks) line with numbered stations.
- **Detail panel**: desktop side panel and mobile bottom sheet.
- **Matrix cell**: filled dot (can act), ring (view only), empty.
- **Theme switch**: cycles Auto, Light, Dark.

## Avoid

Cream backgrounds with serif headlines and terracotta accents; near-black pages with one neon accent; newspaper-style hairline grids; SaaS card kits with identical radius and shadow on everything; all-caps tracked labels; "01 / 02 / 03" on things that aren't steps; monospace for small labels; arrows tacked onto link text; emoji as icons.
