'use client';
import { experimental_extendTheme as extendTheme } from '@mui/material/styles';
import { fonts } from './fonts';

// Palette shares its ink and teal with the interactive books, so the site and
// the books read as one publication.
const theme = extendTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: { main: '#12645f', light: '#2f8a83', dark: '#0c4744', contrastText: '#ffffff' },
        secondary: { main: '#a8512b', light: '#c97a55', dark: '#7a3a1e', contrastText: '#ffffff' },
        background: { default: '#f7f6f2', paper: '#ffffff' },
        text: { primary: '#15212c', secondary: '#55626e' },
        divider: '#e2e0d8',
      },
    },
    dark: {
      palette: {
        primary: { main: '#7dd2c4', light: '#a6e3d9', dark: '#4fb3a4', contrastText: '#0f161b' },
        secondary: { main: '#e39a72', light: '#efbb9e', dark: '#c27650', contrastText: '#0f161b' },
        background: { default: '#0f161b', paper: '#151e25' },
        text: { primary: '#e7edf1', secondary: '#9fb0bc' },
        divider: '#26333d',
      },
    },
  },
  shape: { borderRadius: 8 },
  typography: {
    fontFamily: fonts.sans,
    h1: {
      fontFamily: fonts.serif,
      fontWeight: 500,
      fontSize: 'clamp(2.5rem, 6vw, 4.25rem)',
      lineHeight: 1.04,
      letterSpacing: '-0.025em',
    },
    h2: {
      fontFamily: fonts.serif,
      fontWeight: 500,
      fontSize: 'clamp(1.85rem, 3.4vw, 2.5rem)',
      lineHeight: 1.15,
      letterSpacing: '-0.015em',
    },
    h3: { fontFamily: fonts.serif, fontWeight: 500, fontSize: '1.6rem', lineHeight: 1.25, letterSpacing: '-0.01em' },
    h4: { fontFamily: fonts.serif, fontWeight: 500, fontSize: '1.3rem', lineHeight: 1.3 },
    h5: { fontWeight: 600, fontSize: '1.075rem', lineHeight: 1.4 },
    h6: { fontWeight: 600, fontSize: '0.975rem', lineHeight: 1.45 },
    subtitle1: { fontSize: '1.2rem', lineHeight: 1.6 },
    body1: { fontSize: '1.0625rem', lineHeight: 1.7 },
    body2: { fontSize: '0.95rem', lineHeight: 1.62 },
    overline: {
      fontFamily: fonts.mono,
      fontSize: '0.72rem',
      fontWeight: 500,
      letterSpacing: '0.14em',
      lineHeight: 1.6,
    },
    caption: { fontSize: '0.82rem', lineHeight: 1.5 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 6, padding: '9px 18px' },
        sizeSmall: { padding: '5px 12px' },
        sizeLarge: { padding: '12px 22px', fontSize: '1rem' },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 6, fontWeight: 500 },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
    },
    MuiCard: {
      defaultProps: { variant: 'outlined' },
      styleOverrides: {
        root: { borderRadius: 12 },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'hover' },
      styleOverrides: { root: { textUnderlineOffset: '3px' } },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: 'var(--mui-palette-divider)' } },
    },
  },
});

export default theme;
