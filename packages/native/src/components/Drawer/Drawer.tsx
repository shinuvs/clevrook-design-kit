import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { Modal, Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export type DrawerPosition = 'right' | 'bottom';
export type DrawerSize = 'sm' | 'md' | 'lg';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  position?: DrawerPosition;
  size?: DrawerSize;
  style?: ViewStyle;
}

export function Drawer({
  open,
  onClose,
  title,
  children,
  position = 'right',
  size = 'md',
  style,
}: DrawerProps) {
  const { component, semantic } = useTheme();
  const tokens = component.drawer;
  const isBottom = position === 'bottom';
  const drawerSize = isBottom && size === 'lg' ? 'md' : size;

  const panelStyle: ViewStyle = isBottom
    ? {
        width: '100%',
        height: tokens.height[drawerSize as 'sm' | 'md'],
        borderTopLeftRadius: semantic.radius.lg,
        borderTopRightRadius: semantic.radius.lg,
        alignSelf: 'flex-end',
      }
    : {
        width: tokens.width[drawerSize as 'sm' | 'md' | 'lg'],
        height: '100%',
        alignSelf: 'flex-end',
      };

  return (
    <Modal visible={open} transparent animationType="slide" onRequestClose={onClose}>
      <Pressable
        style={{ flex: 1, backgroundColor: tokens.overlay, justifyContent: 'flex-end' }}
        onPress={onClose}
      >
        <Pressable
          onPress={(e) => e.stopPropagation()}
          style={[
            {
              backgroundColor: tokens.background,
              borderWidth: 1,
              borderColor: tokens.border,
              overflow: 'hidden',
            },
            panelStyle,
            style,
          ]}
        >
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: tokens.padding,
              paddingBottom: tokens.header.paddingBottom,
              borderBottomWidth: 1,
              borderBottomColor: tokens.header.border,
            }}
          >
            {title && (
              <Text
                style={{
                  flex: 1,
                  fontFamily: semantic.typography.heading.sm.fontFamily,
                  fontSize: tokens.header.fontSize,
                  fontWeight: tokens.header.fontWeight as '600',
                  color: semantic.color.text.primary,
                }}
              >
                {title}
              </Text>
            )}
            <Pressable onPress={onClose} accessibilityLabel="Close" hitSlop={8}>
              <Icon name="X" size="sm" color="secondary" />
            </Pressable>
          </View>
          <View style={{ flex: 1, padding: tokens.padding }}>{children}</View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
