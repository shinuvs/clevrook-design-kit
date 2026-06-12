import { useTheme } from '@clevrook/theme';
import { createContext, useContext } from 'react';
import {
  Pressable,
  Text,
  View,
  type PressableProps,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import type { ReactNode } from 'react';

interface RadioGroupContextValue {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | null>(null);

export interface RadioGroupProps {
  value?: string;
  onChange?: (value: string) => void;
  disabled?: boolean;
  children: ReactNode;
  orientation?: 'horizontal' | 'vertical';
  style?: StyleProp<ViewStyle>;
}

export function RadioGroup({
  value,
  onChange,
  disabled,
  children,
  orientation = 'vertical',
  style,
}: RadioGroupProps) {
  const { semantic } = useTheme();

  return (
    <RadioGroupContext.Provider value={{ value, onChange, disabled }}>
      <View
        accessibilityRole="radiogroup"
        style={[
          {
            flexDirection: orientation === 'horizontal' ? 'row' : 'column',
            gap: semantic.spacing.component.md,
            flexWrap: orientation === 'horizontal' ? 'wrap' : undefined,
          },
          style,
        ]}
      >
        {children}
      </View>
    </RadioGroupContext.Provider>
  );
}

export interface RadioProps extends Omit<PressableProps, 'children'> {
  label?: string;
  value: string;
}

export function Radio({ label, value, disabled: disabledProp, style, ...props }: RadioProps) {
  const { component, semantic } = useTheme();
  const tokens = component.radio;
  const group = useContext(RadioGroupContext);
  const disabled = disabledProp ?? group?.disabled;
  const checked = group?.value === value;

  return (
    <Pressable
      disabled={disabled}
      accessibilityRole="radio"
      accessibilityState={{ checked, disabled: !!disabled }}
      onPress={() => group?.onChange?.(value)}
      style={(state) => {
        const baseStyle: ViewStyle = {
          flexDirection: 'row',
          alignItems: 'center',
          gap: semantic.spacing.component.sm,
          opacity: disabled ? 0.6 : 1,
        };
        const customStyle = typeof style === 'function' ? style(state) : style;
        return [baseStyle, customStyle];
      }}
      {...props}
    >
      <View
        style={{
          width: tokens.size,
          height: tokens.size,
          borderRadius: tokens.size / 2,
          borderWidth: 2,
          borderColor: disabled
            ? tokens.border.disabled
            : checked
              ? tokens.border.checked
              : tokens.border.default,
          backgroundColor: disabled ? tokens.background.disabled : tokens.background.default,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {checked && (
          <View
            style={{
              width: tokens.dotSize,
              height: tokens.dotSize,
              borderRadius: tokens.dotSize / 2,
              backgroundColor: disabled ? tokens.dot.disabled : tokens.dot.checked,
            }}
          />
        )}
      </View>
      {label && (
        <Text
          style={{
            fontFamily: semantic.typography.body.md.fontFamily,
            fontSize: semantic.typography.body.md.fontSize,
            color: disabled ? tokens.label.disabled : tokens.label.default,
          }}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}
