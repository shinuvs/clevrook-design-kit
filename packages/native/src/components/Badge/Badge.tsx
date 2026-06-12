import { useTheme } from '@clevrook/theme';
import { Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'error' | 'info';

export interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  style?: ViewStyle;
}

export function Badge({ children, variant = 'default', style }: BadgeProps) {
  const { component, semantic } = useTheme();
  const tokens = component.badge[variant];

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: component.badge.gap,
          paddingHorizontal: component.badge.paddingX,
          paddingVertical: component.badge.paddingY,
          borderRadius: component.badge.radius,
          backgroundColor: tokens.background,
          borderWidth: 1,
          borderColor: tokens.border,
          alignSelf: 'flex-start',
        },
        style,
      ]}
    >
      <Text
        style={{
          fontFamily: semantic.typography.label.sm.fontFamily,
          fontSize: component.badge.fontSize,
          fontWeight: component.badge.fontWeight as '500',
          color: tokens.text,
        }}
      >
        {children}
      </Text>
    </View>
  );
}
