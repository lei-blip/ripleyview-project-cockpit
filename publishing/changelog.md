# RipleyView Cockpit Changelog

## 2026-06-21 - v1-prototype-converted-baseline

Status: prototype_converted_baseline_ready_for_preview, not deployed.

Changes:

- Created Scott Cockpit Product Manager role context.
- Created RipleyView Cockpit product / operating context.
- Created modular file-based cockpit structure.
- Created Sally Cockpit Update Pack format.
- Created Scott / Sally Challenge Protocol.
- Created publishing SOP and deploy checklist.
- Began conversion from ad hoc prototype to durable read-only cockpit app.
- Added commit-scope rule distinguishing full Ripley View project commits from
  virtual cockpit version-control commits and cockpit-only server pushes.
- Removed substantive fallback copy from the static app shell so the approved
  cockpit content is loaded from modular content files.
- Added a file-protocol guard so the cockpit clearly requires local HTTP or
  server hosting.
- Packaged required fonts, logos and image assets inside the cockpit app folder
  for safer Vercel Preview packaging.
- Marked the release as a prototype-converted baseline, not a fresh Sally update.

Release status:

- Ready for Lei review before cockpit-only GitHub staging and Vercel Preview.
- Not committed, pushed or deployed.
- Not published.
