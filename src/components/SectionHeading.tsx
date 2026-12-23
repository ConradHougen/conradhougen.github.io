import { Box, Typography } from '@mui/material';

interface SectionHeadingProps {
  index?: string;
  title: string;
  action?: React.ReactNode;
}

/** Numbered section heading with a hairline rule, used to pace long pages. */
export default function SectionHeading({ index, title, action }: SectionHeadingProps) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'baseline',
        gap: 2,
        pb: 2,
        mb: { xs: 4, md: 5 },
        borderBottom: '1px solid',
        borderColor: 'divider',
        flexWrap: 'wrap',
      }}
    >
      {index && (
        <Typography variant="overline" color="primary" component="span">
          {index}
        </Typography>
      )}
      <Typography variant="h2" component="h2" sx={{ flexGrow: 1 }}>
        {title}
      </Typography>
      {action}
    </Box>
  );
}
