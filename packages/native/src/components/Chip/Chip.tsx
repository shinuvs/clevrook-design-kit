import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export interface ChipProps {
  children: ReactNode;
  selected?: boolean;
  onPress?: () => void;
  onRemove?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
}

export function Chip({
  children,
  selected = false,
  onPress,
  onRemove,
  disabled = false,
  style,
}: ChipProps) {
  const { component, semantic } = useTheme();
  const tokens = component.chip;
  const variant = selected ? tokens.selected : tokens.default;
  const isInteractive = !!onPress && !disabled;

  const content = (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: tokens.gap }}>
      <Text
        style={{
          fontFamily: semantic.typography.label.sm.fontFamily,
          fontSize: tokens.fontSize,
          fontWeight: tokens.fontWeight as '500',
          color: variant.text,
        }}
      >
        {children}
      </Text>
      {onRemove && !disabled && (
        <Pressable
          onPress={onRemove}
          accessibilityLabel="Remove"
          hitSlop={4}
        >
          <Icon name="X" size={tokens.iconSize} colorValue={variant.text} />
        </Pressable>
      )}
    </View>
  );

  const baseStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: tokens.paddingX,
    paddingVertical: tokens.paddingY,
    borderRadius: tokens.radius,
    backgroundColor: variant.background,
    borderWidth: 1,
    borderColor: variant.border,
    alignSelf: 'flex-start',
    opacity: disabled ? 0.6 : 1,
  };

  if (isInteractive) {
    return (
      <Pressable
        disabled={disabled}
        onPress={onPress}
        accessibilityRole="button"
        accessibilityState={{ selected }}
        style={[baseStyle, style]}
      >
        {content}
      </Pressable>
    );
  }

  return <View style={[baseStyle, style]}>{content}</View>;
}
