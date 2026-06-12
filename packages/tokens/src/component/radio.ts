import type { SemanticTokens } from '../semantic';

export interface RadioTokens {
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
  dot: {
    checked: string;
    disabled: string;
  };
  label: {
    default: string;
    disabled: string;
  };
  size: number;
  dotSize: number;
}

export function createRadioTokens(semantic: SemanticTokens): RadioTokens {
  const { color } = semantic;

  return {
    background: {
      default: color.surface.default,
      checked: color.surface.default,
      disabled: color.background.tertiary,
    },
    border: {
      default: color.border.strong,
      checked: color.action.primary.default,
      focus: color.focus.ring,
      disabled: color.border.subtle,
    },
    dot: {
      checked: color.action.primary.default,
      disabled: color.text.disabled,
    },
    label: {
      default: color.text.primary,
      disabled: color.text.disabled,
    },
    size: 20,
    dotSize: 10,
  };
}
