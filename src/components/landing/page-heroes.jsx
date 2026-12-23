import Link from "next/link";
import Icon from "./icon";

function Actions({ ctas, dark = false, center = false }) {
  return (
    <div className={`hero-actions reveal${center ? " center" : ""}`} style={{ "--d": ".24s" }}>
      {ctas.map((c) => (
        <Link
          key={c.href + c.label}
          className={`btn ${
            c.solid ? (dark ? "light" : "primary") : dark ? "outline-light" : "secondary"
          }`}
          href={c.href}
        >
          {c.label} {c.solid && <Icon name="arrow" />}
        </Link>
      ))}
    </div>
  );
}

/* ---------- How it works: a row of steps that light up one after another ---------- */
const stages = [
  ["inbox", "Enquiry"],
  ["bell", "Follow-up"],
  ["calendar", "Demo"],
  ["card", "Payment"],
  ["receipt", "Enrolment"],
  ["book", "Learning"],
];

export function JourneyHero({ eyebrow, title, text, ctas }) {
  return (
    <section className="jh">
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
        <Actions ctas={ctas} center />
        <ol className="jh-steps reveal" style={{ "--d": ".3s" }} aria-hidden="true">
          {stages.map(([icon, label], i) => (
            <li key={label} style={{ "--i": i }}>
              <i>
                <Icon name={icon} />
              </i>
              {label}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Ownership: dark header with an "ownership card" ---------- */
const deed = [
  ["Software", "Yours"],
  ["Brand & domain", "Yours"],
  ["Student data", "Under your control"],
  ["Monthly licence", "None"],
];

export function OwnHero({ eyebrow, title, text, ctas }) {
  return (
    <section className="oh">
      <div className="glow g1" aria-hidden="true" />
      <div className="wrap oh-grid">
        <div>
          <div className="pill reveal">
            <span /> {eyebrow}
          </div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>
            {title}
          </h1>
          <p className="lead reveal" style={{ "--d": ".16s" }}>
            {text}
          </p>
          <Actions ctas={ctas} dark />
        </div>
        <div className="oh-card reveal zoom" style={{ "--d": ".2s" }} aria-hidden="true">
          <div className="oh-head">
            <img src="/assets/mark.svg" alt="" width="40" height="40" />
            <div>
              <strong>Coachfyx platform</strong>
              <small>Ownership summary</small>
            </div>
          </div>
          <ul>
            {deed.map(([k, v]) => (
              <li key={k}>
                <span>{k}</span>
                <b>
                  <Icon name="check" /> {v}
                </b>
              </li>
            ))}
          </ul>
          <span className="oh-stamp">Owned</span>
        </div>
      </div>
    </section>
  );
}

/* ---------- Pricing: monthly bills scroll away, one-time price on top ---------- */
export function PriceHero({ eyebrow, title, text, ctas }) {
  const bills = ["Monthly subscription", "Renewal fee", "Per-seat charge", "Annual increase"];
  return (
    <section className="ph">
      <div className="wrap ph-grid">
        <div>
          <div className="pill reveal">
            <span /> {eyebrow}
          </div>
          <h1 className="reveal" style={{ "--d": ".08s" }}>
            {title}
          </h1>
          <p className="lead reveal" style={{ "--d": ".16s" }}>
            {text}
          </p>
          <Actions ctas={ctas} />
        </div>
        <div className="ph-visual reveal zoom" style={{ "--d": ".2s" }} aria-hidden="true">
          <div className="ph-bills">
            <div className="ph-roll">
              {[...bills, ...bills].map((b, i) => (
                <div className="ph-bill" key={b + i}>
                  <span>{b}</span>
                  <em>every month</em>
                </div>
              ))}
            </div>
          </div>
          <div className="ph-tag">
            <small>Coachfyx platform</small>
            <b>One-time</b>
            <span>
              <Icon name="check" /> No monthly bills
            </span>
            <span>
              <Icon name="check" /> Yours to own
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
