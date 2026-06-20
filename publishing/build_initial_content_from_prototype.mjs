import fs from "node:fs";
import vm from "node:vm";

const sourceApp = "project_files/90_working/ad_hoc/2026-06-18_ripleyview_dashboard_prototype/app.js";
const outDir = "project_files/05_ripleyview_cockpit/content/current";

const app = fs.readFileSync(sourceApp, "utf8");
const dataCode = app.slice(0, app.indexOf("let activeView"));
const context = {};
vm.createContext(context);
vm.runInContext(`${dataCode}
result = { actions, closedCycleItems, team, patterns, northernStars, meetings, viewConfig };
`, context);

const { actions, closedCycleItems, team, patterns, northernStars, meetings, viewConfig } = context.result;

const lastUpdated = "2026-06-21";
const source = "18 Jun internal PCG retained Sally review and 17 Jun SCG PCG email-note-based review";
const sourceDate = "2026-06-18";
const updateType = "prototype_converted_baseline";
const defaultVisibility = "project_team";

function slug(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
}

function enrich(item, extra = {}) {
  return {
    ...item,
    source: item.source || source,
    source_date: item.source_date || sourceDate,
    confidence: item.confidence || "medium",
    visibility: item.visibility || defaultVisibility,
    update_type: item.update_type || updateType,
    last_updated: item.last_updated || lastUpdated,
    fact_or_interpretation: item.fact_or_interpretation || "interpretation",
    sensitive: item.sensitive ?? false,
    ...extra
  };
}

function writeJson(name, value) {
  fs.writeFileSync(`${outDir}/${name}`, `${JSON.stringify(value, null, 2)}\n`);
}

fs.mkdirSync(outDir, { recursive: true });

writeJson("manifest.json", {
  schema_version: "1.0.0",
  release_tag: "v1-prototype-converted-baseline",
  release_status: "prototype_converted_baseline_ready_for_preview",
  project: "Ripley View",
  product: "RipleyView Project Cockpit",
  source_date: sourceDate,
  last_updated: lastUpdated,
  update_type: updateType,
  content_files: {
    cover: "./cover.json",
    meta: "./meta.json",
    command_view: "./command_view.json",
    northern_stars: "./northern_stars.json",
    sally_read: "./sally_read.json",
    pressure_queue: "./pressure_queue.json",
    control_lanes: "./control_lanes.json",
    proof_ledger: "./proof_ledger.json",
    meeting_intelligence: "./meeting_intelligence.json",
    team_read: "./team_read.json"
  }
});

writeJson("cover.json", {
  schema_version: "1.0.0",
  section: "cover",
  update_type: updateType,
  source: "Lei approved cover copy, 20 Jun 2026",
  source_date: "2026-06-20",
  visibility: defaultVisibility,
  kicker: "A note before the cockpit,",
  title: "If people could see what I see, the project would move differently.",
  body: [
    "Most development projects do not suffer from lack of effort.",
    "They suffer from fragmentation.",
    "The team is deep in the heat: consultants, authority responses, civil sequencing, funding conditions, promises, proof and follow-ups. Capital partners sit further back, focused on time, return, risk and the next major milestone.",
    "Both views matter. But unless they meet inside one clear project picture, confusion compounds into delay, duplicated effort, lost accountability and value leakage.",
    "The RipleyView Project Cockpit is my first live-project deployment of principal-led project intelligence.",
    "It sits above the trackers, registers, emails, spreadsheets and project-control documents.",
    "Those tools hold information.",
    "This cockpit holds the hierarchy."
  ],
  hierarchy: [
    "What matters now.",
    "Why it matters.",
    "Where the blockage sits.",
    "Who is carrying it.",
    "Which action deserves pressure first.",
    "What the week has revealed.",
    "What the project is starting to tell us."
  ],
  body_after_hierarchy: [
    "AI and large language models now make it possible for a project to accumulate memory across its full life: meetings, emails, actions, decisions, risks, commitments, performance patterns and nuance that would otherwise disappear between systems, people and time.",
    "At the centre of this cockpit is Virtual Sally, my proprietary executive-level project assistant.",
    "She is not here to replace judgement.",
    "She is here to preserve it, organise it and make it compound.",
    "The purpose is better project command: less dependency on one person's head, less drift between teams, more precise pressure on what matters, and a clearer bridge between operational depth and capital confidence.",
    "A development project should not become less intelligent as it becomes more complex.",
    "It should become more intelligent because of what it has lived through.",
    "This cockpit keeps that intelligence visible."
  ],
  signoff: {
    name: "Lei",
    label: "Ripley View"
  },
  login_heading: "Team Login",
  button_label: "Enter Cockpit",
  sensitive: false,
  last_updated: lastUpdated,
  fact_or_interpretation: "strategic_judgement"
});

