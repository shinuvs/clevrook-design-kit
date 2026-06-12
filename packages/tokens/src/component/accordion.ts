import type { SemanticTokens } from '../semantic';

export interface AccordionTokens {
  background: string;
  border: string;
  radius: number;
  item: {
    border: string;
    paddingX: number;
    paddingY: number;
    fontSize: number;
    fontWeight: string;
    text: string;
    icon: string;
    hoverBackground: string;
  };
  content: {
    paddingX: number;
    paddingY: number;
    text: string;
    fontSize: number;
  };
}

export function createAccordionTokens(semantic: SemanticTokens): AccordionTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    background: color.surface.default,
    border: color.border.subtle,
    radius: radius.lg,
    item: {
      border: color.border.subtle,
      paddingX: spacing.component.lg,
      paddingY: spacing.component.md,
      fontSize: typography.body.md.fontSize,
      fontWeight: typography.label.md.fontWeight,
      text: color.text.primary,
      icon: color.icon.secondary,
      hoverBackground: color.background.secondary,
    },
    content: {
      paddingX: spacing.component.lg,
      paddingY: spacing.component.md,
      text: color.text.secondary,
      fontSize: typography.body.sm.fontSize,
    },
  };
}
