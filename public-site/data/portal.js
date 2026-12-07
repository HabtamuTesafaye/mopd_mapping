/* National DPMES Portal: the merged platform (the hub). */
window.ATLAS = window.ATLAS || { systems: [], bridges: [], overview: null };

ATLAS.systems.push({
  id: "portal",
  name: "National Portal",
  hub: true,
  line: "--l-3",
  stack: "React app with a separate REST API",
  question: "One trusted source for both questions, from federal to woreda.",
  audience: "Every level of government",
  summary: "Merges the two older systems: one indicator catalogue, one organization tree, one login. Each indicator can be tracked against a target, over time, or both.",
  users: "Woredas, zones, regions and ministries enter and validate their own data. Parent organizations approve. Analysts and auditors read.",
  adds: "Versioned indicators with review, two-step validation, roles scoped per organization, data sharing between institutions, connectors and data-quality scores.",

  size: [1100, 690],
  entities: [
    { id: "usr", name: "User", sub: ["email, status"], x: 20, y: 20, w: 200, h: 58, kind: "role",
      is: "A person with one login.", does: "Can hold several roles, each at an organization." },
    { id: "uoa", name: "Role assignment", sub: ["user, role, organization", "scope: own org or whole subtree", "effective from and to"], x: 270, y: 20, w: 250, h: 88, key: true,
      is: "The grant that gives a person a role at one organization.",
      does: "Decides what the person sees and can do. A subtree scope lets a parent see everything below it." },
    { id: "rol", name: "Role", sub: ["20 roles"], x: 570, y: 20, w: 200, h: 58,
      is: "A named bundle of permissions, such as M&E Validator.", does: "Grants the permissions that unlock pages and actions." },
    { id: "prm", name: "Permission", sub: ["one action on one kind of data"], x: 820, y: 20, w: 250, h: 58,
      is: "The smallest unit of access.", does: "Shows or hides each sidebar item and allows each action." },
    { id: "org", name: "Organization", sub: ["tree, with directorates"], x: 270, y: 150, w: 250, h: 58,
      is: "A unit in the government tree, down to woreda.", does: "Anchors every role, record and report." },
    { id: "ind", name: "Indicator", sub: ["code, owner organization"], x: 20, y: 250, w: 200, h: 58,
      is: "The national catalogue entry for one measure.", does: "Has versions. The same indicator can be used in both tracks." },
    { id: "ver", name: "Indicator version", sub: ["formula, unit, dimensions", "draft, review, approved, active"], x: 270, y: 250, w: 250, h: 74, key: true,
      is: "One definition of an indicator.", does: "Goes through review and approval. Activating a version replaces the previous one." },
    { id: "tss", name: "Time-series structure", sub: ["levels and nodes"], x: 20, y: 380, w: 200, h: 58,
      is: "A taxonomy for statistics, such as the national time series.", does: "Arranges indicators into topics and nodes." },
    { id: "tsn", name: "Node indicator (time series)", sub: ["indicator placed in a node"], x: 290, y: 380, w: 230, h: 58,
      is: "An indicator placed in a time-series node.", does: "Is what values are recorded against." },
    { id: "tsr", name: "Time-series record", sub: ["actual value for a period", "draft, validated, official"], x: 570, y: 380, w: 250, h: 74, key: true,
      is: "One actual value for one period.", does: "Passes Gate 1 (validated at source) and Gate 2 (published as official)." },
    { id: "asg", name: "Reporting assignment", sub: ["which organization reports it"], x: 870, y: 380, w: 210, h: 58,
      is: "The link between an indicator and the organization that reports it.", does: "Fills each organization's My Reporting Tasks list." },
    { id: "mes", name: "M&E structure", sub: ["levels and nodes"], x: 20, y: 500, w: 200, h: 58,
      is: "A monitoring taxonomy, configurable instead of a fixed five levels.", does: "Holds the KPIs that are tracked against targets." },
    { id: "men", name: "Node indicator (M&E)", sub: ["KPI placed in a node"], x: 290, y: 500, w: 230, h: 58,
      is: "A KPI placed in a monitoring node.", does: "Is distributed to organizations for reporting." },
    { id: "mer", name: "Monitoring record", sub: ["target and performance", "entered, validated, approved"], x: 570, y: 500, w: 250, h: 74, key: true,
      is: "Target and performance for one node and period.", does: "Validated by the organization itself, then approved by the parent. Changes after approval need a revision request." },
    { id: "ep", name: "Entry period", sub: ["reporting window"], x: 870, y: 500, w: 210, h: 58,
      is: "A window when data can be entered.", does: "Opens and closes data entry per period type." },
    { id: "rep", name: "Performance report", sub: ["schedule and template"], x: 20, y: 610, w: 200, h: 58,
      is: "A narrative report due by a deadline.", does: "Prepared, validated internally, then accepted by the parent body." },
    { id: "doc", name: "Document", sub: ["versions, access level"], x: 290, y: 610, w: 230, h: 58,
      is: "A file in the shared repository.", does: "Moves from submitted to published." },
    { id: "ex", name: "Exchange share", sub: ["publish, approve, subscribe"], x: 570, y: 610, w: 250, h: 58,
      is: "A set of indicators one institution shares with others.", does: "Is published, approved by someone else, then received by subscribers." },
    { id: "aud", name: "Audit log", sub: ["every change"], x: 870, y: 610, w: 210, h: 58,
      is: "The full change history.", does: "Read by the Auditor role across an organization and everything below it." }
  ],
  links: [
    ["usr", "uoa", "has"], ["uoa", "rol", "grants"], ["rol", "prm", "bundles"], ["uoa", "org", "at"],
    ["ind", "ver", "versions"], ["ver", "tsn", "placed in"],
    ["ver", "men", "placed in", { d: "M270,300C244,300 244,490 300,498", lx: 250, ly: 354, anchor: "start" }],
    ["tss", "tsn", "holds"], ["tsn", "tsr", "values", { key: true }], ["asg", "tsr", "who reports", { lx: 845, ly: 372, anchor: "middle" }],
    ["mes", "men", "holds"], ["men", "mer", "values", { key: true }], ["ep", "mer", "opens window", { lx: 845, ly: 492, anchor: "middle" }],
    ["org", "asg", "reports", { dash: true, d: "M520,180C900,180 975,250 975,378", lx: 860, ly: 205 }],
    ["ex", "tsr", "shares", { dash: true, d: "M820,630C848,630 848,430 822,430", lx: 852, ly: 596, anchor: "start" }]
  ],

  flows: [
    { title: "Indicator registry", steps: [
      { who: "Registry manager", title: "Author", text: "Writes a version with formula, unit, dimensions and category." },
      { who: "Registry manager", title: "Submit", text: "Sends it for review. Never decides." },
      { who: "Reviewer", title: "Review", text: "Recommends it or sends it back with a note." },
      { who: "Approver", title: "Approve and activate", text: "The new version replaces the previous active one." },
      { who: "Approver", title: "Retire", text: "Deprecation and archiving are signed off too." }
    ] },
    { title: "Time-series (official statistics)", steps: [
      { who: "Taxonomy manager", title: "Build the structure", text: "Structures, levels and nodes; maps indicators and assigns who reports them." },
      { who: "Entry officer", title: "Enter actuals", text: "From My Reporting Tasks: save drafts and submit." },
      { who: "Data approver", title: "Gate 1: validate", text: "Marks values validated at source, or returns them with a note." },
      { who: "Owner", title: "Gate 2: publish", text: "Publishes the value as official. Currently switched off." },
      { who: "Analyst", title: "Read", text: "Analysts see official values; data quality is scored per source." }
    ] },
    { title: "Monitoring and evaluation (targets against performance)", steps: [
      { who: "M&E taxonomy manager", title: "Set up", text: "Builds the structure, distributes KPIs, sets the entry schedule and report templates." },
      { who: "M&E entry officer", title: "Enter", text: "Target and performance for each node while a window is open." },
      { who: "M&E validator", title: "Validate internally", text: "Checks the organization's own values and sends them for external review." },
      { who: "M&E approver", title: "Approve externally", text: "The overseeing organization approves or rejects." },
      { who: "Everyone", title: "Revise and report", text: "Approved values change only by revision request. Dashboards compare target with actual." }
    ] },
    { title: "Exchange and integration", steps: [
      { who: "Exchange admin", title: "Enrol", text: "Registers the institution and watches the connection." },
      { who: "Publisher", title: "Publish", text: "Chooses indicators to share and sets the terms." },
      { who: "Exchange approver", title: "Approve", text: "Can't be the person who asked." },
      { who: "Subscriber", title: "Receive", text: "Other institutions receive the values." },
      { who: "Org admin", title: "Connect systems", text: "Connectors with mappings, runs and a failed-items queue." }
    ] }
  ],

  roles: [
    { family: "Indicator registry", name: "Indicator Registry Manager", text: "Writes and maintains indicators, versions and formulas. Submits for review." },
    { family: "Indicator registry", name: "Indicator Reviewer", text: "Recommends or returns submitted definitions." },
    { family: "Indicator registry", name: "Indicator Approver", text: "Approves, activates, deprecates or archives versions." },
    { family: "Time-series", name: "Taxonomy Manager: Time Series", text: "Builds structures, maps indicators, assigns reporters. Never enters values." },
    { family: "Time-series", name: "Time-Series Data Entry Officer", text: "Enters and submits actual values." },
    { family: "Time-series", name: "Time-Series Data Approver", text: "Gate 1: validates or returns values. Keeps quality scores." },
    { family: "Time-series", name: "Time-Series Analyst", text: "Reads official values everywhere." },
    { family: "Time-series", name: "Time-Series Analyst (Internal)", text: "Also sees validated values before they're official." },
    { family: "Monitoring and evaluation", name: "Taxonomy Manager: M&E", text: "Builds structures, distributes KPIs, sets schedules and templates." },
    { family: "Monitoring and evaluation", name: "M&E Data Entry Officer", text: "Enters target and performance, prepares the report, files documents." },
    { family: "Monitoring and evaluation", name: "M&E Validator", text: "Checks own organization's entries and sends them on." },
    { family: "Monitoring and evaluation", name: "M&E Approver", text: "Approves records and reports from organizations below." },
    { family: "Monitoring and evaluation", name: "M&E Analyst", text: "Reads the registry, records and role catalogue." },
    { family: "Exchange", name: "Exchange Administrator", text: "Enrols the institution and watches the connection." },
    { family: "Exchange", name: "Exchange Publisher", text: "Chooses what to share and on what terms." },
    { family: "Exchange", name: "Exchange Approver", text: "Approves shares. Can't approve their own request." },
    { family: "Exchange", name: "Exchange Subscriber", text: "Receives what other institutions share." },
    { family: "Oversight", name: "Organization Administrator", text: "Runs an institution end to end: members, roles, data, reports, integration." },
    { family: "Oversight", name: "Auditor", text: "Read-only: audit trail, workflow history, access settings, data quality." },
    { family: "Oversight", name: "Base User", text: "Given to everyone: languages and the organization structure." }
  ],

  /* Who sees what. Keys match matrix columns. F = can act, V = view only. */
  matrix: [["base","Base"],["aud","Auditor"],["ana","Analysts"],["irm","Registry manager"],["irv","Reviewer, approver"],["tsf","TS taxonomy"],["tse","TS entry"],["tsv","TS approver"],["mef","M&E taxonomy"],["mee","M&E entry"],["mev","M&E validator"],["mep","M&E approver"],["ex","Exchange"],["oa","Org admin"]],

  pages: [
    { group: "Overview", name: "Command Center", uses: ["mer", "ep"], is: "Landing page: current fiscal quarter, whether a window is open, a performance snapshot and module cards.", view: ["Snapshot", "Notifications"], change: [], access: {base:"V",aud:"V",ana:"V",irm:"V",irv:"V",tsf:"V",tse:"V",tsv:"V",mef:"V",mee:"V",mev:"V",mep:"V",ex:"V",oa:"V"} },
    { group: "Data management", name: "Repository", uses: ["ind", "ver"], is: "The national indicator catalogue, as a list, grid or tree.", view: ["Filters", "Export"], change: ["Create indicator or version"], access: {aud:"V",ana:"V",irm:"F",irv:"V",tsf:"V",tse:"V",tsv:"V",mef:"V",mee:"V",mev:"V",mep:"V",oa:"F"} },
    { group: "Data management", name: "Workflow", uses: ["ver"], is: "Review queue for indicator versions.", view: ["Queue"], change: ["Review", "Approve or reject", "Activate", "Deprecate"], access: {irm:"V",irv:"F",oa:"F"} },
    { group: "Data management", name: "Institutional structure", uses: ["org"], is: "The organization tree, with directorates.", view: ["List, grid or tree"], change: ["Add or edit organizations"], access: {base:"V",aud:"V",ana:"V",irm:"V",irv:"V",tsf:"V",tse:"V",tsv:"V",mef:"V",mee:"V",mev:"V",mep:"V",ex:"V",oa:"F"} },
    { group: "Data management", name: "Taxonomy", uses: ["tss", "tsn", "mes", "men"], is: "Browse each structure without the data. One tab for time series, one for M&E.", view: ["Structure", "Indicator assignments"], change: ["Build structures, levels, nodes"], access: {aud:"V",ana:"V",tsf:"F",tse:"V",tsv:"V",mef:"F",oa:"F"} },
    { group: "Data management", name: "Metadata", uses: ["ver"], is: "Metadata sheets for indicators.", view: ["Sheets"], change: ["Edit metadata"], access: {irm:"F",tsf:"F",oa:"F"} },
    { group: "Data management", name: "Time-Series", uses: ["tsr", "asg"], is: "The value grid by year, plus My Reporting Tasks for your organization.", view: ["Grid"], change: ["Enter and submit (entry officer)", "Validate or return (approver)"], access: {aud:"V",ana:"V",tsf:"V",tse:"F",tsv:"F",oa:"F"} },
    { group: "Data management", name: "Data quality", uses: ["tsr"], is: "Quality scores per source and by period.", view: ["Scores"], change: ["Maintain scores"], access: {aud:"V",ana:"V",tsv:"F",oa:"F"} },
    { group: "Monitoring and evaluation", name: "Dashboard", uses: ["mer", "mes"], is: "Target against actual across the monitoring structure, plus a by-organization view.", view: ["Drill-down"], change: [], access: {aud:"V",ana:"V",mef:"V",mee:"V",mev:"V",mep:"V",oa:"V"} },
    { group: "Monitoring and evaluation", name: "KPI assignment", uses: ["men", "org"], is: "Distributes KPIs to organizations.", view: [], change: ["Assign KPIs"], access: {mef:"F",oa:"F"} },
    { group: "Monitoring and evaluation", name: "Data entry", uses: ["mer"], is: "Pick a node and enter target and performance.", view: [], change: ["Enter values", "Submit"], access: {mef:"F",mee:"F",oa:"F"} },
    { group: "Monitoring and evaluation", name: "Data entry schedule", uses: ["ep"], is: "Reporting windows by period type.", view: ["Windows"], change: ["Create or edit windows"], access: {mee:"V",mev:"V",mep:"V",mef:"F",oa:"F"} },
    { group: "Monitoring and evaluation", name: "Data validation", uses: ["mer"], is: "Select records, then validate, approve or reject.", view: [], change: ["Validate", "Approve or reject"], access: {mev:"F",mep:"F",oa:"F"} },
    { group: "Monitoring and evaluation", name: "Revision", uses: ["mer"], is: "Request changes to approved values, or grant and decline requests.", view: [], change: ["Request", "Grant or decline"], access: {mev:"F",mep:"F",oa:"F"} },
    { group: "Reporting", name: "Performance report", uses: ["rep"], is: "Reports created when a schedule deadline asks for one.", view: ["Reports", "Schedule"], change: ["Start or edit", "Validate", "Approve", "Templates and schedules"], access: {aud:"V",ana:"V",mef:"F",mee:"F",mev:"F",mep:"F",oa:"F"} },
    { group: "Reporting", name: "Document repository", uses: ["doc"], is: "Plans, reports and other files, submitted or published.", view: ["Filters"], change: ["Add", "New version", "Edit"], access: {aud:"V",ana:"V",mef:"F",mee:"F",mev:"V",mep:"V",oa:"F"} },
    { group: "Administration", name: "Users", uses: ["usr", "uoa"], is: "Invite users, assign roles per organization, send password resets.", view: ["Filters"], change: ["Invite", "Assign or revoke role"], access: {oa:"F"} },
    { group: "Administration", name: "Roles and permissions", uses: ["rol", "prm"], is: "The 20 roles and what each allows.", view: ["Role list"], change: ["Edit role permissions"], access: {aud:"V",ana:"V",oa:"F"} },
    { group: "Administration", name: "Integration", uses: ["ex"], is: "Connectors to other systems: mappings, runs, failed items.", view: [], change: ["Create, run or activate connectors"], access: {oa:"F"} },
    { group: "Administration", name: "Audit logs", uses: ["aud"], is: "Every change with who, what and when.", view: ["Log"], change: [], access: {aud:"V",oa:"V"} },
    { group: "Administration", name: "Exchange", uses: ["ex"], is: "Publish, approve and subscribe to shares between institutions.", view: ["Inbox", "Health"], change: ["Publish", "Approve", "Subscribe"], access: {ex:"F",oa:"F"} },
    { group: "Administration", name: "Settings", uses: [], is: "Instance settings, email, languages and notifications.", view: [], change: ["Change settings"], access: {oa:"F"} }
  ],
  extras: []
});
