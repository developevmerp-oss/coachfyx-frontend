import "@/components/landing/landing.css";
import SiteHeader from "@/components/landing/site-header";
import SiteFooter from "@/components/landing/site-footer";
import BookDemoCalendar from "@/components/landing/BookDemoCalendar";

export const metadata = {
  title: "Book a Free 30 or 60 Min Coachfyx Demo",
  description:
    "Schedule a live 30-minute or 60-minute Coachfyx walkthrough for your coaching institute. Pick a time slot and see the platform in action!",
  alternates: { canonical: "/book-a-demo" },
};

export default function BookADemoPage() {
  return (
    <div className="min-h-screen bg-[#f8f7f2] text-[#1B253F]">
      <div className="coachfyx-landing js" style={{ minHeight: 0 }}>
        <SiteHeader />
      </div>

      <section className="relative overflow-hidden px-4 pt-32 pb-20 sm:px-6 lg:px-8">
        {/* Left faded decoration (matching evmerp-website Form.jsx) */}
        <div className="pointer-events-none absolute bottom-0 left-0 hidden w-[26%] opacity-25 lg:block">
          <img
            src="/assets/demo-left.svg"
            alt=""
            className="w-full h-auto"
          />
        </div>

        {/* Right faded decoration (matching evmerp-website Form.jsx) */}
        <div className="pointer-events-none absolute bottom-0 right-0 hidden w-[28%] opacity-25 lg:block">
          <img
            src="/assets/demo-right.svg"
            alt=""
            className="w-full h-auto"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-[1320px]">
          <div className="overflow-hidden rounded-[36px] bg-white shadow-[0_25px_70px_rgba(0,0,0,.08)] p-6 sm:p-10 md:p-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-center text-[#1B253F]">
              Schedule a Demo
            </h1>
            <p className="mt-3 text-slate-500 leading-7 text-center max-w-xl mx-auto">
              Select a suitable slot and connect with our Coachfyx specialists.
            </p>

            <div className="mt-8">
              <BookDemoCalendar />
            </div>
          </div>
        </div>
      </section>

      <div className="coachfyx-landing js" style={{ minHeight: 0 }}>
        <SiteFooter />
      </div>
    </div>
  );
}
