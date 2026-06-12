import type { Preview } from '@storybook/react';
import { ThemeProvider } from '@clevrook/theme';
import { minvoyagePrimitives } from '@clevrook/tokens';
import { View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const nativePrimitives = {
  ...minvoyagePrimitives,
  typography: {
    ...minvoyagePrimitives.typography,
    fontFamily: {
      ...minvoyagePrimitives.typography.fontFamily,
      sans: 'PlusJakartaSans_400Regular',
    },
  },
};

const preview: Preview = {
  decorators: [
    (Story) => (
      <GestureHandlerRootView style={{ flex: 1 }}>
        <SafeAreaProvider>
          <ThemeProvider mode="light" primitives={nativePrimitives}>
            <SafeAreaView style={{ flex: 1 }}>
              <View style={{ flex: 1, padding: 16 }}>
                <Story />
              </View>
            </SafeAreaView>
          </ThemeProvider>
        </SafeAreaProvider>
      </GestureHandlerRootView>
    ),
  ],
};

export default preview;
