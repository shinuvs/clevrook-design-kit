import { useTheme } from '@clevrook/theme';
import type { InputHTMLAttributes } from 'react';

export interface SwitchProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  label?: string;
}

export function Switch({ label, disabled, checked, style, ...props }: SwitchProps) {
  const { component, semantic } = useTheme();
  const tokens = component.switch;
  const thumbOffset = checked ? tokens.width - tokens.thumbSize - 2 : 2;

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
          display: 'inline-block',
          width: tokens.width,
          height: tokens.height,
          borderRadius: tokens.radius,
          backgroundColor: disabled
            ? tokens.track.disabled
            : checked
              ? tokens.track.on
              : tokens.track.off,
          transition: `background-color ${semantic.motion.duration.fast}ms ${semantic.motion.easing.default}`,
        }}
      >
        <input
          type="checkbox"
          role="switch"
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
        <span
          style={{
            position: 'absolute',
            top: 2,
            left: thumbOffset,
            width: tokens.thumbSize,
            height: tokens.thumbSize,
            borderRadius: tokens.radius,
            backgroundColor: disabled ? tokens.thumb.disabled : tokens.thumb.default,
            transition: `left ${semantic.motion.duration.fast}ms ${semantic.motion.easing.default}`,
            boxShadow: semantic.elevation.sm.shadow,
          }}
        />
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
