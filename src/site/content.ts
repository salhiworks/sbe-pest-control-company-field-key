// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any careful pest
// control company: no business name, no town, no claim (the demo's
// Hawthorn-and-Birmingham words are in demo.ts). Bounded on purpose: the owner
// changes content, never the layout. Field ids are permanent — rename a label,
// never an id. See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';
import { OUTCOMES } from './fieldKey';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Pest control', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Homes · rented homes · businesses', maxLength: 60, help: 'For example who you work for and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Calm, careful pest control — *starting with what you’ve noticed.*', maxLength: 90, required: true, help: 'Put a few words between *asterisks* to set them in italic.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Mice in the loft, a wasp nest by the back door, pigeons on the roof. We find out what it is, explain it plainly, and deal with it in a way that suits the people and animals who live or work there.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '2:3 (portrait)', help: 'Portrait, at least 1200 px wide: a building, a roofline or your van. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Request a visit', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Use the field key', maxLength: 30 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#field-key', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'key',
      label: 'The Field Key',
      description:
        'The step-by-step guide on the home page that helps a visitor name what they have noticed. The questions are fixed; what each answer says is yours. Keep the notes calm and general — a guide, not a diagnosis.',
      fields: [
        { id: 'key.show', type: 'toggle', label: 'Show the Field Key', default: true },
        { id: 'key.title', type: 'text', label: 'Title', default: 'Not sure what it is? Start here.', maxLength: 60 },
        { id: 'key.intro', type: 'longText', label: 'Introduction', default: 'Answer two short questions, the way a naturalist’s key works, and we will tell you what it most likely is, what usually helps, and whether it is something for us at all.', maxLength: 300 },
        ...OUTCOMES.map((o) => ({ id: `key.${o.id}`, type: 'longText' as const, label: `What the key says: ${o.common.toLowerCase()}`, default: o.note, maxLength: 420 })),
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'What we deal with', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Seven kinds of work, from one wasp nest to regular visits for a kitchen. Every one starts with a look at what is really there.', maxLength: 300 },
        { id: 'home.propertiesTitle', type: 'text', label: 'Property types: title', default: 'Homes, rented homes and businesses', maxLength: 60 },
        {
          id: 'home.properties',
          type: 'list',
          label: 'Property types',
          itemLabel: 'Property type',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Kind of property', default: '', maxLength: 40, required: true },
            { id: 'body', type: 'longText', label: 'What changes for it', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Your home', body: 'Treatments chosen and placed around children and pets, explained before we start, and proofing so the problem does not simply return.' },
            { title: 'Rented homes', body: 'For tenants, landlords and letting agents: a clear note of what was found and done, and advice on who usually arranges what.' },
            { title: 'Food and business premises', body: 'Visits outside opening hours where needed, discreet vehicles on request, and a written report after every visit for your records.' },
          ],
        },
        { id: 'home.wildlifeTitle', type: 'text', label: 'Not every visitor is a pest: title', default: 'Not every visitor is a pest.', maxLength: 60 },
        {
          id: 'home.wildlifeBody',
          type: 'longText',
          label: 'Not every visitor is a pest: text',
          default:
            'Some of what turns up around a house is protected, or simply better left alone, and we will say so before anything is done.\n\nHoneybee swarms are collected by local beekeepers. Bumblebee nests last a few months and then die out by themselves. Bats and their roosts are protected by law, so bats are never removed or shut out. Active nests of wild birds are protected too: proofing waits until the nest is no longer in use.',
          maxLength: 900,
        },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Field notes', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Examples of the work, and of how we write up a visit.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How a visit works: title', default: 'How a visit works', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a visit works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You tell us what you have noticed', body: 'The request form takes a few minutes: what you have seen or heard, where, and the kind of property. It commits you to nothing.' },
            { title: 'We look before we treat', body: 'A survey of the signs and the way in. We tell you what it is — and if it is something protected, or best left alone, we say so.' },
            { title: 'A plan and a price, in writing', body: 'What we propose, why, how many visits it usually takes and what it costs, so you can decide in your own time.' },
            { title: 'Treatment, proofing and a follow-up', body: 'Done the way we agreed, with a note of what was used and where, and a return visit to check where the work needs one.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us what you have noticed.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking. It starts the conversation; you decide once you have our proposal and price.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Pest control that starts with a good look.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We deal with mice and rats, wasps, birds, insects and moths in homes, rented properties and businesses — and we explain what we find before we do anything about it.', maxLength: 400 },
        {
          id: 'about.body',
          type: 'longText',
          label: 'Text',
          default:
            'Most of the job is noticing: where the droppings are, which way the gnaw marks run, which gap the wasps use, where the birds land. Once you know that, the treatment can be smaller, better placed and easier to live with — and the proofing can stop it happening again.\n\nWe would rather tell you something is not worth treating than sell you a visit you do not need. Bumblebees, honeybee swarms, bats and nesting birds are not pests to be removed, and we will point you to the people who look after them.',
          maxLength: 2000,
        },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:3', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Look first', body: 'No treatment before we know what it is and how it got in.' },
            { title: 'Say what we use', body: 'You are told what is used, where it is placed and what to keep children and pets away from, in writing.' },
            { title: 'Prevent, not just treat', body: 'Gaps closed and advice given, so the visit is not the first of many.' },
          ],
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'If your street is not listed, ask anyway — we will tell you straight away whether we can help, or who might.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '3:4', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a visit is the request form. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Saturday, 8 am to 6 pm”. Leave empty to hide it.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks us to get in touch. Nothing is booked or charged until you have agreed a visit and a price with us.' },
            { question: 'Is this an emergency line?', answer: 'No. We read requests and reply as soon as we can, but the form is not watched around the clock. If someone is having a severe reaction to a sting, call 999.' },
            { question: 'Are treatments safe around children and pets?', answer: 'Every treatment has its own instructions, and we choose and place them with the people and animals in the property in mind. That is why the form asks who else is there. We explain what to keep them away from, and for how long, before we start.' },
            { question: 'Will one visit be enough?', answer: 'Sometimes — a wasp nest usually takes one. Mice, rats, bed bugs and fleas usually need more than one visit and a check afterwards. We tell you what to expect in the proposal, not after.' },
            { question: 'There are bees in the garden. Can you help?', answer: 'If they are honeybees, a local beekeeper may collect the swarm: the British Beekeepers Association lists swarm collectors. Bumblebee nests are best left alone and die out by themselves. If you are not sure, ask us and we will help you tell.' },
            { question: 'I think there are bats in the loft.', answer: 'Bats and their roosts are protected by law, so please do not block their way in or disturb them. The Bat Conservation Trust’s National Bat Helpline gives free advice. We do not remove or exclude bats.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the problem and the property, and any description. We use them only to reply to you and to plan and price a visit.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser. The Field Key on the home page runs in your browser and sends nothing anywhere.\n\nWe keep requests for as long as we need them to reply, to carry out the work and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Pest control that starts with a good look.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Pest control for homes, rented homes and businesses: mice, rats and squirrels, wasp nests, bird proofing, insects, bed bugs and fleas, moths, and proofing surveys.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
