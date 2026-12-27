/**
 * Subbiah Interiors — Three-Colour Brand System
 * Strictly limited to Midnight Navy, Warm Ivory, and Champagne Gold
 * plus tonal/opacity variations for accessible contrast.
 */
export const brandColors = {
  midnightNavy: {
    DEFAULT: '#14213D',
    950: '#0C1426',
    900: '#14213D',
    800: '#1E3056',
    700: '#2A406F',
    100: 'rgba(20, 33, 61, 0.08)',
    200: 'rgba(20, 33, 61, 0.16)',
  },
  warmIvory: {
    DEFAULT: '#F5F0E8',
    50: '#FAF7F2',
    100: '#F5F0E8',
    200: '#EAE1D3',
    300: '#DDD0BC',
  },
  champagneGold: {
    DEFAULT: '#C6A477',
    light: '#D8BE9A',
    dark: '#A88659',
    soft: 'rgba(198, 164, 119, 0.18)',
  },
} as const;
