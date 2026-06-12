import { useTheme } from '@clevrook/theme';
import type { CSSProperties } from 'react';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
  style?: CSSProperties;
}

export function Divider({ orientation = 'horizontal', label, style }: DividerProps) {
  const { component, semantic } = useTheme();
  const tokens = component.divider;

  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        style={{
          width: tokens.thickness,
          alignSelf: 'stretch',
          backgroundColor: tokens.color,
          marginInline: tokens.spacing,
          ...style,
        }}
      />
    );
  }

  if (label) {
    return (
      <div
        role="separator"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: semantic.spacing.component.md,
          marginBlock: tokens.spacing,
          ...style,
        }}
      >
        <div style={{ flex: 1, height: tokens.thickness, backgroundColor: tokens.color }} />
        <span
          style={{
            fontFamily: semantic.typography.caption.md.fontFamily,
            fontSize: semantic.typography.caption.md.fontSize,
            color: semantic.color.text.tertiary,
          }}
        >
          {label}
        </span>
        <div style={{ flex: 1, height: tokens.thickness, backgroundColor: tokens.color }} />
      </div>
    );
  }

  return (
    <hr
      style={{
        border: 'none',
        height: tokens.thickness,
        backgroundColor: tokens.color,
        marginBlock: tokens.spacing,
        width: '100%',
        ...style,
      }}
    />
  );
}
