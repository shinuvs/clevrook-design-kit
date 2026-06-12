import type { SemanticTokens } from '../semantic';

export interface LabelTokens {
  text: {
    default: string;
    disabled: string;
    required: string;
  };
  fontSize: number;
  fontWeight: string;
  fontFamily: string;
  gap: number;
}

export function createLabelTokens(semantic: SemanticTokens): LabelTokens {
  const { color, spacing, typography } = semantic;

  return {
    text: {
      default: color.text.primary,
      disabled: color.text.disabled,
      required: color.status.error.text,
    },
    fontSize: typography.label.md.fontSize,
    fontWeight: typography.label.md.fontWeight,
    fontFamily: typography.label.md.fontFamily,
    gap: spacing.component.xs,
  };
}
