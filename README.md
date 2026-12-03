# Nazanin Hesari — Portfolio

A bilingual (English / Persian, with full RTL) personal portfolio built with
Next.js (App Router), TypeScript and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # content + i18n checks (Vitest)
npm run typecheck
npm run lint
npm run build && npm start
```

On Vercel or Netlify the canonical URLs, sitemap and structured data use the
site's own address automatically (`netlify.toml` also pins Node 22 and redirects
`/` to `/fa` or `/en` by browser language). For a custom domain, set `NEXT_PUBLIC_SITE_URL`
(for example `https://your-domain.com`) before building.

## How it is organised

```
src/
  app/[lang]/          layout + page (the page only composes sections)
  components/
    ui/                small shared pieces (Section, Tag, TagList, Logo, ...)
    layout/            Header, NavLinks, MobileMenu, LanguageSwitcher, Footer
    sections/<name>/   one folder per section; sections only receive props
    seo/               structured data
  data/                language-neutral facts: tools, links, ids
  i18n/                config, getDictionary, dictionaries/{en,fa}/<section>.json
  types/               content + dictionary types
  lib/                 fonts, site URL, small helpers
  proxy.ts             redirects "/" to the visitor's language
```

Rule of the project: **no file over 150 lines**. Text lives only in the
dictionaries; facts that do not change between languages live in `data/`.

## Common edits

- **Add a project:** add an entry to `src/data/projects.ts`, add its text
  (title, highlight, summary) to **both** `projects.json` files, and add the id
  to `ProjectId` in `src/types/content.ts`. When a public repo or demo exists,
  set `repoUrl` / `demoUrl` and the card shows the links.
- **Add a job:** same pattern with `src/data/experience.ts` and
  `experience.json`.
- **Change a color:** the brand tokens are at the top of `src/app/globals.css`.
- **Change contact details:** `src/data/socials.ts`.

`npm test` fails if the two languages drift apart, if a project has no copy, or
if a placeholder contact link slips back in.

## Design

Direction: an analyst's ledger desk, in the colours of the logo. Paper (`#f7f3f8`),
ink (`#1f1523`), and one flat plum accent (`#8247a2`, from the channel logo) used
only for the primary action, the current section and the key figure. Type is IBM Plex Sans and IBM Plex Mono for
English and Estedad for Persian. The logo is the dots-and-pill mark, flat, and
the same mark opens every section.

All tokens are at the top of `src/app/globals.css`. Motion is one short
fade-and-rise on load; there is no scroll animation.

The hero bars draw two figures from the CV to scale (`src/data/results.ts`).
Change a number there and the bar follows; the text beside it is in
`hero.results` in the dictionaries.

The visual pass followed the [unslop](https://github.com/heydamir/unslop) skill
by Damir Sokolovsky (CC BY 4.0).

**Truth rules.** A project lists only tools the CV names for that project, and a
project with no figure has no highlight. `npm test` fails if the two languages
drift apart or a placeholder contact slips back in.
