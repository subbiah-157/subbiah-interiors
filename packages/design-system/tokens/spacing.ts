export const spacing = {
  sectionY: 'clamp(4rem, 7vw, 6.5rem)',
  containerMax: '1280px',
  mobileTaskbarHeight: '4.25rem',
} as const;

export const radii = {
  sm: '0.375rem',
  md: '0.75rem',
  lg: '1.25rem',
  full: '9999px',
} as const;

export const shadows = {
  subtle: '0 4px 20px -2px rgba(20, 33, 61, 0.06)',
  elevated: '0 16px 40px -8px rgba(20, 33, 61, 0.14)',
  goldGlow: '0 0 0 1px rgba(198, 164, 119, 0.45)',
} as const;

export const motionConventions = {
  easeLuxury: [0.22, 1, 0.36, 1] as const,
  durationFast: 0.25,
  durationMedium: 0.55,
  durationSlow: 0.9,
} as const;
