# Clevrook Design Kit

A cross-platform design system for **React Web** and **React Native**, built with TypeScript and a three-tier token architecture for consistent, white-labelable UI.

The default brand is aligned with the **[Minvoyage](https://stitch.withgoogle.com/projects/5288618849337756083)** Stitch project — forest green accent, warm neutrals, pill-shaped controls, and Plus Jakarta Sans typography.

## Packages

| Package | Description |
|---------|-------------|
| `@clevrook/tokens` | Design tokens (primitives → semantic → component) |
| `@clevrook/theme` | ThemeProvider, useTheme, light/dark support |
| `@clevrook/icons` | Lucide icon wrappers (web + native) |
| `@clevrook/web` | React DOM components |
| `@clevrook/native` | React Native components |

## Quick Start

### Web

```bash
pnpm add @clevrook/web @clevrook/theme @clevrook/tokens lucide-react
```

```tsx
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import { WebThemeProvider } from '@clevrook/theme/web';
import { Button, Text } from '@clevrook/web';

function App() {
  return (
    <WebThemeProvider mode="light">
      <Text variant="heading-lg">Hello Minvoyage</Text>
      <Button variant="primary">Get Started</Button>
    </WebThemeProvider>
  );
}
```

### React Native (Expo)

```bash
pnpm add @clevrook/native @clevrook/theme @clevrook/tokens lucide-react-native react-native-svg
```

```tsx
import { ThemeProvider } from '@clevrook/theme';
import { Button, Text } from '@clevrook/native';
import { useFonts } from 'expo-font';

function App() {
  const [loaded] = useFonts({
    Inter: require('@expo-google-fonts/inter/Inter_400Regular.ttf'),
  });
  if (!loaded) return null;

  return (
    <ThemeProvider mode="light">
      <Text variant="heading-lg">Hello Clevrook</Text>
      <Button variant="primary">Get Started</Button>
    </ThemeProvider>
  );
}
```

## Token Architecture

```
Primitives  →  Semantic  →  Component  →  UI Components
(raw values)   (intent)     (per-component)   (web/native)
```

### Primitives (`packages/tokens/src/primitives/`)

Raw scales: `PrimitiveColors`, typography, spacing, radius, elevation, motion, breakpoints.

**Only the semantic layer may import primitives.**

### Semantic (`packages/tokens/src/semantic/`)

Intent-based tokens with light/dark theme support and interactive states (`default`, `hover`, `pressed`, `disabled`, `focus`).

### Component (`packages/tokens/src/component/`)

Per-component token mappings that reference semantic tokens only. Components consume these via `useTheme().component`.

## White-labeling

To rebrand for a different company, replace primitive values and pass them to `createTheme()`:

```ts
// brands/acme.ts
import { PrimitiveColors, defaultPrimitives } from '@clevrook/tokens/primitives';

export const acmePrimitives = {
  ...defaultPrimitives,
  colors: {
    ...PrimitiveColors,
    brand: {
      50: '#FFF7ED',
      // ... override brand palette
      600: '#EA580C',
    },
  },
};
```

```tsx
import { createTheme } from '@clevrook/tokens';
import { acmePrimitives } from './brands/acme';
import { WebThemeProvider } from '@clevrook/theme/web';

const theme = createTheme(acmePrimitives, 'light');

<WebThemeProvider theme={theme}>
  <App />
</WebThemeProvider>
```

Changing `PrimitiveColors` propagates through semantic and component tokens automatically.

## Theming

```tsx
import { WebThemeProvider } from '@clevrook/theme/web';
import { useColorScheme } from '@clevrook/theme';

function App() {
  const systemScheme = useColorScheme();
  return (
    <WebThemeProvider mode={systemScheme}>
      <YourApp />
    </WebThemeProvider>
  );
}
```

Toggle between `light` and `dark` modes. Semantic colors are rebuilt from the same primitives for each mode.

## Icons

Icons use [Lucide](https://lucide.dev/). Colors resolve from semantic icon tokens — never pass raw hex values.

```tsx
import { Icon } from '@clevrook/web'; // or @clevrook/icons/web

<Icon name="Search" size="md" color="primary" />
```

Available icon names: `Check`, `X`, `Search`, `Plus`, `Settings`, `User`, and more (see `@clevrook/icons`).

## Typography

Typography uses **Plus Jakarta Sans** (Google Fonts) by default, matching the Minvoyage Stitch design.

- **Web:** Install `@fontsource/plus-jakarta-sans` and import weights in your app entry.
- **React Native:** Load Plus Jakarta Sans via `expo-font` / `useFonts` (see Quick Start).

Use typography roles in components — never hardcode font sizes:

```tsx
<Text variant="heading-lg">Title</Text>
<Text variant="body-md" color="secondary">Description</Text>
```

## Development

```bash
# Install dependencies
pnpm install

# Build all packages
pnpm build

# Run web Storybook (builds dependencies automatically via prestorybook)
pnpm storybook

# Run native Storybook (Expo — iOS Simulator, Android emulator, or Expo Go)
pnpm storybook:native

# Typecheck
pnpm typecheck

# Lint
pnpm lint
```

Web Storybook runs at `http://localhost:6006` with token documentation, component stories, light/dark theme toggle, accessibility checks, and a **Code** panel on the Canvas tab (next to Controls) with copy-to-clipboard support.

### Native Storybook (React Native)

`apps/storybook-native` is an Expo app with on-device Storybook for all `@clevrook/native` components.

```bash
# From repo root (builds native packages first)
pnpm storybook:native

or 

cd apps/storybook-native
pnpm exec expo start --ios --clear

# Or from apps/storybook-native
pnpm storybook:ios      # iOS Simulator
pnpm storybook:android  # Android emulator
```

Requires Xcode (iOS) or Android Studio (Android). Stories render in the simulator with on-device controls — not in the browser.

## Adding a New Component

1. Add component tokens in `packages/tokens/src/component/` (reference semantic tokens only)
2. Implement web component in `packages/web/src/components/`
3. Implement native component in `packages/native/src/components/`
4. Add web stories in `apps/storybook/stories/` and native stories in `apps/storybook-native/stories/`
5. Export from package index files

## Project Structure

```
clevrook-design-kit/
├── packages/
│   ├── tokens/       # Token system
│   ├── theme/        # ThemeProvider & hooks
│   ├── icons/        # Lucide wrappers
│   ├── web/          # React web components
│   └── native/       # React Native components
├── apps/
│   ├── storybook/         # Web documentation (browser)
│   └── storybook-native/  # Native documentation (Expo / on-device)
└── README.md
```

## License

MIT
