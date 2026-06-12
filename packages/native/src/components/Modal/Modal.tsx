import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { Modal as RNModal, Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  style?: ViewStyle;
}

export function Modal({ open, onClose, title, children, footer, style }: ModalProps) {
  const { component, semantic } = useTheme();
  const tokens = component.modal;

  return (
    <RNModal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        style={{
          flex: 1,
          backgroundColor: tokens.overlay,
          justifyContent: 'center',
          alignItems: 'center',
          padding: semantic.spacing.component.lg,
        }}
        onPress={onClose}
      >
        <Pressable
          accessibilityRole="none"
          onPress={(e) => e.stopPropagation()}
          style={[
            {
              width: '100%',
              maxWidth: tokens.maxWidth,
              backgroundColor: tokens.background,
              borderWidth: 1,
              borderColor: tokens.border,
              borderRadius: tokens.radius,
              overflow: 'hidden',
            },
            style,
          ]}
        >
          <View style={{ padding: tokens.padding }}>
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: semantic.spacing.component.md,
                marginBottom: title ? tokens.header.paddingBottom : 0,
                paddingBottom: title ? tokens.header.paddingBottom : 0,
                borderBottomWidth: title ? 1 : 0,
                borderBottomColor: tokens.header.border,
              }}
            >
              {title && (
                <Text
                  nativeID="modal-title"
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
                <Icon name="X" size="sm" colorValue={tokens.close.color} />
              </Pressable>
            </View>
            {children}
            {footer && (
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'flex-end',
                  gap: tokens.footer.gap,
                  marginTop: tokens.footer.paddingTop,
                  paddingTop: tokens.footer.paddingTop,
                  borderTopWidth: 1,
                  borderTopColor: tokens.footer.border,
                }}
              >
                {footer}
              </View>
            )}
          </View>
        </Pressable>
      </Pressable>
    </RNModal>
  );
}
