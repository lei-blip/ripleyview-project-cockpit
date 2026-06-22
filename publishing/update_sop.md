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

## Workflow

1. Lei instructs Scott to update the cockpit.
2. Scott loads:
   - `PROJECT_CONTEXT.md`
   - `MANAGEMENT_CONTEXT.md`
   - `EXECUTIVE_PROJECT_ASSISTANT_CONTEXT.md`
   - `RIPLEYVIEW_COCKPIT_CONTEXT.md`
   - `SCOTT_COCKPIT_PRODUCT_MANAGER_CONTEXT.md`
3. Scott asks Sally for the relevant Cockpit Update Pack.
4. Scott creates a dated draft folder under `content/drafts/`.
5. Scott converts Sally's intelligence into section content files.
6. Scott runs the Scott / Sally challenge protocol.
7. Scott updates draft release notes.
8. Scott compares the draft snapshot against `content/current/`.
9. Scott runs local QA.
10. Before any approved draft replaces `content/current/`, Scott archives the
    existing current content by running:
    `node publishing/archive_current_snapshot.mjs --reason="Before <release_tag>"`
    If `node` is not available on the shell path, use the Codex bundled Node.js
    executable from the workspace dependency output.
11. Scott verifies the archived copy exists under `content/snapshots/` and
    includes the full previous `content/current/` package.
12. Scott then promotes the approved draft into `content/current/`.
13. Scott presents Lei with:
    - what changed;
    - why it changed;
    - source basis;
    - what remains uncertain;
    - what is capital-partner-visible;
    - what is project-team-only;
    - what is Lei-only;
    - files changed;
    - snapshot archived before overwrite;
    - commit scope: full Ripley View project or virtual cockpit only;
    - recommended release tag.
14. Lei approves the local version.
15. Scott commits to GitHub with a clear version tag using the approved scope.
16. Scott pushes to staging / preview.
17. Lei reviews staging / preview if required.
18. Scott pushes live only after approval.
19. Scott updates changelog and confirms the previous current snapshot remains
    archived.

## Rules

- Do not update from Scott's memory alone.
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
