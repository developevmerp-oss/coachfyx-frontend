import Icon from "./icon";

// Animated "everything connects" panel: enquiries flow in from the left,
// pass through the Coachfyx lead hub, and replies flow out on the right.
// Pure CSS and SVG, so it needs no JavaScript.
const sources = [
  ["target", "Meta Ads", "Lead forms", "meta"],
  ["globe", "Your website", "Enquiry forms", "web"],
  ["instagram", "Instagram", "Messages", "ig"],
  ["whatsapp", "WhatsApp", "Chats", "wa"],
];
const outputs = [
  ["bot", "AI chatbot", "Instant replies", "bot"],
  ["mail", "Email", "Campaigns", "mail"],
  ["zoom", "Zoom", "Class links", "zoom"],
  ["card", "Payments", "Links & EMI", "pay"],
];
const events = [
  ["Meta ad", "New enquiry", "Aarav S."],
  ["Checked", "Genuine lead", "Passed on"],
  ["WhatsApp", "Welcome reply", "Sent"],
  ["Reminder", "Follow-up set", "Tomorrow"],
];

// row centres for 4 cards of 72px with a 14px gap
const ys = [36, 122, 208, 294];

function Card({ item, side }) {
  const [icon, title, text, tone] = item;
  return (
    <div className={`hub-card ${side}`}>
      <span className={`hub-ic ${tone}`}>
        <Icon name={icon} />
      </span>
      <span>
        <strong>{title}</strong>
        <small>{text}</small>
      </span>
    </div>
  );
}

function Lines({ side }) {
  const left = side === "in";
  return (
    <svg
      className="hub-lines"
      viewBox="0 0 140 330"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {ys.map((y, i) => {
        const d = left
          ? `M0 ${y} C70 ${y} 70 165 140 165`
          : `M0 165 C70 165 70 ${y} 140 ${y}`;
        const id = `hub-${side}-${i}`;
        return (
          <g key={id}>
            <path id={id} d={d} className="hub-path" />
            <circle r="3.2" className={`hub-dot ${side}`}>
              <animateMotion
                dur="3.2s"
                begin={`${i * 0.8}s`}
                repeatCount="indefinite"
                keyPoints="0;1"
                keyTimes="0;1"
                calcMode="linear"
              >
                <mpath href={`#${id}`} />
              </animateMotion>
            </circle>
          </g>
        );
      })}
    </svg>
  );
}

export default function ChannelHub() {
  return (
    <div className="hub">
      <div className="hub-pills" aria-hidden="true">
        <span className="in">
          <Icon name="arrow" /> Leads in
        </span>
        <span className="mid">
          <Icon name="filter" /> Filtered &amp; organised
        </span>
        <span className="out">
          Replies out <Icon name="arrow" />
        </span>
      </div>

      <div className="hub-grid">
        <div className="hub-col">
          {sources.map((item) => (
            <Card item={item} side="in" key={item[1]} />
          ))}
        </div>
        <Lines side="in" />

        <div className="hub-core">
          <div className="hub-core-head">
            <span className="hub-logo">
              <img src="/assets/mark.svg" alt="" width="34" height="34" />
            </span>
            <span>
              <strong>Coachfyx</strong>
              <small>Lead hub</small>
            </span>
            <em className="hub-live">
              <i /> Live
            </em>
          </div>
          <div className="hub-stream">
            <small>
              <Icon name="bolt" /> Happening now
            </small>
            <ul>
              {events.map(([tag, text, who], i) => (
                <li key={tag} style={{ "--k": i }}>
                  <i />
                  <span>
                    <b>{tag}</b> · {text}
                  </span>
                  <em>{who}</em>
                </li>
              ))}
            </ul>
          </div>
          <div className="hub-kpis">
            <span>
              <Icon name="shield" />
              <strong>Genuine only</strong>
              <small>Junk set aside</small>
            </span>
            <span>
              <Icon name="inbox" />
              <strong>One inbox</strong>
              <small>Every channel</small>
            </span>
          </div>
        </div>

        <Lines side="out" />
        <div className="hub-col">
          {outputs.map((item) => (
            <Card item={item} side="out" key={item[1]} />
          ))}
        </div>
      </div>

      <ul className="hub-legend">
        <li>
          <i className="a" /> Enquiries from every source
        </li>
        <li>
          <i className="b" /> Junk filtered before your team sees it
        </li>
        <li>
          <i className="c" /> Replies and reminders sent for you
        </li>
      </ul>
    </div>
  );
}
