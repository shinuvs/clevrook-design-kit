import type { SemanticTokens } from '../semantic';

export interface AvatarTokens {
  background: string;
  text: string;
  border: string;
  size: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  fontSize: {
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
}

export function createAvatarTokens(semantic: SemanticTokens): AvatarTokens {
  const { color, typography } = semantic;

  return {
    background: color.background.secondary,
    text: color.action.primary.default,
    border: color.border.subtle,
    size: {
      sm: 32,
      md: 40,
      lg: 48,
      xl: 64,
    },
    fontSize: {
      sm: typography.caption.md.fontSize,
      md: typography.body.sm.fontSize,
      lg: typography.body.md.fontSize,
      xl: typography.heading.sm.fontSize,
    },
  };
}
