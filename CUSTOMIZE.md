# Making Hawthorn Pest Control yours

Most of the website is the owner's to change in the dashboard, without code.
A few things are code on purpose: the layout, the services' questions, the
Field Key's questions, the colours a design can carry, the bundled photographs.

## In the dashboard (`/admin/`)

**Settings** — the business's name (it is the wordmark, the page titles and
the footer), phone, email, address, messaging link, the website's address,
**Region and currency** (language, time zone, currency — prices show only
once a currency is chosen), **Service areas** (name + postcode beginnings),
taking online requests on or off, the urgent notice, **Email** (the sender
name and address request emails come from — a separate setting: change the
sender name too when you rename the business). The default words
of the website name no business and no town: read every section of
**Website** anyway and make it yours.

**Services** — names, summaries, descriptions, starting price and price note,
a photo per service, which services are offered, and the request form's
questions. In a description, lines that start with `- ` become the
**Included** list on the service page; blank lines separate paragraphs.

**Projects** — the portfolio: title, place (a neighbourhood, never a street
address), month, services, summary, story and photos. Give a pair of photos
the roles **Before** and **After** with the same pair number and the project
page shows a before-and-after comparison. Only published projects are public.

**Website** — the words and pictures of `src/site/content.ts`:

| Section | What it controls |
|---|---|
| Brand | logo (optional; otherwise the name is set as the wordmark beside the hawthorn mark), accent colour (Haw berry, Sloe, Ivy, Walnut, Slate — every one keeps text readable), the short descriptor beside the name |
| Home page — top | the line above the headline, the headline (put words between `*asterisks*` for the italic accent), the introduction, the main photo (portrait, shown in the oval frontispiece), the button and the second link (by default it jumps to the Field Key) |
| The Field Key | show it or not, its title and introduction, and **what each of the fourteen plates says** (house mice, brown rats, grey squirrels, common wasps, a honeybee swarm, bumblebees, feral pigeons, nesting birds, garden ants, bed bugs, cat fleas, cockroaches, moths and carpet beetles, bats). An empty note shows the default. Keep them calm and general — a guide, not a diagnosis. The couplets (questions), the plates' “Meanwhile” tips and who to contact for bees and bats are code (`src/site/fieldKey.ts`) |
| Home page — sections | the services' title and introduction, the property types (up to four, title + what changes for each), “Not every visitor is a pest” (keep what it says about bees, bats and nesting birds), the projects introduction, the four steps of “How a visit works”, the closing call to action |
| About page | title, introduction, text, photo, up to four principles |
| Service areas page | title, introduction, photo (the list itself is in Settings) |
| Contact page | introduction, when you answer (optional) |
| Questions and answers | up to eight, shown on Contact and Request a quote |
| Privacy page | the text. **Check it against how you really handle requests before publishing** |
| Footer | short line, legal line (company number…), Instagram, “Owner sign-in” link on or off |
| Search engines | the home page's description |

Save draft → Preview → Publish. Published words show at once; the pages search
engines read change at the next build (README, “Publishing”).

## Selling outside the UK

The demo business is in Birmingham, so the samples are British: English as
written in the UK, pounds, the London time zone, metres and postcodes. A
business elsewhere changes these in the dashboard, without code:

- **Settings → Region and currency.** *Language and region* (a code such as
  `en-US`, `en-IE`, `fr-FR`) sets how dates and amounts are written and
  the language every page declares (`<html lang>`, written into the pages at
  the next build). *Currency* — choose it before entering prices: it cannot
  change once amounts are recorded. *Time zone* — request times and the dates
  visitors may choose follow it (a new installation starts on UTC).
  *Measurements* — metric or imperial.
- **Number questions are in the business's unit.** If you add a number
  question with a unit (area or length), it asks in the unit *Measurements*
  names; answers are stored as typed, never converted.
- **Who to contact for bees and bats.** The Field Key's honeybee, bumblebee
  and bat plates link to UK organisations (the British Beekeepers
  Association, the Bumblebee Conservation Trust, the Bat Conservation Trust).
  Elsewhere, change `elsewhere` in `src/site/fieldKey.ts` and the links in
  “Not every visitor is a pest” (`src/pages/Pages.tsx`) to your country's.
- **Phone numbers.** Write the public phone (Settings → Contact methods) the
  way your customers dial it. The call link keeps only the digits and a
  leading `+`, so the international form (`+33 1 23 45 67 89`) works from
  anywhere. Visitors may type any number of 6–15 digits, with spaces,
  brackets, dots, dashes and a leading `+`.
- **Words that are code.** The form's own labels (“Postcode”, “Your name”…)
  and the page furniture are English in
  `src/quote/QuoteForm.tsx` and `src/components`; change them there for
  another language or for “ZIP code”. Everything the owner writes is in the
  dashboard.

