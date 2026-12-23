import Icon from "./icon";
import { CheckoutScreen, HomeScreen, LoginScreen } from "./phones";

/* Rent vs own: bars keep growing on the left, stay flat on the right */
export function RentVsOwn() {
  const rent = [28, 40, 54, 70, 88];
  return (
    <div
      className="rvo"
      role="img"
      aria-label="Illustration: renting keeps costing more every year, owning stays flat"
    >
      <div className="rvo-col">
        <h4>Rent a platform</h4>
        <div className="rvo-bars">
          {rent.map((h, i) => (
            <span
              key={i}
              className="rent"
              style={{ "--h": `${h}%`, "--i": i }}
            />
          ))}
        </div>
        <p>Your costs never end.</p>
      </div>
      <div className="rvo-col own">
        <h4>Own it</h4>
        <div className="rvo-bars">
          {rent.map((_, i) => (
            <span key={i} className="own" style={{ "--h": "28%", "--i": i }} />
          ))}
        </div>
        <p>It keeps working for you.</p>
      </div>
    </div>
  );
}

/* Shield with pulsing rings for the data section */
export function DataShield() {
  const rows = [
    ["users", "Student records"],
    ["card", "Payments & fees"],
    ["inbox", "Leads & conversations"],
    ["chart", "Reports & revenue"],
  ];
  return (
    <div
      className="vault"
      role="img"
      aria-label="Illustration: your student records, payments, leads and reports sit in a vault that only your team can open"
    >
      <div className="vault-head">
        <span className="vault-lock">
          <Icon name="lock" />
        </span>
        <span>
          <strong>Your data vault</strong>
          <small>Only your team can open it</small>
        </span>
        <b className="vault-tag">Locked</b>
      </div>
      <ul className="vault-rows">
        {rows.map(([icon, label]) => (
          <li key={label}>
            <i>
              <Icon name={icon} />
            </i>
            <span>{label}</span>
            <em>
              <Icon name="check" /> Yours alone
            </em>
          </li>
        ))}
      </ul>
      <div className="vault-foot">
        <Icon name="shield" />
        <span>We never access, sell, share or analyse it.</span>
      </div>
    </div>
  );
}

/* Three app screens for the student experience section */
export function StudentScreens() {
  return (
    <div className="phones">
      <div className="reveal" style={{ "--d": "0s" }}>
        <HomeScreen />
      </div>
      <div className="reveal" style={{ "--d": ".1s" }}>
        <LoginScreen />
      </div>
      <div className="reveal" style={{ "--d": ".2s" }}>
        <CheckoutScreen />
      </div>
    </div>
  );
}

/* AI chatbot conversation */
export function ChatbotMock() {
  const msgs = [
    [true, "What are the timings for the Class 10 Maths batch?"],
    [false, "Batch A runs Monday to Friday at 10:00 AM. Would you like a free demo class?"],
    [true, "Yes, this Saturday"],
    [false, "Done! I’ve booked your demo and sent the details on WhatsApp."],
  ];
  return (
    <div
      className="iv bot"
      role="img"
      aria-label="Illustration of an AI chatbot answering a student's question and booking a demo class"
    >
      <div className="iv-head">
        <strong className="bot-title">
          <span className="blogo">
            <Icon name="bot" />
          </span>
          Coachfyx assistant
        </strong>
        <span className="tag green">Replying instantly</span>
      </div>
      <div className="bot-msgs" aria-hidden="true">
        {msgs.map(([student, text], i) => (
          <div
            key={text}
            className={`bubble ${student ? "in" : "out"}`}
            style={{ "--k": i }}
          >
            {text}
          </div>
        ))}
        <div className="typing" style={{ "--k": msgs.length }}>
          <i />
          <i />
          <i />
        </div>
      </div>
      <div className="iv-foot" aria-hidden="true">
        <span>
          <Icon name="users" /> Lead captured
        </span>
        <span>
          <Icon name="calendar" /> Demo booked
        </span>
        <span>
          <Icon name="headset" /> Hands over to your team
        </span>
      </div>
    </div>
  );
}

