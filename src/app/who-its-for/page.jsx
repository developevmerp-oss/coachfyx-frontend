import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { Checks, CtaBand, PageHero } from "@/components/landing/ui";
import { useCases } from "@/components/landing/content";

export const metadata = {
  title: "Built for Coaching Institutes & Educators",
  description:
    "See how coaching centres, course creators, training academies, and ed-tech teams use Coachfyx to scale under their own brand. Book a demo!",
  alternates: { canonical: "/who-its-for" },
};

export default function WhoItsFor() {
  return (
    <LandingShell>
    <>
      <PageHero
        eyebrow="Who it’s for"
        title={
          <>
            Made for everyone who <em>teaches.</em>
          </>
        }
        text="Whether you run one batch or a full institute, Coachfyx gives you one place to manage it all."
      >
        <Link className="btn primary" href="/contact">
          Book a free demo <Icon name="arrow" />
        </Link>
      </PageHero>

      <section className="section">
        <div className="wrap usecases">
          {useCases.map((u, i) => (
            <article
              className={`usecase reveal${i % 2 ? " flip" : ""}`}
              key={u.title}
            >
              <div className="usecase-intro">
                <div className="box-icon">
                  <Icon name={u.icon} />
                </div>
                <h2>{u.title}</h2>
                <p className="challenge">
                  <strong>The challenge:</strong> {u.challenge}
                </p>
              </div>
              <div className="usecase-help">
                <h3>How Coachfyx helps</h3>
                <Checks items={u.help} />
              </div>
            </article>
          ))}
        </div>
      </section>

      <CtaBand
        title="Not sure it fits your setup?"
        text="Tell us how you teach and we’ll show you what Coachfyx can do for you."
      />
    </>
  
    </LandingShell>
  );
}
