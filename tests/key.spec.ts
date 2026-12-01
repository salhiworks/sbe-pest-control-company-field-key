import { expect, test } from '@playwright/test';
import { collectErrors } from './site';

// The Field Key: numbered couplets narrow fourteen plates down to one, and
// each plate either opens the request with the visitor's answers already
// chosen or says who to contact instead.
test('answering the couplets narrows the index of plates, then shows one plate', async ({ page }) => {
  const errors = collectErrors(page);
  await page.goto('/', { waitUntil: 'networkidle' });
  const key = page.locator('#field-key');
  await expect(key.locator('.plate-index-count')).toHaveText('14 plates in this key');
  await key.getByRole('button', { name: /Sounds in the loft or walls/ }).click();
  await expect(key.getByRole('heading', { level: 3, name: /When, and where\?/ })).toBeFocused();
  await expect(key.locator('.plate-index-count')).toHaveText('3 of 14 plates still possible');
  await expect(key.locator('.plate-index-list li.is-in')).toHaveCount(3);
  await key.getByRole('button', { name: /At night, in the loft/ }).click();
  const plate = key.locator('.key-live .plate');
  await expect(plate.getByRole('heading', { level: 3, name: 'House mice' })).toBeFocused();
  await expect(plate).toContainText('Mus musculus');
  await expect(plate).toContainText('A guide, not a diagnosis');
  await expect(key.locator('.key-trail li')).toHaveCount(2);
  expect(errors).toEqual([]);
});

test('“Ask about house mice” opens the request with the service and those signs chosen', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Sounds in the loft or walls/ }).click();
  await page.getByRole('button', { name: /At night, in the loft/ }).click();
  await page.getByRole('link', { name: 'Ask about house mice' }).click();
  await expect(page).toHaveURL(/\/quote\/\?service=rodents&rodent_signs=sounds%2Cdroppings$/);
  await expect(page.getByRole('radio', { name: /Mice, rats and squirrels/ })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Scratching or scurrying, usually at night' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'Droppings' })).toBeChecked();
  await expect(page.getByRole('checkbox', { name: 'I have seen one' })).not.toBeChecked();
});

test('honeybees and bats get no booking button — only who to contact instead', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  const live = page.locator('.key-live');
  await live.getByRole('button', { name: /Wasps or bees/ }).click();
  await live.getByRole('button', { name: /Brown and slightly fuzzy/ }).click();
  await expect(live.locator('.verdict')).toHaveText('Not one for us');
  await expect(live.getByRole('link', { name: /Ask about/ })).toHaveCount(0);
  await expect(live.getByRole('link', { name: /swarm collector/ })).toHaveAttribute('href', 'https://www.bbka.org.uk/find-a-local-swarm-collector');
  await live.getByRole('button', { name: 'Start again' }).click();
  await live.getByRole('button', { name: /crumble to dust/ }).click();
  await expect(live.locator('.plate')).toContainText('We do not remove or exclude bats.');
  await expect(live.getByRole('link', { name: /Ask about/ })).toHaveCount(0);
});

test('“Change” goes back to that couplet, and the keyboard alone reaches every lead', async ({ page, browserName }) => {
  // Safari moves focus to buttons only with Option+Tab (its default setting).
  const tab = browserName === 'webkit' ? 'Alt+Tab' : 'Tab';
  await page.goto('/', { waitUntil: 'networkidle' });
  const live = page.locator('.key-live');
  const first = live.getByRole('button', { name: /Birds settling/ });
  await first.focus();
  await page.keyboard.press('Enter');
  await expect(live.getByRole('heading', { level: 3, name: /eggs or chicks/ })).toBeFocused();
  await page.keyboard.press(tab);
  await page.keyboard.press(tab);
  await expect(live.getByRole('button', { name: /Yes, or I am not sure/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(live.locator('.plate h3')).toHaveText('Nesting birds');
  await live.getByRole('button', { name: /Change answer 1c/ }).click();
  await expect(live.getByRole('heading', { level: 3, name: /What have you noticed\?/ })).toBeFocused();
  await expect(live.locator('.key-trail')).toHaveCount(0);
});

test('an unknown answer in the address chooses nothing', async ({ page }) => {
  await page.goto('/quote/?service=rodents&rodent_signs=elephants', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /Mice, rats and squirrels/ })).toBeChecked();
  await expect(page.getByRole('checkbox', { checked: true })).toHaveCount(0);
});

test('with reduced motion the plate appears at once (no animation)', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.getByRole('button', { name: /Holes in clothes/ }).click();
  const animation = await page.locator('.key-live .plate').evaluate((el) => getComputedStyle(el).animationName);
  expect(animation).toBe('none');
  await context.close();
});
