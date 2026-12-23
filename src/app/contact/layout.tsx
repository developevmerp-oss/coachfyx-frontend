import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contact & Free Masterclass Registration",
  description:
    "Register for the live Coachfyx walkthrough and masterclass, explore FAQs, and connect with our team. Reserve your free seat today!",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

