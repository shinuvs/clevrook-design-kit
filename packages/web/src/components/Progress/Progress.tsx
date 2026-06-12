import { useTheme } from '@clevrook/theme';
import type { CSSProperties } from 'react';

export type ProgressVariant = 'default' | 'success' | 'warning' | 'error';

export interface ProgressProps {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  showLabel?: boolean;
  label?: string;
  style?: CSSProperties;
}

export function Progress({
  value,
  max = 100,
  variant = 'default',
  showLabel = false,
  label,
  style,
}: ProgressProps) {
  const { component, semantic } = useTheme();
  const tokens = component.progress;
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const fillColor =
    variant === 'success'
      ? tokens.fill.success
      : variant === 'warning'
        ? tokens.fill.warning
        : variant === 'error'
          ? tokens.fill.error
          : tokens.fill.background;

  return (
    <div style={{ width: '100%', ...style }}>
      {(showLabel || label) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: semantic.spacing.component.xs,
            fontFamily: semantic.typography.caption.md.fontFamily,
            fontSize: tokens.label.fontSize,
            color: tokens.label.color,
          }}
        >
          <span>{label}</span>
          {showLabel && <span>{Math.round(percent)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
        style={{
          width: '100%',
          height: tokens.track.height,
          backgroundColor: tokens.track.background,
          borderRadius: tokens.track.radius,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${percent}%`,
            height: '100%',
            backgroundColor: fillColor,
            borderRadius: tokens.track.radius,
            transition: `width ${semantic.motion.duration.normal}ms ${semantic.motion.easing.default}`,
          }}
        />
      </div>
    </div>
  );
}
