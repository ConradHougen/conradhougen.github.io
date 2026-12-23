# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal website, blog and library of interactive technical books for Conrad D. Hougen, built with Next.js 15 (App Router, static export) and Material UI v5. Deployed to GitHub Pages at **https://conradhougen.github.io** from the repo `ConradHougen/conradhougen.github.io` (the repo was formerly named `ConradHougenWebsite`; GitHub redirects the old name).

## Project Structure

```
books/                      # Interactive HTML books — SOURCE OF TRUTH
└── <slug>/
    ├── book.json           # Metadata: title, parts, chapters → files
    └── *.html              # Self-contained chapter files (cross-link by filename)
scripts/
└── build-library.mjs       # Publishes /books → public/read + public/downloads (zip)
src/
├── app/
│   ├── layout.tsx          # Fonts (next/font), metadata, Providers, nav/footer
│   ├── globals.css         # Site tokens (--site-*) for light/dark
│   ├── page.tsx            # Home
│   ├── about/ career/ contact/
│   ├── books/page.tsx      # Library index
│   ├── books/[slug]/       # Book page: contents, read online, downloads
│   ├── blog/ and blog/[slug]/
│   └── projects/page.tsx   # Currently redirects to /
├── components/             # Navigation, Footer, PageHeader, SectionHeading,
│                           # BookCover (generated SVG cover), ThemeToggle, ...
├── content/posts/          # Markdown blog posts (YYYY-MM-DD-slug.md)
├── lib/
│   ├── blog.ts             # Read/parse markdown posts
│   ├── books.ts            # Read books/<slug>/book.json + file sizes
│   └── profile.ts          # Email + profile links (single source)
└── theme/
    ├── theme.ts            # MUI extendTheme with light + dark color schemes
    └── fonts.ts            # Font stacks (importable from server components)
```

## Commands

```bash
npm install
npm run dev       # runs build-library first, then next dev at http://localhost:3000
npm run build     # runs build-library first, then static export to ./out
npm run library   # just republish books to public/ (after editing a book)
```

`public/read/` and `public/downloads/` are generated and git-ignored — never edit them.

## Books

Each book is a folder of standalone HTML files in `books/<slug>/`. Previous/next chapter navigation is injected by `build-library.mjs` at publish time from the chapter order in `book.json` — don't hand-add it to the source HTML. Chapters link to each other by bare filename, so **never rename a chapter file without updating every link to it** (and `book.json`). `build-library.mjs` fails the build if `book.json` names a missing file.

Published URLs:
- `/books` and `/books/<slug>` — site pages (Next.js)
- `/read/<slug>/<file>.html` — the raw book files; `/read/<slug>/` serves the front matter
- `/downloads/<downloadName>.zip` — whole book in one folder, for offline use

### Adding a new book

1. Create `books/<slug>/` and drop in the HTML files (front matter + chapters).
2. Add `books/<slug>/book.json` (copy `books/statistical-foundations/book.json` as a template): set `title`, `subtitle`, `volume` (controls order and the cover numeral), `coverColor`, `description`, `audience`, `downloadName`, `frontMatter`, and `parts[].chapters[]` with `number`, `title`, `summary`, `file`.
3. `npm run dev` and check `/books/<slug>`. The cover is generated — no artwork needed.

## Design System

- Editorial look shared with the books: Newsreader (serif headings), Inter (body), JetBrains Mono (labels/eyebrows); ink `#15212c`, teal accent `#12645f`, warm paper background.
- Light/dark via MUI `Experimental_CssVarsProvider` (`src/components/Providers.tsx`) with `InitColorSchemeScript` in the layout to avoid a flash. Use palette keys in `sx` (`'text.secondary'`, `'divider'`, `'primary.main'`) or the `--site-*` tokens from `globals.css`; avoid hard-coded colors so both schemes work.
- `src/theme/theme.ts` is a client module. Server components must import fonts from `@/theme/fonts`, not from `theme.ts`.
- Pages are server components by default; only interactive pieces (Navigation, ThemeToggle, CopyEmailButton, Footer) are client components.
- Reuse `PageHeader` for page tops and `SectionHeading` for numbered sections.

## Blog Posts

Create `src/content/posts/YYYY-MM-DD-post-slug.md`:

```markdown
---
title: "Post Title"
date: "2026-01-15"
categories: ["category1"]
tags: ["tag1", "tag2"]
excerpt: "Brief description for listing pages"
---
```

Quote the `date` so gray-matter keeps it a string.

## Deployment

Push to `main` → `.github/workflows/deploy.yml` builds and deploys `./out`. In repo Settings → Pages, Source must be **GitHub Actions**. Because this is a root user site, `basePath`/`assetPrefix` in `next.config.mjs` must stay commented out.

## Navigation

Nav items live in `navItems` in `src/components/Navigation.tsx` (the footer reuses them). Contact details and profile links live in `src/lib/profile.ts`.
