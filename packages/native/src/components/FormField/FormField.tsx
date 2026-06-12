import { useTheme } from '@clevrook/theme';
import { Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';
import { Label } from '../Label/Label';

export interface FormFieldProps {
  label?: string;
  nativeID?: string;
  required?: boolean;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  children: ReactNode;
  style?: ViewStyle;
}

export function FormField({
  label,
  nativeID,
  required,
  helperText,
  error,
  disabled,
  children,
  style,
}: FormFieldProps) {
  const { component, semantic } = useTheme();
  const tokens = component.formField;
  const message = error ?? helperText;

  return (
    <View style={[{ gap: tokens.gap, width: '100%' }, style]}>
      {label && (
        <Label nativeID={nativeID} required={required} disabled={disabled}>
          {label}
        </Label>
      )}
      {children}
      {message && (
        <Text
          nativeID={nativeID ? `${nativeID}-message` : undefined}
          accessibilityRole={error ? 'alert' : undefined}
          style={{
            fontFamily: semantic.typography.caption.md.fontFamily,
            fontSize: error ? tokens.error.fontSize : tokens.helper.fontSize,
            color: error ? tokens.error.text : tokens.helper.text,
          }}
        >
          {message}
        </Text>
      )}
    </View>
  );
}
