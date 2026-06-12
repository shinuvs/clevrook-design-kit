import { useTheme } from '@clevrook/theme';
import type { CSSProperties } from 'react';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: AvatarSize;
  style?: CSSProperties;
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

  const sharedStyle: CSSProperties = {
    width: dimension,
    height: dimension,
    borderRadius: '50%',
    border: `1px solid ${tokens.border}`,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    flexShrink: 0,
    fontFamily: semantic.typography.label.md.fontFamily,
    fontSize: tokens.fontSize[size],
    fontWeight: semantic.typography.label.md.fontWeight,
    backgroundColor: tokens.background,
    color: tokens.text,
    ...style,
  };

  if (src) {
    return (
      <img
        src={src}
        alt={alt ?? name ?? 'Avatar'}
        style={{ ...sharedStyle, objectFit: 'cover' }}
      />
    );
  }

  return (
    <span role="img" aria-label={alt ?? name ?? 'Avatar'} style={sharedStyle}>
      {name ? getInitials(name) : '?'}
    </span>
  );
}
