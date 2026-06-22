# Sally Cockpit Update Pack Format

Sally provides the project intelligence source pack before Scott updates the
cockpit.

Scott must not update the cockpit from memory alone.

## Header

- `update_type`: `weekly_snapshot`, `post_meeting`, or `ad_hoc_command`
- `source_period`
- `source_date`
- `source_event_date`: the meeting, email, Lei update, or evidence date that
  produced the information
- `sally_benchmark_date`: the date Sally reviewed and accepted the information
  into her current project knowledge
- `draft_prepared_date`: optional; completed by Scott when preparing a cockpit
  draft
- `published_date`: optional; completed only when an approved release is
  published
- `prepared_by`: Sally Sharp
- `prepared_for`: Scott
- `confidence`
- `source_basis`
- `limitations`

The benchmark date must only move when Sally has completed a knowledge sync.
If Scott changes design, layout, copy, deployment status or release notes
without new Sally knowledge, the cockpit must keep the prior Sally benchmark
date.

## 1. Current Project Read

What is Sally's current read of the project?

Include:

- current project sentence;
- what changed since the last cockpit snapshot;
- what matters now;
- what remains exposed;
- what Lei should not lose sight of.

Separate:

- confirmed facts;
- interpretations;
- strategic judgement;
- uncertainty.

## 2. Project Northern Star Movement

For each current Northern Star:

- has it changed?
- current status;
- current unlock;
- current blocker;
- proof that moves confidence;
- sub-milestones banked;
- sub-milestones chasing;
- sub-milestones to watch;
- whether a new Northern Star should be proposed.

Sally must flag if the immediate milestone hierarchy has changed.

Sally must also run a task-to-Northern-Star impact check. If any action,
pressure item, proof item, control lane or team update is closed, moved,
escalated, downgraded, or newly created, Sally must state whether it affects a
current Northern Star. If it does, Sally must specify the exact Northern Star
field Scott should revisit: status, current unlock, blocker, proof that moves
confidence, sub-milestones banked, sub-milestones chasing, sub-milestones to
watch, confidence signal, or immediate milestone hierarchy.

Sally should provide a roll-up path for every material granular item:

> proof / task -> pressure item -> control lane -> Northern Star

If a granular item does not roll up into a pressure item, control lane, or
Northern Star, Sally should say `no roll-up impact` so Scott does not infer one.
If it does roll up, Sally should identify what higher layer needs to change and
why.

## 3. Pressure Queue

List items where waiting becomes expensive.

For each item:

- id;
- title / workstream;
- owner;
- due date or test date;
- blocker;
- close-out evidence;
- escalation trigger;
- source;
- source date;
- confidence;
- visibility;
- roll-up path from proof / task to pressure item, control lane and Northern
  Star where applicable;
- related Northern Star;
- Northern Star impact: none, status change, blocker change, proof change,
  confidence change, milestone hierarchy change, or new Northern Star candidate;
- sensitivity.

## 4. Control Lanes

Summarise which operating lanes are carrying pressure.

For each lane:

- lane name;
- status;
- leading blocker;
- owner focus;
- proof that makes the lane safer;
- related pressure items;
- related proof / task records where this lane pressure originates;
- related Northern Star;
- Northern Star impact, if lane movement changes strategic status or
  confidence.

## 5. Proof Ledger

List proof items required before something can leave the cockpit.

For each proof item:

- record needed;
- owner;
- due / test date;
- why it matters;
- status;
- related task;
- related meeting;
- roll-up path to pressure item, control lane and Northern Star, or `no
  roll-up impact`;
- related Northern Star impact, if the proof closes, unlocks, escalates, or
  changes a strategic milestone;
- visibility;
- sensitivity.

## 6. Meeting Intelligence

List the source meetings / source notes that updated the cockpit.

For each source:

- date;
- title;
- type;
- summary;
- risk / watch item;
- whether source is transcript-based, email-note-based, Lei update, or
  inferred from multiple sources.

## 7. Team Read

Sally should separate:

- confirmed performance facts;
- meeting observations;
- inferred patterns;
- team-performance observations;
- strategic judgement;
- sensitive internal commentary;
- capital-partner-readable summary;
- items not suitable for broader visibility.

For each person where relevant:

- what is working;
- pattern to tighten;
- next move that raises control;
- visibility;
- sensitivity.

## 8. Visibility Review

Classify content into:

- `lei_only`
- `project_team`
- `capital_partner`
- `public_demo`

Sally should flag anything that is not suitable for capital partners.

## 9. Uncertainty And Verification

List:

- facts requiring verification;
- wording requiring confirmation;
- owner ambiguity;
- source gaps;
- items that should not be externally relied on yet.

## 10. Sally Challenge To Scott

Before Scott drafts the cockpit, Sally should state:

- what nuance must not be lost;
- what would be dangerous to over-simplify;
- what should stay private;
- what must be connected back to the Northern Star;
- what generic dashboard language should be avoided.
