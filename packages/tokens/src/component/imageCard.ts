import type { SemanticTokens } from '../semantic';

export interface ImageCardTokens {
  background: string;
  border: string;
  shadow: string;
  radius: number;
  image: {
    aspectRatio: string;
    overlay: string;
  };
  content: {
    padding: number;
    gap: number;
  };
  title: {
    fontSize: number;
    fontWeight: string;
    color: string;
  };
  subtitle: {
    fontSize: number;
    color: string;
  };
  badge: {
    offset: number;
  };
}

export function createImageCardTokens(semantic: SemanticTokens): ImageCardTokens {
  const { color, spacing, radius, elevation, typography } = semantic;

  return {
    background: color.surface.raised,
    border: color.border.subtle,
    shadow: elevation.md.shadow,
    radius: radius.lg,
    image: {
      aspectRatio: '4 / 3',
      overlay: 'linear-gradient(180deg, transparent 50%, rgba(0,0,0,0.4) 100%)',
    },
    content: {
      padding: spacing.component.lg,
      gap: spacing.component.xs,
    },
    title: {
      fontSize: typography.heading.sm.fontSize,
      fontWeight: typography.heading.sm.fontWeight,
      color: color.text.primary,
    },
    subtitle: {
      fontSize: typography.body.sm.fontSize,
      color: color.text.secondary,
    },
    badge: {
      offset: spacing.component.md,
    },
  };
}
