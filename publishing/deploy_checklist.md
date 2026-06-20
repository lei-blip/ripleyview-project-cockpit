# RipleyView Cockpit Deploy Checklist

Use this before staging, preview or live publication.

## Content Checks

- [ ] Sally Update Pack exists.
- [ ] Draft release notes exist.
- [ ] Scott / Sally challenge outcome is documented.
- [ ] Source date is visible.
- [ ] Update type is recorded.
- [ ] No important item lacks source basis.
- [ ] Inferred content is labelled.
- [ ] Sensitive content has visibility metadata.
- [ ] Capital-partner-visible content is suitable for capital partners.
- [ ] Lei-only content is not accidentally visible.

## Product Checks

- [ ] Command View shows what matters now.
- [ ] Project Northern Star hierarchy is current.
- [ ] Pressure Queue is ranked by project consequence.
- [ ] Proof Ledger names evidence, not vague progress.
- [ ] Meeting Intelligence shows source movement.
- [ ] Copy is not generic dashboard language.
- [ ] The cockpit still feels private, premium and principal-led.

## Technical Checks

- [ ] App loads all section files from `content/current/`.
- [ ] No hard-coded project content remains in `app.js`.
- [ ] Desktop layout checked.
- [ ] Tablet layout checked.
- [ ] Mobile layout checked.
- [ ] No horizontal overflow.
- [ ] Login gate still works for v1.
- [ ] No console errors.

## Release Checks

- [ ] Lei has approved local draft.
- [ ] Commit scope confirmed: full Ripley View project or virtual cockpit only.
- [ ] Git commit prepared.
- [ ] Release tag selected.
- [ ] Staging / preview approved if required.
- [ ] Live deployment approved.
- [ ] Cockpit server push includes only cockpit-related files unless Lei has
      approved a broader full-project push.
- [ ] Changelog updated.
- [ ] Snapshot archived.
