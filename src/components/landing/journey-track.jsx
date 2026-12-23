import Icon from "./icon";

const stages = [
  ["inbox", "Enquiry", "Lands in your lead manager instantly."],
  ["bell", "Follow-up", "Reminders so no lead is forgotten."],
  ["calendar", "Demo", "Book trial sessions and nudge students."],
  ["card", "Payment", "Full payment or instalments via secure links."],
  ["receipt", "Enrolment", "Invoice sent and course access unlocked."],
  ["book", "Learning", "Students start learning right away."],
];

export default function JourneyTrack() {
  return (
    <ol className="track reveal">
      {stages.map(([icon, title, text], i) => (
        <li key={title} style={{ "--i": i }}>
          <span className="track-node">
            <Icon name={icon} />
          </span>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ol>
  );
}
