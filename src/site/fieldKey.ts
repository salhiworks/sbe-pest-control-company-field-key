// The Field Key: a short dichotomous key, the way a naturalist's field guide
// works — numbered couplets, each lead pointing to the next couplet or to a
// plate. It helps a visitor put a calm name to what they have noticed; it is a
// guide, never a diagnosis (the visit confirms it).
//
// Deterministic data only: the build and the browser render the same first
// state, so the page hydrates exactly. The questions and plates are fixed;
// what each plate SAYS is the owner's (content.ts → "The Field Key", one note
// per plate, defaulting to `note` below).
//
// Honesty rules for this file (DESIGN.md): no scare words, no health claims,
// no promise of eradication. Protected or harmless visitors (honeybees,
// bumblebees, bats, nesting birds) get a plate that says who to contact
// instead — never a booking button.

/** A plate's link into the request form: the service, and answers the visitor already gave. */
export interface KeyRequest {
  service: string;
  /** Question key → option id(s) of that service's questions in niche.ts. */
  answers?: Record<string, string | string[]>;
}

export interface Outcome {
  id: string;
  /** The plate's number in the key's index (roman numerals). */
  plate: string;
  common: string;
  latin: string;
  /** The default of the owner-editable note (content.ts `key.<id>`). */
  note: string;
  /** What helps while you wait — short, practical, never alarming. */
  meanwhile: string[];
  /** 'ours': something we deal with; 'refer': someone else looks after it; 'leave': best left alone. */
  verdict: 'ours' | 'refer' | 'leave';
  request?: KeyRequest;
  /** Who to contact instead (refer / leave). */
  elsewhere?: { label: string; href: string };
  /** A bundled photograph (photos.generated.ts id), or none: the plate is then set in type alone. */
  photo?: string;
}

export interface Lead {
  /** "a", "b", "c"… within its couplet. */
  letter: string;
  text: string;
  /** A couplet number, or an outcome id. */
  to: number | string;
}

export interface Couplet {
  n: number;
  question: string;
  leads: Lead[];
}

export const COUPLETS: Couplet[] = [
  {
    n: 1,
    question: 'What have you noticed?',
    leads: [
      { letter: 'a', text: 'Sounds in the loft or walls, droppings, or gnaw marks', to: 2 },
      { letter: 'b', text: 'Wasps or bees coming and going from one place', to: 3 },
      { letter: 'c', text: 'Birds settling, roosting or nesting on the building', to: 4 },
      { letter: 'd', text: 'Small insects indoors, or bites after sleeping', to: 5 },
      { letter: 'e', text: 'Holes in clothes, or bare patches in rugs and carpets', to: 'moths' },
      { letter: 'f', text: 'Small dry droppings in the loft that crumble to dust, and movement at dusk', to: 'bats' },
    ],
  },
  {
    n: 2,
    question: 'When, and where?',
    leads: [
      { letter: 'a', text: 'At night, in the loft, the walls or the kitchen; small droppings, like grains of rice', to: 'mice' },
      { letter: 'b', text: 'Outside or at ground level; larger droppings; holes by walls, sheds or bins', to: 'rats' },
      { letter: 'c', text: 'In the loft in the daytime: thumping, running, rustling', to: 'squirrels' },
    ],
  },
  {
    n: 3,
    question: 'What do they look like?',
    leads: [
      { letter: 'a', text: 'Sleek, bright yellow and black; a papery nest', to: 'wasps' },
      { letter: 'b', text: 'Brown and slightly fuzzy, hanging together in a cluster', to: 'honeybees' },
      { letter: 'c', text: 'Round, furry and slow, with a nest in the ground, a bird box or a compost heap', to: 'bumblebees' },
    ],
  },
  {
    n: 4,
    question: 'Is there a nest with eggs or chicks in it now?',
    leads: [
      { letter: 'a', text: 'No — they perch, roost and leave a mess on roofs, ledges or panels', to: 'birds' },
      { letter: 'b', text: 'Yes, or I am not sure', to: 'nesting' },
    ],
  },
  {
    n: 5,
    question: 'Which is closest?',
    leads: [
      { letter: 'a', text: 'Trails of small ants in the kitchen', to: 'ants' },
      { letter: 'b', text: 'Bites after sleeping; small dark spots on mattress seams', to: 'bedbugs' },
      { letter: 'c', text: 'Tiny jumping insects; pets scratching more than usual', to: 'fleas' },
      { letter: 'd', text: 'Dark, fast insects near warmth, mostly seen at night', to: 'cockroaches' },
    ],
  },
];

const BBKA = { label: 'Find a swarm collector (British Beekeepers Association)', href: 'https://www.bbka.org.uk/find-a-local-swarm-collector' };

