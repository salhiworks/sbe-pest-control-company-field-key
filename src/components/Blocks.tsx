import { useState, type ReactNode } from 'react';
import { currencyExponent, formatMoney, type Business, type ProjectImage, type ProjectSummary, type Service } from '@profitstudio/service-business-engine';
import { useHref, useMounted, useSite } from '../site/context';
import { coverImage, imagePairs, list, monthLabel, paragraphs, servicePlate, text } from '../site/model';
import type { PhotoId } from '../site/photos.generated';
import { BundledPicture, MediaPicture } from './Picture';

/** The bundled photograph for each of the seven default services (used until the owner uploads one). */
export const SERVICE_PHOTOS: Record<string, PhotoId> = {
  rodents: 'mouse',
  'wasp-nests': 'wasp',
  'bird-proofing': 'pigeons-roof',
  'crawling-insects': 'ant',
  'bed-bugs-and-fleas': 'bed',
  'moths-and-carpet-beetles': 'knitwear',
  'proofing-and-surveys': 'brick-window',
};

export function ServiceImage({ service, sizes, priority, className, alt }: { service: Service; sizes: string; priority?: boolean; className?: string; alt?: string }) {
  if (service.image) return <MediaPicture image={service.image} sizes={sizes} priority={priority} className={className} alt={alt} />;
  const bundled = SERVICE_PHOTOS[service.slug];
  return bundled ? <BundledPicture id={bundled} sizes={sizes} priority={priority} className={className} alt={alt} /> : <div className={`${className ?? ''} picture-blank`} aria-hidden="true" />;
}

/** "From £90", or null without a price or a currency. */
export function priceOf(service: Service, business: Business): string | null {
  if (service.startingPriceMinor === null || !business.currency) return null;
  const major = service.startingPriceMinor / 10 ** currencyExponent(business.currency);
  // A whole amount reads as "£90", not "£90.00"; anything else as the engine formats it.
  const label = Number.isInteger(major)
    ? new Intl.NumberFormat(business.locale || 'en-GB', { style: 'currency', currency: business.currency, maximumFractionDigits: 0 }).format(major)
    : formatMoney(service.startingPriceMinor, business.currency, business.locale);
  return `From ${label}`;
}

/**
 * A service as a herbarium sheet: the photograph mounted with four paper
 * corners, the plate number, the name, and a specimen label in the corner.
 */
function ServiceSheet({ service, headingLevel }: { service: Service; headingLevel: 2 | 3 }) {
  const { data } = useSite();
  const href = useHref();
  const price = priceOf(service, data.business);
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <li className="sheet">
      <a href={href(`/services/${service.slug}/`)} className="sheet-link">
        <span className="sheet-plate" aria-hidden="true">
          {servicePlate(service.slug, data.services)}
        </span>
        <span className="mount">
          <ServiceImage service={service} sizes="(min-width: 75em) 260px, (min-width: 40em) 40vw, 80vw" className="mount-image" alt="" />
          <span className="corner corner--tl" aria-hidden="true" />
          <span className="corner corner--tr" aria-hidden="true" />
          <span className="corner corner--bl" aria-hidden="true" />
          <span className="corner corner--br" aria-hidden="true" />
        </span>
        <Heading className="sheet-name">{service.name}</Heading>
        {service.summary ? <span className="sheet-summary">{service.summary}</span> : null}
        <span className="sheet-label">
          <span>{price ?? service.priceNote ?? 'Ask for a price'}</span>
        </span>
      </a>
    </li>
  );
}

export function ServiceIndex({ services, headingLevel = 3 }: { services: Service[]; headingLevel?: 2 | 3 }) {
  if (!services.length) return <p className="empty">Services will appear here once they are published.</p>;
  return (
    <ul className="sheets">
      {services.map((s) => (
        <ServiceSheet key={s.slug} service={s} headingLevel={headingLevel} />
      ))}
    </ul>
  );
}

export function ProjectMeta({ project }: { project: ProjectSummary }) {
  const { data } = useSite();
  const month = monthLabel(project.completedMonth, data.business.locale);
  const parts = [project.place, month].filter(Boolean);
  return parts.length ? <p className="meta">{parts.join(' · ')}</p> : null;
}

/** A project as a field-note card: the photograph, a ruled heading, the services in small capitals. */
export function ProjectTile({ project, sizes, large = false, headingLevel = 3, index }: { project: ProjectSummary; sizes: string; large?: boolean; headingLevel?: 2 | 3; index?: number }) {
  const { data } = useSite();
  const href = useHref();
  const cover = coverImage(project);
  const hasPair = imagePairs(project.images).pairs.length > 0;
  const Heading = headingLevel === 2 ? 'h2' : 'h3';
  return (
    <article className={`note-card${large ? ' note-card--large' : ''}`}>
      <a href={href(`/projects/${project.slug}/`)} className="note-card-link">
        <div className="note-card-image">
          {cover ? <MediaPicture image={cover} sizes={sizes} alt="" /> : <div className="picture-blank" aria-hidden="true" />}
          <span className="note-card-tags" aria-hidden="true">
            {hasPair ? <span className="tag">Before / after</span> : null}
            {data.mode !== 'live' ? <span className="tag tag--quiet">Example</span> : null}
          </span>
        </div>
        <span className="note-card-no" aria-hidden="true">
          {index !== undefined ? `Note ${String(index + 1).padStart(2, '0')}` : 'Field note'}
        </span>
        <Heading className="note-card-title">{project.title}</Heading>
      </a>
      {project.summary ? <p className="note-card-summary">{project.summary}</p> : null}
      <ProjectMeta project={project} />
      {project.services.length ? <p className="note-card-services">{project.services.map((s) => s.name).join(' · ')}</p> : null}
    </article>
  );
}

