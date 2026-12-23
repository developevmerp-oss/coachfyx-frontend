// sections = [[heading, [paragraph, ...]], ...]
export default function LegalPage({ title, intro, sections }) {
  return (
    <>
      <section className="page-hero legal-hero">
        <div className="blob b1" aria-hidden="true" />
        <div className="wrap">
          <h1>{title}</h1>
          <p className="lead">{intro}</p>
        </div>
      </section>
      <section className="section tight">
        <div className="wrap narrow legal">
          {sections.map(([heading, paragraphs]) => (
            <div key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
