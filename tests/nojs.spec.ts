import { expect, test } from '@playwright/test';
import { PAGES } from './site';

// Search engines and visitors without JavaScript get complete pages.
test.use({ javaScriptEnabled: false });

test.describe('without JavaScript', () => {
  for (const path of PAGES) {
    test(`${path} is readable and linked`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).not.toBeEmpty();
      await expect(page.locator('header nav').first().getByRole('link', { name: 'Services' })).toHaveCount(1);
      await expect(page.locator('footer')).toContainText('Privacy and your request');
      // Text, not an empty shell waiting for a script.
      expect((await page.locator('main').innerText()).length).toBeGreaterThan(200);
    });
  }

  test('the request page offers the phone and email instead of a form that cannot work', async ({ page }) => {
    await page.goto('/quote/');
    await expect(page.getByText('The request form needs JavaScript')).toBeVisible();
    await expect(page.getByRole('link', { name: /phone \(0121 496 0583\)/ })).toBeVisible();
    await expect(page.getByText('Loading the form…')).toBeHidden();
  });

  test('a service page carries its description, its pricing note and what is included', async ({ page }) => {
    await page.goto('/services/wasp-nests/');
    await expect(page.getByRole('heading', { level: 1, name: 'Wasp and hornet nests' })).toBeVisible();
    await expect(page.getByText('Usually one visit').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Included' })).toBeVisible();
    await expect(page.getByText('Advice when they turn out to be bees')).toBeVisible();
  });

  test('the Field Key is printed whole: every couplet, every plate, linked by "go to"', async ({ page }) => {
    await page.goto('/');
    const printed = page.locator('.key-printed');
    await expect(printed).toBeVisible();
    await expect(page.locator('.key-live')).toBeHidden();
    await expect(printed.locator('.printed-couplets > li')).toHaveCount(5);
    await expect(printed.locator('.plate')).toHaveCount(14);
    await printed.getByRole('link', { name: 'go to 3' }).click();
    await expect(page).toHaveURL(/#couplet-3$/);
    await expect(printed.locator('#plate-bats')).toContainText('We do not remove or exclude bats.');
  });

  test('a project page shows every photograph of the project, described', async ({ page }) => {
    await page.goto('/projects/pigeons-on-a-tiled-roof/');
    // The project's own photograph (other projects' tiles below are links whose title is the text, so
    // their cover images are decorative by design).
    const photos = page.locator('img.project-cover, .project-cover img, .gallery img');
    await expect(photos.first()).toBeVisible();
    expect(await photos.count()).toBeGreaterThanOrEqual(1);
    for (const alt of await photos.evaluateAll((els) => els.map((e) => e.getAttribute('alt')))) expect(alt, 'every photograph is described').toBeTruthy();
  });

  test('the menu opens without JavaScript on a phone', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto('/');
    await page.locator('.nav-narrow summary').click();
    await expect(page.locator('.nav-narrow').getByRole('link', { name: 'Contact' })).toBeVisible();
  });
});
