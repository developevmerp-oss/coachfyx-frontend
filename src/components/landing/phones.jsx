import Icon from "./icon";

// A phone that looks like a real app: status bar, app header, content and a
// bottom tab bar. Used by the student section and the "Your own mobile app" tab.
function Device({ children, tabs = false, label }) {
  return (
    <div className="dv" role="img" aria-label={label}>
      <div className="dv-status" aria-hidden="true">
        <b>9:41</b>
        <span className="dv-island" />
        <span className="dv-icons">
          <i className="dv-sig" />
          <i className="dv-batt" />
        </span>
      </div>
      <div className="dv-screen" aria-hidden="true">
        {children}
      </div>
      {tabs && (
        <div className="dv-tabs" aria-hidden="true">
          {[
            ["grid", "Home", true],
            ["book", "Courses"],
            ["video", "Classes"],
            ["users", "Profile"],
          ].map(([icon, name, on]) => (
            <span className={`dv-tab${on ? " on" : ""}`} key={name}>
              <Icon name={icon} />
              {name}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* Student home: greeting, resume card, next class, courses */
export function HomeScreen({ notice = false }) {
  return (
    <Device tabs label="Illustration of a student app home screen with course progress and the next class">
      <div className="dv-top">
        <span className="blogo">Y</span>
        <span>
          <b>Hi, Priya 👋</b>
          <small>Your Institute</small>
        </span>
        <span className="dv-bell">
          <Icon name="bell" />
        </span>
      </div>
      {notice && (
        <div className="dv-banner">
          <Icon name="bell" /> Live class starts in 10 minutes
        </div>
      )}
      <div className="dv-hero">
        <small>Continue learning</small>
        <b>Class 10 Maths</b>
        <div className="dv-bar">
          <span style={{ width: "72%" }} />
        </div>
        <div className="dv-row light">
          <span>72% complete</span>
          <span>Lesson 12 of 17</span>
        </div>
      </div>
      <div className="dv-card dv-next">
        <span className="dv-thumb">
          <Icon name="video" />
        </span>
        <span>
          <small>Next class</small>
          <b>Sat · 10:00 AM</b>
        </span>
        <span className="dv-join">Join</span>
      </div>
      <div className="dv-label">My courses</div>
      {[
        ["Science", "40%"],
        ["English", "85%"],
      ].map(([name, pct]) => (
        <div className="dv-line" key={name}>
          <span className="dv-thumb sm">
            <Icon name="book" />
          </span>
          <span>
            <b>{name}</b>
            <div className="dv-bar thin">
              <span style={{ width: pct }} />
            </div>
          </span>
          <small>{pct}</small>
        </div>
      ))}
    </Device>
  );
}

/* Sign in with phone number */
export function LoginScreen() {
  return (
    <Device label="Illustration of a student app sign-in screen">
      <div className="dv-logo">Y</div>
      <div className="dv-center">
        <b>Your Institute</b>
        <small>Welcome back</small>
      </div>
      <div className="dv-field">
        <span className="dv-code">+91</span> Phone number
      </div>
      <div className="dv-btn">Send OTP</div>
      <div className="dv-or">
        <span /> or <span />
      </div>
      <div className="dv-btn ghost">
        <Icon name="mail" /> Continue with email
      </div>
      <small className="dv-fine">
        By continuing you agree to the terms of Your Institute.
      </small>
    </Device>
  );
}

/* Checkout: pay in full or in instalments */
export function CheckoutScreen() {
  return (
    <Device label="Illustration of a student app checkout with instalment options">
      <div className="dv-top">
        <span className="dv-bell back">
          <Icon name="arrow" />
        </span>
        <b>Checkout</b>
      </div>
      <div className="dv-card dv-next">
        <span className="dv-thumb">
          <Icon name="book" />
        </span>
        <span>
          <b>Class 10 Maths</b>
          <small>17 lessons · Certificate</small>
        </span>
      </div>
      <div className="dv-label">Choose how to pay</div>
      <div className="dv-opt on">
        <span className="dv-radio on" />
        <span>
          <b>Pay in full</b>
          <small>₹18,000</small>
        </span>
      </div>
      <div className="dv-opt">
        <span className="dv-radio" />
        <span>
          <b>3 instalments</b>
          <small>₹6,000 each</small>
        </span>
      </div>
      <div className="dv-row total">
        <span>Total</span>
        <b>₹18,000</b>
      </div>
      <div className="dv-btn">
        <Icon name="lock" /> Pay securely
      </div>
    </Device>
  );
}
