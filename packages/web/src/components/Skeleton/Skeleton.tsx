import { useTheme } from '@clevrook/theme';
import { useEffect, type CSSProperties } from 'react';

export type SkeletonVariant = 'text' | 'circular' | 'rectangular';
export type SkeletonSize = 'sm' | 'md' | 'lg';

const SKELETON_KEYFRAMES_ID = 'clevrook-skeleton-keyframes';

function ensureSkeletonKeyframes() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(SKELETON_KEYFRAMES_ID)) return;

  const style = document.createElement('style');
  style.id = SKELETON_KEYFRAMES_ID;
  style.textContent = `
    @keyframes clevrook-skeleton-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `;
  document.head.appendChild(style);
}

export interface SkeletonProps {
  variant?: SkeletonVariant;
  size?: SkeletonSize;
  width?: number | string;
  height?: number | string;
  style?: CSSProperties;
}

export function Skeleton({
  variant = 'text',
  size = 'md',
  width,
  height,
  style,
}: SkeletonProps) {
  const { component } = useTheme();
  const tokens = component.skeleton;

  useEffect(() => {
    ensureSkeletonKeyframes();
  }, []);

  const textHeight = tokens.textHeight[size];
  const resolvedWidth = width ?? (variant === 'text' ? '100%' : undefined);
  const resolvedHeight =
    height ??
    (variant === 'circular' ? textHeight * 2.5 : variant === 'text' ? textHeight : 80);

  return (
    <div
      aria-hidden
      style={{
        width: resolvedWidth,
        height: resolvedHeight,
        borderRadius: variant === 'circular' ? '50%' : tokens.radius,
        background: `linear-gradient(90deg, ${tokens.background} 25%, ${tokens.highlight} 50%, ${tokens.background} 75%)`,
        backgroundSize: '200% 100%',
        animation: 'clevrook-skeleton-shimmer 1.5s ease-in-out infinite',
        ...style,
      }}
    />
  );
}
