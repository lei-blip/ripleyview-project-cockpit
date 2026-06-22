# RipleyView Cockpit Update SOP

This SOP governs weekly, post-meeting and ad hoc command updates.

## Update Types

### Weekly Snapshot Update

Standard update after regular weekly project meetings.

### Post-Meeting Update

Used after a material meeting where Sally has new meeting intelligence that
should refresh the cockpit.

### Ad Hoc Command Update

Used when Lei believes something important has moved and asks Scott to check
with Sally and update the cockpit accordingly.

## Benchmark Date Rule

The cockpit's user-facing information date is the Sally knowledge benchmark
date, not the date Scott edits, commits, deploys, previews, or publishes the
app.

Scott must extract and record the benchmark date from the latest synchronised
knowledge source each time Sally performs a knowledge sync. A sync can be:

- a weekly PCG review and post-PCG Sally update;
- an SCG or other material meeting review;
- a Lei-triggered between-meeting update;
- source-backed evidence reviewed and accepted by Sally.

If no new Sally knowledge sync has occurred, Scott must leave the prior
benchmark date intact even if design, code, release notes, deployment status or
publication date changes.

Every update must distinguish:

- source event date;
- Sally benchmark date;
- Scott draft prepared date;
- published / promoted date, if any.

Preferred cockpit wording:

> Information benchmarked against Sally's project knowledge on <date>.

## Workflow

1. Lei instructs Scott to update the cockpit.
2. Scott loads:
   - `PROJECT_CONTEXT.md`
   - `MANAGEMENT_CONTEXT.md`
   - `EXECUTIVE_PROJECT_ASSISTANT_CONTEXT.md`
   - `RIPLEYVIEW_COCKPIT_CONTEXT.md`
   - `SCOTT_COCKPIT_PRODUCT_MANAGER_CONTEXT.md`
3. Scott asks Sally for the relevant Cockpit Update Pack.
4. Scott extracts the Sally benchmark date, source event date, source basis and
   visibility limits from Sally's pack before preparing any draft content.
5. Scott runs a task-to-Northern-Star impact check: every closed, moved,
   escalated, downgraded or new pressure/proof/control item must either state
   `no Northern Star impact` or identify the Northern Star status, blocker,
   unlock, proof, confidence signal or milestone hierarchy that must change.
6. Scott builds a roll-up map for material items:
   `proof / task -> pressure item -> control lane -> Northern Star`. Each
   material granular item must either have a stated roll-up path or be marked
   `no roll-up impact`.
7. Scott creates a dated draft folder under `content/drafts/`.
8. Scott converts Sally's intelligence into section content files.
9. Scott runs the Scott / Sally challenge protocol.
10. Scott updates draft release notes, including benchmark date, source basis,
   source limitations and any unresolved verification questions.
11. Scott compares the draft snapshot against `content/current/`.
12. Scott runs local QA, including a hierarchy consistency check that verifies
    no proof/task item, pressure item, control lane or Northern Star contradicts
    its linked roll-up layer.
13. Scott invites Sally to review the finished local draft for accuracy,
    omissions, misrepresentation, owner/proof/status errors, visibility errors,
    missing new items and hierarchy contradictions.
14. Scott corrects any Sally-identified issue, reruns the relevant roll-up /
    hierarchy checks, and records Sally's final review outcome in the draft
    release notes. If an issue cannot be reconciled, Scott flags it to Lei
    before presenting the update as ready.
15. Before any approved draft replaces `content/current/`, Scott archives the
    existing current content by running:
    `node publishing/archive_current_snapshot.mjs --reason="Before <release_tag>"`
    If `node` is not available on the shell path, use the Codex bundled Node.js
    executable from the workspace dependency output.
16. Scott verifies the archived copy exists under `content/snapshots/` and
    includes the full previous `content/current/` package.
17. Scott then promotes the approved draft into `content/current/`.
18. Scott presents Lei with:
    - what changed;
    - why it changed;
    - the roll-up impact from granular proof / task items through pressure,
      control lane and Northern Star layers;
    - which Northern Star statuses, blockers, proof signals or confidence
      signals changed;
    - source basis;
    - Sally benchmark date;
    - source event dates;
    - draft prepared date;
    - proposed published date, if relevant;
    - what remains uncertain;
    - what is capital-partner-visible;
    - what is project-team-only;
    - what is Lei-only;
    - Sally's final accuracy review outcome;
    - files changed;
    - snapshot archived before overwrite;
    - commit scope: full Ripley View project or virtual cockpit only;
    - recommended release tag.
19. Lei approves the local version.
20. Scott commits to GitHub with a clear version tag using the approved scope.
21. Scott pushes to staging / preview.
22. Lei reviews staging / preview if required.
23. Scott pushes live only after approval.
24. Scott updates changelog and confirms the previous current snapshot remains
    archived.

## Rules

- Do not update from Scott's memory alone.
- Do not change the cockpit benchmark date unless Sally has performed a new
  knowledge sync.
- Do not confuse source event date, Sally benchmark date, draft date and
  published date.
- Do not update a task, pressure item, control lane or proof item without
  checking whether the related Northern Star also needs to change.
- Do not leave a Northern Star stale when an underlying proof item or blocker
  has closed, escalated or materially changed.
- Do not treat proof ledger, pressure queue, control lanes and Northern Star as
  independent sections. They are a hierarchy and must remain consistent.
- Do not claim strategic movement in a Northern Star unless the supporting
  proof/task layer explains why.
- Do not present a cockpit update as locally ready for Lei review until Sally
  has reviewed the finished draft for accuracy, omissions, misrepresentation,
  visibility and hierarchy consistency.
- Do not silently overwrite `content/current/`.
- Do not overwrite `content/current/` unless the previous current content has
  first been copied into `content/snapshots/<date>_<release_tag>/`.
- Do not edit archived snapshots to make them look current. If a task later
  closes, close it in `content/current/` and preserve the older snapshot as the
  historical state that existed at that time.
- Do not publish directly from conversation.
- Do not skip version control.
- Do not deploy without release notes.
- Do not expose sensitive internal content without visibility review.
- Do not mix commit scopes. A full Ripley View project commit may include
  Sally project files and broader project artefacts. A virtual cockpit
  version-control commit must include cockpit-related items only.
- Do not push unrelated project files to the cockpit server. Server pushes for
  the cockpit are cockpit-only unless Lei expressly approves a broader
  full-project push.
