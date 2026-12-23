import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { DataShield } from "@/components/landing/visuals";
import {
  Card,
  Checks,
  CtaBand,
  PageHero,
  SectionHead,
} from "@/components/landing/ui";
import { dataExplained } from "@/components/landing/content";

export const metadata = {
  title: "Student Data Ownership & Platform Security",
  description:
    "Your student records, leads, and payment history stay 100% under your control with Coachfyx. Learn how we protect your data and book a call!",
  alternates: { canonical: "/data-security" },
};

export default function DataSecurity() {
  return (
    <LandingShell>
    <>
      <PageHero
        eyebrow="Data & security"
        title={
          <>
            Your students’ data never <em>leaves your hands.</em>
          </>
        }
        text="Student records, payment details, leads and communication history belong to you alone. Your data is not our business, so it never becomes a product."
      >
        <Link className="btn primary" href="/contact">
          Ask us a question <Icon name="arrow" />
        </Link>
      </PageHero>

      <section className="section tight">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Our promise"
            title="Clear promises about your data."
          />
          <div className="cards three">
            {dataExplained.promises.map((item, i) => (
              <Card key={item[1]} item={item} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <section className="section dark">
        <div className="glow g1" aria-hidden="true" />
        <div className="wrap split">
          <div className="reveal">
            <div className="eyebrow">What “your data” covers</div>
            <h2>Everything your institute collects.</h2>
            <Checks items={dataExplained.whatItCovers} />
          </div>
          <div className="reveal zoom" style={{ "--d": ".15s" }}>
            <DataShield />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap narrow">
          <SectionHead
            eyebrow="Where it lives and how it’s protected"
            title="Specifics matter."
            text="Vague privacy promises don’t convince — clear ones do."
          />
          <p className="reveal">
            During your walkthrough we’ll explain how hosting is arranged for
            your institute, what access (if any) is needed for support, and
            which backup and export options are available.
          </p>
        </div>
      </section>

      <CtaBand
        title="Want to see how your data is handled?"
        text="Ask us during a free walkthrough. We’ll answer every question."
      />
    </>
  
    </LandingShell>
  );
}
