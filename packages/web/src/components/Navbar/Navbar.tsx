import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ReactNode } from 'react';

export interface NavbarLink {
  label: string;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}

export interface NavbarProps {
  brand?: ReactNode;
  links?: NavbarLink[];
  actions?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
}

export function Navbar({ brand, links, actions, children, style }: NavbarProps) {
  const { component, semantic } = useTheme();
  const tokens = component.navbar;

  return (
    <header
      style={{
        display: 'flex',
        alignItems: 'center',
        height: tokens.height,
        paddingLeft: tokens.paddingX,
        paddingRight: tokens.paddingX,
        gap: tokens.gap,
        backgroundColor: tokens.background,
        borderBottom: `1px solid ${tokens.border}`,
        ...style,
      }}
    >
      {brand && (
        <div
          style={{
            fontFamily: semantic.typography.heading.sm.fontFamily,
            fontSize: tokens.brand.fontSize,
            fontWeight: tokens.brand.fontWeight,
            color: tokens.brand.color,
            marginRight: 'auto',
          }}
        >
          {brand}
        </div>
      )}
      {links && (
        <nav style={{ display: 'flex', alignItems: 'center', gap: tokens.gap }}>
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href ?? '#'}
              onClick={link.onClick}
              style={{
                padding: `${tokens.link.paddingY}px ${tokens.link.paddingX}px`,
                fontFamily: semantic.typography.body.sm.fontFamily,
                fontSize: tokens.link.fontSize,
                fontWeight: tokens.link.fontWeight,
                color: link.active ? tokens.link.active : tokens.link.default,
                textDecoration: 'none',
                borderRadius: semantic.radius.md,
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                if (!link.active) e.currentTarget.style.color = tokens.link.hover;
              }}
              onMouseLeave={(e) => {
                if (!link.active) e.currentTarget.style.color = tokens.link.default;
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
      {children}
      {actions && <div style={{ display: 'flex', alignItems: 'center', gap: semantic.spacing.component.sm }}>{actions}</div>}
    </header>
  );
}
