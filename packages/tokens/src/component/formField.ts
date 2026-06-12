import type { SemanticTokens } from '../semantic';

export interface FormFieldTokens {
  gap: number;
  helper: {
    text: string;
    fontSize: number;
  };
  error: {
    text: string;
    fontSize: number;
  };
}

export function createFormFieldTokens(semantic: SemanticTokens): FormFieldTokens {
  const { color, spacing, typography } = semantic;

  return {
    gap: spacing.component.sm,
    helper: {
      text: color.text.secondary,
      fontSize: typography.caption.md.fontSize,
    },
    error: {
      text: color.status.error.text,
      fontSize: typography.caption.md.fontSize,
    },
  };
}
