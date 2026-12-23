'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  Headphones,
  Target,
  Mic,
  Edit3,
  Users,
  Sparkles,
  Check,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { API_BASE_URL } from '@/config/api';

interface RoutineItem {
  id: string;
  letter: string;
  title: string;
  subtitle: string;
  icon: React.ElementType;
}

const ROUTINE_ITEMS_CONFIG: RoutineItem[] = [
  {
    id: 'mindset',
    letter: 'A',
    title: 'Mindset Mastery',
    subtitle: 'Listen to "The Strangest Secret" audio',
    icon: Headphones,
  },
  {
    id: 'goal_card',
    letter: 'B',
    title: 'Goal Card Intention',
    subtitle: 'Read your goal card with deep emotion & intention',
    icon: Target,
  },
  {
    id: 'affirmations',
    letter: 'C',
    title: 'Voice Affirmations',
    subtitle: 'Listen to affirmations in your own voice',
    icon: Mic,
  },
  {
    id: 'write_goals',
    letter: 'D',
    title: 'Write 20 Goals Daily',
    subtitle: 'Write two pages of goals (10 per page)',
    icon: Edit3,
  },
  {
    id: 'social_media',
    letter: 'E',
    title: 'Social Media Action',
    subtitle: 'Post a story, reel, shorts, or video of your art',
    icon: Users,
  },
  {
    id: 'connect_within',
    letter: 'F',
    title: 'Connect Within',
    subtitle: 'Meditate for 15–30 min for creative clarity',
    icon: Sparkles,
  },
];

export const DailyRoutineChecklist = ({
  streak = 0,
  onCompleteRoutine,
}: {
  streak?: number;
  onCompleteRoutine?: () => void;
}) => {
  const { token } = useAuth();
  const todayDateStr = new Date().toISOString().split('T')[0];
  const todayKey = `routine_${todayDateStr}`;
  const todayClaimedKey = `routine_claimed_${todayDateStr}`;

  const [completedItems, setCompletedItems] = useState<string[]>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem(todayKey);
        if (saved) {
          return JSON.parse(saved);
        }
      } catch {
        // ignore storage parse errors
      }
    }
    return [];
  });

  // Once all habits are checked in a day, user is locked from checking multiple times
  const [isDayDone, setIsDayDone] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      try {
        if (localStorage.getItem(todayClaimedKey) === 'true') return true;
        const saved = localStorage.getItem(todayKey);
        if (saved && JSON.parse(saved).length === ROUTINE_ITEMS_CONFIG.length) {
          return true;
        }
      } catch {
        // ignore
      }
    }
    return false;
  });

  const [isSyncing, setIsSyncing] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  const syncRoutineWithBackend = async (habits: string[]) => {
    if (!token) return;
    setIsSyncing(true);
    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/student/routine`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          completedHabits: habits,
          date: todayDateStr,
        }),
      });
      const data = await res.json();
      if (data.success && onCompleteRoutine) {
        onCompleteRoutine();
      }
    } catch (err) {
      console.error('Error syncing routine with database:', err);
    } finally {
      setIsSyncing(false);
    }
  };

  const toggleItem = (id: string) => {
    // If today is already fully completed, do not allow multiple toggling
    if (isDayDone) return;

    let next: string[];
    if (completedItems.includes(id)) {
      next = completedItems.filter((i) => i !== id);
    } else {
      next = [...completedItems, id];
    }
    setCompletedItems(next);
    try {
      localStorage.setItem(todayKey, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }

    // When all habits are completed for the day: lock for today and sync XP once
    if (next.length === ROUTINE_ITEMS_CONFIG.length) {
      setIsDayDone(true);
      try {
        localStorage.setItem(todayClaimedKey, 'true');
      } catch {
        // ignore
      }
      syncRoutineWithBackend(next);
    }
  };

  const progressPercent = Math.round(
    (completedItems.length / ROUTINE_ITEMS_CONFIG.length) * 100
  );

  const HABIT_ICON_STYLES = [
    'bg-[#fdebe6] text-[#d9583b]',
    'bg-[#e8f4fc] text-[#1d72b8]',
    'bg-[#efeafd] text-[#6d4ce6]',
    'bg-[#fce7f3] text-[#be185d]',
    'bg-[#fef6d8] text-[#b47b09]',
    'bg-[#f6e9d6] text-[#4b7c18]',
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="bg-white border border-stone-200/80 p-5 sm:p-6 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex flex-col justify-between"
    >
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-[#f6e9d6] border border-[#ebd2b0] flex items-center justify-center text-[#4b7c18] shrink-0">
              <Target size={18} />
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 leading-none">
                DAILY RITUAL
              </span>
              <h2 className="text-base sm:text-lg font-extrabold text-stone-900 leading-tight mt-0.5">
                Daily Habit Streak
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#fdebe6] text-[#d9583b] text-xs font-bold">
              <Flame size={13} className="shrink-0" />
              <span>{streak || 0}-day streak</span>
            </span>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-stone-100 text-stone-600 text-xs font-bold">
              {completedItems.length}/{ROUTINE_ITEMS_CONFIG.length} done
            </span>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-stone-500 leading-snug mb-4">
          Complete your 6 habits daily to build consistency and earn bonus XP.
        </p>

        {/* 6 Habit Cards in 3x2 Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5 sm:gap-3">
          {ROUTINE_ITEMS_CONFIG.map((item, idx) => {
            const isDone = completedItems.includes(item.id);
            const Icon = item.icon;
            const iconStyle = HABIT_ICON_STYLES[idx % HABIT_ICON_STYLES.length];

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleItem(item.id)}
                disabled={isDayDone || isSyncing}
                onMouseEnter={() => setActiveTooltip(item.id)}
                onMouseLeave={() => setActiveTooltip(null)}
                className={`relative flex items-center justify-between gap-2.5 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  isDone
                    ? 'bg-[#f1f5f2] border-[#f6e9d6]'
                    : 'bg-stone-50/60 hover:bg-white border-stone-200/80 hover:border-stone-300'
                } ${isDayDone ? 'cursor-default' : ''}`}
                title={
                  isDayDone
                    ? 'Completed for today (locked)'
                    : isDone
                    ? '✓ Completed (Click to undo)'
                    : `Click to complete ${item.title}`
                }
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${iconStyle}`}>
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0">
                    <p className={`text-xs font-bold truncate ${isDone ? 'text-[#142729]' : 'text-stone-900'}`}>
                      {item.title}
                    </p>
                    <p className="text-[11px] text-stone-500 truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all ${
                    isDone
                      ? 'bg-[#142729] text-[#d69b53]'
                      : 'border border-stone-300 bg-white'
                  }`}
                >
                  {isDone && <Check size={11} strokeWidth={3} />}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Progress Bar & XP Pill */}
      <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center gap-3">
        <div className="flex-1 bg-stone-100 rounded-full h-1.5 overflow-hidden">
          <div
            className="bg-[#142729] h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <span className="text-xs font-semibold text-stone-500 shrink-0">
          {completedItems.length}/{ROUTINE_ITEMS_CONFIG.length} done
        </span>
        {isDayDone ? (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f6e9d6] text-[#3d6b14] text-[11px] font-bold shrink-0">
            <CheckCircle2 size={12} />
            <span>+10 XP claimed</span>
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fef6d8] text-[#9a6b08] text-[11px] font-bold shrink-0">
            +10 XP / day
          </span>
        )}
      </div>
    </motion.div>
  );
};
