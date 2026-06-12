import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { useState } from 'react';
import {
  FlatList,
  Modal,
  Pressable,
  Text,
  View,
  type ViewStyle,
} from 'react-native';

export type SelectSize = 'sm' | 'md' | 'lg';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps {
  size?: SelectSize;
  error?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  options: SelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  style?: ViewStyle;
}

export function Select({
  size = 'md',
  error = false,
  fullWidth = false,
  disabled = false,
  options,
  value,
  onValueChange,
  placeholder,
  style,
}: SelectProps) {
  const { component, semantic } = useTheme();
  const tokens = component.select;
  const sizeTokens = tokens.size[size];
  const [open, setOpen] = useState(false);

  const borderColor = error
    ? tokens.border.error
    : disabled
      ? tokens.border.disabled
      : tokens.border.default;

  const selected = options.find((o) => o.value === value);

  return (
    <>
      <Pressable
        disabled={disabled}
        onPress={() => setOpen(true)}
        style={[
          {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: sizeTokens.height,
            paddingHorizontal: sizeTokens.paddingX,
            backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
            borderWidth: 1,
            borderColor,
            borderRadius: tokens.radius,
            width: fullWidth ? '100%' : undefined,
            opacity: disabled ? 0.6 : 1,
          },
          style,
        ]}
      >
        <Text
          style={{
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: sizeTokens.fontSize,
            color: selected
              ? disabled
                ? tokens.text.disabled
                : tokens.text.default
              : semantic.color.text.tertiary,
          }}
        >
          {selected?.label ?? placeholder ?? 'Select…'}
        </Text>
        <Icon
          name="ChevronDown"
          size="sm"
          colorValue={disabled ? tokens.icon.disabled : tokens.icon.default}
        />
      </Pressable>

      <Modal visible={open} transparent animationType="fade" onRequestClose={() => setOpen(false)}>
        <Pressable
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.4)', justifyContent: 'flex-end' }}
          onPress={() => setOpen(false)}
        >
          <View
            style={{
              backgroundColor: tokens.background.default,
              borderTopLeftRadius: tokens.radius,
              borderTopRightRadius: tokens.radius,
              maxHeight: '50%',
              paddingBottom: semantic.spacing.component.lg,
            }}
          >
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <Pressable
                  disabled={item.disabled}
                  onPress={() => {
                    onValueChange?.(item.value);
                    setOpen(false);
                  }}
                  style={{
                    paddingHorizontal: sizeTokens.paddingX,
                    paddingVertical: semantic.spacing.component.md,
                    opacity: item.disabled ? 0.5 : 1,
                    backgroundColor:
                      item.value === value ? semantic.color.background.secondary : 'transparent',
                  }}
                >
                  <Text
                    style={{
                      fontFamily: semantic.typography.body.md.fontFamily,
                      fontSize: sizeTokens.fontSize,
                      color: tokens.text.default,
                    }}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              )}
            />
          </View>
        </Pressable>
      </Modal>
    </>
  );
}
