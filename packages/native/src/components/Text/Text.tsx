import { useTheme } from '@clevrook/theme';
import { Text as RNText, type TextProps as RNTextProps, type TextStyle } from 'react-native';
import type { TextColor, TextVariant } from './types';

export type { TextVariant, TextColor } from './types';

export interface TextProps extends RNTextProps {
  variant?: TextVariant;
  color?: TextColor;
}

function getTypographyStyle(
  variant: TextVariant,
  typography: ReturnType<typeof useTheme>['semantic']['typography'],
): TextStyle {
  const [category, size] = variant.split('-') as [string, string];
  const categoryMap = typography[category as keyof typeof typography];
  const style = categoryMap[size as keyof typeof categoryMap];

  return {
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    fontWeight: style.fontWeight as TextStyle['fontWeight'],
    lineHeight: style.fontSize * style.lineHeight,
    letterSpacing: style.letterSpacing,
  };
}

export function Text({
  children,
  variant = 'body-md',
  color = 'primary',
  style,
  ...props
}: TextProps) {
  const { semantic, component } = useTheme();

  return (
    <RNText
      style={[
        getTypographyStyle(variant, semantic.typography),
        { color: component.text.color[color] },
        style,
      ]}
      {...props}
    >
      {children}
    </RNText>
  );
}
