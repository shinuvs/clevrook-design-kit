import { useTheme } from '@clevrook/theme';
import type { InputHTMLAttributes } from 'react';

export type TextInputSize = 'sm' | 'md' | 'lg';

export interface TextInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: TextInputSize;
  error?: boolean;
  fullWidth?: boolean;
}

export function TextInput({
  size = 'md',
  error = false,
  fullWidth = false,
  disabled,
  style,
  ...props
}: TextInputProps) {
  const { component, semantic } = useTheme();
  const tokens = component.input;
  const sizeTokens = tokens.size[size];

  const borderColor = error
    ? tokens.border.error
    : disabled
      ? tokens.border.disabled
      : tokens.border.default;

  return (
    <input
      disabled={disabled}
      {...props}
      style={{
        height: sizeTokens.height,
        paddingLeft: sizeTokens.paddingX,
        paddingRight: sizeTokens.paddingX,
        fontSize: sizeTokens.fontSize,
        fontFamily: semantic.typography.body.md.fontFamily,
        color: disabled ? tokens.text.disabled : tokens.text.default,
        backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
        border: `1px solid ${borderColor}`,
        borderRadius: tokens.radius,
        outline: 'none',
        width: fullWidth ? '100%' : undefined,
        boxSizing: 'border-box',
        transition: `border-color ${semantic.motion.duration.fast}ms ${semantic.motion.easing.default}`,
        ...style,
      }}
      onFocus={(e) => {
        if (!disabled && !error) {
          e.currentTarget.style.borderColor = tokens.border.focus;
          e.currentTarget.style.boxShadow = `0 0 0 2px ${semantic.color.focus.ringOffset}, 0 0 0 4px ${semantic.color.focus.ring}`;
        }
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = borderColor;
        e.currentTarget.style.boxShadow = 'none';
        props.onBlur?.(e);
      }}
    />
  );
}
