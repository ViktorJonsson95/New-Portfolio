# Viktor Jonsson – Portfolio

Personal portfolio built with React, TypeScript and Vite. Bilingual (Swedish/English) with light and dark mode.

Projects are fetched live from the GitHub API, so **making a repo public or private on GitHub is what decides whether it shows up here.**

## Run locally

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## How projects are shown

- All public repos for `ViktorJonsson95` are listed, except forks, archived repos and the names in `excludedRepos` in `src/config.ts`.
- **Description** and **live demo link** come from each repo's *About* section on GitHub (description + website).
- **Tags** come from the repo's language and its GitHub topics.
- Add the topic `featured` to a repo to pin it first with a highlight.
- Swedish descriptions go in `src/data/projectTranslations.ts`. Without one, the English GitHub description is used.

## Editing content

| What | Where |
| --- | --- |
| Name, email, LinkedIn, tech stack, CV | `src/config.ts` |
| All UI text (sv/en) | `src/i18n/translations.ts` |
| Colors and styling | `src/index.css` |

To add a CV: put `cv.pdf` in `public/` and set `cvUrl: '/cv.pdf'` in `src/config.ts`.

## Deploy

The repo is named `ViktorJonsson95.github.io`, so it is published at https://viktorjonsson95.github.io/.
Every push to `main` builds and deploys via `.github/workflows/deploy.yml`.
In the repo settings, set **Pages → Source** to **GitHub Actions** once.
