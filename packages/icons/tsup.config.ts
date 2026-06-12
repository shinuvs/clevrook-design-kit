import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    web: 'src/web/index.ts',
    native: 'src/native/index.ts',
  },
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  splitting: false,
  sourcemap: true,
  external: ['react', 'lucide-react', 'lucide-react-native', 'react-native', 'react-native-svg', '@clevrook/theme'],
});
