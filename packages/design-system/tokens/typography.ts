export const typography = {
  fontFamily: {
    serif: ['"Barlow"', 'system-ui', 'sans-serif'],
    sans: ['"Ubuntu"', 'system-ui', '-apple-system', 'sans-serif'],
  },
  scale: {
    hero: 'clamp(2.5rem, 5vw, 4.75rem)',
    h1: 'clamp(2rem, 3.5vw, 3.25rem)',
    h2: 'clamp(1.625rem, 2.5vw, 2.375rem)',
    h3: 'clamp(1.25rem, 1.75vw, 1.625rem)',
    body: '1rem',
    small: '0.875rem',
    eyebrow: '0.75rem',
  },
} as const;
