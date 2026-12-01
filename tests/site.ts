// Shared by the tests: the website's addresses and small helpers.
import { expect, type Page } from '@playwright/test';

export const PAGES = [
  '/',
  '/services/',
  '/services/rodents/',
  '/services/wasp-nests/',
  '/services/bird-proofing/',
  '/services/crawling-insects/',
  '/services/bed-bugs-and-fleas/',
  '/services/moths-and-carpet-beetles/',
  '/services/proofing-and-surveys/',
  '/projects/',
  '/projects/pigeons-on-a-tiled-roof/',
  '/projects/a-commercial-kitchen/',
  '/projects/a-loft-room/',
  '/projects/a-flat-between-tenancies/',
  '/projects/pigeons-on-a-ledge/',
  '/projects/knitwear-and-wardrobes/',
  '/projects/a-bedroom-inspection/',
  '/about/',
  '/areas/',
  '/contact/',
  '/quote/',
  '/privacy/',
];
export const WIDTHS = [1440, 1280, 768, 390, 320];

/** Errors React or the page reports (a hydration mismatch shows here). */
export function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => {
    if (m.type() === 'error' && !/Failed to load resource: the server responded with a status of 404/.test(m.text())) errors.push(m.text());
  });
  return errors;
}

/** How far the page scrolls sideways (0 = it fits). */
export const sideways = (page: Page) => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);

/**
 * A plain, single-colour PNG — a synthetic test image, never a photograph. The
 * before/after test uploads two of these as an owner would upload a real pair
 * (the bundled demo has no before/after: no genuine matching stock pair exists).
 */
export async function solidPng(width: number, height: number, [r, g, b]: [number, number, number]): Promise<Buffer> {
  const zlib = await import('node:zlib');
  const row = Buffer.alloc(1 + width * 3);
  for (let x = 0; x < width; x++) row.set([r, g, b], 1 + x * 3);
  const raw = Buffer.concat(Array.from({ length: height }, () => row));
  const crcTable = Array.from({ length: 256 }, (_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c >>> 0; });
  const crc = (buf: Buffer) => { let c = 0xffffffff; for (const byte of buf) c = crcTable[(c ^ byte) & 0xff]! ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
  const chunk = (type: string, data: Buffer) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([len, td, c]); };
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(width, 0); ihdr.writeUInt32BE(height, 4); ihdr.set([8, 2, 0, 0, 0], 8);
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

/** The request form for a wasp nest — the shortest way through — filled in up to its last step ("Check and send"). */
export async function waspToCheck(page: Page, { area = 'Moseley', name = 'Rowan Example', email = 'rowan@hawthorn-visitor.example' } = {}) {
  await page.goto('/quote/?service=wasp-nests', { waitUntil: 'networkidle' });
  await expect(page.getByRole('radio', { name: /Wasp and hornet nests/ })).toBeChecked();
  await page.getByRole('radio', { name: 'Sleek, bright yellow and black — wasps' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /The property/ })).toBeVisible();
  await page.getByRole('radio', { name: 'My own home' }).check();
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Where and when/ })).toBeVisible();
  await page.getByLabel('Area or neighbourhood').fill(area);
  await page.getByRole('button', { name: 'Continue' }).click();
  await page.getByLabel('Your name').fill(name);
  await page.getByRole('textbox', { name: /^Email/ }).fill(email);
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('heading', { level: 2, name: /Check and send/ })).toBeVisible();
}
