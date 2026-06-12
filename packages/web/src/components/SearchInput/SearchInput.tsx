import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/web';
import { useRef, type InputHTMLAttributes } from 'react';

export type SearchInputSize = 'sm' | 'md' | 'lg';

export interface SearchInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: SearchInputSize;
  onClear?: () => void;
  fullWidth?: boolean;
}

export function SearchInput({
  size = 'md',
  value,
  onChange,
  onClear,
  fullWidth = false,
  disabled,
  placeholder = 'Search destinations…',
  style,
  ...props
}: SearchInputProps) {
  const { component, semantic } = useTheme();
  const tokens = component.searchInput;
  const sizeTokens = tokens.size[size];
  const inputRef = useRef<HTMLInputElement>(null);
  const hasValue = value !== undefined && value !== '';

  const handleClear = () => {
    onClear?.();
    if (inputRef.current) {
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        'value',
      )?.set;
      nativeInputValueSetter?.call(inputRef.current, '');
      inputRef.current.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  return (
    <div
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        width: fullWidth ? '100%' : undefined,
        ...style,
      }}
    >
      <Icon
        name="Search"
        size={tokens.icon.size}
        colorValue={tokens.icon.color}
        style={{
          position: 'absolute',
          left: sizeTokens.paddingX,
          pointerEvents: 'none',
        }}
      />
      <input
        ref={inputRef}
        type="search"
        disabled={disabled}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        {...props}
        style={{
          height: sizeTokens.height,
          paddingLeft: sizeTokens.paddingX + tokens.icon.size + tokens.icon.gap,
          paddingRight: hasValue
            ? sizeTokens.paddingX + tokens.clear.size + tokens.icon.gap
            : sizeTokens.paddingX,
          fontSize: sizeTokens.fontSize,
          fontFamily: semantic.typography.body.md.fontFamily,
          color: disabled ? semantic.color.text.disabled : tokens.text,
          backgroundColor: disabled
            ? semantic.color.background.tertiary
            : tokens.background,
          border: `1px solid ${tokens.border.default}`,
          borderRadius: tokens.radius,
          outline: 'none',
          width: '100%',
          boxSizing: 'border-box',
          transition: `border-color ${semantic.motion.duration.fast}ms ${semantic.motion.easing.default}`,
        }}
        onFocus={(e) => {
          if (!disabled) {
            e.currentTarget.style.borderColor = tokens.border.focus;
            e.currentTarget.style.boxShadow = `0 0 0 2px ${semantic.color.focus.ringOffset}, 0 0 0 4px ${semantic.color.focus.ring}`;
          }
          props.onFocus?.(e);
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = tokens.border.default;
          e.currentTarget.style.boxShadow = 'none';
          props.onBlur?.(e);
        }}
      />
      {hasValue && !disabled && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          style={{
            position: 'absolute',
            right: sizeTokens.paddingX,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 0,
            border: 'none',
            background: 'transparent',
            cursor: 'pointer',
            color: tokens.clear.color,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = tokens.clear.hoverColor;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = tokens.clear.color;
          }}
        >
          <Icon name="X" size={tokens.clear.size} colorValue={tokens.clear.color} />
        </button>
      )}
    </div>
  );
}
