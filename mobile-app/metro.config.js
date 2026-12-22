const { getSentryExpoConfig } = require('@sentry/react-native/metro');
const path = require('path');

// The shared monorepo packages the app imports as @vocably/*. They are not
// installed into mobile-app/node_modules: Metro maps each name straight to
// its folder in ../packages and watches only these folders.
const sharedPackages = [
  'api',
  'model',
  'i18n',
  'crud',
  'sulna',
  'srs',
  'model-operations',
  'decks',
];

const buildSharedPackagePath = (package) =>
  path.resolve(__dirname, `../packages/${package}`);

const extraNodeModules = sharedPackages.reduce(
  (result, package) => ({
    ...result,
    [`@vocably/${package}`]: buildSharedPackagePath(package),
  }),
  {}
);

/**
 * Metro configuration
 * https://docs.expo.dev/guides/customizing-metro
 *
 * getSentryExpoConfig wraps expo/metro-config's getDefaultConfig and adds
 * Sentry's serializer on top of Expo's (createSentryMetroSerializer would
 * replace Expo's serializer).
 *
 * @type {import('expo/metro-config').MetroConfig}
 */
const config = getSentryExpoConfig(__dirname);

// Expo detects monorepos on its own and would watch the whole repository and
// resolve from the root node_modules. Assign (not merge) the monorepo settings
// so the app keeps resolving third-party modules only from
// mobile-app/node_modules (one copy of React and React Native) and watches
// only the shared packages it uses.
config.watchFolders = sharedPackages.map(buildSharedPackagePath);
config.resolver.nodeModulesPaths = [path.resolve(__dirname, 'node_modules')];
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  ...extraNodeModules,
};

module.exports = config;
