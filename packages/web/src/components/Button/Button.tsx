import { useTheme } from '@clevrook/theme';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const { component, semantic } = useTheme();
  const tokens = component.button[variant];
  const sizeTokens = component.button.size[size];

  return (
    <button
      type="button"
      disabled={disabled}
      {...props}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: sizeTokens.gap,
        height: sizeTokens.height,
        paddingLeft: sizeTokens.paddingX,
        paddingRight: sizeTokens.paddingX,
        fontSize: sizeTokens.fontSize,
        fontFamily: semantic.typography.body.md.fontFamily,
        fontWeight: semantic.typography.label.md.fontWeight,
        lineHeight: 1,
        borderRadius: component.button.radius,
        border: `1px solid ${tokens.border.default}`,
        backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
        color: disabled ? tokens.text.disabled : tokens.text.default,
        cursor: disabled ? 'not-allowed' : 'pointer',
        width: fullWidth ? '100%' : undefined,
        transition: `background-color ${semantic.motion.duration.fast}ms ${semantic.motion.easing.default}`,
        outline: 'none',
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = tokens.background.hover;
        }
        props.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = tokens.background.default;
        }
        props.onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = tokens.background.pressed;
        }
        props.onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = tokens.background.hover;
        }
        props.onMouseUp?.(e);
      }}
      onFocus={(e) => {
        e.currentTarget.style.boxShadow = `0 0 0 2px ${semantic.color.focus.ringOffset}, 0 0 0 4px ${tokens.border.focus}`;
        props.onFocus?.(e);
      }}
      onBlur={(e) => {
        e.currentTarget.style.boxShadow = 'none';
        props.onBlur?.(e);
      }}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
