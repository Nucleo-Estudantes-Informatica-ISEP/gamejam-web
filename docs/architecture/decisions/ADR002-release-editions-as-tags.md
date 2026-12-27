# ADR002: Release editions as tags and Releases

Status: Accepted
Date: 2026-12-27

## Context

GameJam happens once a year. The 2026 site is kept as it was shipped with the `2026-edition` tag.

## Decision

We will release an edition with a `<year>-edition` tag and a GitHub Release.

We will not publish semantic version releases for each merge, and pull requests need no release label.

## Consequences

Each edition is a fixed build that can be rebuilt from its tag. A merge to `main` is not a release. The repeatable release procedure is tracked in issue #35.
