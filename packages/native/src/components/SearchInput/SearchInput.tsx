import { useTheme } from '@clevrook/theme';
import { Icon } from '@clevrook/icons/native';
import { Pressable, TextInput, View, type TextInputProps, type ViewStyle } from 'react-native';

export type SearchInputSize = 'sm' | 'md' | 'lg';

export interface SearchInputProps extends Omit<TextInputProps, 'style'> {
  size?: SearchInputSize;
  onClear?: () => void;
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function SearchInput({
  size = 'md',
  value,
  onChangeText,
  onClear,
  fullWidth = false,
  editable = true,
  placeholder = 'Search destinations…',
  style,
  ...props
}: SearchInputProps) {
  const { component, semantic } = useTheme();
  const tokens = component.searchInput;
  const sizeTokens = tokens.size[size];
  const disabled = editable === false;
  const hasValue = value !== undefined && value !== '';

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          width: fullWidth ? '100%' : undefined,
        },
        style,
      ]}
    >
      <Icon
        name="Search"
        size={tokens.icon.size}
        colorValue={tokens.icon.color}
        style={{ position: 'absolute', left: sizeTokens.paddingX, zIndex: 1 }}
      />
      <TextInput
        editable={editable}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={tokens.placeholder}
        {...props}
        style={{
          flex: 1,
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
          borderWidth: 1,
          borderColor: tokens.border.default,
          borderRadius: tokens.radius,
        }}
      />
      {hasValue && !disabled && (
        <Pressable
          onPress={() => {
            onClear?.();
            onChangeText?.('');
          }}
          accessibilityLabel="Clear search"
          style={{ position: 'absolute', right: sizeTokens.paddingX }}
        >
          <Icon name="X" size={tokens.clear.size} colorValue={tokens.clear.color} />
        </Pressable>
      )}
    </View>
  );
}