writeJson("meta.json", {
  schema_version: "1.0.0",
  project: "Ripley View",
  product: "RipleyView Project Cockpit",
  mantra: "If people could see what I see, the project would move differently.",
  release_tag: "v1-prototype-converted-baseline",
  release_status: "prototype_converted_baseline_ready_for_preview",
  source_layer: {
    label: "Internal PCG",
    date: "18 Jun 2026",
    note: "Sally retained project read"
  },
  current_dashboard_date: "18 Jun 2026",
  view_config: viewConfig,
  counts: {
    closed_cycle: 4
  }
});

writeJson("command_view.json", {
  schema_version: "1.0.0",
  section: "command_view",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: defaultVisibility,
  current_project_read: {
    kicker: "Current project read",
    title: "Better rhythm. Still exposed where proof is missing.",
    body: "The strongest movement from 18 June was behavioural: the team used Sally's tracker as the baseline instead of relying on memory. The risk is now more precise: Dean, Golding, Craig, bank securities and koala interpretation cannot safely leave the cockpit until the project holds proof.",
    operating_questions: ["Movement", "Priority", "Blockage", "Proof"]
  },
  control_status: {
    kicker: "Control status",
    title: "Live pressure this cycle",
    metric_labels: {
      critical: "Red items requiring pressure",
      evidence_due: "Proof records still missing",
      northern_stars: "Northern Stars visible"
    },
    body: "The cockpit is healthy only when pressure, proof and strategic consequence stay visible at the same time."
  },
  north_star_signal: {
    kicker: "North Star signal",
    title: "Stage 3 unlocks revenue. Stages 4-8 unlocks construction momentum. Refinance and equity restructure protect the capital runway.",
    body: "The cockpit shows what moved in the latest PCG cycle; the Northern Star keeps the team clear on whether that movement is actually advancing revenue, construction readiness, capital runway or project value.",
    action_label: "Open Northern Star"
  },
  pressure_summary: {
    kicker: "Executive pressure points",
    title: "What needs pressure before the next cycle",
    body: "The top red items are not here because they are noisy. They are here because unresolved proof or silence can slow settlement, construction readiness, securities control or environmental certainty.",
    limit: 3
  },
  team_focus: {
    kicker: "Team focus",
    title: "Who carries the next control move"
  },
  recursive_pattern: {
    kicker: "Recursive pattern",
    title: "What Virtual Sally is watching",
    limit: 3
  }
});

writeJson("northern_stars.json", {
  schema_version: "1.0.0",
  section: "northern_stars",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: defaultVisibility,
  primer: {
    kicker: "RipleyView vocabulary",
    title: "Project Northern Star",
    body: "A Northern Star is the strategic milestone layer above the task list. Tasks can all move in a week and still not move the project; the Northern Star keeps the team focused on the winning milestones that change revenue, cost, cashflow, risk and development optionality.",
    philosophy_tags: ["Strategic risk", "Strategic opportunity", "Revenue needle", "Cost reduction", "Cashflow optimisation"],
    side_title: "Tasks move the week.",
    side_body: "Northern Stars move the project.",
    lane_tags: ["Revenue", "Construction", "Capital", "Structure"]
  },
  detail_heading: {
    kicker: "Unlock map",
    title: "What Must Become True",
    body: "Each star expands into the strategic context, live pressure and sub-milestones that must become true before the project can claim the unlock. This is not the task register; it is the developer lens that tells the register what matters."
  },
  read_layer: {
    how_to_read: {
      kicker: "How to read this layer",
      title: "The cockpit reports motion. The North Star explains consequence.",
      body: "Pressure items should be judged by whether they move Stage 3 settlement, Stages 4-8 construction readiness, the balance-land finance runway or the equity restructure. A week can be busy without moving a star. This layer keeps strategic risk, strategic opportunity and the revenue needle visible."
    },
    current_hierarchy: {
      kicker: "Current hierarchy",
      title: "Revenue first, construction next, capital runway and capital structure always visible.",
      items: [
        { title: "Near-term unlock", body: "Stage 3 settlement net of Stage 3B." },
        { title: "Next delivery front", body: "Stages 4-8 construction readiness, with Fisher Road inside that pathway." },
        { title: "Capital runway", body: "Balance-land refinance documents, CPs and cash buffer for pre-construction costs." },
        { title: "Capital structure", body: "Equity restructure to stop fixed-income liquidity bleed before stage settlements." }
      ]
    }
  },
  items: northernStars.map((star) => enrich(star, {
    id: slug(star.label),
    fact_or_interpretation: "strategic_judgement"
  }))
});

