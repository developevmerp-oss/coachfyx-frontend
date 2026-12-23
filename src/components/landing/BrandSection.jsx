import BrandTabs from "./brand-tabs";
import { SectionHead } from "./ui";

export default function BrandSection() {
  return (
    <section className="section" id="branding">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Your brand, everywhere"
          title={
            <>
              Your brand. Your students. <em>Your identity.</em>
            </>
          }
          text="Students should remember your institute, not a software vendor. Launch under your own identity across every touchpoint."
        />
        <BrandTabs />
        <p className="callout reveal">
          And because you own the software, your brand is never at the mercy of
          a vendor’s pricing or policy changes.
        </p>
      </div>
    </section>
  );
}

