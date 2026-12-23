import type { Metadata } from "next";
import { Fraunces, Inter, Nunito_Sans, Caveat } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { ThemeSelector } from "@/components/ui/ThemeSelector";
import { MetaPixelProvider } from "@/components/marketing/MetaPixelProvider";
import { GoogleAnalyticsProvider } from "@/components/marketing/GoogleAnalyticsProvider";
import { ArtAdvisorChatbot } from "@/components/chat/ArtAdvisorChatbot";

const inter = Inter({ subsets: ["latin"] });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-display" });
const nunito = Nunito_Sans({ subsets: ["latin"], variable: "--font-landing" });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-script" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://coachfyx.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Coachfyx | The Teaching & Coaching Platform You Own",
    template: "%s | Coachfyx",
  },
  description:
    "Own your complete coaching and LMS platform with Coachfyx. Manage admissions, AI chatbot, WhatsApp, Zoom classes, and payments. Book a free demo!",
  keywords: [
    "Coachfyx",
    "teaching platform you own",
    "coaching institute LMS",
    "education CRM and admissions",
    "AI chatbot for coaching institutes",
    "WhatsApp and Instagram inbox for teachers",
    "Zoom live classes management",
    "white-label student app",
    "one-time payment LMS software",
    "academy management platform",
  ],
  authors: [{ name: "Coachfyx", url: siteUrl }],
  creator: "Coachfyx",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Coachfyx",
    title: "Coachfyx | The Teaching & Coaching Platform You Own",
    description:
      "Own your complete coaching and LMS platform with Coachfyx. Manage admissions, AI chatbot, WhatsApp, Zoom classes, and payments. Book a free demo!",
    images: [
      {
        url: "/assets/logo.png",
        width: 1200,
        height: 630,
        alt: "Coachfyx Teaching & Coaching Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Coachfyx | The Teaching & Coaching Platform You Own",
    description:
      "Own your complete coaching and LMS platform with Coachfyx. Manage admissions, AI chatbot, WhatsApp, Zoom classes, and payments. Book a free demo!",
    images: ["/assets/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/assets/mark.svg",
    shortcut: "/assets/mark.svg",
    apple: "/assets/mark.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`theme-orange ${fraunces.variable} ${nunito.variable} ${caveat.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Montserrat:wght@600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${inter.className} text-text-primary min-h-screen bg-background`}>
        <AuthProvider>
          <MetaPixelProvider />
          <GoogleAnalyticsProvider />
          {children}
          <ArtAdvisorChatbot />
          {/* <ThemeSelector /> */}
        </AuthProvider>
      </body>
    </html>
  );
}
