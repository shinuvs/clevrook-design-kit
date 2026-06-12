import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import type { CSSProperties, ReactNode } from 'react';

export interface ChipProps {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  onRemove?: () => void;
  disabled?: boolean;
  style?: CSSProperties;
}

export function Chip({
  children,
  selected = false,
  onClick,
  onRemove,
  disabled = false,
  style,
}: ChipProps) {
  const { component, semantic } = useTheme();
  const tokens = component.chip;
  const variant = selected ? tokens.selected : tokens.default;
  const isInteractive = !!onClick && !disabled;

  const content = (
    <>
      <span>{children}</span>
      {onRemove && !disabled && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          aria-label="Remove"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: 'inherit',
            marginLeft: tokens.gap,
          }}
        >
          <Icon name="X" size={tokens.iconSize} colorValue={variant.text} />
        </button>
      )}
    </>
  );

  const baseStyle: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: tokens.gap,
    paddingLeft: tokens.paddingX,
    paddingRight: onRemove ? tokens.paddingX - 4 : tokens.paddingX,
    paddingTop: tokens.paddingY,
    paddingBottom: tokens.paddingY,
    borderRadius: tokens.radius,
    fontFamily: semantic.typography.label.sm.fontFamily,
    fontSize: tokens.fontSize,
    fontWeight: tokens.fontWeight,
    backgroundColor: variant.background,
    color: variant.text,
    border: `1px solid ${variant.border}`,
    whiteSpace: 'nowrap',
    opacity: disabled ? 0.6 : 1,
    cursor: isInteractive ? 'pointer' : 'default',
    transition: `background-color ${semantic.motion.duration.fast}ms ${semantic.motion.easing.default}`,
    ...style,
  };

  if (isInteractive) {
    return (
      <button
        type="button"
        disabled={disabled}
        onClick={onClick}
        aria-pressed={selected}
        style={{
          ...baseStyle,
          appearance: 'none',
        }}
      >
        {content}
      </button>
    );
  }

  return <span style={baseStyle}>{content}</span>;
}
