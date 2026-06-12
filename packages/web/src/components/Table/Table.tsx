import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ReactNode, TdHTMLAttributes, ThHTMLAttributes } from 'react';

export interface TableProps {
  children: ReactNode;
  style?: CSSProperties;
}

export function Table({ children, style }: TableProps) {
  const { component } = useTheme();
  const tokens = component.table;

  return (
    <div
      style={{
        overflow: 'auto',
        border: `1px solid ${tokens.border}`,
        borderRadius: tokens.radius,
        ...style,
      }}
    >
      <table
        style={{
          width: '100%',
          borderCollapse: 'collapse',
          backgroundColor: tokens.background,
        }}
      >
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children }: { children: ReactNode }) {
  return <thead>{children}</thead>;
}

export function TableBody({ children }: { children: ReactNode }) {
  return <tbody>{children}</tbody>;
}

export function TableRow({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  const { component } = useTheme();
  const tokens = component.table;

  return (
    <tr
      style={style}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundColor = tokens.row.hoverBackground;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundColor = 'transparent';
      }}
    >
      {children}
    </tr>
  );
}

export function TableHeaderCell({ children, style, ...props }: ThHTMLAttributes<HTMLTableCellElement>) {
  const { component, semantic } = useTheme();
  const tokens = component.table.header;

  return (
    <th
      {...props}
      style={{
        padding: `${tokens.paddingY}px ${tokens.paddingX}px`,
        textAlign: 'left',
        fontFamily: semantic.typography.label.sm.fontFamily,
        fontSize: tokens.fontSize,
        fontWeight: tokens.fontWeight,
        color: tokens.text,
        backgroundColor: tokens.background,
        borderBottom: `1px solid ${component.table.cell.border}`,
        ...style,
      }}
    >
      {children}
    </th>
  );
}

export function TableCell({ children, style, ...props }: TdHTMLAttributes<HTMLTableCellElement>) {
  const { component, semantic } = useTheme();
  const tokens = component.table.cell;

  return (
    <td
      {...props}
      style={{
        padding: `${tokens.paddingY}px ${tokens.paddingX}px`,
        fontFamily: semantic.typography.body.sm.fontFamily,
        fontSize: tokens.fontSize,
        color: tokens.text,
        borderBottom: `1px solid ${tokens.border}`,
        ...style,
      }}
    >
      {children}
    </td>
  );
}
