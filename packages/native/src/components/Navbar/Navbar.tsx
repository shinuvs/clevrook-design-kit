import { useTheme } from '@clevrook/theme';
import { Linking, Pressable, Text, View, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

export interface NavbarLink {
  label: string;
  href?: string;
  active?: boolean;
  onPress?: () => void;
}

export interface NavbarProps {
  brand?: string;
  links?: NavbarLink[];
  actions?: ReactNode;
  style?: ViewStyle;
}

export function Navbar({ brand, links = [], actions, style }: NavbarProps) {
  const { component, semantic } = useTheme();
  const tokens = component.navbar;

  return (
    <View
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: tokens.height,
          paddingHorizontal: tokens.paddingX,
          backgroundColor: tokens.background,
          borderBottomWidth: 1,
          borderBottomColor: tokens.border,
        },
        style,
      ]}
    >
      {brand && (
        <Text
          style={{
            fontFamily: semantic.typography.heading.sm.fontFamily,
            fontSize: tokens.brand.fontSize,
            fontWeight: tokens.brand.fontWeight as '700',
            color: tokens.brand.color,
          }}
        >
          {brand}
        </Text>
      )}
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: tokens.gap, flex: 1, marginLeft: tokens.gap }}>
        {links.map((link) => (
          <Pressable
            key={link.label}
            onPress={() => {
              if (link.href) Linking.openURL(link.href);
              link.onPress?.();
            }}
            style={{
              paddingHorizontal: tokens.link.paddingX,
              paddingVertical: tokens.link.paddingY,
            }}
          >
            <Text
              style={{
                fontFamily: semantic.typography.body.sm.fontFamily,
                fontSize: tokens.link.fontSize,
                fontWeight: tokens.link.fontWeight as '500',
                color: link.active ? tokens.link.active : tokens.link.default,
              }}
            >
              {link.label}
            </Text>
          </Pressable>
        ))}
      </View>
      {actions && (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: semantic.spacing.component.sm }}>
          {actions}
        </View>
      )}
    </View>
  );
}