export const OUTCOMES: Outcome[] = [
  {
    id: 'mice',
    plate: 'I',
    common: 'House mice',
    latin: 'Mus musculus',
    note: 'Most likely mice. They come in through surprisingly small gaps around pipes and under doors, and stay close to warmth and food. A survey finds the way in; treatment is placed out of reach of children and pets, and the gaps are closed.',
    meanwhile: ['Keep food, including pet food, in sealed containers.', 'Note where you find droppings — it helps the survey.', 'Wear gloves to clear droppings, and wash your hands afterwards.'],
    verdict: 'ours',
    request: { service: 'rodents', answers: { rodent_signs: ['sounds', 'droppings'] } },
    photo: 'mouse',
  },
  {
    id: 'rats',
    plate: 'II',
    common: 'Brown rats',
    latin: 'Rattus norvegicus',
    note: 'Most likely rats. They usually live outside — under sheds and decking, along drains — and come in looking for food and shelter. We look at the outside first: burrows, runs and the drains, then the way they get in.',
    meanwhile: ['Keep bin lids closed and bird food off the ground.', 'Do not block a burrow before it has been seen — it shows the route.', 'Keep children and pets away from droppings and burrows.'],
    verdict: 'ours',
    request: { service: 'rodents', answers: { rodent_signs: ['holes', 'droppings'] } },
  },
  {
    id: 'squirrels',
    plate: 'III',
    common: 'Grey squirrels',
    latin: 'Sciurus carolinensis',
    note: 'Daytime noise in a loft usually means grey squirrels rather than mice. They get in at the eaves and the roofline; the answer is mostly in closing those gaps once they are out.',
    meanwhile: ['Trim back branches that touch the roof, if you can safely.', 'Listen for when the noise happens — morning and evening is typical.'],
    verdict: 'ours',
    request: { service: 'rodents', answers: { rodent_signs: ['daytime'] } },
    photo: 'loft-window',
  },
  {
    id: 'wasps',
    plate: 'IV',
    common: 'Common wasps',
    latin: 'Vespula vulgaris',
    note: 'Most likely a wasp nest. A nest is usually treated in one visit, at the entrance the wasps use, and left to die back. If it is high up or inside a wall, tell us — it changes how we reach it.',
    meanwhile: ['Keep windows and doors near the entrance closed.', 'Do not block the entrance or spray it yourself: it can make wasps defensive.', 'If someone has a severe reaction to a sting, call 999.'],
    verdict: 'ours',
    request: { service: 'wasp-nests', answers: { wasp_kind: 'wasps' } },
    photo: 'wasp',
  },
  {
    id: 'honeybees',
    plate: 'V',
    common: 'A honeybee swarm',
    latin: 'Apis mellifera',
    note: 'This sounds like a honeybee swarm. A local beekeeper may be able to collect it — swarm collectors are volunteers listed by the British Beekeepers Association. If the bees have moved into a wall or a chimney, talk to us and we will think it through with a beekeeper first.',
    meanwhile: ['Keep a calm distance, and keep children and pets indoors nearby.', 'A swarm often settles, then moves on by itself.'],
    verdict: 'refer',
    elsewhere: BBKA,
    photo: 'honeybee',
  },
  {
    id: 'bumblebees',
    plate: 'VI',
    common: 'Bumblebees',
    latin: 'Bombus spp.',
    note: 'These sound like bumblebees. Their nests are small, last a few months and then die out by themselves, and the bees are valuable pollinators. We recommend leaving them in peace; if the nest really is in the way, ask us for advice.',
    meanwhile: ['Keep children, pets and the lawnmower a little way off.', 'Avoid blocking or flooding the nest — the bees leave on their own.'],
    verdict: 'leave',
    elsewhere: { label: 'Advice from the Bumblebee Conservation Trust', href: 'https://www.bumblebeeconservation.org/' },
    photo: 'bumblebee',
  },
  {
    id: 'birds',
    plate: 'VII',
    common: 'Feral pigeons',
    latin: 'Columba livia',
    note: 'Pigeons, or perhaps gulls, using the building to perch and roost. The answer is proofing — netting, spikes, wires or panel mesh, chosen for the building — and a clean-up, without harming the birds.',
    meanwhile: ['Note where they land most — the ridge, a ledge, under the panels.', 'Avoid feeding birds close to the house for now.'],
    verdict: 'ours',
    request: { service: 'bird-proofing', answers: { active_nest: 'no' } },
    photo: 'pigeons-roof',
  },
  {
    id: 'nesting',
    plate: 'VIII',
    common: 'Nesting birds',
    latin: 'Aves',
    note: 'Active nests of wild birds are protected by law, so nothing should disturb this one now. Proofing can be planned for when the nest is no longer in use — we are happy to survey the building and agree the timing with you.',
    meanwhile: ['Leave the nest undisturbed until the young have flown.', 'If birds are getting into the living space, tell us.'],
    verdict: 'ours',
    request: { service: 'bird-proofing', answers: { active_nest: 'yes' } },
    photo: 'feathers',
  },
  {
    id: 'ants',
    plate: 'IX',
    common: 'Black garden ants',
    latin: 'Lasius niger',
    note: 'Most likely garden ants following a trail to food. They nest outside and are usually a summer visitor. Following the trail back to where they come in, and keeping food sealed, often settles it; where it does not, we treat the nest and the entry point.',
    meanwhile: ['Wipe the trail away with soapy water — it removes the scent they follow.', 'Keep sweet things sealed and crumbs cleared.'],
    verdict: 'ours',
    request: { service: 'crawling-insects', answers: { insect_kind: 'ants' } },
    photo: 'ant',
  },
  {
    id: 'bedbugs',
    plate: 'X',
    common: 'Bed bugs',
    latin: 'Cimex lectularius',
    note: 'These signs can point to bed bugs. They travel in luggage and furniture and say nothing about how clean a home is. An inspection confirms it first; treatment is planned room by room and usually needs more than one visit.',
    meanwhile: ['Do not move bedding or furniture to other rooms yet.', 'Wash bedding on the hottest setting it allows.', 'Keep a note of where bites or spots appear.'],
    verdict: 'ours',
    request: { service: 'bed-bugs-and-fleas', answers: { bite_signs: ['bites', 'spots'] } },
    photo: 'bed',
  },
  {
    id: 'fleas',
    plate: 'XI',
    common: 'Cat fleas',
    latin: 'Ctenocephalides felis',
    note: 'Most likely fleas, usually arriving with a pet. Treating the home works best alongside treating the animals, with your vet’s advice; we plan the visit so the two happen together.',
    meanwhile: ['Ask your vet about treating every pet in the house.', 'Vacuum floors and furniture, and empty the vacuum outside.'],
    verdict: 'ours',
    request: { service: 'bed-bugs-and-fleas', answers: { bite_signs: ['jumping', 'pets'] } },
  },
  {
    id: 'cockroaches',
    plate: 'XII',
    common: 'Cockroaches',
    latin: 'Blattella germanica · Blatta orientalis',
    note: 'Possibly cockroaches, which favour warm places near water and food: behind appliances, under sinks, along pipes. Identifying which kind matters, because the treatment differs. Food businesses get a written report for their records.',
    meanwhile: ['Keep food covered and surfaces clear overnight.', 'Note where you see them, and at what time.'],
    verdict: 'ours',
    request: { service: 'crawling-insects', answers: { insect_kind: 'cockroaches' } },
  },
  {
    id: 'moths',
    plate: 'XIII',
    common: 'Clothes moths and carpet beetles',
    latin: 'Tineola bisselliella · Anthrenus verbasci',
    note: 'Most likely clothes or carpet moths, or carpet beetles. They breed somewhere dark and undisturbed — under furniture, at the edges of rugs, at the back of a wardrobe. Finding that place matters more than the moths you see.',
    meanwhile: ['Wash or dry-clean affected clothes; store wool sealed.', 'Vacuum under furniture and along the edges of rugs.'],
    verdict: 'ours',
    request: { service: 'moths-and-carpet-beetles', answers: { moth_signs: ['holes', 'carpet'] } },
    photo: 'knitwear',
  },
  {
    id: 'bats',
    plate: 'XIV',
    common: 'Bats',
    latin: 'Chiroptera',
    note: 'This could be bats. Bats and their roosts are protected by law, even when the bats are away, so please do not block their way in or disturb them. The Bat Conservation Trust’s National Bat Helpline gives free advice. We do not remove or exclude bats.',
    meanwhile: ['Leave the loft and the gaps they use as they are.', 'If a bat is in the living space, the helpline will tell you what to do.'],
    verdict: 'refer',
    elsewhere: { label: 'Bat Conservation Trust — National Bat Helpline', href: 'https://www.bats.org.uk/' },
  },
];

export const outcomeById = (id: string): Outcome | undefined => OUTCOMES.find((o) => o.id === id);
export const coupletByN = (n: number): Couplet | undefined => COUPLETS.find((c) => c.n === n);

/** Every outcome reachable from a couplet (for the plate index narrowing as the visitor answers). */
export function reachable(n: number): string[] {
  const c = coupletByN(n);
  if (!c) return [];
  return c.leads.flatMap((l) => (typeof l.to === 'number' ? reachable(l.to) : [l.to]));
}

/** The request-form address for a plate, or null when its service is not offered. */
export function requestHref(outcome: Outcome, services: Array<{ slug: string }>): string | null {
  const r = outcome.request;
  if (!r || !services.some((s) => s.slug === r.service)) return null;
  const params = new URLSearchParams({ service: r.service });
  for (const [key, value] of Object.entries(r.answers ?? {})) params.set(key, Array.isArray(value) ? value.join(',') : value);
  return `/quote/?${params.toString()}`;
}

/** Question keys a link into the form may answer (QuoteForm.tsx reads only these). */
export const PREFILL_KEYS = ['rodent_signs', 'wasp_kind', 'active_nest', 'insect_kind', 'bite_signs', 'moth_signs'] as const;
