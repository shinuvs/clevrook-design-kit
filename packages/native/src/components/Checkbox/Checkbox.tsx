import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import {
  Pressable,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';

export interface CheckboxProps extends Omit<PressableProps, 'children'> {
  label?: string;
  checked?: boolean;
}

export function Checkbox({ label, checked = false, disabled, style, ...props }: CheckboxProps) {
  const { component, semantic } = useTheme();
  const tokens = component.checkbox;

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="checkbox"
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
          width: tokens.size,
          height: tokens.size,
          borderRadius: tokens.radius,
          borderWidth: 2,
          borderColor: disabled
            ? tokens.border.disabled
            : checked
              ? tokens.border.checked
              : tokens.border.default,
          backgroundColor: disabled
            ? tokens.background.disabled
            : checked
              ? tokens.background.checked
              : tokens.background.default,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked && (
          <Icon
            name="Check"
            size={tokens.size - 6}
            color={disabled ? 'disabled' : 'inverse'}
          />
        )}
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
