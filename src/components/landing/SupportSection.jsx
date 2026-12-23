import { Card, SectionHead } from "./ui";
import { supportPoints } from "./content";

export default function SupportSection() {
  return (
    <section className="section alt">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Support"
          title={
            <>
              Built around <em>your growth.</em>
            </>
          }
          text="Real people, real help — from your first call to well after launch."
        />
        <div className="cards four">
          {supportPoints.map((item, i) => (
            <Card key={item[1]} item={item} delay={i * 0.08} />
          ))}
        </div>
      </div>
    </section>
  );
}