## In the code

| To change | Edit | Then |
|---|---|---|
| The services and their questions for a **new** installation | `src/site/niche.ts` | `setup` installs them in a new project. On a running website, change them in the dashboard instead — never reuse an option id for a different meaning |
| The defaults of the dashboard's fields, or add a field | `src/site/content.ts` (+ the component that shows it) | Keep field ids: they are the stored keys |
| The accent colours the owner may choose | `src/site/palette.ts` → `ACCENTS` | Each must keep 4.5:1 contrast with oat (`#efe9dd`) and white both ways — check before adding one |
| The Field Key: a couplet, a lead or a plate | `src/site/fieldKey.ts` (`COUPLETS`, `OUTCOMES`) | A new plate gets its note field in the dashboard automatically. A plate's `request.answers` must name question keys and option ids that exist in `niche.ts`, and the key must be in `PREFILL_KEYS` |
| Which steps of the form a question appears on | `src/quote/QuoteForm.tsx` → `ROOM_KEYS` (“The property”), `WHEN_KEYS` (“Where and when”); every other question is on “The problem” | — |
| The calm notes under an answer (e.g. “possibly bees”) | `src/quote/QuoteForm.tsx` → `ANSWER_NOTES` | — |
| Colours, type, spacing | `src/styles/index.css` (tokens at the top) | DESIGN.md says what each is for |
| The demo | `src/site/demo.ts` | Fictional data only: `.example` addresses, drama-range phone numbers |
| The address and indexing | `.env` → `SITE_URL`, `SITE_INDEXING=off` | — |

### Replacing the bundled photographs

The bundled photographs are real stock photographs under the Pexels licence
(PHOTOS.md; credits in ASSETS.md) — illustration, never your business's work.
They fill the home page, the service pages and the About and Areas pages
until the owner uploads photos in the dashboard — the dashboard's photos
always win. Projects never use bundled photos on a live website.

To change the bundled set itself: put your masters (at least 2000 px wide)
in a folder **outside** the repository, edit `photos.json` (one entry per
photo: id, master file, widths, crop, alternative text), then in this folder:

```bash
npm install --no-save sharp@0.34.5          # once: the image tool (not part of the website)
node scripts/process-photos.mjs --masters <folder>
```

It writes AVIF and WebP at three or four widths to `public/photos/` and the
registry `src/site/photos.generated.ts`. Update PHOTOS.md with where each
photo came from and its licence. Never hotlink; never use a photo whose
licence you cannot state.

### What to leave alone

- The request form's rules (validation, request keys, retries, a changed
  form, a paused business) belong to the engine's form controller. Change the
  layout in `src/quote/QuoteForm.tsx`, never the rules.
- `src/site/templates.tsx` renders the same components the browser does; the
  data it embeds is public data only. Never pass it anything private.
- The dashboard is the engine's (`/admin/`). Do not build another one.

## Your registrations, qualifications and memberships

The demo names none, because a demonstration business has none. If you are a
member of a trade association (for example the British Pest Control
Association), hold a qualification (for example an RSPH or BPCA pest
management certificate), hold a certificate for using certain products, or
have insurance you want to mention, add it **in your own words** — in the About
page text or the footer's legal line — only when it is true and current.
Never copy wording or logos from another business. The same goes for
guarantees and warranties: if you give one, say exactly what it covers in your
written proposal, not on a banner. Do not promise “eradication”, results in a
set time, or emergency availability you cannot keep.

## Treatments, safety and protected wildlife, said honestly

- **Treatments** are described in general terms (“treatment placed out of
  reach of children and pets”). The product, how it is used and what to keep
  people and animals away from belong in your written proposal and visit
  notes, following the product's label — not on the website as safety claims.
- **Health.** The website makes no health claims and uses no scare copy
  about disease. Keep it that way: describe what you do, not what might
  happen if nobody calls you.
- **Bees.** Honeybee swarms are collected by local beekeepers (in the UK, the
  British Beekeepers Association lists volunteer swarm collectors), and
  bumblebee nests are best left alone. Keep those plates without a booking
  button.
- **Bats** and their roosts are protected by law; the website says you do not
  remove or exclude them, and points to the Bat Conservation Trust's National
  Bat Helpline. If you hold a relevant licence or work with ecologists, say
  so in your own words.
- **Birds.** Active nests of wild birds are protected by law; the website says
  proofing waits until a nest is no longer in use. Any other bird control you
  carry out must follow the current licences for your country — describe it
  only in general terms.
- **Not an emergency line.** The form, Contact page and FAQ say the form is not
  watched around the clock and to call 999 for a severe reaction to a sting.
  If you do offer urgent call-outs, describe exactly when, in your own words,
  and use Settings → the urgent notice.
