import { useMemo } from 'react';
import { createTheme, type PrimitiveTokens, type Theme, type ThemeMode } from '@clevrook/tokens';
import { ThemeContext } from './ThemeContext';
import type { ThemeContextValue } from './types';

export interface ThemeProviderProps {
  children: React.ReactNode;
  theme?: Theme;
  mode?: ThemeMode;
  primitives?: PrimitiveTokens;
}

export function ThemeProvider({
  children,
  theme: themeProp,
  mode = 'light',
  primitives,
}: ThemeProviderProps) {
  const value = useMemo<ThemeContextValue>(() => {
    const theme = themeProp ?? createTheme(primitives, mode);
    return {
      semantic: theme.semantic,
      component: theme.component,
      mode: theme.mode,
    };
  }, [themeProp, mode, primitives]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
