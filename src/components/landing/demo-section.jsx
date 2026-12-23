import Icon from "./icon";
import DemoForm from "./demo-form";
import { googleFormUrl } from "./content";

export default function DemoSection({
  id = "demo",
  eyebrow = "Free walkthrough",
  title = (
    <>
      See it <em>in action.</em>
    </>
  ),
  text = "Fill out the form and book a free walkthrough. We’ll show you how the platform fits your teaching model.",
}) {
  return (
    <section className="section demo" id={id}>
      <div className="wrap contact-grid">
        <div className="reveal">
          <div className="eyebrow">{eyebrow}</div>
          <h2>{title}</h2>
          <p className="demo-copy">{text}</p>
          <div className="demo-badge">
            <Icon name="calendar" /> Personal walkthrough · No commitment
          </div>
        </div>
        <div className="reveal" style={{ "--d": ".1s" }}>
          {googleFormUrl ? (
            <iframe
              className="gform"
              src={googleFormUrl}
              title="Book a free demo"
              loading="lazy"
            >
              Loading…
            </iframe>
          ) : (
            <DemoForm />
          )}
        </div>
      </div>
    </section>
  );
}
