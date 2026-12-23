import { Card, SectionHead } from "./ui";
import { audience } from "./content";

export default function AudienceSection() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Who it’s for"
          title={
            <>
              Built for every <em>learning business.</em>
            </>
          }
          text="Whether you coach a handful of students or run a full institute, replace scattered tools and spreadsheets with one system you control."
        />
        <div className="cards five">
          {audience.map((item, i) => (
            <Card key={item[1]} item={item} delay={i * 0.07} />
          ))}
        </div>
      </div>
    </section>
  );
}

