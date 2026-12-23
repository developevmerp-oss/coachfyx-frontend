"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles, Video, MonitorPlay, Clock, Calendar, Radio } from "lucide-react";
import { API_BASE_URL, getImageUrl } from "@/config/api";
import { getComputedTierPricing, formatOfferExpiryDate } from "@/utils/tierPricing";

interface DashboardHighlightsSliderProps {
  token: string | null;
  campaignOffers?: any[];
  liveTiers?: any[];
  studentLevelCode?: string;
  variant?: "banner" | "card";
  layout?: "slider" | "grid";
  fallback?: React.ReactNode;
  onSlidesCountChange?: (count: number) => void;
}

interface SliderSlide {
  id: string;
  kind: "offer" | "webinar" | "class";
  image?: string;
  eyebrow: string;
  headline: string;
  subHeadline: string;
  title: string;
  description: string;
  priceText?: string;
  originalPriceText?: string;
  ctaLabel: string;
  ctaHref: string;
  metaText: string;
  // Date-card fields for webinar / live class (no image)
  dayNum?: string;
  monthYear?: string;
  weekdayTime?: string;
  durationText?: string;
  extraBadge?: string;
  endDate?: string | null;
  membershipName?: string;
}

const OfferCountdown = ({ endDate, fallbackText }: { endDate?: string | null; fallbackText: string }) => {
  const [timeLeft, setTimeLeft] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);

  useEffect(() => {
    if (!endDate) {
      setTimeLeft(null);
      return;
    }
    const targetMs = new Date(endDate).getTime();
    if (isNaN(targetMs)) {
      setTimeLeft(null);
      return;
    }

    const update = () => {
      const diff = Math.max(0, targetMs - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);
      setTimeLeft({ days, hours, minutes, seconds });
    };

    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [endDate]);

  if (!endDate || !timeLeft) {
    return <span className="text-xs font-medium text-emerald-100/75">{fallbackText}</span>;
  }

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-100/75">
      <span className="font-medium">Offer ends in</span>
      <div className="inline-flex items-center gap-1.5 font-mono">
        {timeLeft.days > 0 && (
          <>
            <span className="px-2 py-1 rounded-md bg-[#155e63] border border-white/10 text-white font-bold text-xs leading-none">
              {pad(timeLeft.days)}
            </span>
            <span className="text-[11px] text-emerald-200/60">d</span>
          </>
        )}
        <span className="px-2 py-1 rounded-md bg-[#155e63] border border-white/10 text-white font-bold text-xs leading-none">
          {pad(timeLeft.hours)}
        </span>
        <span className="text-[11px] text-emerald-200/60">h</span>
        <span className="px-2 py-1 rounded-md bg-[#155e63] border border-white/10 text-white font-bold text-xs leading-none">
          {pad(timeLeft.minutes)}
        </span>
        <span className="text-[11px] text-emerald-200/60">m</span>
        <span className="px-2 py-1 rounded-md bg-[#155e63] border border-white/10 text-[#d69b53] font-bold text-xs leading-none">
          {pad(timeLeft.seconds)}
        </span>
        <span className="text-[11px] text-emerald-200/60">s</span>
      </div>
    </div>
  );
};

