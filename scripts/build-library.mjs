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

  const chapters = book.parts.flatMap((p) => p.chapters);
  const zipEntries = {};
  for (const file of htmlFiles) {
    let data = fs.readFileSync(path.join(src, file));
    const idx = chapters.findIndex((c) => c.file === file);
    if (idx !== -1) data = Buffer.from(addChapterNav(data.toString('utf8'), book, chapters, idx, slug), 'utf8');
    fs.writeFileSync(path.join(out, file), data);
    zipEntries[`${book.downloadName}/${file}`] = [data, { mtime: new Date(book.published) }];
  }

  // Front matter doubles as the landing page for /read/<slug>/.
  fs.copyFileSync(path.join(src, book.frontMatter), path.join(out, 'index.html'));

  const zip = zipSync(zipEntries, { level: 9 });
  fs.writeFileSync(path.join(downloadsDir, `${book.downloadName}.zip`), zip);

  console.log(`library: ${slug} — ${htmlFiles.length} files, ${(zip.length / 1e6).toFixed(1)} MB zip`);
}

// ---------------------------------------------------------------------------
// Chapter navigation (previous / contents / next), injected at publish time so
// the order always follows book.json and the source HTML stays untouched.
// Styling uses the book's own CSS variables, so it follows its light/dark mode.

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function addChapterNav(html, book, chapters, i, slug) {
  const prev = chapters[i - 1];
  const next = chapters[i + 1];
  const front = esc(book.frontMatter);
  const prevLink = prev
    ? { href: esc(prev.file), label: `Chapter ${prev.number}`, title: esc(prev.title) }
    : { href: front, label: 'Front matter', title: 'Foreword &amp; contents' };
  const nextLink = next
    ? { href: esc(next.file), label: `Chapter ${next.number}`, title: esc(next.title) }
    : { href: front, label: 'End of book', title: 'Back to contents' };

  const css = `<style id="book-nav-style">
.bn-side{margin:-6px 0 22px;font-size:12px}
.bn-side a{color:var(--muted);text-decoration:none}
.bn-side a:hover{color:var(--accent)}
.bn-side .bn-contents{display:block;margin-bottom:8px}
.bn-side .bn-steps{display:flex;gap:6px}
.bn-side .bn-steps a{flex:1;border:1px solid var(--line);border-radius:6px;padding:5px 8px;text-align:center;white-space:nowrap}
.bn-mini{display:flex;gap:6px;flex:none}
.bn-mini a{border:1px solid var(--line);border-radius:6px;padding:4px 10px;font-size:14px;line-height:1.2;text-decoration:none;color:var(--ink)}
.bn-pager{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:44px 0 8px;padding-top:24px;border-top:1px solid var(--line)}
.bn-pager a{display:flex;flex-direction:column;gap:4px;padding:14px 16px;border:1px solid var(--line);border-radius:10px;background:var(--paper);text-decoration:none;color:var(--ink);min-width:0}
.bn-pager a:hover{border-color:var(--accent)}
.bn-pager span{font-size:12px;color:var(--muted)}
.bn-pager strong{font-size:15px;line-height:1.35}
.bn-pager .bn-next{text-align:right}
.bn-pager .bn-toc{grid-column:1/-1;flex-direction:row;justify-content:center;padding:9px;font-size:13px;color:var(--muted)}
@media(max-width:540px){.bn-pager{grid-template-columns:1fr}.bn-pager .bn-next{text-align:left}}
@media print{.bn-side,.bn-mini,.bn-pager{display:none!important}}
</style>`;

  const side = `<nav class="bn-side" aria-label="Chapters"><a class="bn-contents" href="${front}">← Book contents</a><div class="bn-steps"><a rel="prev" href="${prevLink.href}" title="${prevLink.title}">‹ ${prev ? `Ch. ${prev.number}` : 'Front'}</a><a rel="next" href="${nextLink.href}" title="${nextLink.title}">${next ? `Ch. ${next.number}` : 'Contents'} ›</a></div></nav>`;
  const mini = `<span class="bn-mini"><a rel="prev" href="${prevLink.href}" aria-label="Previous: ${prevLink.title}">‹</a><a rel="next" href="${nextLink.href}" aria-label="Next: ${nextLink.title}">›</a></span>`;
  const pager = `<nav class="bn-pager" aria-label="Chapter navigation"><a class="bn-prev" rel="prev" href="${prevLink.href}"><span>← ${prevLink.label}</span><strong>${prevLink.title}</strong></a><a class="bn-next" rel="next" href="${nextLink.href}"><span>${nextLink.label} →</span><strong>${nextLink.title}</strong></a><a class="bn-toc" href="${front}">Table of contents</a></nav>`;

  const put = (s, anchor, insert, where = 'before') => {
    const at = s.indexOf(anchor);
    if (at === -1) return null;
    // 'after-details' lands between </details> and the mobile theme button.
    const pos = where === 'after-details' ? at + '</details>'.length : at;
    return s.slice(0, pos) + insert + s.slice(pos);
  };

  let out = put(html, '</head>', css) ?? css + html;
  out = put(out, '<div class="side-progress">', side) ?? out;
  out = put(out, '</details><button class="secondary theme-toggle">', mini, 'after-details') ?? out;
  const withPager = put(out, '<footer class="footer">', pager) ?? put(out, '</main>', pager) ?? put(out, '</body>', pager);
  if (!withPager) console.warn(`library: ${slug}/${chapters[i].file} — no place to add chapter navigation`);
  return withPager ?? out;
}
