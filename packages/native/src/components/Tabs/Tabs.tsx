import { useTheme } from '@clevrook/theme';
import { createContext, useContext } from 'react';
import { Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

interface TabsContextValue {
  value: string;
  onChange: (value: string) => void;
}

const TabsContext = createContext<TabsContextValue | null>(null);

export interface TabsProps {
  value: string;
  onChange: (value: string) => void;
  children: ReactNode;
  style?: ViewStyle;
}

export function Tabs({ value, onChange, children, style }: TabsProps) {
  return (
    <TabsContext.Provider value={{ value, onChange }}>
      <View style={style}>{children}</View>
    </TabsContext.Provider>
  );
}

export interface TabListProps {
  children: ReactNode;
  style?: ViewStyle;
}

export function TabList({ children, style }: TabListProps) {
  const { component } = useTheme();
  const tokens = component.tabs;

  return (
    <View
      accessibilityRole="tablist"
      style={[
        {
          flexDirection: 'row',
          gap: tokens.list.gap,
          borderBottomWidth: 1,
          borderBottomColor: tokens.list.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export interface TabProps {
  value: string;
  children: ReactNode;
  disabled?: boolean;
  style?: ViewStyle;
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
    <Pressable
      accessibilityRole="tab"
      accessibilityState={{ selected: isActive, disabled: !!disabled }}
      disabled={disabled}
      onPress={() => context.onChange(value)}
      style={[
        {
          position: 'relative',
          paddingVertical: tokens.paddingY,
          paddingHorizontal: tokens.paddingX,
          backgroundColor,
          opacity: disabled ? 0.6 : 1,
        },
        style,
      ]}
    >
      <Text
        style={{
          fontFamily: semantic.typography.body.sm.fontFamily,
          fontSize: tokens.fontSize,
          fontWeight: tokens.fontWeight as '500',
          color: textColor,
        }}
      >
        {children}
      </Text>
      {isActive && (
        <View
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
    </Pressable>
  );
}

export interface TabPanelProps {
  value: string;
  children: ReactNode;
  style?: ViewStyle;
}

export function TabPanel({ value, children, style }: TabPanelProps) {
  const { component } = useTheme();
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabPanel must be used within Tabs');

  if (context.value !== value) return null;

  return (
    <View style={{ paddingTop: component.tabs.panel.paddingTop, ...style }}>
      {children}
    </View>
  );
}
