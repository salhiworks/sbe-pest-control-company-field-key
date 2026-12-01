# Hawthorn Pest Control — design

**Hawthorn Pest Control (Birmingham, UK) is a fictional demonstration
business.** Its contact details are reserved fictional ones (`.example`, the
Ofcom drama range 0121 496 0xxx); its projects are examples illustrated with
credited stock photographs (PHOTOS.md).

## The business

Research done on 2026-11-28 (pages read in full, or as search summaries where
noted):

- GOV.UK, “Bats: protection, surveys and licences” —
  https://www.gov.uk/guidance/bats-protection-surveys-and-licences
  (offences: to “damage or destroy a breeding or resting place”, to
  “intentionally or recklessly disturb a bat”, to “obstruct access to their
  resting or sheltering places”; homeowners should “contact the National Bat
  Helpline”, which advises on small-scale works and pest control).
- Natural Resources Wales and the Bat Conservation Trust (search summaries):
  a roost stays protected when the bats are away; it is illegal to remove a
  bat from a loft; the National Bat Helpline gives free advice.
- British Beekeepers Association, “Honeybee swarms” (search summary):
  beekeepers collect swarms “on a voluntary basis”, may ask for expenses, and
  usually cannot remove bees from roof voids, cavity walls or chimneys; BBKA
  keeps a swarm-collector map. BPCA's own news says beekeepers are the first
  port of call for honeybee swarms and pest controllers for wasp nests later
  in the summer.
- Bumblebee Conservation Trust (search summary): nests usually last 2–6
  months, do no structural damage, and are best left alone and in place.
- Wildlife and Countryside Act 1981, s.1 (legislation.gov.uk / RSPB, search
  summaries): it is an offence intentionally to take, damage or destroy the
  nest of a wild bird while it is in use or being built.
- BPCA guidance on choosing a pest controller and on service visits (search
  summaries): look for trained, insured technicians and inspection of the
  whole site, not just bait boxes; a concise written report after each visit.
  Membership and qualifications are the owner's to state (CUSTOMIZE.md).

**What a pest control firm sells.** Rodent work (mice, rats, grey squirrels in
lofts), wasp and hornet nests, bird proofing (netting, spikes, wires, panel
mesh), crawling insects (ants, cockroaches, silverfish, flies, stored-product
beetles), bed bugs and fleas, textile pests (clothes and carpet moths, carpet
beetles), and prevention: proofing surveys, checks for landlords, and regular
contracted visits with written reports for food and other businesses. Most
work starts with an inspection; treatments differ by pest and by who uses the
building, so a price follows the first look.

**What a technician needs before replying** (and therefore what the form asks):

| Question | Why | Where in the form |
|---|---|---|
| What was noticed (signs, not species) | the visitor rarely knows the species; signs point to it | The problem |
| For wasps: what they look like | honeybees and bumblebees are not treated | The problem (with a calm note if “possibly bees”) |
| Where the nest is, and how high | access, ladders, high nests | The problem |
| For birds: which, where, and whether a nest is active | proofing method; active nests are protected | The problem (with a note if “yes”) |
| How long it has been going on | an established problem needs more visits | The problem |
| The kind of property | homes, tenants, landlords and food businesses differ (who arranges what, records) | The property |
| Where in the property | survey plan | The property |
| Who else is there (children, cats or dogs, other pets, the public) | treatments are chosen and placed around them | The property |
| Access (loft hatch, managing agent, opening hours, parking) | planning the visit | The property |
| Written reports needed | food-hygiene inspections, landlords' files | The property |
| Timing preference — explicitly not a booking or an emergency line | planning | Where and when |

**What the form never asks:** access or alarm codes, key safes, when the
property is empty, bank or card details (the notes field says so), and no
health information about the people living there (the household question asks
only whether children or animals are present). Nothing is priced on the page;
“From £…” appears only if the owner sets a starting price — the demo sets none.

**Honesty for this trade.** No fear-based copy (no disease or scare words —
`tests/pages.spec.ts` sweeps the main pages for them), no graphic photographs,
no “guaranteed eradication”, no results in a set time, no health or safety
claims about treatments (they are described in general terms: chosen and
placed with children and pets in mind, explained in writing), no 24/7 or
emergency promise (the quote page, Contact and the FAQ say the form is not an
emergency line and to call 999 for a severe reaction to a sting), no invented
BPCA membership, qualifications or insurance (CUSTOMIZE.md tells the owner
where to add real ones). Honeybees → a beekeeper; bumblebees → left alone;
bats → protected, never removed or excluded, the National Bat Helpline;
nesting birds → protected, proofing waits.

## Creative direction

