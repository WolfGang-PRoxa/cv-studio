import { defineConfig } from 'vitest/config';

import { scriptPlugin } from './scripts/cv-runtime-plugin.ts';

// Tests sans interface (npm test). Les tests de mise en page, dans la vraie fenêtre, sont à part
// (test-ui/, npm run test:layout).
export default defineConfig({
  // Script des CV exportés, compilé comme à la construction (import `?script`).
  plugins: [scriptPlugin()],
  test: {
    include: ['test/**/*.test.ts'],
    environment: 'node',
  },
});
