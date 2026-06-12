import { useTheme } from '@clevrook/theme';
import type { CSSProperties, ReactNode } from 'react';

export interface ImageCardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  footer?: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
}

export function ImageCard({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  badge,
  footer,
  onClick,
  style,
}: ImageCardProps) {
  const { component, semantic } = useTheme();
  const tokens = component.imageCard;
  const isInteractive = !!onClick;

  const Wrapper = isInteractive ? 'button' : 'div';

  return (
    <Wrapper
      type={isInteractive ? 'button' : undefined}
      onClick={onClick}
      style={{
        display: 'block',
        width: '100%',
        textAlign: 'left',
        padding: 0,
        border: `1px solid ${tokens.border}`,
        borderRadius: tokens.radius,
        backgroundColor: tokens.background,
        boxShadow: tokens.shadow,
        overflow: 'hidden',
        cursor: isInteractive ? 'pointer' : 'default',
        appearance: 'none',
        ...style,
      }}
    >
      <div style={{ position: 'relative' }}>
        <img
          src={imageSrc}
          alt={imageAlt}
          style={{
            display: 'block',
            width: '100%',
            aspectRatio: tokens.image.aspectRatio,
            objectFit: 'cover',
          }}
        />
        {badge && (
          <div
            style={{
              position: 'absolute',
              top: tokens.badge.offset,
              left: tokens.badge.offset,
            }}
          >
            {badge}
          </div>
        )}
      </div>
      <div
        style={{
          padding: tokens.content.padding,
          display: 'flex',
          flexDirection: 'column',
          gap: tokens.content.gap,
        }}
      >
        <div
          style={{
            fontFamily: semantic.typography.heading.sm.fontFamily,
            fontSize: tokens.title.fontSize,
            fontWeight: tokens.title.fontWeight,
            color: tokens.title.color,
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontFamily: semantic.typography.body.sm.fontFamily,
              fontSize: tokens.subtitle.fontSize,
              color: tokens.subtitle.color,
            }}
          >
            {subtitle}
          </div>
        )}
        {footer}
      </div>
    </Wrapper>
  );
}
