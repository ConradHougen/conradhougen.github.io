import type { Metadata } from 'next';
import { Box, Chip, Container, Stack, Typography } from '@mui/material';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import { fonts } from '@/theme/fonts';

export const metadata: Metadata = {
  title: 'Career',
  description: 'Work experience, education and research contributions of Conrad D. Hougen.',
};

interface Entry {
  dates: string;
  title: string;
  org: string;
  body?: string;
  details?: { k: string; v: React.ReactNode }[];
  tags?: string[];
}

const work: Entry[] = [
  {
    dates: 'Aug 2026 – Present',
    title: 'Senior Research Scientist',
    org: 'Anduril Industries · Broomfield, CO',
    body: 'Applied research in autonomous systems and defense technologies. Contributing to national security missions through ML research, probabilistic decision-making and real-time inference systems that operate reliably in adversarial and resource-constrained environments.',
    tags: ['Autonomous Systems', 'Distributed Systems', 'Microservice Architecture', 'Rust', 'Python', 'Kubernetes', 'Docker'],
  },
  {
    dates: 'Jan 2026 – Aug 2026',
    title: 'Research Scientist',
    org: 'Anduril Industries · Broomfield, CO',
    body: 'Joined Anduril as a Research Scientist working on ML research and probabilistic decision-making for autonomous systems; promoted to Senior Research Scientist after eight months.',
  },
  {
    dates: 'Sep 2019 – Jun 2025',
    title: 'Graduate Research Assistant',
    org: 'University of Michigan · Ann Arbor, MI',
    body: 'Doctoral research in probabilistic graphical models and network-based, temporally-evolving data. Developed methods for uncertainty quantification in Bayesian networks and temporal/relational topic modeling using information-geometric embeddings, in collaboration with Army Research Lab and Pacific Northwest National Lab.',
    tags: ['Bayesian Networks', 'Topic Modeling', 'Information Geometry', 'Graph Signal Processing', 'PyTorch'],
  },
  {
    dates: 'Jul 2015 – Mar 2019',
    title: 'Senior Software Engineer',
    org: 'Qualcomm CDMA Technologies · San Diego, CA',
    body: 'Modem software for the Snapdragon Hexagon DSP across 4G-LTE and NR-5G. Signal processing algorithms, cross-functional technical leadership, performance optimization under real-time constraints, and hardware-software co-design for wireless systems.',
    tags: ['DSP Programming', '4G-LTE / 5G-NR', 'C++', 'Embedded Systems', 'Signal Processing', 'MATLAB'],
  },
];

const education: Entry[] = [
  {
    dates: '2019 – 2025',
    title: 'PhD, Electrical Engineering and Computer Science',
    org: 'University of Michigan, Ann Arbor',
    details: [
      { k: 'Track', v: 'Signal & Image Processing and Machine Learning' },
      { k: 'Dissertation', v: 'Multi-Scale Topic Manifold Learning and Uncertain Decision Making in Bayesian Networks' },
      {
        k: 'Focus',
        v: 'Probabilistic graphical models, temporally-evolving network data, uncertainty quantification in Bayesian networks, temporal and relational topic modeling, information-geometric embeddings.',
      },
      { k: 'Collaborations', v: 'Army Research Lab (internship), Pacific Northwest National Lab (fellowship)' },
      {
        k: 'Read',
        v: (
          <Box
            component="a"
            href="https://deepblue.lib.umich.edu/items/b41ca6cc-acfc-41e8-be3d-53376b291dfa"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: 'primary.main', fontWeight: 600 }}
          >
            Dissertation on Deep Blue ↗
          </Box>
        ),
      },
    ],
  },
  {
    dates: '2011 – 2015',
    title: 'BS Applied Mathematics, BS Electrical and Computer Engineering',
    org: 'University of Colorado Boulder',
    details: [
      { k: 'Honors', v: 'Summa Cum Laude' },
      { k: 'Minor', v: 'Computer Science' },
      { k: 'Focus', v: 'Digital and graph signal processing, communications systems, embedded systems engineering' },
    ],
  },
];

const contributions = [
  {
    title: 'Uncertainty quantification',
    body: 'Second-order learning and belief propagation in Bayesian networks, enabling uncertainty-aware decisions in distributed systems with heterogeneous data fusion.',
  },
  {
    title: 'Topic modeling',
    body: 'Information-geometric embeddings for temporal and relational topic modeling, giving mathematically-justified, interpretable semantic search in large corpora.',
  },
  {
    title: 'Defense applications',
    body: 'Graph signal processing and probabilistic methods applied to defense and nuclear non-proliferation through ARL and PNNL collaborations.',
  },
  {
    title: 'Production systems',
    body: 'Real-time signal processing on resource-constrained embedded DSPs, shipped in modem software on millions of devices.',
  },
];

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <Box component="ol" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {entries.map((e) => (
        <Box
          component="li"
          key={e.title}
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '200px 1fr' },
            gap: { xs: 1, md: 6 },
            py: { xs: 4, md: 5 },
            borderBottom: '1px solid',
            borderColor: 'divider',
            '&:first-of-type': { pt: 0 },
          }}
        >
          <Typography sx={{ fontFamily: fonts.mono, fontSize: '0.82rem', color: 'text.secondary', pt: { md: '6px' } }}>{e.dates}</Typography>
          <Box>
            <Typography variant="h3" component="h3">
              {e.title}
            </Typography>
            <Typography sx={{ color: 'primary.main', fontWeight: 500, mt: 0.5 }}>{e.org}</Typography>
            {e.body && (
              <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 720 }}>
                {e.body}
              </Typography>
            )}
            {e.details && (
              <Box component="dl" sx={{ m: 0, mt: 2, maxWidth: 720 }}>
                {e.details.map((d) => (
                  <Box key={d.k} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '130px 1fr' }, gap: { xs: 0, sm: 2 }, py: 0.75 }}>
                    <Typography component="dt" variant="body2" sx={{ fontWeight: 600 }}>
                      {d.k}
                    </Typography>
                    <Typography component="dd" variant="body2" color="text.secondary" sx={{ m: 0 }}>
                      {d.v}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}
            {e.tags && (
              <Stack direction="row" flexWrap="wrap" sx={{ gap: 0.75, mt: 2.5 }}>
                {e.tags.map((t) => (
                  <Chip key={t} label={t} size="small" sx={{ bgcolor: 'var(--site-accent-soft)', color: 'text.primary', fontSize: '0.78rem' }} />
                ))}
              </Stack>
            )}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

export default function Career() {
  return (
    <>
      <PageHeader
        eyebrow="Career"
        title="From modem firmware to probabilistic decision systems."
        lede="A decade across production embedded software, doctoral research in Bayesian networks and topic modeling, and applied research for autonomous systems."
      />
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Box component="section">
          <SectionHeading index="01" title="Work experience" />
          <Timeline entries={work} />
        </Box>

        <Box component="section" sx={{ mt: { xs: 9, md: 12 } }}>
          <SectionHeading index="02" title="Education" />
          <Timeline entries={education} />
        </Box>

        <Box component="section" sx={{ mt: { xs: 9, md: 12 } }}>
          <SectionHeading index="03" title="Key research contributions" />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            {contributions.map((c) => (
              <Box key={c.title} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3, p: { xs: 3, md: 4 }, bgcolor: 'background.paper' }}>
                <Typography variant="h4" component="h3">
                  {c.title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
                  {c.body}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </>
  );
}
