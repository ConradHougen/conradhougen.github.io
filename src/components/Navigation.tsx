'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box, Container, Drawer, IconButton, Stack, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import ThemeToggle from './ThemeToggle';
import { fonts } from '@/theme/fonts';

export const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Career', href: '/career' },
  { label: 'About', href: '/about' },
  { label: 'Books', href: '/books' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

function Wordmark() {
  return (
    <Box
      component={Link}
      href="/"
      sx={{ display: 'flex', alignItems: 'center', gap: 1.5, textDecoration: 'none', color: 'text.primary' }}
    >
      <Box
        aria-hidden
        sx={{
          width: 34,
          height: 34,
          borderRadius: '8px',
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
          display: 'grid',
          placeItems: 'center',
          fontFamily: fonts.serif,
          fontSize: '1.15rem',
          fontStyle: 'italic',
          lineHeight: 1,
        }}
      >
        ch
      </Box>
      <Typography component="span" sx={{ fontFamily: fonts.serif, fontSize: '1.2rem', fontWeight: 500, letterSpacing: '-0.01em' }}>
        Conrad Hougen
      </Typography>
    </Box>
  );
}

export default function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        bgcolor: 'var(--site-header-bg)',
        backdropFilter: 'saturate(160%) blur(12px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', height: 68 }}>
        <Wordmark />
        <Box sx={{ flexGrow: 1 }} />

        <Stack component="nav" aria-label="Main" direction="row" spacing={0.5} sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }}>
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Box
                key={item.href}
                component={Link}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                sx={{
                  position: 'relative',
                  px: 1.5,
                  py: 1,
                  fontSize: '0.94rem',
                  fontWeight: 500,
                  textDecoration: 'none',
                  color: active ? 'text.primary' : 'text.secondary',
                  transition: 'color .15s',
                  '&:hover': { color: 'text.primary' },
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    left: 12,
                    right: 12,
                    bottom: 2,
                    height: 2,
                    borderRadius: 1,
                    bgcolor: 'primary.main',
                    transform: active ? 'scaleX(1)' : 'scaleX(0)',
                    transition: 'transform .2s',
                  },
                }}
              >
                {item.label}
              </Box>
            );
          })}
        </Stack>

        <ThemeToggle />
        <IconButton
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          sx={{ display: { md: 'none' }, ml: 0.5, color: 'text.primary' }}
        >
          <MenuIcon />
        </IconButton>
      </Container>

      <Drawer
        anchor="right"
        open={open}
        onClose={() => setOpen(false)}
        PaperProps={{ sx: { width: 'min(320px, 86vw)', bgcolor: 'background.default', backgroundImage: 'none' } }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', p: 1.5 }}>
          <IconButton aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Stack component="nav" aria-label="Main" sx={{ px: 3 }}>
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Box
                key={item.href}
                component={Link}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
                sx={{
                  py: 1.5,
                  borderBottom: '1px solid',
                  borderColor: 'divider',
                  fontFamily: fonts.serif,
                  fontSize: '1.5rem',
                  textDecoration: 'none',
                  color: active ? 'primary.main' : 'text.primary',
                }}
              >
                {item.label}
              </Box>
            );
          })}
        </Stack>
      </Drawer>
    </Box>
  );
}
