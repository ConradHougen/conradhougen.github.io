import type { Metadata } from 'next';
import { Newsreader, Inter, JetBrains_Mono } from 'next/font/google';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import Box from '@mui/material/Box';
import Providers from '@/components/Providers';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import './globals.css';

const serif = Newsreader({
  subsets: ['latin'],
  axes: ['opsz'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://conradhougen.github.io'),
  title: {
    default: 'Conrad D. Hougen — Senior Research Scientist',
    template: '%s · Conrad D. Hougen',
  },
  description:
    'Senior research scientist working on Bayesian networks, uncertainty quantification, graph learning and reliable ML systems. Author of interactive technical books.',
  keywords: ['machine learning', 'Bayesian networks', 'uncertainty quantification', 'graph signal processing', 'statistics'],
  openGraph: {
    title: 'Conrad D. Hougen',
    description: 'Senior research scientist, engineer and author of interactive technical books.',
    url: 'https://conradhougen.github.io',
    siteName: 'Conrad D. Hougen',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <InitColorSchemeScript defaultMode="system" />
        <Providers>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navigation />
            <Box component="main" sx={{ flexGrow: 1 }}>
              {children}
            </Box>
            <Footer />
          </Box>
        </Providers>
      </body>
    </html>
  );
}
