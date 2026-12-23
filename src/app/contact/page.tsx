import type { Metadata } from 'next';
import { Box, Container, Typography } from '@mui/material';
import PageHeader from '@/components/PageHeader';
import CopyEmailButton from '@/components/CopyEmailButton';
import { profileLinks } from '@/lib/profile';
import { fonts } from '@/theme/fonts';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with Conrad D. Hougen about research collaborations, consulting or hard ML problems.',
};

const interests = [
  'Graph ML and graph signal processing',
  'Bayesian methods and uncertainty quantification',
  'Multi-resolution geometric learning',
  'Distributed computational intelligence',
  'Embedded systems and edge computing',
  'Probabilistic and randomized algorithms',
];

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        lede="I'm always interested in research collaborations, consulting opportunities and challenging ML problems. Email is the best way to start a conversation; I typically reply within a day or two."
      >
        <Box sx={{ mt: 4 }}>
          <CopyEmailButton size="large" />
        </Box>
      </PageHeader>

      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 9 } }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 7, md: 10 } }}>
          <Box component="section">
            <Typography variant="overline" component="h2" color="text.secondary">
              Profiles
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 1 }}>
              {profileLinks.map((l) => (
                <Box component="li" key={l.label}>
                  <Box
                    component="a"
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    sx={{
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: 2,
                      py: 2,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      textDecoration: 'none',
                      color: 'text.primary',
                      '&:hover .label': { color: 'primary.main' },
                      '&:hover .arrow': { transform: 'translate(2px, -2px)', color: 'primary.main' },
                    }}
                  >
                    <Box>
                      <Typography className="label" sx={{ fontFamily: fonts.serif, fontSize: '1.4rem', transition: 'color .15s' }}>
                        {l.label}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {l.note}
                      </Typography>
                    </Box>
                    <Box className="arrow" aria-hidden sx={{ color: 'text.secondary', transition: 'transform .15s, color .15s', fontSize: '1.2rem' }}>
                      ↗
                    </Box>
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>

          <Box component="section">
            <Typography variant="overline" component="h2" color="text.secondary">
              Especially interested in
            </Typography>
            <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, mt: 1 }}>
              {interests.map((i, n) => (
                <Box component="li" key={i} sx={{ display: 'flex', gap: 2, py: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography sx={{ fontFamily: fonts.mono, fontSize: '0.8rem', color: 'primary.main', pt: '4px' }}>
                    {String(n + 1).padStart(2, '0')}
                  </Typography>
                  <Typography>{i}</Typography>
                </Box>
              ))}
            </Box>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
              For anything time-sensitive, put &ldquo;URGENT&rdquo; in the subject line.
            </Typography>
          </Box>
        </Box>
      </Container>
    </>
  );
}
