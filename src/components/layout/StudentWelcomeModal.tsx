'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Video,
  MonitorPlay,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Calendar,
  Radio,
  X,
} from 'lucide-react';
import { API_BASE_URL, getImageUrl } from '@/config/api';
import { getComputedTierPricing, formatOfferExpiryDate } from '@/utils/tierPricing';
import { useAuth } from '@/context/AuthContext';

interface StudentWelcomeModalProps {
  studentName: string;
  studentLevelCode: string;
}

export const StudentWelcomeModal = ({
  studentName,
  studentLevelCode,
}: StudentWelcomeModalProps) => {
  const { token, user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [offer, setOffer] = useState<any | null>(null);
  const [liveTiers, setLiveTiers] = useState<any[]>([]);
  const [scheduleItems, setScheduleItems] = useState<Array<{ kind: 'offer' | 'class' | 'webinar'; data: any }>>([]);
  const [activeScheduleIdx, setActiveScheduleIdx] = useState<number>(0);
  const [isSliderPaused, setIsSliderPaused] = useState<boolean>(false);
  const [offerCountdown, setOfferCountdown] = useState<string>('');

  useEffect(() => {
    if (!token || !user?.id) return;
    if (typeof window === 'undefined') return;

    const sessionKey = `student_welcome_seen_${user.id}_${token.slice(-10)}`;
    if (sessionStorage.getItem(sessionKey)) return;

    let cancelled = false;

    const loadHighlights = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const [offersRes, levelsRes, webinarRes, classesRes] = await Promise.all([
          fetch(`${API_BASE_URL}/dashboard/offers`).catch(() => null),
          fetch(`${API_BASE_URL}/dashboard/levels`, { cache: 'no-store' }).catch(() => null),
          fetch(`${API_BASE_URL}/webinar/events`, { headers }).catch(() => null),
          fetch(`${API_BASE_URL}/classes`, { headers }).catch(() => null),
        ]);

        const now = Date.now();
        let foundOffer: any = null;
        let foundTiers: any[] = [];
        let upcomingWebinars: any[] = [];
        let upcomingClasses: any[] = [];

        if (offersRes && offersRes.ok) {
          const offersData = await offersRes.json().catch(() => []);
          const list = Array.isArray(offersData)
            ? offersData
            : Array.isArray(offersData?.data)
            ? offersData.data
            : [];
          foundOffer =
            list.find((o: any) => {
              const isActive = o.isActive !== false;
              const notStarted = o.startDate && new Date(o.startDate).getTime() > now;
              const notExpired = !o.endDate || new Date(o.endDate).getTime() >= now;
              return isActive && !notStarted && notExpired;
            }) || null;
        }

        if (levelsRes && levelsRes.ok) {
          const lData = await levelsRes.json().catch(() => []);
          if (Array.isArray(lData)) foundTiers = lData;
        }

        if (webinarRes && webinarRes.ok) {
          const wData = await webinarRes.json().catch(() => ({}));
          const list = Array.isArray(wData?.data) ? wData.data : [];
          upcomingWebinars = list
            .filter((w: any) => {
              if (w.status === 'completed' || w.status === 'cancelled') return false;
              const startMs = new Date(w.scheduledAt).getTime();
              const durationMs = (Number(w.durationMinutes) || 90) * 60 * 1000;
              return !isNaN(startMs) && startMs + durationMs >= now;
            })
            .sort(
              (a: any, b: any) =>
                new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
            );
        }

        if (classesRes && classesRes.ok) {
          const cData = await classesRes.json().catch(() => ({}));
          const list = Array.isArray(cData?.data) ? cData.data : [];
          upcomingClasses = list
            .filter((c: any) => {
              if (c.status === 'completed' || c.status === 'cancelled') return false;
              const startMs = new Date(c.scheduledAt).getTime();
              const durationMs = (Number(c.durationMinutes) || 60) * 60 * 1000;
              return !isNaN(startMs) && startMs + durationMs >= now;
            })
            .sort(
              (a: any, b: any) =>
                new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime()
            );
        }

        if (cancelled) return;

        const combinedSchedule: Array<{ kind: 'offer' | 'class' | 'webinar'; data: any }> = [
          ...(foundOffer ? [{ kind: 'offer' as const, data: foundOffer }] : []),
          ...(upcomingClasses.length > 0 ? [{ kind: 'class' as const, data: upcomingClasses[0] }] : []),
          ...(upcomingWebinars.length > 0 ? [{ kind: 'webinar' as const, data: upcomingWebinars[0] }] : []),
        ];

        if (foundOffer || combinedSchedule.length > 0) {
          setOffer(foundOffer);
          setLiveTiers(foundTiers);
          setScheduleItems(combinedSchedule);
          setActiveScheduleIdx(0);
          setIsOpen(true);
          sessionStorage.setItem(sessionKey, '1');
        }
      } catch (err) {
        console.error('Failed to load welcome highlights:', err);
      }
    };

    loadHighlights();
    return () => {
      cancelled = true;
    };
  }, [token, user?.id]);

  useEffect(() => {
    if (!isOpen || scheduleItems.length <= 1 || isSliderPaused) return;
    const timer = setInterval(() => {
      setActiveScheduleIdx((prev) => (prev + 1) % scheduleItems.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isOpen, scheduleItems.length, isSliderPaused]);

  useEffect(() => {
    if (!offer?.endDate) {
      setOfferCountdown('');
      return;
    }
    const targetMs = new Date(offer.endDate).getTime();
    if (isNaN(targetMs)) {
      setOfferCountdown('');
      return;
    }
    const update = () => {
      const diff = Math.max(0, targetMs - Date.now());
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);
      const pad = (n: number) => String(n).padStart(2, '0');
      setOfferCountdown(`${pad(hours)}:${pad(mins)}:${pad(secs)}`);
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, [offer]);

  if (!isOpen) return null;

  const isLiveClassAccessible = ['L1', 'L2', 'L3', 'L3+'].includes(studentLevelCode);
  const firstName = (studentName || 'Student').trim().split(/\s+/)[0];

  const formatDateParts = (iso?: string) => {
    if (!iso) return { dayNum: '--', monthShort: '', weekday: '', weekdayShort: '', time: '' };
    const d = new Date(iso);
    if (isNaN(d.getTime())) return { dayNum: '--', monthShort: '', weekday: '', weekdayShort: '', time: '' };
    const dayNum = String(d.getDate()).padStart(2, '0');
    const monthShort = d.toLocaleDateString('en-IN', { month: 'short' }).toUpperCase();
    const weekday = d.toLocaleDateString('en-IN', { weekday: 'long' });
    const weekdayShort = d.toLocaleDateString('en-IN', { weekday: 'short' });
    const time = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    return { dayNum, monthShort, weekday, weekdayShort, time };
  };

  const activeSchedule = scheduleItems[activeScheduleIdx] || null;

  // Offer pricing & membership details
  const isAllMemberships = !offer?.levelCode || offer.levelCode.toUpperCase() === 'ALL';
  const targetOfferCode = isAllMemberships ? 'L1' : offer.levelCode.toUpperCase();
  const offerPricing = offer ? getComputedTierPricing(targetOfferCode, liveTiers, [offer]) : null;
  const offerMembershipLabel = isAllMemberships
    ? 'All Memberships'
    : `${offerPricing?.name || targetOfferCode} (${targetOfferCode})`;
  const offerDiscountText = offer
    ? offer.discountType === 'percentage'
      ? `${offer.discountValue}%`
      : `₹${Number(offer.discountValue || 0).toLocaleString('en-IN')}`
    : '';
  const offerFormattedEnd = offer?.endDate ? formatOfferExpiryDate(offer.endDate) : null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-4 bg-[#142729]/35 backdrop-blur-md animate-in fade-in duration-200">
      <div
        role="dialog"
        aria-modal="true"
        className="relative w-[92vw] sm:w-[82vw] lg:w-[75vw] max-w-none rounded-3xl border border-white/50 bg-[#f8f7f2]/75 backdrop-blur-xl shadow-2xl overflow-hidden text-[#142729] animate-in zoom-in-95 duration-200 max-h-[94vh] flex flex-col"
      >
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close"
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-white hover:bg-[#d69b53] border border-[#e5e9e5] text-[#142729] flex items-center justify-center transition-colors cursor-pointer shadow-2xs"
        >
          <X size={17} strokeWidth={2.2} />
        </button>

        <div className="overflow-y-auto p-5 sm:p-7 space-y-4">
          {/* Top Header */}
          <div className="pr-12">
            <h2 className="text-xl sm:text-2xl font-black text-[#142729] tracking-tight leading-tight">
              A little something for you, {firstName}.
            </h2>
          </div>

          {/* Single Auto-Changing Smooth Slider (1 Offer, 1 Live Class & 1 Webinar) */}
          {scheduleItems.length > 0 && (
            <div
              className="space-y-4"
              onMouseEnter={() => setIsSliderPaused(true)}
              onMouseLeave={() => setIsSliderPaused(false)}
            >
              {/* Smooth Horizontal Carousel Track */}
              <div className="overflow-hidden rounded-2xl">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${activeScheduleIdx * 100}%)` }}
                >
                  {scheduleItems.map((entry, idx) => {
                    const isOfferSlide = entry.kind === 'offer';
                    const isClass = entry.kind === 'class';
                    const item = entry.data;
                    const dateParts = !isOfferSlide ? formatDateParts(item.scheduledAt) : null;

                    return (
                      <div key={`${entry.kind}-${item.id || idx}`} className="w-full shrink-0">
                        {isOfferSlide ? (
                          <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 bg-gradient-to-br from-[#142729] via-[#155e63] to-[#0f1f21] border border-[#1d6b70] text-white shadow-md min-h-[260px] sm:min-h-[290px] flex items-center">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-6 -right-6 w-56 h-56 bg-[#d69b53]/[0.08]"
                              style={{ clipPath: 'polygon(30% 0%, 100% 0%, 100% 85%, 65% 75%, 45% 40%)' }}
                            />
                            {item.imageUrl && (
                              <>
                                <img
                                  src={getImageUrl(item.imageUrl)}
                                  alt={item.title}
                                  className="absolute inset-0 w-full h-full object-contain object-right"
                                />
                                <div
                                  aria-hidden="true"
                                  className="absolute inset-0"
                                  style={{
                                    background:
                                      'linear-gradient(90deg, rgba(14,45,29,0.97) 0%, rgba(14,45,29,0.88) 52%, rgba(14,45,29,0.22) 100%)',
                                  }}
                                />
                              </>
                            )}

                            <div className="relative z-10 max-w-xl space-y-2.5">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f8f7f2] text-[#142729] text-[10px] font-extrabold uppercase tracking-wider">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#155e63]" />
                                <span>
                                  {isAllMemberships
                                    ? 'SPECIAL OFFER · ALL MEMBERSHIPS'
                                    : `SPECIAL OFFER · ${(offerPricing?.name || targetOfferCode).toUpperCase()}`}
                                </span>
                              </span>

                              <div>
                                <h4 className="text-xl sm:text-2xl font-black text-white leading-snug">
                                  {item.title || 'Special Offer'}
                                </h4>
                                <p className="text-base sm:text-lg font-black text-[#d69b53]">
                                  {offerDiscountText} OFF
                                </p>
                              </div>

                              <p className="text-xs sm:text-sm text-emerald-100/85 line-clamp-2 leading-relaxed">
                                {item.bannerText && item.bannerText !== item.title
                                  ? `${item.bannerText} — Applicable on ${offerMembershipLabel}.`
                                  : `Get ${offerDiscountText} off on ${offerMembershipLabel}.`}
                              </p>

                              <div className="flex flex-wrap items-center gap-3 pt-1">
                                {!isAllMemberships && offerPricing?.hasOffer && (
                                  <div className="flex items-baseline gap-1.5">
                                    <span className="text-xs line-through text-emerald-200/50">
                                      {offerPricing.originalPrice}
                                    </span>
                                    <span className="text-base font-black text-white">
                                      {offerPricing.finalPrice}
                                    </span>
                                  </div>
                                )}

                                <Link
                                  href={
                                    !isAllMemberships
                                      ? `/student/courses?level=${encodeURIComponent(targetOfferCode)}`
                                      : '/student/courses'
                                  }
                                  onClick={() => setIsOpen(false)}
                                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#d69b53] hover:bg-[#c28740] text-[#142729] text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                                >
                                  <span>Claim {offerDiscountText} off</span>
                                  <ArrowRight size={14} />
                                </Link>

                                {offerCountdown ? (
                                  <span className="text-xs font-medium text-emerald-100/85 inline-flex items-center gap-1">
                                    <Clock size={12} />
                                    <span>Ends in <strong className="font-mono text-[#d69b53]">{offerCountdown}</strong></span>
                                  </span>
                                ) : offerFormattedEnd ? (
                                  <span className="text-xs text-emerald-100/75">Valid till {offerFormattedEnd}</span>
                                ) : null}
                              </div>
                            </div>
                          </div>
                        ) : isClass && dateParts ? (
                          <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 bg-white border border-[#f5c7ba] text-[#142729] shadow-xs min-h-[260px] sm:min-h-[290px] flex items-center">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-8 -right-8 w-44 h-44 rounded-full border-[20px] border-[#fdebe6]"
                            />
                            <div className="relative z-10 flex items-start gap-4 w-full">
                              <div className="w-14 h-14 rounded-2xl bg-[#fdebe6] border border-[#f5c7ba] text-[#d9583b] flex flex-col items-center justify-center shrink-0">
                                <span className="text-lg font-black leading-none">{dateParts.dayNum}</span>
                                <span className="text-[10px] font-bold uppercase mt-0.5">{dateParts.monthShort}</span>
                              </div>

                              <div className="min-w-0 flex-1 space-y-2">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#fdebe6] text-[#d9583b] text-[10px] font-extrabold uppercase tracking-wider">
                                    <Radio size={10} />
                                    <span>LIVE CLASS</span>
                                  </span>
                                  <span className="text-xs font-semibold text-stone-500 inline-flex items-center gap-1">
                                    <Clock size={12} />
                                    <span>{dateParts.weekdayShort} · {dateParts.time}</span>
                                  </span>
                                </div>

                                <h4 className="text-xl sm:text-2xl font-black text-[#142729] leading-snug line-clamp-1">
                                  {item.title}
                                </h4>

                                {item.instructor && (
                                  <p className="text-xs sm:text-sm text-stone-600">With {item.instructor}</p>
                                )}

                                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#faf9f5] border border-stone-200 text-stone-600 text-xs font-semibold">
                                    <Clock size={11} />
                                    <span>{item.durationMinutes || 60} min</span>
                                  </span>
                                </div>

                                <div className="pt-1">
                                  <Link
                                    href={isLiveClassAccessible ? '/student/classes' : '/student/courses'}
                                    onClick={() => setIsOpen(false)}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#142729] hover:bg-[#155e63] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                                  >
                                    <Video size={14} />
                                    <span>{isLiveClassAccessible ? 'Join live class' : 'Unlock Live Classes'}</span>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : dateParts ? (
                          <div className="relative overflow-hidden rounded-2xl p-6 sm:p-8 bg-white border border-[#dfd5fa] text-[#142729] shadow-xs min-h-[260px] sm:min-h-[290px] flex items-center">
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute -top-8 -right-8 w-44 h-44 rounded-full border-[20px] border-[#efeafd]"
                            />
                            <div className="relative z-10 flex items-start gap-4 w-full">
                              <div className="w-14 h-14 rounded-2xl bg-[#142729] text-white flex flex-col items-center justify-center shrink-0 shadow-xs">
                                <span className="text-lg font-black leading-none">{dateParts.dayNum}</span>
                                <span className="text-[10px] font-bold uppercase text-[#d69b53] mt-0.5">{dateParts.monthShort}</span>
                              </div>

                              <div className="min-w-0 flex-1 space-y-2">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#efeafd] text-[#6d4ce6] text-[10px] font-extrabold uppercase tracking-wider">
                                    <Video size={10} />
                                    <span>WEBINAR</span>
                                  </span>
                                  <span className="text-xs font-semibold text-stone-500 inline-flex items-center gap-1">
                                    <Clock size={12} />
                                    <span>{dateParts.weekdayShort} · {dateParts.time}</span>
                                  </span>
                                </div>

                                <h4 className="text-xl sm:text-2xl font-black text-[#142729] leading-snug line-clamp-1">
                                  {item.title}
                                </h4>

                                {item.description && (
                                  <p className="text-xs sm:text-sm text-stone-600 line-clamp-1">{item.description}</p>
                                )}

                                <div className="flex flex-wrap items-center gap-2 pt-0.5">
                                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#faf9f5] border border-stone-200 text-stone-600 text-xs font-semibold">
                                    <MonitorPlay size={11} />
                                    <span>{item.durationMinutes || 90} min</span>
                                  </span>
                                  {item.totalSeats && (
                                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#faf9f5] border border-stone-200 text-stone-600 text-xs font-semibold">
                                      <span>{item.totalSeats} seats</span>
                                    </span>
                                  )}
                                </div>

                                <div className="pt-1">
                                  <Link
                                    href="/student/webinar"
                                    onClick={() => setIsOpen(false)}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#142729] hover:bg-[#155e63] text-white text-xs sm:text-sm font-extrabold shadow-xs transition-colors"
                                  >
                                    <Calendar size={14} />
                                    <span>{item.isRegistered ? 'Join webinar' : 'Register free'}</span>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Footer: Maybe later */}
              <div className="flex items-center justify-end pt-1">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-2 rounded-full bg-white hover:bg-[#d69b53] border border-[#e5e9e5] text-[#142729] text-xs font-bold transition-colors cursor-pointer"
                >
                  Maybe later
                </button>
              </div>
            </div>
          )}

          {scheduleItems.length === 0 && (
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded-full bg-[#142729] hover:bg-[#155e63] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Continue to dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
