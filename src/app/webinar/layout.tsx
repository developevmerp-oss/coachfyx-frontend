import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Free Live Masterclass & Webinar Registration",
  description:
    "Reserve your free seat for our 90-minute live masterclass. Learn structured mastery, mindset, and monetization strategies. Register today!",
  keywords: [
    "free resin art webinar",
    "live resin art masterclass",
    "learn epoxy resin art online",
    "resin art business workshop",
    "Vrajangna Patel webinar",
    "Coachfyx masterclass",
  ],
  alternates: {
    canonical: "/webinar",
  },
  openGraph: {
    title: "Free Live Resin Art Masterclass | Coachfyx",
    description:
      "Join the 90-minute live resin art masterclass with Vrajangna Patel covering Mastery, Mindset, and Monetization.",
    url: "/webinar",
    type: "website",
  },
};

export default function WebinarLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

