'use client';
import Link from 'next/link';
import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import CopyEmailButton from './CopyEmailButton';
import { navItems } from './Navigation';
import { profileLinks } from '@/lib/profile';
import { fonts } from '@/theme/fonts';

const linkSx = {
  color: 'text.secondary',
  textDecoration: 'none',
  fontSize: '0.94rem',
  '&:hover': { color: 'text.primary' },
} as const;

export default function Footer() {
  return (
    <Box component="footer" sx={{ borderTop: '1px solid', borderColor: 'divider', mt: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
        <Grid container spacing={5}>
          <Grid item xs={12} md={6}>
            <Typography sx={{ fontFamily: fonts.serif, fontSize: '1.5rem', mb: 1.5 }}>Conrad D. Hougen</Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420, mb: 3 }}>
              Senior research scientist and engineer working on probabilistic models, graph learning and decision-making
              under uncertainty.
            </Typography>
            <CopyEmailButton />
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography variant="overline" component="p" color="text.secondary" sx={{ mb: 1.5 }}>
              Site
            </Typography>
            <Stack spacing={1}>
              {navItems.map((item) => (
                <Box key={item.href} component={Link} href={item.href} sx={linkSx}>
                  {item.label}
                </Box>
              ))}
            </Stack>
          </Grid>
          <Grid item xs={6} md={3}>
            <Typography variant="overline" component="p" color="text.secondary" sx={{ mb: 1.5 }}>
              Elsewhere
            </Typography>
            <Stack spacing={1}>
              {profileLinks.map((l) => (
                <Box key={l.label} component="a" href={l.href} target="_blank" rel="noopener noreferrer" sx={linkSx}>
                  {l.label} ↗
                </Box>
              ))}
            </Stack>
          </Grid>
        </Grid>
        <Typography variant="caption" color="text.secondary" component="p" sx={{ mt: 6 }}>
          © {new Date().getFullYear()} Conrad D. Hougen
        </Typography>
      </Container>
    </Box>
  );
}
