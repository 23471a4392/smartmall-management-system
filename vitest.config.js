/**
 * Vitest / Unit Test Configuration
 */
export default {
  test: {
    globals: true,
    environment: 'jsdom',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      reportsDirectory: './coverage',
      include: ['src/**/*.js', 'src/**/*.jsx'],
      exclude: ['node_modules/', 'tests/', 'dist/']
    }
  }
};
