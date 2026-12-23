import "@/components/landing/landing.css";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import RevealObserver from "@/components/landing/reveal-observer";
import PendulumHero from "@/components/landing/pendulum-hero";
import HeroStripSection from "@/components/landing/HeroStripSection";
import AudienceSection from "@/components/landing/AudienceSection";
import PlatformBentoSection from "@/components/landing/PlatformBentoSection";
import AiChatbotSection from "@/components/landing/AiChatbotSection";
import MessagingSection from "@/components/landing/MessagingSection";
import ZoomClassesSection from "@/components/landing/ZoomClassesSection";
import ProductTourSection from "@/components/landing/ProductTourSection";
import JourneySection from "@/components/landing/JourneySection";
import AdminDashboardSection from "@/components/landing/AdminDashboardSection";
import BrandSection from "@/components/landing/BrandSection";
import OwnershipSection from "@/components/landing/OwnershipSection";
import DataSecuritySection from "@/components/landing/DataSecuritySection";
import StudentExperienceSection from "@/components/landing/StudentExperienceSection";
import ProofSection from "@/components/landing/ProofSection";
import SupportSection from "@/components/landing/SupportSection";
import FaqSection from "@/components/landing/FaqSection";
import DemoSection from "@/components/landing/demo-section";
import SeoJsonLd from "@/components/landing/SeoJsonLd";

export default function Home() {
  return (
    <div className="coachfyx-landing js">
      <SeoJsonLd />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <PendulumHero />
        <HeroStripSection />
        <AudienceSection />
        <PlatformBentoSection />
        <AiChatbotSection />
        <MessagingSection />
        <ZoomClassesSection />
        <ProductTourSection />
        <JourneySection />
        <AdminDashboardSection />
        <BrandSection />
        <OwnershipSection />
        <DataSecuritySection />
        <StudentExperienceSection />
        <ProofSection />
        <SupportSection />
        <FaqSection />
        <DemoSection
          eyebrow="Let’s talk"
          title={
            <>
              Let’s build your institute’s <em>future.</em>
            </>
          }
          text="Book a free walkthrough and we’ll show you how Coachfyx fits the way you teach. No commitment."
        />
      </main>
      <SiteFooter />
      <RevealObserver />
    </div>
  );
}
