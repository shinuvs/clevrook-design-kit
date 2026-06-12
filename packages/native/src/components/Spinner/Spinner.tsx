import { useTheme } from '@clevrook/theme';
import { useEffect, useRef } from 'react';
import { Animated, Easing, type ViewStyle } from 'react-native';

export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerColor = 'primary' | 'secondary' | 'inverse';

export interface SpinnerProps {
  size?: SpinnerSize;
  color?: SpinnerColor;
  label?: string;
  style?: ViewStyle;
}

export function Spinner({
  size = 'md',
  color = 'primary',
  label = 'Loading',
  style,
}: SpinnerProps) {
  const { component } = useTheme();
  const tokens = component.spinner;
  const dimension = tokens.size[size];
  const borderWidth = tokens.borderWidth[size];
  const spinnerColor = tokens.color[color];
  const rotation = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const animation = Animated.loop(
      Animated.timing(rotation, {
        toValue: 1,
        duration: 800,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [rotation]);

  const spin = rotation.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <Animated.View
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      style={[
        {
          width: dimension,
          height: dimension,
          borderWidth,
          borderColor: tokens.color.secondary,
          borderTopColor: spinnerColor,
          borderRadius: dimension / 2,
          transform: [{ rotate: spin }],
        },
        style,
      ]}
    />
  );
}
