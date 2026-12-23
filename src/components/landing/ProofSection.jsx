import { SectionHead } from "./ui";
import { proof } from "./content";

export default function ProofSection() {
  const hasProof =
    proof.testimonials.length || proof.stats.length || proof.logos.length;

  if (!hasProof) return null;

  return (
    <section className="section alt">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Proof"
          title={
            <>
              Trusted by <em>teachers like you.</em>
            </>
          }
        />
        {proof.stats.length > 0 && (
          <div className="stats">
            {proof.stats.map(([value, label]) => (
              <div className="reveal" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </div>
            ))}
          </div>
        )}
        {proof.testimonials.length > 0 && (
          <div className="cards three">
            {proof.testimonials.map((t, i) => (
              <figure
                className="card quote reveal"
                style={{ "--d": `${i * 0.08}s` }}
                key={t.name}
              >
                <blockquote>“{t.quote}”</blockquote>
                <figcaption>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        {proof.logos.length > 0 && (
          <div className="logos">
            {proof.logos.map((l) => (
              <img key={l.name} src={l.src} alt={l.name} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

