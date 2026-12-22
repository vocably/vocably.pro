// babel-preset-expo includes the React Native preset and registers the
// react-native-worklets plugin (needed by Reanimated 4) automatically.
module.exports = {
  presets: ['babel-preset-expo'],
  overrides: [
    {
      // react-native-dotenv serves the app's `@env` imports. Besides those, it
      // replaces every `process.env.X` with the value from the bundler's own
      // environment, so it must not touch libraries: Metro's workers run with
      // JEST_WORKER_ID set, which would make Reanimated think it runs in Jest.
      // A function, not a RegExp: Expo loads this config without a filename to
      // compute its cache key, and Babel rejects RegExp patterns then.
      exclude: (filename) =>
        typeof filename === 'string' && /[\\/]node_modules[\\/]/.test(filename),
      plugins: [['module:react-native-dotenv']],
    },
  ],
};
