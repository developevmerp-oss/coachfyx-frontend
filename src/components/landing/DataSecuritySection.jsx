import Link from "next/link";
import Icon from "./icon";
import { Checks } from "./ui";
import { DataShield } from "./visuals";
import { dataPoints } from "./content";

export default function DataSecuritySection() {
  return (
    <section className="section dark" id="data">
      <div className="glow g1" aria-hidden="true" />
      <div className="wrap split">
        <div className="reveal">
          <div className="eyebrow">Security</div>
          <h2>
            Your data. <em>Your control.</em>
          </h2>
          <p>
            Student records, payment details, leads and communication history
            belong to you alone. We do not access, sell, share or analyse it —
            your data is not our business.
          </p>
          <Checks items={dataPoints} />
          <Link className="text-link light" href="/data-security">
            Data &amp; security <Icon name="arrow" />
          </Link>
        </div>
        <div className="reveal zoom" style={{ "--d": ".15s" }}>
          <DataShield />
        </div>
      </div>
    </section>
  );
}

