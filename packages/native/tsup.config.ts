import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  splitting: false,
  sourcemap: true,
  external: [
    'react',
    'react-native',
    'react-native-svg',
    '@clevrook/theme',
    '@clevrook/icons',
    'lucide-react-native',
  ],
});
