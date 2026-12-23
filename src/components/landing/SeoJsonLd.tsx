import { faqList } from "./content";

export default function SeoJsonLd() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL || "https://coachfyx.com"
  ).replace(/\/$/, "");

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Coachfyx",
    url: siteUrl,
    logo: `${siteUrl}/assets/logo.png`,
    description:
      "Coachfyx is the complete teaching and coaching institute platform you own—combining admissions, AI chatbot, WhatsApp & Instagram inbox, Zoom classes, courses, and payments.",
  };

  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Coachfyx",
    applicationCategory: "EducationalApplication",
    operatingSystem: "Web, iOS, Android",
    url: siteUrl,
    description:
      "All-in-one teaching and coaching institute LMS platform you purchase once and own—featuring lead management, AI chatbot, WhatsApp & Instagram integration, Zoom live classes, and branded student apps.",
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqList.slice(0, 6).map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

