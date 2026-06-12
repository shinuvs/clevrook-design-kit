import { useTheme } from '@clevrook/theme';
import type { LabelHTMLAttributes, ReactNode } from 'react';

export interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
  required?: boolean;
  disabled?: boolean;
}

export function Label({ children, required, disabled, style, ...props }: LabelProps) {
  const { component } = useTheme();
  const tokens = component.label;

  return (
    <label
      {...props}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: tokens.gap,
        fontFamily: tokens.fontFamily,
        fontSize: tokens.fontSize,
        fontWeight: tokens.fontWeight,
        color: disabled ? tokens.text.disabled : tokens.text.default,
        cursor: disabled ? 'not-allowed' : undefined,
        ...style,
      }}
    >
      {children}
      {required && (
        <span aria-hidden style={{ color: tokens.text.required }}>
          *
        </span>
      )}
    </label>
  );
}
