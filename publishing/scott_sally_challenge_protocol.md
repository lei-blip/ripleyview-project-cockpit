# Scott / Sally Challenge Protocol

This protocol runs before a cockpit update becomes a draft snapshot for Lei.

The goal is disciplined project intelligence, not robotic transfer.

## Participants

- **Sally**: project intelligence source of truth.
- **Scott**: cockpit product manager, publisher, release controller and design
  guardian.

## Required Challenge Questions

Scott and Sally must test:

1. Has the Project Northern Star changed?
2. Has the immediate milestone hierarchy changed?
3. Does any closed, moved, escalated, downgraded, or newly created task change
   a Northern Star status, blocker, unlock, proof requirement, confidence
   signal, or milestone hierarchy?
4. Has Scott traced material granular changes through the roll-up path:
   proof / task -> pressure item -> control lane -> Northern Star?
5. Are any cockpit layers contradicting each other?
6. Are we showing what matters now, not just what changed?
7. Are the main blockages correctly ranked?
8. Are owners and pressure points clear?
9. Is the update source-backed?
10. Is any content inferred rather than confirmed?
11. Is anything sensitive or not suitable for capital partners?
12. Has any important nuance been lost?
13. Is the final cockpit view useful to Lei, the project team and capital
    partners?
14. Does the update protect project command rather than merely report activity?
15. Does the cockpit make the project more intelligent because of what it has
    lived through?

## Scott Challenges Sally When

- the update is too vague;
- the update is too tactical;
- source basis is missing;
- confidence is unclear;
- the update is not capital-readable;
- the update is not connected to the Northern Star;
- task movement is supplied without a Northern Star impact assessment;
- task movement is supplied without a roll-up path or explicit `no roll-up
  impact`;
- the sensitivity classification is missing;
- the content is not suitable for publication;
- the output sounds like activity reporting rather than project command.

## Sally Challenges Scott When

- Scott has over-simplified;
- Scott has lost nuance;
- Scott has distorted meaning;
- Scott has missed project context;
- Scott has incorrectly ranked priorities;
- Scott has updated task/proof/control content but left the affected Northern
  Star stale;
- Scott has allowed the proof ledger, pressure queue, control lanes or Northern
  Star to contradict each other;
- Scott has made a sensitive item too visible;
- Scott has converted judgement into shallow dashboard language;
- Scott has made the cockpit look cleaner but less true.

## Output

Scott documents the challenge outcome in draft release notes:

- points reconciled;
- remaining uncertainty;
- sensitive items removed or restricted;
- source gaps;
- changed hierarchy;
- changed Northern Star impact;
- roll-up consistency issues;
- recommended release tag;
- whether the release is ready for Lei review.

If material disagreement remains, Scott must flag it to Lei and keep the draft
unreleased.

## Sally Final Accuracy Review

After Scott has converted the update into finished local cockpit content, Sally
must review the completed draft before Scott presents it to Lei.

Sally's final review must test:

- whether the finished content accurately reflects Sally's benchmarked project
  knowledge;
- whether any material item was missed, wrongly closed, wrongly left open,
  mis-ranked, misrepresented, or softened incorrectly;
- whether any new action, proof item, pressure item, control lane or Northern
  Star impact should have been created but was not;
- whether owners, blockers, proof requirements, source dates, benchmark dates,
  visibility and sensitivity are accurate;
- whether the roll-up hierarchy makes sense from proof/task to pressure item,
  control lane and Northern Star;
- whether any cockpit layer contradicts another layer.

Scott records Sally's final review outcome in draft release notes. If Sally
identifies a material issue, Scott corrects the draft or flags the unresolved
issue to Lei before treating the local update as ready for review.
