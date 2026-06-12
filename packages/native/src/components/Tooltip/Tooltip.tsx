import { useTheme } from '@clevrook/theme';
import { useState } from 'react';
import { Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export type TooltipPosition = 'top' | 'bottom' | 'left' | 'right';

export interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: TooltipPosition;
  style?: ViewStyle;
}

export function Tooltip({ content, children, position = 'top', style }: TooltipProps) {
  const { component, semantic } = useTheme();
  const tokens = component.tooltip;
  const [visible, setVisible] = useState(false);

  const offset = semantic.spacing.component.xs;
  const positionStyle =
    position === 'bottom'
      ? { top: '100%', marginTop: offset }
      : position === 'left'
        ? { right: '100%', marginRight: offset }
        : position === 'right'
          ? { left: '100%', marginLeft: offset }
          : { bottom: '100%', marginBottom: offset };

  return (
    <View style={[{ alignSelf: 'flex-start' }, style]}>
      <Pressable
        onPressIn={() => setVisible(true)}
        onPressOut={() => setVisible(false)}
        accessibilityHint={content}
      >
        {children}
      </Pressable>
      {visible && (
        <View
          style={{
            position: 'absolute',
            zIndex: 10,
            backgroundColor: tokens.background,
            paddingHorizontal: tokens.paddingX,
            paddingVertical: tokens.paddingY,
            borderRadius: tokens.radius,
            maxWidth: tokens.maxWidth,
            ...(positionStyle as ViewStyle),
          }}
        >
          <Text
            style={{
              fontFamily: semantic.typography.caption.md.fontFamily,
              fontSize: tokens.fontSize,
              color: tokens.text,
            }}
          >
            {content}
          </Text>
        </View>
      )}
    </View>
  );
}
