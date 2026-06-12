import { useTheme } from '@clevrook/theme';
import type { TextareaHTMLAttributes } from 'react';

export type TextAreaSize = 'sm' | 'md' | 'lg';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  size?: TextAreaSize;
  error?: boolean;
  fullWidth?: boolean;
}

export function TextArea({
  size = 'md',
  error = false,
  fullWidth = false,
  disabled,
  style,
  ...props
}: TextAreaProps) {
  const { component, semantic } = useTheme();
  const tokens = component.textarea;
  const sizeTokens = tokens.size[size];

  const borderColor = error
    ? tokens.border.error
    : disabled
      ? tokens.border.disabled
      : tokens.border.default;

  return (
    <textarea
      disabled={disabled}
      {...props}
      style={{
        minHeight: sizeTokens.minHeight,
        paddingLeft: sizeTokens.paddingX,
        paddingRight: sizeTokens.paddingX,
        paddingTop: sizeTokens.paddingY,
        paddingBottom: sizeTokens.paddingY,
        fontSize: sizeTokens.fontSize,
        fontFamily: semantic.typography.body.md.fontFamily,
        lineHeight: semantic.typography.body.md.lineHeight,
        color: disabled ? tokens.text.disabled : tokens.text.default,
        backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
        border: `1px solid ${borderColor}`,
        borderRadius: tokens.radius,
        outline: 'none',
        width: fullWidth ? '100%' : undefined,
        boxSizing: 'border-box',
        resize: 'vertical',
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
