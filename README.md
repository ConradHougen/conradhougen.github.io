# conradhougen.github.io

Source for **https://conradhougen.github.io**, the personal site, blog and library of interactive technical books of Conrad D. Hougen.

Built with Next.js 15 (static export) and Material UI, deployed to GitHub Pages by GitHub Actions on every push to `main`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Books

Interactive books live in [`books/`](books/), one folder per book: the HTML chapters plus a `book.json` describing its parts and chapters. At build time, [`scripts/build-library.mjs`](scripts/build-library.mjs) publishes each book so readers can:

- read it in the browser at `/read/<slug>/`
- browse its contents at `/books/<slug>`
- download single chapters, or the whole book as a `.zip` that works offline

See [CLAUDE.md](CLAUDE.md#adding-a-new-book) for how to add a book.

## Blog

Markdown posts go in [`src/content/posts/`](src/content/posts/) as `YYYY-MM-DD-slug.md` with front matter (`title`, `date`, `tags`, `excerpt`).

## License

See [LICENSE](LICENSE).
