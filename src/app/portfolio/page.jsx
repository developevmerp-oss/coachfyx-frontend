import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { Shot } from "@/components/landing/portfolio";
import WorkGallery from "@/components/landing/work-gallery";
import ProjectSheet from "@/components/landing/project-sheet";
import { HomeScreen } from "@/components/landing/phones";
import { CtaBand, SectionHead } from "@/components/landing/ui";
import { modules, portfolio, solutions, workFilters } from "@/components/landing/content";

export const metadata = {
  title: "Coachfyx Portfolio & Academy Case Studies",
  description:
    "Explore real academies and learning platforms powered by Coachfyx—including admissions, student apps, courses, and payments. Book a demo!",
  alternates: { canonical: "/portfolio" },
};

const tech = [
  ["target", "Meta Ads", "meta"],
  ["whatsapp", "WhatsApp", "wa"],
  ["instagram", "Instagram", "ig"],
  ["zoom", "Zoom", "zoom"],
  ["mail", "Email", "mail"],
  ["card", "Payments & EMI", "pay"],
  ["bot", "AI chatbot", "bot"],
];

// Gallery cards and sheet details share one list: the real customer project
// first, then Coachfyx's own modules.
const items = [
  ...portfolio.map((p) => ({
    id: p.slug,
    type: "project",
    title: p.name,
    kind: "Customer project",
    text: p.summary,
    summary: p.summary,
    cats: p.cats,
    url: p.url,
    image: p.image,
    imageAlt: p.imageAlt,
    stats: p.stats,
    about: p.about,
    challenge: p.challenge,
    runs: p.runs,
    journey: p.journey,
    outcomes: p.outcomes,
    tone: "teal",
    wide: true,
  })),
  ...modules.map((m) => ({ ...m, type: "module", kind: "Product experience" })),
];

export default function PortfolioPage() {
  const feat = portfolio[0];
  const marquee = [...modules.map((m) => m.title), feat.name, "Own app", "Own domain"];

  return (
    <LandingShell>
    <>
      {/* dark editorial hero */}
      <section className="wk-hero">
        <span className="wk-mesh" aria-hidden="true" />
        <div className="wk-hero-in">
          <div className="wk-copy">
            <div className="wk-eyebrow reveal">
              <span /> Our work · Selected experiences
            </div>
            <h1 className="reveal" style={{ "--d": ".08s" }}>
              Technology that makes <em>learning businesses</em> work better.
            </h1>
            <p className="reveal" style={{ "--d": ".16s" }}>
              Real academies, real apps and the product experiences behind them.
              See what teachers build when they own their platform.
            </p>
            <div className="hero-actions reveal" style={{ "--d": ".24s" }}>
              <a className="btn amber" href={`#p-${feat.slug}`}>
                See the featured project <Icon name="arrow" />
              </a>
              <Link className="btn ghost" href="/contact">
                Book a free demo
              </Link>
            </div>
            <ul className="wk-stats reveal" style={{ "--d": ".32s" }}>
              {feat.stats.map(([value, label]) => (
                <li key={label}>
                  <b>{value}</b>
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* floating stack of real screens */}
          <div className="wk-stack reveal zoom" style={{ "--d": ".2s" }} aria-hidden="true">
            <div className="wk-glow" />
            <div className="wk-s1">
              <Shot project={feat} />
            </div>
            <div className="wk-s2">
              <HomeScreen notice />
            </div>
            <span className="wk-pill p1">
              <Icon name="phone" /> Own mobile app
            </span>
            <span className="wk-pill p2">
              <Icon name="check" /> 5.0 on Google Play
            </span>
          </div>
        </div>

        <div className="wk-marquee" aria-hidden="true">
          <div className="wk-marquee-in">
            {[0, 1].map((copy) => (
              <div className="wk-marquee-set" key={copy}>
                {marquee.map((word) => (
                  <span key={word}>
                    {word} <Icon name="spark" />
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* filterable gallery */}
      <section className="section" id="work">
        <div className="wrap">
          <SectionHead
            eyebrow="01 / The work"
            title={
              <>
                Projects and <em>product experiences.</em>
              </>
            }
            text="Filter by what you are building. Customer projects are labelled; product screens are illustrations of Coachfyx modules."
          />
          <WorkGallery cards={items} filters={workFilters} />
        </div>
      </section>

      {/* solutions */}
      <section className="section alt">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="02 / Solutions"
            title={
              <>
                One platform, <em>many learning businesses.</em>
              </>
            }
          />
          <ul className="wk-sol">
            {solutions.map(([icon, title, text], i) => (
              <li className="reveal" key={title} style={{ "--d": `${i * 0.07}s` }}>
                <span className="wk-sol-no">0{i + 1}</span>
                <i className="wk-sol-ic">
                  <Icon name={icon} />
                </i>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* technology */}
      <section className="section tight">
        <div className="wrap wk-techwrap">
          <div className="reveal">
            <div className="eyebrow">03 / Connected</div>
            <h2>
              Works with the tools <em>you already use.</em>
            </h2>
          </div>
          <ul className="wk-tech fl-chips reveal" style={{ "--d": ".1s" }}>
            {tech.map(([icon, label, tone]) => (
              <li className={tone} key={label}>
                <Icon name={icon} /> {label}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProjectSheet items={items} />

      <CtaBand
        title={
          <>
            Your next success story <em>starts here.</em>
          </>
        }
        text="Build a learning business on a platform you own. Book a free walkthrough."
      />
    </>
  
    </LandingShell>
  );
}
