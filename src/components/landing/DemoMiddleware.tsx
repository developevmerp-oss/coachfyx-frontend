"use client";

import React from "react";
import {
  Video,
  ChevronRight,
  MessageCircle,
  BarChart3,
  CalendarDays,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface DemoMiddlewareProps {
  isModal?: boolean;
  onClose?: () => void;
}

export default function DemoMiddleware({
  isModal = false,
  onClose,
}: DemoMiddlewareProps) {
  const router = useRouter();

  const handleVideoClick = () => {
    if (onClose) onClose();
    router.push("/book-a-demo");
  };

  return (
    <div
      className={`${
        isModal ? "rounded-3xl lg:rounded-[40px]" : "min-h-screen"
      } relative w-full bg-white flex items-center justify-between overflow-hidden`}
    >
      {/* Close button */}
      {isModal && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close demo modal"
          className="cursor-pointer absolute top-4 right-4 z-50 p-1.5 bg-slate-100 hover:bg-slate-200 rounded-full shadow-sm text-slate-400 hover:text-slate-700 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      )}

      {/* Left Illustration */}
      <div className="hidden lg:flex flex-1 items-end justify-end max-h-[320px] overflow-hidden">
        <img
          src="/assets/demo-left.svg"
          alt="Coachfyx dashboard walkthrough illustration"
          draggable={false}
          className="w-full max-w-[380px] h-auto object-contain object-right-bottom"
        />
      </div>

      {/* Center Content */}
      <div className="flex-shrink-0 w-full lg:w-auto max-w-sm mx-auto lg:mx-6 flex flex-col items-center py-8 px-4 z-10">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="text-xl sm:text-2xl font-bold text-[#1B253F] mb-1.5 tracking-tight leading-tight">
            Set up your Coachfyx demo
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Schedule a live walkthrough and see how Coachfyx works.
          </p>
        </div>

        {/* Main Card */}
        <button
          type="button"
          onClick={handleVideoClick}
          className="cursor-pointer group relative w-full bg-white rounded-[18px] p-3 sm:p-4 shadow-[0_6px_24px_-8px_rgba(0,0,0,0.12)] transition-all duration-300 flex items-center justify-between border border-slate-200 hover:shadow-[0_10px_32px_-8px_rgba(27,37,63,0.18)] hover:-translate-y-0.5"
        >
          <div className="flex items-center gap-3 ml-1">
            <div className="w-11 h-11 rounded-full bg-[#F6E9D6] flex items-center justify-center group-hover:scale-105 transition-transform duration-300 shrink-0">
              <Video className="w-5 h-5 text-[#B07A2E] fill-[#B07A2E]" />
            </div>
            <div className="text-left">
              <h2 className="text-sm sm:text-base font-semibold text-[#1B253F] mb-0.5">
                Video Meeting Setup
              </h2>
              <p className="text-[10px] sm:text-xs text-slate-500">
                Schedule a live walkthrough
              </p>
            </div>
          </div>
          <div className="mr-2 flex items-center justify-center shrink-0">
            <ChevronRight
              className="w-4 h-4 sm:w-5 sm:h-5 text-[#155E63] group-hover:translate-x-1 transition-transform"
              strokeWidth={2.5}
            />
          </div>
        </button>

        {/* Feature Badges */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-slate-400">
          <div className="flex items-center gap-1.5">
            <CalendarDays className="w-3.5 h-3.5 text-[#D69B53]" strokeWidth={2} />
            <span className="text-[10px] sm:text-xs font-medium text-slate-600 whitespace-nowrap">
              Personalized demo
            </span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <div className="flex items-center gap-1.5">
            <MessageCircle className="w-3.5 h-3.5 text-[#155E63]" strokeWidth={2} />
            <span className="text-[10px] sm:text-xs font-medium text-slate-600 whitespace-nowrap">
              Live Q&amp;A with experts
            </span>
          </div>
          <span className="hidden sm:inline text-slate-300">|</span>
          <div className="flex items-center gap-1.5">
            <BarChart3 className="w-3.5 h-3.5 text-[#D69B53]" strokeWidth={2} />
            <span className="text-[10px] sm:text-xs font-medium text-slate-600 whitespace-nowrap">
              See how it&apos;s done
            </span>
          </div>
        </div>
      </div>

      {/* Right Illustration */}
      <div className="hidden lg:flex flex-1 items-end justify-start max-h-[320px] overflow-hidden">
        <img
          src="/assets/demo-right.svg"
          alt="Coachfyx live video meeting illustration"
          draggable={false}
          className="w-full max-w-[380px] h-auto object-contain object-left-bottom"
        />
      </div>
    </div>
  );
}
