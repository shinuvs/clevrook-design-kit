import { useTheme } from '@clevrook/theme';
import { Icon, type IconName } from '@clevrook/icons/native';
import { Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export type AlertVariant = 'success' | 'warning' | 'error' | 'info';

const alertIcons: Record<AlertVariant, IconName> = {
  success: 'Check',
  warning: 'AlertTriangle',
  error: 'AlertCircle',
  info: 'Info',
};

export interface AlertProps {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
  onClose?: () => void;
  style?: ViewStyle;
}

export function Alert({ variant = 'info', title, children, onClose, style }: AlertProps) {
  const { component, semantic } = useTheme();
  const tokens = component.alert[variant];

  return (
    <View
      accessibilityRole="alert"
      style={[
        {
          flexDirection: 'row',
          gap: component.alert.gap,
          padding: component.alert.padding,
          borderRadius: component.alert.radius,
          backgroundColor: tokens.background,
          borderWidth: 1,
          borderColor: tokens.border,
        },
        style,
      ]}
    >
      <Icon name={alertIcons[variant]} size="sm" colorValue={tokens.icon} />
      <View style={{ flex: 1, gap: 4 }}>
        {title && (
          <Text
            style={{
              fontWeight: component.alert.titleFontWeight as '600',
              fontFamily: semantic.typography.body.md.fontFamily,
              fontSize: component.alert.fontSize,
              color: tokens.text,
            }}
          >
            {title}
          </Text>
        )}
        <Text
          style={{
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: component.alert.fontSize,
            color: tokens.text,
          }}
        >
          {children}
        </Text>
      </View>
      {onClose && (
        <Pressable
          onPress={onClose}
          accessibilityLabel="Dismiss alert"
          hitSlop={8}
        >
          <Icon name="X" size="sm" colorValue={tokens.text} />
        </Pressable>
      )}
    </View>
  );
}
