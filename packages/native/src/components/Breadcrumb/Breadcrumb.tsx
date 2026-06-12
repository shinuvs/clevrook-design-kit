import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { Children, type ReactNode } from 'react';
import { Text, View, type ViewStyle } from 'react-native';
import { Link } from '../Link/Link';

export interface BreadcrumbProps {
  children: ReactNode;
  style?: ViewStyle;
}

export interface BreadcrumbItemProps {
  children: ReactNode;
  href?: string;
  active?: boolean;
  onPress?: () => void;
}

export function BreadcrumbItem({ children, href, active, onPress }: BreadcrumbItemProps) {
  const { component, semantic } = useTheme();
  const tokens = component.breadcrumb;

  if (active || !href) {
    return (
      <Text
        accessibilityState={{ selected: active }}
        style={{
          fontFamily: semantic.typography.body.sm.fontFamily,
          fontSize: tokens.fontSize,
          color: tokens.text.active,
          fontWeight: semantic.typography.label.md.fontWeight as '500',
        }}
      >
        {children}
      </Text>
    );
  }

  return (
    <Link href={href} onPress={onPress} size="sm">
      {children}
    </Link>
  );
}

export function Breadcrumb({ children, style }: BreadcrumbProps) {
  const { component } = useTheme();
  const tokens = component.breadcrumb;
  const items = Children.toArray(children);

  return (
    <View accessibilityRole="none" accessibilityLabel="Breadcrumb" style={style}>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: tokens.separator.gap,
        }}
      >
        {items.map((child, index) => (
          <View
            key={index}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: tokens.separator.gap,
            }}
          >
            {child}
            {index < items.length - 1 && (
              <Icon name="ChevronRight" size="xs" colorValue={tokens.separator.color} />
            )}
          </View>
        ))}
      </View>
    </View>
  );
}
