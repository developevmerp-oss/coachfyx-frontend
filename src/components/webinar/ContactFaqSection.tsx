"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { faqList } from "@/components/landing/content";

export default function ContactFaqSection({
  onScrollToRegister,
}: {
  onScrollToRegister?: () => void;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const items = faqList.slice(0, 6);

  return (
    <section id="faq" className="w-full bg-[#f8f7f2] py-16 sm:py-24">
      <div className="nav-width">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
          {/* Left Column: Heading at top, helper text + CTA pill at bottom */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-[#142729] leading-[1.12]">
                General Questions asked by customers.
              </h2>
            </div>

            <div className="max-w-sm">
              <p className="text-sm sm:text-base text-[#687775] leading-relaxed mb-5">
                Our friendly team is always here to help you with quick, clear,
                and reliable answers whenever needed.
              </p>
              <button
                type="button"
                onClick={onScrollToRegister}
                className="inline-flex items-center justify-center rounded-full bg-[#142729] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#155e63] cursor-pointer"
              >
                Book a Demo
              </button>
            </div>
          </div>

          {/* Right Column: Clean white accordion cards with +/- circle icon */}
          <div className="lg:col-span-7 flex flex-col gap-3.5">
            {items.map(([question, answer], idx) => {
              const isOpen = openIdx === idx;
              return (
                <div
                  key={question}
                  className="rounded-2xl border border-[#e5e9e5] bg-white transition-shadow duration-200 hover:shadow-[0_8px_24px_-12px_rgba(20,39,41,0.12)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-[17px] font-semibold text-[#142729] leading-snug">
                      {question}
                    </span>
                    <span
                      className={`shrink-0 flex h-6 w-6 items-center justify-center rounded-full border transition-colors ${
                        isOpen
                          ? "border-[#155e63] text-[#155e63]"
                          : "border-[#202b2c]/60 text-[#202b2c]/70"
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-5 pt-0 text-sm sm:text-[15px] text-[#687775] leading-relaxed">
                      {answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

