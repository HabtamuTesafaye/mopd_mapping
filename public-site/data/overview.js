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
  ["analytics:values", "timeseries:val", "reads live"]
);

ATLAS.overview = {
  order: ["classic", "portal", "timeseries", "analytics", "pimis"],
  idea: {
    headline: "Define each indicator once, collect it where it happens, and trust it everywhere.",
    text: "A woreda enters its value. Its own validator checks it. The level above approves it. From then on the same number feeds the national scorecard and the national statistics, and can be shared with other institutions, without anyone retyping it."
  },
  beforeAfter: [
    ["The same indicator defined twice, in different ways", "One registry with versions and an approval workflow"],
    ["Two logins, two kinds of permission", "One login, with roles granted per organization"],
    ["Data collected at ministry level", "Data entered where it happens, down to the woreda"],
    ["One approve step, or none", "Validated by the source, approved by the parent"],
    ["Scoring in one system, long statistical history in another", "Both tracks on the same indicator"],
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
  performance: {
    headline: "Today the two kinds of data share an indicator, an organization and a period. No calculation between them was found.",
    lead: "This section describes what was observed in the systems today. The ideas at the end are separate: they are proposals, not how it works now.",
    keys: [
      ["Same indicator", "One entry in the registry, used by both tracks."],
      ["Same organization", "The owner and the reporter are the same organization tree."],
      ["Same period", "Both tracks record values by year, quarter or month."]
    ],
    sides: [
      { title: "Time-series record", text: "The actual value for a period. It is validated, then published as official. Values roll up from child organizations to their parent, and a roll-up needs an endorsement. No target and no score." },
      { title: "Monitoring record", text: "A target and a performance value for a period. The organization validates it, the parent approves it, and the dashboards compare target with actual. This is where scores and bands come from." }
    ],
    calc: [
      { system: "classic", status: "Confirmed", text: "Score is actual divided by target times 100, capped at 100, for indicators where higher is better. Goal, policy area and organization scores are weighted averages of the scores below. A band gives the label and colour." },
      { system: "portal", status: "Seen, formula not confirmed", text: "Each period shows a target, a performance value and a Performance % with a status and colour bands. The percentage is returned by the server, so the rule could not be checked." },
      { system: "timeseries", status: "Seen", text: "Stores a target next to each value, but no score or band was seen." }
    ],
    observed: [
      "The monitoring screens show Target, Performance and Performance % for each period, with a status and colour bands.",
      "Performance % is returned by the server. The screens only display it, so the formula could not be checked.",
      "None of the monitoring screens refer to time-series records or to a source record, so no automatic link was found in them.",
      "On the indicator page, a Time-Series tab and a Monitoring tab sit side by side for the same indicator. They are two views, not one feeding the other.",
      "One indicator seen has its source type set to Manual entry, which means its value is typed."
    ],
    checks: [
      "Pick one indicator that sits in both tracks, then one organization and one period.",
      "Compare the monitoring performance with the official time-series value. If they differ, they are separate copies.",
      "Open the monitoring performance field. If someone can type it, it is not read from the time series.",
      "Check the indicator's source type. Manual entry means typed. Derived or Integration means calculated or pulled."
    ],
    ideasNote: "These came from discussion. They describe what could be done and are not how the systems work today.",
    needs: [
      ["A target", "For the same indicator, organization and period. The monitoring record already has one."],
      ["One actual value", "Entered once and validated once. The monitoring performance should read the official time-series value instead of being typed again."],
      ["A scoring rule", "Whether higher or lower is better, a cap, a weight and the bands."]
    ],
    cautions: [
      "A national statistic is not one ministry's result. Score an organization only on indicators it owns or reports, and keep national statistics as context.",
      "Data quality scores in the time-series track measure how well an organization reports (complete, on time, consistent). They do not measure results."
    ],
    evidence: {
      lead: "Organizations enter their own target and performance, so a monitoring record is self-reported. Official time-series values can act as a check on it. They should support the entered figure, not silently replace it.",
      works: [
        "Same indicator, same organization and same period.",
        "Same unit and the same way of counting (period, cumulative or net change).",
        "The time-series value is official, meaning it was validated at its source."
      ],
      limits: [
        "National statistics that many organizations influence, such as growth rates.",
        "Indicators that exist in only one of the two tracks.",
        "Values that arrive later than the performance report."
      ],
      rule: "Show the official value next to the entered performance when the parent organization approves. Flag a difference above an agreed tolerance and ask for a note. Keep the entered value as the one that is scored unless the approver changes it.",
      independence: "Time-series values are validated at their source before they become official. Monitoring values are validated by the organization and approved by the parent. Whether the time-series check is independent of the reporter was not confirmed."
    },
    unknown: [
      "Whether the server itself fills monitoring performance from time-series values. A link inside the server would not show in the screens.",
      "The score formula for indicators where lower is better.",
      "How child organizations roll up into a parent, and with which weights.",
      "The Portal's own M&E scoring rule."
    ]
  },
  connections: {
    lead: "Only links that were seen in the systems themselves are listed. Similar subject matter is not a link.",
    items: [
      { from: "analytics", to: "timeseries", status: "Live, read only", text: "15 of the 27 ready-made dashboards fetch indicator values from the Time-Series site each time they open. Nothing flows back." },
      { from: "analytics", status: "Not found", text: "No dashboard reads from DPMES Classic, the National Portal or PIMIS. Two dashboards and the assistant use a separate data hub server that was not identified." },
      { from: "pimis", status: "Not found", text: "No link to the other systems. None of the Time-Series site's major projects was found in PIMIS, and they share no code or identifier." }
    ]
  },
  notCarried: ["Admas AI assistant", "Classic score bands", "Time-Series projects"],
  standalone: "PIMIS stands alone. No link to the other three systems was found: it has its own login, organizations, roles and indicators."
};
