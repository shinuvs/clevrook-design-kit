import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import { useEffect, type CSSProperties, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  style?: CSSProperties;
}

export function Modal({ open, onClose, title, children, footer, style }: ModalProps) {
  const { component, semantic } = useTheme();
  const tokens = component.modal;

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

  return createPortal(
    <div
      role="presentation"
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: semantic.spacing.component.lg,
        backgroundColor: tokens.overlay,
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: tokens.maxWidth,
          backgroundColor: tokens.background,
          border: `1px solid ${tokens.border}`,
          borderRadius: tokens.radius,
          boxShadow: tokens.shadow,
          padding: tokens.padding,
          ...style,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: semantic.spacing.component.md,
            marginBottom: title ? tokens.header.paddingBottom : 0,
            paddingBottom: title ? tokens.header.paddingBottom : 0,
            borderBottom: title ? `1px solid ${tokens.header.border}` : 'none',
          }}
        >
          {title && (
            <h2
              id="modal-title"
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
            aria-label="Close dialog"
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
              color: tokens.close.color,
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
            fontFamily: semantic.typography.body.md.fontFamily,
            color: semantic.color.text.primary,
          }}
        >
          {children}
        </div>
        {footer && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              gap: tokens.footer.gap,
              marginTop: tokens.footer.paddingTop,
              paddingTop: tokens.footer.paddingTop,
              borderTop: `1px solid ${tokens.footer.border}`,
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}
