import Icon from "./icon";

// "From enquiry to enrolled": five stages on a track. A glowing line fills
// from left to right while each stage lights up in turn. Pure CSS.
// chips = [[icon, label, tone]]
const stages = [
  {
    icon: "inbox",
    title: "Enquiry arrives",
    text: "From your ads, website and social chats, all in one place.",
    chips: [
      ["target", "Meta Ads", "meta"],
      ["globe", "Website", "web"],
      ["instagram", "Instagram", "ig"],
      ["whatsapp", "WhatsApp", "wa"],
    ],
  },
  {
    icon: "filter",
    title: "Checked",
    text: "Junk is set aside. Only genuine enquiries move on.",
    chips: [
      ["check", "Genuine", "ok"],
      ["x", "Set aside", "no"],
    ],
  },
  {
    icon: "bolt",
    title: "Instant reply",
    text: "The AI chatbot and WhatsApp answer straight away.",
    chips: [
      ["bot", "AI chatbot", "bot"],
      ["whatsapp", "WhatsApp", "wa"],
      ["mail", "Email", "mail"],
    ],
  },
  {
    icon: "calendar",
    title: "Follow-up & demo",
    text: "Reminders keep leads warm and a demo class gets booked.",
    chips: [
      ["bell", "Reminders", "mail"],
      ["zoom", "Zoom demo", "zoom"],
    ],
  },
  {
    icon: "award",
    title: "Enrolled",
    text: "Payment link, EMI and course access go out together.",
    chips: [
      ["card", "Payment", "pay"],
      ["layers", "EMI", "pay"],
      ["book", "Course access", "web"],
    ],
  },
];

export default function ConnectHub() {
  return (
    <div className="fl">
      <span className="fl-line" aria-hidden="true">
        <s />
      </span>
      <ol className="fl-track">
        {stages.map((s, i) => (
          <li className="fl-stage" key={s.title} style={{ "--k": i }}>
            <span className="fl-node">
              <Icon name={s.icon} />
              <b>{i + 1}</b>
            </span>
            <div className="fl-card">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="fl-chips">
                {s.chips.map(([icon, label, tone]) => (
                  <li className={tone} key={label}>
                    <Icon name={icon} /> {label}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
