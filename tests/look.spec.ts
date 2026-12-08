import { test } from '@playwright/test';

const routes = [{ path: '/mocca-test-4/', name: 'home' }];

for (const route of routes) {
  test(`screenshot ${route.name}`, async ({ page }) => {
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      await page.goto(route.path);
      await page.screenshot({ path: `look/${route.name}-${width}.png`, fullPage: true });
    }
  });
}
