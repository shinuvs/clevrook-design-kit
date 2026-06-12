import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { createContext, useContext, useState, type ReactNode } from 'react';
import { Pressable, Text, View, type ViewStyle } from 'react-native';

interface AccordionContextValue {
  openItems: string[];
  toggle: (id: string) => void;
}

const AccordionContext = createContext<AccordionContextValue | null>(null);

export interface AccordionProps {
  children: ReactNode;
  allowMultiple?: boolean;
  defaultOpen?: string[];
  style?: ViewStyle;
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
    <AccordionContext.Provider value={{ openItems, toggle }}>
      <View style={style}>{children}</View>
    </AccordionContext.Provider>
  );
}

export interface AccordionItemProps {
  id: string;
  title: string;
  children: ReactNode;
  style?: ViewStyle;
}

export function AccordionItem({ id, title, children, style }: AccordionItemProps) {
  const { component, semantic } = useTheme();
  const tokens = component.accordion;
  const context = useContext(AccordionContext);
  if (!context) throw new Error('AccordionItem must be used within Accordion');

  const isOpen = context.openItems.includes(id);

  return (
    <View
      style={[
        {
          backgroundColor: tokens.background,
          borderWidth: 1,
          borderColor: tokens.border,
          borderRadius: tokens.radius,
          overflow: 'hidden',
          marginBottom: semantic.spacing.component.sm,
        },
        style,
      ]}
    >
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: isOpen }}
        onPress={() => context.toggle(id)}
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingVertical: tokens.item.paddingY,
          paddingHorizontal: tokens.item.paddingX,
        }}
      >
        <Text
          style={{
            flex: 1,
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: tokens.item.fontSize,
            fontWeight: tokens.item.fontWeight as '500',
            color: tokens.item.text,
          }}
        >
          {title}
        </Text>
        <Icon
          name={isOpen ? 'ChevronUp' : 'ChevronDown'}
          size="sm"
          colorValue={tokens.item.icon}
        />
      </Pressable>
      {isOpen && (
        <View
          style={{
            paddingHorizontal: tokens.item.paddingX,
            paddingBottom: tokens.item.paddingY,
            borderTopWidth: 1,
            borderTopColor: tokens.border,
          }}
        >
          {children}
        </View>
      )}
    </View>
  );
}
