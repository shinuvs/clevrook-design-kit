import { useTheme } from '@clevrook/theme';
import { createContext, useContext, type CSSProperties, type ReactNode } from 'react';

interface TabsContextValue {
  value: string;
  onChange: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

export interface TabsProps {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  style?: CSSProperties;
}

export function Tabs({ value, onChange, children, style }: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      <div style={style}>{children}</div>
    </TabsContext.Provider>
  );
}

export interface TabListProps {
  children: ReactNode;
  style?: CSSProperties;
}

export function TabList({ children, style }: TabListProps) {
  const { component } = useTheme();
  const tokens = component.tabs;

  return (
    <div
      role="tablist"
      style={{
        display: 'flex',
        gap: tokens.list.gap,
        borderBottom: `1px solid ${tokens.list.border}`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export interface TabProps {
  value: string;
  children: ReactNode;
  disabled?: boolean;
  style?: CSSProperties;
}

export function Tab({ value, children, disabled, style }: TabProps) {
  const { component, semantic } = useTheme();
  const tokens = component.tabs.tab;
  const context = useContext(TabsContext);
  if (!context) throw new Error('Tab must be used within Tabs');

  const isActive = context.value === value;
  const textColor = disabled
    ? tokens.disabled.text
    : isActive
      ? tokens.active.text
      : tokens.default.text;
  const backgroundColor = disabled
    ? tokens.default.background
    : isActive
      ? tokens.active.background
      : tokens.default.background;

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      disabled={disabled}
      onClick={() => context.onChange(value)}
      style={{
        position: 'relative',
        padding: `${tokens.paddingY}px ${tokens.paddingX}px`,
        fontFamily: semantic.typography.body.sm.fontFamily,
        fontSize: tokens.fontSize,
        fontWeight: tokens.fontWeight,
        color: textColor,
        backgroundColor,
        border: 'none',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        ...style,
      }}
    >
      {children}
      {isActive && (
        <span
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: tokens.indicatorHeight,
            backgroundColor: tokens.active.indicator,
            borderRadius: tokens.indicatorHeight,
          }}
        />
      )}
    </button>
  );
}

export interface TabPanelProps {
  value: string;
  children: ReactNode;
  style?: CSSProperties;
}

export function TabPanel({ value, children, style }: TabPanelProps) {
  const { component } = useTheme();
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabPanel must be used within Tabs');

  if (context.value !== value) return null;

  return (
    <div
      role="tabpanel"
      style={{ paddingTop: component.tabs.panel.paddingTop, ...style }}
    >
      {children}
    </div>
  );
}
