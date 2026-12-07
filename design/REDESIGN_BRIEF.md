# Redesign brief for an AI design agent

Copy everything inside the box into your AI agent. It describes what the site is, who uses it, what every visual element means, and what a better design must deliver. Give the agent the live link too: https://habtamutesafaye.github.io/mopd_mapping/

---

> ## Your task
> Analyse the website **DPMES System Map** (https://habtamutesafaye.github.io/mopd_mapping/) and propose a better design for it. Study it first, then deliver: (1) a short critique of what works and what doesn't, (2) a design direction with tokens, (3) redesigned screens for every view in light and dark mode, desktop (1440) and mobile (390), (4) a component list with states. Keep every feature and every meaning listed below. Change how it looks and reads, not what it says.
>
> ## What the site is
> A **reference map of three government software systems** used by Ethiopia's national planning ministry to track development results. A developer joining the team opens it when they are lost and needs to know, within ten seconds: **what is this part, what does it do, and where does it live in the other systems?**
>
> The three systems:
> - **DPMES Classic** (green): tracks performance against the national plan. Plan → policy area → goal → key result area → KPI; ministries enter targets and actual values; scores roll up.
> - **Time-Series** (blue): national statistics over time. Topic → category → indicator → values by year, quarter or month; importers upload files, managers approve.
> - **National Portal** (violet): the new platform that merges both. One indicator registry, one organization tree from federal down to woreda, roles scoped per organization, two tracks of data (targets vs actuals, and actuals over time).
>
> The portal is the **hub**. The other two feed into it. More systems will be added later, so the design must work for 3 systems and for 8.
>
> ## Who uses it and how
> - New developers onboarding: browse, follow links, build a mental model.
> - Working developers: search for one thing ("data entry", "approver"), read its card, jump to it.
> - Team leads: show the big picture in a meeting.
>
> ## The views (keep all of them)
> 1. **Atlas** (home): one zoomable, pannable map with all systems side by side. Search box, zoom controls (+, −, Show all), a colour key. Clicking a box dims everything unrelated and opens a detail panel.
> 2. **Detail panel**: opens from any box, page or role. It shows the system, the name, "What it is", "What it does", "Connected to", "In the other systems", "Pages that use it", and links to show it on the map or in its system diagram. It's a side panel on desktop and a bottom sheet on mobile.
> 3. **Big picture**: a headline idea ("Define each indicator once, collect it where it happens, and trust it everywhere"), what each system answers, a "Where each part ends up" diagram (rows, hub in the middle), a before/after table, two tracking routes, and a federal-to-woreda ladder.
> 4. **System page** (one per system): name, its question, summary, facts (built for, used by, falls short or adds, built with), then sections: Data model (clickable diagram), How work flows (numbered steps), extra sections, Pages, Roles, and, for the portal, a "Who sees what" grid.
>
> ## What each visual element means (keep these meanings)
> | Element | Meaning |
> |---|---|
> | A colour (green, blue, violet, then amber, brick, teal for new systems) | One system. Colour never means anything else. |
> | Box | One part of a system: a kind of data, or a role. |
> | Pill-shaped box | A role (a kind of person), not data. |
> | Thick box border plus inner colour bar | A key part: central to how that system works. |
> | Dashed box border | Inferred, not confirmed. |
> | Solid line with arrow | A direct relationship inside one system ("has values", "assigned to"). |
> | Thick coloured line | The main data path in that system. |
> | Grey dashed line with small rings at the ends | "Same thing in another system" (a transfer between systems). Its label only shows when highlighted. |
> | Dimmed boxes after a click | Not related to what you selected. |
> | Numbered stations on a coloured line | Steps in a real sequence (a workflow). Numbers are used only here. |
> | Check mark in a filled circle | This role can open the page and act on it. |
> | Eye outline | This role can open the page to view only. |
> | Empty cell | The page is hidden for that role. |
> | Red text, "Changes data" | The page or action writes data. "Read only" is grey. |
> | Coloured score bands (red to dark green) | Score ranges: requires intervention, weak, in progress, on track, achieved. |
> | Theme button (Auto, Light, Dark) | Colour theme; Auto follows the device. |
>
> ## Current design (for reference, not a constraint)
> Concept: a transit map. Systems are lines, parts are stations, equivalents are transfers. Typeface: Public Sans. Cool grey "map paper" background with a dot grid on the map. Flat colours, one shadow on the detail panel. Sentence case, no all-caps labels.
>
> ## What to improve
> - The Atlas opens dense; make the first view easier to read and the way into it more obvious.
> - Long transfer lines cross other systems; propose a clearer way to show cross-system links.
> - The detail panel is the most-used surface; make it faster to scan.
> - System pages are long; improve hierarchy and wayfinding between sections.
> - Make "where am I" obvious at all times (current system, current section, current selection).
>
> ## Rules
> - Keep every view, section, label meaning, link and interaction listed above.
> - Content is generated from one data file per system, so design reusable modules, not one-off layouts: the same system page template must fit any system.
> - WCAG AA contrast in both themes. Visible keyboard focus. Works on a 390px phone with no sideways scrolling; wide diagrams scroll inside their own frame.
> - Design light and dark as real palettes, not an inversion.
> - Avoid generated-looking defaults: cream background with serif headlines and terracotta accent; black page with one neon accent; newspaper hairline grids; identical rounded cards with soft shadows everywhere; all-caps tracked labels; "01 / 02" on things that aren't steps; monospace for small labels; middle dots joining text; arrows tacked onto links; emoji icons.
> - Spend boldness in one place and keep the rest quiet.
>
> ## Deliverables
> 1. Critique: 5–10 specific observations, each with the screen and the fix.
> 2. Direction: colour tokens (light and dark hex), type scale, spacing scale, radius, line weights, with one sentence on why each choice fits this subject.
> 3. Screens: Atlas (default, with a selection and the panel open, with search results), Big picture, one system page (portal, including the who-sees-what grid), mobile versions of Atlas and the panel.
> 4. Components with states: map box (default, hover, selected, dimmed, key part, role, inferred), transfer line, nav item, chip, step rail, detail panel, matrix cell, theme switch, search result.
> 5. A short note on how a new, fourth system would appear in each view.
