'use client';

import React, { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { BookOpen, Play, Lock, ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { getImageUrl } from '@/config/api';
import { getLevelRank, getLevelTitle } from '@/components/layout/StudentNav';

interface CourseCardItem {
  id: string;
  levelTag: string;
  tierName?: string;
  levelColor: string;
  title: string;
  subtitle: string;
  image?: string | null;
  isEnrolled: boolean;
  price?: string;
  tierCode: string;
}

interface MyCoursesProps {
  courses?: any[];
  allCourses?: any[];
  currentTier?: any;
  userLevel?: string;
  levelTiers?: any[];
  onUnlockTier?: (tierCode: string) => void;
}

export const MyCourses = ({
  courses = [],
  currentTier,
  userLevel = 'L0',
  levelTiers = [],
  onUnlockTier,
}: MyCoursesProps) => {
  const router = useRouter();

  // Hydrate tiers from sessionStorage if not yet passed via props (prevents any flash on page refresh)
  const cachedTiers = useMemo(() => {
    if (typeof window !== 'undefined') {
      try {
        const cached = sessionStorage.getItem('cached_level_tiers');
        if (cached) return JSON.parse(cached);
      } catch (_) {}
    }
    return [];
  }, []);

  const activeTiers = levelTiers && levelTiers.length > 0 ? levelTiers : cachedTiers;

  // Check student enrolled status for tiers
  const normalizedLevel = (userLevel || currentTier?.code || 'L0').toUpperCase();
  const LEVEL_HIERARCHY: Record<string, number> = {
    GENERAL: -1,
    L0: 0,
    L1: 1,
    L2: 2,
    L3: 3,
    'L3+': 4,
  };
  const studentRankNum = getLevelRank(normalizedLevel);

  const isTierEnrolled = (tierCode: string, tierOrder?: number) => {
    if (normalizedLevel === 'GENERAL') return false;
    const code = (tierCode || '').toUpperCase();
    if (code === 'L0') return true;
    const req = typeof tierOrder === 'number' ? tierOrder : (LEVEL_HIERARCHY[code] ?? 0);
    return studentRankNum >= req;
  };

  const LEVEL_COLORS: Record<string, string> = {
    L0: 'bg-[#f6e9d6] text-[#c2410c]',
    L1: 'bg-[#fce7f3] text-[#be185d]',
    L2: 'bg-[#ede9fe] text-[#6d28d9]',
    L3: 'bg-[#e0f2fe] text-[#0284c7]',
    'L3+': 'bg-purple-100 text-purple-800',
  };

  const resolveTier = (
    lvl: string,
    defaultTitle: string,
    defaultSub: string,
    defaultPrice: string,
    levelColor: string,
    isEnrolled: boolean
  ): CourseCardItem => {
    const liveLevel = activeTiers.find((t: any) => {
      const c = (t.code || t.levelCode || '').toUpperCase();
      const target = lvl.toUpperCase();
      return c === target || c.startsWith(target) || c.includes(target);
    });

    const liveThumb = liveLevel?.thumbnail || liveLevel?.image || liveLevel?.bannerImage;
    const cardImage = liveThumb ? getImageUrl(liveThumb) : null;
    const title = liveLevel?.name || defaultTitle;
    const subtitle = liveLevel?.description || defaultSub;
    const price = liveLevel?.price
      ? (String(liveLevel.price).startsWith('₹') ? String(liveLevel.price) : `₹${Number(liveLevel.price).toLocaleString('en-IN')}`)
      : defaultPrice;

    return {
      id: `${lvl.toLowerCase()}-card`,
      levelTag: lvl,
      levelColor,
      title,
      subtitle,
      image: cardImage,
      isEnrolled,
      price,
      tierCode: lvl,
    };
  };

  // Default fallback cards if no active tiers returned yet
  const defaultCards: CourseCardItem[] = [
    resolveTier(
      'L0',
      'Fast Track: Resin FastStart Bundle',
      'Foundations, chemistry, and first creations',
      '₹499',
      'bg-[#f6e9d6] text-[#c2410c]',
      isTierEnrolled('L0', 0)
    ),
    resolveTier(
      'L1',
      'Silver Membership: Explore Membership',
      'Core techniques, first client sale, and portfolio building',
      '₹4,999',
      'bg-[#fce7f3] text-[#be185d]',
      isTierEnrolled('L1', 1)
    ),
    resolveTier(
      'L2',
      'Gold Membership: Master Membership',
      'High-ticket geode clocks, bridal preservation, and consistent revenue',
      '₹19,999',
      'bg-[#ede9fe] text-[#6d28d9]',
      isTierEnrolled('L2', 2)
    ),
    resolveTier(
      'L3',
      'Diamond Membership: Renaissance Certification',
      'Scale beyond ₹50K/month, furniture river tables, and corporate orders',
      '₹59,999',
      'bg-[#e0f2fe] text-[#0284c7]',
      isTierEnrolled('L3', 3)
    ),
  ];

  // Dynamic cards mapped directly from level tiers defined by admin
  const dynamicCards: CourseCardItem[] = useMemo(() => {
    if (!activeTiers || activeTiers.length === 0) return [];

    return [...activeTiers]
      .filter((tier: any) => {
        const code = (tier.code || tier.levelCode || '').toUpperCase();
        const enrolled = isTierEnrolled(code, tier.order);
        if (tier.isPublished === false && !enrolled) return false;
        return true;
      })
      .sort((a: any, b: any) => (a.order ?? 0) - (b.order ?? 0))
      .map((tier: any, idx: number) => {
        const code = (tier.code || tier.levelCode || `L${idx}`).toUpperCase();
        const liveThumb = tier.thumbnail || tier.image || tier.bannerImage;
        const cardImage = liveThumb ? getImageUrl(liveThumb) : null;
        const title = tier.name || `${code} Membership`;
        const subtitle = tier.description || `Includes ${code} courses and masterclasses.`;
        const price = tier.price
          ? (String(tier.price).startsWith('₹') ? String(tier.price) : `₹${Number(tier.price).toLocaleString('en-IN')}`)
          : '₹499';
        const isEnrolled = isTierEnrolled(code, tier.order);
        const levelColor = LEVEL_COLORS[code] || 'bg-[#f8f7f2] text-teal-900';

        return {
          id: tier.id || `${code.toLowerCase()}-card`,
          levelTag: code,
          tierName: title,
          levelColor,
          title,
          subtitle,
          image: cardImage,
          isEnrolled,
          price,
          tierCode: code,
        };
      });
  }, [activeTiers, normalizedLevel, studentRankNum]);

  // Show only 3 cards on dashboard side per user request
  const cardsToDisplay = (dynamicCards.length > 0 ? dynamicCards : defaultCards).slice(0, 3);

  const handleCardClick = (course: CourseCardItem) => {
    router.push(`/student/courses?level=${course.levelTag}&action=open`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25 }}
      className="bg-white border border-stone-200/80 p-5 sm:p-6 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex flex-col justify-between"
    >
      {/* Header */}
      <div>
        <div className="flex items-center justify-between gap-3 mb-1">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 leading-none">
              PICK UP WHERE YOU LEFT OFF
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-stone-900 mt-0.5">
              My Courses
            </h2>
          </div>

          <Link
            href="/student/courses"
            className="text-xs sm:text-sm font-bold text-[#142729] hover:underline transition-colors flex items-center gap-1 cursor-pointer shrink-0"
          >
            <span>View All Courses</span>
            <ArrowRight size={14} />
          </Link>
        </div>
        <p className="text-xs text-stone-500 mb-4">
          Continue learning from your enrolled courses.
        </p>
      </div>

      {/* Grid of Course Cards (Dynamic from Admin - 3 cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4 flex-1">
        {cardsToDisplay.map((course) => {
          return (
            <div
              key={course.id}
              onClick={() => handleCardClick(course)}
              className="rounded-2xl border border-stone-200/80 bg-stone-50/50 hover:bg-white p-3.5 transition-all flex flex-col justify-between group shadow-2xs hover:shadow-md cursor-pointer hover:border-[#142729]/30"
              title={`Click to view ${course.title} and open next step`}
            >
              <div>
                {/* Top Badges Row */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full truncate max-w-[140px] ${course.levelColor}`}
                  >
                    {course.tierName || getLevelTitle(course.levelTag)}
                  </span>

                  {course.isEnrolled ? (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#f6e9d6] text-[#3d6b14] flex items-center gap-1 shrink-0">
                      <Check size={10} strokeWidth={3} /> Enrolled
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-500 flex items-center gap-1 border border-stone-200 shrink-0">
                      <Lock size={10} /> Locked
                    </span>
                  )}
                </div>

                {/* Course Image */}
                <div className="w-full aspect-video rounded-xl overflow-hidden bg-stone-100 mb-2.5 relative flex items-center justify-center border border-stone-200/60">
                  {course.image ? (
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#142729] via-[#155e63] to-[#0f1f21] flex flex-col items-center justify-center gap-1 p-2 text-center">
                      <BookOpen size={22} className="text-[#d69b53]/70" />
                      <span className="text-xs font-bold text-white line-clamp-1">{course.title}</span>
                    </div>
                  )}
                </div>

                {/* Course Details */}
                <h3
                  className="text-xs sm:text-sm font-extrabold text-stone-900 leading-snug line-clamp-1 group-hover:text-[#142729] transition-colors"
                  title={course.title}
                >
                  {course.title}
                </h3>
                <p className="text-xs text-stone-500 line-clamp-1 mt-0.5 leading-tight">
                  {course.subtitle}
                </p>
              </div>

              {/* Bottom Action Row */}
              <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(course);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    course.isEnrolled
                      ? 'bg-[#142729] hover:bg-[#155e63] text-white shadow-xs'
                      : 'bg-white hover:bg-stone-100 border border-stone-200 text-stone-700'
                  }`}
                >
                  {course.isEnrolled ? (
                    <Play size={10} className="fill-white" />
                  ) : (
                    <Lock size={10} />
                  )}
                  <span>{course.isEnrolled ? 'Resume' : course.price || 'Unlock'}</span>
                </button>

                <ArrowRight size={14} className="text-stone-400 group-hover:text-[#142729] group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
};
