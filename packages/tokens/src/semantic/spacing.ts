import type { PrimitiveTokens } from '../types';

export interface SemanticSpacing {
  layout: {
    page: number;
    section: number;
    gutter: number;
  };
  component: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
    xl: number;
  };
  inset: {
    xs: number;
    sm: number;
    md: number;
    lg: number;
  };
}

export function createSemanticSpacing(primitives: PrimitiveTokens): SemanticSpacing {
  const { spacing: s } = primitives;
  return {
    layout: {
      page: s[6],
      section: s[8],
      gutter: s[4],
    },
    component: {
      xs: s[1],
      sm: s[2],
      md: s[3],
      lg: s[4],
      xl: s[6],
    },
    inset: {
      xs: s[2],
      sm: s[3],
      md: s[4],
      lg: s[6],
    },
  };
}
