import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ReactNode } from 'react';
import { Label } from '../Label/Label';

export interface FormFieldProps {
  label?: string;
  htmlFor?: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  children: ReactNode;
  style?: CSSProperties;
}

export function FormField({
  label,
  htmlFor,
  required,
  helperText,
  error,
  disabled,
  children,
  style,
}: FormFieldProps) {
  const { component, semantic } = useTheme();
  const tokens = component.formField;
  const message = error ?? helperText;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: tokens.gap,
        width: '100%',
        ...style,
      }}
    >
      {label && (
        <Label htmlFor={htmlFor} required={required} disabled={disabled}>
          {label}
        </Label>
      )}
      {children}
      {message && (
        <span
          id={htmlFor ? `${htmlFor}-message` : undefined}
          role={error ? 'alert' : undefined}
          style={{
            fontFamily: semantic.typography.caption.md.fontFamily,
            fontSize: error ? tokens.error.fontSize : tokens.helper.fontSize,
            color: error ? tokens.error.text : tokens.helper.text,
          }}
        >
          {message}
        </span>
      )}
    </div>
  );
}
