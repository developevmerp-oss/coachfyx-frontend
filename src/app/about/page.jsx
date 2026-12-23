import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { Card, CtaBand, PageHero, SectionHead } from "@/components/landing/ui";

export const metadata = {
  title: "About Coachfyx & Our Mission for Educators",
  description:
    "Discover how Coachfyx empowers coaching institutes and educators to own their teaching platform, brand, and student data. Book a demo today!",
  alternates: { canonical: "/about" },
};

const values = [
  [
    "key",
    "Ownership first",
    "Educators should own the tools their business runs on, not rent them.",
  ],
  [
    "shield",
    "Your data is yours",
    "Student information belongs to the institute that collects it.",
  ],
  [
    "headset",
    "Real people, real help",
    "Guided setup, team training and support from people who understand teaching.",
  ],
];

export default function About() {
  return (
    <LandingShell>
    <>
      <PageHero
        eyebrow="About us"
        title={
          <>
            Built so educators can <em>own their business.</em>
          </>
        }
        text="Too many teachers pay for tools they never own. Coachfyx is one teaching platform you buy once and run under your own name."
      >
        <Link className="btn primary" href="/contact">
          Talk to the team <Icon name="arrow" />
        </Link>
      </PageHero>

      <section className="section tight">
        <div className="wrap">
          <SectionHead center eyebrow="What we believe" title="Our principles." />
          <div className="cards three">
            {values.map((item, i) => (
              <Card key={item[1]} item={item} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  
    </LandingShell>
  );
}
