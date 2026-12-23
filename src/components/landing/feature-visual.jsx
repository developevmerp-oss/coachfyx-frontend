import Icon from "./icon";
import {
  CalendarMock,
  ChannelsMock,
  EmiMock,
  WorkflowCanvas,
} from "./inner-visuals";
import { ChatbotMock, InboxMock, ZoomMock } from "./visuals";

/* Small product illustrations used on the product pages.
   All names and numbers are examples, not real data. */

function Frame({ label, title, tag, tone = "blue", children, cls = "" }) {
  return (
    <div className={`iv fm ${cls}`} role="img" aria-label={label}>
      <div className="iv-head">
        <strong>{title}</strong>
        {tag && <span className={`tag ${tone}`}>{tag}</span>}
      </div>
      <div aria-hidden="true" className="fm-body">
        {children}
      </div>
    </div>
  );
}

function LeadBoard() {
  const cols = [
    ["New", "blue", [["Priya S.", "Maths batch"], ["Rohan K.", "Weekend class"]]],
    ["Talking", "purple", [["Anita M.", "Demo booked"], ["Karan S.", "Asked fees"]]],
    ["Enrolled", "green", [["Meera N.", "Paid in full"]]],
  ];
  return (
    <Frame
      label="Illustration of a lead pipeline with new, talking and enrolled columns"
      title="Pipeline"
      tag="This month"
      tone="green"
    >
      <div className="fm-board">
        {cols.map(([name, tone, cards]) => (
          <div className="fm-col" key={name}>
            <b className={`tag ${tone}`}>
              {name} · {cards.length}
            </b>
            {cards.map(([who, note], i) => (
              <div className="fm-card" key={who} style={{ "--k": i }}>
                <span className="avatar">{who[0]}</span>
                <span>
                  <strong>{who}</strong>
                  <small>{note}</small>
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

function LeadProfile() {
  const log = [
    ["inbox", "Enquiry received", "Today, 9:12"],
    ["bolt", "Instant reply sent", "Today, 9:12"],
    ["bell", "Follow-up set", "Tomorrow, 11:00"],
  ];
  return (
    <Frame
      label="Illustration of a lead profile with contact details, source and activity"
      title="Lead profile"
      tag="New"
    >
      <div className="fm-person">
        <span className="avatar big">P</span>
        <span>
          <strong>Priya Sharma</strong>
          <small>Source: Instagram · Maths batch</small>
        </span>
      </div>
      <ul className="fm-log">
        {log.map(([icon, text, when], i) => (
          <li key={text} style={{ "--k": i }}>
            <i>
              <Icon name={icon} />
            </i>
            <span>{text}</span>
            <small>{when}</small>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function FollowUps() {
  const rows = [
    ["Call Rohan", "Today · 11:00", "blue"],
    ["Send syllabus to Anita", "Today · 2:30", "purple"],
    ["Check in with Karan", "Tomorrow", "green"],
    ["Share payment link", "Tomorrow", "green"],
  ];
  return (
    <Frame
      label="Illustration of a list of follow-up reminders due today and tomorrow"
      title="Follow-ups"
      tag="2 due today"
      tone="purple"
    >
      <ul className="fm-tasks">
        {rows.map(([text, when, tone], i) => (
          <li key={text} style={{ "--k": i }}>
            <i className="fm-tick">
              <Icon name="check" />
            </i>
            <span>{text}</span>
            <em className={`tag ${tone}`}>{when}</em>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Modules() {
  const mods = [
    ["Module 1 · Basics", "5 lessons", 100],
    ["Module 2 · Practice", "8 lessons", 60],
    ["Module 3 · Final test", "3 lessons", 0],
  ];
  return (
    <Frame
      label="Illustration of a recorded course split into modules with progress bars"
      title="Course modules"
      tag="Learn anytime"
      tone="green"
    >
      <ul className="fm-mods">
        {mods.map(([name, count, pct], i) => (
          <li key={name} style={{ "--k": i }}>
            <i>
              <Icon name={pct === 100 ? "check" : "play"} />
            </i>
            <span>
              <strong>{name}</strong>
              <small>{count}</small>
              <b className="fm-bar">
                <s style={{ width: `${pct}%` }} />
              </b>
            </span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Batches() {
  const rows = [
    ["Morning batch", "Maths", "28 students", 82],
    ["Weekend batch", "Science", "19 students", 64],
    ["Evening batch", "English", "24 students", 91],
  ];
  return (
    <Frame
      label="Illustration of batches mapped to courses with progress"
      title="Batches"
      tag="3 active"
    >
      <ul className="fm-rows">
        {rows.map(([name, course, count, pct], i) => (
          <li key={name} style={{ "--k": i }}>
            <span>
              <strong>{name}</strong>
              <small>
                {course} · {count}
              </small>
            </span>
            <b className="fm-bar">
              <s style={{ width: `${pct}%` }} />
            </b>
            <em>{pct}%</em>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

function Certificate() {
  return (
    <Frame
      label="Illustration of a course completion certificate"
      title="Certificate"
      tag="Auto-sent"
      tone="green"
    >
      <div className="fm-cert">
        <i>
          <Icon name="award" />
        </i>
        <small>Certificate of completion</small>
        <strong>Anita Mehta</strong>
        <span>has completed the course</span>
        <em>Spoken English · Level 2</em>
      </div>
    </Frame>
  );
}

function WaChat() {
  return (
    <Frame
      label="Illustration of an instant WhatsApp reply to a new enquiry"
      title="WhatsApp"
      tag="Auto-reply on"
      tone="green"
      cls="fm-wa"
    >
      <div className="fm-chat">
        <p className="in">Hi! What are the fees for the maths batch?</p>
        <p className="out">
          Hello Priya 👋 The maths batch is open. Shall I share the details and
          a demo class slot?
        </p>
        <p className="in">Yes please!</p>
        <p className="out">Done. Your demo is booked for Saturday, 10:00.</p>
      </div>
    </Frame>
  );
}

function Broadcast() {
  return (
    <Frame
      label="Illustration of a broadcast message sent to an audience"
      title="New broadcast"
      tag="Ready"
      tone="purple"
    >
      <div className="fm-cast">
        <label>
          <small>To</small>
          <span>
            <i className="tag blue">Weekend batch</i>
            <i className="tag blue">Interested leads</i>
          </span>
        </label>
        <p>
          📣 New batch starts Monday! Reply YES to reserve your seat before
          Friday.
        </p>
        <b className="fm-send">
          <Icon name="message" /> Send to 142 students
        </b>
      </div>
    </Frame>
  );
}

function EmailCampaign() {
  return (
    <Frame
      label="Illustration of an email campaign layout"
      title="Campaign"
      tag="Draft"
    >
      <div className="fm-mail">
        <div className="fm-mail-top">
          <img src="/assets/mark.svg" alt="" width="26" height="26" />
          <small>Your Institute</small>
        </div>
        <strong>New batch starts Monday</strong>
        <span className="line" />
        <span className="line short" />
        <b className="fm-send">Reserve my seat</b>
      </div>
    </Frame>
  );
}

function EmailStats() {
  const bars = [42, 58, 51, 74, 66, 88];
  return (
    <Frame
      label="Illustration of email opens and clicks across campaigns"
      title="Campaign results"
      tag="Last 6 sends"
      tone="green"
    >
      <div className="fm-stats">
        <div className="fm-kpis">
          <span>
            <strong>68%</strong>
            <small>Opened</small>
          </span>
          <span>
            <strong>24%</strong>
            <small>Clicked</small>
          </span>
        </div>
        <div className="fm-chart">
          {bars.map((h, i) => (
            <s key={i} style={{ "--h": `${h}%`, "--k": i }} />
          ))}
        </div>
      </div>
    </Frame>
  );
}

function AdFilter() {
  const rows = [
    ["Aarav S.", "Maths batch enquiry", "Genuine", "green", false],
    ["asdf", "No valid phone number", "Set aside", "red", true],
    ["Priya N.", "Asked about fees", "Genuine", "green", false],
    ["Rohit K.", "Same person, 4th form", "Set aside", "red", true],
    ["Meera K.", "Weekend batch enquiry", "Genuine", "green", false],
  ];
  return (
    <Frame
      label="Illustration of Meta ad leads being checked, with genuine enquiries passed on and junk set aside"
      title="Meta ad leads"
      tag="Filter on"
      tone="green"
    >
      <ul className="fm-leads">
        {rows.map(([name, note, status, tone, off], i) => (
          <li className={off ? "off" : undefined} key={name} style={{ "--k": i }}>
            <span className="avatar">{name[0].toUpperCase()}</span>
            <span>
              <strong>{name}</strong>
              <small>{note}</small>
            </span>
            <em className={`tag ${tone}`}>{status}</em>
          </li>
        ))}
      </ul>
      <div className="iv-foot">
        <span>
          <Icon name="check" /> 3 passed to your team
        </span>
        <span>
          <Icon name="filter" /> 2 set aside
        </span>
      </div>
    </Frame>
  );
}

function AdFunnel() {
  const rows = [
    ["Ad leads in", "120", 100],
    ["Set aside", "38", 32],
    ["Genuine", "82", 68],
  ];
  return (
    <Frame
      label="Illustration of how many ad leads were received, set aside and passed on as genuine (example numbers)"
      title="Last 7 days"
      tag="Example"
      tone="purple"
    >
      <ul className="fm-funnel">
        {rows.map(([label, n, pct], i) => (
          <li key={label} style={{ "--k": i }}>
            <span>{label}</span>
            <b className="fm-bar">
              <s style={{ width: `${pct}%` }} />
            </b>
            <strong>{n}</strong>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

const registry = {
  adfilter: AdFilter,
  adfunnel: AdFunnel,
  board: LeadBoard,
  profile: LeadProfile,
  followups: FollowUps,
  calendar: CalendarMock,
  modules: Modules,
  batches: Batches,
  certificate: Certificate,
  "wa-chat": WaChat,
  broadcast: Broadcast,
  emi: EmiMock,
  chatbot: ChatbotMock,
  inbox: InboxMock,
  channels: ChannelsMock,
  zoom: ZoomMock,
  email: EmailCampaign,
  emailstats: EmailStats,
  workflow: WorkflowCanvas,
};

export default function FeatureVisual({ kind }) {
  const Visual = registry[kind];
  return Visual ? <Visual /> : null;
}
