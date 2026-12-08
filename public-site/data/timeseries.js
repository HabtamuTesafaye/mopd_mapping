/* Time-Series site: national statistics over time. */
window.ATLAS = window.ATLAS || { systems: [], bridges: [], overview: null };

ATLAS.systems.push({
  id: "timeseries",
  name: "Time-Series",
  line: "--l-2",
  stack: "Django pages with jQuery",
  question: "What are the numbers, and how are they changing?",
  audience: "Statisticians and analysts",
  summary: "Keeps a long history of national statistics (economy, sectors, flagship programmes) by year, quarter and month, so trends can be explored, exported and asked about.",
  users: "Data importers uploading figures, category managers approving them, analysts using the explorer.",
  gaps: "Stores a target next to each value, but nothing seen turns it into a score or a band, so it can't say how a result ranks. Access is by category, not by organization. Its indicators overlap with Classic's KPIs.",

  size: [960, 500],
  entities: [
    { id: "top", name: "Topic", sub: ["16 pillars, e.g. Green Legacy"], x: 20, y: 20, w: 250, h: 58,
      is: "A strategic pillar such as Green Legacy or the National Wheat Program.",
      does: "Groups categories and gives the explorer its first filter." },
    { id: "aud", name: "Audit log", sub: ["changes to indicators and values"], x: 340, y: 20, w: 240, h: 58,
      is: "A history of every create, update and delete, with field-level changes.",
      does: "Shows who changed which indicator or value, by user type and model." },
    { id: "adm", name: "Administrator", sub: ["topics, categories, indicators, users"], x: 640, y: 20, w: 290, h: 58, kind: "role",
      is: "The person who runs the site.",
      does: "Builds the catalogue and creates Category Managers." },
    { id: "cat", name: "Category", sub: ["sector, national or regional"], x: 20, y: 140, w: 250, h: 58,
      is: "A sector or theme inside a topic, often split into national and regional.",
      does: "Groups indicators and decides which manager reviews them." },
    { id: "mgr", name: "Category Manager", sub: ["assigned categories and projects"], x: 640, y: 140, w: 290, h: 58, kind: "role",
      is: "A reviewer responsible for some categories and projects.",
      does: "Approves or declines importers' uploads and proposed indicators." },
    { id: "ind", name: "Indicator", sub: ["code, title in English and Amharic", "frequency, unit, data type", "parent: another indicator"], x: 20, y: 260, w: 250, h: 90, key: true,
      is: "A statistic tracked over time.",
      does: "Must be verified before it can receive data. Can have sub-indicators." },
    { id: "val", name: "Values", sub: ["annual, quarterly, monthly data", "weekly and daily in the explorer", "submission: pending, then approved"], x: 340, y: 260, w: 240, h: 90, key: true,
      is: "The numbers for each indicator and period.",
      does: "Arrive as uploaded submissions and count only once a manager approves them." },
    { id: "imp", name: "Data Importer", sub: ["uploads files, proposes indicators"], x: 640, y: 260, w: 290, h: 58, kind: "role",
      is: "The person who brings data in.",
      does: "Uses the Importer Dashboard: picks a verified indicator, fills the template, uploads, previews and submits." },
    { id: "doc", name: "Document", sub: ["topic, category, type, status"], x: 20, y: 420, w: 250, h: 58,
      is: "A file in the archive, titled in English and Amharic.",
      does: "Is tagged by topic and category so it can be found with the data." },
    { id: "kpirec", name: "KPI record", sub: ["same model name as Classic"], x: 340, y: 420, w: 240, h: 58, dash: true,
      is: "A model with the same name as Classic's value record.",
      does: "Evidence that the two older sites share a codebase." },
    { id: "prj", name: "Project", sub: ["3 groups: energy, roads, irrigation", "17 named major projects"], x: 640, y: 400, w: 290, h: 76,
      is: "Three project groups (energy, roads, irrigation) with named major projects under them.",
      does: "Each project has a typed-in record: investment amount, location, start and end dates, beneficiaries, plan, performance and percentage for two progress measures (they look like physical and financial), and major challenges. Overlaps in purpose with PIMIS project records, but no link to PIMIS was found. Not seen in the portal yet." }
  ],
  links: [
    ["top", "cat", "1 to many"], ["cat", "ind", "1 to many"], ["ind", "val", "1 to many", { key: true }],
    ["adm", "mgr", "creates"], ["mgr", "cat", "assigned to"],
    ["mgr", "prj", "assigned to", { d: "M930,169C958,169 958,437 932,437", lx: 940, ly: 372, anchor: "end" }],
    ["mgr", "imp", "approves uploads"], ["imp", "val", "uploads", { key: true }],
    ["doc", "cat", "tagged with", { d: "M20,449C4,449 4,169 18,169", lx: 26, ly: 392, anchor: "start" }]
  ],

  flows: [
    { title: "Set-up", steps: [
      { who: "Administrator", title: "Build the catalogue", text: "Topics, categories and indicators." },
      { who: "Importer", title: "Propose indicators", text: "A proposal goes to the Category Manager. Only verified indicators can receive data." },
      { who: "Administrator", title: "Assign managers", text: "Each manager gets categories and projects, and reviews only those." }
    ] },
    { title: "Data entry", steps: [
      { who: "Importer", title: "Pick", text: "A category, then a verified indicator. Single mode is one indicator; multiple mode is several in one file." },
      { who: "Importer", title: "Fill the template", text: "Download the sample template for that type of data." },
      { who: "Importer", title: "Upload and preview", text: "The system reads and checks the file and shows what it found. Nothing is saved yet." },
      { who: "Importer", title: "Submit", text: "Each indicator becomes a pending submission." },
      { who: "Manager", title: "Approve or decline", text: "The reviewer is recorded with the decision." },
      { who: "Everyone", title: "See it", text: "Approved values show in the explorer, indicator pages and overview charts." }
    ] }
  ],

  roles: [
    { name: "Administrator", text: "Runs the site: catalogue, users and managers." },
    { name: "Category Manager", text: "Approves uploads and proposed indicators for assigned categories." },
    { name: "Data Importer", text: "Uploads values and proposes indicators." }
  ],

  pages: [
    { group: "Platform", name: "Overview", uses: ["ind", "val", "cat"], is: "Analytics hub: indicator totals, verification rate, data sources, structure, monthly entry trend and recent activity.", view: ["Summary tiles", "Charts", "Recent activity"], change: [] },
    { group: "Platform", name: "Data explorer", uses: ["top", "cat", "ind", "val"], is: "Pick topics, categories and indicators (each choice narrows the next), choose a frequency and get a table of values. Each row links to the indicator page.", view: ["Cascading filters", "Frequency switch", "Export to Excel"], change: [] },
    { group: "Platform", name: "Indicator page", uses: ["ind", "val"], is: "One indicator's values by year, quarter, month or week, with target, performance and a verified flag.", view: ["Values by period"], change: [] },
    { group: "Platform", name: "Admas AI", uses: ["val"], is: "A chat assistant for asking questions about the data.", view: ["Chat"], change: [] },
    { group: "Data assets", name: "Topics", uses: ["top"], is: "The 16 strategic pillars as picture cards.", view: ["Topic cards"], change: [] },
    { group: "Data assets", name: "Categories", uses: ["cat"], is: "Category registry by topic, with indicator counts and links.", view: ["Filter by topic"], change: [] },
    { group: "Data assets", name: "Indicators", uses: ["ind"], is: "Indicator registry: code, title, unit and category.", view: ["Filters"], change: ["Add indicator", "Edit"] },
    { group: "Data entry", name: "Importer dashboard", uses: ["imp", "ind", "val"], is: "Where data enters. Only the Data Importer role sees it: upload files, preview, submit, propose indicators and follow submissions.", view: ["My submissions"], change: ["Upload and submit values", "Propose an indicator"] },
    { group: "Workflow", name: "Projects", uses: ["prj"], is: "Three project groups with their major projects. Opening one shows a record: investment, location, dates, plan and performance for two progress measures, and major challenges.", view: ["Project list", "Project record"], change: ["Add", "Edit", "Save a project record"] },
    { group: "Workflow", name: "File archive", uses: ["doc"], is: "Documents with English and Amharic titles, topic, category, type and status. Empty when checked. Documents are tagged by topic and category, not by project.", view: ["Filter by topic"], change: ["Add", "Edit", "Delete"] },
    { group: "Governance", name: "User management", uses: ["mgr", "adm"], is: "Category Managers and the categories and projects each covers.", view: ["Staff directory"], change: ["Add a manager", "Edit"] },
    { group: "Governance", name: "Audit log", uses: ["aud"], is: "Changes by importers and managers, filterable by action, user type and model.", view: ["Filters"], change: [] }
  ],
  extras: []
});
