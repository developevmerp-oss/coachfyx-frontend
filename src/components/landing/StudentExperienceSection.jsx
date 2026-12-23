import { SectionHead } from "./ui";
import { StudentScreens } from "./visuals";
import { students } from "./content";

export default function StudentExperienceSection() {
  return (
    <section className="section">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Student experience"
          title={
            <>
              Learning made <em>simple.</em>
            </>
          }
          text="My courses, upcoming classes, learning progress, certificates and payments — in one clear place for every student."
        />
        <StudentScreens />
        <div className="cards three student-steps">
          {students.map(([icon, title, text], i) => (
            <article
              className="card reveal"
              style={{ "--d": `${i * 0.1}s` }}
              key={title}
            >
              <span className="step-badge static">{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

