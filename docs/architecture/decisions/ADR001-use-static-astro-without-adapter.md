# ADR001: Use static Astro without an adapter

Status: Accepted
Date: 2026-12-27

## Context

The site shows event content that changes once a year. Registration, submission and theme reveal talk to `hackathon-service`, which is a separate service. NEI's server is short on memory, so a running Node.js process is a cost.

## Decision

We will build the site with Astro in static output mode and no server adapter. The build produces plain files in `dist/`, and nginx serves them in a container.

## Consequences

The running container is only nginx. There is no server-side code to secure or scale in this repository.

Anything that needs a server belongs in `hackathon-service` or in the nginx configuration. A feature that needs server code here needs a new decision.
