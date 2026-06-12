import { useTheme } from '@clevrook/theme';
import { useEffect, useRef } from 'react';
import { Animated, type ViewStyle } from 'react-native';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';
export type SkeletonSize = 'sm' | 'md' | 'lg';

export interface SkeletonProps {
  variant?: SkeletonVariant;
  size?: SkeletonSize;
  width?: number | `${number}%`;
  height?: number;
  style?: ViewStyle;
}

export function Skeleton({
  variant = 'text',
  size = 'md',
  width,
  height,
  style,
}: SkeletonProps) {
  const { component } = useTheme();
  const tokens = component.skeleton;
  const opacity = useRef(new Animated.Value(0.4)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, { toValue: 1, duration: 750, useNativeDriver: true }),
        Animated.timing(opacity, { toValue: 0.4, duration: 750, useNativeDriver: true }),
      ]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  const textHeight = tokens.textHeight[size];
  const resolvedWidth = width ?? (variant === 'text' ? ('100%' as const) : undefined);
  const resolvedHeight =
    height ?? (variant === 'circular' ? textHeight * 2.5 : variant === 'text' ? textHeight : 80);

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[
        {
          width: resolvedWidth,
          height: resolvedHeight,
          borderRadius: variant === 'circular' ? resolvedHeight / 2 : tokens.radius,
          backgroundColor: tokens.background,
          opacity,
        },
        style,
      ]}
    />
  );
}