writeJson("sally_read.json", {
  schema_version: "1.0.0",
  section: "sally_read",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: defaultVisibility,
  diagnosis: {
    kicker: "Virtual Sally's current read",
    title: "The tracker has landed. Now it has to bite.",
    body: "Virtual Sally is the cockpit's compounding project memory: an extension of Lei's judgement trained through meetings, emails, task patterns, people performance, strengths, weaknesses and project nuance. Her current read is encouraging but sharp: the tracker landed, the team used it, and the next lift is to turn Dean, Golding, Craig, bank guarantees and koala fencing into receipts, dates or escalation paths."
  },
  warning: {
    kicker: "Live pressure point",
    title: "Zoltan must be supported, not overloaded.",
    body: "He sees the red list, but Dean, Golding, Craig, Andrew, ACS and lot calculations cannot all remain personal chasing. The fix is a daily close-out rhythm with evidence, blocker and escalation status.",
    sensitive: true,
    visibility: "project_team"
  },
  briefing_strip: [
    { label: "What changed", title: "Tracker became the meeting baseline.", body: "This is the morale win: the team can see progress and stop relying on Lei's memory." },
    { label: "This week's test", title: "No red item returns as still chasing.", body: "Each one needs a receipt: document, response, meeting date, or escalation path." },
    { label: "Sally's stance", title: "Preserve judgement. Tighten the proof.", body: "The team is not short of effort. Sally's job is to keep the nuance visible and force close-out evidence." }
  ]
});

writeJson("pressure_queue.json", {
  schema_version: "1.0.0",
  section: "pressure_queue",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: defaultVisibility,
  heading: {
    kicker: "Pressure queue",
    title_template: "{count} Items Where Waiting Becomes Expensive",
    intro: "The Pressure Queue is not the full task list. It is where delay starts costing control: the items that need a document, written answer, meeting date, decision or escalation path before they can stop consuming leadership attention."
  },
  summary: [
    { label: "Leadership read", value: "Pressure belongs where silence can cost the project." },
    { label: "Control test", value: "Every red item needs proof, date or escalation path." },
    { label: "Capital lens", value: "These are the items that protect settlement, readiness and runway." }
  ],
  items: actions.map((action) => enrich(action, {
    title: action.workstream,
    evidence_required: action.evidence,
    related_northern_star: null,
    related_task: action.id,
    related_meeting: action.source
  }))
});

const lanes = [...new Set(actions.map((action) => action.lane))].map((lane) => {
  const laneActions = actions.filter((action) => action.lane === lane);
  const lead = laneActions.find((action) => action.status === "Critical") || laneActions[0];
  const status = laneActions.some((action) => action.status === "Critical")
    ? "Critical"
    : laneActions.some((action) => action.status === "High")
      ? "High"
      : laneActions.some((action) => action.status === "Open")
        ? "Open"
        : "Monitor";
  return enrich({
    id: slug(lane),
    lane,
    status,
    current_blocker: lead.blocker,
    next_proof: lead.evidence,
    owner_focus: [...new Set(laneActions.map((action) => action.owner))].join(", "),
    related_tasks: laneActions.map((action) => action.id)
  });
});

writeJson("control_lanes.json", {
  schema_version: "1.0.0",
  section: "control_lanes",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: defaultVisibility,
  heading: {
    kicker: "Control philosophy",
    title: "Control Lanes show how pressure moves through the machine.",
    intro: "A development project is not one task list. It is a set of connected lanes: plan sealing, contractor control, securities, environmental, access, authority alignment and design dependencies. This view shows which lane is carrying pressure, who must move, what is blocking momentum and what proof makes the lane safer."
  },
  summary: [
    { label: "Live lanes", value_template: "{count} operating lanes currently carrying pressure." },
    { label: "Most exposed", value_source: "most_exposed_lane" },
    { label: "Control test", value: "Each lane must name its blocker, owner focus and next proof." }
  ],
  items: lanes
});

