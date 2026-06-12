import { useTheme } from '@clevrook/theme';
import { Image, Text, View, type ImageStyle, type ViewStyle } from 'react-native';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  style?: ViewStyle;
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export function Avatar({ src, alt, name, size = 'md', style }: AvatarProps) {
  const { component, semantic } = useTheme();
  const tokens = component.avatar;
  const dimension = tokens.size[size];

  const sharedStyle: ViewStyle = {
    width: dimension,
    height: dimension,
    borderRadius: dimension / 2,
    borderWidth: 1,
    borderColor: tokens.border,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: tokens.background,
    ...style,
  };

  if (src) {
    const imageStyle: ImageStyle = {
      width: dimension,
      height: dimension,
      borderRadius: dimension / 2,
      borderWidth: 1,
      borderColor: tokens.border,
    };
    return (
      <Image
        source={{ uri: src }}
        accessibilityLabel={alt ?? name ?? 'Avatar'}
        style={imageStyle}
      />
    );
  }

  return (
    <View accessibilityLabel={alt ?? name ?? 'Avatar'} style={sharedStyle}>
      <Text
        style={{
          fontFamily: semantic.typography.label.md.fontFamily,
          fontSize: tokens.fontSize[size],
          fontWeight: semantic.typography.label.md.fontWeight as '500',
          color: tokens.text,
        }}
      >
        {name ? getInitials(name) : '?'}
      </Text>
    </View>
  );
}
