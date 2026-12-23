import Link from "next/link";
import Icon from "./icon";
import Bento from "./bento";
import { SectionHead } from "./ui";

export default function PlatformBentoSection() {
  return (
    <section className="section alt" id="features">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="The platform"
          title={
            <>
              One platform. <em>Every operation.</em>
            </>
          }
          text="Leads in one app, payments in another, classes in a third? Bring it all together."
        />
        <Bento />
        <div className="center-cta">
          <Link className="btn secondary" href="/features">
            See all features <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

