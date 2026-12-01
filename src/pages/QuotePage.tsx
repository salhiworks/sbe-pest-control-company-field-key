import { useHref, useMounted, useSite } from '../site/context';
import { flag, text } from '../site/model';
import { Faq, PageHead } from '../components/Blocks';
import { telHref } from '../components/Layout';
import { QuoteForm, QuoteSkeleton } from '../quote/QuoteForm';

export function QuotePage() {
  const { data, env } = useSite();
  const href = useHref();
  const mounted = useMounted();
  const b = data.business;
  return (
    <>
      <PageHead eyebrow={text(data.values, 'home.primaryCta') || 'Request a visit'} title="Tell us what you have noticed" intro="What you have seen or heard, where, and the kind of property — about three minutes. Rough answers are fine: we look properly before anything is done." />
      <div className="quote-layout">
        <aside className="quote-aside" aria-label="About requesting a visit">
          <section>
            <h2 className="aside-title">A request, not a booking</h2>
            <p>Sending this form asks us to get in touch. Nothing is booked, and you are not agreeing to any visit, treatment or price.</p>
          </section>
          <section>
            <h2 className="aside-title">What happens next</h2>
            <ol className="next-steps">
              <li>We reply with a question or two, or to arrange a first visit.</li>
              <li>We look before we treat, and put what we propose and its price in writing.</li>
              <li>You decide. Nothing is booked unless you agree.</li>
            </ol>
          </section>
          {flag(data.values, 'key.show') ? (
            <section className="aside-key">
              <h2 className="aside-title">Not sure what it is?</h2>
              <p>The Field Key on the home page asks two short questions and suggests what it most likely is — and whether it is something for us at all.</p>
              <a className="link-arrow" href={href('/#field-key')}>
                Use the Field Key
              </a>
            </section>
          ) : null}
          <section className="aside-calm">
            <h2 className="aside-title">Not an emergency line</h2>
            <p>We read requests as soon as we can, but the form is not watched around the clock. If someone is having a severe reaction to a sting, call 999.</p>
          </section>
          {b.phone || b.email ? (
            <section>
              <h2 className="aside-title">Rather talk?</h2>
              <ul className="plain-list contact-alt">
                {b.phone ? (
                  <li>
                    <a href={telHref(b.phone)}>{b.phone}</a>
                  </li>
                ) : null}
                {b.email ? (
                  <li>
                    <a href={`mailto:${b.email}`}>{b.email}</a>
                  </li>
                ) : null}
              </ul>
            </section>
          ) : null}
        </aside>
        <div className="quote-main">
          {mounted && env.engine ? (
            <QuoteForm engine={env.engine} turnstileSiteKey={env.turnstileSiteKey ?? null} />
          ) : (
            <div className="quote-card" aria-busy="true">
              <QuoteSkeleton className="js-only" />
              <p className="js-only visually-hidden" role="status">
                Loading the form…
              </p>
              <div className="nojs-only">
                <p>The request form needs JavaScript, which is switched off in this browser.</p>
                {b.phone || b.email ? (
                  <p>
                    You can ask for a visit by {b.phone ? <a href={telHref(b.phone)}>phone ({b.phone})</a> : null}
                    {b.phone && b.email ? ' or ' : null}
                    {b.email ? <a href={`mailto:${b.email}`}>email ({b.email})</a> : null}.
                  </p>
                ) : null}
              </div>
            </div>
          )}
        </div>
      </div>
      <Faq headingId="quote-faq-title" />
    </>
  );
}
