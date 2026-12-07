/* Cross-system content: how the systems connect, and the big picture.
   Bridges are "system:entity" pairs: where a part of one system lives in another. */
window.ATLAS = window.ATLAS || { systems: [], bridges: [], overview: null };

ATLAS.bridges.push(
  ["classic:plan", "portal:mes", "becomes a level"],
  ["classic:policy", "portal:mes", "becomes a level"],
  ["classic:goal", "portal:mes", "becomes a level"],
  ["classic:kra", "portal:mes", "becomes a level"],
  ["classic:kpi", "portal:ind", "joins the registry"],
  ["timeseries:ind", "portal:ind", "joins the registry"],
  ["timeseries:top", "portal:tss", "becomes topics"],
  ["timeseries:cat", "portal:tss", "becomes nodes"],
  ["classic:record", "portal:mer", "same values, two-step approval"],
  ["timeseries:val", "portal:tsr", "same values, two gates"],
  ["classic:period", "portal:ep", "same purpose"],
  ["classic:report", "portal:rep", "adds templates and deadlines"],
  ["classic:report", "portal:doc", "shared repository"],
  ["timeseries:doc", "portal:doc", "shared repository"],
  ["classic:user", "portal:uoa", "one role becomes many"],
  ["timeseries:mgr", "portal:uoa", "becomes a scoped role"],
  ["timeseries:imp", "portal:uoa", "becomes a scoped role"],
  ["timeseries:adm", "portal:uoa", "becomes a scoped role"],
  ["classic:org", "portal:org", "extends down to woreda"],
  ["classic:audit", "portal:aud", "becomes the Auditor's view"],
  ["timeseries:aud", "portal:aud", "becomes the Auditor's view"],
  ["pimis:org", "portal:org", "same government tree"],
  ["pimis:user", "portal:uoa", "could share one login"],
  ["pimis:results", "portal:ind", "indicators could join the registry"],
  ["pimis:progress", "portal:mer", "progress could feed M&E"],
  ["pimis:report", "portal:rep", "reports could be shared"],
  ["timeseries:prj", "pimis:project", "same idea: a project list"]
);

ATLAS.overview = {
  order: ["classic", "portal", "timeseries", "pimis"],
  idea: {
    headline: "Define each indicator once, collect it where it happens, and trust it everywhere.",
    text: "A woreda enters its value. Its own validator checks it. The level above approves it. From then on the same number feeds the national scorecard and the national statistics, and can be shared with other institutions, without anyone retyping it."
  },
  beforeAfter: [
    ["The same indicator defined twice, in different ways", "One registry with versions and an approval workflow"],
    ["Two logins, two kinds of permission", "One login, with roles granted per organization"],
    ["Data collected at ministry level", "Data entered where it happens, down to the woreda"],
    ["One approve step, or none", "Validated by the source, approved by the parent"],
    ["Targets and statistics kept apart", "Both tracks on the same indicator"],
    ["Figures copied between systems by hand", "Shared through exchange and connectors"]
  ],
  tracks: [
    { system: "classic", title: "Performance tracking", asks: "Did we hit the plan?",
      steps: ["Indicator", "Place in M&E structure", "Assign to organization", "Open entry window", "Enter target and performance", "Validate in own organization", "Approve by parent", "Score and dashboard"] },
    { system: "timeseries", title: "Time tracking", asks: "What is the value, and how is it changing?",
      steps: ["Indicator", "Place in time-series structure", "Assign reporter", "Enter actual for each period", "Validate at source", "Publish as official", "Explore and share"] }
  ],
  levels: [
    ["Federal", "Sees and approves everything below it. Classic works at this level today."],
    ["Ministry", "Enters and validates its own data."],
    ["Region", "Time-Series data is already split into national and regional."],
    ["Zone", "Another level in the organization tree."],
    ["Woreda", "Where data starts. Some indicators already count woredas."]
  ],
  notCarried: ["Admas AI assistant", "Classic score bands", "PIMIS runs separately today; its links to the Portal are proposals"]
};
