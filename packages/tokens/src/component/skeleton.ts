import type { SemanticTokens } from '../semantic';

export interface SkeletonTokens {
  background: string;
  highlight: string;
  radius: number;
  textHeight: {
    sm: number;
    md: number;
    lg: number;
  };
}

export function createSkeletonTokens(semantic: SemanticTokens): SkeletonTokens {
  const { color, radius, typography } = semantic;

  return {
    background: color.background.tertiary,
    highlight: color.background.secondary,
    radius: radius.md,
    textHeight: {
      sm: typography.body.sm.fontSize,
      md: typography.body.md.fontSize,
      lg: typography.heading.sm.fontSize,
    },
  };
}
