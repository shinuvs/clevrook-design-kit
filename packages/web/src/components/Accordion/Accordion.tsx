import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import { createContext, useContext, useState, type CSSProperties, type ReactNode } from 'react';

interface AccordionContextValue {
  openItems: string[];
  toggle: (id: string) => void;
  allowMultiple: boolean;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps {
  children: ReactNode;
  allowMultiple?: boolean;
  defaultOpen?: string[];
  style?: CSSProperties;
}

export function Accordion({
  children,
  allowMultiple = false,
  defaultOpen = [],
  style,
}: AccordionProps) {
  const [openItems, setOpenItems] = useState<string[]>(defaultOpen);

  const toggle = (id: string) => {
    setOpenItems((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  return (
    <AccordionContext.Provider value={{ openItems, toggle, allowMultiple }}>
      <div style={style}>{children}</div>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps {
  id: string;
  title: string;
  children: ReactNode;
  style?: CSSProperties;
}

export function AccordionItem({ id, title, children, style }: AccordionItemProps) {
  const { component, semantic } = useTheme();
  const tokens = component.accordion;
  const context = useContext(AccordionContext);
  if (!context) throw new Error('AccordionItem must be used within Accordion');

  const isOpen = context.openItems.includes(id);

  return (
    <div
      style={{
        backgroundColor: tokens.background,
        border: `1px solid ${tokens.border}`,
        borderRadius: tokens.radius,
        overflow: 'hidden',
        marginBottom: semantic.spacing.component.sm,
        ...style,
      }}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => context.toggle(id)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: `${tokens.item.paddingY}px ${tokens.item.paddingX}px`,
          fontFamily: semantic.typography.body.md.fontFamily,
          fontSize: tokens.item.fontSize,
          fontWeight: tokens.item.fontWeight,
          color: tokens.item.text,
          backgroundColor: 'transparent',
          border: 'none',
          borderBottom: isOpen ? `1px solid ${tokens.item.border}` : 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = tokens.item.hoverBackground;
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
        }}
      >
        {title}
        <Icon
          name={isOpen ? 'ChevronUp' : 'ChevronDown'}
          size="sm"
          colorValue={tokens.item.icon}
          aria-hidden
        />
      </button>
      {isOpen && (
        <div
          style={{
            padding: `${tokens.content.paddingY}px ${tokens.content.paddingX}px`,
            fontFamily: semantic.typography.body.sm.fontFamily,
            fontSize: tokens.content.fontSize,
            color: tokens.content.text,
          }}
        >
          {children}
        </div>
      )}
    </div>
  );
}
