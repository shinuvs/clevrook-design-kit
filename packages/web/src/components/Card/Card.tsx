import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ReactNode } from 'react';

export type CardPadding = 'sm' | 'md' | 'lg' | 'none';

export interface CardProps {
  children: ReactNode;
  title?: string;
  footer?: ReactNode;
  padding?: CardPadding;
  elevated?: boolean;
  style?: CSSProperties;
}

export function Card({
  children,
  title,
  footer,
  padding = 'md',
  elevated = true,
  style,
}: CardProps) {
  const { component, semantic } = useTheme();
  const tokens = component.card;
  const pad = padding === 'none' ? 0 : tokens.padding[padding];

  return (
    <div
      style={{
        backgroundColor: tokens.background,
        border: `1px solid ${tokens.border}`,
        borderRadius: tokens.radius,
        boxShadow: elevated ? tokens.shadow : 'none',
        overflow: 'hidden',
        ...style,
      }}
    >
      {title && (
        <div
          style={{
            padding: pad,
            paddingBottom: tokens.header.paddingBottom,
            borderBottom: `1px solid ${tokens.header.border}`,
            fontFamily: semantic.typography.heading.sm.fontFamily,
            fontSize: tokens.header.fontSize,
            fontWeight: tokens.header.fontWeight,
            color: semantic.color.text.primary,
          }}
        >
          {title}
        </div>
      )}
      <div style={{ padding: pad }}>{children}</div>
      {footer && (
        <div
          style={{
            padding: pad,
            paddingTop: tokens.footer.paddingTop,
            borderTop: `1px solid ${tokens.footer.border}`,
          }}
        >
          {footer}
        </div>
      )}
    </div>
  );
}
