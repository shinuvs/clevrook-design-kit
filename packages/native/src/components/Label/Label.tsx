import { useTheme } from '@clevrook/theme';
import { Text, View, type TextProps } from 'react-native';
import type { ReactNode } from 'react';

export interface LabelProps extends TextProps {
  children: ReactNode;
  required?: boolean;
  disabled?: boolean;
}

export function Label({ children, required, disabled, style, ...props }: LabelProps) {
  const { component } = useTheme();
  const tokens = component.label;

  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: tokens.gap }}>
      <Text
        accessibilityRole="none"
        {...props}
        style={[
          {
            fontFamily: tokens.fontFamily,
            fontSize: tokens.fontSize,
            fontWeight: tokens.fontWeight as '500',
            color: disabled ? tokens.text.disabled : tokens.text.default,
          },
          style,
        ]}
      >
        {children}
      </Text>
      {required && (
        <Text style={{ color: tokens.text.required }} accessibilityElementsHidden>
          *
        </Text>
      )}
    </View>
  );
}
