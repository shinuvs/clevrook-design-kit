import { useTheme } from '@clevrook/theme';
import { Linking, Pressable, Text, type PressableProps } from 'react-native';
import type { ReactNode } from 'react';

export type LinkSize = 'sm' | 'md' | 'lg';

export interface LinkProps extends Omit<PressableProps, 'children'> {
  children: ReactNode;
  size?: LinkSize;
  disabled?: boolean;
  href?: string;
}

export function Link({
  children,
  size = 'md',
  disabled,
  href,
  onPress,
  style,
  ...props
}: LinkProps) {
  const { component, semantic } = useTheme();
  const tokens = component.link;

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="link"
      onPress={(e) => {
        if (disabled) return;
        if (href) Linking.openURL(href);
        onPress?.(e);
      }}
      style={style}
      {...props}
    >
      {({ pressed }) => (
        <Text
          style={{
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: tokens.fontSize[size],
            fontWeight: semantic.typography.label.md.fontWeight as '500',
            color: disabled
              ? tokens.text.disabled
              : pressed
                ? tokens.text.pressed
                : tokens.text.default,
            textDecorationLine: tokens.underline.default ? 'underline' : 'none',
          }}
        >
          {children}
        </Text>
      )}
    </Pressable>
  );
}
