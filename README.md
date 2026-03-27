# GameJam 26 Landing Page

Static event website for GameJam 26, organized by NEI-ISEP. The project is built with Astro and Tailwind CSS and renders a single promotional page with the event hero, schedule and rules, countdown, jury, prizes, sponsors, acknowledgements, and footer links.

## Features

- Single-page event landing page built with Astro
- Responsive section-based layout using reusable `.astro` components
- Custom visual theme with branded backgrounds, custom cursor, and local font asset
- Countdown section with configurable event date and CTA behavior
- Jury modal with per-member biography content
- Sponsor and acknowledgement logo sections driven by simple arrays
- Production-ready multi-stage Docker image for Coolify or other container platforms

## Tech Stack

- **Framework**: [Astro 5](https://astro.build/)
- **Styling**: Tailwind CSS
- **Language**: TypeScript inside `.astro` component scripts
- **Assets**: Static images and fonts served from `public/`
- **Runtime deployment**: Nginx via Docker multi-stage build

## Prerequisites

For local development you only need:

- Node.js 20+  
  Node 24 is currently working in this repo.
- npm  
  This repository uses `package-lock.json`, so `npm` is the expected package manager.

You do not need a database, environment variables, or any backend services for this project in its current form.

## Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd gamejam26
```

### 2. Install dependencies

```bash
npm ci
```

If you do not want a clean install, `npm install` also works.

### 3. Start the local development server

```bash
npm run dev
```

Astro will print the local URL, typically:

```text
http://localhost:4321
```

### 4. Build for production

```bash
npm run build
```

This outputs the static site to:

```text
dist/
```

### 5. Preview the production build locally

```bash
npm run preview
```

## Available Commands

All commands are run from the repository root:

| Command | Description |
| --- | --- |
| `npm ci` | Install dependencies from `package-lock.json` |
| `npm run dev` | Start the Astro development server |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run astro -- --help` | Show Astro CLI help |

## Project Structure

```text
.
├── public/
│   ├── fonts/
│   ├── images/
│   │   ├── acknowledgments/
│   │   ├── juries/
│   │   └── sponsors/
│   ├── costumCursor.png
│   ├── favicon.ico
│   └── icon.png
├── src/
│   ├── components/
│   │   ├── Countdown.astro
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── InfoSection.astro
│   │   ├── Jury.astro
│   │   ├── Prizes.astro
│   │   └── Sponsors.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
├── .dockerignore
├── astro.config.mjs
├── Dockerfile
├── package-lock.json
├── package.json
└── README.md
```

## Architecture Overview

This project is intentionally simple: there is a single route, no API layer, and no persistent state.

### Entry page

[`src/pages/index.astro`](./src/pages/index.astro) is the page entry point. It assembles the site by composing the shared layout and these sections in order:

1. `Hero`
2. `InfoSection`
3. `Countdown`
4. `Jury`
5. `Prizes`
6. `Sponsors`
7. `Footer`

### Layout

[`src/layouts/Layout.astro`](./src/layouts/Layout.astro) defines:

- document metadata
- favicon
- page title and description defaults
- Google Fonts loading
- the local `Coolvetica` font face
- the custom cursor
- global scrollbar styling

### Content model

Most content in this project is hardcoded directly into component files. There is no CMS, JSON content layer, or external API.

That means content edits are straightforward:

- text changes happen in component markup
- lists such as sponsors, jury members, and prizes are stored as arrays at the top of their components
- static assets live in `public/`

## Where To Edit Common Content

### Hero image

Update the main event logo in:

- `public/images/gamejam-logo.png`
- [`src/components/Hero.astro`](./src/components/Hero.astro)

### Event information

Edit schedule, rules, and descriptive copy in:

- [`src/components/InfoSection.astro`](./src/components/InfoSection.astro)

### Countdown target and CTA behavior

Edit the countdown logic in:

- [`src/components/Countdown.astro`](./src/components/Countdown.astro)

Important values in that file:

- `TARGET`  
  Controls the countdown target date/time.
- `SUB_CLOSED`  
  Toggles whether the CTA points to registration or to the regulation document.
- `DRIVE_LINK`  
  Controls the document URL used when registrations are closed.

### Jury members

Edit juror names, roles, biographies, and images in:

- [`src/components/Jury.astro`](./src/components/Jury.astro)
- `public/images/juries/`

Each jury card is driven by the `jurors` array at the top of the component.

### Prize section

Edit prizes in:

- [`src/components/Prizes.astro`](./src/components/Prizes.astro)

The `prizes` array controls:

- placement label
- display text
- note text
- highlight state
- optional Card Dá badge

### Sponsors and acknowledgements

Edit sponsors in:

- [`src/components/Sponsors.astro`](./src/components/Sponsors.astro)
- `public/images/sponsors/`
- `public/images/acknowledgments/`

The component contains two separate arrays:

- `patrocinadores`
- `agradecimentos`

### Footer and social links

Edit footer branding and social URLs in:

- [`src/components/Footer.astro`](./src/components/Footer.astro)

## Static Assets

All runtime assets are served from `public/`. Astro copies them directly into the final build.

Notable asset folders:

- `public/images/sponsors/`
- `public/images/acknowledgments/`
- `public/images/juries/`
- `public/fonts/`

If a logo appears too small inside its card, check the image file itself first. Transparent padding inside a PNG can make a logo appear undersized even when the CSS is correct.

## Deployment

### Docker

This repository includes a production-ready multi-stage Docker image in [`Dockerfile`](./Dockerfile).

Build flow:

1. Use `node:24-alpine` to install dependencies and run `npm run build`
2. Copy the generated `dist/` folder into `nginx:1.29-alpine`
3. Serve the static site from `/usr/share/nginx/html`

Build the image locally:

```bash
docker build -t gamejam26 .
```

Run it locally:

```bash
docker run --rm -p 8080:80 gamejam26
```

Then open:

```text
http://localhost:8080
```

### Coolify

For Coolify, configure the application to use the repository `Dockerfile`.

Recommended settings:

- **Build Pack**: `Dockerfile`
- **Base Directory**: `/`
- **Port**: `80`
- **Build Command**: leave empty
- **Start Command**: leave empty

Why:

- the Dockerfile already handles the build stage
- the runtime image serves through Nginx on port `80`
- Coolify should not try to run `npm run build` inside the final Nginx container

## Troubleshooting

### `astro: command not found`

Dependencies have not been installed yet.

```bash
npm ci
```

### `npm` or `pnpm` not found inside the running container

That is expected if you are inside the final Nginx image. The runtime container is only meant to serve static files, not build the project.

Build the site:

- locally before packaging, or
- through the Docker build stage in Coolify

### A sponsor logo looks too small

Check the source asset in `public/images/sponsors/`. Large transparent margins inside the PNG will make the image render smaller than the others even when using the same CSS classes.

### The site builds locally but not in Docker/Coolify

Verify:

- the Docker build uses the repo root as context
- the app is configured as a Dockerfile project
- Coolify is exposing port `80`