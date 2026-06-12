import type { SemanticTokens } from '../semantic';

export interface DividerTokens {
  color: string;
  thickness: number;
  spacing: number;
}

export function createDividerTokens(semantic: SemanticTokens): DividerTokens {
  const { color, spacing } = semantic;

  return {
    color: color.border.default,
    thickness: 1,
    spacing: spacing.component.md,
  };
}
