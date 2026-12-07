/* DPMES Classic: performance tracking against the national plan.
   One file per system. See README "Add a new system". */
window.ATLAS = window.ATLAS || { systems: [], bridges: [], overview: null };

ATLAS.systems.push({
  id: "classic",
  name: "DPMES Classic",
  line: "--l-1",
  stack: "Django pages with jQuery",
  question: "Are we delivering the national plan?",
  audience: "Planners and ministries",
  summary: "Turns the 10-year plan into goals, key result areas and KPIs, gives each ministry targets, collects actual performance every quarter and scores it.",
  users: "Planning analysts, ministry M&E officers, leadership reading the dashboards.",
  gaps: "Federal and ministry level only. One approval step. KPIs live only here and are defined differently from the national statistics.",

  /* Data model. x, y, w, h place each box in the diagram (and in the Atlas). */
  size: [1000, 580],
  entities: [
    { id: "plan", name: "Plan", sub: ["start and end year, active flag"], x: 20, y: 20, w: 210, h: 58,
      is: "The national development plan that everything else sits under.",
      does: "Sets the period and marks which plan is active. Dashboards filter by plan." },
    { id: "policy", name: "Policy area", sub: ["icon, cover image"], x: 20, y: 108, w: 210, h: 58,
      is: "A broad theme of the plan, such as tourism or quality education.",
      does: "Groups strategic goals and drives the policy-area dashboard." },
    { id: "goal", name: "Strategic goal", sub: ["parent: policy area"], x: 20, y: 196, w: 210, h: 58,
      is: "A goal inside a policy area.",
      does: "Groups key result areas. Its score is the weighted average of the KPIs below it." },
    { id: "kra", name: "Key result area", sub: ["parent: goal"], x: 20, y: 284, w: 210, h: 58,
      is: "A result the goal needs. Holds no data itself.",
      does: "Groups KPIs. Its score is the weighted average of its KPIs." },
    { id: "kpi", name: "KPI", sub: ["weight, unit, direction", "parent: KRA or another KPI"], x: 20, y: 372, w: 210, h: 76, key: true,
      is: "The measurable indicator, and the only level that holds data.",
      does: "Is assigned to organizations and users, carries a weight for roll-ups, and can have sub-KPIs and a custom formula." },
    { id: "org", name: "Organization", sub: ["FDRE, ministries, affiliates"], x: 360, y: 150, w: 240, h: 72,
      is: "A unit in the government tree, from FDRE through ministries to their affiliates.",
      does: "Reports KPI records. National values roll up from child organizations by weight." },
    { id: "record", name: "KPI record", sub: ["target, performance, score", "approval status for each"], x: 360, y: 372, w: 240, h: 92, key: true,
      is: "One set of values for a KPI, an organization and a period.",
      does: "Stores target and performance, computes the score (actual divided by target, capped at 100) and tracks approval." },
    { id: "audit", name: "Audit log", sub: ["every create, update, delete"], x: 360, y: 500, w: 240, h: 58,
      is: "A read-only history of changes.",
      does: "Shows who changed what and when. Handy for finding which record a page writes to." },
    { id: "report", name: "Report and document", sub: ["per organization and period"], x: 720, y: 20, w: 260, h: 58,
      is: "Narrative reports and uploaded files.",
      does: "Shows which organizations have filed their report each quarter." },
    { id: "user", name: "User", sub: ["one role, one organization"], x: 720, y: 150, w: 260, h: 72,
      is: "A person with one of five roles.",
      does: "Enters data for the KPIs assigned to them or their organization." },
    { id: "period", name: "Entry period", sub: ["open and close dates"], x: 720, y: 372, w: 260, h: 72,
      is: "A time window for data entry.",
      does: "Opens and closes the data entry page for chosen organizations." },
    { id: "band", name: "Score range", sub: ["five colour bands"], x: 720, y: 480, w: 260, h: 58,
      is: "The thresholds from Requires intervention to Achieved.",
      does: "Labels and colours every score on the dashboards." }
  ],
  links: [
    ["plan", "policy", "contains"], ["policy", "goal"], ["goal", "kra"], ["kra", "kpi"],
    ["kpi", "org", "assigned to", { key: true, d: "M230,392C290,392 300,200 358,192", lx: 262, ly: 292 }],
    ["kpi", "record", "has values", { key: true }],
    ["org", "record", "reports"],
    ["user", "org", "belongs to"],
    ["user", "kpi", "enters data for", { dash: true, d: "M760,222C760,320 330,300 232,438", lx: 560, ly: 318 }],
    ["period", "record", "opens window"],
    ["band", "record", "labels score", { dash: true, d: "M720,509C660,509 640,470 602,452", lx: 640, ly: 498 }],
    ["report", "org", "filed by", { d: "M760,78C760,110 640,120 602,160", lx: 664, ly: 112 }]
  ],

  flows: [
    { title: "One reporting cycle", steps: [
      { who: "Admin", title: "Build the framework", text: "Plan, policy areas, goals, KRAs and KPIs. Each level can be imported from Excel." },
      { who: "Admin", title: "Assign KPIs", text: "Each KPI is assigned to organizations and to the people who report it." },
      { who: "Admin", title: "Open an entry window", text: "A reporting period is opened for chosen organizations." },
      { who: "Ministry", title: "Enter targets and actuals", text: "Typed into the grid or uploaded as a spreadsheet." },
      { who: "Reviewer", title: "Verify", text: "Target and performance are approved or declined separately, with comments." },
      { who: "Ministry", title: "File the narrative report", text: "One report per quarter. The board shows who hasn't filed." },
      { who: "Everyone", title: "Read the results", text: "Scores roll up and are coloured by band, by organization or by policy area." }
    ] }
  ],

  roles: [
    { name: "Admin", text: "Builds the framework, manages users, opens entry periods." },
    { name: "Director", text: "Oversees an organization's reporting." },
    { name: "Manager", text: "Manages reporting within an organization." },
    { name: "User", text: "Enters data for assigned KPIs." },
    { name: "DPMES Analyst", text: "Reads dashboards and reports." }
  ],

  pages: [
    { group: "Analytics", name: "Organization performance", uses: ["org", "record", "band"], is: "Home dashboard: average score, band distribution and a ranked list of ministries for a chosen plan and period. Drill from an organization to goals, KRAs and KPIs.", view: ["Period and plan pickers", "Drill-down", "KPI overview panel"], change: [] },
    { group: "Analytics", name: "Policy area performance", uses: ["policy", "band"], is: "The same dashboard, grouped by policy area.", view: ["Policy area cards", "Drill-down"], change: [] },
    { group: "Framework", name: "Plans", uses: ["plan"], is: "Top of the hierarchy.", view: ["Plan list"], change: ["Add", "Edit", "Delete"] },
    { group: "Framework", name: "Policy areas", uses: ["policy"], is: "The plan's themes, each linking to its goals.", view: ["List", "Export"], change: ["Add", "Edit", "Delete", "Import from Excel"] },
    { group: "Framework", name: "Strategic goals", uses: ["goal"], is: "Goals per policy area, linking to their KRAs.", view: ["Filter by policy area", "Export"], change: ["Add", "Edit", "Delete", "Import from Excel"] },
    { group: "Framework", name: "Key result areas", uses: ["kra"], is: "KRAs per goal, linking to their KPIs.", view: ["Filter by goal", "Export"], change: ["Add", "Edit", "Delete", "Import from Excel"] },
    { group: "Framework", name: "KPI definitions", uses: ["kpi", "org", "user"], is: "The KPI catalogue, with tabs for indicators, organization assignments and user assignments.", view: ["Search and filters", "Export"], change: ["Add", "Edit", "Delete", "Assign organization", "Assign user", "Custom formula", "Excel imports"] },
    { group: "Framework", name: "KPI data entry", uses: ["record", "period"], is: "A grid of assigned KPIs by period. Data mode enters values; validation mode approves or declines them. Editable only while an entry window is open.", view: ["Filters", "Download spreadsheet", "Verification dialog"], change: ["Save", "Approve", "Decline", "Upload spreadsheet"] },
    { group: "Framework", name: "Organizational structure", uses: ["org"], is: "The organization tree, as cards or a tree.", view: ["Cards or tree", "Search"], change: ["Add unit", "Edit"] },
    { group: "Reporting", name: "Analytical reports", uses: ["report", "org"], is: "Which organizations have filed their narrative report for each year and quarter.", view: ["Filing grid", "Show who hasn't filed"], change: ["Upload or edit a report"] },
    { group: "Reporting", name: "Document repository", uses: ["report"], is: "Plans, quarterly reports and national reviews.", view: ["Filters", "View"], change: ["Add", "Edit", "Delete"] },
    { group: "Access", name: "User directory", uses: ["user"], is: "Users with role, module access and status. New users are invited by email.", view: ["Filters", "Search"], change: ["Invite", "Edit", "Activate or deactivate"] },
    { group: "Administration", name: "Score ranges", uses: ["band"], is: "The five colour bands used by every dashboard.", view: ["Band list"], change: ["Add", "Edit", "Delete"] },
    { group: "Administration", name: "Data entry schedule", uses: ["period"], is: "Entry windows that decide when data entry is open, and for whom.", view: ["Window list"], change: ["Add", "Edit", "Delete"] },
    { group: "Administration", name: "Indicator archive", uses: ["kpi"], is: "Retires indicators from a chosen year while keeping their history.", view: ["Filters"], change: ["Archive", "Restore"] },
    { group: "Administration", name: "Audit trail", uses: ["audit"], is: "Every create, update and delete, with who and when.", view: ["Filter by action", "Search"], change: [] }
  ],

  extras: [
    { title: "How scores are calculated", html: `
      <p class="lead">Scores start at the KPI and roll up as weighted averages. Made-up numbers:</p>
      <div class="scroll"><table class="num">
        <thead><tr><th>KPI</th><th>Target</th><th>Actual</th><th>Score</th><th>Weight</th><th>Weight × score</th></tr></thead>
        <tbody>
          <tr><td>KPI A</td><td>100</td><td>90</td><td>90</td><td>1.0</td><td>0.90</td></tr>
          <tr><td>KPI B</td><td>50</td><td>60</td><td>100</td><td>2.0</td><td>2.00</td></tr>
          <tr class="sum"><td>KRA</td><td></td><td></td><td></td><td>3.0</td><td>2.90</td></tr>
        </tbody></table></div>
      <p class="formula">KPI score = actual ÷ target × 100, capped at 100.<br>KRA score = Σ (weight × score) ÷ Σ weight = 2.90 ÷ 3.0 = 96.7.<br>Goals, policy areas and organizations repeat the same weighted average.</p>
      <div class="bands" role="img" aria-label="Score bands from 0 to 100">
        <span style="flex:50;background:var(--b-1)">Requires intervention<small>0 to 49.99</small></span>
        <span style="flex:15;background:var(--b-2)">Weak<small>50 to 64.99</small></span>
        <span style="flex:20;background:var(--b-3)">In progress<small>65 to 84.99</small></span>
        <span style="flex:10;background:var(--b-4)">On track<small>85+</small></span>
        <span style="flex:5;background:var(--b-5)" title="Achieved, 95 to 100"></span>
      </div>
      <p class="note">Bands only set the label and colour. A KPI with no performance yet is not scored and doesn't pull averages down.</p>` }
  ]
});
