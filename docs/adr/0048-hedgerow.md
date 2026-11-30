# ADR 0048: Hedgerow, and the move to the hedgerow-garden organization

## Status

Accepted. The first part, accepting catalogs from both repositories, is in
this change. The repository moves and the rename follow.

## Context

"Open Garden" is hard to find. Searches for it return the UK's open-garden
events, the `open-garden` GitHub organization is an unrelated project, and
the matching domains are taken. The name also suggests a layout tool. This
app plans and maintains a garden from extension research, with permaculture
sensibilities. There are no users yet, so a rename costs little now.

The project lives under a personal account. An organization gives it a home
that contributors and maintainers can share, and it can outlive any one
account.

One thing holds the move up. The app verifies each plant catalog's build
provenance, and it only accepts a catalog signed by the data repository's
release workflow, named by owner and repository
(`libs/plant-provider/src/lib/catalog-attestation.ts`). A catalog released
after the data repository moves is signed under the new name. Installs that
only know the old name would reject it.

## Decision

1. **The name is Hedgerow**, always with the descriptor "Garden planner
   guided by extension research" where the name alone would not say what
   the app does. A hedgerow is a mixed, layered, long-lived planting that
   feeds wildlife, which is the kind of garden the app helps with.
2. **The organization is `hedgerow-garden`.** The app repository becomes
   `hedgerow-garden/hedgerow` and the data repository
   `hedgerow-garden/hedgerow-data`.
3. **Catalogs from either repository are accepted.** The catalog signer
   allows `thedude459/open-garden-data` and `hedgerow-garden/hedgerow-data`,
   each only through `release.yml` as before. The old name stays accepted, so
   the catalogs installs already hold still verify.
4. **The order of the move:**
   1. Release the app with step 3 in it.
   2. Transfer the app repository, then rename it and everything in it
      (UI, docs, `@open-garden/*` packages, image names, links).
   3. Transfer the data repository and rename it in the same sitting. No
      data release is cut between the transfer and the rename, because a
      release under `hedgerow-garden/open-garden-data` would match neither
      signer.
5. **The mark** is the seedling in a harvest basket (`docs/design-system.md`).
   It does not depend on the name, so it changes first.

## Consequences

- An install on the release from step 4.1, or any later one, accepts data
  released from the new home. An install older than that has to upgrade the
  app before it can use newer data, which it would need to do anyway, since
  each image bundles the catalog it was tested with.
- GitHub redirects git and API requests after a transfer, but Pages sites
  and container image names do not move. Links and image names are updated
  in the rename change, and the old GHCR images stay where they are.
- Dropping the old signer later would make catalogs from before the move
  fail to verify, so it stays.
