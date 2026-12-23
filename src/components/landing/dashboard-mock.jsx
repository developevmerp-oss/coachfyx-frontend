import Icon from "./icon";

const nav = [
  ["grid", "Overview"],
  ["users", "Leads"],
  ["cap", "Students"],
  ["book", "Courses"],
  ["video", "Live classes"],
  ["card", "Payments"],
  ["chart", "Reports"],
];

const leads = [
  ["PS", "Priya Sharma", "Demo booked", "blue"],
  ["RK", "Rohan Kumar", "Payment link sent", "purple"],
  ["AM", "Anita Mehta", "Enrolled", "green"],
];

// The illustration next to the home page headline
export default function DashboardMock() {
  return (
    <div className="mock-wrap">
      <div
        className="mock"
        role="img"
        aria-label="Illustration of the Coachfyx dashboard showing students, new leads and revenue"
      >
        <div className="mock-bar" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>app.yourinstitute.com</span>
        </div>
        <div className="mock-body" aria-hidden="true">
          <ul className="mock-side">
            {nav.map(([icon, label], i) => (
              <li key={label} className={i === 0 ? "on" : undefined}>
                <Icon name={icon} /> {label}
              </li>
            ))}
          </ul>
          <div className="mock-main">
            <div className="mock-hello">
              <div>
                <strong>Institute overview</strong>
                <small>Good morning — here’s today at a glance</small>
              </div>
              <span className="tag green">Live preview</span>
            </div>
            <div className="mock-stats">
              <div>
                <small>Students</small>
                <b>1,248</b>
              </div>
              <div>
                <small>New leads</small>
                <b>86</b>
              </div>
              <div>
                <small>Revenue</small>
                <b>₹4.8L</b>
              </div>
            </div>
            <div className="mock-chart">
              <svg viewBox="0 0 300 90" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#155e63" stopOpacity=".22" />
                    <stop offset="1" stopColor="#155e63" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#155e63" />
                    <stop offset="1" stopColor="#d69b53" />
                  </linearGradient>
                </defs>
                <path
                  className="area"
                  d="M0 70 C30 64 45 50 75 54 S125 70 155 44 S215 36 245 20 S285 14 300 8 V90 H0Z"
                  fill="url(#area)"
                />
                <path
                  className="draw"
                  d="M0 70 C30 64 45 50 75 54 S125 70 155 44 S215 36 245 20 S285 14 300 8"
                  fill="none"
                  stroke="url(#line)"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <ul className="mock-leads">
              {leads.map(([initials, name, status, tone]) => (
                <li key={name}>
                  <span className="avatar">{initials}</span>
                  <span>{name}</span>
                  <em className={`tag ${tone}`}>{status}</em>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="chip c1">
        <span className="dot green" /> Payment received
      </div>
      <div className="chip c2">
        <Icon name="message" /> Welcome message sent
      </div>
      <div className="chip c3">
        <Icon name="bell" /> Class reminder scheduled
      </div>
      <p className="mock-caption">Illustrative dashboard preview</p>
    </div>
  );
}
