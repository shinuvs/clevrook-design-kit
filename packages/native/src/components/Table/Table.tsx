import { useTheme } from '@clevrook/theme';
import { ScrollView, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export interface TableProps {
  children: ReactNode;
  style?: ViewStyle;
}

export function Table({ children, style }: TableProps) {
  const { component } = useTheme();
  const tokens = component.table;

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      <View
        style={[
          {
            borderWidth: 1,
            borderColor: tokens.border,
            borderRadius: tokens.radius,
            overflow: 'hidden',
          },
          style,
        ]}
      >
        {children}
      </View>
    </ScrollView>
  );
}

export function TableHead({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { component } = useTheme();
  return (
    <View style={[{ backgroundColor: component.table.header.background }, style]}>
      {children}
    </View>
  );
}

export function TableBody({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  return <View style={style}>{children}</View>;
}

export function TableRow({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { component } = useTheme();
  return (
    <View
      style={[
        {
          flexDirection: 'row',
          borderBottomWidth: 1,
          borderBottomColor: component.table.cell.border,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function TableHeaderCell({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { component, semantic } = useTheme();
  const tokens = component.table.header;

  return (
    <View
      style={[
        {
          flex: 1,
          minWidth: 120,
          paddingHorizontal: tokens.paddingX,
          paddingVertical: tokens.paddingY,
        },
        style,
      ]}
    >
      <Text
        style={{
          fontFamily: semantic.typography.label.sm.fontFamily,
          fontSize: tokens.fontSize,
          fontWeight: tokens.fontWeight as '600',
          color: tokens.text,
        }}
      >
        {children}
      </Text>
    </View>
  );
}

export function TableCell({ children, style }: { children: ReactNode; style?: ViewStyle }) {
  const { component, semantic } = useTheme();
  const tokens = component.table.cell;

  return (
    <View
      style={[
        {
          flex: 1,
          minWidth: 120,
          paddingHorizontal: tokens.paddingX,
          paddingVertical: tokens.paddingY,
          justifyContent: 'center',
        },
        style,
      ]}
    >
      {typeof children === 'string' ? (
        <Text
          style={{
            fontFamily: semantic.typography.body.sm.fontFamily,
            fontSize: tokens.fontSize,
            color: tokens.text,
          }}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}
