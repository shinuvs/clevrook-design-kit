import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import type { CSSProperties } from 'react';

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  style?: CSSProperties;
}

function getPageNumbers(page: number, totalPages: number): (number | 'ellipsis')[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages: (number | 'ellipsis')[] = [1];
  if (page > 3) pages.push('ellipsis');

  const start = Math.max(2, page - 1);
  const end = Math.min(totalPages - 1, page + 1);
  for (let i = start; i <= end; i++) pages.push(i);

  if (page < totalPages - 2) pages.push('ellipsis');
  pages.push(totalPages);
  return pages;
}

export function Pagination({ page, totalPages, onPageChange, style }: PaginationProps) {
  const { component, semantic } = useTheme();
  const tokens = component.pagination;

  const buttonStyle = (active: boolean, disabled: boolean): CSSProperties => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: tokens.size,
    height: tokens.size,
    fontFamily: semantic.typography.body.sm.fontFamily,
    fontSize: tokens.fontSize,
    borderRadius: tokens.radius,
    border: `1px solid ${active ? tokens.button.active.border : tokens.button.default.border}`,
    backgroundColor: disabled
      ? tokens.button.disabled.background
      : active
        ? tokens.button.active.background
        : tokens.button.default.background,
    color: disabled
      ? tokens.button.disabled.text
      : active
        ? tokens.button.active.text
        : tokens.button.default.text,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.6 : 1,
  });

  return (
    <nav aria-label="Pagination" style={{ display: 'inline-flex', gap: tokens.gap, ...style }}>
      <button
        type="button"
        aria-label="Previous page"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        style={buttonStyle(false, page <= 1)}
      >
        <Icon name="ChevronLeft" size="sm" colorValue={page <= 1 ? tokens.button.disabled.text : tokens.button.default.text} aria-hidden />
      </button>
      {getPageNumbers(page, totalPages).map((item, index) =>
        item === 'ellipsis' ? (
          <span
            key={`ellipsis-${index}`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: tokens.size,
              color: semantic.color.text.tertiary,
            }}
          >
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-label={`Page ${item}`}
            aria-current={page === item ? 'page' : undefined}
            onClick={() => onPageChange(item)}
            style={buttonStyle(page === item, false)}
            onMouseEnter={(e) => {
              if (page !== item) {
                e.currentTarget.style.backgroundColor = tokens.button.hover.background;
              }
            }}
            onMouseLeave={(e) => {
              if (page !== item) {
                e.currentTarget.style.backgroundColor = tokens.button.default.background;
              }
            }}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={page >= totalPages}
        onClick={() => onPageChange(page + 1)}
        style={buttonStyle(false, page >= totalPages)}
      >
        <Icon name="ChevronRight" size="sm" colorValue={page >= totalPages ? tokens.button.disabled.text : tokens.button.default.text} aria-hidden />
      </button>
    </nav>
  );
}
