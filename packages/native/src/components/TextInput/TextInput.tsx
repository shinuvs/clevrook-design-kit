import { useTheme } from '@clevrook/theme';
import { TextInput as RNTextInput, type TextInputProps as RNTextInputProps } from 'react-native';

export type TextInputSize = 'sm' | 'md' | 'lg';

export interface TextInputProps extends RNTextInputProps {
  size?: TextInputSize;
  error?: boolean;
  fullWidth?: boolean;
}

export function TextInput({
  size = 'md',
  error = false,
  fullWidth = false,
  editable = true,
  style,
  ...props
}: TextInputProps) {
  const { component, semantic } = useTheme();
  const tokens = component.input;
  const sizeTokens = tokens.size[size];
  const disabled = editable === false;

  const borderColor = error
    ? tokens.border.error
    : disabled
      ? tokens.border.disabled
      : tokens.border.default;

  return (
    <RNTextInput
      editable={editable}
      placeholderTextColor={tokens.text.placeholder}
      style={[
        {
          height: sizeTokens.height,
          paddingHorizontal: sizeTokens.paddingX,
          fontSize: sizeTokens.fontSize,
          fontFamily: semantic.typography.body.md.fontFamily,
          color: disabled ? tokens.text.disabled : tokens.text.default,
          backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
          borderWidth: 1,
          borderColor,
          borderRadius: tokens.radius,
          width: fullWidth ? '100%' : undefined,
        },
        style,
      ]}
      {...props}
    />
  );
}
