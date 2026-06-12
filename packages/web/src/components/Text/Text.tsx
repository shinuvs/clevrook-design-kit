import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ElementType, ReactNode } from 'react';

export type TextVariant =
  | 'display-lg'
  | 'display-md'
  | 'display-sm'
  | 'heading-lg'
  | 'heading-md'
  | 'heading-sm'
  | 'body-lg'
  | 'body-md'
  | 'body-sm'
  | 'label-md'
  | 'label-sm'
  | 'caption-md';

export type TextColor =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'inverse'
  | 'disabled'
  | 'link'
  | 'success'
  | 'warning'
  | 'error'
  | 'info';

export interface TextProps {
  children: ReactNode;
  variant?: TextVariant;
  color?: TextColor;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

function getTypographyStyle(
  variant: TextVariant,
  typography: ReturnType<typeof useTheme>['semantic']['typography'],
): CSSProperties {
  const [category, size] = variant.split('-') as [string, string];
  const categoryMap = typography[category as keyof typeof typography];
  const style = categoryMap[size as keyof typeof categoryMap];

  return {
    fontFamily: style.fontFamily,
    fontSize: style.fontSize,
    fontWeight: style.fontWeight,
    lineHeight: style.lineHeight,
    letterSpacing: `${style.letterSpacing}em`,
    margin: 0,
  };
}

export function Text({
  children,
  variant = 'body-md',
  color = 'primary',
  as: Component = 'p',
  className,
  style,
}: TextProps) {
  const { semantic, component } = useTheme();

  return (
    <Component
      className={className}
      style={{
        ...getTypographyStyle(variant, semantic.typography),
        color: component.text.color[color],
        ...style,
      }}
    >
      {children}
    </Component>
  );
}
