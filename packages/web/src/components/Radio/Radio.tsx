import { useTheme } from '@clevrook/theme';
import { createContext, useContext, type InputHTMLAttributes, type ReactNode } from 'react';

interface RadioGroupContextValue {
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  children: ReactNode;
  orientation?: 'horizontal' | 'vertical';
}

export function RadioGroup({
  name,
  value,
  onChange,
  disabled,
  children,
  orientation = 'vertical',
}: RadioGroupProps) {
  const { semantic } = useTheme();

  return (
    <RadioGroupContext.Provider value={{ name, value, onChange, disabled }}>
      <div
        role="radiogroup"
        style={{
          display: 'flex',
          flexDirection: orientation === 'horizontal' ? 'row' : 'column',
          gap: semantic.spacing.component.md,
          flexWrap: orientation === 'horizontal' ? 'wrap' : undefined,
        }}
      >
        {children}
      </div>
    </RadioGroupContext.Provider>
  );
}

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
  value: string;
}

export function Radio({ label, value, disabled: disabledProp, style, ...props }: RadioProps) {
  const { component, semantic } = useTheme();
  const tokens = component.radio;
  const group = useContext(RadioGroupContext);
  const disabled = disabledProp ?? group?.disabled;
  const checked = group?.value === value;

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
          borderRadius: '50%',
          border: `2px solid ${
            disabled
              ? tokens.border.disabled
              : checked
                ? tokens.border.checked
                : tokens.border.default
          }`,
          backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
          flexShrink: 0,
        }}
      >
        <input
          type="radio"
          name={group?.name ?? props.name}
          value={value}
          checked={group ? checked : props.checked}
          disabled={disabled}
          onChange={(e) => {
            group?.onChange?.(value);
            props.onChange?.(e);
          }}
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
          <span
            style={{
              width: tokens.dotSize,
              height: tokens.dotSize,
              borderRadius: '50%',
              backgroundColor: disabled ? tokens.dot.disabled : tokens.dot.checked,
            }}
          />
        )}
      </span>
      {label && (
        <span
          style={{
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: semantic.typography.body.md.fontSize,
            color: disabled ? tokens.label.disabled : tokens.label.default,
          }}
        >
          {label}
        </span>
      )}
    </label>
  );
}
