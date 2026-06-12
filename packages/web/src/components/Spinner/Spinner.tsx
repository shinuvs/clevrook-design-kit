import { useTheme } from '@clevrook/theme';
import { useEffect, type CSSProperties } from 'react';

export type SpinnerSize = 'sm' | 'md' | 'lg';
export type SpinnerColor = 'primary' | 'secondary' | 'inverse';

const SPINNER_KEYFRAMES_ID = 'clevrook-spinner-keyframes';

function ensureSpinnerKeyframes() {
  if (typeof document === 'undefined') return;
  if (document.getElementById(SPINNER_KEYFRAMES_ID)) return;

  const style = document.createElement('style');
  style.id = SPINNER_KEYFRAMES_ID;
  style.textContent = `@keyframes clevrook-spin { to { transform: rotate(360deg); } }`;
  document.head.appendChild(style);
}

export interface SpinnerProps {
  size?: SpinnerSize;
  color?: SpinnerColor;
  label?: string;
  style?: CSSProperties;
}

export function Spinner({
  size = 'md',
  color = 'primary',
  label = 'Loading',
  style,
}: SpinnerProps) {
  const { component } = useTheme();
  const tokens = component.spinner;
  const dimension = tokens.size[size];
  const borderWidth = tokens.borderWidth[size];
  const spinnerColor = tokens.color[color];

  useEffect(() => {
    ensureSpinnerKeyframes();
  }, []);

  return (
    <div
      role="status"
      aria-label={label}
      style={{
        width: dimension,
        height: dimension,
        border: `${borderWidth}px solid ${tokens.color.secondary}`,
        borderTopColor: spinnerColor,
        borderRadius: '50%',
        animation: 'clevrook-spin 0.8s linear infinite',
        ...style,
      }}
    />
  );
}
