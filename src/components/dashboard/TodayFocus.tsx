"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Check, ArrowRight, Plus } from "lucide-react";
import Link from "next/link";

interface FocusItem {
  id: number;
  title: string;
  description: string;
  href?: string;
}

interface TodayFocusProps {
  enrolledCourse?: { title?: string };
  nextGoal?: string;
  progress?: number;
  onUploadPortfolio?: () => void;
}

export const TodayFocus = ({
  enrolledCourse,
  nextGoal,
  progress = 0,
  onUploadPortfolio,
}: TodayFocusProps) => {
  const [completedTaskIds, setCompletedTaskIds] = useState<number[]>([]);

  const defaultTasks: FocusItem[] = [
    {
      id: 1,
      title: enrolledCourse?.title || "Coasters, Fridge Magnets, Keychains",
      description: `You're ${progress}% through — keep going!`,
      href: "/student/courses",
    },
    {
      id: 2,
      title: nextGoal ? `Goal: ${nextGoal}` : "Goal: Complete pending missions",
      description: "Make sure to finish your next milestone.",
      href: "/student/courses",
    },
    {
      id: 3,
      title: "Upload Portfolio Project",
      description: "Submit your latest artwork for mentor review.",
      href: "/student/portfolio",
    },
  ];

  const toggleTask = (id: number) => {
    setCompletedTaskIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const DOT_COLORS = ["bg-[#d9583b]", "bg-[#4b7c18]", "bg-[#6d4ce6]"];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white border border-stone-200/80 p-5 sm:p-6 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex flex-col justify-between"
    >
      {/* Top Header */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 leading-none">
              YOUR DAY
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-stone-900 mt-0.5">
              Today&apos;s Focus
            </h2>
          </div>
          <Link
            href="/student/tasks"
            className="text-xs font-bold text-stone-600 hover:text-stone-900 transition-colors shrink-0"
          >
            All Tasks
          </Link>
        </div>

        {/* Task List */}
        <div className="divide-y divide-stone-100">
          {defaultTasks.map((task, idx) => {
            const isDone = completedTaskIds.includes(task.id);

            return (
              <div
                key={task.id}
                onClick={() => {
                  if (task.id === 3 && onUploadPortfolio) {
                    onUploadPortfolio();
                  } else {
                    toggleTask(task.id);
                  }
                }}
                className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1 cursor-pointer select-none group"
              >
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  {/* Status dot / checkbox */}
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleTask(task.id);
                    }}
                    className={`w-4 h-4 rounded-md border mt-0.5 flex items-center justify-center shrink-0 transition-colors ${
                      isDone
                        ? "bg-[#142729] border-[#142729] text-[#d69b53]"
                        : "border-stone-300 bg-white group-hover:border-[#142729]"
                    }`}
                  >
                    {isDone ? (
                      <Check size={10} strokeWidth={3} />
                    ) : (
                      <span className={`w-1.5 h-1.5 rounded-full ${DOT_COLORS[idx % DOT_COLORS.length]}`} />
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <h3
                      className={`text-xs sm:text-[13px] font-bold leading-snug truncate transition-colors ${
                        isDone
                          ? "text-stone-400 line-through"
                          : "text-stone-900 group-hover:text-[#142729]"
                      }`}
                    >
                      {task.title}
                    </h3>
                    <p className="text-[11px] text-stone-500 mt-0.5 line-clamp-1">
                      {task.description}
                    </p>
                  </div>
                </div>

                {task.id === 3 ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onUploadPortfolio) onUploadPortfolio();
                    }}
                    className="px-2.5 py-1 rounded-full bg-[#f6e9d6] hover:bg-[#e1f4ba] text-[#3d6b14] text-[11px] font-bold transition-colors cursor-pointer shrink-0"
                  >
                    Upload
                  </button>
                ) : (
                  <span className="px-2.5 py-1 rounded-full bg-[#f6e9d6] text-[#3d6b14] text-[11px] font-bold shrink-0">
                    {task.id === 1 ? `${progress}%` : "Goal"}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mt-3 pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-400">
        <span className="text-[11px] font-medium">
          {completedTaskIds.length} of {defaultTasks.length} completed
        </span>
        <Link
          href="/student/tasks"
          className="text-[11px] font-bold text-[#142729] hover:underline flex items-center gap-1 cursor-pointer"
        >
          <span>View schedule</span>
          <ArrowRight size={12} />
        </Link>
      </div>
    </motion.div>
  );
};

export default TodayFocus;
