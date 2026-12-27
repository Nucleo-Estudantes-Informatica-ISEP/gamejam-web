# ADR003: Keep all editions in one repository

Status: Accepted
Date: 2026-12-27

## Context

A new edition of GameJam happens each year. The alternative is one repository for each edition. The service that handles registration and submissions is shared work and is not part of the site.

## Decision

We will keep every edition of the site in this repository. `main` holds the current edition, and past editions are tags. `hackathon-service` stays in its own repository.

## Consequences

The code and the history stay in one place. `main` can be rewritten for a new edition without losing the old one. A change to the contract with `hackathon-service` needs work in two repositories.
