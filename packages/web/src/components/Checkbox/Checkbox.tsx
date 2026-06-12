import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import type { InputHTMLAttributes } from 'react';

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

export function Checkbox({ label, disabled, checked, style, ...props }: CheckboxProps) {
  const { component, semantic } = useTheme();
  const tokens = component.checkbox;

  return (
    <label
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: semantic.spacing.component.sm,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        ...style,
      }}
    >
      <span
        style={{
          position: 'relative',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: tokens.size,
          height: tokens.size,
          borderRadius: tokens.radius,
          border: `2px solid ${disabled ? tokens.border.disabled : checked ? tokens.border.checked : tokens.border.default}`,
          backgroundColor: disabled
            ? tokens.background.disabled
            : checked
              ? tokens.background.checked
              : tokens.background.default,
          flexShrink: 0,
        }}
      >
        <input
          type="checkbox"
          checked={checked}
          disabled={disabled}
          {...props}
          style={{
            position: 'absolute',
            opacity: 0,
            width: '100%',
            height: '100%',
            margin: 0,
            cursor: disabled ? 'not-allowed' : 'pointer',
          }}
        />
        {checked && (
          <Icon
            name="Check"
            size={tokens.size - 6}
            color={disabled ? 'disabled' : 'inverse'}
            aria-hidden
          />
        )}
      </span>
      {label && (
        <span
          style={{
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: semantic.typography.body.md.fontSize,
            color: disabled ? semantic.color.text.disabled : semantic.color.text.primary,
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
}
