import Icon from "./icon";
import { CheckoutScreen, HomeScreen, LoginScreen } from "./phones";

// Three app screens side by side. A number badge under each phone lights up
// in turn (sign in, learn, pay) while the phones float gently.
const steps = [
  ["Sign in", "Students log in with their email or phone number.", "key", <LoginScreen key="l" />],
  ["Learn", "Courses, live classes and progress in one home screen.", "book", <HomeScreen key="h" />],
  ["Pay", "Full payment or EMI, right inside the app.", "card", <CheckoutScreen key="c" />],
];

export default function StudentApp() {
  return (
    <div className="sa">
      {steps.map(([title, text, icon, screen], i) => (
        <div className="sa-col" key={title} style={{ "--k": i }}>
          <div className="sa-phone">{screen}</div>
          <div className="sa-cap">
            <span className="sa-badge">
              <Icon name={icon} />
            </span>
            <div>
              <strong>
                <b>{i + 1}</b> {title}
              </strong>
              <small>{text}</small>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
