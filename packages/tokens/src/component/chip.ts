import type { SemanticTokens } from '../semantic';

export interface ChipVariantTokens {
  background: string;
  text: string;
  border: string;
}

export interface ChipTokens {
  default: ChipVariantTokens;
  selected: ChipVariantTokens;
  paddingX: number;
  paddingY: number;
  gap: number;
  radius: number;
  fontSize: number;
  fontWeight: string;
  iconSize: number;
}

export function createChipTokens(semantic: SemanticTokens): ChipTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    default: {
      background: color.background.tertiary,
      text: color.text.secondary,
      border: color.border.subtle,
    },
    selected: {
      background: color.background.secondary,
      text: color.action.primary.default,
      border: color.action.primary.default,
    },
    paddingX: spacing.component.md,
    paddingY: spacing.component.sm,
    gap: spacing.component.xs,
    radius: radius.full,
    fontSize: typography.label.sm.fontSize,
    fontWeight: typography.label.sm.fontWeight,
    iconSize: 14,
  };
}
