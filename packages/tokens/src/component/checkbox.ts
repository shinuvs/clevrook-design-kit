import type { SemanticTokens } from '../semantic';

export interface CheckboxTokens {
  background: {
    default: string;
    checked: string;
    disabled: string;
  };
  border: {
    default: string;
    checked: string;
    focus: string;
    disabled: string;
  };
  icon: {
    checked: string;
    disabled: string;
  };
  size: number;
  radius: number;
}

export function createCheckboxTokens(semantic: SemanticTokens): CheckboxTokens {
  const { color, radius } = semantic;

  return {
    background: {
      default: color.surface.default,
      checked: color.action.primary.default,
      disabled: color.background.tertiary,
    },
    border: {
      default: color.border.strong,
      checked: color.action.primary.default,
      focus: color.focus.ring,
      disabled: color.border.subtle,
    },
    icon: {
      checked: color.text.inverse,
      disabled: color.text.disabled,
    },
    size: 20,
    radius: radius.sm,
  };
}
