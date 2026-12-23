import type { Metadata } from 'next';
import Link from 'next/link';
import { Box, Container, Stack, Typography } from '@mui/material';
import PageHeader from '@/components/PageHeader';
import { getAllPosts } from '@/lib/blog';
import { fonts } from '@/theme/fonts';

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Essays and tutorials on graph theory, probabilistic methods, AI/ML, software engineering and embedded systems.',
};

function formatDate(date: string) {
  // Parse as local noon so a bare YYYY-MM-DD never shifts a day across time zones.
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

const topics = [
  'Structure-aware learning with graphs and manifolds',
  'Bayesian networks, calibration and uncertainty-aware decisions',
  'Evaluation harnesses and observability for AI systems',
  'Software engineering for scalable and real-time systems',
];

export default function Blog() {
  const posts = getAllPosts();

  return (
    <>
      <PageHeader
        eyebrow="Blog"
        title="Notes from the lab bench."
        lede="Opinion pieces and tutorials on graph theory, software engineering, probabilistic methods, AI/ML, embedded systems and whatever else proves interesting."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 280px' }, gap: { xs: 7, md: 10 } }}>
          <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
            {posts.length === 0 && <Typography color="text.secondary">Posts are on the way.</Typography>}
            {posts.map((post) => (
              <Box component="li" key={post.slug} sx={{ borderBottom: '1px solid', borderColor: 'divider', '&:first-of-type a': { pt: 0 } }}>
                <Box
                  component={Link}
                  href={`/blog/${post.slug}`}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '150px 1fr' },
                    gap: { xs: 1, sm: 4 },
                    py: 4,
                    textDecoration: 'none',
                    color: 'inherit',
                    '&:hover h2': { color: 'primary.main' },
                  }}
                >
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: '0.8rem', color: 'text.secondary', pt: { sm: '8px' } }}>
                    {formatDate(post.date)}
                  </Typography>
                  <Box>
                    <Typography variant="h3" component="h2" sx={{ transition: 'color .15s' }}>
                      {post.title}
                    </Typography>
                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                      {post.excerpt}
                    </Typography>
                    {post.tags.length > 0 && (
                      <Stack direction="row" flexWrap="wrap" sx={{ gap: '4px 14px', mt: 1.5 }}>
                        {post.tags.map((t) => (
                          <Typography key={t} sx={{ fontFamily: fonts.mono, fontSize: '0.74rem', color: 'text.secondary' }}>
                            #{t.replace(/\s+/g, '-')}
                          </Typography>
                        ))}
                      </Stack>
                    )}
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>

          <Box component="aside" sx={{ alignSelf: 'start', borderTop: '2px solid', borderColor: 'text.primary', pt: 2 }}>
            <Typography variant="overline" component="h2" color="text.secondary">
              Topics to expect
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 1 }}>
              {topics.map((t) => (
                <Typography key={t} component="li" variant="body2" sx={{ py: 1.25, borderBottom: '1px solid', borderColor: 'divider' }}>
                  {t}
                </Typography>
              ))}
            </Box>
          </Box>
        </Box>
      </Container>
    </>
  );
}
