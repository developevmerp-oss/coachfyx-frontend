import LandingShell from "@/components/landing/LandingShell";
import Link from "next/link";
import Icon from "@/components/landing/icon";
import { StatBand } from "@/components/landing/orbit-hero";
import { JourneyHero } from "@/components/landing/page-heroes";
import { WorkflowCanvas } from "@/components/landing/inner-visuals";
import { CtaBand, SectionHead } from "@/components/landing/ui";
import { setupSteps, steps } from "@/components/landing/content";

export const metadata = {
  title: "How Coachfyx Works: Enquiry to Enrolment",
  description:
    "See how Coachfyx takes students from first enquiry to live classes and payments in one unified system. Schedule your free walkthrough today!",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorks() {
  return (
    <LandingShell>
    <>
      <JourneyHero
        eyebrow="How it works"
        title={
          <>
            From enquiry to first class, <em>step by step.</em>
          </>
        }
        text="Coachfyx connects the steps your team usually handles by hand, so nothing slips through the cracks."
        ctas={[
          { href: "/contact", label: "Book a free demo", solid: true },
          { href: "/features", label: "See features" },
        ]}
      />
      <StatBand
        items={[
          ["8", "steps handled for you"],
          ["3", "steps to launch"],
          ["1", "platform for it all"],
        ]}
      />

      {/* the whole journey on one canvas */}
      <section className="section" id="journey">
        <div className="wrap">
          <SectionHead
            center
            eyebrow="The workflow"
            title={
              <>
                See your whole admissions journey <em>on one canvas.</em>
              </>
            }
            text="From the first enquiry to a confirmed enrolment — every step connected, and every branch covered."
          />
          <WorkflowCanvas />
        </div>
      </section>

      {/* eight steps: sticky summary + step list */}
      <section className="section alt" id="steps">
        <div className="wrap ss">
          <aside className="ss-side reveal">
            <div className="eyebrow">Behind the scenes</div>
            <h2>
              Eight steps. <em>One platform.</em>
            </h2>
            <p>
              Here’s what happens, in order, when someone shows interest in your
              course.
            </p>
            <Link className="btn primary" href="/contact">
              Book a free demo <Icon name="arrow" />
            </Link>
          </aside>
          <ol className="ss-list">
            {steps.map(([icon, title, text], i) => (
              <li className="reveal" key={title}>
                <span className="ss-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
                <span className="box-icon sm">
                  <Icon name={icon} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* getting started */}
      <section className="section dark" id="start">
        <div className="glow g1" aria-hidden="true" />
        <div className="wrap">
          <SectionHead
            center
            eyebrow="Getting started"
            title={
              <>
                Up and running in <em>three steps.</em>
              </>
            }
            text="We stay with you from first call to launch day."
          />
          <ol className="launch">
            {setupSteps.map(([icon, title, text], i) => (
              <li
                className="reveal"
                style={{ "--d": `${i * 0.1}s` }}
                key={title}
              >
                <b>{i + 1}</b>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  
    </LandingShell>
  );
}
