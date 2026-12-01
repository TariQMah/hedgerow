# ADR 0049: The roadmap is issues and an org Project

## Status

Accepted. Replaces the part of [ADR 0017](0017-retire-spec-kit.md) that kept
planned work in `docs/roadmap.md`.

## Context

`docs/roadmap.md` had grown to almost 800 lines, and the data repository's
`ROADMAP.md` to more than 350. Each mixed four things: the plan, design notes,
a long history of finished work, and a backlog of ideas. Meanwhile the app had
two open issues, so a visitor saw nothing to pick up. Lines in a file cannot
be assigned, commented on, labelled `good first issue`, or closed by the pull
request that does them. And now that both repositories belong to the
hedgerow-garden organization, one view can span them.

## Decision

1. **Work is issues,** in the repository whose code changes. Each has a type
   (Bug, Feature, or Task, set for the organization) and `area:` labels.
   `good first issue` and `help wanted` mark work for newcomers.
2. **The roadmap is the org Project
   [Hedgerow roadmap](https://github.com/orgs/hedgerow-garden/projects/1).**
   Its Horizon field orders work across both repositories: Now (a handful),
   Next, and Later. It does not hold dates. Milestones mark what a release
   is committed to.
3. **A feature that waits on data** has the data issue as a sub-issue, so it
   shows what it waits for.
4. **Ideas noticed while working** become issues right away, with
   `needs triage`, and are listed under "Noticed" in the pull request
   (`AGENTS.md`). New issues from anyone start in triage too. Triage gives an
   issue a horizon, or closes it as not planned.
5. **`docs/roadmap.md` and the data repository's `ROADMAP.md` are removed.**
   Every unfinished item became an issue. What was not backlog moved: the
   goals to the README, decisions to ADRs (most were there already), and the
   data sources and schema notes to the data repository's README and
   CONTRIBUTING. Finished work is in the changelogs, the ADRs, and git
   history.

## Consequences

- Contributors find work through the board, labels, and the Contribute page
  instead of reading two long files.
- The Project's built-in workflows (auto-add from both repositories, closed
  issues to Done) are set in its settings, not in this repository.
- Agents open issues as they work. Those are public at once, which is why
  they start in triage.
- Earlier ADRs mention "roadmap steps". Those refer to the removed file,
  which git history keeps.
