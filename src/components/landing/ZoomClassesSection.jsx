import Link from "next/link";
import Icon from "./icon";
import { Checks } from "./ui";
import { ZoomMock } from "./visuals";

export default function ZoomClassesSection() {
  return (
    <section className="section dark" id="zoom">
      <div className="glow g1" aria-hidden="true" />
      <div className="wrap split">
        <div className="reveal zoom">
          <ZoomMock />
        </div>
        <div className="reveal" style={{ "--d": ".15s" }}>
          <div className="eyebrow">Zoom classes</div>
          <h2>
            Live classes on <em>Zoom.</em>
          </h2>
          <p>
            Run your live classes and meetings on Zoom while Coachfyx handles
            the calendar, the joining links and the reminders — and keeps each
            batch organised.
          </p>
          <Checks
            items={[
              "Schedule Zoom classes from one calendar",
              "Joining links shared with students automatically",
              "Reminders before every session",
            ]}
          />
          <Link className="text-link light" href="/products/zoom-classes">
            See Zoom classes <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

