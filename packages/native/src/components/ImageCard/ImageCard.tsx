import { useTheme } from '@clevrook/theme';
import { Image, Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export interface ImageCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  footer?: ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
}

export function ImageCard({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  badge,
  footer,
  onPress,
  style,
}: ImageCardProps) {
  const { component, semantic } = useTheme();
  const tokens = component.imageCard;

  const content = (
    <>
      <View>
        <Image
          source={{ uri: imageSrc }}
          accessibilityLabel={imageAlt}
          style={{ width: '100%', aspectRatio: 4 / 3 }}
          resizeMode="cover"
        />
        {badge && (
          <View style={{ position: 'absolute', top: tokens.badge.offset, left: tokens.badge.offset }}>
            {badge}
          </View>
        )}
      </View>
      <View style={{ padding: tokens.content.padding, gap: tokens.content.gap }}>
        <Text
          style={{
            fontFamily: semantic.typography.heading.sm.fontFamily,
            fontSize: tokens.title.fontSize,
            fontWeight: tokens.title.fontWeight as '600',
            color: tokens.title.color,
          }}
        >
          {title}
        </Text>
        {subtitle && (
          <Text
            style={{
              fontFamily: semantic.typography.body.sm.fontFamily,
              fontSize: tokens.subtitle.fontSize,
              color: tokens.subtitle.color,
            }}
          >
            {subtitle}
          </Text>
        )}
        {footer}
      </View>
    </>
  );

  const cardStyle: ViewStyle = {
    backgroundColor: tokens.background,
    borderWidth: 1,
    borderColor: tokens.border,
    borderRadius: tokens.radius,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    ...style,
  };

  if (onPress) {
    return (
      <Pressable onPress={onPress} style={cardStyle}>
        {content}
      </Pressable>
    );
  }

  return <View style={cardStyle}>{content}</View>;
}
