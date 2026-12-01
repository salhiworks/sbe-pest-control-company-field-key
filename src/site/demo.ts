// The demo: a complete fictional Hawthorn Pest Control, run entirely in the
// browser by the engine's Demo Engine (`npm run dev:demo`, `npm run
// build:demo`). It makes no Supabase or Resend request and is never indexed.
// Everything here is invented: the business, its contact details (a reserved
// .example domain and an Ofcom drama-range number) and the requests. The
// projects are EXAMPLES of how Hawthorn writes up its work, illustrated with
// real stock photographs (Pexels, PHOTOS.md): they describe only what each
// photograph shows — no client, address, date, infestation or outcome is
// claimed. No prices are set: a starting price is the owner's to choose
// (CUSTOMIZE.md).
import type { DemoOptions } from '@profitstudio/service-business-engine/demo';
import { niche } from './niche';
import { PHOTOS, type PhotoId } from './photos.generated';

const base = typeof import.meta.env === 'object' && import.meta.env.BASE_URL ? import.meta.env.BASE_URL : '/';
/** A bundled photo at its largest processed width (the website itself picks the right size). */
const photo = (id: PhotoId) => ({
  src: `${base}photos/${id}-${Math.max(...PHOTOS[id].widths)}.webp`,
  alt: PHOTOS[id].alt,
  width: PHOTOS[id].width,
  height: PHOTOS[id].height,
  role: 'detail' as const,
});
const EXAMPLE = 'An example of how a visit is written up here, illustrated with a stock photograph (credited in the starter). It describes the kind of work, and what the photograph shows — not a real customer or a real result.';

