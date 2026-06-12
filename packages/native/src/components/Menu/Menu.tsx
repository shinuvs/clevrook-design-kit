import { useTheme } from '@clevrook/theme';
import { useState } from 'react';
import { Modal, Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export interface MenuProps {
  trigger: ReactNode;
  children: ReactNode;
  align?: 'left' | 'right';
  style?: ViewStyle;
}

export interface MenuItemProps {
  children: ReactNode;
  onPress?: () => void;
  disabled?: boolean;
  danger?: boolean;
}

export function MenuItem({ children, onPress, disabled, danger }: MenuItemProps) {
  const { component, semantic } = useTheme();
  const tokens = component.menu.item;

  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        paddingHorizontal: tokens.paddingX,
        paddingVertical: tokens.paddingY,
        opacity: disabled ? 0.5 : 1,
        backgroundColor: pressed ? tokens.hoverBackground : 'transparent',
      })}
    >
      <Text
        style={{
          fontFamily: semantic.typography.body.sm.fontFamily,
          fontSize: tokens.fontSize,
          color: danger ? tokens.dangerText : disabled ? tokens.disabledText : tokens.text,
        }}
      >
        {children}
      </Text>
    </Pressable>
  );
}

export function Menu({ trigger, children, style }: MenuProps) {
  const { component } = useTheme();
  const tokens = component.menu;
  const [open, setOpen] = useState(false);

  return (
    <>
      <Pressable onPress={() => setOpen(true)}>{trigger}</Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable style={{ flex: 1 }} onPress={() => setOpen(false)}>
          <View
            style={[
              {
                position: 'absolute',
                top: 120,
                right: 24,
                backgroundColor: tokens.background,
                borderWidth: 1,
                borderColor: tokens.border,
                borderRadius: tokens.radius,
                minWidth: tokens.minWidth,
                paddingVertical: tokens.padding,
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.12,
                shadowRadius: 12,
                elevation: 6,
              },
              style,
            ]}
          >
            {children}
          </View>
        </Pressable>
      </Modal>
    </>
  );
}
