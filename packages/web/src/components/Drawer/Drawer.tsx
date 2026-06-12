import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export type DrawerPosition = 'right' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  position?: DrawerPosition;
  size?: DrawerSize;
  style?: CSSProperties;
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  position = 'right',
  size = 'md',
  style,
}: DrawerProps) {
  const { component, semantic } = useTheme();
  const tokens = component.drawer;

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  const isRight = position === 'right';
  const dimension = isRight
    ? tokens.width[size]
    : tokens.height[size === 'lg' ? 'md' : size];

  return createPortal(
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        backgroundColor: tokens.overlay,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'drawer-title' : undefined}
        onClick={(e) => e.stopPropagation()}
        style={{
          position: 'fixed',
          backgroundColor: tokens.background,
          border: `1px solid ${tokens.border}`,
          boxShadow: tokens.shadow,
          padding: tokens.padding,
          display: 'flex',
          flexDirection: 'column',
          ...(isRight
            ? {
                top: 0,
                right: 0,
                bottom: 0,
                width: dimension,
                maxWidth: '100%',
              }
            : {
                left: 0,
                right: 0,
                bottom: 0,
                height: dimension,
                maxHeight: '100%',
                borderTopLeftRadius: semantic.radius.lg,
                borderTopRightRadius: semantic.radius.lg,
              }),
          ...style,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: title ? tokens.header.paddingBottom : 0,
            paddingBottom: title ? tokens.header.paddingBottom : 0,
            borderBottom: title ? `1px solid ${tokens.header.border}` : 'none',
          }}
        >
          {title && (
            <h2
              id="drawer-title"
              style={{
                margin: 0,
                fontFamily: semantic.typography.heading.sm.fontFamily,
                fontSize: tokens.header.fontSize,
                fontWeight: tokens.header.fontWeight,
                color: semantic.color.text.primary,
              }}
            >
              {title}
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            style={{
              marginLeft: 'auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 32,
              height: 32,
              border: 'none',
              borderRadius: semantic.radius.md,
              backgroundColor: 'transparent',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = tokens.close.hoverBackground;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <Icon name="X" size="sm" colorValue={tokens.close.color} aria-hidden />
          </button>
        </div>
        <div
          style={{
            flex: 1,
            overflow: 'auto',
            fontFamily: semantic.typography.body.md.fontFamily,
            color: semantic.color.text.primary,
          }}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
