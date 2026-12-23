"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { StudentNav } from "@/components/layout/StudentNav";
import { WinWall } from "@/components/dashboard/WinWall";
import { Trophy, Sparkles, Flame, MessageSquare, Award } from "lucide-react";
import { API_BASE_URL } from "@/config/api";

export default function StudentFeedPage() {
  const { user, logout, token } = useAuth();
  const [wins, setWins] = useState<any[]>([]);
  const [badges, setBadges] = useState<any[]>([]);
  const [userStats, setUserStats] = useState({ points: 0, notifications: [] });
  const [isLoading, setIsLoading] = useState(true);

  const fetchData = async () => {
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const [dashRes, winsRes, badgesRes] = await Promise.all([
        fetch(`${API_BASE_URL}/dashboard/student`, { headers }).then((r) => r.json()),
        fetch(`${API_BASE_URL}/dashboard/community-wins`, { headers }).then((r) => r.json()),
        fetch(`${API_BASE_URL}/dashboard/badges`, { headers }).then((r) => r.json()),
      ]);

      if (dashRes && !dashRes.message) {
        setUserStats({
          points: dashRes.points || 0,
          notifications: dashRes.notifications || [],
        });
      }
      if (Array.isArray(winsRes)) setWins(winsRes);
      else if (winsRes?.data && Array.isArray(winsRes.data)) setWins(winsRes.data);
      if (Array.isArray(badgesRes)) setBadges(badgesRes);

    } catch (err) {
      console.error("Error fetching feed data:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const getLevelName = () => user?.membershipLevel || user?.rank || "L0 Fast Track";

  const defaultBadges = [
    { name: "First Resin Pour", icon: "🎨", pointsRequired: 100 },
    { name: "First Client Sale", icon: "💰", pointsRequired: 200 },
    { name: "Streak Champion", icon: "🔥", pointsRequired: 300 },
    { name: "Art-o-thon Finisher", icon: "🏆", pointsRequired: 500 },
  ];

  const displayBadges = (badges && badges.length > 0 ? badges : defaultBadges).slice(0, 4);

  return (
    <div
      className="min-h-screen bg-[#f8f7f2] text-stone-900 flex flex-col font-sans transition-colors lg:pl-64"
      style={{
        backgroundColor: "#f8f7f2",
        backgroundAttachment: "fixed",
      }}
    >
      <StudentNav
        user={user}
        level={getLevelName()}
        points={userStats.points}
        logout={logout}
        notifications={userStats.notifications}
      />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-5">
        {/* Community Header matching Reference Image 2 */}
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-stone-400 mb-1">
              <span className="w-2 h-2 rounded-full bg-[#e56b55] shrink-0" />
              <span>COMMUNITY</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
              Good things are happening.
            </h1>
            <p className="text-stone-500 text-xs sm:text-sm mt-1">
              Share a win, ask for help, or cheer someone on. This is your learning crowd.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Community Feed (8 Cols) */}
          <div className="lg:col-span-8 min-w-0">
            <WinWall
              communityWins={wins}
              isLoading={isLoading}
              onWinAdded={fetchData}
              membershipLevel={user?.membershipLevel}
            />
          </div>

          {/* Right Side: Green Badges Spotlight Card & Diamond Gamification (4 Cols - Sticky) */}
          <div className="lg:col-span-4 space-y-5 lg:sticky lg:top-24 min-w-0">
            {/* Green Card showing Badges & XP Points (same data, Image 2 green card UI) */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[#142729] via-[#155e63] to-[#0f1f21] rounded-3xl border border-[#1d6b70] p-5 sm:p-6 shadow-md text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-40 h-40 rounded-full bg-[#f6e9d6]/10 blur-2xl"
              />
              <div className="relative z-10">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f6e9d6] text-[#155e63] text-[10px] font-extrabold uppercase tracking-wider">
                    BADGES SPOTLIGHT
                  </span>
                  <Sparkles size={15} className="text-[#e56b55] shrink-0" />
                </div>

                <h3 className="text-lg font-extrabold text-white flex items-center gap-2 mb-1">
                  Student Badges Spotlight
                </h3>
                <p className="text-xs text-emerald-100/80 mb-4 leading-relaxed">
                  Earn badges by completing courses, sales milestones, and Art-o-Thon challenges.
                </p>

                <div className="flex flex-col gap-2.5">
                  {isLoading ? (
                    Array.from({ length: 4 }).map((_, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-2xl bg-white/10 border border-white/10 animate-pulse"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-7 h-7 rounded-full bg-white/20 shrink-0" />
                          <div className="w-28 h-3.5 rounded bg-white/20" />
                        </div>
                        <div className="w-12 h-3.5 rounded bg-white/20 shrink-0" />
                      </div>
                    ))
                  ) : (
                    displayBadges.map((b: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between p-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/10 transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-lg shrink-0">{b.icon || "🏆"}</span>
                          <span className="text-xs sm:text-sm font-bold text-white truncate">
                            {b.name}
                          </span>
                        </div>
                        <span className="text-xs font-extrabold text-[#d69b53] shrink-0 font-mono">
                          {b.pointsRequired || 100} XP
                        </span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Diamond Club Gamification Card */}
            <div className="bg-white rounded-3xl border border-stone-200/80 p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] space-y-2">
              <h4 className="text-sm font-extrabold text-stone-900 flex items-center gap-2">
                <Flame className="text-[#4b7c18]" size={16} /> Diamond Club Gamification
              </h4>
              <p className="text-xs text-stone-600 leading-relaxed">
                Level 3 (L3 Diamond Club) members earn <strong className="text-[#142729] font-bold">+15 XP</strong> for feed posts, <strong className="text-[#142729] font-bold">+30 XP</strong> for win wall sales shares, and <strong className="text-[#142729] font-bold">+5 XP</strong> for comments.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
