import { defineConfig } from 'vitest/config';

// Tests sans interface (npm test). Les tests de mise en page, dans la vraie fenêtre, sont à part
// (test-ui/, npm run test:layout).
export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    environment: 'node',
  },
});
