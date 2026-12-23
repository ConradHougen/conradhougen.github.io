import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Box, Button, Container, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import FileDownloadOutlined from '@mui/icons-material/FileDownloadOutlined';
import MenuBookOutlined from '@mui/icons-material/MenuBookOutlined';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import BookCover from '@/components/BookCover';
import { chapterUrl, formatBytes, getAllBooks, getBook } from '@/lib/books';
import { fonts } from '@/theme/fonts';

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

export function generateStaticParams() {
  return getAllBooks().map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) return {};
  return { title: book.title, description: `${book.subtitle}. ${book.description}` };
}

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = getBook(slug);
  if (!book) notFound();

  return (
    <>
      <Box component="header" sx={{ borderBottom: '1px solid', borderColor: 'divider', bgcolor: 'var(--site-soft)' }}>
        <Container maxWidth="lg" sx={{ pt: { xs: 4, md: 5 }, pb: { xs: 6, md: 9 } }}>
          <Button component={Link} href="/books" startIcon={<ArrowBackIcon />} size="small" sx={{ color: 'text.secondary', ml: -1.5, mb: { xs: 4, md: 6 } }}>
            All books
          </Button>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: '1fr 300px' },
              gap: { xs: 5, md: 8 },
              alignItems: 'center',
            }}
          >
            <Box>
              <Typography variant="overline" component="p" color="primary">
                Volume {book.volume} · Interactive book
              </Typography>
              <Typography variant="h1" sx={{ mt: 2 }}>
                {book.title}
              </Typography>
              <Typography sx={{ fontFamily: fonts.serif, fontStyle: 'italic', fontSize: 'clamp(1.2rem, 2.2vw, 1.5rem)', color: 'text.secondary', mt: 2 }}>
                {book.subtitle}
              </Typography>
              <Typography sx={{ mt: 3, maxWidth: 640 }}>{book.description}</Typography>

              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
                <Button component="a" href={book.readUrl} variant="contained" size="large" startIcon={<MenuBookOutlined />}>
                  Read online
                </Button>
                <Button component="a" href={book.zipUrl} download variant="outlined" size="large" startIcon={<FileDownloadOutlined />}>
                  Download book (.zip, {formatBytes(book.zipSize)})
                </Button>
              </Stack>

              <Box
                component="dl"
                sx={{
                  mt: 5,
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, auto)' },
                  justifyContent: 'start',
                  columnGap: 6,
                  rowGap: 2,
                  '& dt': { typography: 'overline', color: 'text.secondary' },
                  '& dd': { m: 0, fontFamily: fonts.serif, fontSize: '1.6rem' },
                }}
              >
                <Box>
                  <dt>Chapters</dt>
                  <dd>{book.chapterCount}</dd>
                </Box>
                <Box>
                  <dt>Parts</dt>
                  <dd>{book.parts.length}</dd>
                </Box>
                <Box>
                  <dt>Format</dt>
                  <dd>HTML</dd>
                </Box>
              </Box>
            </Box>
            <Box sx={{ justifySelf: { xs: 'center', md: 'end' }, order: { xs: -1, md: 0 } }}>
              <BookCover title={book.title} subtitle={book.subtitle} volume={book.volume} color={book.coverColor} width={{ xs: 220, md: 300 }} />
            </Box>
          </Box>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '260px 1fr' }, gap: { xs: 5, md: 8 } }}>
          <Box component="aside" sx={{ position: { md: 'sticky' }, top: { md: 100 }, alignSelf: 'start' }}>
            <Typography variant="overline" component="h2" color="text.secondary">
              Who it&apos;s for
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, mb: 4 }}>
              {book.audience}
            </Typography>
            <Typography variant="overline" component="h2" color="text.secondary">
              Reading offline
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Every chapter is a single self-contained HTML file that opens in any browser. Chapters can be downloaded
              individually; to keep links between chapters working, download the full book and keep its files together
              in one folder.
            </Typography>
          </Box>

          <Box>
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap', pb: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="h2" component="h2">
                Contents
              </Typography>
              <Box component="a" href={book.readUrl} sx={{ color: 'primary.main', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                Foreword &amp; subject index →
              </Box>
            </Box>

            {book.parts.map((part, pi) => (
              <Box key={part.title} component="section" sx={{ mt: { xs: 5, md: 6 } }}>
                <Typography variant="overline" component="p" color="primary">
                  Part {ROMAN[pi] ?? pi + 1}
                </Typography>
                <Typography variant="h3" component="h3" sx={{ mt: 0.5 }}>
                  {part.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75, mb: 1.5, maxWidth: 620 }}>
                  {part.summary}
                </Typography>

                <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
                  {part.chapters.map((ch) => (
                    <Box
                      component="li"
                      key={ch.number}
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: '3rem 1fr auto',
                        gap: { xs: 1.5, sm: 2 },
                        alignItems: 'start',
                        py: 2.25,
                        borderBottom: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      <Typography sx={{ fontFamily: fonts.mono, fontSize: '0.85rem', color: 'text.secondary', pt: '3px' }}>
                        {String(ch.number).padStart(2, '0')}
                      </Typography>
                      <Box>
                        <Box
                          component="a"
                          href={chapterUrl(book, ch)}
                          sx={{
                            fontFamily: fonts.serif,
                            fontSize: '1.2rem',
                            lineHeight: 1.3,
                            color: 'text.primary',
                            textDecoration: 'none',
                            '&:hover': { color: 'primary.main' },
                          }}
                        >
                          {ch.title}
                        </Box>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {ch.summary}
                        </Typography>
                      </Box>
                      <Tooltip title={`Download chapter ${ch.number} (${formatBytes(ch.size)})`}>
                        <IconButton
                          component="a"
                          href={chapterUrl(book, ch)}
                          download
                          size="small"
                          aria-label={`Download chapter ${ch.number}, ${ch.title}, ${formatBytes(ch.size)}`}
                          sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
                        >
                          <FileDownloadOutlined fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  ))}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </>
  );
}
