import type { SemanticTokens } from '../semantic';

export interface TooltipTokens {
  background: string;
  text: string;
  paddingX: number;
  paddingY: number;
  radius: number;
  fontSize: number;
  shadow: string;
  maxWidth: number;
}

export function createTooltipTokens(semantic: SemanticTokens): TooltipTokens {
  const { color, spacing, radius, elevation, typography } = semantic;

  return {
    background: color.background.inverse,
    text: color.text.inverse,
    paddingX: spacing.component.sm,
    paddingY: spacing.component.xs,
    radius: radius.sm,
    fontSize: typography.caption.md.fontSize,
    shadow: elevation.md.shadow,
    maxWidth: 240,
  };
}
