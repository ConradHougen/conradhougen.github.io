import type { Metadata } from 'next';
import Link from 'next/link';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PageHeader from '@/components/PageHeader';
import BookCover from '@/components/BookCover';
import { getAllBooks } from '@/lib/books';

export const metadata: Metadata = {
  title: 'Books',
  description: 'Interactive technical books on statistics, inference and decision-making, free to read in the browser or download.',
};

export default function BooksPage() {
  const books = getAllBooks();

  return (
    <>
      <PageHeader
        eyebrow="Library"
        title="Interactive technical books"
        lede="Graduate-level texts written as interactive HTML: derivations, worked examples and live experiments in the browser. Every book is free to read online, and each one downloads as plain HTML files that work offline."
      />

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Stack spacing={{ xs: 8, md: 10 }}>
          {books.map((book) => (
            <Box
              key={book.slug}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: '220px 1fr', md: '260px 1fr' },
                gap: { xs: 4, md: 7 },
                alignItems: 'center',
              }}
            >
              <Box component={Link} href={`/books/${book.slug}`} aria-label={book.title} sx={{ justifySelf: { xs: 'center', sm: 'start' }, transition: 'transform .25s', '&:hover': { transform: 'translateY(-4px)' } }}>
                <BookCover title={book.title} subtitle={book.subtitle} volume={book.volume} color={book.coverColor} width={{ xs: 220, md: 260 }} />
              </Box>
              <Box>
                <Typography variant="overline" component="p" color="text.secondary">
                  Volume {book.volume} · {book.chapterCount} chapters · {book.parts.length} parts
                </Typography>
                <Typography variant="h2" component="h2" sx={{ mt: 1 }}>
                  <Box component={Link} href={`/books/${book.slug}`} sx={{ color: 'inherit', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
                    {book.title}
                  </Box>
                </Typography>
                <Typography sx={{ fontFamily: 'var(--font-serif), serif', fontStyle: 'italic', fontSize: '1.2rem', color: 'text.secondary', mt: 1 }}>
                  {book.subtitle}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 2.5, maxWidth: 640 }}>
                  {book.description}
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
                  <Button component={Link} href={`/books/${book.slug}`} variant="contained" endIcon={<ArrowForwardIcon />}>
                    Contents &amp; downloads
                  </Button>
                  <Button component="a" href={book.readUrl} variant="outlined">
                    Start reading
                  </Button>
                </Stack>
              </Box>
            </Box>
          ))}

          <Box sx={{ border: '1px dashed', borderColor: 'var(--site-rule-strong)', borderRadius: 3, p: { xs: 3, md: 4 } }}>
            <Typography variant="overline" component="p" color="primary">
              In the series
            </Typography>
            <Typography color="text.secondary" sx={{ mt: 1, maxWidth: 640 }}>
              More volumes are in progress. Each will follow the same format: self-contained HTML chapters with
              interactive experiments, problems and a linked subject index.
            </Typography>
          </Box>
        </Stack>
      </Container>
    </>
  );
}
