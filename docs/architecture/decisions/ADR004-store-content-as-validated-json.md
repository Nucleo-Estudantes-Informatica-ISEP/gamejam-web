# ADR004: Store content as validated JSON with Zod schemas

Status: Accepted
Date: 2026-12-27

## Context

In the 2026 site, content was hard-coded in components. A new edition meant editing markup, and a wrong date or missing value was easy to miss.

## Decision

We will keep content in `src/data/<section>/`, each with a JSON file, a Zod schema and a typed loader. `pnpm validate:data` checks every file, and `typecheck` and `build` run it.

## Consequences

Content changes do not need component edits. A wrong file fails the build with the path of the bad field. Each new section needs a schema and an entry in `scripts/validate-data.ts`.