/* One inbox for WhatsApp, Instagram and email */
export function InboxMock() {
  const rows = [
    ["Priya Sharma", "What are the fees?", "WhatsApp", "wa"],
    ["rohan.learns", "Is there a weekend batch?", "Instagram", "ig"],
    ["Anita Mehta", "Thanks! See you Saturday", "WhatsApp", "wa"],
    ["karan_s", "Sent a photo", "Instagram", "ig"],
    ["Meera Nair", "Please share the syllabus", "Email", "em"],
  ];
  return (
    <div
      className="iv inbox"
      role="img"
      aria-label="Illustration of one inbox showing WhatsApp, Instagram and email conversations"
    >
      <div className="iv-head">
        <strong>Inbox</strong>
        <span className="tag blue">3 channels</span>
      </div>
      <ul aria-hidden="true">
        {rows.map(([name, msg, channel, tone], i) => (
          <li key={name} style={{ "--k": i }}>
            <span className="avatar">{name[0].toUpperCase()}</span>
            <span>
              <strong>{name}</strong>
              <small>{msg}</small>
            </span>
            <em className={`chan-tag ${tone}`}>
              <Icon
                name={
                  tone === "wa" ? "whatsapp" : tone === "ig" ? "instagram" : "mail"
                }
              />
              {channel}
            </em>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* A Zoom class window (no Zoom logo — just a generic meeting) */
export function ZoomMock() {
  const names = ["Priya", "Rohan", "Anita", "Karan", "Meera", "Dev"];
  return (
    <div
      className="zm"
      role="img"
      aria-label="Illustration of a live class running on Zoom with students joined"
    >
      <div className="zm-bar" aria-hidden="true">
        <span className="zm-live">
          <i /> Live
        </span>
        <strong>Class 10 Maths · Zoom</strong>
        <span className="zm-count">
          <Icon name="users" /> 32 joined
        </span>
      </div>
      <div className="zm-grid" aria-hidden="true">
        {names.map((n, i) => (
          <div className={`zm-tile${i === 0 ? " speak" : ""}`} key={n}>
            <span className="avatar">{i === 0 ? "T" : n[0]}</span>
            <small>{i === 0 ? "Teacher" : n}</small>
          </div>
        ))}
      </div>
      <div className="zm-tools" aria-hidden="true">
        {["video", "message", "users", "bell"].map((icon) => (
          <i key={icon}>
            <Icon name={icon} />
          </i>
        ))}
        <span className="zm-end">End</span>
      </div>
    </div>
  );
}

/* Large dashboard for the "A dashboard that works for you" section */
export function DashboardFull() {
  const kpis = [
    ["Total students", "1,248", "+12% this term"],
    ["New admissions", "86", "+9 this week"],
    ["Pending fees", "₹1.2L", "14 reminders sent"],
    ["Revenue", "₹4.8L", "+18% vs last month"],
  ];
  const months = [38, 46, 41, 58, 52, 66, 61, 74, 70, 82, 78, 92];
  const stages = [
    ["Enquiry", 120, 100],
    ["Demo", 64, 54],
    ["Payment", 38, 32],
    ["Enrolled", 26, 22],
  ];
  const activity = [
    ["card", "Payment received", "Priya Sharma · Class 10 Maths", "2m"],
    ["message", "Welcome message sent", "New lead from website form", "9m"],
    ["video", "Live class reminder", "Batch A · tomorrow 10:00", "1h"],
    ["award", "Certificate issued", "Rohan Kumar · Algebra basics", "3h"],
  ];
  return (
    <div
      className="dash"
      role="img"
      aria-label="Illustration of a full Coachfyx dashboard with students, admissions, pending fees, revenue, attendance and recent activity"
    >
      <div className="mock-bar" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>app.yourinstitute.com/dashboard</span>
      </div>
      <div className="dash-body" aria-hidden="true">
        <div className="dash-kpis">
          {kpis.map(([label, value, note]) => (
            <div className="dash-kpi" key={label}>
              <small>{label}</small>
              <b>{value}</b>
              <em className="note">{note}</em>
            </div>
          ))}
        </div>
        <div className="dash-grid">
          <div className="dash-card span2">
            <div className="dash-head">
              <strong>Revenue</strong>
              <span className="tag green">Last 12 months</span>
            </div>
            <div className="report-bars">
              {months.map((h, i) => (
                <span key={i} style={{ "--h": `${h}%`, "--i": i }} />
              ))}
            </div>
          </div>
          <div className="dash-card">
            <div className="dash-head">
              <strong>Admissions pipeline</strong>
            </div>
            <ul className="pipe">
              {stages.map(([name, count, width]) => (
                <li key={name}>
                  <span>{name}</span>
                  <i>
                    <b style={{ width: `${width}%` }} />
                  </i>
                  <small>{count}</small>
                </li>
              ))}
            </ul>
          </div>
          <div className="dash-card">
            <div className="dash-head">
              <strong>Attendance</strong>
            </div>
            <div className="donut">
              <svg viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="48" className="d-track" />
                <circle cx="60" cy="60" r="48" className="d-fill" />
              </svg>
              <b>94%</b>
              <small>this month</small>
            </div>
          </div>
          <div className="dash-card span2">
            <div className="dash-head">
              <strong>Recent activity</strong>
            </div>
            <ul className="activity">
              {activity.map(([icon, title, text, time]) => (
                <li key={title}>
                  <span className="box-icon sm">
                    <Icon name={icon} />
                  </span>
                  <span>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </span>
                  <time>{time}</time>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="stage-note">Illustrative dashboard preview</p>
    </div>
  );
}

/* Small revenue report for the admin section */
export function ReportMock() {
  const bars = [38, 52, 44, 66, 58, 80, 92];
  return (
    <div
      className="report"
      role="img"
      aria-label="Illustration of a revenue report with growing monthly bars"
    >
      <div className="report-head">
        <strong>Revenue report</strong>
        <span className="tag green">This month</span>
      </div>
      <div className="report-bars">
        {bars.map((h, i) => (
          <span key={i} style={{ "--h": `${h}%`, "--i": i }} />
        ))}
      </div>
      <div className="report-rows">
        <div>
          <small>Pending fees</small>
          <b>12</b>
        </div>
        <div>
          <small>Top lead source</small>
          <b>Website</b>
        </div>
        <div>
          <small>Attendance</small>
          <b>94%</b>
        </div>
      </div>
      <p className="stage-note">Illustrative example</p>
    </div>
  );
}
