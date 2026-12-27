# Edition setup

This guide says which file to edit for each piece of content.

## Data files

| File | What it holds |
| --- | --- |
| `src/data/edition/edition.json` | The edition: name, year and dates. |

The other sections (schedule, info, jury, awards, sponsors, acknowledgements and FAQ) are added by issue #19, which extends this guide.

## `edition` fields

| Field | Value |
| --- | --- |
| `name` | Name of the event. |
| `year` | Year of the edition, 2026 or later. |
| `startDate` | First day, as `YYYY-MM-DD`. |
| `endDate` | Last day, as `YYYY-MM-DD`. Not before `startDate`. |

Unknown fields are not allowed.

## Check your change

1. Run `pnpm validate:data`. A wrong value fails with the path of the field.
2. Run `pnpm dev` and open the page.
3. Open a pull request into `dev`. See [CONTRIBUTING](../CONTRIBUTING.md).
