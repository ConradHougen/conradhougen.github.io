import { Box } from '@mui/material';
import { fonts } from '@/theme/fonts';

interface BookCoverProps {
  title: string;
  subtitle?: string;
  volume: number;
  color: string;
  /** Rendered width; height follows a 3:4 aspect ratio. */
  width?: number | string | Record<string, number | string>;
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

/** A family of Gaussian densities drawn as an SVG path, used as cover art. */
function densityPath(mu: number, sigma: number, height: number): string {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = (i / 80) * 300;
    const z = (x - mu) / sigma;
    const y = 200 - height * Math.exp(-0.5 * z * z);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

const curves = [
  { mu: 150, sigma: 70, h: 52 },
  { mu: 150, sigma: 46, h: 80 },
  { mu: 150, sigma: 30, h: 122 },
  { mu: 150, sigma: 19, h: 176 },
  { mu: 96, sigma: 26, h: 64 },
  { mu: 210, sigma: 34, h: 70 },
];

/** Typographic book cover generated from metadata, so new books need no artwork. */
export default function BookCover({ title, subtitle, volume, color, width = 280 }: BookCoverProps) {
  return (
    <Box
      role="img"
      aria-label={`Cover of ${title}`}
      sx={{
        width,
        aspectRatio: '3 / 4',
        flexShrink: 0,
        position: 'relative',
        overflow: 'hidden',
        borderRadius: '4px 10px 10px 4px',
        color: '#f4f1e8',
        background: `linear-gradient(155deg, ${color} 0%, #0a2f2d 100%)`,
        boxShadow: '0 1px 2px rgba(0,0,0,.18), 0 18px 40px -18px rgba(10,40,38,.55)',
        containerType: 'inline-size',
        '&::before': {
          // Spine shading on the left edge.
          content: '""',
          position: 'absolute',
          inset: '0 auto 0 0',
          width: '5%',
          background: 'linear-gradient(90deg, rgba(0,0,0,.28), rgba(255,255,255,.06) 70%, transparent)',
        },
      }}
    >
      <Box
        component="svg"
        viewBox="0 0 300 200"
        preserveAspectRatio="none"
        aria-hidden
        sx={{ position: 'absolute', left: 0, right: 0, bottom: '15%', width: '100%', height: '25%', opacity: 0.55 }}
      >
        {curves.map((c, i) => (
          <path key={i} d={densityPath(c.mu, c.sigma, c.h)} fill="none" stroke="#9fe0d5" strokeWidth={i === 3 ? 1.6 : 0.9} />
        ))}
        <line x1="0" y1="200" x2="300" y2="200" stroke="#9fe0d5" strokeWidth="1" />
      </Box>

      <Box sx={{ position: 'absolute', inset: 0, p: '9cqw 9cqw 8cqw 12cqw', display: 'flex', flexDirection: 'column' }}>
        <Box sx={{ fontFamily: fonts.mono, fontSize: '3.6cqw', letterSpacing: '0.2em', opacity: 0.75 }}>
          VOLUME {ROMAN[volume] ?? volume}
        </Box>
        <Box
          sx={{
            fontFamily: fonts.serif,
            fontSize: '10.5cqw',
            lineHeight: 1.04,
            letterSpacing: '-0.01em',
            mt: '7cqw',
            fontWeight: 500,
          }}
        >
          {title}
        </Box>
        {subtitle && (
          <Box sx={{ fontFamily: fonts.serif, fontStyle: 'italic', fontSize: '4.6cqw', lineHeight: 1.35, mt: '4cqw', opacity: 0.82 }}>
            {subtitle}
          </Box>
        )}
        <Box sx={{ flexGrow: 1 }} />
        <Box sx={{ fontFamily: fonts.mono, fontSize: '3.6cqw', letterSpacing: '0.16em', opacity: 0.8 }}>C. D. HOUGEN</Box>
      </Box>
    </Box>
  );
}
