import { useTheme } from '@clevrook/theme';
import {
  Pressable,
  Text,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends Omit<PressableProps, 'children'> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  leftIcon,
  rightIcon,
  disabled,
  style,
  ...props
}: ButtonProps) {
  const { component, semantic } = useTheme();
  const tokens = component.button[variant];
  const sizeTokens = component.button.size[size];

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="button"
      style={({ pressed }) => {
        const baseStyle: ViewStyle = {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          gap: sizeTokens.gap,
          height: sizeTokens.height,
          paddingHorizontal: sizeTokens.paddingX,
          borderRadius: component.button.radius,
          borderWidth: variant === 'outline' ? 1 : 0,
          borderColor: tokens.border.default,
          backgroundColor: disabled
            ? tokens.background.disabled
            : pressed
              ? tokens.background.pressed
              : tokens.background.default,
          width: fullWidth ? '100%' : undefined,
          opacity: disabled ? 0.6 : 1,
        };
        const customStyle = typeof style === 'function' ? style({ pressed }) : style;
        return [baseStyle, customStyle] as StyleProp<ViewStyle>;
      }}
      {...props}
    >
      {leftIcon}
      <Text
        style={{
          fontSize: sizeTokens.fontSize,
          fontFamily: semantic.typography.body.md.fontFamily,
          fontWeight: semantic.typography.label.md.fontWeight as '500',
          color: disabled ? tokens.text.disabled : tokens.text.default,
        }}
      >
        {children}
      </Text>
      {rightIcon}
    </Pressable>
  );
}
