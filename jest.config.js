module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapper: {
    // Images are served by Vite; tests only need a placeholder URL.
    '\\.svg$': '<rootDir>/src/__mocks__/fileMock.ts',
  },
};
