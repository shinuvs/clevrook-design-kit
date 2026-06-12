import type { PrimitiveTokens, Theme, ThemeMode } from './types';
import { defaultPrimitives } from './primitives';
import { createSemanticTokens } from './semantic';
import { createComponentTokens } from './component';

export function createTheme(
  primitives: PrimitiveTokens = defaultPrimitives,
  mode: ThemeMode = 'light',
): Theme {
  const semantic = createSemanticTokens(primitives, mode);
  const component = createComponentTokens(semantic);

  return {
    primitives,
    semantic,
    component,
    mode,
  };
}

export function createThemes(
  primitives: PrimitiveTokens = defaultPrimitives,
): { light: Theme; dark: Theme } {
  return {
    light: createTheme(primitives, 'light'),
    dark: createTheme(primitives, 'dark'),
  };
}
