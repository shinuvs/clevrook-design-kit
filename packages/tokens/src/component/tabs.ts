import type { SemanticTokens } from '../semantic';

export interface TabsTokens {
  list: {
    gap: number;
    border: string;
  };
  tab: {
    default: {
      text: string;
      background: string;
    };
    active: {
      text: string;
      background: string;
      indicator: string;
    };
    disabled: {
      text: string;
    };
    paddingX: number;
    paddingY: number;
    fontSize: number;
    fontWeight: string;
    indicatorHeight: number;
  };
  panel: {
    paddingTop: number;
  };
}

export function createTabsTokens(semantic: SemanticTokens): TabsTokens {
  const { color, spacing, typography } = semantic;

  return {
    list: {
      gap: spacing.component.sm,
      border: color.border.subtle,
    },
    tab: {
      default: {
        text: color.text.secondary,
        background: 'transparent',
      },
      active: {
        text: color.action.primary.default,
        background: 'transparent',
        indicator: color.action.primary.default,
      },
      disabled: {
        text: color.text.disabled,
      },
      paddingX: spacing.component.md,
      paddingY: spacing.component.sm,
      fontSize: typography.body.sm.fontSize,
      fontWeight: typography.label.md.fontWeight,
      indicatorHeight: 2,
    },
    panel: {
      paddingTop: spacing.component.lg,
    },
  };
}
