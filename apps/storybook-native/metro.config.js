const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const withStorybook = require('@storybook/react-native/metro/withStorybook');

const projectRoot = __dirname;
const monorepoRoot = path.resolve(projectRoot, '../..');

// Packages that register native views — must resolve to a single copy in pnpm monorepos.
const DEDUPE_PACKAGES = [
  'react',
  'react-native',
  'react-native-svg',
  'react-native-safe-area-context',
  'react-native-gesture-handler',
  'react-native-reanimated',
  '@react-native-async-storage/async-storage',
  'lucide-react-native',
  'expo-font',
  'expo-modules-core',
];

function resolvePackageDir(name) {
  return path.dirname(
    require.resolve(`${name}/package.json`, { paths: [projectRoot, monorepoRoot] }),
  );
}

const extraNodeModules = {};
for (const name of DEDUPE_PACKAGES) {
  try {
    extraNodeModules[name] = resolvePackageDir(name);
  } catch {
    // optional dependency
  }
}

const reactRoot = extraNodeModules.react;
const reactNativeRoot = extraNodeModules['react-native'];

const forcedModules = {
  react: path.join(reactRoot, 'index.js'),
  'react/jsx-runtime': path.join(reactRoot, 'jsx-runtime.js'),
  'react/jsx-dev-runtime': path.join(reactRoot, 'jsx-dev-runtime.js'),
  'react-native': path.join(reactNativeRoot, 'index.js'),
};

const config = getDefaultConfig(projectRoot);

config.watchFolders = [monorepoRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(monorepoRoot, 'node_modules'),
];
config.resolver.extraNodeModules = extraNodeModules;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (forcedModules[moduleName]) {
    return { type: 'sourceFile', filePath: forcedModules[moduleName] };
  }
  return context.resolveRequest(context, moduleName, platform);
};

module.exports = withStorybook(config, {
  enabled: true,
  configPath: path.resolve(projectRoot, '.rnstorybook'),
});
