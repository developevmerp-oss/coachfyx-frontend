import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import OrbitHero, { StatBand } from "@/components/landing/orbit-hero";
import FeatureExplorer from "@/components/landing/feature-explorer";
import ConnectHub from "@/components/landing/connect-hub";
import ChannelHub from "@/components/landing/channel-hub";
import StudentApp from "@/components/landing/student-app";
import FeatureVisual from "@/components/landing/feature-visual";
import {
  BrandKitMock,
  CalendarMock,
  ChannelsMock,
  EmiMock,
} from "@/components/landing/inner-visuals";
import { Checks, CtaBand, SectionHead } from "@/components/landing/ui";
import { features } from "@/components/landing/content";
import { featureMenu } from "@/components/landing/product-pages";

export const metadata = {
  title: "All Coachfyx Features & Teaching Tools",
  description:
    "Explore Coachfyx features: lead manager, AI chatbot, WhatsApp & Instagram inbox, Zoom live classes, courses, EMI payments, and app. Book a demo!",
  alternates: { canonical: "/features" },
};

const total = featureMenu.reduce((n, g) => n + g.items.length, 0);

const chips = [
  ["bot", "AI chatbot", "9%", "42%"],
  ["instagram", "Instagram", "12%", "70%"],
  ["zoom", "Zoom classes", "23%", "86%"],
  ["whatsapp", "WhatsApp", "89%", "40%"],
  ["card", "Payments & EMI", "86%", "68%"],
  ["award", "Certificates", "76%", "86%"],
];

const rows = [
  {
    id: "teach",
    eyebrow: "Teach",
    title: (
      <>
        Classes your students <em>never miss.</em>
      </>
    ),
    text: "Plan live classes, webinars and one-to-one sessions on a calendar, and let reminders do the nudging.",
    points: [
      "Plan sessions ahead on a calendar",
      "Automatic reminders before every class",
      "See who attended and how engaged they were",
    ],
    link: ["/products/learning-platform", "See the learning platform"],
    visual: <CalendarMock />,
  },
  {
    id: "sell",
    eyebrow: "Enrol & get paid",
    title: (
      <>
        Fees that <em>collect themselves.</em>
      </>
    ),
    text: "Send a secure payment link, offer EMI or instalments, and let reminders and receipts go out on their own.",
    points: [
      "Secure online payment links",
      "Flexible EMI and instalment plans",
      "Automatic fee reminders and receipts",
    ],
    link: ["/pricing", "How pricing works"],
    visual: <EmiMock />,
  },
  {
    id: "automate",
    eyebrow: "Automate & connect",
    title: (
      <>
        Follow-ups that <em>run themselves.</em>
      </>
    ),
    text: "An AI chatbot, WhatsApp, Instagram and email — plus workflow rules so every enquiry keeps moving.",
    points: [
      "An AI chatbot that replies instantly",
      "WhatsApp and Instagram messages in one place",
      "Set rules once — follow-ups run automatically",
    ],
    link: ["/products/whatsapp", "See WhatsApp automation"],
    visual: <ChannelsMock />,
  },
  {
    id: "brand",
    eyebrow: "Brand & connect",
    title: (
      <>
        Your name on <em>everything.</em>
      </>
    ),
    text: "Run under your own logo, colours and domain — with your own mobile app or a plugin for your current website.",
    points: [
      "Your own mobile app and domain",
      "Sell courses from your existing website",
      "A consistent branded experience for students",
    ],
    link: ["/ownership", "Why ownership matters"],
    visual: <BrandKitMock />,
  },
];



