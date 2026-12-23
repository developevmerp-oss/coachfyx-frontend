import LandingShell from "@/components/landing/LandingShell";
import LegalPage from "@/components/landing/legal-page";

export const metadata = {
  title: "Terms & Conditions for Platform Ownership",
  description:
    "Read the Coachfyx terms and conditions covering software licensing, data ownership, support plans, and acceptable use. Book a call for details!",
  alternates: { canonical: "/terms" },
};

const sections = [
  [
    "About these terms",
    [
      "These terms apply to your use of the Coachfyx website. Buying the Coachfyx software is covered by a separate agreement, which we will share with you and explain before you buy.",
    ],
  ],
  [
    "Using this website",
    [
      "You may use this website to learn about Coachfyx and to request a demo. Please give accurate information and do not misuse the site or try to interfere with how it works.",
    ],
  ],
  [
    "Information on this site",
    [
      "We work to keep the information on this website accurate, but features, availability and costs can change. Before you buy, we will confirm exactly what is included, what is delivered and any separate costs such as hosting, payment gateway fees, messaging charges, support renewals or upgrades.",
    ],
  ],
  [
    "Intellectual property",
    [
      "The Coachfyx name, logo and website content belong to us or our licensors. Please do not copy or reuse them without permission.",
    ],
  ],
  [
    "Liability",
    [
      "The website is provided as it is. To the extent the law allows, we are not responsible for losses that result from using the website or relying on its content.",
    ],
  ],
  [
    "Changes and contact",
    [
      "We may update these terms from time to time. The latest version will always be on this page. If you have questions, contact us using the details on our Contact page.",
    ],
  ],
];

export default function Terms() {
  return (
    <LandingShell>
    <LegalPage
      title="Terms & conditions"
      intro="The terms for using the Coachfyx website."
      sections={sections}
    />
  
    </LandingShell>
  );
}
