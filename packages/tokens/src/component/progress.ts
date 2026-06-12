import type { SemanticTokens } from '../semantic';

export interface ProgressTokens {
  track: {
    background: string;
    height: number;
    radius: number;
  };
  fill: {
    background: string;
    success: string;
    warning: string;
    error: string;
  };
  label: {
    fontSize: number;
    color: string;
  };
}

export function createProgressTokens(semantic: SemanticTokens): ProgressTokens {
  const { color, radius, typography } = semantic;

  return {
    track: {
      background: color.background.tertiary,
      height: 8,
      radius: radius.full,
    },
    fill: {
      background: color.action.primary.default,
      success: color.status.success.text,
      warning: color.status.warning.text,
      error: color.status.error.text,
    },
    label: {
      fontSize: typography.caption.md.fontSize,
      color: color.text.secondary,
    },
  };
}
