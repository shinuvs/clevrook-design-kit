import { useTheme } from '@clevrook/theme';
import * as LucideIcons from 'lucide-react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { IconColor, IconName, IconSize } from '../types';

export interface IconProps {
  name: IconName;
  size?: IconSize | number;
  color?: IconColor;
  colorValue?: string;
  fill?: string;
  style?: StyleProp<ViewStyle>;
  accessibilityLabel?: string;
}

function resolveColor(
  color: IconColor,
  tokens: ReturnType<typeof useTheme>['component']['icon']['color'],
): string {
  return tokens[color];
}

function resolveSize(
  size: IconSize | number,
  tokens: ReturnType<typeof useTheme>['component']['icon']['size'],
): number {
  if (typeof size === 'number') return size;
  return tokens[size];
}

export function Icon({
  name,
  size = 'md',
  color = 'primary',
  colorValue,
  fill,
  style,
  accessibilityLabel,
}: IconProps) {
  const { component } = useTheme();
  const LucideIcon = LucideIcons[name] as React.ComponentType<{
    size?: number;
    color?: string;
    fill?: string;
    style?: StyleProp<ViewStyle>;
    accessibilityLabel?: string;
  }>;

  if (!LucideIcon) {
    return null;
  }

  return (
    <LucideIcon
      size={resolveSize(size, component.icon.size)}
      color={colorValue ?? resolveColor(color, component.icon.color)}
      fill={fill}
      style={style}
      accessibilityLabel={accessibilityLabel}
    />
  );
}
