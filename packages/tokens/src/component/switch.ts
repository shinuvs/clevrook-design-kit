import type { SemanticTokens } from '../semantic';

export interface SwitchTokens {
  track: {
    off: string;
    on: string;
    disabled: string;
  };
  thumb: {
    default: string;
    disabled: string;
  };
  width: number;
  height: number;
  thumbSize: number;
  radius: number;
}

export function createSwitchTokens(semantic: SemanticTokens): SwitchTokens {
  const { color, radius } = semantic;

  return {
    track: {
      off: color.border.strong,
      on: color.action.primary.default,
      disabled: color.background.tertiary,
    },
    thumb: {
      default: color.surface.default,
      disabled: color.text.disabled,
    },
    width: 44,
    height: 24,
    thumbSize: 20,
    radius: radius.full,
  };
}
