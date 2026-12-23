import Icon from "./icon";

/* ---------- Features page: four small product mock-ups ---------- */

export function CalendarMock() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const slots = [
    [0, 0, "Maths · 10:00"],
    [1, 1, "Science · 11:30"],
    [2, 0, "Webinar · 4:00"],
    [3, 2, "1:1 session"],
    [4, 1, "English · 10:00"],
    [5, 0, "Demo class"],
  ];
  return (
    <div
      className="iv cal"
      role="img"
      aria-label="Illustration of a weekly class calendar with reminders and attendance"
    >
      <div className="iv-head">
        <strong>This week</strong>
        <span className="tag green">Reminders on</span>
      </div>
      <div className="cal-grid" aria-hidden="true">
        {days.map((d) => (
          <span className="cal-day" key={d}>
            {d}
          </span>
        ))}
        {[0, 1, 2].map((row) =>
          days.map((d, col) => {
            const slot = slots.find((s) => s[0] === col && s[1] === row);
            return (
              <span className={`cal-cell${slot ? " on" : ""}`} key={d + row}>
                {slot ? slot[2] : ""}
              </span>
            );
          }),
        )}
      </div>
      <div className="iv-foot" aria-hidden="true">
        <span>
          <Icon name="bell" /> Reminder sent to 24 students
        </span>
        <span>
          <Icon name="check" /> Attendance 94%
        </span>
      </div>
    </div>
  );
}

export function EmiMock() {
  const rows = [
    ["Instalment 1", "₹6,000", "Paid", "green"],
    ["Instalment 2", "₹6,000", "Paid", "green"],
    ["Instalment 3", "₹6,000", "Due in 5 days", "purple"],
  ];
  return (
    <div
      className="iv"
      role="img"
      aria-label="Illustration of a three-instalment fee plan with two instalments paid"
    >
      <div className="iv-head">
        <strong>Class 10 Maths · Fee plan</strong>
        <span className="tag blue">3 instalments</span>
      </div>
      <ul className="emi" aria-hidden="true">
        {rows.map(([name, amount, status, tone]) => (
          <li key={name}>
            <span>{name}</span>
            <b>{amount}</b>
            <em className={`tag ${tone}`}>{status}</em>
          </li>
        ))}
      </ul>
      <div className="bt-pay" aria-hidden="true">
        <span>
          <i style={{ width: "66%" }} />
        </span>
        <small>₹12,000 of ₹18,000 collected</small>
      </div>
      <div className="iv-foot" aria-hidden="true">
        <span>
          <Icon name="card" /> Secure payment link
        </span>
        <span>
          <Icon name="receipt" /> Receipt sent automatically
        </span>
      </div>
    </div>
  );
}

