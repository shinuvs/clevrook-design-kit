import { useTheme } from '@clevrook/theme';
import { Icon, type IconName } from '@clevrook/icons/web';
import type { CSSProperties, ReactNode } from 'react';

export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  description?: string;
  action?: ReactNode;
  style?: CSSProperties;
}

export function EmptyState({
  icon = 'MapPin',
  title,
  description,
  action,
  style,
}: EmptyStateProps) {
  const { component, semantic } = useTheme();
  const tokens = component.emptyState;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        padding: semantic.spacing.inset.md,
        ...style,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: tokens.icon.padding,
          borderRadius: tokens.icon.radius,
          backgroundColor: tokens.icon.background,
          marginBottom: tokens.gap.icon,
        }}
      >
        <Icon name={icon} size={tokens.icon.size} colorValue={tokens.icon.color} />
      </div>
      <h3
        style={{
          margin: 0,
          marginBottom: description ? tokens.gap.title : tokens.gap.action,
          fontFamily: semantic.typography.heading.sm.fontFamily,
          fontSize: tokens.title.fontSize,
          fontWeight: tokens.title.fontWeight,
          color: tokens.title.color,
        }}
      >
        {title}
      </h3>
      {description && (
        <p
          style={{
            margin: 0,
            marginBottom: tokens.gap.action,
            maxWidth: tokens.description.maxWidth,
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: tokens.description.fontSize,
            color: tokens.description.color,
            lineHeight: semantic.typography.body.md.lineHeight,
          }}
        >
          {description}
        </p>
      )}
      {action}
    </div>
  );
}
