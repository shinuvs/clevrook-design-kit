import { useTheme } from '@clevrook/theme';
import {
  Pressable,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

export interface SwitchProps extends Omit<PressableProps, 'children'> {
  label?: string;
  checked?: boolean;
}

export function Switch({ label, checked = false, disabled, style, ...props }: SwitchProps) {
  const { component, semantic } = useTheme();
  const tokens = component.switch;
  const thumbOffset = checked ? tokens.width - tokens.thumbSize - 2 : 2;

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="switch"
      accessibilityState={{ checked, disabled: !!disabled }}
      style={(state) => {
        const baseStyle: ViewStyle = {
          flexDirection: 'row',
          alignItems: 'center',
          gap: semantic.spacing.component.sm,
          opacity: disabled ? 0.6 : 1,
        };
        const customStyle = typeof style === 'function' ? style(state) : style;
        return [baseStyle, customStyle] as StyleProp<ViewStyle>;
      }}
      {...props}
    >
      <View
        style={{
          width: tokens.width,
          height: tokens.height,
          borderRadius: tokens.radius,
          backgroundColor: disabled
            ? tokens.track.disabled
            : checked
              ? tokens.track.on
              : tokens.track.off,
          justifyContent: 'center',
        }}
      >
        <View
          style={{
            position: 'absolute',
            left: thumbOffset,
            width: tokens.thumbSize,
            height: tokens.thumbSize,
            borderRadius: tokens.radius,
            backgroundColor: disabled ? tokens.thumb.disabled : tokens.thumb.default,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 2,
            elevation: semantic.elevation.sm.elevation,
          }}
        />
      </View>
      {label && (
        <Text
          style={{
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: semantic.typography.body.md.fontSize,
            color: disabled ? semantic.color.text.disabled : semantic.color.text.primary,
          }}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}
