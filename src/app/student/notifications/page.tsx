"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { StudentNav } from "@/components/layout/StudentNav";
import {
  Bell,
  Flame,
  Video,
  Info,
  AlertTriangle,
  ExternalLink,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import Link from "next/link";
import { ListSkeleton } from "@/components/ui/SkeletonLoader";
import { API_BASE_URL } from "@/config/api";

interface NotificationItem {
  id?: string;
  title: string;
  message: string;
  type?: "offer" | "event" | "info" | "alert" | string;
  link?: string;
  isRead?: boolean;
  createdAt?: string;
}

export default function StudentNotificationsPage() {
  const { user, token, logout } = useAuth();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [userStats, setUserStats] = useState({ points: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const fetchData = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const res = await fetch(`${API_BASE_URL}/dashboard/student`, { headers });
      const data = await res.json();

      if (data && !data.message) {
        setUserStats({ points: data.points || 0 });
        if (Array.isArray(data.notifications)) {
          setNotifications(data.notifications);

          // If there are unread/unseen notifications, mark them as seen on backend
          const hasUnseen = data.notifications.some((n: any) => !n.isRead && !n.read);
          if (hasUnseen) {
            fetch(`${API_BASE_URL}/dashboard/notifications/mark-seen`, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`,
              },
            }).catch((err) => console.error("Error marking seen:", err));

            // Update local state to seen after viewing
            setTimeout(() => {
              setNotifications((prev) =>
                prev.map((n) => ({ ...n, isRead: true, read: true }))
              );
            }, 1200);
          }
        }
      }
    } catch (err) {
      console.error("Error fetching notifications:", err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchData();
  }, [token]);

  const getLevelName = () => user?.membershipLevel || user?.rank || "L0 Fast Track";

  const getCategoryIcon = (type?: string) => {
    switch (type) {
      case "offer":
        return <Flame size={16} className="text-red-400" />;
      case "event":
        return <Video size={16} className="text-blue-400" />;
      case "alert":
        return <AlertTriangle size={16} className="text-teal-600" />;
      default:
        return <Info size={16} className="text-emerald-400" />;
    }
  };

  const getBadgeStyle = (type?: string) => {
    switch (type) {
      case "offer":
        return "bg-red-500/15 text-red-400 border-red-500/30";
      case "event":
        return "bg-blue-500/15 text-blue-400 border-blue-500/30";
      case "alert":
        return "bg-teal-700/15 text-teal-600 border-teal-700/30";
      default:
        return "bg-emerald-500/15 text-emerald-400 border-emerald-500/30";
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    const matchesCategory =
      activeCategory === "all" || (n.type || "info") === activeCategory;
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.message.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
        notifications={notifications}
      />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Level Access Pill */}
        <div className="mb-6 flex justify-end">
          <div className="bg-white/95 border border-[#e5e9e5] shadow-[0_4px_16px_-4px_rgba(20, 39, 41,0.06)] rounded-2xl px-4 py-2.5 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#f8f7f2] text-[#104b50] flex items-center justify-center font-black">
              <Sparkles size={16} />
            </div>
            <div>
              <div className="text-[10px] font-bold text-stone-500 uppercase tracking-wider">Your Level Access</div>
              <div className="text-xs sm:text-sm font-black text-stone-900">{getLevelName()}</div>
            </div>
          </div>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-8">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
            {[
              { id: "all", label: "All Messages", icon: <Bell size={14} /> },
              { id: "offer", label: "Special Offers", icon: <Flame size={14} /> },
              { id: "event", label: "Live Classes", icon: <Video size={14} /> },
              { id: "info", label: "Announcements", icon: <Info size={14} /> },
              { id: "alert", label: "Alerts", icon: <AlertTriangle size={14} /> },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                  activeCategory === cat.id
                    ? "bg-[#f8f7f2] border-[#e5e9e5] text-[#104b50] shadow-md"
                    : "bg-white/95 border-stone-200 text-stone-500 hover:text-stone-900 hover:border-stone-300"
                }`}
              >
                {cat.icon}
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" size={16} />
            <input
              type="text"
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/95 border border-[#e5e9e5] shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-stone-900 placeholder-slate-500 focus:outline-none focus:border-[#155e63] transition-colors"
            />
          </div>
        </div>

        {/* Notifications List */}
        {isLoading ? (
          <ListSkeleton count={4} />
        ) : filteredNotifications.length === 0 ? (
          <div className="text-center py-20 bg-white/95 rounded-3xl border border-stone-200 p-8">
            <Bell size={48} className="mx-auto text-slate-700 mb-3" />
            <h3 className="text-lg font-bold text-stone-900 mb-1">No notifications found</h3>
            <p className="text-stone-500 text-xs max-w-md mx-auto">
              {searchQuery
                ? `No announcements matching "${searchQuery}". Try searching with a different term.`
                : "You're all caught up! New broadcasts and class updates will appear here."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredNotifications.map((notif, idx) => (
              <div
                key={notif.id || idx}
                className="bg-white/95 border border-[#e5e9e5] shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)] hover:border-[#e5e9e5] rounded-3xl p-6 md:p-7 transition-all duration-300 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 group"
              >
                <div className="flex items-start gap-4 flex-1">
                  {/* Category Icon Badge */}
                  <div className="w-12 h-12 rounded-2xl bg-[#f8f7f2] border border-stone-200 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {getCategoryIcon(notif.type)}
                  </div>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span
                        className={`text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${getBadgeStyle(
                          notif.type
                        )}`}
                      >
                        {notif.type === "offer"
                          ? "🔥 Special Offer"
                          : notif.type === "event"
                          ? "🎥 Live Event"
                          : notif.type === "alert"
                          ? "⚠️ Alert"
                          : "📢 Announcement"}
                      </span>
                      <span className="text-xs text-stone-400 font-mono">
                        {notif.createdAt
                          ? new Date(notif.createdAt).toLocaleDateString("en-IN", {
                              weekday: "short",
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "Recently Broadcasted"}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-stone-900 mb-1.5 group-hover:text-[#104b50] transition-colors leading-snug">
                      {notif.title}
                    </h3>
                    <p className="text-stone-600 text-xs leading-relaxed max-w-4xl">
                      {notif.message}
                    </p>
                  </div>
                </div>

                {/* Action Link Button */}
                {notif.link && (
                  <div className="shrink-0 pt-2 md:pt-0">
                    <Link
                      href={notif.link}
                      className="inline-flex items-center justify-center gap-2 bg-[#f8f7f2] hover:bg-[#155e63] text-stone-700 hover:text-white border border-stone-200 hover:border-[#155e63] px-5 py-3 rounded-2xl font-bold text-xs transition-all shadow-md group/btn"
                    >
                      <span>
                        {notif.type === "offer"
                          ? "Explore Offer"
                          : notif.type === "event"
                          ? "Join Class"
                          : "View Details"}
                      </span>
                      <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
