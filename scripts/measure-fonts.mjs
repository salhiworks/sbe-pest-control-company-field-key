#!/usr/bin/env node
// Measures the `size-adjust` of each metric-matched fallback face in
// src/styles/index.css: the width of sample text in the web font divided by
// its width in the local fallback at the same size. Run against a served
// build (it loads the site's own fonts):
//
//   npm run build:demo && node scripts/serve.mjs dist --port 4193 &
//   node scripts/measure-fonts.mjs [http://127.0.0.1:4193/]
//
// Needs Playwright's Chromium. Copy the percentages into the @font-face rules.
import { chromium } from '@playwright/test';

const url = process.argv[2] ?? 'http://127.0.0.1:4193/';
const HEADLINES = ['Calm, careful pest control —', 'Not sure what it is? Start here.', 'What we deal with', 'Tell us what you have noticed.', 'Homes, rented homes and businesses'];
const ITALIC = ['starting with what you’ve noticed.', 'Mus musculus', 'Brick, ivy and two chimneys — a demonstration photograph.'];
const TEXT = [
  'Mice in the loft, a wasp nest by the back door, pigeons on the roof. We find out what it is, explain it plainly, and deal with it in a way that suits the people and animals who live or work there.',
  'Request a visit Use the field key Services Projects About Areas Contact',
];
const CASES = [
  { use: 'display (Literata 380)', family: "'Literata Variable'", weight: 380, style: 'normal', fallback: 'Georgia', fallbackWeight: 400, samples: HEADLINES },
  { use: 'display italic (Literata 340 italic)', family: "'Literata Variable'", weight: 340, style: 'italic', fallback: 'Georgia', fallbackWeight: 400, samples: ITALIC },
  { use: 'text (DM Sans 400)', family: "'DM Sans Variable'", weight: 400, style: 'normal', fallback: 'Arial', fallbackWeight: 400, samples: TEXT },
  { use: 'text bold (DM Sans 600)', family: "'DM Sans Variable'", weight: 600, style: 'normal', fallback: 'Arial', fallbackWeight: 700, samples: TEXT },
];

const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const results = await page.evaluate(async (CASES) => {
  const measure = (family, weight, style, text) => {
    const span = document.createElement('span');
    span.textContent = text;
    Object.assign(span.style, { position: 'absolute', whiteSpace: 'nowrap', fontFamily: family, fontWeight: String(weight), fontStyle: style, fontSize: '100px' });
    document.body.append(span);
    const w = span.getBoundingClientRect().width;
    span.remove();
    return w;
  };
  const out = [];
  for (const c of CASES) {
    await document.fonts.load(`${c.style} ${c.weight} 100px ${c.family}`);
    let web = 0;
    let local = 0;
    for (const t of c.samples) {
      web += measure(c.family, c.weight, c.style, t);
      local += measure(c.fallback, c.fallbackWeight, c.style, t);
    }
    out.push({ use: c.use, fallback: c.fallback, sizeAdjust: `${((web / local) * 100).toFixed(1)}%` });
  }
  return out;
}, CASES);
console.table(results);
await browser.close();
