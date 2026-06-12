import type { SemanticTokens } from '../semantic';

export interface LinkTokens {
  text: {
    default: string;
    hover: string;
    pressed: string;
    disabled: string;
    visited: string;
  };
  underline: {
    default: boolean;
    hover: boolean;
  };
  fontSize: {
    sm: number;
    md: number;
    lg: number;
  };
}

export function createLinkTokens(semantic: SemanticTokens): LinkTokens {
  const { color, typography } = semantic;

  return {
    text: {
      default: color.text.link,
      hover: color.action.primary.hover,
      pressed: color.action.primary.pressed,
      disabled: color.text.disabled,
      visited: color.action.primary.default,
    },
    underline: {
      default: false,
      hover: true,
    },
    fontSize: {
      sm: typography.body.sm.fontSize,
      md: typography.body.md.fontSize,
      lg: typography.body.lg.fontSize,
    },
  };
}
