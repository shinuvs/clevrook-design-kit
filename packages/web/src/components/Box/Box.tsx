import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ElementType, ReactNode } from 'react';

export type SpacingToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface BoxProps {
  children?: ReactNode;
  as?: ElementType;
  padding?: SpacingToken;
  paddingX?: SpacingToken;
  paddingY?: SpacingToken;
  margin?: SpacingToken;
  marginX?: SpacingToken;
  marginY?: SpacingToken;
  gap?: SpacingToken;
  background?: 'primary' | 'secondary' | 'tertiary';
  borderRadius?: keyof ReturnType<typeof useTheme>['semantic']['radius'];
  className?: string;
  style?: CSSProperties;
}

function resolveSpacing(
  token: SpacingToken | undefined,
  spacing: ReturnType<typeof useTheme>['semantic']['spacing'],
): number | undefined {
  if (!token) return undefined;
  return spacing.component[token];
}

export function Box({
  children,
  as: Component = 'div',
  padding,
  paddingX,
  paddingY,
  margin,
  marginX,
  marginY,
  gap,
  background,
  borderRadius,
  className,
  style,
}: BoxProps) {
  const { semantic } = useTheme();
  const { spacing, color, radius } = semantic;

  const padX = resolveSpacing(paddingX ?? padding, spacing);
  const padY = resolveSpacing(paddingY ?? padding, spacing);
  const marX = resolveSpacing(marginX ?? margin, spacing);
  const marY = resolveSpacing(marginY ?? margin, spacing);

  return (
    <Component
      className={className}
      style={{
        paddingLeft: padX,
        paddingRight: padX,
        paddingTop: padY,
        paddingBottom: padY,
        marginLeft: marX,
        marginRight: marX,
        marginTop: marY,
        marginBottom: marY,
        gap: resolveSpacing(gap, spacing),
        backgroundColor: background ? color.background[background] : undefined,
        borderRadius: borderRadius ? radius[borderRadius] : undefined,
        ...style,
      }}
    >
      {children}
    </Component>
  );
}
