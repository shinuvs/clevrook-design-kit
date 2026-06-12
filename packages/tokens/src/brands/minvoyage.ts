import type { PrimitiveTokens, PrimitiveColors, PrimitiveTypography, PrimitiveSpacing, PrimitiveRadius, PrimitiveElevation, PrimitiveMotion, PrimitiveBreakpoints } from '../types';

/**
 * Minvoyage brand primitives — aligned with the Stitch project:
 * https://stitch.withgoogle.com/projects/5288618849337756083
 *
 * Travel-app aesthetic: forest green accent, warm neutrals, soft surfaces,
 * and generously rounded (pill) components.
 */
export const MinvoyageColors = {
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  neutral: {
    50: '#F8FAF9',
    100: '#F1F4F2',
    200: '#E2E8E4',
    300: '#CBD5CF',
    400: '#95A49C',
    500: '#66726B',
    600: '#4E5853',
    700: '#3A423E',
    800: '#262C29',
    900: '#141816',
    950: '#0A0D0B',
  },

  brand: {
    50: '#EDF7F2',
    100: '#D5EFE4',
    200: '#ABDFC9',
    300: '#7EC8A8',
    400: '#52A882',
    500: '#2D6A4F',
    600: '#245841',
    700: '#1B4332',
    800: '#123024',
    900: '#091C16',
    950: '#04100C',
  },

  success: {
    50: '#EDF7F2',
    100: '#D5EFE4',
    200: '#ABDFC9',
    300: '#7EC8A8',
    400: '#52A882',
    500: '#2D6A4F',
    600: '#245841',
    700: '#1B4332',
    800: '#123024',
    900: '#091C16',
  },

  warning: {
    50: '#FFFBEB',
    100: '#FEF3C7',
    200: '#FDE68A',
    300: '#FCD34D',
    400: '#FBBF24',
    500: '#F59E0B',
    600: '#D97706',
    700: '#B45309',
    800: '#92400E',
    900: '#78350F',
  },

  error: {
    50: '#FEF2F2',
    100: '#FEE2E2',
    200: '#FECACA',
    300: '#FCA5A5',
    400: '#F87171',
    500: '#EF4444',
    600: '#DC2626',
    700: '#B91C1C',
    800: '#991B1B',
    900: '#7F1D1D',
  },

  info: {
    50: '#EFFAF8',
    100: '#D5F2EC',
    200: '#ABE5DA',
    300: '#7AD1C0',
    400: '#4FB8A8',
    500: '#2A9D8F',
    600: '#228276',
    700: '#1B675F',
    800: '#144D48',
    900: '#0D3330',
  },
} as const satisfies PrimitiveColors;

export const MinvoyageTypography = {
  fontFamily: {
    sans: '"Plus Jakarta Sans", system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    mono: '"JetBrains Mono", "Fira Code", Consolas, monospace',
  },

  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
    '4xl': 36,
    '5xl': 48,
  },

  fontWeight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },

  lineHeight: {
    tight: 1.2,
    snug: 1.35,
    normal: 1.5,
    relaxed: 1.625,
    loose: 2,
  },

  letterSpacing: {
    tight: -0.02,
    normal: 0,
    wide: 0.02,
    wider: 0.04,
  },
} as const satisfies PrimitiveTypography;

export const MinvoyageSpacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
} as const satisfies PrimitiveSpacing;

export const MinvoyageRadius = {
  none: 0,
  sm: 6,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 28,
  full: 9999,
} as const satisfies PrimitiveRadius;

export const MinvoyageElevation = {
  none: {
    shadow: 'none',
    elevation: 0,
  },
  sm: {
    shadow: '0 1px 3px 0 rgba(20, 24, 22, 0.06), 0 1px 2px -1px rgba(20, 24, 22, 0.06)',
    elevation: 1,
  },
  md: {
    shadow: '0 4px 12px -2px rgba(20, 24, 22, 0.08), 0 2px 6px -2px rgba(20, 24, 22, 0.06)',
    elevation: 3,
  },
  lg: {
    shadow: '0 12px 24px -4px rgba(20, 24, 22, 0.1), 0 4px 8px -4px rgba(20, 24, 22, 0.06)',
    elevation: 6,
  },
  xl: {
    shadow: '0 20px 32px -6px rgba(20, 24, 22, 0.12), 0 8px 16px -6px rgba(20, 24, 22, 0.08)',
    elevation: 12,
  },
} as const satisfies PrimitiveElevation;

export const MinvoyageMotion = {
  duration: {
    fast: 150,
    normal: 250,
    slow: 400,
  },
  easing: {
    default: 'cubic-bezier(0.4, 0, 0.2, 1)',
    in: 'cubic-bezier(0.4, 0, 1, 1)',
    out: 'cubic-bezier(0, 0, 0.2, 1)',
    inOut: 'cubic-bezier(0.4, 0, 0.2, 1)',
  },
} as const satisfies PrimitiveMotion;

export const MinvoyageBreakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const satisfies PrimitiveBreakpoints;

export const minvoyagePrimitives = {
  colors: MinvoyageColors,
  typography: MinvoyageTypography,
  spacing: MinvoyageSpacing,
  radius: MinvoyageRadius,
  elevation: MinvoyageElevation,
  motion: MinvoyageMotion,
  breakpoints: MinvoyageBreakpoints,
} satisfies PrimitiveTokens;
