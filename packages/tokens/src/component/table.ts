import type { SemanticTokens } from '../semantic';

export interface TableTokens {
  background: string;
  border: string;
  radius: number;
  header: {
    background: string;
    text: string;
    fontWeight: string;
    fontSize: number;
    paddingX: number;
    paddingY: number;
  };
  cell: {
    text: string;
    paddingX: number;
    paddingY: number;
    fontSize: number;
    border: string;
  };
  row: {
    hoverBackground: string;
  };
}

export function createTableTokens(semantic: SemanticTokens): TableTokens {
  const { color, spacing, radius, typography } = semantic;

  return {
    background: color.surface.default,
    border: color.border.subtle,
    radius: radius.lg,
    header: {
      background: color.background.secondary,
      text: color.text.secondary,
      fontWeight: typography.label.md.fontWeight,
      fontSize: typography.label.sm.fontSize,
      paddingX: spacing.component.md,
      paddingY: spacing.component.sm,
    },
    cell: {
      text: color.text.primary,
      paddingX: spacing.component.md,
      paddingY: spacing.component.md,
      fontSize: typography.body.sm.fontSize,
      border: color.border.subtle,
    },
    row: {
      hoverBackground: color.background.secondary,
    },
  };
}
