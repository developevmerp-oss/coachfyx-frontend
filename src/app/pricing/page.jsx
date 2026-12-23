import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { PriceHero } from "@/components/landing/page-heroes";
import CostChart from "@/components/landing/cost-chart";
import FaqList from "@/components/landing/faq-list";
import { Receipt } from "@/components/landing/inner-visuals";
import { Checks, CtaBand, SectionHead } from "@/components/landing/ui";
import { faqGroups, priceBreakdown, priceNotes } from "@/components/landing/content";

export const metadata = {
  title: "One-Time Platform Pricing & Ownership Plans",
  description:
    "Pay once to own your complete Coachfyx teaching platform instead of renting monthly. Compare costs, optional add-ons, and book a walkthrough!",
  alternates: { canonical: "/pricing" },
};

const subscription = [
  "Recurring licence fees",
  "Costs often increase over time",
  "Access ends when you stop paying",
  "The vendor controls the platform and terms",
];

export default function Pricing() {
  return (
    <LandingShell>
    <>
      <PriceHero
        eyebrow="Pricing"
        title={
          <>
            Pay once. <em>No monthly bills.</em>
          </>
        }
        text="Skip the recurring fees that quietly add up year after year. One upfront investment gives you the full platform, and your cost stays predictable from day one."
        ctas={[
          { href: "/contact", label: "Request a quote", solid: true },
          { href: "/ownership", label: "Ownership explained" },
        ]}
      />

      {/* plans side by side */}
      <section className="section tight" id="included">
        <div className="wrap">
          <div className="plans">
            <article className="plan reveal">
              <h3>Typical subscription</h3>
              <p className="plan-price">
                <b>Monthly</b> forever
              </p>
              <ul className="plan-list no">
                {subscription.map((t) => (
                  <li key={t}>
                    <i>
                      <Icon name="x" />
                    </i>
                    {t}
                  </li>
                ))}
              </ul>
            </article>

            <article className="plan featured reveal" style={{ "--d": ".08s" }}>
              <span className="plan-flag">Own it</span>
              <h3>Coachfyx</h3>
              <p className="plan-price">
                <b>One-time</b> purchase
              </p>
              <Checks items={priceNotes.included} />
              <Link className="btn light" href="/contact">
                Request a quote <Icon name="arrow" />
              </Link>
            </article>

            <article className="plan reveal" style={{ "--d": ".16s" }}>
              <h3>Optional or separate</h3>
              <p className="plan-price">
                <b>Listed</b> up front
              </p>
              <ul className="plan-list dash">
                {priceNotes.extras.map((t) => (
                  <li key={t}>
                    <i>
                      <Icon name="plus" />
                    </i>
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* what you pay for */}
      <section className="section alt">
        <div className="wrap split">
          <Receipt lines={priceBreakdown} />
          <div className="reveal" style={{ "--d": ".1s" }}>
            <div className="eyebrow">Clear from day one</div>
            <h2>
              No surprises. <em>Just a clear list.</em>
            </h2>
            <p>
              Before you buy, we’ll walk you through each of these, so you know
              exactly what you’re getting.
            </p>
            <Checks items={priceNotes.clarify} />
          </div>
        </div>
      </section>

      {/* cost chart */}
      <section className="section" id="cost">
        <div className="wrap split">
          <div className="reveal">
            <div className="eyebrow">3 to 5 year view</div>
            <h2>
              See what renting <em>really costs.</em>
            </h2>
            <p>
              Move the slider to your current monthly software spend and watch
              the total add up over five years. Then compare it with a one-time
              investment.
            </p>
            <Link className="btn primary" href="/contact">
              Get my quote <Icon name="arrow" />
            </Link>
          </div>
          <div className="reveal zoom" style={{ "--d": ".15s" }}>
            <CostChart />
          </div>
        </div>
      </section>

      {/* quick answers */}
      <section className="section alt">
        <div className="wrap narrow">
          <SectionHead
            center
            eyebrow="Quick answers"
            title={
              <>
                Pricing <em>questions.</em>
              </>
            }
          />
          <div className="reveal">
            <FaqList items={faqGroups[1].items.slice(0, 3)} />
          </div>
          <div className="center-cta">
            <Link className="btn secondary" href="/faq">
              All questions <Icon name="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Get a clear quote for your institute."
        text="Tell us how you teach and we’ll explain exactly what’s included and what isn’t."
        secondaryHref="/ownership"
        secondaryLabel="Ownership explained"
      />
    </>
  
    </LandingShell>
  );
}
