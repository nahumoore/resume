# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

A single-page personal resume site for Nahuel Moreno (Salesforce AI Forward Deployed Engineer), built with Astro. It's intentionally minimal: one route, no client-side framework, no CMS — just a static page styled with plain CSS.

## Commands

```
npm install         # install dependencies
npm run dev          # start dev server at localhost:4321
npm run build        # build static site to ./dist/
npm run preview      # preview the production build locally
```

There are no tests or linters configured. `astro check` (via `npm run astro -- check`) can be used to type-check `.astro` files against `tsconfig.json` (extends `astro/tsconfigs/strict`).

When starting the dev server for a background task, use `astro dev --background` and manage it with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Architecture

- `src/data/resume.ts` — the single source of truth for all resume content (name, title, contact info, summary, experience, skills, education), typed via the `ExperienceEntry`, `EducationEntry`, and `SkillGroup` interfaces. Fields still marked `TODO:` are placeholders awaiting real content — don't treat them as final copy.
- `src/pages/index.astro` — the only page/route. It imports `resume` from the data file and maps over its arrays to render each section (Summary, Experience, Skills, Education). To change layout/structure, edit this file; to change content, edit the data file instead.
- `src/styles/global.css` — global stylesheet imported by `index.astro`. Uses CSS custom properties (`--color-accent`, `--max-width`, etc.) for the minimal theme, plus a `@media print` block so the page prints cleanly as an actual resume.

Adding a new resume section means: extend the `resume` object/interfaces in `src/data/resume.ts`, then add a corresponding `<section>` block in `index.astro` that maps over the new data.

## Documentation

Full Astro documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
