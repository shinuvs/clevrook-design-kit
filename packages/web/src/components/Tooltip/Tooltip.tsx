import { useTheme } from '@clevrook/theme';
import { useId, useState, type CSSProperties, type ReactNode } from 'react';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  position?: TooltipPosition;
  style?: CSSProperties;
}

const positionStyles: Record<TooltipPosition, CSSProperties> = {
  top: { bottom: '100%', left: '50%', transform: 'translateX(-50%)', marginBottom: 8 },
  bottom: { top: '100%', left: '50%', transform: 'translateX(-50%)', marginTop: 8 },
  left: { right: '100%', top: '50%', transform: 'translateY(-50%)', marginRight: 8 },
  right: { left: '100%', top: '50%', transform: 'translateY(-50%)', marginLeft: 8 },
};

export function Tooltip({ content, children, position = 'top', style }: TooltipProps) {
  const { component, semantic } = useTheme();
  const tokens = component.tooltip;
  const [visible, setVisible] = useState(false);
  const tooltipId = useId();

  return (
    <span
      style={{ position: 'relative', display: 'inline-flex', ...style }}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      <span aria-describedby={visible ? tooltipId : undefined}>{children}</span>
      {visible && (
        <span
          id={tooltipId}
          role="tooltip"
          style={{
            position: 'absolute',
            zIndex: 1000,
            padding: `${tokens.paddingY}px ${tokens.paddingX}px`,
            maxWidth: tokens.maxWidth,
            backgroundColor: tokens.background,
            color: tokens.text,
            fontFamily: semantic.typography.caption.md.fontFamily,
            fontSize: tokens.fontSize,
            borderRadius: tokens.radius,
            boxShadow: tokens.shadow,
            whiteSpace: 'normal',
            pointerEvents: 'none',
            ...positionStyles[position],
          }}
        >
          {content}
        </span>
      )}
    </span>
  );
}
