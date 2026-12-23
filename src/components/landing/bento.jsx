import Link from "next/link";
import Icon from "./icon";

// Each tile: [size, icon, title, text, extra]
const tiles = [
  {
    size: "wide",
    icon: "users",
    title: "Admissions & leads",
    text: "Every enquiry lands in one lead manager, gets an instant reply and a follow-up reminder.",
    href: "/products/lead-manager",
    visual: (
      <div className="bt-stages" aria-hidden="true">
        {["Enquiry", "Follow-up", "Demo", "Enrolled"].map((s, i) => (
          <span key={s} style={{ "--i": i }}>
            {s}
          </span>
        ))}
      </div>
    ),
  },
  {
    icon: "cap",
    title: "Student management",
    text: "Batches, course assignment and progress for every learner.",
  },
  {
    icon: "book",
    title: "Courses & batches",
    text: "Recorded lessons in modules and chapters, plus certificates on completion.",
    href: "/products/learning-platform",
  },
  {
    icon: "card",
    title: "Fees & payments",
    text: "Payment links, EMI and instalments, with automatic reminders and receipts.",
    visual: (
      <div className="bt-pay" aria-hidden="true">
        <span>
          <i style={{ width: "72%" }} />
        </span>
        <small>2 of 3 instalments paid</small>
      </div>
    ),
  },
  {
    icon: "video",
    title: "Live classes",
    text: "Run live classes on Zoom, with joining links, reminders and attendance handled for you.",
  },
  {
    size: "wide",
    icon: "message",
    title: "Communication",
    text: "WhatsApp, Instagram, email and push notifications — plus an AI chatbot that replies instantly.",
    href: "/products/whatsapp",
    visual: (
      <div className="bt-chat" aria-hidden="true">
        <span className="out">Your demo class is tomorrow at 10:00 🎓</span>
        <span className="in">See you there!</span>
      </div>
    ),
  },
  {
    size: "wide",
    icon: "chart",
    title: "Reports & analytics",
    text: "Revenue, lead sources, pending fees, progress and attendance at a glance.",
    visual: (
      <div className="bt-bars" aria-hidden="true">
        {[40, 62, 48, 75, 58, 90].map((h, i) => (
          <i key={i} style={{ "--h": `${h}%`, "--i": i }} />
        ))}
      </div>
    ),
  },
  {
    size: "wide",
    icon: "bolt",
    title: "Automation",
    text: "Set the rules once. Follow-ups, reminders and receipts run by themselves.",
    href: "/features#automate",
    visual: (
      <div className="bt-flow" aria-hidden="true">
        <span>New enquiry</span>
        <i />
        <span>Welcome message</span>
        <i />
        <span>Reminder</span>
      </div>
    ),
  },
];

export default function Bento() {
  return (
    <div className="bento">
      {tiles.map((t, i) => {
        const inner = (
          <>
            <div className="box-icon">
              <Icon name={t.icon} />
            </div>
            <h3>{t.title}</h3>
            <p>{t.text}</p>
            {t.visual}
            {t.href && (
              <span className="bt-more">
                Learn more <Icon name="arrow" />
              </span>
            )}
          </>
        );
        const cls = `bt reveal${t.size === "wide" ? " wide" : ""}`;
        const style = { "--d": `${(i % 4) * 0.07}s` };
        return t.href ? (
          <Link key={t.title} href={t.href} className={cls} style={style}>
            {inner}
          </Link>
        ) : (
          <div key={t.title} className={cls} style={style}>
            {inner}
          </div>
        );
      })}
    </div>
  );
}
