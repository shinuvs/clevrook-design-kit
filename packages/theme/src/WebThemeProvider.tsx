import { useMemo } from 'react';
import { createTheme, type PrimitiveTokens, type Theme, type ThemeMode } from '@clevrook/tokens';
import { ThemeProvider } from './ThemeProvider';
import { semanticTokensToCssVariables } from './cssVariables';

export interface WebThemeProviderProps {
  children: React.ReactNode;
  theme?: Theme;
  mode?: ThemeMode;
  primitives?: PrimitiveTokens;
  className?: string;
  style?: React.CSSProperties;
}

export function WebThemeProvider({
  children,
  theme: themeProp,
  mode = 'light',
  primitives,
  className,
  style,
}: WebThemeProviderProps) {
  const resolvedTheme = useMemo(
    () => themeProp ?? createTheme(primitives, mode),
    [themeProp, mode, primitives],
  );

  const cssVariables = useMemo(
    () => semanticTokensToCssVariables(resolvedTheme.semantic),
    [resolvedTheme],
  );

  return (
    <ThemeProvider theme={resolvedTheme}>
      <div
        className={className}
        data-theme={resolvedTheme.mode}
        style={{
          ...cssVariables,
          color: resolvedTheme.semantic.color.text.primary,
          backgroundColor: resolvedTheme.semantic.color.background.primary,
          ...style,
        }}
      >
        {children}
      </div>
    </ThemeProvider>
  );
}
