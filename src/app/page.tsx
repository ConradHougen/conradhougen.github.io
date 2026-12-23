import Link from 'next/link';
import { Box, Button, Chip, Container, Stack, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import BookCover from '@/components/BookCover';
import SectionHeading from '@/components/SectionHeading';
import { getAllBooks } from '@/lib/books';
import { getAllPosts } from '@/lib/blog';
import { fonts } from '@/theme/fonts';

const focusAreas = [
  'Graph signal processing',
  'Relational topic modeling',
  'Uncertain Bayesian networks',
  'Distributed & embedded systems',
];

const glance = [
  { label: 'Now', value: 'Senior Research Scientist, Anduril Industries' },
  { label: 'PhD', value: 'EECS, University of Michigan, 2025' },
  { label: 'Before', value: 'Senior Engineer, Qualcomm' },
  { label: 'BS', value: 'Applied Math & ECE, CU Boulder' },
];

const tools = ['C', 'Python', 'Rust', 'PyTorch', 'FAISS', 'Kubernetes', 'Docker', 'Nix', 'NetworkX', 'Scikit-Learn'];

const research = [
  {
    title: 'Semantic embeddings & RAG',
    body: 'Information-geometric methods for topic trend analysis, semantic vector search and retrieval-augmented generation using FAISS, Sentence-Transformers and manifold learning.',
  },
  {
    title: 'Bayesian networks & uncertainty',
    body: 'Second-order learning and inference for uncertainty quantification, distributed decision-making and causal inference, including the Second-Order Loopy Belief Propagation algorithm.',
  },
  {
    title: 'Research to production',
    body: 'Peer-reviewed work at IEEE CAMSAP, MLSP, FUSION and the Harvard Data Science Review; national-lab fellowships with PNNL and ARL; production software for Anduril Lattice and Qualcomm Snapdragon.',
  },
];

const selectedWork = [
  {
    title: 'Geometric embeddings for semantic graph search & RAG',
    body: 'Information-geometric methods for topic trend analysis and semantic vector search across large corpora (arXiv, OSTI, Scopus). Built the MSTML framework for relational and longitudinal semantic embeddings, with applications to trustworthy AI and retrieval.',
  },
  {
    title: 'Multiscale relational topic modeling',
    body: 'Multimodal, multiscale learning for relational and longitudinal text, developed during a multi-year PNNL fellowship. Published a geometry-driven longitudinal topic model in HDSR and a multiscale method for relational topic alignment at CAMSAP 2025.',
  },
  {
    title: 'Second-order Bayesian networks',
    body: 'Learning and inference algorithms that propagate means and variances for uncertainty-aware decisions, including SOLBP for distributed inference. Army Research Lab collaboration published at MLSP 2021 and FUSION 2022.',
  },
  {
    title: 'Production modem software, Qualcomm Snapdragon',
    body: 'Primary point of contact for modem DSP clock and voltage control. C, C++, Python and Hexagon assembly for 4G LTE and 5G, running on millions of devices.',
  },
];

export default function Home() {
  const book = getAllBooks()[0];
  const posts = getAllPosts().slice(0, 2);

  return (
    <>
      {/* Hero */}
      <Container maxWidth="lg" sx={{ pt: { xs: 8, md: 14 }, pb: { xs: 8, md: 12 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 340px' }, gap: { xs: 6, md: 10 }, alignItems: 'end' }}>
          <Box>
            <Typography variant="overline" component="p" color="primary" sx={{ mb: 3 }}>
              Senior research scientist · Engineer · Author
            </Typography>
            <Typography variant="h1" sx={{ fontSize: 'clamp(3rem, 8vw, 5.5rem)' }}>
              Conrad D. Hougen
            </Typography>
            <Typography sx={{ fontFamily: fonts.serif, fontSize: 'clamp(1.25rem, 2.4vw, 1.6rem)', lineHeight: 1.45, mt: 3.5, maxWidth: 680 }}>
              I build probabilistic models and decision systems that know what they don&apos;t know, from geometric
              embeddings and Bayesian networks to production software on millions of devices.
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 3.5, display: 'flex', flexWrap: 'wrap', gap: '6px 20px' }}>
              {focusAreas.map((a) => (
                <Typography key={a} component="li" sx={{ fontFamily: fonts.mono, fontSize: '0.8rem', color: 'text.secondary', '&::before': { content: '"/ "', color: 'primary.main' } }}>
                  {a}
                </Typography>
              ))}
            </Box>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 5 }}>
              <Button component={Link} href="/career" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>
                Experience
              </Button>
              <Button component={Link} href="/books" variant="outlined" size="large">
                Read the books
              </Button>
              <Button component={Link} href="/contact" size="large">
                Get in touch
              </Button>
            </Stack>
          </Box>

          <Box sx={{ borderTop: '2px solid', borderColor: 'text.primary', pt: 2 }}>
            <Typography variant="overline" component="p" color="text.secondary">
              At a glance
            </Typography>
            <Box component="dl" sx={{ m: 0, mt: 1 }}>
              {glance.map((g) => (
                <Box key={g.label} sx={{ display: 'grid', gridTemplateColumns: '64px 1fr', py: 1.25, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography component="dt" sx={{ fontFamily: fonts.mono, fontSize: '0.78rem', color: 'primary.main', pt: '3px' }}>
                    {g.label}
                  </Typography>
                  <Typography component="dd" variant="body2" sx={{ m: 0 }}>
                    {g.value}
                  </Typography>
                </Box>
              ))}
            </Box>
            <Stack direction="row" flexWrap="wrap" sx={{ gap: 0.75, mt: 2.5 }}>
              {tools.map((t) => (
                <Chip key={t} label={t} size="small" variant="outlined" sx={{ fontFamily: fonts.mono, fontSize: '0.72rem', borderColor: 'divider' }} />
              ))}
            </Stack>
          </Box>
        </Box>
      </Container>

      {/* Featured book */}
      {book && (
        <Box component="section" sx={{ bgcolor: 'var(--site-soft)', borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}>
          <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '240px 1fr' }, gap: { xs: 5, md: 8 }, alignItems: 'center' }}>
              <Box component={Link} href={`/books/${book.slug}`} aria-label={book.title} sx={{ justifySelf: { xs: 'center', md: 'start' }, transition: 'transform .25s', '&:hover': { transform: 'translateY(-4px) rotate(-0.6deg)' } }}>
                <BookCover title={book.title} subtitle={book.subtitle} volume={book.volume} color={book.coverColor} width={{ xs: 200, md: 240 }} />
              </Box>
              <Box>
                <Typography variant="overline" component="p" color="primary">
                  New · Interactive book · Volume {book.volume}
                </Typography>
                <Typography variant="h2" component="h2" sx={{ mt: 1.5, maxWidth: 620 }}>
                  {book.title}
                </Typography>
                <Typography sx={{ fontFamily: fonts.serif, fontStyle: 'italic', fontSize: '1.2rem', color: 'text.secondary', mt: 1 }}>
                  {book.subtitle}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 2.5, maxWidth: 620 }}>
                  {book.chapterCount} chapters of derivations, worked examples and interactive experiments, from
                  probability distributions and Fisher information to bandits, Monte Carlo tree search and multi-agent
                  decisions. Free to read online or download.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ mt: 4 }}>
                  <Button component="a" href={book.readUrl} variant="contained" endIcon={<ArrowForwardIcon />}>
                    Start reading
                  </Button>
                  <Button component={Link} href={`/books/${book.slug}`} variant="outlined">
                    Contents &amp; downloads
                  </Button>
                </Stack>
              </Box>
            </Box>
          </Container>
        </Box>
      )}

      {/* Research */}
      <Container maxWidth="lg" component="section" sx={{ pt: { xs: 9, md: 13 } }}>
        <SectionHeading index="01" title="What I work on" />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: { xs: 4, md: 6 } }}>
          {research.map((r, i) => (
            <Box key={r.title}>
              <Typography sx={{ fontFamily: fonts.serif, fontStyle: 'italic', fontSize: '2.4rem', lineHeight: 1, color: 'primary.main', mb: 2 }}>
                {['i', 'ii', 'iii'][i]}.
              </Typography>
              <Typography variant="h4" component="h3" sx={{ mb: 1.5 }}>
                {r.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {r.body}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Selected work */}
      <Container maxWidth="lg" component="section" sx={{ pt: { xs: 9, md: 13 } }}>
        <SectionHeading
          index="02"
          title="Selected work"
          action={
            <Button component={Link} href="/career" endIcon={<ArrowForwardIcon />} size="small">
              Full career
            </Button>
          }
        />
        <Box>
          {selectedWork.map((w) => (
            <Box
              key={w.title}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
                gap: { xs: 1, md: 6 },
                py: 3.5,
                borderBottom: '1px solid',
                borderColor: 'divider',
                '&:first-of-type': { pt: 0 },
              }}
            >
              <Typography variant="h4" component="h3">
                {w.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {w.body}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Writing */}
      {posts.length > 0 && (
        <Container maxWidth="lg" component="section" sx={{ pt: { xs: 9, md: 13 } }}>
          <SectionHeading
            index="03"
            title="Recent writing"
            action={
              <Button component={Link} href="/blog" endIcon={<ArrowForwardIcon />} size="small">
                All posts
              </Button>
            }
          />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: 6 } }}>
            {posts.map((p) => (
              <Box
                key={p.slug}
                component={Link}
                href={`/blog/${p.slug}`}
                sx={{ textDecoration: 'none', color: 'inherit', '&:hover h3': { color: 'primary.main' } }}
              >
                <Typography variant="overline" component="p" color="text.secondary">
                  {new Date(`${p.date}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </Typography>
                <Typography variant="h3" component="h3" sx={{ mt: 1, transition: 'color .15s' }}>
                  {p.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                  {p.excerpt}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      )}

      {/* Closing */}
      <Container maxWidth="lg" component="section" sx={{ pt: { xs: 10, md: 14 } }}>
        <Box sx={{ borderRadius: 4, bgcolor: 'primary.main', color: 'primary.contrastText', p: { xs: 4, md: 7 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr auto' }, gap: 4, alignItems: 'center' }}>
          <Box>
            <Typography variant="h2" component="h2">
              Let&apos;s build something reliable.
            </Typography>
            <Typography sx={{ mt: 1.5, opacity: 0.85, maxWidth: 560 }}>
              If you&apos;re working on structure-aware models, uncertainty calibration or production-grade ML
              systems, I&apos;d be glad to talk.
            </Typography>
          </Box>
          <Button component={Link} href="/contact" size="large" variant="contained" endIcon={<ArrowForwardIcon />} sx={{ bgcolor: 'background.paper', color: 'text.primary', '&:hover': { bgcolor: 'background.default' } }}>
            Get in touch
          </Button>
        </Box>
      </Container>
    </>
  );
}