export default function Features() {
  return (
    <LandingShell>
    <>
      <OrbitHero
        eyebrow="Features"
        title={
          <>
            Every tool a teacher needs, <em>in one place.</em>
          </>
        }
        text="Teach, enrol students, collect fees and stay in touch — without juggling five different apps."
        chips={chips}
      />
      <StatBand
        items={[
          [String(total), "features in one platform"],
          ["1", "dashboard from admissions to learning"],
          ["0", "monthly software licence"],
          ["100%", "yours to brand"],
        ]}
      />

      {/* find any feature fast: four groups, each item opens its own section */}
      <section className="section tight dir" id="directory">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Find a feature"
            title={
              <>
                Every feature, <em>one click away.</em>
              </>
            }
            text="Pick what you want to see. Each one opens a page with pictures of how it works."
          />
          <div className="mega-grid reveal">
            {featureMenu.map((group) => (
              <div className={`mega-col ${group.tone}`} key={group.id}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map(([icon, title, text, href]) => (
                    <li key={title}>
                      <Link href={href}>
                        <span className="mega-ic">
                          <Icon name={icon} />
                        </span>
                        <span>
                          <strong>{title}</strong>
                          <small>{text}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* every feature, one tab each */}
      <section className="section" id="explore">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Explore the platform"
            title={
              <>
                {features.length} tools. <em>One platform.</em>
              </>
            }
            text="Pick a feature to see what it does and how it helps your team and students."
          />
          <div className="reveal">
            <FeatureExplorer />
          </div>
        </div>
      </section>

      {/* alternating rows, each with its own product mock-up */}
      {rows.map((row, i) => (
        <section
          className={`section${i % 2 === 0 ? " alt" : ""}`}
          key={row.id}
          id={row.id}
        >
          <div className={`wrap zz${i % 2 ? " flip" : ""}`}>
            <div className="zz-copy reveal">
              <div className="eyebrow">{row.eyebrow}</div>
              <h2>{row.title}</h2>
              <p>{row.text}</p>
              <Checks items={row.points} />
              <Link className="text-link" href={row.link[0]}>
                {row.link[1]} <Icon name="arrow" />
              </Link>
            </div>
            <div className="zz-visual reveal zoom" style={{ "--d": ".12s" }}>
              {row.visual}
            </div>
          </div>
        </section>
      ))}

      {/* the students' own mobile app */}
      <section className="section" id="student-app">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Student app"
            title={
              <>
                Your students’ app, <em>under your name.</em>
              </>
            }
            text="Sign in, learn and pay from one app that carries your logo and colours."
          />
          <StudentApp />
        </div>
      </section>

      {/* genuine leads from ads */}
      <section className="section alt" id="ad-filter">
        <div className="wrap zz">
          <div className="zz-copy reveal">
            <div className="eyebrow">Ad lead filter</div>
            <h2>
              Run Meta ads. Talk to <em>genuine enquiries only.</em>
            </h2>
            <p>
              Not every ad form fill is a real student. Coachfyx checks each
              lead as it arrives, sets the junk aside and passes the genuine
              enquiries to your team, with an instant reply and a follow-up
              ready to go.
            </p>
            <Checks
              items={[
                "Fake and incomplete form fills are caught",
                "Repeat enquiries stay out of the way",
                "Your team only calls people who want to join",
              ]}
            />
            <Link className="text-link" href="/products/lead-filter">
              See the ad lead filter <Icon name="arrow" />
            </Link>
          </div>
          <div className="zz-visual reveal zoom" style={{ "--d": ".12s" }}>
            <FeatureVisual kind="adfilter" />
          </div>
        </div>
      </section>

      {/* every channel in, every reply out */}
      <section className="section tight" id="channels">
        <div className="wrap">
          <div className="hub-shell">
            <SectionHead
              center
              eyebrow="Connected"
              title={
                <>
                  Every channel in. <em>Every reply out.</em>
                </>
              }
              text="Connect, automate and manage your whole student journey without switching between tools."
            />
            <ChannelHub />
          </div>
        </div>
      </section>

      {/* how it all fits together */}
      <section className="section tight" id="connect">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="How it fits together"
            title={
              <>
                From first enquiry to <em>enrolled student.</em>
              </>
            }
            text="Watch one enquiry travel through Coachfyx. No copy-pasting, no switching between apps."
          />
          <ConnectHub />
        </div>
      </section>

      <CtaBand />
    </>
  
    </LandingShell>
  );
}
