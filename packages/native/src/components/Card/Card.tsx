import { useTheme } from '@clevrook/theme';
import { Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export type CardPadding = 'sm' | 'md' | 'lg' | 'none';

export interface CardProps {
  children: ReactNode;
  title?: string;
  footer?: ReactNode;
  padding?: CardPadding;
  elevated?: boolean;
  style?: ViewStyle;
}

export function Card({
  children,
  title,
  footer,
  padding = 'md',
  elevated = true,
  style,
}: CardProps) {
  const { component, semantic } = useTheme();
  const tokens = component.card;
  const pad = padding === 'none' ? 0 : tokens.padding[padding];

  return (
    <View
      style={[
        {
          backgroundColor: tokens.background,
          borderWidth: 1,
          borderColor: tokens.border,
          borderRadius: tokens.radius,
          overflow: 'hidden',
          ...(elevated
            ? {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.08,
                shadowRadius: 8,
                elevation: 3,
              }
            : {}),
        },
        style,
      ]}
    >
      {title && (
        <View
          style={{
            padding: pad,
            paddingBottom: tokens.header.paddingBottom,
            borderBottomWidth: 1,
            borderBottomColor: tokens.header.border,
          }}
        >
          <Text
            style={{
              fontFamily: semantic.typography.heading.sm.fontFamily,
              fontSize: tokens.header.fontSize,
              fontWeight: tokens.header.fontWeight as '600',
              color: semantic.color.text.primary,
            }}
          >
            {title}
          </Text>
        </View>
      )}
      <View style={{ padding: pad }}>{children}</View>
      {footer && (
        <View
          style={{
            padding: pad,
            paddingTop: tokens.footer.paddingTop,
            borderTopWidth: 1,
            borderTopColor: tokens.footer.border,
          }}
        >
          {footer}
        </View>
      )}
    </View>
  );
}
