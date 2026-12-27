# GameJam website

Website of GameJam, the game development event organised by the Núcleo de Estudantes de Informática do ISEP (NEI). It is a static [Astro](https://astro.build) site, in Portuguese.

The 2026 site is in the [`2026-edition`](https://github.com/Nucleo-Estudantes-Informatica-ISEP/gamejam-web/tree/2026-edition) tag.

## Requirements

- [Node.js](https://nodejs.org), the version in [`.nvmrc`](.nvmrc). With `nvm`, run `nvm install`.
- [pnpm](https://pnpm.io), the version in `packageManager` in [`package.json`](package.json).

## Install

```sh
pnpm install
pnpm dev
```

Open <http://localhost:4321/>.

## Commands

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the development server. |
| `pnpm build` | Validate the content, then build the static site to `dist/`. |
| `pnpm preview` | Serve `dist/` locally. |
| `pnpm lint` | Run Biome lint. |
| `pnpm format` | Format the files with Biome. `pnpm format:check` only checks. |
| `pnpm validate:data` | Validate the content files against their schemas. |
| `pnpm typecheck` | Run `validate:data`, then `astro check`. |
| `pnpm test` | Run the tests with Vitest. |

## Project layout

- `src/pages/`: the routes.
- `src/layouts/`: the page shell.
- `src/data/`: the content, one folder per section, with its Zod schema and loader.
- `src/styles/`: global styles (Tailwind).
- `public/`: files with a fixed URL.
- `scripts/`: content validation and agent setup.

## Documentation

- [CONTRIBUTING](CONTRIBUTING.md): the `dev`/`main` workflow and how issues close.
- [Edition setup](docs/edition-setup.md): which file to edit for each piece of content.
- [Deployment](docs/deployment.md): how the site is built and deployed.
- [Decision records](docs/architecture/decisions): why the site is built this way.
- [AGENTS.md](AGENTS.md): rules for AI coding agents.

## License

[GNU AGPL-3.0](LICENSE)
