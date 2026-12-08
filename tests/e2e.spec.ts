import { test, expect } from '@playwright/test';

// End-to-end tests for the Pan de Luna site.
// The site is served under the Vite base path /mocca-test-4/ (vite.config.ts), so every visit goes there,
// not to '/'. Pages are hash routes: #breads and #contact.
const HOME = '/mocca-test-4/';
const BREADS = '/mocca-test-4/#breads';
const CONTACT = '/mocca-test-4/#contact';

test.beforeEach(async ({ page }) => {
  await page.goto(HOME);
});

test.describe('All pages', () => {
  test('Home page – key text visible', async ({ page }) => {
    const body = page.locator('body');
    // The Home page shows the bakery name and tagline; the address is in the shared footer.
    // Phone and opening hours are shown on the Contact page only (tested there).
    await expect(body).toContainText('Pan de Luna');
    await expect(body).toContainText('Handmade bread, baked fresh every morning in the heart of Madrid');
    await expect(body).toContainText('Calle Mayor 10, Madrid');
  });

  test('Navigation: Home → Our Breads → Contact', async ({ page }) => {
    const nav = page.getByRole('navigation', { name: 'Main' });

    await nav.getByRole('link', { name: 'Our Breads' }).click();
    await expect(
      page.getByRole('heading', { level: 1, name: 'Handmade bread, baked fresh every morning in the heart of Madrid' }),
    ).toBeVisible();

    await nav.getByRole('link', { name: 'Contact' }).click();
    await expect(page.getByRole('heading', { level: 1, name: 'Come find us in the heart of Madrid.' })).toBeVisible();

    await nav.getByRole('link', { name: 'Home' }).click();
    await expect(page.getByRole('heading', { name: 'Pan de Luna' })).toBeVisible();
  });

  test('Our Breads page – key text visible', async ({ page }) => {
    await page.goto(BREADS);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Handmade bread, baked fresh every morning in the heart of Madrid' }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pan de Masa Madre' })).toBeVisible();
  });

  test('Contact page – key text visible', async ({ page }) => {
    await page.goto(CONTACT);
    await expect(page.getByRole('heading', { level: 1, name: 'Come find us in the heart of Madrid.' })).toBeVisible();
    await expect(page.locator('address')).toContainText('Calle Mayor 10, Madrid');
    await expect(page.getByRole('link', { name: '600 123 456' })).toBeVisible();
    await expect(page.locator('address')).toContainText('Mon–Sat 08:00–20:00');
  });

  test('Mobile viewport (375 px) – no layout overflow', async ({ page }) => {
    const original = page.viewportSize();
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(HOME);
    await expect(page.getByRole('heading', { name: 'Pan de Luna' })).toBeVisible();
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(375);
    if (original) await page.setViewportSize(original);
  });

  test('Desktop viewport (1280 px) – no layout overflow', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(HOME);
    await expect(page.getByRole('heading', { name: 'Pan de Luna' })).toBeVisible();
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(1280);
  });
});