export const DashboardHighlightsSlider = ({
  token,
  campaignOffers = [],
  liveTiers = [],
  studentLevelCode = "GENERAL",
  variant = "banner",
  layout = "slider",
  fallback = null,
  onSlidesCountChange,
}: DashboardHighlightsSliderProps) => {
  const [upcomingWebinar, setUpcomingWebinar] = useState<any | null>(null);
  const [upcomingClass, setUpcomingClass] = useState<any | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!token) return;
    const headers = { Authorization: `Bearer ${token}` };
    const now = Date.now();

    fetch(`${API_BASE_URL}/webinar/events`, { headers })
      .then((r) => r.json())
      .then((res) => {
        const list = Array.isArray(res?.data) ? res.data : [];
        const next = list
          .filter((w: any) => {
            if (w.status === "completed" || w.status === "cancelled") return false;
            const startMs = new Date(w.scheduledAt).getTime();
            const durationMs = (Number(w.durationMinutes) || 90) * 60 * 1000;
            return !isNaN(startMs) && startMs + durationMs >= now;
          })
          .sort(
            (a: any, b: any) =>
              new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
          );
        if (next.length > 0) setUpcomingWebinar(next[0]);
      })
      .catch(() => { });

    fetch(`${API_BASE_URL}/classes`, { headers })
      .then((r) => r.json())
      .then((res) => {
        const list = Array.isArray(res?.data) ? res.data : [];
        const next = list
          .filter((c: any) => {
            if (c.status === "completed" || c.status === "cancelled") return false;
            const startMs = new Date(c.scheduledAt).getTime();
            const durationMs = (Number(c.durationMinutes) || 60) * 60 * 1000;
            return !isNaN(startMs) && startMs + durationMs >= now;
          })
          .sort(
            (a: any, b: any) =>
              new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
          );
        if (next.length > 0) setUpcomingClass(next[0]);
      })
      .catch(() => { });
  }, [token]);

  const now = Date.now();
  const activeOffer = Array.isArray(campaignOffers)
    ? campaignOffers.find(
      (o: any) =>
        o.isActive !== false &&
        (!o.startDate || new Date(o.startDate).getTime() <= now) &&
        (!o.endDate || new Date(o.endDate).getTime() >= now)
    )
    : null;

  const slides: SliderSlide[] = [];

  if (activeOffer) {
    const isAllMemberships = !activeOffer.levelCode || activeOffer.levelCode.toUpperCase() === "ALL";
    const targetCode = isAllMemberships ? "L1" : activeOffer.levelCode.toUpperCase();
    const pricing = getComputedTierPricing(targetCode, liveTiers, campaignOffers);
    const membershipLabel = isAllMemberships ? "All Memberships" : `${pricing.name} (${targetCode})`;
    const discountText =
      activeOffer.discountType === "percentage"
        ? `${activeOffer.discountValue}%`
        : `₹${Number(activeOffer.discountValue || 0).toLocaleString("en-IN")}`;
    const formattedEnd = formatOfferExpiryDate(activeOffer.endDate);

    slides.push({
      id: `offer_${activeOffer.id}`,
      kind: "offer",
      image: activeOffer.imageUrl ? getImageUrl(activeOffer.imageUrl) : undefined,
      eyebrow: isAllMemberships
        ? "LIMITED TIME · ALL MEMBERSHIPS"
        : `LIMITED TIME · ${pricing.name.toUpperCase()}`,
      headline: discountText,
      subHeadline: "OFF",
      title: activeOffer.title || "Upgrade your creative journey",
      description:
        activeOffer.bannerText && activeOffer.bannerText !== activeOffer.title
          ? `${activeOffer.bannerText} — Applicable on ${membershipLabel}.`
          : `Get ${discountText} off on ${membershipLabel} — unlock courses, live classes & certificates at a special price.`,
      priceText: !isAllMemberships && pricing?.hasOffer ? pricing.finalPrice : undefined,
      originalPriceText: !isAllMemberships && pricing?.hasOffer ? pricing.originalPrice : undefined,
      ctaLabel: `Claim ${discountText} off`,
      ctaHref: `/student/courses?level=${encodeURIComponent(targetCode)}`,
      metaText: formattedEnd ? `Valid till ${formattedEnd}` : "Limited-time offer",
      endDate: activeOffer.endDate || null,
      membershipName: membershipLabel,
    });
  }

  if (upcomingWebinar) {
    const d = new Date(upcomingWebinar.scheduledAt);
    const valid = !isNaN(d.getTime());
    const datePart = valid
      ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }).toUpperCase()
      : "UPCOMING";
    const timePart = valid
      ? d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }).toUpperCase() + " IST"
      : "";

    slides.push({
      id: `webinar_${upcomingWebinar.id}`,
      kind: "webinar",
      eyebrow:
        upcomingWebinar.status === "live"
          ? "LIVE WEBINAR IN PROGRESS"
          : "UPCOMING LIVE WEBINAR",
      headline: datePart,
      subHeadline: timePart,
      title: upcomingWebinar.title,
      description:
        upcomingWebinar.description ||
        "Learn live resin art techniques and get your questions answered.",
      ctaLabel: upcomingWebinar.isRegistered ? "Join webinar" : "Register now",
      ctaHref: "/student/webinar",
      metaText: upcomingWebinar.isRegistered ? "Seat confirmed" : "Free live session",
      dayNum: valid ? String(d.getDate()).padStart(2, "0") : "--",
      monthYear: valid
        ? d.toLocaleDateString("en-IN", { month: "long", year: "numeric" })
        : "Upcoming",
      weekdayTime: valid
        ? `${d.toLocaleDateString("en-IN", { weekday: "long" })} · ${timePart}`
        : "",
      durationText: `${upcomingWebinar.durationMinutes || 60} mins`,
      extraBadge: `${upcomingWebinar.totalSeats || 500} Seats`,
    });
  }

  if (upcomingClass) {
    const d = new Date(upcomingClass.scheduledAt);
    const valid = !isNaN(d.getTime());
    const datePart = valid
      ? d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }).toUpperCase()
      : "UPCOMING";
    const timePart = valid
      ? d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }).toUpperCase() + " IST"
      : "";
    const isLiveClassAccessible = ["L1", "L2", "L3", "L3+"].includes(studentLevelCode);

    slides.push({
      id: `class_${upcomingClass.id}`,
      kind: "class",
      eyebrow:
        upcomingClass.status === "live"
          ? "LIVE COACHING CLASS NOW"
          : "UPCOMING LIVE CLASS",
      headline: datePart,
      subHeadline: timePart,
      title: upcomingClass.title,
      description: upcomingClass.instructor
        ? `Interactive live coaching session with ${upcomingClass.instructor}.`
        : "Join your upcoming live mentor coaching class.",
      ctaLabel: isLiveClassAccessible ? "View live class" : "Unlock live classes",
      ctaHref: isLiveClassAccessible ? "/student/classes" : "/student/courses",
      metaText: isLiveClassAccessible ? "Included in membership" : "L1+ membership",
      dayNum: valid ? String(d.getDate()).padStart(2, "0") : "--",
      monthYear: valid
        ? d.toLocaleDateString("en-IN", { month: "long", year: "numeric" })
        : "Upcoming",
      weekdayTime: valid
        ? `${d.toLocaleDateString("en-IN", { weekday: "long" })} · ${timePart}`
        : "",
      durationText: `${upcomingClass.durationMinutes || 60} mins`,
      extraBadge: upcomingClass.instructor || "Live Mentor",
    });
  }

  useEffect(() => {
    if (slides.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, isPaused]);

  useEffect(() => {
    onSlidesCountChange?.(slides.length);
  }, [slides.length, onSlidesCountChange]);

  useEffect(() => {
    if (activeIndex >= slides.length && slides.length > 0) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  if (slides.length === 0) return <>{fallback}</>;

  if (layout === "grid") {
    const offerSlide = slides.find((s) => s.kind === "offer");
    const classSlide = slides.find((s) => s.kind === "class");
    const webinarSlide = slides.find((s) => s.kind === "webinar");
    const hasRightCards = Boolean(classSlide || webinarSlide);

    const renderOfferCard = (slide: SliderSlide) => (
      <div
        key={slide.id}
        className="relative overflow-hidden rounded-3xl p-5 sm:p-7 h-full min-h-[16rem] shadow-md bg-gradient-to-br from-[#142729] via-[#155e63] to-[#0f1f21] border border-[#1d6b70] text-white flex flex-col justify-between"
      >
        {/* Background Clip-Path Shapes & Concentric Rings with Opacity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-6 -right-6 w-64 h-64 bg-[#d69b53]/[0.07]"
          style={{ clipPath: "polygon(30% 0%, 100% 0%, 100% 85%, 65% 75%, 45% 40%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-1/3 w-72 h-48 bg-[#d99b43]/[0.12] blur-2xl"
          style={{ clipPath: "ellipse(65% 55% at 50% 70%)" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#d69b53]/10 blur-3xl"
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -top-4 -right-4 w-44 h-44 text-[#d69b53]/15"
          viewBox="0 0 160 160"
          fill="none"
        >
          <circle cx="140" cy="20" r="42" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="140" cy="20" r="68" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="140" cy="20" r="94" stroke="currentColor" strokeWidth="1" />
        </svg>

        {slide.image && (
          <>
            <img
              src={slide.image}
              alt={slide.title}
              className="absolute inset-0 w-full h-full object-contain object-right"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, rgba(14,45,29,0.97) 0%, rgba(14,45,29,0.88) 48%, rgba(14,45,29,0.16) 100%)",
              }}
            />
          </>
        )}

        <div className="relative z-10 flex flex-col justify-between h-full gap-4 max-w-xl">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f8f7f2] text-[#142729] text-[11px] font-extrabold uppercase tracking-wider shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#155e63] shrink-0" />
              <span>{slide.eyebrow}</span>
            </span>

            <h3 className="text-2xl sm:text-3xl lg:text-[2.25rem] font-black mt-3.5 leading-[1.08] tracking-tight text-white line-clamp-2">
              {slide.title}
            </h3>
            <div className="flex items-baseline gap-2 mt-1 flex-wrap">
              <span className="text-2xl sm:text-3xl lg:text-[2.25rem] font-black leading-[1.08] tracking-tight text-[#d69b53]">
                {slide.headline} {slide.subHeadline}
              </span>
            </div>

            <p className="text-xs sm:text-sm mt-2.5 line-clamp-2 leading-relaxed text-emerald-100/80">
              {slide.description}
            </p>
          </div>

          <div className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center gap-3.5">
              {(slide.priceText || slide.originalPriceText) && (
                <div className="flex items-baseline gap-2">
                  {slide.originalPriceText && (
                    <span className="text-xs sm:text-sm line-through text-emerald-200/50">
                      {slide.originalPriceText}
                    </span>
                  )}
                  {slide.priceText && (
                    <span className="text-xl sm:text-2xl font-black text-white">
                      {slide.priceText}
                    </span>
                  )}
                </div>
              )}

              <Link
                href={slide.ctaHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#d69b53] hover:bg-[#c28740] text-[#142729] text-xs sm:text-sm font-bold shadow-sm transition-colors"
              >
                <span>{slide.ctaLabel}</span>
                <ArrowRight size={15} />
              </Link>
            </div>

            <OfferCountdown endDate={slide.endDate} fallbackText={slide.metaText} />
          </div>
        </div>
      </div>
    );

    const isSingleRightCard = Boolean(classSlide) !== Boolean(webinarSlide);

    const renderClassCard = (slide: SliderSlide, isExpanded = false) => (
      <div
        key={slide.id}
        className={`relative overflow-hidden rounded-3xl flex-1 shadow-md bg-gradient-to-br from-[#ff7654] to-[#f05438] border border-[#ff896b]/40 text-white flex flex-col justify-between gap-3 ${
          isExpanded ? "p-5 sm:p-6" : "p-4 sm:p-5"
        }`}
      >
        <svg
          aria-hidden="true"
          className={`pointer-events-none absolute -top-2 -right-2 text-white/20 ${isExpanded ? "w-32 h-32" : "w-24 h-24"}`}
          viewBox="0 0 120 120"
          fill="none"
        >
          <circle cx="110" cy="10" r="34" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
          <circle cx="110" cy="10" r="52" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
          <circle cx="110" cy="10" r="70" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
        </svg>

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-[11px] font-bold">
              <Radio size={12} />
              <span>{slide.eyebrow}</span>
            </span>
            {slide.durationText && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-white text-[11px] font-semibold">
                <Clock size={11} />
                <span>{slide.durationText}</span>
              </span>
            )}
          </div>

          <h3 className={`font-extrabold leading-snug text-white ${isExpanded ? "text-lg sm:text-xl mt-4 line-clamp-2" : "text-base sm:text-lg mt-2.5 line-clamp-1"}`}>
            {slide.title}
          </h3>
          <p className={`text-white/85 leading-relaxed ${isExpanded ? "text-xs sm:text-sm mt-2 line-clamp-3" : "text-xs mt-1 line-clamp-1"}`}>
            {slide.description}
          </p>

          {isExpanded && (slide.weekdayTime || slide.extraBadge) && (
            <div className="mt-4 p-3 rounded-2xl bg-white/15 border border-white/15 flex items-center justify-between gap-2 flex-wrap text-xs">
              {slide.weekdayTime && (
                <span className="font-semibold text-white flex items-center gap-1.5">
                  <Calendar size={13} />
                  <span>{slide.weekdayTime}</span>
                </span>
              )}
              {slide.extraBadge && (
                <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white font-bold text-[11px]">
                  {slide.extraBadge}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 pt-1 flex-wrap">
          <Link
            href={slide.ctaHref}
            className={`inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-stone-50 text-[#d94326] text-xs font-bold shadow-sm transition-colors ${
              isExpanded ? "px-5 py-2.5" : "px-4 py-2"
            }`}
          >
            <span>{slide.ctaLabel}</span>
            <ArrowRight size={13} />
          </Link>
          <span className="text-[11px] font-semibold text-white/90">
            {slide.headline}{slide.subHeadline ? ` · ${slide.subHeadline}` : ""}
          </span>
        </div>
      </div>
    );

    const renderWebinarCard = (slide: SliderSlide, isExpanded = false) => (
      <div
        key={slide.id}
        className={`relative overflow-hidden rounded-3xl flex-1 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.05)] bg-white border border-stone-200/90 text-stone-900 flex flex-col justify-between gap-3 ${
          isExpanded ? "p-5 sm:p-6" : "p-4 sm:p-5"
        }`}
      >
        {isExpanded && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-10 w-36 h-36 rounded-full bg-[#ece9fe]/50 blur-xl"
          />
        )}

        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ece9fe] text-[#5b46e5] text-[11px] font-bold">
              <Video size={12} />
              <span>{slide.eyebrow}</span>
            </span>
            {slide.durationText && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-stone-100 border border-stone-200 text-stone-600 text-[11px] font-semibold">
                <MonitorPlay size={11} />
                <span>{slide.durationText}</span>
              </span>
            )}
          </div>

          <div className={`flex items-start gap-3 ${isExpanded ? "mt-4" : "mt-2.5"}`}>
            {slide.dayNum && (
              <div className={`rounded-xl bg-[#142729] text-white flex flex-col items-center justify-center shrink-0 ${
                isExpanded ? "w-13 h-13" : "w-11 h-11"
              }`}>
                <span className={`${isExpanded ? "text-base" : "text-sm"} font-black leading-none`}>{slide.dayNum}</span>
                <span className="text-[9px] font-bold uppercase text-[#d69b53] mt-0.5">
                  {slide.headline?.replace(/\d+/g, "").trim() || "LIVE"}
                </span>
              </div>
            )}
            <div className="min-w-0">
              <h3 className={`font-extrabold leading-snug text-stone-900 ${
                isExpanded ? "text-base sm:text-lg line-clamp-2" : "text-sm sm:text-base line-clamp-1"
              }`}>
                {slide.title}
              </h3>
              <p className={`text-stone-500 leading-relaxed ${
                isExpanded ? "text-xs sm:text-sm mt-1.5 line-clamp-3" : "text-xs mt-0.5 line-clamp-1"
              }`}>
                {slide.description}
              </p>
            </div>
          </div>

          {isExpanded && (slide.weekdayTime || slide.extraBadge) && (
            <div className="mt-4 p-3 rounded-2xl bg-stone-50 border border-stone-200/80 flex items-center justify-between gap-2 flex-wrap text-xs">
              {slide.weekdayTime && (
                <span className="font-semibold text-stone-700 flex items-center gap-1.5">
                  <Calendar size={13} className="text-[#5b46e5]" />
                  <span>{slide.weekdayTime}</span>
                </span>
              )}
              {slide.extraBadge && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#ece9fe] text-[#5b46e5] font-bold text-[11px]">
                  {slide.extraBadge}
                </span>
              )}
            </div>
          )}
        </div>

        <div className="relative z-10 flex items-center justify-between gap-2 pt-1 flex-wrap">
          <Link
            href={slide.ctaHref}
            className={`inline-flex items-center gap-1.5 rounded-full bg-[#142729] hover:bg-[#155e63] text-white text-xs font-bold transition-colors shadow-xs ${
              isExpanded ? "px-5 py-2.5" : "px-4 py-2"
            }`}
          >
            <span>{slide.ctaLabel}</span>
            <ArrowRight size={13} />
          </Link>
          <span className="text-[11px] font-medium text-stone-500">
            {slide.metaText}
          </span>
        </div>
      </div>
    );

    if (offerSlide && hasRightCards) {
      return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5 items-stretch">
          <div className="lg:col-span-8 min-w-0">{renderOfferCard(offerSlide)}</div>
          <div className="lg:col-span-4 min-w-0 flex flex-col gap-4">
            {classSlide && renderClassCard(classSlide, isSingleRightCard)}
            {webinarSlide && renderWebinarCard(webinarSlide, isSingleRightCard)}
          </div>
        </div>
      );
    }

    if (offerSlide) {
      return <div className="w-full">{renderOfferCard(offerSlide)}</div>;
    }

    return (
      <div
        className={`grid grid-cols-1 ${
          classSlide && webinarSlide ? "lg:grid-cols-2" : ""
        } gap-4 md:gap-5 items-stretch`}
      >
        {classSlide && renderClassCard(classSlide, true)}
        {webinarSlide && renderWebinarCard(webinarSlide, true)}
      </div>
    );
  }

  if (variant === "card") {
    return (
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="relative overflow-hidden rounded-3xl shadow-md min-h-[16rem] sm:min-h-[17.5rem] h-full flex flex-col"
      >
        <div className="grid flex-1 h-full">
          {slides.map((slide, idx) => {
            const isCurrent = idx === activeIndex;
            const isOffer = slide.kind === "offer";
            const isWebinar = slide.kind === "webinar";

            return (
              <div
                key={slide.id}
                aria-hidden={!isCurrent}
                className={`col-start-1 row-start-1 relative overflow-hidden rounded-3xl flex flex-col justify-between p-4 sm:p-5 transition-opacity duration-500 ${
                  isOffer
                    ? "bg-gradient-to-br from-[#142729] via-[#155e63] to-[#0f1f21] border border-[#1d6b70] text-white"
                    : isWebinar
                      ? "bg-white border border-stone-200/90 text-stone-900"
                      : "bg-gradient-to-br from-[#ff7654] to-[#f05438] border border-[#ff896b]/40 text-white"
                } ${
                  isCurrent
                    ? "opacity-100 z-10 pointer-events-auto"
                    : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                {/* Decorative Glow for Offer Card */}
                {isOffer && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-16 -right-16 w-56 h-56 rounded-full bg-[#d69b53]/10 blur-2xl"
                  />
                )}

                {slide.kind === "class" && (
                  <>
                    <svg
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-2 -right-2 w-24 h-24 text-white/20"
                      viewBox="0 0 120 120"
                      fill="none"
                    >
                      <circle cx="110" cy="10" r="34" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
                      <circle cx="110" cy="10" r="52" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
                      <circle cx="110" cy="10" r="70" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
                    </svg>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-8 -right-6 w-36 h-36 bg-white/10"
                      style={{ clipPath: "circle(50% at 50% 50%)" }}
                    />
                  </>
                )}

                {/* Offer Background Image */}
                {isOffer && slide.image && (
                  <>
                    <img
                      src={slide.image}
                      alt={slide.title}
                      className="absolute inset-0 w-full h-full object-contain object-right"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(90deg, rgba(14,45,29,0.97) 0%, rgba(14,45,29,0.88) 48%, rgba(14,45,29,0.18) 100%)",
                      }}
                    />
                  </>
                )}

                {/* Card Content */}
                <div className="relative z-10 flex flex-col justify-between h-full gap-3">
                  <div className="min-w-0 max-w-md">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        {isWebinar ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ece9fe] text-[#5b46e5] text-xs font-bold">
                            <Video size={13} />
                            <span>{slide.eyebrow}</span>
                          </span>
                        ) : isOffer ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white text-[#142729] text-xs font-bold shadow-xs">
                            <Sparkles size={11} className="text-[#4a8512]" />
                            <span>Special Offer</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-xs font-bold">
                            <Radio size={13} />
                            <span>{slide.eyebrow}</span>
                          </span>
                        )}

                        {slide.durationText && (
                          <span
                            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold ${
                              isWebinar
                                ? "bg-stone-100 border border-stone-200 text-stone-600"
                                : "bg-white/15 border border-white/20 text-white"
                            }`}
                          >
                            <Clock size={12} />
                            <span>{slide.durationText}</span>
                          </span>
                        )}
                      </div>

                      <div className="flex items-baseline gap-2 mt-2.5 flex-wrap">
                        <span
                          className={`text-2xl sm:text-3xl font-black leading-none tracking-tight ${
                            isOffer ? "text-white" : isWebinar ? "text-[#142729]" : "text-white"
                          }`}
                        >
                          {slide.headline}
                        </span>
                        {slide.subHeadline && (
                          <span
                            className={`text-xs sm:text-sm font-bold uppercase tracking-wide ${
                              isOffer ? "text-[#d69b53]" : isWebinar ? "text-stone-600" : "text-white/90"
                            }`}
                          >
                            {slide.subHeadline}
                          </span>
                        )}
                      </div>

                      <h3
                        className={`text-sm sm:text-base font-extrabold mt-2 leading-snug line-clamp-1 ${
                          isOffer ? "text-white" : isWebinar ? "text-stone-900" : "text-white"
                        }`}
                      >
                        {slide.title}
                      </h3>
                      <p
                        className={`text-xs sm:text-sm mt-1 line-clamp-2 leading-relaxed ${
                          isOffer ? "text-emerald-100/80" : isWebinar ? "text-stone-500" : "text-white/85"
                        }`}
                      >
                        {slide.description}
                      </p>
                    </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <Link
                        href={slide.ctaHref}
                        tabIndex={isCurrent ? 0 : -1}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-colors ${
                          isOffer
                            ? "bg-[#d69b53] hover:bg-[#c28740] text-[#142729]"
                            : isWebinar
                              ? "bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-900"
                              : "bg-white hover:bg-stone-50 text-[#d94326]"
                        }`}
                      >
                        <span>{slide.ctaLabel}</span>
                        <ArrowRight size={14} />
                      </Link>

                      {(slide.priceText || slide.originalPriceText) && (
                        <div className="flex items-baseline gap-1.5">
                          {slide.priceText && (
                            <span className={`text-sm font-bold ${isOffer ? "text-white" : "text-stone-900"}`}>
                              {slide.priceText}
                            </span>
                          )}
                          {slide.originalPriceText && (
                            <span className={`text-xs line-through ${isOffer ? "text-emerald-200/50" : "text-stone-400"}`}>
                              {slide.originalPriceText}
                            </span>
                          )}
                        </div>
                      )}

                      <span
                        className={`text-xs font-medium ${
                          isOffer ? "text-emerald-100/75" : isWebinar ? "text-stone-500" : "text-white/85"
                        }`}
                      >
                        {slide.metaText}
                      </span>
                    </div>

                    {slides.length > 1 && (
                      <div className="flex items-center gap-1.5">
                        {slides.map((s, dotIdx) => (
                          <button
                            key={s.id}
                            type="button"
                            onClick={() => setActiveIndex(dotIdx)}
                            aria-label={`Go to slide ${dotIdx + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                              dotIdx === activeIndex
                                ? isOffer
                                  ? "w-5 bg-[#d69b53]"
                                  : isWebinar
                                    ? "w-5 bg-[#5b46e5]"
                                    : "w-5 bg-white"
                                : isWebinar
                                  ? "w-1.5 bg-stone-300 hover:bg-stone-400"
                                  : "w-1.5 bg-white/35 hover:bg-white/65"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative h-full flex flex-col"
    >
      {/* Stack all slides in the same grid cell so height always stays consistent */}
      <div className="grid flex-1 h-full">
        {slides.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          const isOffer = slide.kind === "offer";
          const isWebinar = slide.kind === "webinar";
          const hasLeftPanel = isOffer && Boolean(slide.image);

          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`col-start-1 row-start-1 relative overflow-hidden rounded-3xl p-4 sm:p-6 pb-8 sm:pb-9 h-full shadow-md grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center transition-opacity duration-500 ${
                isOffer
                  ? "bg-gradient-to-br from-[#142729] via-[#155e63] to-[#0f1f21] border border-[#1d6b70] text-white"
                  : isWebinar
                    ? "bg-white border border-stone-200/90 text-stone-900"
                    : "bg-gradient-to-br from-[#ff7654] to-[#f05438] border border-[#ff896b]/40 text-white"
              } ${
                isCurrent ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              {/* Decorative Glow for Offer Card */}
              {isOffer && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#d69b53]/10 blur-3xl"
                />
              )}

              {slide.kind === "class" && (
                <>
                  <svg
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-2 -right-2 w-32 h-32 text-white/20"
                    viewBox="0 0 120 120"
                    fill="none"
                  >
                    <circle cx="110" cy="10" r="34" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.6" />
                    <circle cx="110" cy="10" r="52" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.5" />
                    <circle cx="110" cy="10" r="70" stroke="currentColor" strokeWidth="1.2" strokeOpacity="0.4" />
                  </svg>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 -right-8 w-48 h-48 bg-white/10"
                    style={{ clipPath: "circle(50% at 50% 50%)" }}
                  />
                </>
              )}

              {/* Offer Background Image */}
              {hasLeftPanel && slide.image && (
                <>
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="absolute inset-0 w-full h-full object-contain object-right"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(14,45,29,0.97) 0%, rgba(14,45,29,0.88) 46%, rgba(14,45,29,0.16) 100%)",
                    }}
                  />
                </>
              )}

              {/* Left-aligned Highlight Content */}
              <div
                className={`relative z-10 ${
                  hasLeftPanel ? "md:col-span-7" : "md:col-span-12 px-1 sm:px-3"
                } flex flex-col justify-center min-w-0`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  {isOffer ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-[#142729] text-xs font-bold shadow-xs">
                      <Sparkles size={12} className="text-[#4a8512]" />
                      <span>Special Offer</span>
                    </span>
                  ) : isWebinar ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ece9fe] text-[#5b46e5] text-xs font-bold">
                      <Video size={14} />
                      <span>{slide.eyebrow}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-xs text-white text-xs font-bold">
                      <Radio size={14} />
                      <span>{slide.eyebrow}</span>
                    </span>
                  )}

                  {slide.durationText && !isOffer && (
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                        isWebinar
                          ? "bg-stone-100 border border-stone-200 text-stone-600"
                          : "bg-white/15 border border-white/20 text-white"
                      }`}
                    >
                      <MonitorPlay size={13} />
                      <span>{slide.durationText}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-baseline gap-2.5 mt-2.5 flex-wrap">
                  <span
                    className={`text-2xl sm:text-3xl lg:text-4xl font-black leading-none tracking-tight ${
                      isOffer ? "text-white" : isWebinar ? "text-[#142729]" : "text-white"
                    }`}
                  >
                    {slide.headline}
                  </span>
                  {slide.subHeadline && (
                    <span
                      className={`text-sm sm:text-lg lg:text-xl font-extrabold uppercase tracking-wide ${
                        isOffer ? "text-[#d69b53]" : isWebinar ? "text-stone-600" : "text-white/90"
                      }`}
                    >
                      {slide.subHeadline}
                    </span>
                  )}
                </div>

                <h3
                  className={`text-base sm:text-xl font-extrabold mt-2 leading-snug line-clamp-1 ${
                    isOffer ? "text-white" : isWebinar ? "text-stone-900" : "text-white"
                  }`}
                >
                  {slide.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm lg:text-base mt-1 line-clamp-2 leading-relaxed ${
                    isOffer ? "text-emerald-100/80" : isWebinar ? "text-stone-500" : "text-white/85"
                  }`}
                >
                  {slide.description}
                </p>

                {(slide.priceText || slide.originalPriceText) && (
                  <div className="flex items-baseline gap-2 mt-2.5">
                    {slide.priceText && (
                      <span className={`text-base sm:text-lg font-bold ${isOffer ? "text-white" : "text-stone-900"}`}>
                        {slide.priceText}
                      </span>
                    )}
                    {slide.originalPriceText && (
                      <span className={`text-xs sm:text-sm line-through ${isOffer ? "text-emerald-200/50" : "text-stone-400"}`}>
                        {slide.originalPriceText}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <Link
                    href={slide.ctaHref}
                    tabIndex={isCurrent ? 0 : -1}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-colors ${
                      isOffer
                        ? "bg-[#d69b53] hover:bg-[#c28740] text-[#142729]"
                        : isWebinar
                          ? "bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-900"
                          : "bg-white hover:bg-stone-50 text-[#d94326]"
                    }`}
                  >
                    <span>{slide.ctaLabel}</span>
                    <ArrowRight size={15} />
                  </Link>
                  <span
                    className={`text-xs sm:text-sm font-medium ${
                      isOffer ? "text-emerald-100/75" : isWebinar ? "text-stone-500" : "text-white/85"
                    }`}
                  >
                    {slide.metaText}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Auto-slider Pagination Dots (positioned inside bottom of slider card so height matches adjacent card) */}
      {slides.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
                  ? slides[activeIndex]?.kind === "offer"
                    ? "w-6 bg-[#d69b53]"
                    : slides[activeIndex]?.kind === "webinar"
                      ? "w-6 bg-[#5b46e5]"
                      : "w-6 bg-white"
                  : slides[activeIndex]?.kind === "webinar"
                    ? "w-1.5 bg-stone-300 hover:bg-stone-400"
                    : "w-1.5 bg-white/35 hover:bg-white/65"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
};
