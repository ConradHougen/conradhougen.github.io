// Publishes every book in /books to /public so the static export serves it.
//
//   books/<slug>/*.html  ->  public/read/<slug>/*.html         (read in browser)
//   books/<slug>/        ->  public/downloads/<downloadName>.zip  (whole book, offline)
//
// Runs automatically before `npm run dev` and `npm run build`.
// The generated folders are git-ignored; /books is the source of truth.

import fs from 'node:fs';
import path from 'node:path';
import { zipSync } from 'fflate';

const root = process.cwd();
const booksDir = path.join(root, 'books');
const readDir = path.join(root, 'public', 'read');
const downloadsDir = path.join(root, 'public', 'downloads');

fs.rmSync(readDir, { recursive: true, force: true });
fs.rmSync(downloadsDir, { recursive: true, force: true });
fs.mkdirSync(readDir, { recursive: true });
fs.mkdirSync(downloadsDir, { recursive: true });

const slugs = fs.existsSync(booksDir)
  ? fs.readdirSync(booksDir).filter((d) => fs.existsSync(path.join(booksDir, d, 'book.json')))
  : [];

for (const slug of slugs) {
  const src = path.join(booksDir, slug);
  const book = JSON.parse(fs.readFileSync(path.join(src, 'book.json'), 'utf8'));

  // Fail the build rather than publish a book with a broken chapter link.
  const expected = [book.frontMatter, ...book.parts.flatMap((p) => p.chapters.map((c) => c.file))];
  const missing = expected.filter((f) => !fs.existsSync(path.join(src, f)));
  if (missing.length) {
    throw new Error(`books/${slug}/book.json lists files that do not exist:\n  ${missing.join('\n  ')}`);
  }

  const htmlFiles = fs.readdirSync(src).filter((f) => f.endsWith('.html'));
  const out = path.join(readDir, slug);
  fs.mkdirSync(out, { recursive: true });

  const zipEntries = {};
  for (const file of htmlFiles) {
    const data = fs.readFileSync(path.join(src, file));
    fs.writeFileSync(path.join(out, file), data);
    zipEntries[`${book.downloadName}/${file}`] = [data, { mtime: new Date(book.published) }];
  }

  // Front matter doubles as the landing page for /read/<slug>/.
  fs.copyFileSync(path.join(src, book.frontMatter), path.join(out, 'index.html'));

  const zip = zipSync(zipEntries, { level: 9 });
  fs.writeFileSync(path.join(downloadsDir, `${book.downloadName}.zip`), zip);

  console.log(`library: ${slug} — ${htmlFiles.length} files, ${(zip.length / 1e6).toFixed(1)} MB zip`);
}
