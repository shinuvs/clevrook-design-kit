import type { SemanticTokens } from '../semantic';
import { createInputTokens } from './input';

export interface SelectTokens {
  background: {
    default: string;
    disabled: string;
  };
  text: {
    default: string;
    disabled: string;
  };
  border: {
    default: string;
    hover: string;
    focus: string;
    error: string;
    disabled: string;
  };
  icon: {
    default: string;
    disabled: string;
  };
  size: {
    sm: { height: number; paddingX: number; fontSize: number };
    md: { height: number; paddingX: number; fontSize: number };
    lg: { height: number; paddingX: number; fontSize: number };
  };
  radius: number;
}

export function createSelectTokens(semantic: SemanticTokens): SelectTokens {
  const input = createInputTokens(semantic);
  const { color } = semantic;

  return {
    background: input.background,
    text: {
      default: input.text.default,
      disabled: input.text.disabled,
    },
    border: input.border,
    icon: {
      default: color.icon.secondary,
      disabled: color.icon.disabled,
    },
    size: input.size,
    radius: input.radius,
  };
}