**A naturalist's field guide.** The site reads like a well-made book you would
keep by the back door: a title page, numbered plates, an identification key,
herbarium sheets, field notes. Three directions were explored
(`concepts/pest-control-company-field-key/`); this is A. B (the Case File, a
calm clinic's index tabs and checklist) was set aside as cold and clinical
and overlapping LIMNER's and the cleaning starter's checklists; C (the Quiet
House, a dolls'-house cutaway) overlapped the roofing section drawing and
drew a pest in every room — the fear framing the brief forbids.

### The signature: the Field Key

`src/components/FieldKey.tsx`, data in `src/site/fieldKey.ts`. Five numbered
couplets, as in a dichotomous identification key, written in the visitor's
words: “Sounds in the loft or walls, droppings, or gnaw marks”, “Brown and
slightly fuzzy, hanging together in a cluster”. Each lead points onward —
“go to 3”, or “plate IV” — on a printed key's dotted leader. Beside them,
**the index of fourteen plates narrows with every answer** (14 → 3 → 1; the
ruled-out plates fade and are struck through) until one plate is left:

- the plate number, a verdict (“Something we deal with”, “Not one for us”,
  “Best left alone”), the common name, the Latin name in italic, a circular
  specimen vignette (or the Latin name set in type), the owner's note
  (dashboard → Website → The Field Key), “Meanwhile” tips, and “A guide, not a
  diagnosis”;
- for the ten plates the business handles, **“Ask about house mice”** opens
  the request form with the service and the visitor's answers already chosen
  (`/quote/?service=rodents&rodent_signs=sounds,droppings` — only keys in
  `PREFILL_KEYS` and options that exist are applied);
- for honeybees, bumblebees and bats there is **no booking button**, only who
  to contact instead (BBKA swarm collectors, the Bumblebee Conservation Trust,
  the Bat Conservation Trust); nesting birds get a proofing survey planned for
  when the nest is no longer in use.

Answering moves focus to the next question (or the plate's name), the trail of
answers can be changed one by one, and everything is buttons — the keyboard
reaches every lead. The first render is the same at build time and in the
browser (couplet 1), so hydration is exact. Without JavaScript the whole key is
printed: every couplet with “go to” links, then all fourteen plates.

### Composition (home page)

1. Masthead on oat over a double rule: the hawthorn sprig (a lobed leaf and two
   haws) and the name in Literata; small-capital descriptor; nav; the pill CTA.
2. The title page: eyebrow, a tall Literata headline with its italic second
   half in the accent, the introduction, the actions; the frontispiece — the
   photograph in an oval vignette with a hairline and a ring, captioned in
   italic like an engraved plate.
3. The Field Key on ruled vellum (notebook lines).
4. What we deal with: seven services as herbarium sheets — “No. 01”, the
   photograph mounted with four paper photo corners, the name, a specimen
   label with the pricing note. (On phones each sheet becomes a row.)
5. Property types on the hedgerow-dark band: a., b., c. — homes, rented homes,
   food and business premises, and what changes for each.
6. Honest notes: “Not every visitor is a pest.” A bumblebee in an organic oval
   and a honeybee in a circle; bees, bats and nesting birds said plainly, with
   links to the BBKA and the Bat Conservation Trust.
7. How a visit works as a field notebook: numbered entries beside a margin line.
8. Field notes (three examples), the areas line, the dark closing band.

### Type

- **Literata** (variable: weight and optical size, roman and italic) —
  headlines (weight 380, optical size follows the size), names, Latin names,
  couplet numbers and lead codes in italic.
- **DM Sans** (variable weight) — text; small capitals tracked at 0.14em for
  plate labels, eyebrows and specimen labels.
- Self-hosted (`@fontsource-variable`, pinned 5.3.0). Metric-matched fallbacks
  measured with `scripts/measure-fonts.mjs` (Chromium, 2026-11-28): Georgia
  103.5 % (roman) and 96.8 % (italic) for Literata, Arial 104.3 % (regular)
  and 100.5 % (bold) for DM Sans. `tests/fonts.spec.ts` checks that a late
  font does not re-wrap the hero at 1440 and 390 px.

### Colour

| Token | Value | Use | Contrast |
|---|---|---|---|
| oat | `#efe9dd` | page ground | — |
| vellum | `#f8f4ec` | the Field Key band, sheets | — |
| rook | `#1e211c` | text, rules | 13.5:1 on oat |
| moss | `#53574c` | secondary text | 6.1:1 on oat, 5.5:1 on lichen |
| lichen | `#dfe0d0` | specimen grounds, answer notes | — |
| night | `#23271f` | dark bands | — |
| mist / sage / berry | `#e6e1d3` / `#b9bfa6` / `#d9a08f` | text on night | 11.6 / 8.0 / 6.8:1 |
| ivy (fixed) | `#2c5a3f` | “Not one for us” / “Best left alone” verdicts | 6.6:1 on oat |
| accent (owner) | Haw berry `#8b2a2c` (default), Sloe `#33406b`, Ivy `#2c5a3f`, Walnut `#6b4626`, Slate `#33505d` | buttons, links, italic accents, lead codes | each ≥ 6.5:1 on oat and ≥ 7.9:1 on white, with vellum text on it |

No red-alert colour, no warning stripes, no hazard yellow: the error red of the
form is used only for form errors.

### Components and states

- Buttons: pills (accent, quiet outline, light on dark); links with a serif
  arrow (↗ for other organisations). Every target is at least 44 px.
- Frames: oval vignette (frontispiece, areas), circular plate vignettes and
  service-page entries, mounts with paper photo corners (sheets, the service
  page), a 12 px white mat with a hairline (field notes, About).
- Double-ruled boxes (a 1 px border with a 1 px outline 4 px outside) for the
  plate, the index of plates, the form card and “Included”.
- Form: five steps numbered in circles on a dotted line, like couplets
  (The problem · The property · Where and when · Your details · Check and
  send). Questions are split by key (`ROOM_KEYS`, `WHEN_KEYS` in
  `QuoteForm.tsx`). Calm `ANSWER_NOTES` under “possibly bees” and “a nest
  with eggs or chicks”. Errors are listed, linked and focused; the review
  groups the answers with “Change” per step; the receipt is honest about demo
  mode and says what is not for us.
- Motion: the plate settling in, the index fading, sheets lifting, link
  arrows — all off with `prefers-reduced-motion`.

## Pages

Home, Services (a numbered list of entries with circular vignettes), each
service (mounted photograph, Included box, field notes, other services),
Projects (“Field notes”, filter by service), each project (a field note: the
photograph on a mat, the italic first paragraph, the details), About (the
feathers photograph, principles a. b. c.), Service areas (an oval of the
terrace beside the table), Contact (with “Not for emergencies”), Request a
visit, Privacy, 404 — each with one `h1`.
