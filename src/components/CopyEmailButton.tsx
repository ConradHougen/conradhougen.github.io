'use client';
import { useState } from 'react';
import { Button } from '@mui/material';
import ContentCopyOutlined from '@mui/icons-material/ContentCopyOutlined';
import CheckIcon from '@mui/icons-material/Check';
import { email } from '@/lib/profile';

export default function CopyEmailButton({ size = 'medium' }: { size?: 'small' | 'medium' | 'large' }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <Button
      variant="outlined"
      size={size}
      onClick={copy}
      endIcon={copied ? <CheckIcon fontSize="small" /> : <ContentCopyOutlined fontSize="small" />}
      aria-label={`Copy email address ${email}`}
      sx={{ fontFamily: 'var(--font-mono), monospace', fontWeight: 500, fontSize: '0.88rem' }}
    >
      {copied ? 'Copied to clipboard' : email}
    </Button>
  );
}
