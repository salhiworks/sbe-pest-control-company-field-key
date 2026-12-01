// The Field Key — the starter's signature (DESIGN.md). A visitor answers one
// or two numbered couplets, as in a naturalist's identification key, and the
// index of fourteen plates narrows with every answer until one plate is left:
// what it most likely is, what usually helps meanwhile, and either a request
// with the service and those answers already chosen, or — for honeybees,
// bumblebees, bats and nesting birds — who to contact instead.
//
// The first render is the same at build time and in the browser (couplet 1,
// nothing chosen), so the page hydrates exactly. Without JavaScript the whole
// key is printed instead, with "go to" links between couplets and plates.
import { useEffect, useRef, useState, type Ref } from 'react';
import { useHref, useSite } from '../site/context';
import { text } from '../site/model';
import { COUPLETS, OUTCOMES, coupletByN, outcomeById, reachable, requestHref, type Lead, type Outcome } from '../site/fieldKey';
import { PHOTOS, type PhotoId } from '../site/photos.generated';
import { BundledPicture } from './Picture';

interface Step {
  n: number;
  lead: Lead;
}

const VERDICT: Record<Outcome['verdict'], string> = {
  ours: 'Something we deal with',
  refer: 'Not one for us',
  leave: 'Best left alone',
};

const photoOf = (o: Outcome): PhotoId | null => (o.photo && o.photo in PHOTOS ? (o.photo as PhotoId) : null);
const leadTarget = (lead: Lead) => (typeof lead.to === 'number' ? `go to ${lead.to}` : `plate ${outcomeById(lead.to)?.plate ?? ''}`);

