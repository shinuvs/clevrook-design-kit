import { useTheme } from '@clevrook/theme';
import { TextInput, type TextInputProps } from 'react-native';

export type TextAreaSize = 'sm' | 'md' | 'lg';

export interface TextAreaProps extends TextInputProps {
  size?: TextAreaSize;
  error?: boolean;
  fullWidth?: boolean;
}

export function TextArea({
  size = 'md',
  error = false,
  fullWidth = false,
  editable = true,
  style,
  ...props
}: TextAreaProps) {
  const { component, semantic } = useTheme();
  const tokens = component.textarea;
  const sizeTokens = tokens.size[size];
  const disabled = editable === false;

  const borderColor = error
    ? tokens.border.error
    : disabled
      ? tokens.border.disabled
      : tokens.border.default;

  return (
    <TextInput
      multiline
      textAlignVertical="top"
      editable={editable}
      placeholderTextColor={tokens.text.placeholder}
      {...props}
      style={[
        {
          minHeight: sizeTokens.minHeight,
          paddingHorizontal: sizeTokens.paddingX,
          paddingVertical: sizeTokens.paddingY,
          fontSize: sizeTokens.fontSize,
          fontFamily: semantic.typography.body.md.fontFamily,
          lineHeight: sizeTokens.fontSize * semantic.typography.body.md.lineHeight,
          color: disabled ? tokens.text.disabled : tokens.text.default,
          backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
          borderWidth: 1,
          borderColor,
          borderRadius: tokens.radius,
          width: fullWidth ? '100%' : undefined,
        },
        style,
      ]}
    />
  );
}
