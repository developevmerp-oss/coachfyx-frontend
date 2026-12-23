import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { OwnHero } from "@/components/landing/page-heroes";
import OwnTabs from "@/components/landing/own-tabs";
import { VersusPanel } from "@/components/landing/inner-visuals";
import { Checks, CtaBand, SectionHead } from "@/components/landing/ui";
import { compare, ownershipInfo, ownershipPoints } from "@/components/landing/content";

export const metadata = {
  title: "Own Your Teaching Platform Without Rent",
  description:
    "Stop paying endless monthly SaaS subscriptions. Learn how buying Coachfyx once gives you full software ownership and control. Book a demo!",
  alternates: { canonical: "/ownership" },
};

export default function Ownership() {
  return (
    <LandingShell>
    <>
      <OwnHero
        eyebrow="Ownership explained"
        title={
          <>
            Be the owner, <em>not the tenant.</em>
          </>
        }
        text="Most platforms rent you access. If you stop paying, you lose everything. Here’s what buying Coachfyx means, in plain words."
        ctas={[
          { href: "/contact", label: "Book a free demo", solid: true },
          { href: "/pricing", label: "See pricing" },
        ]}
      />
      {/* head to head */}
      <section className="section" id="rent">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Rent vs. own"
            title={
              <>
                Two ways to get <em>a platform.</em>
              </>
            }
            text="The difference isn’t just the price. It’s who is in control."
          />
          <VersusPanel />
        </div>
      </section>

      {/* tabs */}
      <section className="section alt">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="In practice"
            title={
              <>
                What owning Coachfyx <em>looks like.</em>
              </>
            }
            text="No jargon: what you buy, what you control and what may cost extra."
          />
          <OwnTabs />
        </div>
      </section>

      {/* terms explained as a spec list */}
      <section className="section" id="info">
        <div className="wrap split">
          <div className="reveal">
            <div className="eyebrow">Terms explained</div>
            <h2>
              Four things to <em>ask any vendor.</em>
            </h2>
            <p>
              Whatever platform you choose, get clear answers on these. Here are
              ours.
            </p>
            <Checks items={ownershipPoints} />
          </div>
          <dl className="terms reveal" style={{ "--d": ".1s" }}>
            {ownershipInfo.map(([icon, title, text]) => (
              <div key={title}>
                <dt>
                  <span className="box-icon sm">
                    <Icon name={icon} />
                  </span>
                  {title}
                </dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* comparison */}
      <section className="section alt">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Own vs. subscribe"
            title={
              <>
                See the <em>difference.</em>
              </>
            }
          />
          <div className="table-wrap reveal">
            <table className="stack">
              <thead>
                <tr>
                  <th scope="col">What matters</th>
                  <th scope="col">Typical subscription</th>
                  <th scope="col" className="us">
                    Coachfyx
                  </th>
                </tr>
              </thead>
              <tbody>
                {compare.map(([title, subscription, owned]) => (
                  <tr key={title}>
                    <th scope="row">{title}</th>
                    <td data-label="Typical subscription">{subscription}</td>
                    <td className="us" data-label="Coachfyx">{owned}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="table-note">
            Subscription terms vary by vendor. This is a general comparison, not
            a comparison with any specific company.{" "}
            <Link href="/faq" className="inline-link">
              Read the FAQ
            </Link>
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  
    </LandingShell>
  );
}
