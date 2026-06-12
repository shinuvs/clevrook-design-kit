import { useTheme } from '@clevrook/theme';
import type { AnchorHTMLAttributes, ReactNode } from 'react';

export type LinkSize = 'sm' | 'md' | 'lg';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  children: ReactNode;
  size?: LinkSize;
  disabled?: boolean;
}

export function Link({
  children,
  size = 'md',
  disabled,
  style,
  href,
  onClick,
  ...props
}: LinkProps) {
  const { component, semantic } = useTheme();
  const tokens = component.link;

  return (
    <a
      href={disabled ? undefined : href}
      aria-disabled={disabled}
      onClick={(e) => {
        if (disabled) {
          e.preventDefault();
          return;
        }
        onClick?.(e);
      }}
      {...props}
      style={{
        fontFamily: semantic.typography.body.md.fontFamily,
        fontSize: tokens.fontSize[size],
        fontWeight: semantic.typography.label.md.fontWeight,
        color: disabled ? tokens.text.disabled : tokens.text.default,
        textDecoration: tokens.underline.default ? 'underline' : 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        transition: `color ${semantic.motion.duration.fast}ms ${semantic.motion.easing.default}`,
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.color = tokens.text.hover;
          if (tokens.underline.hover) {
            e.currentTarget.style.textDecoration = 'underline';
          }
        }
        props.onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        if (!disabled) {
          e.currentTarget.style.color = tokens.text.default;
          e.currentTarget.style.textDecoration = tokens.underline.default ? 'underline' : 'none';
        }
        props.onMouseLeave?.(e);
      }}
      onMouseDown={(e) => {
        if (!disabled) {
          e.currentTarget.style.color = tokens.text.pressed;
        }
        props.onMouseDown?.(e);
      }}
      onMouseUp={(e) => {
        if (!disabled) {
          e.currentTarget.style.color = tokens.text.hover;
        }
        props.onMouseUp?.(e);
      }}
    >
      {children}
    </a>
  );
}
