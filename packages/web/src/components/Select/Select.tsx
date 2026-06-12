import { useTheme } from '@clevrook/theme';
import type { SelectHTMLAttributes } from 'react';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: SelectSize;
  error?: boolean;
  fullWidth?: boolean;
  options: SelectOption[];
  placeholder?: string;
}

export function Select({
  size = 'md',
  error = false,
  fullWidth = false,
  disabled,
  options,
  placeholder,
  style,
  ...props
}: SelectProps) {
  const { component, semantic } = useTheme();
  const tokens = component.select;
  const sizeTokens = tokens.size[size];

  const borderColor = error
    ? tokens.border.error
    : disabled
      ? tokens.border.disabled
      : tokens.border.default;

  return (
    <select
      disabled={disabled}
      {...props}
      style={{
        height: sizeTokens.height,
        paddingLeft: sizeTokens.paddingX,
        paddingRight: sizeTokens.paddingX + 24,
        fontSize: sizeTokens.fontSize,
        fontFamily: semantic.typography.body.md.fontFamily,
        color: disabled ? tokens.text.disabled : tokens.text.default,
        backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
        border: `1px solid ${borderColor}`,
        borderRadius: tokens.radius,
        outline: 'none',
        width: fullWidth ? '100%' : undefined,
        boxSizing: 'border-box',
        appearance: 'none',
        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${encodeURIComponent(disabled ? tokens.icon.disabled : tokens.icon.default)}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 12px center',
        cursor: disabled ? 'not-allowed' : 'pointer',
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
    >
      {placeholder && (
        <option value="" disabled>
          {placeholder}
        </option>
      )}
      {options.map((option) => (
        <option key={option.value} value={option.value} disabled={option.disabled}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
