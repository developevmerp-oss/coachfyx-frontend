import Link from "next/link";
import Icon from "./icon";
import { SectionHead } from "./ui";
import { InboxMock } from "./visuals";

export default function MessagingSection() {
  return (
    <section className="section alt" id="messaging">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="WhatsApp & Instagram"
          title={
            <>
              Talk to students <em>where they already are.</em>
            </>
          }
          text="Bring WhatsApp and Instagram conversations into one inbox, so no message goes unanswered."
        />
        <div className="msg-grid">
          <div className="msg-cards">
            {[
              [
                "whatsapp",
                "WhatsApp",
                "Reply to new enquiries instantly, send broadcasts and class or fee reminders.",
                "/products/whatsapp",
              ],
              [
                "instagram",
                "Instagram",
                "Bring Instagram messages into your lead manager, and turn chats into admissions.",
                "/products/instagram",
              ],
            ].map(([icon, title, text, href], i) => (
              <Link
                href={href}
                className="card reveal"
                style={{ "--d": `${i * 0.1}s` }}
                key={title}
              >
                <div className="box-icon">
                  <Icon name={icon} />
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
                <span className="text-link">
                  Learn more <Icon name="arrow" />
                </span>
              </Link>
            ))}
          </div>
          <div className="reveal zoom" style={{ "--d": ".15s" }}>
            <InboxMock />
          </div>
        </div>
      </div>
    </section>
  );
}

