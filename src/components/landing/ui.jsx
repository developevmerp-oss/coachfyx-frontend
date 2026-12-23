import Link from "next/link";
import Icon from "./icon";

export function SectionHead({ eyebrow, title, text, center, id }) {
  return (
    <div className={`section-head reveal${center ? " center" : ""}`} id={id}>
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, text, children }) {
  return (
    <section className="page-hero">
      <div className="blob b1" aria-hidden="true" />
      <div className="blob b2" aria-hidden="true" />
      <div className="wrap">
        <div className="pill reveal">
          <span /> {eyebrow}
        </div>
        <h1 className="reveal" style={{ "--d": ".08s" }}>
          {title}
        </h1>
        <p className="lead reveal" style={{ "--d": ".16s" }}>
          {text}
        </p>
        {children && (
          <div className="hero-actions center reveal" style={{ "--d": ".24s" }}>
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function Checks({ items }) {
  return (
    <ul className="check-list">
      {items.map((text) => (
        <li key={text}>
          <Icon name="check" />
          <span>{text}</span>
        </li>
      ))}
    </ul>
  );
}

// item = [icon, title, text, bullets?]
export function Card({ item, delay = 0 }) {
  const [icon, title, text, bullets] = item;
  return (
    <article className="card reveal" style={{ "--d": `${delay}s` }}>
      <div className="box-icon">
        <Icon name={icon} />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
      {bullets && <Checks items={bullets} />}
    </article>
  );
}

export function CtaBand({
  title = "Ready to run your teaching business on one platform?",
  text = "Book a free walkthrough and see how Coachfyx could fit the way you teach.",
  secondaryHref = "/pricing",
  secondaryLabel = "See pricing",
}) {
  return (
    <section className="section cta-section">
      <div className="wrap">
        <div className="cta reveal">
          <span className="orb o1" aria-hidden="true" />
          <span className="orb o2" aria-hidden="true" />
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="hero-actions center">
            <Link className="btn light" href="/contact">
              Book a free demo <Icon name="arrow" />
            </Link>
            {secondaryHref && (
              <Link className="btn outline-light" href={secondaryHref}>
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
