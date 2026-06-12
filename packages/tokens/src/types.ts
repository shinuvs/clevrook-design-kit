import type {
  PrimitiveColors,
  PrimitiveTypography,
  PrimitiveSpacing,
  PrimitiveRadius,
  PrimitiveElevation,
  PrimitiveMotion,
  PrimitiveBreakpoints,
} from './primitives/types';
import type { SemanticTokens } from './semantic';
import type { ComponentTokens } from './component';

export type ThemeMode = 'light' | 'dark';

export interface PrimitiveTokens {
  colors: PrimitiveColors;
  typography: PrimitiveTypography;
  spacing: PrimitiveSpacing;
  radius: PrimitiveRadius;
  elevation: PrimitiveElevation;
  motion: PrimitiveMotion;
  breakpoints: PrimitiveBreakpoints;
}

export interface Theme {
  primitives: PrimitiveTokens;
  semantic: SemanticTokens;
  component: ComponentTokens;
  mode: ThemeMode;
}

export type { SemanticTokens, ComponentTokens };
export type {
  PrimitiveColors,
  PrimitiveTypography,
  PrimitiveSpacing,
  PrimitiveRadius,
  PrimitiveElevation,
  PrimitiveMotion,
  PrimitiveBreakpoints,
} from './primitives/types';
