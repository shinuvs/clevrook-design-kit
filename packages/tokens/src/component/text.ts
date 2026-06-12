import type { SemanticTokens } from '../semantic';

export interface TextTokens {
  color: {
    primary: string;
    secondary: string;
    tertiary: string;
    inverse: string;
    disabled: string;
    link: string;
    success: string;
    warning: string;
    error: string;
    info: string;
  };
}

export function createTextTokens(semantic: SemanticTokens): TextTokens {
  const { color } = semantic;

  return {
    color: {
      primary: color.text.primary,
      secondary: color.text.secondary,
      tertiary: color.text.tertiary,
      inverse: color.text.inverse,
      disabled: color.text.disabled,
      link: color.text.link,
      success: color.status.success.text,
      warning: color.status.warning.text,
      error: color.status.error.text,
      info: color.status.info.text,
    },
  };
}
