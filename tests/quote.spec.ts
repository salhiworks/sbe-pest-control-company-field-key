import { expect, test, type Page } from '@playwright/test';
import { waspToCheck, collectErrors } from './site';

async function openForm(page: Page, query = '') {
  await page.goto('/quote/' + query, { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { level: 2, name: /The problem/ })).toBeVisible();
}

test('from a service to a receipt: five steps, a review, and a receipt that says it is a demo', async ({ page }) => {
  const errors = collectErrors(page);
  await openForm(page);
  await expect(page.getByRole('listitem').filter({ hasText: 'The problem' }).first()).toHaveAttribute('aria-current', 'step');
  await page.getByRole('radio', { name: /Mice, rats and squirrels/ }).check();
  await page.getByRole('checkbox', { name: 'Scratching or scurrying, usually at night' }).check();
  await page.getByRole('checkbox', { name: 'Droppings' }).check();
  await page.getByRole('radio', { name: 'A few weeks', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /The property/ })).toBeFocused();
  await page.getByRole('radio', { name: 'A home I rent', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Loft or roof space' }).check();
  await page.getByRole('checkbox', { name: 'Kitchen' }).check();
  await page.getByRole('checkbox', { name: 'Young children' }).check();
  await page.getByRole('checkbox', { name: 'Cats or dogs' }).check();
  await page.getByRole('checkbox', { name: 'There is a loft hatch' }).check();
  await page.getByRole('group', { name: /written visit reports/ }).getByRole('radio', { name: 'No', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Where and when/ })).toBeFocused();
  await page.getByRole('radio', { name: 'In the next week or two', exact: true }).check();
  await page.getByLabel('Area or neighbourhood').fill('Kings Heath');
  await page.getByLabel(/Postcode/).fill('B14 7AA');
  await page.getByLabel(/Anything else we should know/).fill('The noise is above the back bedroom, mostly after midnight.');
  await page.getByRole('button', { name: 'Continue' }).click();

  await page.getByLabel('Your name').fill('Rowan Example');
  await page.getByRole('textbox', { name: /^Email/ }).fill('rowan@hawthorn-visitor.example');
  await page.getByRole('radio', { name: 'Email', exact: true }).check();
  await page.getByRole('button', { name: 'Continue' }).click();

  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  const review = page.locator('.review');
  await expect(review).toContainText('Mice, rats and squirrels');
  await expect(review).toContainText('Scratching or scurrying, usually at night, Droppings');
  await expect(review).toContainText('A home I rent');
  await expect(review).toContainText('Young children, Cats or dogs');
  await expect(review).toContainText('Kings Heath, B14 7AA');
  await expect(review).toContainText('In the next week or two');
  await expect(page.getByText('This asks us to get in touch — it is not a booking.')).toBeVisible();
  await expect(page.locator('.quote-terms')).toContainText('This form is not an emergency line.');
  await page.getByRole('button', { name: 'Send request' }).click();

  const receipt = page.locator('.receipt');
  await expect(receipt).toBeFocused();
  await expect(receipt).toContainText('Demo request recorded');
  await expect(receipt).toContainText('Demo request — it was not sent to anyone.');
  await expect(receipt.locator('.receipt-reference')).not.toBeEmpty();
  await expect(receipt).toContainText('Nothing is booked unless you agree to the proposal and its price.');
  await page.getByRole('button', { name: 'Start another request' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The problem/ })).toBeVisible();
  await expect(page.getByRole('checkbox', { name: 'Droppings', checked: true })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('a step cannot be skipped: the problems are listed, linked and the first one focused', async ({ page }) => {
  await openForm(page);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Choose a service.');
  await expect(page.getByRole('radio', { name: /Mice, rats and squirrels/ })).toBeFocused();
  await page.getByRole('radio', { name: /Moths and carpet beetles/ }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('This is required.');
  const group = page.getByRole('group', { name: 'What have you noticed?' });
  await expect(group).toHaveAttribute('aria-describedby', /error/);
});

test('the form asks what a technician needs — and never for codes, when the property is empty, bank or health details', async ({ page }) => {
  await openForm(page, '?service=bed-bugs-and-fleas');
  await page.getByRole('checkbox', { name: 'Itchy bites, often in a line, after sleeping' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('group', { name: 'Who else is there?' })).toBeVisible();
  await expect(page.getByText('Treatments are chosen and placed with children and animals in mind.')).toBeVisible();
  const words = (await page.locator('form').innerText()).toLowerCase();
  for (const never of ['alarm code', 'away on', 'bank account', 'sort code', 'pregnan', 'medical', 'date of birth']) expect(words).not.toContain(never);
});

test('bees and nesting birds: the form says, calmly, who looks after them', async ({ page }) => {
  await openForm(page, '?service=wasp-nests');
  await page.getByRole('radio', { name: 'Fuzzy, or brown and clustered — possibly bees' }).check();
  await expect(page.getByRole('note').filter({ hasText: 'a local beekeeper may collect them' })).toBeVisible();
  await openForm(page, '?service=bird-proofing');
  await page.getByRole('group', { name: /nest with eggs or chicks/ }).getByRole('radio', { name: 'Yes', exact: true }).check();
  await expect(page.getByRole('note').filter({ hasText: 'nothing will disturb this one' })).toBeVisible();
});

test('contact details: an email or a phone is needed, and a chosen reply method needs its detail', async ({ page }) => {
  await openForm(page, '?service=proofing-and-surveys');
  await expect(page.getByRole('radio', { name: /Proofing and property surveys/ })).toBeChecked();
  await page.getByRole('radio', { name: 'A check before, during or between tenancies' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByRole('radio', { name: 'A property I let or manage' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Area or neighbourhood').fill('Selly Oak');
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill('Sam Example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Enter an email address or a phone number.');
  await page.getByRole('radio', { name: 'Phone call', exact: true }).check();
  await page.getByRole('textbox', { name: /^Email/ }).fill('sam@hawthorn-visitor.example');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('alert')).toContainText('Add your phone number, or choose another way to contact you.');
  await page.getByRole('textbox', { name: /^Phone/ }).fill('0121 496 0999');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
  await page.getByRole('button', { name: /Change\s*the problem/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The problem/ })).toBeFocused();
});

test('a wasp nest: the shortest way through, and the done steps can be revisited', async ({ page }) => {
  await waspToCheck(page);
  await page.getByRole('button', { name: /The property.*change/ }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The property/ })).toBeFocused();
  await expect(page.getByRole('radio', { name: 'My own home' })).toBeChecked();
});

test('while the business pauses requests, the form gives way to the phone and email', async ({ page }) => {
  await page.goto('/admin/');
  await page.getByRole('button', { name: /sign in/i }).first().click();
  await page.goto('/admin/#/settings/inquiries');
  const toggle = page.getByRole('switch', { name: 'Take requests online' });
  await expect(toggle).toBeChecked();
  await toggle.click();
  await expect(toggle).not.toBeChecked();
  await page.locator('form').filter({ has: toggle }).getByRole('button', { name: /^Save/ }).click();
  await expect(page.getByRole('status').or(page.getByRole('alert')).filter({ hasText: /saved/i }).first()).toBeVisible();
  await page.goto('/quote/', { waitUntil: 'networkidle' });
  await expect(page.getByRole('heading', { name: 'Online requests are paused' })).toBeVisible();
  await expect(page.locator('html')).toHaveAttribute('data-live-data', 'updated');
  await expect(page.locator('.quote-main').getByRole('link', { name: '0121 496 0583' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Continue' })).toHaveCount(0);
});
