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
10. Scott presents Lei with:
    - what changed;
    - why it changed;
    - source basis;
    - what remains uncertain;
    - what is capital-partner-visible;
    - what is project-team-only;
    - what is Lei-only;
    - files changed;
    - commit scope: full Ripley View project or virtual cockpit only;
    - recommended release tag.
11. Lei approves the local version.
12. Scott commits to GitHub with a clear version tag using the approved scope.
13. Scott pushes to staging / preview.
14. Lei reviews staging / preview if required.
15. Scott pushes live only after approval.
16. Scott updates changelog and archives the snapshot.

## Rules

- Do not update from Scott's memory alone.
- Do not silently overwrite `content/current/`.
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
