import LandingShell from "@/components/landing/LandingShell";
import LegalPage from "@/components/landing/legal-page";

export const metadata = {
  title: "Clear Refund Policy & Pre-Purchase Terms",
  description:
    "Review Coachfyx's transparent refund policy, onboarding commitments, and pre-purchase terms before buying your platform. Contact us anytime!",
  alternates: { canonical: "/refund" },
};

const sections = [
  [
    "Before you buy",
    [
      "Your free demo is no-commitment. We want you to be sure Coachfyx is right for you before you buy, so we will explain what is delivered, what is included and any separate costs up front.",
    ],
  ],
  [
    "Refunds on the software purchase",
    [
      "Refund terms for the Coachfyx software purchase are set out in your purchase agreement, which we will share with you and explain before you pay.",
    ],
  ],
  [
    "Third-party charges",
    [
      "Charges from third parties, such as payment gateways, hosting providers or messaging services, are set by those providers and may not be refundable by us.",
    ],
  ],
  [
    "Questions",
    [
      "If you have a question about a payment, contact us using the details on our Contact page and we will help.",
    ],
  ],
];

export default function Refund() {
  return (
    <LandingShell>
    <LegalPage
      title="Refund policy"
      intro="What to expect before and after you buy."
      sections={sections}
    />
  
    </LandingShell>
  );
}
