/* DPMES Analytics: dashboards, an AI-written economic brief and a global indicator monitor.
   It mostly reads data that other systems hold. */
window.ATLAS = window.ATLAS || { systems: [], bridges: [], overview: null };

ATLAS.systems.push({
  id: "analytics",
  name: "DPMES Analytics",
  line: "--l-5",
  stack: "React app with its own data service",
  question: "What do the numbers say about the economy, and what is moving it?",
  audience: "MoPD leadership and analysts",
  summary: "Shows ready-made dashboards of national indicators, 65 world economic indicators and an AI-written economic news brief. Most dashboards read their values from the Time-Series site. It was not seen collecting data itself.",
  users: "People with an account. The roles seen are superuser and admin.",
  gaps: "About a third of the ready-made dashboards (10 of 27) carry their numbers inside the page, so they don't update by themselves. No dashboard reads from DPMES Classic, the National Portal or PIMIS.",

  size: [1000, 520],
  entities: [
    { id: "user", name: "User", sub: ["roles seen: superuser, admin"], x: 20, y: 20, w: 240, h: 58, kind: "role",
      is: "A person with an account.",
      does: "Builds, shares and organizes dashboards. Admins manage users." },
    { id: "collection", name: "Collection", sub: ["6 themed groups"], x: 380, y: 20, w: 240, h: 58,
      is: "A group that dashboards are filed under, such as Macro-Economic Watch or Social Sector.",
      does: "Lets people browse dashboards by theme. The groups mirror the Time-Series topics." },
    { id: "global", name: "Global indicator", sub: ["65 across 13 categories"], x: 740, y: 20, w: 240, h: 58,
      is: "A world economic indicator such as growth, inflation, currencies, energy or metals.",
      does: "Is shown one dashboard per category on the Global Economic Monitor. 48 have live data. Where the data comes from was not identified." },
    { id: "intelligence", name: "Economic brief", sub: ["daily, weekly or monthly"], x: 20, y: 150, w: 240, h: 58,
      is: "A summary of economic and geopolitical news written by AI.",
      does: "Appears on the Overview page and can be regenerated on request." },
    { id: "dashboard", name: "Dashboard", sub: ["26 ready-made pages listed", "plus ones built from widgets"], x: 380, y: 150, w: 240, h: 76, key: true,
      is: "A page of charts and figures about one theme, such as inflation, exports, energy or tourism.",
      does: "Most ready-made dashboards fetch their values from the Time-Series site each time they open. Some carry figures inside the page." },
    { id: "assistant", name: "Assistant chat", sub: ["asks about the indicator catalogue"], x: 740, y: 150, w: 240, h: 58, dash: true,
      is: "A chat box that answers questions about indicators, exports and trends.",
      does: "Can also generate a dashboard. It connects to a separate data hub server." },
    { id: "news", name: "News item", sub: ["source, category, sentiment"], x: 20, y: 280, w: 240, h: 58,
      is: "One news story gathered from many outlets and organizations.",
      does: "Is tagged by category and sentiment, then used to write the economic brief." },
    { id: "widget", name: "Widget", sub: ["a chart or figure on a dashboard"], x: 380, y: 280, w: 240, h: 58,
      is: "One chart or figure placed on a dashboard that a user built.",
      does: "Is arranged on the page by the dashboard's layout." },
    { id: "hub", name: "Data hub server", sub: ["separate server, role not confirmed"], x: 740, y: 280, w: 240, h: 58, dash: true,
      is: "A separate server used by the assistant chat and by two dashboards (indicator details and revenue figures).",
      does: "What system sits behind it was not identified." },
    { id: "values", name: "Live indicator values", sub: ["read from the Time-Series site"], x: 20, y: 410, w: 240, h: 58, key: true,
      is: "Monthly or yearly values fetched from the Time-Series site's indicator service.",
      does: "Feed 15 of the 27 ready-made dashboards. The dashboard's footer names the Time-Series site as a source." }
  ],
  links: [
    ["user", "dashboard", "builds and shares"],
    ["collection", "dashboard", "groups"],
    ["dashboard", "widget", "shows"],
    ["dashboard", "values", "reads live", { key: true }],
    ["dashboard", "hub", "2 dashboards read", { dash: true, lx: 640, ly: 262, anchor: "start" }],
    ["assistant", "dashboard", "can generate", { lx: 680, ly: 160, anchor: "middle" }],
    ["assistant", "hub", "chat connection", { dash: true }],
    ["intelligence", "news", "summarises"]
  ],

  flows: [
    { title: "How a ready-made dashboard gets its numbers", steps: [
      { who: "Developer or analyst", title: "Build the page", text: "A ready-made dashboard is a single HTML page filed under a collection." },
      { who: "Viewer", title: "Open it", text: "It opens inside the Analytics screen, next to an assistant chat box." },
      { who: "The page", title: "Ask the Time-Series site", text: "15 of 27 pages request indicator values, by name or by number, each time they open." },
      { who: "The page", title: "Draw the charts", text: "Monthly or yearly values become charts and figures, with a source line." },
      { who: "The page", title: "Or use its own figures", text: "About 10 pages have numbers written into them and don't change until someone edits the page." }
    ] },
    { title: "How the economic brief is made", steps: [
      { who: "Editor", title: "Sync", text: "Stories are gathered from many news outlets, institutions and relief organizations." },
      { who: "System", title: "Tag", text: "Each story gets a category (governance, trade, inflation and so on) and a sentiment." },
      { who: "System", title: "Summarise", text: "AI writes a daily, weekly or monthly brief." },
      { who: "Everyone", title: "Read", text: "The brief shows on the Overview page. All stories are on Updates and News." }
    ] }
  ],

  roles: [
    { name: "Superuser", text: "A role shown on the Users page. What it can do beyond that was not checked." },
    { name: "Admin", text: "A role shown on the Users page. What it can do beyond that was not checked." }
  ],

  pages: [
    { group: "Home", name: "Overview", uses: ["dashboard", "intelligence", "collection"], is: "A workspace summary: how many dashboards, collections and widgets exist, the AI-written economic brief, market indicators and recent dashboards.", view: ["Counts", "Brief (daily, weekly, monthly)", "Recent dashboards"], change: ["Generate a summary", "New dashboard", "Generate with AI"] },
    { group: "Home", name: "Updates and News", uses: ["news", "intelligence"], is: "The Economic Intelligence Center: AI-summarised Ethiopian and international news that can move the economy, filtered by category, sentiment and source.", view: ["Latest news", "Filters"], change: ["Sync"] },
    { group: "Home", name: "Global Economic Monitor", uses: ["global"], is: "65 world indicators in 13 categories, one dashboard per category, 48 of them with live data.", view: ["Category dashboards"], change: ["Sync"] },
    { group: "Dashboards", name: "Dashboards", uses: ["dashboard", "collection", "widget"], is: "Browse the 26 ready-made dashboards and any that users built, by collection or colour. Create a new one or generate one with AI.", view: ["Search", "Filter by collection and colour", "Trash"], change: ["New dashboard", "Generate with AI", "Move to trash"] },
    { group: "Dashboards", name: "A ready-made dashboard", uses: ["dashboard", "values", "hub", "assistant"], is: "A page of charts about one theme. Most read their values live from the Time-Series site.", view: ["Charts and figures", "Assistant chat"], change: [] },
    { group: "Dashboards", name: "Collections", uses: ["collection"], is: "The themed groups dashboards are filed under. Not opened.", view: [], change: [] },
    { group: "Administration", name: "Users", uses: ["user"], is: "The people with access and their roles.", view: ["User list"], change: ["Add user"] },
    { group: "Administration", name: "How to use and Settings", uses: [], is: "Help and settings pages. Not opened.", view: [], change: [] }
  ],

  extras: [
    { title: "Where the ready-made dashboards get their numbers", html: `
      <p class="lead">Counted from the 27 ready-made dashboard pages found in the app. The Dashboards screen lists 26 of them.</p>
      <div class="scroll"><table>
        <thead><tr><th>Source</th><th>Dashboards</th><th>What it means</th></tr></thead>
        <tbody>
          <tr><td>Time-Series site, read live</td><td>15</td><td>Values update whenever the Time-Series data changes.</td></tr>
          <tr><td>A separate data hub server</td><td>2</td><td>Indicator details and revenue figures. What sits behind it was not identified.</td></tr>
          <tr><td>Figures inside the page</td><td>10</td><td>Do not update by themselves.</td></tr>
        </tbody></table></div>
      <p class="note">One dashboard also reads national ID statistics from the government's ID service. No dashboard reads from DPMES Classic, the National Portal or PIMIS.</p>` }
  ]
});
