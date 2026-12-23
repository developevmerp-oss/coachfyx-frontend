import Link from "next/link";
import Icon from "./icon";

// The header of every inner page: a calm, centred title with small icon chips
// floating around it. (The swinging pendulum is only on the home page.)
// chips = [[icon, label, left%, top%], ...]
export default function OrbitHero({
  eyebrow,
  title,
  text,
  ctas = [
    { href: "/contact", label: "Book a free demo", solid: true },
    { href: "/pricing", label: "See pricing" },
  ],
  chips = [],
}) {
  return (
    <section className="orbit">
      <span className="o-ring a" aria-hidden="true" />
      <span className="o-ring b" aria-hidden="true" />
      <span className="o-ring c" aria-hidden="true" />
      {chips.map(([icon, label, left, top], i) => (
        <span
          className="o-chip"
          key={label}
          style={{ left, top, "--i": i }}
          aria-hidden="true"
        >
          <i>
            <Icon name={icon} />
          </i>
          {label}
        </span>
      ))}
      <div className="wrap o-copy">
        <div className="pill reveal">
          <span /> {eyebrow}
        </div>
        <h1 className="reveal" style={{ "--d": ".08s" }}>
          {title}
        </h1>
        <p className="lead reveal" style={{ "--d": ".16s" }}>
          {text}
        </p>
        <div className="hero-actions center reveal" style={{ "--d": ".24s" }}>
          {ctas.map((c) => (
            <Link
              key={c.href + c.label}
              className={`btn ${c.solid ? "primary" : "secondary"}`}
              href={c.href}
            >
              {c.label} {c.solid && <Icon name="arrow" />}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// dark band of facts that sits under the hero
export function StatBand({ items }) {
  return (
    <section className="statband">
      <div className="wrap">
        <ul className="reveal">
          {items.map(([value, label]) => (
            <li key={label}>
              <b>{value}</b>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
