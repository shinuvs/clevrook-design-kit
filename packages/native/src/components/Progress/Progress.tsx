import { useTheme } from '@clevrook/theme';
import { Text, View, type ViewStyle } from 'react-native';

export type ProgressVariant = 'default' | 'success' | 'warning' | 'error';

export interface ProgressProps {
  value: number;
  max?: number;
  variant?: ProgressVariant;
  showLabel?: boolean;
  label?: string;
  style?: ViewStyle;
}

export function Progress({
  value,
  max = 100,
  variant = 'default',
  showLabel = false,
  label,
  style,
}: ProgressProps) {
  const { component, semantic } = useTheme();
  const tokens = component.progress;
  const percent = Math.min(100, Math.max(0, (value / max) * 100));

  const fillColor =
    variant === 'success'
      ? tokens.fill.success
      : variant === 'warning'
        ? tokens.fill.warning
        : variant === 'error'
          ? tokens.fill.error
          : tokens.fill.background;

  return (
    <View style={[{ width: '100%' }, style]}>
      {(showLabel || label) && (
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: semantic.spacing.component.xs,
          }}
        >
          {label && (
            <Text
              style={{
                fontFamily: semantic.typography.caption.md.fontFamily,
                fontSize: tokens.label.fontSize,
                color: tokens.label.color,
              }}
            >
              {label}
            </Text>
          )}
          {showLabel && (
            <Text
              style={{
                fontFamily: semantic.typography.caption.md.fontFamily,
                fontSize: tokens.label.fontSize,
                color: tokens.label.color,
              }}
            >
              {Math.round(percent)}%
            </Text>
          )}
        </View>
      )}
      <View
        accessibilityRole="progressbar"
        accessibilityValue={{ min: 0, max, now: value }}
        style={{
          width: '100%',
          height: tokens.track.height,
          backgroundColor: tokens.track.background,
          borderRadius: tokens.track.radius,
          overflow: 'hidden',
        }}
      >
        <View
          style={{
            width: `${percent}%`,
            height: '100%',
            backgroundColor: fillColor,
            borderRadius: tokens.track.radius,
          }}
        />
      </View>
    </View>
  );
}
