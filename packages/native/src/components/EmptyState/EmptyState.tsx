import { useTheme } from '@clevrook/theme';
import { Icon, type IconName } from '@clevrook/icons/native';
import { Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
  style?: ViewStyle;
}

export function EmptyState({
  icon = 'MapPin',
  title,
  description,
  action,
  style,
}: EmptyStateProps) {
  const { component, semantic } = useTheme();
  const tokens = component.emptyState;

  return (
    <View
      style={[
        {
          alignItems: 'center',
          padding: semantic.spacing.inset.md,
        },
        style,
      ]}
    >
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          padding: tokens.icon.padding,
          borderRadius: tokens.icon.radius,
          backgroundColor: tokens.icon.background,
          marginBottom: tokens.gap.icon,
        }}
      >
        <Icon name={icon} size={tokens.icon.size} colorValue={tokens.icon.color} />
      </View>
      <Text
        style={{
          marginBottom: description ? tokens.gap.title : tokens.gap.action,
          fontFamily: semantic.typography.heading.sm.fontFamily,
          fontSize: tokens.title.fontSize,
          fontWeight: tokens.title.fontWeight as '600',
          color: tokens.title.color,
          textAlign: 'center',
        }}
      >
        {title}
      </Text>
      {description && (
        <Text
          style={{
            marginBottom: tokens.gap.action,
            maxWidth: tokens.description.maxWidth,
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: tokens.description.fontSize,
            color: tokens.description.color,
            lineHeight: tokens.description.fontSize * semantic.typography.body.md.lineHeight,
            textAlign: 'center',
          }}
        >
          {description}
        </Text>
      )}
      {action}
    </View>
  );
}
