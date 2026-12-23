import AutoSlides from "./auto-slides";
import { SectionHead } from "./ui";

const tour = [
  {
    src: "/assets/slides/dashboard.svg",
    alt: "Coachfyx dashboard with students, admissions, pending fees and revenue",
    title: "Dashboard",
    text: "Students, admissions, pending fees and revenue at a glance.",
  },
  {
    src: "/assets/slides/leads.svg",
    alt: "Lead manager board with enquiries, follow-ups, demos and enrolled students",
    title: "Lead manager",
    text: "Every enquiry in one board, from first message to enrolled.",
  },
  {
    src: "/assets/slides/ai-chatbot.svg",
    alt: "AI chatbot answering a student and its settings",
    title: "AI chatbot",
    text: "Instant answers to common questions, with a handover to your team.",
  },
  {
    src: "/assets/slides/zoom-classes.svg",
    alt: "Upcoming Zoom classes with joining links, reminders and attendance",
    title: "Zoom classes",
    text: "Live classes on Zoom, with links, reminders and attendance sorted.",
  },
  {
    src: "/assets/slides/payments.svg",
    alt: "Fee plan with instalments and a secure payment link",
    title: "Payments",
    text: "Payment links, instalments and receipts, all automatic.",
  },
  {
    src: "/assets/slides/instagram.svg",
    alt: "One inbox with WhatsApp, Instagram and email conversations",
    title: "WhatsApp & Instagram",
    text: "Every channel in one inbox, so no message goes unanswered.",
  },
  {
    src: "/assets/slides/reports.svg",
    alt: "Reports with revenue, attendance and lead sources",
    title: "Reports",
    text: "Revenue, attendance and lead sources, clearly reported.",
  },
  {
    src: "/assets/slides/student-app.svg",
    alt: "Student app screens: my learning, sign in and checkout",
    title: "Student app",
    text: "A simple place for students to learn, sign in and pay.",
  },
];

export default function ProductTourSection() {
  return (
    <section className="section" id="tour">
      <div className="wrap">
        <SectionHead
          center
          eyebrow="Product tour"
          title={
            <>
              See Coachfyx <em>in action.</em>
            </>
          }
          text="A quick look at the screens your team and students use every day."
        />
        <div className="reveal zoom">
          <AutoSlides slides={tour} />
        </div>
      </div>
    </section>
  );
}

