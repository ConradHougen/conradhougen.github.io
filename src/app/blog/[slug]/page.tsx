import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { getPostBySlug, getAllPostSlugs } from '@/lib/blog';
import { fonts } from '@/theme/fonts';

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

function formatDate(date: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  return (
    <Container maxWidth="md" component="article" sx={{ pt: { xs: 4, md: 5 } }}>
      <Button component={Link} href="/blog" startIcon={<ArrowBackIcon />} size="small" sx={{ color: 'text.secondary', ml: -1.5 }}>
        All posts
      </Button>

      <Box component="header" sx={{ mt: { xs: 5, md: 7 }, mb: { xs: 5, md: 7 }, maxWidth: 720, mx: 'auto' }}>
        <Typography variant="overline" component="p" color="primary">
          {formatDate(post.date)}
        </Typography>
        <Typography variant="h1" sx={{ mt: 2, fontSize: 'clamp(2.2rem, 5vw, 3.4rem)' }}>
          {post.title}
        </Typography>
        {post.excerpt && (
          <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 2.5 }}>
            {post.excerpt}
          </Typography>
        )}
        {post.tags.length > 0 && (
          <Stack direction="row" flexWrap="wrap" sx={{ gap: '4px 14px', mt: 3 }}>
            {post.tags.map((t) => (
              <Typography key={t} sx={{ fontFamily: fonts.mono, fontSize: '0.76rem', color: 'text.secondary' }}>
                #{t.replace(/\s+/g, '-')}
              </Typography>
            ))}
          </Stack>
        )}
      </Box>

      <Box
        sx={{
          maxWidth: 720,
          mx: 'auto',
          pt: { xs: 4, md: 5 },
          borderTop: '1px solid',
          borderColor: 'divider',
          fontSize: '1.125rem',
          lineHeight: 1.8,
          '& > :first-child': { mt: 0 },
          '& h1, & h2, & h3': { fontFamily: fonts.serif, fontWeight: 500, lineHeight: 1.25, letterSpacing: '-0.01em' },
          '& h1': { fontSize: '2rem', mt: 6, mb: 2 },
          '& h2': { fontSize: '1.65rem', mt: 6, mb: 2 },
          '& h3': { fontSize: '1.3rem', mt: 4, mb: 1.5 },
          '& p': { my: 2.5 },
          '& ul, & ol': { pl: 3, my: 2.5 },
          '& li': { mb: 1 },
          '& li::marker': { color: 'primary.main' },
          '& strong': { fontWeight: 600 },
          '& a': { color: 'primary.main', textUnderlineOffset: '3px' },
          '& pre': {
            bgcolor: 'var(--site-soft)',
            border: '1px solid',
            borderColor: 'divider',
            p: 2.5,
            borderRadius: 2,
            overflowX: 'auto',
            fontSize: '0.9rem',
            lineHeight: 1.6,
          },
          '& code': { fontFamily: fonts.mono, fontSize: '0.88em' },
          '& :not(pre) > code': { bgcolor: 'var(--site-soft)', px: 0.75, py: 0.25, borderRadius: 1 },
          '& blockquote': {
            m: 0,
            my: 4,
            pl: 3,
            borderLeft: '3px solid',
            borderColor: 'primary.main',
            fontFamily: fonts.serif,
            fontSize: '1.3rem',
            color: 'text.secondary',
          },
          '& hr': { border: 0, borderTop: '1px solid', borderColor: 'divider', my: 6 },
          '& img': { maxWidth: '100%', borderRadius: 2 },
        }}
        dangerouslySetInnerHTML={{ __html: post.content || '' }}
      />
    </Container>
  );
}
