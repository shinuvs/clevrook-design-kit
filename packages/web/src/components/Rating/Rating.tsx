import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import type { CSSProperties } from 'react';

export type RatingSize = 'sm' | 'md' | 'lg';

export interface RatingProps {
  value: number;
  max?: number;
  size?: RatingSize;
  showValue?: boolean;
  readOnly?: boolean;
  onChange?: (value: number) => void;
  style?: CSSProperties;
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
    <div
      role={isInteractive ? 'radiogroup' : 'img'}
      aria-label={`Rating: ${value} out of ${max}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: tokens.label.gap,
        ...style,
      }}
    >
      <div style={{ display: 'inline-flex', gap: tokens.star.gap }}>
        {Array.from({ length: max }, (_, i) => {
          const starValue = i + 1;
          const filled = starValue <= Math.round(value);

          if (isInteractive) {
            return (
              <button
                key={starValue}
                type="button"
                role="radio"
                aria-checked={filled}
                aria-label={`${starValue} star${starValue > 1 ? 's' : ''}`}
                onClick={() => onChange(starValue)}
                style={{
                  display: 'flex',
                  padding: 0,
                  border: 'none',
                  background: 'transparent',
                  cursor: 'pointer',
                }}
              >
                <Icon
                  name="Star"
                  size={starSize}
                  colorValue={filled ? tokens.star.filled : tokens.star.empty}
                  fill={filled ? tokens.star.filled : 'none'}
                />
              </button>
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
      </div>
      {showValue && (
        <span
          style={{
            fontFamily: semantic.typography.body.sm.fontFamily,
            fontSize: tokens.label.fontSize,
            color: tokens.label.color,
          }}
        >
          {value.toFixed(1)}
        </span>
      )}
    </div>
  );
}