/**
 * Before and after, side by side as built. Once the page is interactive it
 * becomes one frame with a slider (a native range input: keyboard and
 * screen reader friendly). The bundled demo has none: an owner adds a genuine
 * pair in the dashboard.
 */
export function BeforeAfter({ before, after, sizes }: { before: ProjectImage; after: ProjectImage; sizes: string }) {
  const mounted = useMounted();
  const [split, setSplit] = useState(50);
  if (!mounted) {
    return (
      <div className="before-after before-after--static">
        <figure>
          <MediaPicture image={before} sizes={sizes} />
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <MediaPicture image={after} sizes={sizes} />
          <figcaption>After</figcaption>
        </figure>
      </div>
    );
  }
  return (
    <figure className="before-after before-after--slider" style={{ ['--split' as string]: `${split}%` }}>
      <div className="before-after-frame">
        <MediaPicture image={after} sizes={sizes} className="before-after-after" />
        <MediaPicture image={before} sizes={sizes} className="before-after-before" />
        <span className="before-after-label before-after-label--before" aria-hidden="true">
          Before
        </span>
        <span className="before-after-label before-after-label--after" aria-hidden="true">
          After
        </span>
        <span className="before-after-handle" aria-hidden="true" />
      </div>
      <label className="before-after-control">
        <span className="visually-hidden">Compare before and after: percentage of the before photo shown</span>
        <input type="range" min={0} max={100} step={1} value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-valuetext={`${split}% before, ${100 - split}% after`} />
      </label>
      <figcaption className="visually-hidden">
        Before: {before.alt}. After: {after.alt}.
      </figcaption>
    </figure>
  );
}

/** How a visit works, as numbered entries in a field notebook: a ruled margin, the step, the note. */
export function Process() {
  const { data } = useSite();
  const steps = list<{ title?: string; body?: string }>(data.values, 'process.steps').filter((s) => (s.title ?? '').trim());
  if (!steps.length) return null;
  return (
    <section className="section notebook" aria-labelledby="process-title">
      <div className="notebook-head">
        <p className="eyebrow">From a request to a visit</p>
        <h2 id="process-title" className="display section-title">
          {text(data.values, 'process.title') || 'How a visit works'}
        </h2>
      </div>
      <ol className="notebook-entries">
        {steps.map((s, i) => (
          <li key={i} className="notebook-entry">
            <span className="notebook-no" aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <h3>{s.title}</h3>
              {s.body ? <p>{s.body}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq({ headingId = 'faq-title' }: { headingId?: string }) {
  const { data } = useSite();
  const items = list<{ question?: string; answer?: string }>(data.values, 'faq.items').filter((q) => (q.question ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section faq" aria-labelledby={headingId}>
      <div className="section-head">
        <h2 id={headingId} className="display section-title">
          {text(data.values, 'faq.title') || 'Questions'}
        </h2>
      </div>
      <div className="faq-list">
        {items.map((q, i) => (
          <details key={i} className="faq-item">
            <summary>{q.question}</summary>
            {paragraphs(q.answer ?? '').map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </details>
        ))}
      </div>
    </section>
  );
}

export function ClosingBand({ title, body, service }: { title?: string; body?: string; service?: string }) {
  const { data } = useSite();
  const href = useHref();
  const heading = title ?? text(data.values, 'home.closingTitle');
  const text_ = body ?? text(data.values, 'home.closingBody');
  return (
    <section className="closing" aria-labelledby="closing-title">
      <div className="closing-inner">
        <h2 id="closing-title" className="display closing-title">
          {heading || 'Tell us what you have noticed.'}
        </h2>
        <div className="closing-side">
          {text_ ? <p>{text_}</p> : null}
          <a className="button button--light button--large" href={href(service ? `/quote/?service=${encodeURIComponent(service)}` : '/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Request a visit'}
          </a>
          {data.business.phone ? <p className="closing-phone">Or call {data.business.phone}</p> : null}
        </div>
      </div>
    </section>
  );
}

export function PageHead({ eyebrow, title, intro, children }: { eyebrow?: ReactNode; title: ReactNode; intro?: string; children?: ReactNode }) {
  return (
    <header className="page-head">
      {eyebrow ? <div className="eyebrow">{eyebrow}</div> : null}
      <h1 className="display page-title">{title}</h1>
      {intro ? <p className="page-intro">{intro}</p> : null}
      {children}
    </header>
  );
}
