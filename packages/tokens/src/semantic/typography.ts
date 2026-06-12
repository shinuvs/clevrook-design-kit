import type { PrimitiveTokens } from '../types';

export interface TypographyStyle {
  fontFamily: string;
  fontSize: number;
  fontWeight: string;
  lineHeight: number;
  letterSpacing: number;
}

export interface SemanticTypography {
  display: {
    lg: TypographyStyle;
    md: TypographyStyle;
    sm: TypographyStyle;
  };
  heading: {
    lg: TypographyStyle;
    md: TypographyStyle;
    sm: TypographyStyle;
  };
  body: {
    lg: TypographyStyle;
    md: TypographyStyle;
    sm: TypographyStyle;
  };
  label: {
    md: TypographyStyle;
    sm: TypographyStyle;
  };
  caption: {
    md: TypographyStyle;
  };
}

function style(
  primitives: PrimitiveTokens,
  fontSize: keyof PrimitiveTokens['typography']['fontSize'],
  fontWeight: keyof PrimitiveTokens['typography']['fontWeight'],
  lineHeight: keyof PrimitiveTokens['typography']['lineHeight'],
  letterSpacing: keyof PrimitiveTokens['typography']['letterSpacing'] = 'normal',
): TypographyStyle {
  const { typography: t } = primitives;
  return {
    fontFamily: t.fontFamily.sans,
    fontSize: t.fontSize[fontSize],
    fontWeight: t.fontWeight[fontWeight],
    lineHeight: t.lineHeight[lineHeight],
    letterSpacing: t.letterSpacing[letterSpacing],
  };
}

export function createSemanticTypography(primitives: PrimitiveTokens): SemanticTypography {
  return {
    display: {
      lg: style(primitives, '5xl', 'bold', 'tight', 'tight'),
      md: style(primitives, '4xl', 'bold', 'tight', 'tight'),
      sm: style(primitives, '3xl', 'bold', 'tight'),
    },
    heading: {
      lg: style(primitives, '2xl', 'semibold', 'snug'),
      md: style(primitives, 'xl', 'semibold', 'snug'),
      sm: style(primitives, 'lg', 'semibold', 'snug'),
    },
    body: {
      lg: style(primitives, 'lg', 'regular', 'relaxed'),
      md: style(primitives, 'md', 'regular', 'normal'),
      sm: style(primitives, 'sm', 'regular', 'normal'),
    },
    label: {
      md: style(primitives, 'sm', 'medium', 'normal', 'wide'),
      sm: style(primitives, 'xs', 'medium', 'normal', 'wide'),
    },
    caption: {
      md: style(primitives, 'xs', 'regular', 'normal'),
    },
  };
}
