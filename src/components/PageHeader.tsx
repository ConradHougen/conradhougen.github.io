import { Box, Container, Typography } from '@mui/material';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  lede?: React.ReactNode;
  children?: React.ReactNode;
}

/** Shared top-of-page block: mono eyebrow, serif title, optional lede. */
export default function PageHeader({ eyebrow, title, lede, children }: PageHeaderProps) {
  return (
    <Box component="header" sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg" sx={{ pt: { xs: 7, md: 11 }, pb: { xs: 5, md: 7 } }}>
        <Typography variant="overline" component="p" color="primary" sx={{ mb: 2 }}>
          {eyebrow}
        </Typography>
        <Typography variant="h1" sx={{ maxWidth: 900 }}>
          {title}
        </Typography>
        {lede && (
          <Typography variant="subtitle1" color="text.secondary" sx={{ mt: 3, maxWidth: 720 }}>
            {lede}
          </Typography>
        )}
        {children}
      </Container>
    </Box>
  );
}
