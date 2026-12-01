import { useState } from 'react';
import { useHref, useMounted, useSite } from '../site/context';
import { flag, image, imagePairs, list, monthLabel, paragraphs, servicePlate, splitDescription, text } from '../site/model';
import { BundledPicture, MediaPicture } from '../components/Picture';
import { BeforeAfter, ClosingBand, Faq, PageHead, Process, ProjectMeta, ProjectTile, ServiceImage, ServiceIndex, priceOf } from '../components/Blocks';
import { Hero } from '../components/Hero';
import { FieldKey } from '../components/FieldKey';
import { telHref } from '../components/Layout';

// ---- Home -------------------------------------------------------------------

/** Who we work for: three (or four) columns on the dark band, each a ruled entry. */
function Properties() {
  const { data } = useSite();
  const v = data.values;
  const items = list<{ title?: string; body?: string }>(v, 'home.properties').filter((p) => (p.title ?? '').trim());
  if (!items.length) return null;
  return (
    <section className="section properties" aria-labelledby="properties-title">
      <div className="properties-inner">
        <p className="eyebrow eyebrow--dark">Property types</p>
        <h2 id="properties-title" className="display section-title">
          {text(v, 'home.propertiesTitle') || 'Homes, rented homes and businesses'}
        </h2>
        <ul className={`properties-list properties-list--${items.length}`}>
          {items.map((p, i) => (
            <li key={i}>
              <span className="properties-no" aria-hidden="true">
                {String.fromCharCode(97 + i)}.
              </span>
              <h3>{p.title}</h3>
              {p.body ? <p>{p.body}</p> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Not every visitor is a pest: honeybees, bumblebees, bats, nesting birds — said plainly. */
function Wildlife() {
  const { data } = useSite();
  const v = data.values;
  const body = paragraphs(text(v, 'home.wildlifeBody'));
  if (!text(v, 'home.wildlifeTitle') && !body.length) return null;
  return (
    <section className="section wildlife" aria-labelledby="wildlife-title">
      <div className="wildlife-photos" aria-hidden="true">
        <BundledPicture id="bumblebee" sizes="(min-width: 64em) 26vw, 60vw" className="wildlife-photo wildlife-photo--a" alt="" />
        <BundledPicture id="honeybee" sizes="(min-width: 64em) 18vw, 40vw" className="wildlife-photo wildlife-photo--b" alt="" />
      </div>
      <div className="wildlife-text">
        <p className="eyebrow">Honest notes</p>
        <h2 id="wildlife-title" className="display section-title">
          {text(v, 'home.wildlifeTitle') || 'Not every visitor is a pest.'}
        </h2>
        {body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <ul className="wildlife-links">
          <li>
            <a className="link-arrow link-arrow--out" href="https://www.bbka.org.uk/find-a-local-swarm-collector" rel="noopener">
              Honeybee swarm collectors (BBKA)
            </a>
          </li>
          <li>
            <a className="link-arrow link-arrow--out" href="https://www.bats.org.uk/" rel="noopener">
              National Bat Helpline (Bat Conservation Trust)
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function HomePage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const featured = data.projects.filter((p) => p.featured);
  const work = (featured.length ? featured : data.projects).slice(0, 3);
  return (
    <>
      <Hero />
      {flag(v, 'key.show') ? <FieldKey /> : null}
      <section className="section sheets-section" aria-labelledby="services-title">
        <div className="section-head section-head--split">
          <h2 id="services-title" className="display section-title">
            {text(v, 'home.servicesTitle') || 'What we deal with'}
          </h2>
          {text(v, 'home.servicesIntro') ? <p className="section-intro">{text(v, 'home.servicesIntro')}</p> : null}
        </div>
        <ServiceIndex services={data.services} />
      </section>
      <Properties />
      <Wildlife />
      <Process />
      {work.length ? (
        <section className="section" aria-labelledby="work-title">
          <div className="section-head section-head--split">
            <h2 id="work-title" className="display section-title">
              {text(v, 'home.workTitle') || 'Field notes'}
            </h2>
            {text(v, 'home.workIntro') ? <p className="section-intro">{text(v, 'home.workIntro')}</p> : null}
          </div>
          <div className={`notes-grid notes-grid--${work.length}`}>
            {work.map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i} large={i === 0} sizes={i === 0 ? '(min-width: 64em) 44vw, 100vw' : '(min-width: 64em) 26vw, 100vw'} />
            ))}
          </div>
          {data.projects.length > work.length ? (
            <p className="section-more">
              <a className="link-arrow" href={href('/projects/')}>
                All field notes
              </a>
            </p>
          ) : null}
        </section>
      ) : null}
      {data.areas.length ? (
        <section className="section areas-strip" aria-labelledby="areas-strip-title">
          <h2 id="areas-strip-title" className="eyebrow">
            {text(v, 'areas.title') || 'Where we work'}
          </h2>
          <p className="areas-strip-list">{data.areas.map((a) => a.name).join(' · ')}</p>
          <a className="link-arrow" href={href('/areas/')}>
            Service areas
          </a>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- Services ---------------------------------------------------------------

function ServiceEntry({ index }: { index: number }) {
  const { data } = useSite();
  const href = useHref();
  const service = data.services[index]!;
  const price = priceOf(service, data.business);
  return (
    <article className="entry">
      <div className="entry-plate">
        <span className="entry-plate-no">{servicePlate(service.slug, data.services)}</span>
        <ServiceImage service={service} sizes="(min-width: 64em) 300px, 100vw" className="entry-image" alt="" />
      </div>
      <div className="entry-text">
        <h2 className="display entry-title">
          <a href={href(`/services/${service.slug}/`)}>{service.name}</a>
        </h2>
        {service.summary ? <p className="entry-summary">{service.summary}</p> : null}
        <dl className="spec">
          {price ? (
            <div>
              <dt>Price</dt>
              <dd>{price}</dd>
            </div>
          ) : null}
          {service.priceNote ? (
            <div>
              <dt>Pricing</dt>
              <dd>{service.priceNote}</dd>
            </div>
          ) : null}
        </dl>
        <a className="link-arrow" href={href(`/services/${service.slug}/`)}>
          About {service.name.toLowerCase()}
        </a>
      </div>
    </article>
  );
}

export function ServicesPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow={text(data.values, 'brand.descriptor')} title="Services" intro={text(data.values, 'home.servicesIntro')} />
      <div className="entries">
        {data.services.map((s, i) => (
          <ServiceEntry key={s.slug} index={i} />
        ))}
        {!data.services.length ? <p className="empty">Services will appear here once they are published.</p> : null}
      </div>
      <Process />
      <ClosingBand />
    </>
  );
}

export function ServicePage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const service = data.services.find((s) => s.slug === slug);
  if (!service) return <NotFoundPage />;
  const price = priceOf(service, data.business);
  const { prose, included } = splitDescription(service.description);
  const related = data.projects.filter((p) => p.services.some((s) => s.slug === slug)).slice(0, 4);
  const others = data.services.filter((s) => s.slug !== slug);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/services/')}>Services</a>
          </li>
          <li aria-current="page">{service.name}</li>
        </ol>
      </nav>
      <section className="service-hero" aria-labelledby="service-title">
        <div className="service-hero-text">
          <p className="eyebrow">{servicePlate(service.slug, data.services)} · Services</p>
          <h1 id="service-title" className="display page-title">
            {service.name}
          </h1>
          {service.summary ? <p className="page-intro">{service.summary}</p> : null}
          <dl className="spec spec--large">
            {price ? (
              <div>
                <dt>Price</dt>
                <dd>{price}</dd>
              </div>
            ) : null}
            {service.priceNote ? (
              <div>
                <dt>Pricing</dt>
                <dd>{service.priceNote}</dd>
              </div>
            ) : null}
          </dl>
          <a className="button button--accent button--large" href={href(`/quote/?service=${encodeURIComponent(service.slug)}`)}>
            Ask about {service.name.toLowerCase()}
          </a>
        </div>
        <div className="service-hero-mount">
          <span className="mount mount--large">
            <ServiceImage service={service} sizes="(min-width: 82em) 420px, (min-width: 48em) 36vw, 80vw" priority className="mount-image" />
            <span className="corner corner--tl" aria-hidden="true" />
            <span className="corner corner--tr" aria-hidden="true" />
            <span className="corner corner--bl" aria-hidden="true" />
            <span className="corner corner--br" aria-hidden="true" />
          </span>
        </div>
      </section>
      {prose.length || included.length ? (
        <section className="section service-body" aria-label={`About ${service.name.toLowerCase()}`}>
          <div className="prose">
            {prose.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          {included.length ? (
            <div className="included">
              <h2 className="eyebrow">Included</h2>
              <ul>
                {included.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}
      {related.length ? (
        <section className="section" aria-labelledby="related-title">
          <div className="section-head">
            <h2 id="related-title" className="display section-title">
              Field notes: {service.name.toLowerCase()}
            </h2>
          </div>
          <div className="notes-grid notes-grid--page">
            {related.map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i} sizes="(min-width: 64em) 30vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}
      {others.length ? (
        <section className="section" aria-labelledby="others-title">
          <div className="section-head">
            <h2 id="others-title" className="display section-title">
              Other services
            </h2>
          </div>
          <ServiceIndex services={others} />
        </section>
      ) : null}
      <ClosingBand service={service.slug} />
    </>
  );
}

// ---- Projects ---------------------------------------------------------------

export function ProjectsPage() {
  const { data } = useSite();
  const mounted = useMounted();
  const [filter, setFilter] = useState<string | null>(null);
  const used = data.services.filter((s) => data.projects.some((p) => p.services.some((ps) => ps.slug === s.slug)));
  const shown = filter ? data.projects.filter((p) => p.services.some((s) => s.slug === filter)) : data.projects;
  return (
    <>
      <PageHead eyebrow="Projects" title={text(data.values, 'home.workTitle') || 'Field notes'} intro={text(data.values, 'home.workIntro')} />
      {mounted && used.length > 1 ? (
        <div className="filters" role="group" aria-label="Show projects by service">
          <button type="button" className="chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>
            All
          </button>
          {used.map((s) => (
            <button key={s.slug} type="button" className="chip" aria-pressed={filter === s.slug} onClick={() => setFilter(s.slug)}>
              {s.name}
            </button>
          ))}
        </div>
      ) : null}
      <p className="visually-hidden" role="status">
        {mounted ? `${shown.length} ${shown.length === 1 ? 'project' : 'projects'} shown` : ''}
      </p>
      {shown.length ? (
        <div className="notes-grid notes-grid--page">
          {shown.map((p) => (
            <ProjectTile key={p.slug} project={p} index={data.projects.indexOf(p)} sizes="(min-width: 64em) 30vw, (min-width: 40em) 46vw, 100vw" headingLevel={2} />
          ))}
        </div>
      ) : (
        <p className="empty">Projects will appear here once they are published.</p>
      )}
      <ClosingBand />
    </>
  );
}

export function ProjectPage({ slug }: { slug: string }) {
  const { data } = useSite();
  const href = useHref();
  const project = data.project && data.project.slug === slug ? data.project : null;
  const summary = data.projects.find((p) => p.slug === slug);
  if (!project) {
    // Published after the last build and still loading — or not published at all.
    return summary ? <LoadingPage /> : <NotFoundPage />;
  }
  const { pairs, others } = imagePairs(project.images);
  const cover = pairs[0]?.after ?? others[0] ?? null;
  const gallery = pairs.length ? others : others.slice(1);
  const month = monthLabel(project.completedMonth, data.business.locale);
  const more = data.projects.filter((p) => p.slug !== slug).slice(0, 3);
  return (
    <>
      <nav className="crumbs" aria-label="Breadcrumb">
        <ol>
          <li>
            <a href={href('/projects/')}>Projects</a>
          </li>
          <li aria-current="page">{project.title}</li>
        </ol>
      </nav>
      <article className="field-note">
        <PageHead eyebrow="Field note" title={project.title} intro={project.summary ?? undefined}>
          {data.mode !== 'live' ? <p className="demo-note">Demonstration project — stock photographs, not this business's own work.</p> : null}
        </PageHead>
        <div className="field-note-grid">
          {cover ? (
            <div className="field-note-photo">
              <MediaPicture image={cover} sizes="(min-width: 64em) 52vw, 100vw" priority className="project-cover" />
            </div>
          ) : null}
          <div className="field-note-text">
            <div className="prose">
              {paragraphs(project.story ?? '').map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
            <dl className="spec spec--column">
              {project.place ? (
                <div>
                  <dt>Place</dt>
                  <dd>{project.place}</dd>
                </div>
              ) : null}
              {month ? (
                <div>
                  <dt>Completed</dt>
                  <dd>{month}</dd>
                </div>
              ) : null}
              {project.services.length ? (
                <div>
                  <dt>Services</dt>
                  <dd>
                    <ul className="plain-list">
                      {project.services.map((s) => (
                        <li key={s.slug}>
                          <a href={href(`/services/${s.slug}/`)}>{s.name}</a>
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ) : null}
            </dl>
          </div>
        </div>
      </article>
      {pairs.length ? (
        <section className="section" aria-labelledby="before-after-title">
          <div className="section-head">
            <h2 id="before-after-title" className="display section-title">
              Before and after
            </h2>
          </div>
          {pairs.map((pair, i) => (
            <BeforeAfter key={i} before={pair.before} after={pair.after} sizes="(min-width: 80em) 1200px, 100vw" />
          ))}
        </section>
      ) : null}
      {gallery.length ? (
        <section className="section" aria-label="More photographs">
          <div className="gallery">
            {gallery.map((img, i) => (
              <MediaPicture key={i} image={img} sizes="(min-width: 64em) 44vw, 100vw" className="gallery-image" />
            ))}
          </div>
        </section>
      ) : null}
      {more.length ? (
        <section className="section" aria-labelledby="more-title">
          <div className="section-head">
            <h2 id="more-title" className="display section-title">
              More field notes
            </h2>
          </div>
          <div className="notes-grid notes-grid--page">
            {more.map((p) => (
              <ProjectTile key={p.slug} project={p} index={data.projects.indexOf(p)} sizes="(min-width: 64em) 30vw, 100vw" />
            ))}
          </div>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

// ---- About, areas, contact, privacy -----------------------------------------

export function AboutPage() {
  const { data } = useSite();
  const v = data.values;
  const own = image(v, 'about.image');
  const principles = list<{ title?: string; body?: string }>(v, 'about.principles').filter((p) => (p.title ?? '').trim());
  return (
    <>
      <PageHead eyebrow="About" title={text(v, 'about.title')} intro={text(v, 'about.intro')} />
      <section className="section about-body" aria-label="About the business">
        <div className="about-photo">
          {own ? <MediaPicture image={own} sizes="(min-width: 64em) 40vw, 100vw" className="about-image" /> : <BundledPicture id="feathers" sizes="(min-width: 64em) 40vw, 100vw" className="about-image" />}
        </div>
        <div className="prose prose--lead">
          {paragraphs(text(v, 'about.body')).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </section>
      {principles.length ? (
        <section className="section" aria-labelledby="principles-title">
          <div className="section-head">
            <h2 id="principles-title" className="display section-title">
              How we work
            </h2>
          </div>
          <ol className="principles">
            {principles.map((p, i) => (
              <li key={i}>
                <span className="principles-no" aria-hidden="true">
                  {String.fromCharCode(97 + i)}.
                </span>
                <h3>{p.title}</h3>
                {p.body ? <p>{p.body}</p> : null}
              </li>
            ))}
          </ol>
        </section>
      ) : null}
      <ClosingBand />
    </>
  );
}

export function AreasPage() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'areas.image');
  return (
    <>
      <PageHead eyebrow="Service areas" title={text(v, 'areas.title') || 'Where we work'} intro={text(v, 'areas.intro')} />
      <section className="section areas-layout" aria-labelledby="area-list-title">
        <div className="areas-photo">
          {own ? <MediaPicture image={own} sizes="(min-width: 64em) 36vw, 100vw" priority className="areas-image" /> : <BundledPicture id="terrace" sizes="(min-width: 64em) 36vw, 100vw" priority className="areas-image" />}
        </div>
        <div>
          <h2 id="area-list-title" className="display section-title">
            Areas
          </h2>
          {data.areas.length ? (
            <table className="area-table">
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Postcodes</th>
                </tr>
              </thead>
              <tbody>
                {data.areas.map((a) => (
                  <tr key={a.name}>
                    <th scope="row">{a.name}</th>
                    <td>{a.postcodePrefixes.length ? a.postcodePrefixes.join(', ') : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="empty">Ask us whether we work in your area.</p>
          )}
          <p className="section-more">
            <a className="link-arrow" href={href('/quote/')}>
              Not listed? Ask anyway
            </a>
          </p>
        </div>
      </section>
      <ClosingBand />
    </>
  );
}

export function ContactPage() {
  const { data } = useSite();
  const href = useHref();
  const b = data.business;
  const hours = text(data.values, 'contact.hours');
  return (
    <>
      <PageHead eyebrow="Contact" title="Get in touch" intro={text(data.values, 'contact.intro')} />
      <section className="section contact-grid" aria-label="Ways to reach us">
        <div className="contact-form-card">
          <h2 className="display contact-card-title">Request a visit</h2>
          <p>A few questions about what you have noticed and how to reach you. It is not a booking — you decide once you have our proposal and price.</p>
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(data.values, 'home.primaryCta') || 'Request a visit'}
          </a>
        </div>
        <dl className="spec spec--column contact-details">
          {b.phone ? (
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={telHref(b.phone)}>{b.phone}</a>
              </dd>
            </div>
          ) : null}
          {b.email ? (
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${b.email}`}>{b.email}</a>
              </dd>
            </div>
          ) : null}
          {b.messagingUrl ? (
            <div>
              <dt>Message</dt>
              <dd>
                <a href={b.messagingUrl} rel="noopener">
                  Send a message
                </a>
              </dd>
            </div>
          ) : null}
          {b.address ? (
            <div>
              <dt>Address</dt>
              <dd>{b.address}</dd>
            </div>
          ) : null}
          {hours ? (
            <div>
              <dt>Hours</dt>
              <dd>{hours}</dd>
            </div>
          ) : null}
          <div>
            <dt>Not for emergencies</dt>
            <dd>The form and inbox are not watched around the clock. If someone is having a severe reaction to a sting, call 999.</dd>
          </div>
        </dl>
      </section>
      <Faq />
    </>
  );
}

export function PrivacyPage() {
  const { data } = useSite();
  return (
    <>
      <PageHead eyebrow="Privacy" title="Privacy and your request" />
      <section className="section narrow prose" aria-label="Privacy">
        {data.mode !== 'live' ? <p className="demo-note">This is a demonstration website: requests sent here are not sent to anyone, and nothing leaves your browser.</p> : null}
        {paragraphs(text(data.values, 'privacy.body')).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>
    </>
  );
}

export function NotFoundPage() {
  const { data } = useSite();
  const href = useHref();
  return (
    <>
      <PageHead eyebrow="404" title="Page not found" intro="The page may have moved, or the address may have a typing mistake." />
      <section className="section narrow" aria-label="Where to go next">
        <ul className="plain-list link-list">
          <li>
            <a className="link-arrow" href={href('/')}>
              Home
            </a>
          </li>
          <li>
            <a className="link-arrow" href={href('/services/')}>
              Services
            </a>
          </li>
          {data.projects.length ? (
            <li>
              <a className="link-arrow" href={href('/projects/')}>
                Projects
              </a>
            </li>
          ) : null}
          <li>
            <a className="link-arrow" href={href('/contact/')}>
              Contact
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}

export function LoadingPage() {
  return (
    <section className="section narrow loading" aria-busy="true">
      <p role="status">Loading…</p>
    </section>
  );
}
