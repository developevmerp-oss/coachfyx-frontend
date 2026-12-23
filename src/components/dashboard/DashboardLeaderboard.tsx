"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { API_BASE_URL } from "@/config/api";

interface DashboardLeaderboardProps {
  token: string | null;
  currentUserId?: string;
  currentUserName?: string;
  currentUserPoints?: number;
}

const AVATAR_TONES = [
  "bg-[#f6e9d6] text-[#3d6b14]",
  "bg-[#e8f4fc] text-[#1d72b8]",
  "bg-[#fdebe6] text-[#d9583b]",
  "bg-[#efeafd] text-[#6d4ce6]",
];

export const DashboardLeaderboard = ({
  token,
  currentUserId,
  currentUserName,
  currentUserPoints = 0,
}: DashboardLeaderboardProps) => {
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    fetch(`${API_BASE_URL}/leaderboard`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          setEntries(data);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [token]);

  const ranked = entries.map((item, idx) => ({
    ...item,
    rank: idx + 1,
    xp: Number(item.points ?? item.xp ?? 0),
    isMe:
      (currentUserId && item.id === currentUserId) ||
      (currentUserName &&
        item.name &&
        item.name.trim().toLowerCase() === currentUserName.trim().toLowerCase()),
  }));

  const myEntry = ranked.find((r) => r.isMe);
  const others = ranked.filter((r) => !r.isMe).slice(0, 3);

  const getInitials = (name?: string) => {
    if (!name) return "S";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return name.trim().slice(0, 2).toUpperCase();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.45 }}
      className="bg-white border border-stone-200/80 p-5 sm:p-6 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex flex-col justify-between"
    >
      <div className="flex items-start justify-between gap-2 mb-3.5">
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 leading-none">
            FRIENDLY COMPETITION
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-stone-900 mt-0.5">
            Leaderboard
          </h2>
        </div>
        <Link
          href="/student/leaderboard"
          className="text-xs font-bold text-stone-600 hover:text-stone-900 transition-colors shrink-0"
        >
          Full board
        </Link>
      </div>

      {loading ? (
        <div className="space-y-2.5 py-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-10 rounded-xl bg-stone-100 animate-pulse" />
          ))}
        </div>
      ) : ranked.length === 0 ? (
        <p className="text-xs text-stone-400 text-center py-6">
          No leaderboard rankings yet.
        </p>
      ) : (
        <div className="space-y-2">
          {others.map((student, idx) => (
            <div
              key={student.id || student.rank}
              className="flex items-center justify-between gap-2.5 px-2 py-2 rounded-xl border-b border-stone-100 last:border-b-0"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-4 text-xs font-bold text-stone-400 text-center shrink-0">
                  {student.rank}
                </span>
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0 overflow-hidden ${
                    AVATAR_TONES[idx % AVATAR_TONES.length]
                  }`}
                >
                  {student.avatarUrl ? (
                    <img
                      src={student.avatarUrl}
                      alt={student.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    getInitials(student.name)
                  )}
                </div>
                <span className="text-xs sm:text-[13px] font-bold text-stone-800 truncate">
                  {student.name || "Student"}
                </span>
              </div>
              <span className="text-xs font-bold text-stone-600 shrink-0 tabular-nums">
                {student.xp.toLocaleString()} XP
              </span>
            </div>
          ))}

          {/* Current User Highlighted Row */}
          <div className="flex items-center justify-between gap-2.5 px-3 py-2.5 rounded-2xl bg-[#142729] text-white mt-2 shadow-sm">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-4 text-xs font-bold text-emerald-200/70 text-center shrink-0">
                {myEntry ? myEntry.rank : "—"}
              </span>
              <div className="w-8 h-8 rounded-full bg-[#d69b53] text-[#142729] flex items-center justify-center text-[11px] font-extrabold shrink-0">
                {getInitials(myEntry?.name || currentUserName)}
              </div>
              <span className="text-xs sm:text-[13px] font-bold text-white truncate">
                {(myEntry?.name || currentUserName || "You").trim()} · you
              </span>
            </div>
            <span className="text-xs font-extrabold text-[#d69b53] shrink-0 tabular-nums">
              {(myEntry ? myEntry.xp : currentUserPoints).toLocaleString()} XP
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
};