writeJson("proof_ledger.json", {
  schema_version: "1.0.0",
  section: "proof_ledger",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: defaultVisibility,
  heading: {
    kicker: "Proof ledger",
    title_template: "{count} Proof Items Before Anything Leaves The Cockpit",
    intro: "The Proof Ledger is the discipline layer. It protects the project from false progress by naming the document, confirmation, authority position, meeting invite or written answer required before a live item can be treated as controlled."
  },
  summary: [
    { label: "Proof records", value_template: "{count} items still need controlled evidence." },
    { label: "False-progress guard", value: "An update is not closed until the receipt exists." },
    { label: "Capital read", value: "This is the proof layer behind confidence, timing and risk." }
  ],
  records: actions.filter((action) => action.evidence && action.status !== "Monitor").map((action) => enrich({
    id: `proof_${action.id.toLowerCase()}`,
    record_needed: action.workstream,
    evidence_required: action.evidence,
    owner: action.owner,
    due: action.due,
    why_it_matters: action.escalation,
    status: action.status,
    related_task: action.id,
    related_meeting: action.source
  }))
});

writeJson("meeting_intelligence.json", {
  schema_version: "1.0.0",
  section: "meeting_intelligence",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: defaultVisibility,
  heading: {
    kicker: "Source layer",
    title: "Meetings matter because of what they reveal.",
    intro: "This is the cockpit's source layer. It shows which conversations updated the project read, what changed, what closed, what pattern repeated and what must not come back soft in the next cycle."
  },
  summary: [
    { label: "Latest source", value: "Internal PCG, retained by Sally on 18 Jun 2026." },
    { label: "Meeting value", value: "The meeting matters only if it changes control behaviour." },
    { label: "Next cycle test", value: "No soft return on red items, blockers or proof gaps." }
  ],
  meetings: meetings.map((meeting, index) => enrich({
    id: `meeting_${index + 1}`,
    ...meeting,
    source: meeting.title,
    source_date: meeting.date
  }, { fact_or_interpretation: "fact" })),
  closed_cycle_items: closedCycleItems.map(([title, body], index) => enrich({
    id: `closed_${index + 1}`,
    title,
    body
  }, { fact_or_interpretation: "fact" })),
  closed_cycle_heading: {
    kicker: "Closed / materially closed",
    title: "This cycle's movement"
  },
  next_meeting_test: {
    kicker: "Next meeting test",
    title: "What should not come back soft",
    items: [
      "Dean schedule must be a document, not an expectation.",
      "Golding tender questions must be decision-ready before the meeting.",
      "BG control must show scans held, scans missing and swap pathway.",
      "Koala fencing must have one written interpretation and trigger note."
    ]
  }
});

writeJson("team_read.json", {
  schema_version: "1.0.0",
  section: "team_read",
  update_type: updateType,
  source,
  source_date: sourceDate,
  visibility: "project_team",
  heading: {
    kicker: "Team read",
    title: "Who To Back. What To Tighten."
  },
  people: team.map((person) => enrich(person, {
    id: slug(person.name),
    sensitive: true
  })),
  patterns: patterns.map((pattern, index) => enrich({
    id: `pattern_${index + 1}`,
    ...pattern
  })),
  recommended_actions: {
    kicker: "Recommended team actions",
    title: "What changes the next meeting",
    items: [
      "Run one daily red-item close-out pulse until the next PCG.",
      "Do not meet Golding until the tender review, NAP timing and traffic-permit questions are in one control note.",
      "Split BG control into four boxes: scans held, missing scans, Westpac one-visit swap, reduction-letter pathway.",
      "Ask John for decision packs: what is needed, who owes it, what decision it unlocks, and what is blocked if late.",
      "Move any red item returning without proof into exception control, not normal follow-up."
    ]
  }
});

fs.writeFileSync(`${outDir}/release_notes.md`, `# Release Notes - v1-prototype-converted-baseline

Status: prototype_converted_baseline_ready_for_preview.

This version converts the approved RipleyView cockpit prototype into a modular,
content-based cockpit structure and prepares it for controlled GitHub and Vercel
Preview publishing.

It is not a weekly snapshot update and it is not a fresh Sally project
intelligence refresh.

## Source Basis

- Approved prototype content based on ${source}.
- No fresh Sally project intelligence refresh was performed for this release.

## Scott / Sally Challenge Outcome

This release does not include a fresh Sally project intelligence refresh. The
Scott/Sally challenge loop will apply to future weekly, post-meeting and ad hoc
cockpit updates.

## Release Control

- Lei approval required before GitHub commit, Vercel Preview or live
  publication.
- No live deployment has occurred.
`);
