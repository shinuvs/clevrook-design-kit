import { useTheme } from '@clevrook/theme';
import { View, type ViewProps, type ViewStyle } from 'react-native';

export type SpacingToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface BoxProps extends ViewProps {
  padding?: SpacingToken;
  paddingX?: SpacingToken;
  paddingY?: SpacingToken;
  margin?: SpacingToken;
  marginX?: SpacingToken;
  marginY?: SpacingToken;
  gap?: SpacingToken;
  background?: 'primary' | 'secondary' | 'tertiary';
  borderRadius?: keyof ReturnType<typeof useTheme>['semantic']['radius'];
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
  padding,
  paddingX,
  paddingY,
  margin,
  marginX,
  marginY,
  gap,
  background,
  borderRadius,
  style,
  ...props
}: BoxProps) {
  const { semantic } = useTheme();
  const { spacing, color, radius } = semantic;

  const padX = resolveSpacing(paddingX ?? padding, spacing);
  const padY = resolveSpacing(paddingY ?? padding, spacing);
  const marX = resolveSpacing(marginX ?? margin, spacing);
  const marY = resolveSpacing(marginY ?? margin, spacing);

  const boxStyle: ViewStyle = {
    paddingHorizontal: padX,
    paddingVertical: padY,
    marginHorizontal: marX,
    marginVertical: marY,
    gap: resolveSpacing(gap, spacing),
    backgroundColor: background ? color.background[background] : undefined,
    borderRadius: borderRadius ? radius[borderRadius] : undefined,
  };

  return (
    <View style={[boxStyle, style]} {...props}>
      {children}
    </View>
  );
}
