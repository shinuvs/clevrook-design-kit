import type { SemanticTokens } from '../semantic';
import { createInputTokens } from './input';

export interface TextAreaTokens {
  background: {
    default: string;
    disabled: string;
  };
  text: {
    default: string;
    placeholder: string;
    disabled: string;
  };
  border: {
    default: string;
    hover: string;
    focus: string;
    error: string;
    disabled: string;
  };
  size: {
    sm: { minHeight: number; paddingX: number; paddingY: number; fontSize: number };
    md: { minHeight: number; paddingX: number; paddingY: number; fontSize: number };
    lg: { minHeight: number; paddingX: number; paddingY: number; fontSize: number };
  };
  radius: number;
}

export function createTextAreaTokens(semantic: SemanticTokens): TextAreaTokens {
  const input = createInputTokens(semantic);
  const { spacing } = semantic;

  return {
    background: input.background,
    text: input.text,
    border: input.border,
    size: {
      sm: {
        minHeight: 80,
        paddingX: input.size.sm.paddingX,
        paddingY: spacing.component.sm,
        fontSize: input.size.sm.fontSize,
      },
      md: {
        minHeight: 100,
        paddingX: input.size.md.paddingX,
        paddingY: spacing.component.md,
        fontSize: input.size.md.fontSize,
      },
      lg: {
        minHeight: 120,
        paddingX: input.size.lg.paddingX,
        paddingY: spacing.component.md,
        fontSize: input.size.lg.fontSize,
      },
    },
    radius: input.radius,
  };
}