export function ChannelsMock() {
  const rows = [
    ["bot", "AI chatbot", "Instant answers, day and night"],
    ["whatsapp", "WhatsApp", "Instant replies to new enquiries"],
    ["instagram", "Instagram", "Messages in your lead manager"],
    ["mail", "Email & push", "Campaigns and class alerts"],
    ["bolt", "Workflow rules", "Follow-ups on autopilot"],
  ];
  return (
    <div
      className="iv"
      role="img"
      aria-label="Illustration of the AI chatbot, WhatsApp, Instagram, email and workflow rules switched on"
    >
      <div className="iv-head">
        <strong>Automation</strong>
        <span className="tag green">5 active</span>
      </div>
      <ul className="chan" aria-hidden="true">
        {rows.map(([icon, name, text]) => (
          <li key={name}>
            <span className="box-icon sm">
              <Icon name={icon} />
            </span>
            <span>
              <strong>{name}</strong>
              <small>{text}</small>
            </span>
            <i className="fx-switch" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BrandKitMock() {
  return (
    <div
      className="iv"
      role="img"
      aria-label="Illustration of a brand kit with logo, colours, domain and app"
    >
      <div className="iv-head">
        <strong>Brand kit</strong>
        <span className="tag purple">Your identity</span>
      </div>
      <div className="kit" aria-hidden="true">
        <div className="kit-logo">
          <span className="blogo big">Y</span>
          <div>
            <b>Your Institute</b>
            <small>Logo, colours and name</small>
          </div>
        </div>
        <div className="kit-row">
          <span className="swatches">
            <span style={{ background: "#155e63" }} />
            <span style={{ background: "#d69b53" }} />
            <span style={{ background: "#dcebe5" }} />
          </span>
          <span className="kit-chip">
            <Icon name="globe" /> learn.yourinstitute.com
          </span>
        </div>
        <div className="kit-row">
          <span className="kit-chip">
            <Icon name="phone" /> Your mobile app
          </span>
          <span className="kit-chip">
            <Icon name="plug" /> Website plugin
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------- How it works: the visual workflow canvas ---------- */

function Node({ n, title, text, delay }) {
  return (
    <div className="cv-node" style={{ "--n": delay }}>
      <span className="cv-num">{n}</span>
      <div>
        <b>{title}</b>
        <small>{text}</small>
      </div>
    </div>
  );
}

export function WorkflowCanvas() {
  return (
    <div
      className="canvas reveal"
      role="img"
      aria-label="Workflow: a new enquiry gets a welcome message, a follow-up and a demo. If interested, a payment link and receipt go out and the student gets course access. If not, they stay in touch through updates."
    >
      <div className="cv-col" aria-hidden="true">
        <Node n="1" title="New enquiry arrives" text="Lands in your lead manager" delay={0} />
        <span className="cv-line" />
        <Node n="2" title="Welcome message sent" text="WhatsApp, Instagram or email — or the AI chatbot" delay={1} />
        <span className="cv-line" />
        <Node n="3" title="Follow-up reminder" text="So no lead is forgotten" delay={2} />
        <span className="cv-line" />
        <Node n="4" title="Demo booked" text="Trial session and reminders" delay={3} />
        <span className="cv-line" />
        <div className="cv-decide" style={{ "--n": 4 }}>
          <Icon name="layers" /> Interested?
        </div>
        <div className="cv-branch">
          <div className="cv-yes">
            <b className="cv-tag yes">Yes</b>
            <Node n="5" title="Payment link sent" text="Full fee or instalments" delay={5} />
            <span className="cv-line" />
            <Node n="6" title="Receipt & course access" text="Student starts learning" delay={6} />
          </div>
          <div className="cv-no">
            <b className="cv-tag no">Not yet</b>
            <Node n="7" title="Stay in touch" text="Updates and announcements" delay={5} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Ownership page ---------- */

export function VersusPanel() {
  const rent = [
    "Costs never end",
    "Lose access when you stop paying",
    "Vendor can change the terms",
    "Student data on someone else’s servers",
  ];
  const own = [
    "Pay once for the platform",
    "The software keeps working",
    "No one can switch you off",
    "Your data under your control",
  ];
  return (
    <div className="versus">
      <div className="vs-col rent reveal">
        <h3>If you rent</h3>
        <ul>
          {rent.map((t) => (
            <li key={t}>
              <i>
                <Icon name="x" />
              </i>
              {t}
            </li>
          ))}
        </ul>
      </div>
      <span className="vs-badge" aria-hidden="true">
        VS
      </span>
      <div className="vs-col own reveal" style={{ "--d": ".1s" }}>
        <h3>If you own</h3>
        <ul>
          {own.map((t) => (
            <li key={t}>
              <i>
                <Icon name="check" />
              </i>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Pricing page ---------- */

export function Receipt({ lines }) {
  return (
    <div className="receipt reveal">
      <div className="rc-head">
        <strong>Your Coachfyx purchase</strong>
        <small>Illustrative breakdown</small>
      </div>
      <ul>
        {lines.map(([name, badge]) => (
          <li key={name}>
            <span>{name}</span>
            <i aria-hidden="true" />
            <em className={`bdg ${badge === "One-time" ? "on" : ""}`}>{badge}</em>
          </li>
        ))}
      </ul>
      <div className="rc-foot">
        <span>Platform cost</span>
        <b>One-time</b>
      </div>
    </div>
  );
}
