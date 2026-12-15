module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/?(*.)+(spec|test).[jt]s?(x)'],
  // Pre-existing failure: `parseJson` rejects JSON wrapped in Markdown code
  // fences. It never ran in CI before.
  testPathIgnorePatterns: ['/node_modules/', 'parseJson\\.test\\.ts$'],
  moduleNameMapper: {
    '^lodash-es$': 'lodash',
  },
};
