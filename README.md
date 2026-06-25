# RipleyView Cockpit

This folder contains the durable v1 operating spine for the RipleyView virtual
cockpit.

The cockpit is a read-only, source-backed project command layer. It is not a
replacement for Slack, spreadsheets, consultant registers, trackers, formal
project-control documents or meeting records.

Core mantra:

> If people could see what I see, the project would move differently.

## Operating Roles

- **Sally Sharp** is the project intelligence source of truth.
- **Scott** is the cockpit product manager, publisher, release controller and
  design guardian.

Scott must ask Sally for a Cockpit Update Pack before updating content.

Scott and Sally must run the challenge protocol before a draft snapshot becomes
release-ready.

## Folder Structure

```text
app/
  Static cockpit app.

content/current/
  Approved local current content loaded by the app.

content/drafts/
  Working draft snapshots before Lei approval.

content/snapshots/
  Archived historical releases.

content/schemas/
  Lightweight content model references.

sources/
  Sally update packs, Lei overrides and meeting extracts used to support
  content changes.

publishing/
  Release-control workflow, changelog and deploy checklist.
```

## v1 Rules

- Read-only cockpit.
- No database.
- No editing interface.
- Run through local HTTP or server hosting. Do not open `app/index.html`
  directly through `file://`, because the cockpit loads modular JSON content
  through the manifest.
- Required logos, fonts and images are packaged inside `app/assets/` so the
  cockpit folder is self-contained for preview deployment.
- No direct live publishing without Lei's approval.
- No silent overwrite of current content.
- No content update from Scott's memory alone.
