import JourneyTrack from "./journey-track";
import FlowDemo from "./flow-demo";
import { SectionHead } from "./ui";

export default function JourneySection() {
  return (
    <section className="section" id="how">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="From enquiry to enrolled"
          title={
            <>
              From first enquiry to <em>successful enrolment.</em>
            </>
          }
          text="From the first enquiry to the first class, nothing is left to chance."
        />
        <JourneyTrack />
        <FlowDemo />
      </div>
    </section>
  );
}

