import type { Preview } from '@storybook/react';
import { WebThemeProvider } from '@clevrook/theme/web';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import { transformSource } from './sourceTransform';

const preview: Preview = {
  parameters: {
    controls: { matchers: { color: /(background|color)$/i, date: /Date$/i } },
    backgrounds: { disable: true },
    docs: {
      codePanel: true,
      source: {
        type: 'auto',
        language: 'tsx',
        excludeDecorators: true,
        transform: transformSource,
      },
      canvas: {
        sourceState: 'shown',
      },
    },
  },
  globalTypes: {
    theme: {
      description: 'Color mode',
      defaultValue: 'light',
      toolbar: {
        title: 'Theme',
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light' },
          { value: 'dark', title: 'Dark' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => (
      <WebThemeProvider mode={context.globals.theme as 'light' | 'dark'}>
        <div style={{ padding: 24, fontFamily: '"Plus Jakarta Sans", sans-serif' }}>
          <Story />
        </div>
      </WebThemeProvider>
    ),
  ],
};

export default preview;
