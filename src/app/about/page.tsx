import type { Metadata } from 'next';
import { Box, Container, Typography } from '@mui/material';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import { email } from '@/lib/profile';
import { fonts } from '@/theme/fonts';

export const metadata: Metadata = {
  title: 'About',
  description: 'Background, research areas and technical skills of Conrad D. Hougen.',
};

const facts = [
  { k: 'Role', v: 'Senior Research Scientist, Anduril Industries (Broomfield, CO)' },
  { k: 'PhD', v: 'Signal & Image Processing and ML, University of Michigan' },
  { k: 'Prior', v: 'Senior Engineer, Qualcomm CDMA Technologies' },
  { k: 'BS', v: 'Applied Math & ECE, University of Colorado Boulder' },
  { k: 'Email', v: email },
];

const researchAreas = [
  'Graph signal processing & information geometry',
  'Relational topic modeling & semantic embeddings',
  'Probabilistic graphical models & Bayesian networks',
  'Uncertain decision making & distributed consensus',
  'Model compression & edge deployment',
];

const expertise = [
  'Network estimation & graph epidemics',
  'Semantic & geometric search',
  'Heterogeneous data fusion',
  'Distributed real-time consensus algorithms',
];

const skills = [
  { k: 'Languages', v: 'C, Python, Rust, C++, MATLAB, Julia, Java' },
  {
    k: 'ML / AI',
    v: 'PyTorch, PyG, Scikit-Learn, FAISS, Sentence-Transformers, LangChain, PHATE, Pandas, NumPy, Gensim, NLTK, Matplotlib, Seaborn, NetworkX, HyperNetX, spaCy',
  },
  { k: 'MLOps & LLMs', v: 'HuggingFace, Ollama, Databricks, OpenSearch, Claude Code, Codex' },
  { k: 'Cloud & infra', v: 'Kubernetes, Docker, AWS EKS, Heroku, NextCloud' },
  { k: 'Software dev', v: 'GitHub, Perforce, JIRA, CircleCI, Jenkins, GitHub Actions, VSCode, PyCharm, SlickEdit' },
];

const prose = { fontSize: '1.125rem', lineHeight: 1.8, mb: 3 } as const;

function BulletList({ items }: { items: string[] }) {
  return (
    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {items.map((item) => (
        <Typography
          key={item}
          component="li"
          sx={{ py: 1.25, borderBottom: '1px solid', borderColor: 'divider', display: 'flex', gap: 1.5, '&::before': { content: '"—"', color: 'primary.main' } }}
        >
          {item}
        </Typography>
      ))}
    </Box>
  );
}

export default function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="Principled models for practical systems." />

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 320px' }, gap: { xs: 6, md: 10 } }}>
          <Box sx={{ maxWidth: 700 }}>
            <Typography sx={prose}>
              I am a machine learning, signal processing and AI researcher with professional software engineering and
              algorithms research experience. I graduated with a PhD in Signal &amp; Image Processing and Machine
              Learning from the University of Michigan in mid-2025, and joined Anduril Industries as a Research
              Scientist at the Broomfield, CO office in January 2026, where I was promoted to Senior Research
              Scientist in August 2026.
            </Typography>
            <Typography sx={prose}>
              My PhD research focused on probabilistic graphical models and network-based, temporally-evolving data.
              My thesis explored two main branches: (1) novel methods and empirical demonstrations related to
              uncertainty quantification in Bayesian networks, and (2) temporal and relational topic modeling using
              information-geometric embeddings for mathematically-justified and interpretable data mining within large
              document corpora. These works were developed during significant internship and fellowship collaborations
              with Army Research Lab and Pacific Northwest National Lab, respectively, which familiarized me with common
              objectives in defense and nuclear non-proliferation.
            </Typography>
            <Typography sx={prose}>
              Before my PhD, I worked as a Senior Engineer at Qualcomm CDMA Technologies, where I contributed to modem
              software running on the Snapdragon Hexagon DSP chip for 4G-LTE and NR-5G technologies. My undergraduate
              background is in Applied Mathematics and Electrical and Computer Engineering, with a focus on DSP and
              graph signal processing, from the University of Colorado Boulder.
            </Typography>
          </Box>

          <Box component="aside" sx={{ alignSelf: 'start', position: { md: 'sticky' }, top: { md: 100 }, borderTop: '2px solid', borderColor: 'text.primary', pt: 2 }}>
            <Typography variant="overline" component="h2" color="text.secondary">
              Quick facts
            </Typography>
            <Box component="dl" sx={{ m: 0, mt: 1 }}>
              {facts.map((f) => (
                <Box key={f.k} sx={{ py: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography component="dt" sx={{ fontFamily: fonts.mono, fontSize: '0.75rem', color: 'primary.main' }}>
                    {f.k}
                  </Typography>
                  <Typography component="dd" variant="body2" sx={{ m: 0, mt: 0.25, overflowWrap: 'anywhere' }}>
                    {f.v}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Box component="section" sx={{ mt: { xs: 9, md: 12 } }}>
          <SectionHeading index="01" title="Research areas" />
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 5, md: 8 } }}>
            <Box>
              <Typography variant="overline" component="h3" color="text.secondary" sx={{ mb: 1 }}>
                Core
              </Typography>
              <BulletList items={researchAreas} />
            </Box>
            <Box>
              <Typography variant="overline" component="h3" color="text.secondary" sx={{ mb: 1 }}>
                Additional expertise
              </Typography>
              <BulletList items={expertise} />
            </Box>
          </Box>
        </Box>

        <Box component="section" sx={{ mt: { xs: 9, md: 12 } }}>
          <SectionHeading index="02" title="Technical skills" />
          <Box component="dl" sx={{ m: 0 }}>
            {skills.map((s) => (
              <Box key={s.k} sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '180px 1fr' }, gap: { xs: 0.5, sm: 4 }, py: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                <Typography component="dt" sx={{ fontFamily: fonts.mono, fontSize: '0.82rem', color: 'primary.main', pt: '3px' }}>
                  {s.k}
                </Typography>
                <Typography component="dd" sx={{ m: 0 }}>
                  {s.v}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box component="section" sx={{ mt: { xs: 9, md: 12 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 7, md: 10 } }}>
          <Box>
            <Typography variant="overline" component="h2" color="primary">
              Philosophy
            </Typography>
            <Box
              component="blockquote"
              sx={{ m: 0, mt: 2, pl: 3, borderLeft: '3px solid', borderColor: 'primary.main', fontFamily: fonts.serif, fontSize: 'clamp(1.35rem, 2.4vw, 1.7rem)', lineHeight: 1.4 }}
            >
              I&apos;d rather build a system that knows when it doesn&apos;t know than one that confidently delivers
              wrong answers.
            </Box>
            <Typography color="text.secondary" sx={{ mt: 3 }}>
              The best ML systems emerge from tight collaboration between researchers who push theoretical boundaries
              and engineers who understand production constraints. Neither perspective alone is sufficient: we need
              models that are both principled and practical. My approach emphasizes reproducibility, interpretability
              and honest communication of uncertainty.
            </Typography>
          </Box>
          <Box>
            <Typography variant="overline" component="h2" color="primary">
              Beyond research
            </Typography>
            <Typography sx={{ mt: 2, fontSize: '1.125rem', lineHeight: 1.8 }}>
              I enjoy studying applied math algorithms, programming, and tinkering with embedded systems and generative
              AI tools. Outside of work you&apos;ll find me playing competitive ultimate frisbee, hiking, or doing
              anything that involves good sunlight and exercise.
            </Typography>
          </Box>
        </Box>
      </Container>
    </>
  );
}