function PlateCard({ outcome, headingRef, idPrefix = 'plate' }: { outcome: Outcome; headingRef?: Ref<HTMLHeadingElement>; idPrefix?: string }) {
  const { data } = useSite();
  const href = useHref();
  const note = text(data.values, `key.${outcome.id}`) || outcome.note;
  const request = requestHref(outcome, data.services);
  const photo = photoOf(outcome);
  const service = outcome.request ? data.services.find((s) => s.slug === outcome.request!.service) : undefined;
  return (
    <article className={`plate plate--${outcome.verdict}`} aria-labelledby={`${idPrefix}-title-${outcome.id}`}>
      <div className="plate-top">
        <p className="plate-number">Plate {outcome.plate}</p>
        <p className={`verdict verdict--${outcome.verdict}`}>{VERDICT[outcome.verdict]}</p>
      </div>
      <div className="plate-body">
        <div className="plate-text">
          <h3 id={`${idPrefix}-title-${outcome.id}`} className="plate-name" ref={headingRef} tabIndex={-1}>
            {outcome.common}
          </h3>
          <p className="plate-latin">{outcome.latin}</p>
          <p className="plate-note">{note}</p>
        </div>
        {photo ? (
          <div className="plate-photo">
            <BundledPicture id={photo} sizes="(min-width: 64em) 220px, 40vw" alt="" />
          </div>
        ) : (
          <div className="plate-photo plate-photo--type" aria-hidden="true">
            <span>{outcome.latin.split(' · ')[0]}</span>
          </div>
        )}
      </div>
      <div className="plate-meanwhile">
        <h4>Meanwhile</h4>
        <ul>
          {outcome.meanwhile.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
      </div>
      <div className="plate-actions">
        {request ? (
          <a className="button button--accent" href={href(request)}>
            Ask about {outcome.common.toLowerCase()}
          </a>
        ) : null}
        {outcome.elsewhere ? (
          <a className="link-arrow link-arrow--out" href={outcome.elsewhere.href} rel="noopener">
            {outcome.elsewhere.label}
          </a>
        ) : null}
        {service ? (
          <a className="link-arrow" href={href(`/services/${service.slug}/`)}>
            {service.name}
          </a>
        ) : null}
        {!request && !outcome.elsewhere ? (
          <a className="button button--accent" href={href('/quote/')}>
            Ask us
          </a>
        ) : null}
      </div>
      <p className="plate-caveat">A guide, not a diagnosis: what it is is confirmed on the visit.</p>
    </article>
  );
}

/** The index of plates: every plate, the ones the answers so far rule out set back. */
function PlateIndex({ possible }: { possible: Set<string> }) {
  return (
    <div className="plate-index">
      <p className="plate-index-count" aria-live="polite">
        {possible.size === OUTCOMES.length ? `${OUTCOMES.length} plates in this key` : `${possible.size} of ${OUTCOMES.length} plates still possible`}
      </p>
      <ol className="plate-index-list">
        {OUTCOMES.map((o) => (
          <li key={o.id} className={possible.has(o.id) ? 'is-in' : 'is-out'}>
            <span className="plate-index-no">{o.plate}</span>
            <span className="plate-index-name">{o.common}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function LiveKey() {
  const [trail, setTrail] = useState<Step[]>([]);
  const focusRef = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const last = trail[trail.length - 1];
  const at = last ? last.lead.to : 1;
  const couplet = typeof at === 'number' ? coupletByN(at) : undefined;
  const outcome = typeof at === 'string' ? outcomeById(at) : undefined;
  const possible = new Set(outcome ? [outcome.id] : reachable(typeof at === 'number' ? at : 1));

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    focusRef.current?.focus({ preventScroll: true });
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const box = focusRef.current?.getBoundingClientRect();
    if (box && (box.top < 0 || box.bottom > innerHeight)) focusRef.current?.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
  }, [trail]);

  const choose = (n: number, lead: Lead) => {
    moved.current = true;
    setTrail([...trail, { n, lead }]);
  };
  const backTo = (index: number) => {
    moved.current = true;
    setTrail(trail.slice(0, index));
  };

  return (
    <div className="key-live" data-key-state={outcome ? outcome.id : `couplet-${couplet?.n ?? 1}`}>
      <div className="key-couplets">
        {trail.length ? (
          <ol className="key-trail" aria-label="Your answers so far">
            {trail.map((s, i) => (
              <li key={i}>
                <span className="key-trail-code">
                  {s.n}
                  {s.lead.letter}
                </span>
                <span className="key-trail-text">{s.lead.text}</span>
                <button type="button" className="link-button key-trail-change" onClick={() => backTo(i)}>
                  Change<span className="visually-hidden"> answer {s.n}{s.lead.letter}</span>
                </button>
              </li>
            ))}
          </ol>
        ) : null}
        {couplet ? (
          <div className="couplet">
            <h3 className="couplet-question" ref={focusRef} tabIndex={-1}>
              <span className="couplet-no" aria-hidden="true">
                {couplet.n}
              </span>
              <span className="visually-hidden">Question {trail.length + 1}: </span>
              {couplet.question}
            </h3>
            <ul className="leads" aria-label={couplet.question}>
              {couplet.leads.map((lead) => (
                <li key={lead.letter}>
                  <button type="button" className="lead" onClick={() => choose(couplet.n, lead)}>
                    <span className="lead-code" aria-hidden="true">
                      {couplet.n}
                      {lead.letter}
                    </span>
                    <span className="lead-text">{lead.text}</span>
                    <span className="lead-to" aria-hidden="true">
                      {leadTarget(lead)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="couplet couplet--done">
            <p className="couplet-done-text">The key ends at one plate. Change an answer above, or start again.</p>
            <button type="button" className="button button--quiet" onClick={() => backTo(0)}>
              Start again
            </button>
          </div>
        )}
      </div>
      <div className="key-plate">{outcome ? <PlateCard outcome={outcome} headingRef={focusRef} /> : <PlateIndex possible={possible} />}</div>
    </div>
  );
}

/** The whole key in print: what a visitor without JavaScript (and a search engine) reads. */
function PrintedKey() {
  return (
    <div className="key-printed">
      <ol className="printed-couplets">
        {COUPLETS.map((c) => (
          <li key={c.n} id={`couplet-${c.n}`}>
            <h3 className="couplet-question">
              <span className="couplet-no">{c.n}</span> {c.question}
            </h3>
            <ul className="printed-leads">
              {c.leads.map((lead) => (
                <li key={lead.letter}>
                  <span className="lead-code">
                    {c.n}
                    {lead.letter}
                  </span>{' '}
                  {lead.text} — <a href={typeof lead.to === 'number' ? `#couplet-${lead.to}` : `#plate-${lead.to}`}>{leadTarget(lead)}</a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <div className="printed-plates">
        {OUTCOMES.map((o) => (
          <div key={o.id} id={`plate-${o.id}`}>
            <PlateCard outcome={o} idPrefix="printed" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function FieldKey() {
  const { data } = useSite();
  const v = data.values;
  return (
    <section className="section key" id="field-key" aria-labelledby="key-title">
      <header className="key-head">
        <p className="eyebrow">The Field Key</p>
        <h2 id="key-title" className="display section-title key-title">
          {text(v, 'key.title') || 'Not sure what it is? Start here.'}
        </h2>
        {text(v, 'key.intro') ? <p className="section-intro">{text(v, 'key.intro')}</p> : null}
      </header>
      <LiveKey />
      <PrintedKey />
    </section>
  );
}