export const demo: DemoOptions = {
  niche,
  storageKey: 'hawthorn-demo',
  // The demo business's own words (the schema's defaults name no business or town).
  content: {
    'home.eyebrow': 'Pest control · Birmingham and around',
    'home.intro': 'Mice in the loft, a wasp nest by the back door, pigeons on the roof. Across Birmingham we find out what it is, explain it plainly, and deal with it in a way that suits the people and animals who live or work there.',
    'about.intro': 'Hawthorn Pest Control works across Birmingham — from Victorian terraces in Moseley and Kings Heath to cafés in Harborne and offices in Edgbaston — and explains what it finds before doing anything about it.',
    'areas.intro': 'Most of our work is in south and central Birmingham and Sutton Coldfield. If your street is not listed, ask anyway — we will tell you straight away whether we can help, or who might.',
    'footer.note': 'Pest control that starts with a good look — in Birmingham.',
    'seo.description': 'Hawthorn Pest Control works across Birmingham: mice, rats and squirrels, wasp nests, bird proofing, insects, bed bugs and fleas, moths, and proofing surveys for homes, landlords and businesses.',
  },
  business: {
    name: 'Hawthorn Pest Control',
    locale: 'en-GB',
    timezone: 'Europe/London',
    currency: 'GBP',
    units: 'metric',
    countryCode: 'GB',
    email: 'hello@hawthorn-pest.example',
    phone: '0121 496 0583',
  },
  prices: {
    rodents: { startingPriceMinor: null },
    'wasp-nests': { startingPriceMinor: null },
    'bird-proofing': { startingPriceMinor: null },
    'crawling-insects': { startingPriceMinor: null },
    'bed-bugs-and-fleas': { startingPriceMinor: null },
    'moths-and-carpet-beetles': { startingPriceMinor: null },
    'proofing-and-surveys': { startingPriceMinor: null },
  },
  areas: [
    { name: 'Moseley', postcodePrefixes: ['B13'] },
    { name: 'Kings Heath', postcodePrefixes: ['B14'] },
    { name: 'Edgbaston', postcodePrefixes: ['B15'] },
    { name: 'Harborne', postcodePrefixes: ['B17'] },
    { name: 'Hall Green', postcodePrefixes: ['B28'] },
    { name: 'Selly Oak', postcodePrefixes: ['B29'] },
    { name: 'Erdington', postcodePrefixes: ['B23'] },
    { name: 'Sutton Coldfield', postcodePrefixes: ['B72', 'B73', 'B74', 'B75', 'B76'] },
  ],
  projects: [
    {
      slug: 'pigeons-on-a-tiled-roof',
      title: 'Pigeons on a tiled roof',
      summary: 'Example: a flock using a tiled roof and its chimney stack as a resting place.',
      story: `${EXAMPLE}\n\nWhen pigeons gather on a roof in numbers, a survey looks at where they land and roost — the ridge, the chimney, the gutters — and at whether any nest is in use, before proofing is proposed. The photograph shows dozens of pigeons resting in rows on a tiled roof beside a red brick chimney.`,
      services: ['bird-proofing'],
      featured: true,
      images: [photo('pigeons-roof')],
    },
    {
      slug: 'a-commercial-kitchen',
      title: 'Routine visits to a kitchen',
      summary: 'Example: what a regular visit to a commercial kitchen looks at.',
      story: `${EXAMPLE}\n\nRegular visits to a food business check the places insects and mice favour — behind and under equipment, along pipe runs, in stores — and end with a written report the business keeps for its records. The photograph shows the stainless steel cooking range of an empty commercial kitchen with white tiled walls.`,
      services: ['crawling-insects', 'proofing-and-surveys'],
      featured: true,
      images: [photo('kitchen')],
    },
    {
      slug: 'a-loft-room',
      title: 'Noises above a loft room',
      summary: 'Example: tracing daytime noises above a converted loft to the roofline.',
      story: `${EXAMPLE}\n\nDaytime running above a loft room usually points to squirrels rather than mice. The work is mostly outside: finding the gap at the eaves, and closing it once the loft is clear. The photograph shows afternoon sun falling through a roof window onto the sloping walls of a loft room.`,
      services: ['rodents', 'proofing-and-surveys'],
      featured: true,
      images: [photo('loft-window')],
    },
    {
      slug: 'a-flat-between-tenancies',
      title: 'A flat between tenancies',
      summary: 'Example: a check of an empty flat before new tenants move in.',
      story: `${EXAMPLE}\n\nA check between tenancies looks behind kitchen units, around pipe boxing and under the bath panel for old signs, and closes any gaps while the rooms are empty. The landlord receives a short written note. The photograph shows an empty open-plan flat with a dark wooden floor and white walls.`,
      services: ['proofing-and-surveys'],
      images: [photo('empty-flat')],
    },
    {
      slug: 'pigeons-on-a-ledge',
      title: 'A ledge above a shop front',
      summary: 'Example: proofing a brick ledge where pigeons rest.',
      story: `${EXAMPLE}\n\nA single ledge can often be proofed with a discreet wire or spike strip that leaves the building looking as it did. The photograph shows three pigeons sitting on a stone ledge in front of a red brick wall.`,
      services: ['bird-proofing'],
      images: [photo('pigeons-ledge')],
    },
    {
      slug: 'knitwear-and-wardrobes',
      title: 'Knitwear and a wardrobe',
      summary: 'Example: looking for where clothes moths breed, not just where they fly.',
      story: `${EXAMPLE}\n\nClothes moths breed in the dark, undisturbed places — the back of a wardrobe, a drawer of wool — so that is where a visit looks. The photograph shows three folded cable-knit jumpers stacked on a white surface.`,
      services: ['moths-and-carpet-beetles'],
      images: [photo('knitwear')],
    },
    {
      slug: 'a-bedroom-inspection',
      title: 'A bedroom inspection',
      summary: 'Example: the first, discreet look at a bedroom before any treatment is planned.',
      story: `${EXAMPLE}\n\nAn inspection for bed bugs starts at the bed — seams, frame, headboard — and the furniture beside it, and is followed by written preparation notes for each room. The photograph shows a neatly made bed with plain white sheets.`,
      services: ['bed-bugs-and-fleas'],
      images: [photo('bed')],
    },
  ],
  leads: [
    { name: 'Priya Ellington', service: 'wasp-nests', ageHours: 3, status: 'new', area: 'Moseley', seen: false, note: 'Nest under the eaves above the back door; two young children.' },
    { name: 'Tomasz Brierley', service: 'rodents', ageHours: 26, status: 'contacted', area: 'Kings Heath' },
    { name: 'Grace Okafor', service: 'proofing-and-surveys', ageHours: 80, status: 'quote_sent', estimatedValueMinor: 42000, area: 'Harborne' },
    { name: 'Daniel Whitlock', service: 'bird-proofing', ageHours: 190, status: 'won', estimatedValueMinor: 96000, area: 'Edgbaston' },
  ],
  owner: { email: 'owner@hawthorn-pest.example', password: 'hawthorn-demo' },
};

export default demo;
