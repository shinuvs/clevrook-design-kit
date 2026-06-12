import { useTheme } from '@clevrook/theme';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export interface MenuProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: 'left' | 'right';
  style?: CSSProperties;
}

export interface MenuItemProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  danger?: boolean;
  style?: CSSProperties;
}

export function MenuItem({ children, onClick, disabled, danger, style }: MenuItemProps) {
  const { component, semantic } = useTheme();
  const tokens = component.menu.item;

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        padding: `${tokens.paddingY}px ${tokens.paddingX}px`,
        fontFamily: semantic.typography.body.sm.fontFamily,
        fontSize: tokens.fontSize,
        color: disabled ? tokens.disabledText : danger ? tokens.dangerText : tokens.text,
        backgroundColor: 'transparent',
        border: 'none',
        borderRadius: semantic.radius.sm,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        ...style,
      }}
      onMouseEnter={(e) => {
        if (!disabled) {
          e.currentTarget.style.backgroundColor = danger
            ? tokens.dangerHoverBackground
            : tokens.hoverBackground;
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {children}
    </button>
  );
}

export function Menu({ trigger, children, align = 'left', style }: MenuProps) {
  const { component } = useTheme();
  const tokens = component.menu;
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  return (
    <div ref={containerRef} style={{ position: 'relative', display: 'inline-block', ...style }}>
      <div onClick={() => setOpen((prev) => !prev)}>{trigger}</div>
      {open && (
        <div
          role="menu"
          style={{
            position: 'absolute',
            top: '100%',
            marginTop: 4,
            minWidth: tokens.minWidth,
            backgroundColor: tokens.background,
            border: `1px solid ${tokens.border}`,
            borderRadius: tokens.radius,
            boxShadow: tokens.shadow,
            padding: tokens.padding,
            zIndex: 100,
            ...(align === 'right' ? { right: 0 } : { left: 0 }),
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
