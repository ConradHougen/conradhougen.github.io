// Font stacks backed by next/font CSS variables set on <html> in layout.tsx.
// Kept out of theme.ts (a client module) so server components can import it.
export const fonts = {
  serif: 'var(--font-serif), Georgia, "Times New Roman", serif',
  sans: 'var(--font-sans), system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
  mono: 'var(--font-mono), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
};
