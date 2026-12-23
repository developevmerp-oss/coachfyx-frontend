import LandingShell from "@/components/landing/LandingShell";
import FaqPage from "@/components/landing/faq-page";
import { faqGroups } from "@/components/landing/content";

export const metadata = {
  title: "Frequently Asked Questions About Coachfyx",
  description:
    "Find clear answers about owning Coachfyx, one-time pricing, AI chatbot, Zoom classes, data security, and onboarding. Book a demo to learn more!",
  alternates: { canonical: "/faq" },
};

export default function Faq() {
  return (
    <LandingShell>
      <FaqPage groups={faqGroups} />
    </LandingShell>
  );
}
