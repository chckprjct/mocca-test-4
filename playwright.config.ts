import { defineConfig } from '@playwright/test';

export default defineConfig({
  testMatch: ['look.spec.ts', 'e2e.spec.ts'],
  use: { baseURL: 'http://localhost:3000' },
  webServer: {
    command: 'npm run build && npx --no-install vite preview --port 3000 --strictPort',
    port: 3000,
    timeout: 120000,
    reuseExistingServer: false,
  },
});
