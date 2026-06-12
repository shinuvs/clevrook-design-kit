import { useTheme } from '@clevrook/theme';
import { Text, View, type ViewStyle } from 'react-native';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  label?: string;
  style?: ViewStyle;
}

export function Divider({ orientation = 'horizontal', label, style }: DividerProps) {
  const { component, semantic } = useTheme();
  const tokens = component.divider;

  if (orientation === 'vertical') {
    return (
      <View
        accessibilityRole="none"
        style={[
          {
            width: tokens.thickness,
            alignSelf: 'stretch',
            backgroundColor: tokens.color,
            marginHorizontal: tokens.spacing,
          },
          style,
        ]}
      />
    );
  }

  if (label) {
    return (
      <View
        accessibilityRole="none"
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            gap: semantic.spacing.component.md,
            marginVertical: tokens.spacing,
          },
          style,
        ]}
      >
        <View style={{ flex: 1, height: tokens.thickness, backgroundColor: tokens.color }} />
        <Text
          style={{
            fontFamily: semantic.typography.caption.md.fontFamily,
            fontSize: semantic.typography.caption.md.fontSize,
            color: semantic.color.text.tertiary,
          }}
        >
          {label}
        </Text>
        <View style={{ flex: 1, height: tokens.thickness, backgroundColor: tokens.color }} />
      </View>
    );
  }

  return (
    <View
      accessibilityRole="none"
      style={[
        {
          height: tokens.thickness,
          backgroundColor: tokens.color,
          marginVertical: tokens.spacing,
          width: '100%',
        },
        style,
      ]}
    />
  );
}
