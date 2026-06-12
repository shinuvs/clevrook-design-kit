import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import { Children, type CSSProperties, type ReactNode } from 'react';
import { Link } from '../Link/Link';

export interface BreadcrumbProps {
  children: ReactNode;
  style?: CSSProperties;
}

export interface BreadcrumbItemProps {
  children: ReactNode;
  href?: string;
  active?: boolean;
  onClick?: () => void;
}

export function BreadcrumbItem({ children, href, active, onClick }: BreadcrumbItemProps) {
  const { component, semantic } = useTheme();
  const tokens = component.breadcrumb;

  if (active || !href) {
    return (
      <span
        aria-current={active ? 'page' : undefined}
        style={{
          fontFamily: semantic.typography.body.sm.fontFamily,
          fontSize: tokens.fontSize,
          color: tokens.text.active,
          fontWeight: semantic.typography.label.md.fontWeight,
        }}
      >
        {children}
      </span>
    );
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      size="sm"
      style={{ fontSize: tokens.fontSize, color: tokens.text.default }}
    >
      {children}
    </Link>
  );
}

export function Breadcrumb({ children, style }: BreadcrumbProps) {
  const { component } = useTheme();
  const tokens = component.breadcrumb;
  const items = Children.toArray(children);

  return (
    <nav aria-label="Breadcrumb" style={style}>
      <ol
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: tokens.separator.gap,
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}
      >
        {items.map((child, index) => (
          <li key={index} style={{ display: 'inline-flex', alignItems: 'center', gap: tokens.separator.gap }}>
            {child}
            {index < items.length - 1 && (
              <Icon name="ChevronRight" size="xs" colorValue={tokens.separator.color} aria-hidden />
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
