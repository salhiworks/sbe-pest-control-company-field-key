// Hawthorn's services and the questions the request form asks for each —
// what a pest technician needs before replying (DESIGN.md, "The business"):
// what was noticed and where, the kind of property, who lives or works there
// (children, pets — treatments are chosen around them), access, timing.
// Never: access or alarm codes, key safes, when the property is empty, bank
// details, health information.
// `service-business-engine setup` installs them in a new Supabase project;
// after that the owner changes them in the dashboard (Services, Request form)
// and this file is only used for the development preview and the demo.
// Option ids and question keys are permanent: change a label freely, never
// reuse an id for a different meaning. The Field Key (src/site/fieldKey.ts)
// links into the form with some of these answers already chosen
// (`?service=rodents&rodent_signs=sounds`), so keep its ids in step.
import { defineServiceNiche } from '@profitstudio/service-business-engine';

const options = (...pairs: Array<[string, string]>) => pairs.map(([id, label]) => ({ id, label }));

export const niche = defineServiceNiche({
  id: 'pest-control',
  label: 'Pest Control Company',
  contact: { mode: 'email_or_phone', preferred: ['phone', 'email', 'text'] },
  location: { area: 'required', postcode: 'optional', address: 'hidden' },
  description: 'optional',
  questions: {
    // ---- The problem ---------------------------------------------------------
    rodent_signs: {
      kind: 'multiSelect',
      label: 'What have you noticed?',
      required: true,
      options: options(
        ['sounds', 'Scratching or scurrying, usually at night'],
        ['droppings', 'Droppings'],
        ['gnawing', 'Gnawed food packets, wood or cables'],
        ['seen', 'I have seen one'],
        ['holes', 'Holes or burrows outside, near the walls'],
        ['daytime', 'Thumping or running in the loft in the daytime'],
      ),
    },
    wasp_kind: {
      kind: 'select',
      label: 'What do they look like?',
      required: true,
      help: 'Honeybees are collected by local beekeepers, and bumblebee nests are best left alone — we will tell you if that is what you have.',
      options: options(['wasps', 'Sleek, bright yellow and black — wasps'], ['hornets', 'Larger, brown and yellow — possibly hornets'], ['bees', 'Fuzzy, or brown and clustered — possibly bees'], ['unsure', 'Not sure']),
    },
    nest_where: {
      kind: 'select',
      label: 'Where is the nest, or where do they come and go?',
      options: options(
        ['roofline', 'Under the eaves or the roof tiles'],
        ['wall', 'A gap in a wall or an air brick'],
        ['loft', 'In the loft'],
        ['outbuilding', 'A shed, garage or outbuilding'],
        ['ground', 'In the ground, a hedge or a tree'],
        ['unsure', 'Not sure — I only see them coming and going'],
      ),
    },
    nest_height: {
      kind: 'select',
      label: 'How high is it?',
      options: options(['ground', 'Within reach from the ground'], ['ladder', 'Reachable with a ladder'], ['high', 'High up — a second storey or above'], ['unsure', 'Not sure']),
    },
    bird_kind: {
      kind: 'select',
      label: 'Which birds?',
      required: true,
      options: options(['pigeons', 'Pigeons'], ['gulls', 'Gulls'], ['small', 'Starlings or sparrows'], ['unsure', 'Not sure']),
    },
    bird_where: {
      kind: 'multiSelect',
      label: 'Where do they settle?',
      options: options(['roof', 'On the roof or the ridge'], ['chimney', 'Around a chimney'], ['ledges', 'On ledges or window sills'], ['panels', 'Under solar panels'], ['balcony', 'On a balcony'], ['yard', 'In a yard, loading bay or car park']),
    },
    active_nest: {
      kind: 'select',
      label: 'Is there a nest with eggs or chicks in it now?',
      help: 'Active nests of wild birds are protected by law. If there is one, proofing is planned for when it is no longer in use.',
      options: options(['yes', 'Yes'], ['no', 'No'], ['unsure', 'Not sure']),
    },
    insect_kind: {
      kind: 'select',
      label: 'What are you seeing?',
      required: true,
      options: options(['ants', 'Ants'], ['cockroaches', 'Cockroaches'], ['silverfish', 'Silverfish'], ['flies', 'Flies'], ['beetles', 'Small beetles in food cupboards'], ['unsure', 'Something else, or not sure']),
    },
    bite_signs: {
      kind: 'multiSelect',
      label: 'What have you noticed?',
      required: true,
      options: options(
        ['bites', 'Itchy bites, often in a line, after sleeping'],
        ['spots', 'Small dark spots on mattress seams or bedding'],
        ['seen-bed', 'Small flat insects in a bed, sofa or frame'],
        ['jumping', 'Tiny jumping insects, often near pets'],
        ['pets', 'Pets scratching more than usual'],
      ),
    },
    moth_signs: {
      kind: 'multiSelect',
      label: 'What have you noticed?',
      required: true,
      options: options(
        ['holes', 'Holes in wool, cashmere or silk'],
        ['carpet', 'Bare patches in carpets or rugs, often at the edges'],
        ['moths', 'Small, pale moths that avoid the light'],
        ['cases', 'Tiny cases or larvae in drawers or under furniture'],
        ['beetles', 'Tiny round beetles on window sills'],
      ),
    },
    survey_kind: {
      kind: 'select',
      label: 'What would help?',
      required: true,
      options: options(
        ['home', 'A survey of a home, and proofing the gaps we find'],
        ['tenancy', 'A check before, during or between tenancies'],
        ['business', 'Regular visits for a business, with written reports'],
        ['second', 'A second opinion after another treatment'],
      ),
    },
    how_long: {
      kind: 'select',
      label: 'How long has this been going on?',
      options: options(['new', 'Just noticed'], ['weeks', 'A few weeks'], ['months', 'Months'], ['recurring', 'It comes back every year']),
    },
    // ---- The property ----------------------------------------------------------
    property_type: {
      kind: 'select',
      label: 'What kind of property is it?',
      required: true,
      options: options(
        ['own-home', 'My own home'],
        ['rented-home', 'A home I rent'],
        ['let-property', 'A property I let or manage'],
        ['shared-building', 'A flat in a shared building'],
        ['food-business', 'A café, restaurant, shop or other food business'],
        ['other-business', 'An office, workshop, school or other workplace'],
      ),
    },
    where: {
      kind: 'multiSelect',
      label: 'Where in the property?',
      options: options(
        ['loft', 'Loft or roof space'],
        ['kitchen', 'Kitchen'],
        ['bedrooms', 'Bedrooms'],
        ['living', 'Living areas'],
        ['under-floor', 'Walls, under floors or behind units'],
        ['outside', 'Garden, outbuildings or bins'],
        ['stores', 'Stores, cellar or back of house'],
      ),
    },
    household: {
      kind: 'multiSelect',
      label: 'Who else is there?',
      help: 'Treatments are chosen and placed with children and animals in mind.',
      options: options(['children', 'Young children'], ['cats-dogs', 'Cats or dogs'], ['small-pets', 'Fish, birds, reptiles or small pets'], ['public', 'Customers, staff or the public'], ['none', 'None of these']),
    },
    access: {
      kind: 'multiSelect',
      label: 'Anything about getting to it?',
      options: options(['loft-hatch', 'There is a loft hatch'], ['no-hatch', 'No loft hatch, or it is hard to reach'], ['permission', 'Communal areas — a managing agent must agree'], ['hours', 'Only outside opening hours'], ['parking', 'No parking close by']),
    },
    reports: {
      kind: 'yesNo',
      label: 'Do you need written visit reports for your records?',
      help: 'For example for a food hygiene inspection or a landlord’s file.',
    },
    // ---- Timing ------------------------------------------------------------------
    timing: {
      kind: 'select',
      label: 'When would you like a visit?',
      help: 'A preference to plan around — not a booking, and not an emergency line.',
      options: options(['soon', 'As soon as we can arrange it'], ['fortnight', 'In the next week or two'], ['month', 'Within the month'], ['flexible', 'I’m flexible']),
    },
  },
  services: [
    {
      slug: 'rodents',
      name: 'Mice, rats and squirrels',
      summary: 'Finding how they get in, closing the way, and treating what is already inside.',
      description:
        'Most of the work is detective work: following droppings, gnaw marks and runs back to the gaps around pipes, air bricks, doors and eaves where they get in. We explain what we find, treat where it is needed — placed out of reach of children and pets, and recorded — and come back to check.\n\n- A survey inside and out\n- Treatment matched to the property and who lives there\n- Proofing: gaps, pipe runs, air bricks and door sweeps\n- Follow-up visits and a written note of what was done\n- Grey squirrels in lofts',
      priceNote: 'Quoted after the first visit',
      questions: ['rodent_signs', 'how_long', 'property_type', 'where', 'household', 'access', 'reports', 'timing'],
    },
    {
      slug: 'wasp-nests',
      name: 'Wasp and hornet nests',
      summary: 'Nests under eaves, in walls and in sheds, treated calmly — and bees pointed to the right people.',
      description:
        'A wasp nest is usually treated in a single visit, at the entrance the wasps use, so the nest can be left to die back. Before anything is treated we confirm what they are: honeybee swarms go to a local beekeeper, and bumblebee nests are short-lived and best left in peace.\n\n- Nests under eaves and tiles, in walls, lofts, sheds and hedges\n- Hornet nests\n- Advice when they turn out to be bees\n- Access by ladder; high nests discussed before the visit',
      priceNote: 'Usually one visit',
      questions: ['wasp_kind', 'nest_where', 'nest_height', 'property_type', 'household', 'access', 'timing'],
    },
    {
      slug: 'bird-proofing',
      name: 'Birds and bird proofing',
      summary: 'Netting, spikes and wires that keep pigeons and gulls off — planned around nesting birds.',
      description:
        'Birds are dealt with by keeping them off, not by harming them. We look at where they land and nest, then propose proofing that suits the building: netting for ledges and yards, discreet spikes or wires on sills and ridges, mesh under solar panels, and a clean-up of what they have left behind.\n\nWild birds’ active nests are protected by law, so work that would disturb one waits until the nest is no longer in use.\n\n- Netting, spikes, wire and post systems\n- Solar-panel mesh\n- Clearing nesting material and droppings\n- Access equipment discussed in the quotation',
      priceNote: 'Quoted after a survey',
      questions: ['bird_kind', 'bird_where', 'active_nest', 'how_long', 'property_type', 'access', 'reports', 'timing'],
    },
    {
      slug: 'crawling-insects',
      name: 'Ants, cockroaches and other insects',
      summary: 'Ant trails, cockroaches, silverfish, flies and store-cupboard beetles, identified first.',
      description:
        'The right treatment starts with the right name: an ant trail, a cockroach and a cupboard beetle need different things. We identify what you have, look for where it is coming from and what it is feeding on, and treat in a way that suits the room — a family kitchen and a commercial kitchen are not treated alike.\n\n- Identification and a plain explanation\n- Targeted treatment, placed with children, pets and food in mind\n- Advice on food storage, cleaning and gaps\n- Follow-up visits where the insect needs them',
      priceNote: 'Quoted after identification',
      questions: ['insect_kind', 'how_long', 'property_type', 'where', 'household', 'reports', 'timing'],
    },
    {
      slug: 'bed-bugs-and-fleas',
      name: 'Bed bugs and fleas',
      summary: 'A discreet inspection, a plan for each room, and clear instructions before and after.',
      description:
        'Bed bugs and fleas are no reflection on how clean a home is; they travel in luggage, furniture and on pets. We inspect first, confirm what it is, and agree a plan room by room. Most treatments take more than one visit, and what you do in between — washing, vacuuming, treating pets with your vet’s advice — matters as much as what we do.\n\n- Inspection of beds, furniture and soft furnishings\n- Room-by-room treatment plan\n- Written preparation and aftercare instructions\n- Unmarked vehicles on request',
      priceNote: 'Quoted after an inspection',
      questions: ['bite_signs', 'how_long', 'property_type', 'where', 'household', 'access', 'timing'],
    },
    {
      slug: 'moths-and-carpet-beetles',
      name: 'Moths and carpet beetles',
      summary: 'Clothes and carpet moths and carpet beetles, traced to where they breed.',
      description:
        'Textile pests prefer the dark and the undisturbed: under furniture, the edges of rugs, the back of a wardrobe. We find where they are breeding, treat those places, and leave you with a simple routine — what to wash, what to freeze, what to store sealed — so they are less likely to settle in again.\n\n- Clothes moths and carpet moths\n- Carpet beetles (“woolly bears”)\n- Treatment of carpets, rugs and storage areas\n- Monitoring traps and a follow-up check',
      priceNote: 'Quoted after a visit',
      questions: ['moth_signs', 'how_long', 'property_type', 'where', 'household', 'timing'],
    },
    {
      slug: 'proofing-and-surveys',
      name: 'Proofing and property surveys',
      summary: 'Gaps closed, surveys for landlords and regular visits for food and other businesses.',
      description:
        'Prevention is quieter than cure. A survey walks the outside and the inside of a building for the ways in — gaps around pipes, missing air-brick covers, worn door sweeps, open eaves — and closes them with mesh, filler and brushes made for the job. For businesses we agree regular visits and leave a written report each time.\n\n- Whole-property surveys\n- Proofing with steel mesh, filler, brushes and covers\n- Checks for landlords and letting agents\n- Regular visits and reports for businesses',
      priceNote: 'Quoted after a survey',
      questions: ['survey_kind', 'property_type', 'where', 'household', 'access', 'reports', 'timing'],
    },
  ],
});

export default niche;
