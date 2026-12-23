import fs from 'fs';
import path from 'path';

const booksDirectory = path.join(process.cwd(), 'books');

export interface Chapter {
  number: number;
  title: string;
  summary: string;
  file: string;
  /** Size of the chapter's HTML file, in bytes. */
  size: number;
}

export interface Part {
  title: string;
  summary: string;
  chapters: Chapter[];
}

export interface Book {
  slug: string;
  title: string;
  subtitle: string;
  volume: number;
  published: string;
  coverColor: string;
  description: string;
  audience: string;
  downloadName: string;
  frontMatter: string;
  parts: Part[];
  chapterCount: number;
  /** Public URL of the book's landing (front matter) page. */
  readUrl: string;
  /** Public URL of the whole-book zip built by scripts/build-library.mjs. */
  zipUrl: string;
  zipSize: number;
}

function fileSize(...segments: string[]): number {
  const p = path.join(...segments);
  return fs.existsSync(p) ? fs.statSync(p).size : 0;
}

export function getBook(slug: string): Book | null {
  const metaPath = path.join(booksDirectory, slug, 'book.json');
  if (!fs.existsSync(metaPath)) return null;

  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const parts: Part[] = meta.parts.map((part: Part) => ({
    ...part,
    chapters: part.chapters.map((c) => ({ ...c, size: fileSize(booksDirectory, slug, c.file) })),
  }));

  return {
    ...meta,
    slug,
    parts,
    chapterCount: parts.reduce((n, p) => n + p.chapters.length, 0),
    readUrl: `/read/${slug}/${meta.frontMatter}`,
    zipUrl: `/downloads/${meta.downloadName}.zip`,
    zipSize: fileSize(process.cwd(), 'public', 'downloads', `${meta.downloadName}.zip`),
  };
}

export function getAllBooks(): Book[] {
  if (!fs.existsSync(booksDirectory)) return [];
  return fs
    .readdirSync(booksDirectory)
    .map(getBook)
    .filter((b): b is Book => b !== null)
    .sort((a, b) => a.volume - b.volume);
}

export function chapterUrl(book: Book, chapter: Chapter): string {
  return `/read/${book.slug}/${chapter.file}`;
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1e6) return `${(bytes / 1e6).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1e3))} KB`;
}
