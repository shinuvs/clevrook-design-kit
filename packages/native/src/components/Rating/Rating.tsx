import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { Pressable, Text, View, type ViewStyle } from 'react-native';

export type RatingSize = 'sm' | 'md' | 'lg';

export interface RatingProps {
  value: number;
  max?: number;
  size?: RatingSize;
  showValue?: boolean;
  readOnly?: boolean;
  onChange?: (value: number) => void;
  style?: ViewStyle;
}

export function Rating({
  value,
  max = 5,
  size = 'md',
  showValue = false,
  readOnly = true,
  onChange,
  style,
}: RatingProps) {
  const { component, semantic } = useTheme();
  const tokens = component.rating;
  const starSize = tokens.star.size[size];
  const isInteractive = !readOnly && !!onChange;

  return (
    <View
      accessibilityLabel={`Rating: ${value} out of ${max}`}
      style={[{ flexDirection: 'row', alignItems: 'center', gap: tokens.label.gap }, style]}
    >
      <View style={{ flexDirection: 'row', gap: tokens.star.gap }}>
        {Array.from({ length: max }, (_, i) => {
          const starValue = i + 1;
          const filled = starValue <= Math.round(value);

          if (isInteractive) {
            return (
              <Pressable
                key={starValue}
                accessibilityRole="radio"
                accessibilityState={{ checked: filled }}
                accessibilityLabel={`${starValue} stars`}
                onPress={() => onChange(starValue)}
              >
                <Icon
                  name="Star"
                  size={starSize}
                  colorValue={filled ? tokens.star.filled : tokens.star.empty}
                  fill={filled ? tokens.star.filled : 'none'}
                />
              </Pressable>
            );
          }

          return (
            <Icon
              key={starValue}
              name="Star"
              size={starSize}
              colorValue={filled ? tokens.star.filled : tokens.star.empty}
              fill={filled ? tokens.star.filled : 'none'}
            />
          );
        })}
      </View>
      {showValue && (
        <Text
          style={{
            fontFamily: semantic.typography.body.sm.fontFamily,
            fontSize: tokens.label.fontSize,
            color: tokens.label.color,
          }}
        >
          {value.toFixed(1)}
        </Text>
      )}
    </View>
  );
}
