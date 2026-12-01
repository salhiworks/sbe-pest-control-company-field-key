import type { ReactNode } from 'react';
import { useHref, useSite } from '../site/context';
import { image, text } from '../site/model';
import { BundledPicture, MediaPicture } from './Picture';

/** "Calm, careful — *starting here.*" → the words between asterisks in italic. */
export function withItalics(value: string): ReactNode[] {
  return value.split(/(\*[^*]+\*)/g).filter(Boolean).map((part, i) => (part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : part));
}

/**
 * The title page: a tall serif headline set like the opening of a field
 * guide, and the frontispiece — a photograph in an oval vignette with its
 * plate caption.
 */
export function Hero() {
  const { data } = useSite();
  const href = useHref();
  const v = data.values;
  const own = image(v, 'home.heroImage');
  const eyebrow = text(v, 'home.eyebrow');
  const secondary = text(v, 'home.secondaryLabel');
  const secondaryLink = text(v, 'home.secondaryLink') || '#field-key';
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        {eyebrow ? <p className="eyebrow hero-eyebrow">{eyebrow}</p> : null}
        <h1 id="hero-title" className="display hero-title">
          {withItalics(text(v, 'home.headline'))}
        </h1>
        {text(v, 'home.intro') ? <p className="hero-intro">{text(v, 'home.intro')}</p> : null}
        <div className="hero-actions">
          <a className="button button--accent button--large" href={href('/quote/')}>
            {text(v, 'home.primaryCta') || 'Request a visit'}
          </a>
          {secondary ? (
            <a className="link-arrow hero-secondary" href={secondaryLink.startsWith('#') ? secondaryLink : href(secondaryLink)}>
              {secondary}
            </a>
          ) : null}
        </div>
      </div>
      <figure className="hero-plate">
        <div className="arch">
          {own ? <MediaPicture image={own} sizes="(min-width: 64em) 34vw, (min-width: 40em) 60vw, 88vw" priority /> : <BundledPicture id="hero-house" sizes="(min-width: 64em) 34vw, (min-width: 40em) 60vw, 88vw" priority />}
        </div>
        <figcaption className="plate-caption">
          <span className="plate-no">Frontispiece</span> {own ? own.alt || data.business.name : 'Brick, ivy and two chimneys — a demonstration photograph.'}
        </figcaption>
      </figure>
    </section>
  );
}
