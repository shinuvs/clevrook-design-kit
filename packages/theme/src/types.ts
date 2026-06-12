import type { ComponentTokens, SemanticTokens, ThemeMode } from '@clevrook/tokens';

export interface ThemeContextValue {
  semantic: SemanticTokens;
  component: ComponentTokens;
  mode: ThemeMode;
}
