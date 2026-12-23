"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";
import { AdminNav } from "@/components/layout/AdminNav";
import { Users, BookOpen, Bell, Trophy, TrendingUp, Heart, Send, Trash2, Plus, IndianRupee, Layers, ArrowRight, Search, ArrowUpDown, User, Eye, MoreHorizontal, X, Loader2, Sparkles, ChevronLeft, ChevronRight, Calendar, CalendarOff, Video, Play, Clock } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { StatCardSkeleton, AdminTableSkeleton, CardGridSkeleton } from "@/components/ui/SkeletonLoader";

import { API_BASE_URL } from "@/config/api";
import { uploadMediaFile, discardUploadedFile } from "@/utils/uploadFile";

const API = API_BASE_URL;

export default function AdminDashboard() {
  const { user, logout, token } = useAuth();
  const [stats, setStats] = useState({
    totalStudents: 0,
    activeCourses: 0,
    pendingAssignments: 0,
    rewardsDistributed: 0,
  });
  const [revenueData, setRevenueData] = useState<{ totalRevenue: number; totalStudents: number; tiers: any[] }>({
    totalRevenue: 0,
    totalStudents: 0,
    tiers: [],
  });
  const [levels, setLevels] = useState<any[]>([]);
  const [courses, setCourses] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [wins, setWins] = useState<any[]>([]);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [selectedStudent, setSelectedStudent] = useState<string>("");
  const [calendarDate, setCalendarDate] = useState<Date>(() => new Date());
  const [scheduledEvents, setScheduledEvents] = useState<Array<{ id: string; title: string; scheduledAt: string; kind: 'class' | 'webinar' }>>([]);
  const [selectedCalDateKey, setSelectedCalDateKey] = useState<string | null>(null);
  const [notifTitle, setNotifTitle] = useState("");
  const [notifMessage, setNotifMessage] = useState("");
  const [winName, setWinName] = useState("Patel Vrajangna (Admin)");
  const [winAchievement, setWinAchievement] = useState("");
  const [winSalesAmount, setWinSalesAmount] = useState("");
  const [winTechnique, setWinTechnique] = useState("");
  const [winImage, setWinImage] = useState("");
  const [sending, setSending] = useState(false);
  const [postingWin, setPostingWin] = useState(false);
  const [uploadingWinFile, setUploadingWinFile] = useState(false);
  const [deletingWinId, setDeletingWinId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'notifications' | 'wins'>('overview');
  const [notifSearch, setNotifSearch] = useState("");
  const [notifSort, setNotifSort] = useState<{ field: 'title' | 'recipient' | 'status' | 'createdAt' | null; asc: boolean }>({ field: null, asc: true });
  const [viewingNotification, setViewingNotification] = useState<{
    id?: string;
    title?: string;
    message?: string;
    isRead?: boolean;
    createdAt?: string;
    user?: { name?: string };
  } | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const headers = { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' };

  const getMediaUrl = (url: string) => {
    if (!url) return '';
    if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) return url;
    if (
      url.startsWith('/images/') ||
      url.startsWith('/icons/') ||
      url.startsWith('/fonts/') ||
      url.startsWith('/svg/') ||
      url.startsWith('images/')
    ) {
      return url.startsWith('/') ? url : `/${url}`;
    }
    const backendBase = API.replace(/\/api\/?$/, '');
    return `${backendBase}${url.startsWith('/') ? '' : '/'}${url}`;
  };

  const handleAdminFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingWinFile(true);
    try {
      // Images go to /upload/image, videos to /upload/video, documents to /upload/document
      const { url } = await uploadMediaFile(file, token);
      discardUploadedFile(winImage, token); // a previous, still unsaved upload is replaced: delete it from Cloudinary
      setWinImage(url);
    } catch (err) {
      console.error('File upload error:', err);
      alert('File upload failed. Please check your connection or use an external URL.');
    } finally {
      setUploadingWinFile(false);
    }
  };

  useEffect(() => {
    if (!token) return;
    setIsLoading(true);

    // Fire all fetches in parallel
    Promise.all([
      fetch(`${API}/dashboard/admin`, { headers }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/admin/students/summary`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/admin/community-wins`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/admin/notifications`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/admin/revenue-by-tier`, { headers }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/admin/levels`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/courses`, { headers }).then(r => r.json()).catch(() => []),
      fetch(`${API}/classes`, { headers }).then(r => r.json()).catch(() => ({})),
      fetch(`${API}/webinar/events`, { headers }).then(r => r.json()).catch(() => ({})),
    ])
      .then(([statsData, studentsData, winsData, notifsData, revData, levelsData, coursesData, classesData, webinarsData]) => {
        if (statsData && !statsData.message) setStats(statsData);
        // summary returns plain array
        if (Array.isArray(studentsData)) setStudents(studentsData);
        // community-wins and notifications are now paginated — unwrap .data
        if (winsData?.data && Array.isArray(winsData.data)) setWins(winsData.data);
        else if (Array.isArray(winsData)) setWins(winsData);
        if (notifsData?.data && Array.isArray(notifsData.data)) setNotifications(notifsData.data);
        else if (Array.isArray(notifsData)) setNotifications(notifsData);
        if (revData && revData.tiers) setRevenueData(revData);
        if (Array.isArray(levelsData) && levelsData.length > 0) setLevels(levelsData);
        if (Array.isArray(coursesData) && coursesData.length > 0) setCourses(coursesData);

        const classItems = (Array.isArray(classesData?.data) ? classesData.data : Array.isArray(classesData) ? classesData : [])
          .filter((c: any) => c.scheduledAt && c.status !== 'cancelled')
          .map((c: any) => ({ id: c.id, title: c.title || 'Live Class', scheduledAt: c.scheduledAt, kind: 'class' as const }));
        const webinarItems = (Array.isArray(webinarsData?.data) ? webinarsData.data : Array.isArray(webinarsData) ? webinarsData : [])
          .filter((w: any) => w.scheduledAt && w.status !== 'cancelled')
          .map((w: any) => ({ id: w.id, title: w.title || 'Live Webinar', scheduledAt: w.scheduledAt, kind: 'webinar' as const }));
        setScheduledEvents([...classItems, ...webinarItems]);
      })
      .catch(err => console.error('Admin dashboard fetch error:', err))
      .finally(() => setIsLoading(false));
  }, [token]);

  const dynamicLevels = React.useMemo(() => {
    if (levels && levels.length > 0) return levels;
    if (revenueData.tiers && revenueData.tiers.length > 0) return revenueData.tiers;
    return [
      { code: 'L0', name: 'Fast Track', icon: '🌱', price: '₹499' },
      { code: 'L1', name: 'Silver Member', icon: '🥈', price: '₹4,999' },
      { code: 'L2', name: 'Gold Member', icon: '🥇', price: '₹19,999' },
      { code: 'L3', name: 'Diamond Club', icon: '💎', price: '₹59,999' },
      { code: 'L3+', name: 'Masters Club', icon: '👑', price: 'Custom' },
    ];
  }, [levels, revenueData.tiers]);

  const standaloneCourses = React.useMemo(() => {
    if (!courses || !Array.isArray(courses)) return [];
    return courses.filter((c: any) => {
      const lvl = (c.levelCode || '').toUpperCase().trim();
      return !lvl || lvl === 'NONE' || lvl === 'STANDALONE';
    });
  }, [courses]);

  const getSendButtonLabel = () => {
    if (selectedStudent === 'all') return 'Broadcast to All Students';
    if (selectedStudent === 'group:general' || selectedStudent === 'general') return 'Send to All General Students';
    if (selectedStudent === 'group:webinar' || selectedStudent === 'webinar') return 'Send to All Webinar Students';
    if (selectedStudent.startsWith('group:')) {
      const code = selectedStudent.replace('group:', '');
      const foundLevel = dynamicLevels.find((l: any) => l.code?.toUpperCase() === code.toUpperCase());
      return foundLevel
        ? `Send to All ${foundLevel.code} (${foundLevel.name}) Students`
        : `Send to All ${code.toUpperCase()} Students`;
    }
    if (selectedStudent.startsWith('course:')) {
      const courseId = selectedStudent.replace('course:', '');
      const foundCourse = standaloneCourses.find((c: any) => String(c.id) === String(courseId));
      return foundCourse
        ? `Send to Students of "${foundCourse.title}"`
        : 'Send to Standalone Course Students';
    }
    return 'Send Notification';
  };

  const handleSendNotification = async () => {
    if (!selectedStudent || !notifTitle || !notifMessage) return;
    setSending(true);
    try {
      let successMessage = '';

      if (selectedStudent.startsWith('course:')) {
        const courseId = selectedStudent.replace('course:', '');
        const targetCourse = standaloneCourses.find((c: any) => String(c.id) === String(courseId));
        const courseTitle = targetCourse?.title || 'Standalone Course';

        // Check which students are enrolled in this standalone course
        const studentDetailPromises = students.map((s: any) =>
          fetch(`${API}/admin/students/${s.id}`, { headers })
            .then(r => (r.ok ? r.json() : null))
            .catch(() => null)
        );
        const detailedStudents = await Promise.all(studentDetailPromises);
        const enrolledStudents = detailedStudents.filter(
          (s: any) => s && Array.isArray(s.courses) && s.courses.some((c: any) => String(c.id) === String(courseId))
        );

        if (enrolledStudents.length === 0) {
          alert(`No students are currently enrolled in "${courseTitle}".`);
          setSending(false);
          return;
        }

        const sendPromises = enrolledStudents.map((s: any) =>
          fetch(`${API}/admin/students/${s.id}/notifications`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              title: notifTitle,
              message: notifMessage,
            }),
          })
        );
        await Promise.all(sendPromises);
        successMessage = `Notification sent to ${enrolledStudents.length} student(s) enrolled in "${courseTitle}"!`;
      } else if (selectedStudent.startsWith('group:')) {
        const targetCode = selectedStudent.replace('group:', '');
        const isStandardGroup = ['L0', 'L1', 'L2', 'L3', 'general', 'webinar'].includes(targetCode);

        if (isStandardGroup) {
          const res = await fetch(`${API}/admin/notifications/broadcast`, {
            method: 'POST',
            headers,
            body: JSON.stringify({
              title: notifTitle,
              message: notifMessage,
              targetAudience: targetCode,
              type: 'info',
            }),
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok) throw new Error(data.message || 'Failed to send broadcast');
          successMessage = data.message || `Broadcast sent to ${targetCode} students!`;
        } else {
          // Dynamic level (e.g. L3+, L4, etc.)
          const matchingStudents = students.filter((s: any) => {
            const m = (s.membershipLevel || '').toUpperCase();
            return m === targetCode.toUpperCase() || m.includes(targetCode.toUpperCase());
          });

          if (matchingStudents.length === 0) {
            alert(`No active students found in level ${targetCode}.`);
            setSending(false);
            return;
          }

          const sendPromises = matchingStudents.map((s: any) =>
            fetch(`${API}/admin/students/${s.id}/notifications`, {
              method: 'POST',
              headers,
              body: JSON.stringify({ title: notifTitle, message: notifMessage }),
            })
          );
          await Promise.all(sendPromises);
          successMessage = `Notification sent to ${matchingStudents.length} student(s) in ${targetCode}!`;
        }
      } else if (selectedStudent === 'all') {
        const res = await fetch(`${API}/admin/notifications/broadcast`, {
          method: 'POST',
          headers,
          body: JSON.stringify({
            title: notifTitle,
            message: notifMessage,
            targetAudience: 'all',
            type: 'info',
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || 'Failed to send broadcast');
        successMessage = data.message || 'Global broadcast sent to all students!';
      } else {
        const studentId = selectedStudent.startsWith('student:')
          ? selectedStudent.replace('student:', '')
          : selectedStudent;
        const res = await fetch(`${API}/admin/students/${studentId}/notifications`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ title: notifTitle, message: notifMessage }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.message || 'Failed to send notification');
        successMessage = 'Notification sent successfully!';
      }

      setNotifTitle('');
      setNotifMessage('');
      const updated = await fetch(`${API}/admin/notifications`, { headers }).then(r => r.json());
      const notifList = updated?.data ?? (Array.isArray(updated) ? updated : []);
      setNotifications(notifList);
      alert(successMessage || 'Notification sent successfully!');
    } catch (err: any) {
      console.error('Error sending notification:', err);
      alert(err?.message || 'Error sending notification');
    } finally {
      setSending(false);
    }
  };

  const handlePostWin = async () => {
    if (!winAchievement) return;
    setPostingWin(true);
    try {
      const res = await fetch(`${API}/admin/community-wins`, {
        method: 'POST', headers,
        body: JSON.stringify({
          studentName: winName || 'Patel Vrajangna (Admin)',
          achievement: winAchievement,
          salesAmount: winSalesAmount,
          technique: winTechnique,
          image: winImage,
          timeAgo: 'Just now'
        })
      });
      if (res.ok) {
        const updatedWins = await fetch(`${API}/admin/community-wins`, { headers }).then(r => r.json());
        const winList = updatedWins?.data ?? (Array.isArray(updatedWins) ? updatedWins : []);
        setWins(winList);
        setWinName('Patel Vrajangna (Admin)');
        setWinAchievement('');
        setWinSalesAmount('');
        setWinTechnique('');
        setWinImage('');
      }
    } finally {
      setPostingWin(false);
    }
  };

  const handleDeleteWin = async (winId: string) => {
    setDeletingWinId(winId);
    try {
      await fetch(`${API}/admin/community-wins/${winId}`, { method: 'DELETE', headers });
      setWins(prev => prev.filter(w => w.id !== winId));
    } catch (_) {
    } finally {
      setDeletingWinId(null);
    }
  };

  const statCards = [
    { label: 'Total Students', value: stats.totalStudents, icon: <Users className="text-sky-600" size={22} />, color: 'text-sky-600', bg: 'bg-sky-50', border: 'border-sky-100' },
    { label: 'Active Courses', value: stats.activeCourses, icon: <BookOpen className="text-emerald-600" size={22} />, color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
    { label: 'Pending Assignments', value: stats.pendingAssignments, icon: <Trophy className="text-teal-800" size={22} />, color: 'text-teal-800', bg: 'bg-[#f8f7f2]', border: 'border-[#f1f5f2]' },
    { label: 'Notifications Sent', value: notifications.length, icon: <Bell className="text-[#142729]" size={22} />, color: 'text-[#142729]', bg: 'bg-[#f8f7f2]', border: 'border-[#e5e9e5]' },
  ];

  const maxRevenue = React.useMemo(() => {
    return Math.max(...(revenueData.tiers || []).map((t: any) => Number(t.estimatedRevenue) || 0), 0);
  }, [revenueData.tiers]);

  // Dynamic linear Y-axis ceiling and ticks calculation with 25% headroom so data peak never touches the top ceiling
  const { yDomain, yTicks } = React.useMemo(() => {
    if (maxRevenue <= 0) {
      return {
        yDomain: [0, 10000] as [number, number],
        yTicks: [0, 2500, 5000, 7500, 10000],
      };
    }
    const target = maxRevenue * 1.25; // 25% headroom so highest point never hits the top ceiling
    const mag = Math.pow(10, Math.floor(Math.log10(target)));
    const f = target / mag;
    let niceMax: number;
    let step: number;
    if (f <= 1) { niceMax = 1 * mag; step = niceMax / 4; }
    else if (f <= 2) { niceMax = 2 * mag; step = niceMax / 4; }
    else if (f <= 2.5) { niceMax = 2.5 * mag; step = niceMax / 5; }
    else if (f <= 4) { niceMax = 4 * mag; step = niceMax / 4; }
    else if (f <= 5) { niceMax = 5 * mag; step = niceMax / 5; }
    else if (f <= 8) { niceMax = 8 * mag; step = niceMax / 4; }
    else { niceMax = 10 * mag; step = niceMax / 5; }

    const ticks: number[] = [];
    for (let v = 0; v <= niceMax; v += step) {
      ticks.push(Math.round(v));
    }
    return {
      yDomain: [0, niceMax] as [number, number],
      yTicks: ticks,
    };
  }, [maxRevenue]);

  const tierChartData = React.useMemo(() => {
    const visualBase = (yDomain[1] || 10000) * 0.055; // Gentle 5.5% visual lift for non-zero revenue so smaller earnings clearly stand out above 0
    return (revenueData.tiers || []).map((t) => {
      const rev = Number(t.estimatedRevenue) || 0;
      return {
        code: t.code,
        name: t.name,
        revenue: rev,
        displayRevenue: rev > 0 ? Math.max(rev, visualBase) : 0,
        students: Number(t.enrolledCount) || 0,
        price: t.price ? (String(t.price).trim().startsWith('₹') ? String(t.price).trim() : `₹${String(t.price).trim()}`) : '₹0',
      };
    });
  }, [revenueData.tiers, yDomain]);

  const formatRupeeAxis = (value: number) => {
    if (value >= 10000000) {
      const cr = value / 10000000;
      return `₹${Number.isInteger(cr) ? cr : cr.toFixed(1)}Cr`;
    }
    if (value >= 100000) {
      const lakhs = value / 100000;
      return `₹${Number.isInteger(lakhs) ? lakhs : lakhs.toFixed(1)}L`;
    }
    if (value >= 1000) {
      const k = value / 1000;
      return `₹${Number.isInteger(k) ? k : k.toFixed(1)}k`;
    }
    return `₹${value}`;
  };

  const renderRevenueDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (!cx || !cy || !payload) return null;
    const isZero = (payload.revenue || 0) <= 0;
    if (isZero) {
      return <circle cx={cx} cy={cy} r={3.5} fill="#155e63" stroke="#ffffff" strokeWidth={1.5} />;
    }

    const labelText = `₹${(payload.revenue || 0).toLocaleString('en-IN')}`;
    const badgeWidth = Math.max(48, labelText.length * 7 + 14);

    return (
      <g key={`dot-${payload.code}`}>
        <circle cx={cx} cy={cy} r={5.5} fill="#142729" stroke="#ffffff" strokeWidth={2} />
        <g transform={`translate(${cx}, ${cy - 12})`}>
          <rect
            x={-badgeWidth / 2}
            y={-18}
            width={badgeWidth}
            height={18}
            rx={9}
            fill="#155e63"
            stroke="#ffffff"
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={-6}
            textAnchor="middle"
            fill="#ffffff"
            fontSize={10}
            fontWeight={800}
            fontFamily="monospace"
          >
            {labelText}
          </text>
        </g>
      </g>
    );
  };

  const toggleNotifSort = (field: 'title' | 'recipient' | 'status' | 'createdAt') => {
    setNotifSort(prev =>
      prev.field === field
        ? { field, asc: !prev.asc }
        : { field, asc: true }
    );
  };

  const filteredNotifications = notifications
    .filter((n) => {
      const q = notifSearch.trim().toLowerCase();
      if (!q) return true;
      return (
        (n.title || '').toLowerCase().includes(q) ||
        (n.message || '').toLowerCase().includes(q) ||
        (n.user?.name || '').toLowerCase().includes(q)
      );
    })
    .slice()
    .sort((a, b) => {
      if (!notifSort.field) return 0;
      const dir = notifSort.asc ? 1 : -1;
      if (notifSort.field === 'title') {
        return (a.title || '').localeCompare(b.title || '') * dir;
      }
      if (notifSort.field === 'recipient') {
        return (a.user?.name || 'Student').localeCompare(b.user?.name || 'Student') * dir;
      }
      if (notifSort.field === 'status') {
        return (Number(Boolean(a.isRead)) - Number(Boolean(b.isRead))) * dir;
      }
      if (notifSort.field === 'createdAt') {
        const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
        const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
        return (ta - tb) * dir;
      }
      return 0;
    });

  return (
    <div
      className="min-h-screen bg-[#f8f7f2] text-stone-900 transition-colors lg:pl-64"
      style={{
        backgroundColor: "#f8f7f2",
        backgroundAttachment: "fixed",
      }}
    >
      <AdminNav user={user} logout={logout} />

      <main className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/*
        <header className="flex flex-wrap justify-between items-start gap-4 mb-6">
          <div>
            <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-1 font-medium">
              <span>Admin</span>
              <span className="text-stone-300">/</span>
              <span className="text-stone-700 font-medium">Command Center</span>
            </div>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 tracking-tight">
              Admin Command Center
            </h1>
            <p className="text-stone-500 text-xs sm:text-sm mt-0.5">
              Welcome back, {user?.name || 'Admin'} – manage students, notifications and wins.
            </p>
          </div>
        </header>
        */}

        {/* Tabs */}
        <div className="inline-flex items-center gap-1.5 mb-6 bg-white/95 border border-[#e5e9e5] p-1.5 rounded-full max-w-full overflow-x-auto scrollbar-none shadow-[0_4px_16px_-4px_rgba(20, 39, 41,0.06)] backdrop-blur-md">
          {(['overview', 'notifications', 'wins'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold capitalize transition-all whitespace-nowrap cursor-pointer ${activeTab === tab
                ? 'bg-gradient-to-r from-[#155e63] via-[#142729] to-[#155e63] text-white shadow-md shadow-[#142729]/25'
                : 'text-stone-600 hover:text-[#142729] hover:bg-[#f8f7f2]/70'
                }`}
            >
              {tab === 'overview' ? <TrendingUp size={15} /> : tab === 'notifications' ? <Bell size={15} /> : <Trophy size={15} />}
              <span>{tab === 'overview' ? 'Overview' : tab === 'notifications' ? 'Notifications' : 'Win Wall'}</span>
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          isLoading ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCardSkeleton />
                <StatCardSkeleton />
                <StatCardSkeleton />
                <StatCardSkeleton />
              </div>
              <AdminTableSkeleton rows={6} cols={6} />
            </div>
          ) : (
            <div className="space-y-6">
              {/* Top Bento Row (Reference Image 1): Left 2x2 Stat Cards, Right Revenue Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* Left: 2x2 Stat Cards */}
                <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {statCards.map((c, i) => {
                    const SPARK_COLORS = ["#2563eb", "#7c3aed", "#d97706", "#142729"];
                    const sparkColor = SPARK_COLORS[i % SPARK_COLORS.length];
                    const isBars = i === 1 || i === 2;

                    return (
                      <div
                        key={i}
                        className="relative overflow-hidden bg-white border border-stone-200/80 rounded-2xl p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex flex-col justify-between min-h-[145px]"
                      >
                        <div className="flex items-center gap-2.5">
                          <div className={`w-9 h-9 rounded-xl ${c.bg} ${c.border} border flex items-center justify-center shrink-0`}>
                            {c.icon}
                          </div>
                          <span className="text-stone-700 text-xs sm:text-sm font-bold truncate">
                            {c.label}
                          </span>
                        </div>

                        <div className="flex items-end justify-between gap-2 mt-4">
                          <div>
                            <p className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight leading-none">
                              {c.value}
                            </p>
                            <span className="text-[11px] font-medium text-stone-400 mt-1.5 block">
                              Live platform count
                            </span>
                          </div>

                          {/* Mini Decorative Chart Graphic matching Reference Image 1 */}
                          {isBars ? (
                            <div className="flex items-end gap-1 h-10 shrink-0 opacity-85" aria-hidden="true">
                              <span className="w-2 h-5 rounded-t-sm" style={{ backgroundColor: sparkColor }} />
                              <span className="w-2 h-3.5 rounded-t-sm" style={{ backgroundColor: sparkColor }} />
                              <span className="w-2 h-8 rounded-t-sm" style={{ backgroundColor: sparkColor }} />
                              <span className="w-2 h-10 rounded-t-sm" style={{ backgroundColor: sparkColor }} />
                              <span className="w-2 h-6 rounded-t-sm" style={{ backgroundColor: sparkColor }} />
                            </div>
                          ) : (
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 80 36"
                              className="w-20 h-9 shrink-0"
                              fill="none"
                            >
                              <path
                                d="M2 28 L14 22 L24 25 L36 16 L46 20 L58 10 L68 14 L78 4"
                                stroke={sparkColor}
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Right: Course & Level-Wise Revenue Breakdown Chart */}
                <div className="lg:col-span-6 bg-white border border-stone-200/80 rounded-3xl p-4 sm:p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
                    <div className="flex items-start gap-2.5 sm:gap-3">
                      <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-center text-emerald-600 shrink-0">
                        <IndianRupee size={19} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h2 className="text-base sm:text-lg font-black text-stone-900">
                            Course &amp; Level-Wise Revenue Breakdown
                          </h2>
                          <span className="text-[11px] sm:text-xs font-bold text-[#155e63] bg-[#f6e9d6] border border-[#ebd2b0] px-2.5 py-0.5 rounded-full">
                            Real-time
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="sm:text-right shrink-0">
                      <span className="text-xs font-semibold text-stone-500 block">Total Platform Value:</span>
                      <p className="text-xl sm:text-2xl font-black text-emerald-600 font-mono leading-tight">
                        ₹{revenueData.totalRevenue.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>

                  <div className="w-full py-1">
                    {tierChartData.length === 0 ? (
                      <div className="h-[240px] sm:h-[260px] flex items-center justify-center text-stone-400 text-sm font-medium bg-[#f8f7f2] rounded-2xl border border-stone-100">
                        No revenue data available yet
                      </div>
                    ) : (
                      <div className="h-[240px] sm:h-[260px] w-full">
                        <ResponsiveContainer width="100%" height={250}>
                          <AreaChart data={tierChartData} margin={{ top: 22, right: 14, left: -10, bottom: 0 }}>
                            <defs>
                              <linearGradient id="adminTierRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#142729" stopOpacity={0.32} />
                                <stop offset="95%" stopColor="#155e63" stopOpacity={0.02} />
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0e6db" />
                            <XAxis
                              dataKey="code"
                              stroke="#78716c"
                              fontSize={15}
                              fontWeight={700}
                              tickLine={false}
                              axisLine={false}
                              dy={8}
                            />
                            <YAxis
                              domain={yDomain}
                              ticks={yTicks}
                              stroke="#78716c"
                              fontSize={15}
                              tickLine={false}
                              axisLine={false}
                              width={46}
                              tickFormatter={formatRupeeAxis}
                            />
                            <Tooltip
                              content={({ active, payload }) => {
                                if (!active || !payload || !payload.length) return null;
                                const item = payload[0].payload;
                                return (
                                  <div className="bg-white/95 backdrop-blur-sm border border-[#e5e9e5] rounded-2xl p-3 sm:p-3.5 shadow-xl text-xs min-w-[210px]">
                                    <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-1.5 mb-1.5">
                                      <span className="font-black text-stone-900 text-base">{item.code}</span>
                                      <span className="text-lg font-semibold text-teal-900 font-mono">
                                        Price: {item.price}
                                      </span>
                                    </div>
                                    <p className="font-bold text-stone-800 line-clamp-1 mb-2">{item.name}</p>
                                    <div className="grid grid-cols-2 gap-2 pt-1 border-t border-stone-100/80">
                                      <div>
                                        <span className="text-sm uppercase font-bold text-stone-400 block">Revenue</span>
                                        <span className="font-mono font-black text-sm text-[#142729]">
                                          ₹{Number(item.revenue).toLocaleString("en-IN")}
                                        </span>
                                      </div>
                                      <div className="text-right">
                                        <span className="text-sm uppercase font-bold text-stone-400 block">Students</span>
                                        <span className="font-black text-sm text-stone-800">
                                          {item.students} {item.students === 1 ? 'Student' : 'Students'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                );
                              }}
                            />
                            <Area
                              type="monotone"
                              dataKey="displayRevenue"
                              stroke="#142729"
                              strokeWidth={2.5}
                              fillOpacity={1}
                              fill="url(#adminTierRevenueGrad)"
                              dot={renderRevenueDot}
                              activeDot={{ r: 6.5, fill: "#155e63", stroke: "#ffffff", strokeWidth: 2 }}
                            />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* AI Admin Assistant Launcher Banner (kept as current) */}
              <div className="bg-gradient-to-r from-[#f8f7f2] via-[#f8f7f2] to-[#f8f7f2] border border-[#e5e9e5] rounded-2xl p-4 sm:p-5 shadow-[0_4px_20px_-8px_rgba(21, 94, 99,0.1)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#155e63] to-[#142729] flex items-center justify-center text-white shadow-sm shadow-[#142729]/25 shrink-0">
                    <Sparkles size={22} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-stone-900">
                        AI Admin Assistant
                      </h3>
                      <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        Live Database Intelligence
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 mt-0.5">
                      Ask questions in normal language about student registrations, monthly revenue, pending homework, or course enrollments.
                    </p>
                  </div>
                </div>
                <Link
                  href="/admin/assistant"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#155e63] via-[#142729] to-[#155e63] hover:opacity-95 text-white text-xs sm:text-sm font-bold shadow-md shadow-[#142729]/25 transition-all hover:scale-[1.02] active:scale-95 shrink-0 cursor-pointer"
                >
                  <span>Launch Assistant</span>
                  <ArrowRight size={14} />
                </Link>
              </div>

              {/* Middle & Bottom Bento Grid: Left (Tier Market Share + All Students) | Right (Calendar + Sent Notifications) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
                {/* Left Column: Tier Market Share + All Students */}
                <div className="lg:col-span-7 flex flex-col gap-5 sm:gap-6 lg:min-h-0">
                  {/* Tier Market Share */}
                  <div className="bg-white/95 border border-[#e5e9e5] rounded-3xl p-4 sm:p-6 shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)] flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-5">
                        <div className="flex items-center gap-2.5 sm:gap-3">
                          <div className="w-10 h-10 rounded-2xl bg-[#f8f7f2] border border-[#e5e9e5] flex items-center justify-center text-[#142729] shrink-0">
                            <Layers size={19} />
                          </div>
                          <div>
                            <h2 className="text-base sm:text-lg font-black text-stone-900">
                              Tier Market Share
                            </h2>
                          </div>
                        </div>
                        <span className="text-xs font-bold text-[#155e63] bg-[#f8f7f2] border border-[#e5e9e5] px-2.5 py-1 rounded-full shrink-0">
                          {revenueData.totalStudents} Students
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {revenueData.tiers.map((t) => {
                          const hasRevenue = Number(t.estimatedRevenue || 0) > 0;
                          const formattedPrice = t.price
                            ? (String(t.price).trim().startsWith('₹') ? String(t.price).trim() : `₹${String(t.price).trim()}`)
                            : '₹0';

                          return (
                            <div
                              key={t.id}
                              className="flex items-center justify-between gap-2.5 sm:gap-4 bg-[#f1f5f2] border border-[#e5e9e5]/80 hover:border-[#142729]/40 hover:bg-[#f8f7f2]/40 rounded-2xl px-3.5 sm:px-4 py-3 transition-all"
                            >
                              {/* Tier Badge + Name & Price */}
                              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                                <span
                                  className={`w-9 sm:w-10 h-8 sm:h-9 rounded-xl font-black text-xs flex items-center justify-center shrink-0 ${hasRevenue
                                    ? 'bg-gradient-to-br from-[#155e63] to-[#142729] text-white shadow-xs'
                                    : 'bg-[#f8f7f2] text-[#155e63] border border-[#e5e9e5]'
                                    }`}
                                >
                                  {t.code}
                                </span>
                                <div className="min-w-0">
                                  <p className="text-xs sm:text-xl lg:text-base font-semibold text-stone-900 truncate flex items-center gap-1.5">
                                    <span>{t.icon}</span>
                                    <span className="truncate">{t.name}</span>
                                  </p>
                                  <p className="text-xs sm:text-lg lg:text-sm font-mono font-semibold text-teal-800">{formattedPrice}</p>
                                </div>
                              </div>

                              {/* Revenue & Students */}
                              <div className="flex items-center gap-3 sm:gap-6 shrink-0 text-right sm:text-left">
                                <div className="min-w-[68px] sm:min-w-[84px]">
                                  <p className="text-xs sm:text-lg lg:text-sm font-black text-emerald-700 font-mono">
                                    ₹{Number(t.estimatedRevenue || 0).toLocaleString("en-IN")}
                                  </p>
                                  <p className="text-xs sm:text-lg lg:text-sm text-stone-400 font-semibold uppercase tracking-wider">Revenue</p>
                                </div>
                                <div className="min-w-[48px] sm:min-w-[56px]">
                                  <p className="text-xs sm:text-xl lg:text-sm font-semibold text-stone-800">{t.enrolledCount || 0}</p>
                                  <p className="text-[10px] sm:text-lg lg:text-sm text-stone-400 font-semibold uppercase tracking-wider">Students</p>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                        {revenueData.tiers.length === 0 && (
                          <p className="text-stone-400 text-center py-8 text-sm font-medium">No tiers configured yet</p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* All Students Table (exact below Tier Market Share, aligned to bottom of right column) */}
                  <div className="lg:relative lg:flex-1 lg:min-h-[420px]">
                    <div className="lg:absolute lg:inset-0 flex flex-col bg-white/95 border border-[#e5e9e5] rounded-3xl p-4 sm:p-6 shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)]">
                      <div className="flex items-center justify-between gap-3 mb-4 shrink-0">
                        <h2 className="text-base sm:text-lg font-black text-stone-900 flex items-center gap-2">
                          <Users size={19} className="text-[#142729]" /> All Students
                        </h2>
                        <Link
                          href="/admin/students"
                          className="text-xs font-bold text-[#142729] hover:text-[#155e63] inline-flex items-center gap-1 transition-colors"
                        >
                          View All <ArrowRight size={13} />
                        </Link>
                      </div>

                      <div className="overflow-x-auto flex-1 max-h-[420px] lg:max-h-none min-h-0 overflow-y-auto custom-scrollbar">
                      <table className="w-full text-sm min-w-[620px]">
                        <thead className="sticky top-0 bg-white/95 z-10">
                          <tr className="border-b border-[#e5e9e5]/80 text-stone-500">
                            <th className="text-left pb-3 font-bold text-xs  uppercase tracking-wider text-stone-500">Student</th>
                            <th className="text-left pb-3 font-bold text-xs uppercase tracking-wider text-stone-500">Level</th>
                            <th className="text-left pb-3 font-bold text-xs uppercase tracking-wider text-stone-500">XP</th>
                            <th className="text-left pb-3 font-bold text-xs uppercase tracking-wider text-stone-500">Streak</th>
                            <th className="text-left pb-3 font-bold text-xs uppercase tracking-wider text-stone-500">Courses</th>
                            <th className="text-left pb-3 font-bold text-xs uppercase tracking-wider text-stone-500">Milestones</th>
                          </tr>
                        </thead>
                        <tbody>
                          {students.map((s, i) => (
                            <tr key={s.id || i} className="border-b border-stone-100 last:border-b-0 hover:bg-[#f8f7f2]/60 transition-colors">
                              <td className="py-3 pr-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-9 h-9 rounded-full bg-[#f8f7f2] border border-[#e5e9e5] flex items-center justify-center text-xs font-black text-[#155e63] shrink-0">
                                    {s.name?.charAt(0)?.toUpperCase() || 'S'}
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-stone-900 font-bold text-base sm:text-lg lg:text-xl truncate">{s.name}</p>
                                    <p className="text-stone-500 text-sm sm:text-lg lg:text-sm truncate">{s.email}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="py-3 pr-3">
                                <span className="text-[#155e63] font-bold text-base sm:text-lg lg:text-sm bg-[#f8f7f2] border border-[#e5e9e5] px-2.5 py-1 rounded-lg whitespace-nowrap">
                                  {s.membershipLevel || 'L0'}
                                </span>
                              </td>
                              <td className="py-3 pr-3 text-teal-800 font-bold font-mono whitespace-nowrap text-base sm:text-lg lg:text-base">{(s.points || 0).toLocaleString()}</td>
                              <td className="py-3 pr-3 text-[#155e63] font-bold whitespace-nowrap text-base sm:text-lg lg:text-base">🔥 {s.streak || 0}d</td>
                              <td className="py-3 pr-3 text-stone-700 font-semibold text-base sm:text-lg lg:text-base">{s.courses?.length || 0}</td>
                              <td className="py-3 whitespace-nowrap">
                                <div className="flex items-center gap-1 font-medium">
                                  <span className="text-emerald-700 font-bold text-base sm:text-lg lg:text-base">{s.milestones?.filter((m: any) => m.completed).length || 0} done</span>
                                  <span className="text-stone-400 text-base sm:text-lg lg:text-base">/ {s.milestones?.length || 0}</span>
                                </div>
                              </td>
                            </tr>
                          ))}
                          {students.length === 0 && (
                            <tr><td colSpan={6} className="py-8 text-center text-stone-400 font-medium">No students found</td></tr>
                          )}
                        </tbody>
                      </table>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Interactive Calendar + Sent Notifications */}
                <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
                  {/* Interactive Calendar Widget */}
                  <div className="bg-white border border-stone-200/80 rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex flex-col justify-between">
                    {(() => {
                      const year = calendarDate.getFullYear();
                      const month = calendarDate.getMonth();
                      const firstDay = new Date(year, month, 1).getDay();
                      const daysInMonth = new Date(year, month + 1, 0).getDate();
                      const today = new Date();
                      const isCurrentMonth =
                        today.getFullYear() === year && today.getMonth() === month;
                      const monthLabel = calendarDate.toLocaleDateString("en-US", {
                        month: "long",
                        year: "numeric",
                      });

                      const pad = (n: number) => String(n).padStart(2, "0");
                      const toDateKey = (d: Date) =>
                        `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

                      const eventsByDate: Record<string, typeof scheduledEvents> = {};
                      scheduledEvents.forEach((ev) => {
                        const d = new Date(ev.scheduledAt);
                        if (!isNaN(d.getTime())) {
                          const key = toDateKey(d);
                          if (!eventsByDate[key]) eventsByDate[key] = [];
                          eventsByDate[key].push(ev);
                        }
                      });

                      const cells: (number | null)[] = [
                        ...Array.from({ length: firstDay }, () => null),
                        ...Array.from({ length: daysInMonth }, (_, idx) => idx + 1),
                      ];

                      const activeDateKey = selectedCalDateKey || toDateKey(today);
                      const activeDayEvents = selectedCalDateKey ? eventsByDate[selectedCalDateKey] || [] : [];
                      const nowMs = Date.now();
                      const startOfTodayMs = new Date(today.getFullYear(), today.getMonth(), today.getDate()).getTime();
                      const selectedDayStartMs = selectedCalDateKey
                        ? (() => {
                            const [sy, sm, sd] = selectedCalDateKey.split("-").map(Number);
                            return new Date(sy, sm - 1, sd).getTime();
                          })()
                        : startOfTodayMs;
                      const isSelectedPastDate = Boolean(selectedCalDateKey) && selectedDayStartMs < startOfTodayMs;
                      const isFallbackToUpcoming =
                        Boolean(selectedCalDateKey) && activeDayEvents.length === 0 && !isSelectedPastDate;

                      const upcomingFromSelectedSorted = scheduledEvents
                        .filter((ev) => new Date(ev.scheduledAt).getTime() >= Math.max(nowMs, selectedDayStartMs))
                        .slice()
                        .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
                      const firstSelectedUpcomingKey =
                        upcomingFromSelectedSorted.length > 0
                          ? toDateKey(new Date(upcomingFromSelectedSorted[0].scheduledAt))
                          : null;
                      const upcomingFromSelected = firstSelectedUpcomingKey
                        ? upcomingFromSelectedSorted.filter(
                            (ev) => toDateKey(new Date(ev.scheduledAt)) === firstSelectedUpcomingKey
                          )
                        : [];

                      const upcomingEventsSorted = scheduledEvents
                        .filter((ev) => new Date(ev.scheduledAt).getTime() >= nowMs)
                        .slice()
                        .sort((a, b) => new Date(a.scheduledAt).getTime() - new Date(b.scheduledAt).getTime());
                      const firstUpcomingKey =
                        upcomingEventsSorted.length > 0
                          ? toDateKey(new Date(upcomingEventsSorted[0].scheduledAt))
                          : null;
                      const upcomingEventsList = firstUpcomingKey
                        ? upcomingEventsSorted.filter(
                            (ev) => toDateKey(new Date(ev.scheduledAt)) === firstUpcomingKey
                          )
                        : [];

                      const displayedEvents = selectedCalDateKey
                        ? activeDayEvents.length > 0
                          ? activeDayEvents
                          : isSelectedPastDate
                          ? []
                          : upcomingFromSelected
                        : upcomingEventsList;

                      const allDisplayedArePast =
                        displayedEvents.length > 0 &&
                        displayedEvents.every((ev) => new Date(ev.scheduledAt).getTime() < nowMs);

                      return (
                        <div className="flex flex-col justify-between h-full gap-5">
                          <div>
                            {/* Header matching Reference Image 1 with Coachfyx colors */}
                            <div className="flex items-center justify-between gap-3 mb-6">
                              <div className="flex items-center gap-3">
                                <div className="w-11 h-11 rounded-2xl bg-[#f6e9d6] border border-[#ebd2b0] text-[#142729] flex items-center justify-center shrink-0">
                                  <Calendar size={22} />
                                </div>
                                <span className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                                  {monthLabel}
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCalendarDate(new Date(year, month - 1, 1));
                                    setSelectedCalDateKey(null);
                                  }}
                                  className="w-10 h-10 rounded-full bg-[#faf9f5] border border-stone-200/90 hover:bg-[#f6e9d6] hover:border-[#ebd2b0] text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
                                  aria-label="Previous month"
                                >
                                  <ChevronLeft size={18} />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCalendarDate(new Date(year, month + 1, 1));
                                    setSelectedCalDateKey(null);
                                  }}
                                  className="w-10 h-10 rounded-full bg-[#faf9f5] border border-stone-200/90 hover:bg-[#f6e9d6] hover:border-[#ebd2b0] text-stone-700 flex items-center justify-center transition-colors cursor-pointer"
                                  aria-label="Next month"
                                >
                                  <ChevronRight size={18} />
                                </button>
                              </div>
                            </div>

                            {/* Weekday Labels */}
                            <div className="grid grid-cols-7 gap-1 text-center text-sm sm:text-base font-bold text-stone-500 mb-3">
                              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
                                <div key={d} className="py-1">{d}</div>
                              ))}
                            </div>

                            {/* Calendar Days Grid */}
                            <div className="grid grid-cols-7 gap-2 text-center">
                              {cells.map((day, idx) => {
                                if (day === null) {
                                  return <div key={`empty-${idx}`} className="h-16 sm:h-20" />;
                                }
                                const dateKey = `${year}-${pad(month + 1)}-${pad(day)}`;
                                const dayEvents = eventsByDate[dateKey] || [];
                                const hasClass = dayEvents.some((e) => e.kind === "class");
                                const hasWebinar = dayEvents.some((e) => e.kind === "webinar");
                                const hasAnyEvent = dayEvents.length > 0;
                                const isToday = isCurrentMonth && day === today.getDate();
                                const isActiveTile = dateKey === activeDateKey;

                                let cellStyle =
                                  "bg-white border border-stone-200/70 text-stone-800 hover:bg-stone-50";
                                if (isActiveTile) {
                                  cellStyle =
                                    "bg-gradient-to-b from-[#1b7478] to-[#142729] border border-[#142729] text-white font-black shadow-md shadow-[#142729]/20 scale-[1.03]";
                                } else if (hasClass && hasWebinar) {
                                  cellStyle =
                                    "bg-gradient-to-br from-[#fdebe6] to-[#efeafd] border border-[#dfd5fa] text-[#142729] font-extrabold";
                                } else if (hasClass) {
                                  cellStyle =
                                    "bg-[#fdebe6] border border-[#f5c7ba] text-[#d9583b] font-extrabold";
                                } else if (hasWebinar) {
                                  cellStyle =
                                    "bg-[#efeafd] border border-[#dfd5fa] text-[#6d4ce6] font-extrabold";
                                }

                                return (
                                  <div key={day} className="flex items-center justify-center">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setSelectedCalDateKey((prev) =>
                                          prev === dateKey ? null : dateKey
                                        )
                                      }
                                      title={
                                        hasAnyEvent
                                          ? dayEvents
                                              .map((e) => `${e.kind === "class" ? "Live Class" : "Webinar"}: ${e.title}`)
                                              .join(" | ")
                                          : undefined
                                      }
                                      className={`relative w-full h-16 sm:h-20 rounded-2xl flex flex-col items-center justify-center text-lg sm:text-xl font-bold transition-all duration-300 ease-out cursor-pointer hover:scale-[1.03] ${
                                        isToday && !isActiveTile ? "ring-2 ring-[#142729]/35 ring-offset-1" : ""
                                      } ${cellStyle}`}
                                    >
                                      {/* Reference Image 2: Binder-ring tabs move smoothly onto the active/selected date */}
                                      {isActiveTile && (
                                        <>
                                          <span className="absolute -top-1.5 left-1/4 w-2 h-3 rounded-full bg-[#f6e9d6] shadow-xs transition-all duration-300" />
                                          <span className="absolute -top-1.5 right-1/4 w-2 h-3 rounded-full bg-[#f6e9d6] shadow-xs transition-all duration-300" />
                                        </>
                                      )}
                                      <span className={`leading-none ${hasAnyEvent ? "-mt-1" : ""}`}>{day}</span>
                                      {hasAnyEvent && (
                                        <span className="mt-1.5 flex items-center gap-1">
                                          {hasClass && (
                                            <span className="w-2 h-2 rounded-full bg-[#d9583b]" />
                                          )}
                                          {hasWebinar && (
                                            <span className="w-2 h-2 rounded-full bg-[#6d4ce6]" />
                                          )}
                                        </span>
                                      )}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>

                          {/* Bottom: Upcoming / Past Events + Empty State when future/today has no events */}
                          <div className="pt-4 border-t border-stone-100 space-y-3">
                            {(displayedEvents.length > 0 || isFallbackToUpcoming) && (
                              <>
                                <div className="flex items-center justify-between gap-2">
                                  <div className="flex items-center gap-2">
                                    <span className="w-1 h-5 rounded-full bg-[#142729]" />
                                    <h3 className="text-base sm:text-lg font-black text-stone-900">
                                      {selectedCalDateKey
                                        ? activeDayEvents.length > 0
                                          ? allDisplayedArePast
                                            ? "Past Events"
                                            : "Scheduled Events"
                                          : "Nearest Upcoming Event"
                                        : "Upcoming Events"}
                                    </h3>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {selectedCalDateKey && (
                                      <button
                                        type="button"
                                        onClick={() => setSelectedCalDateKey(null)}
                                        className="text-xs sm:text-sm font-bold text-stone-500 hover:text-stone-800 px-2.5 py-1 rounded-full bg-stone-100 cursor-pointer"
                                      >
                                        Reset
                                      </button>
                                    )}
                                    <Link
                                      href="/admin/classes"
                                      className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#f6e9d6] hover:bg-[#edd9bc] text-[#142729] text-xs sm:text-sm font-bold transition-colors"
                                    >
                                      <span>View All</span>
                                      <ArrowRight size={13} />
                                    </Link>
                                  </div>
                                </div>

                                {displayedEvents.length > 0 ? (
                                  <div className="space-y-2.5">
                                    {displayedEvents.map((ev) => {
                                    const isClass = ev.kind === "class";
                                    const dObj = new Date(ev.scheduledAt);
                                    const isPast = dObj.getTime() < nowMs;
                                    const timeLabel = dObj.toLocaleTimeString("en-IN", {
                                      hour: "2-digit",
                                      minute: "2-digit",
                                    });
                                    const dateLabel = dObj.toLocaleDateString("en-IN", {
                                      day: "numeric",
                                      month: "short",
                                    });

                                    return (
                                      <Link
                                        key={ev.id}
                                        href={isClass ? "/admin/classes" : "/admin/webinar"}
                                        className={`flex items-center justify-between gap-3 p-3 sm:p-3.5 rounded-2xl border transition-all ${
                                          isPast
                                            ? "bg-stone-50/90 border-stone-200/70 hover:bg-stone-100/70 opacity-85"
                                            : "bg-[#faf9f5] border-stone-200/70 hover:border-[#142729]/30 hover:bg-[#f1f5f2]"
                                        }`}
                                      >
                                        <div className="flex items-center gap-3 min-w-0">
                                          <div
                                            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                                              isPast
                                                ? "bg-stone-200/70 text-stone-500"
                                                : isClass
                                                ? "bg-[#fdebe6] text-[#d9583b]"
                                                : "bg-[#efeafd] text-[#6d4ce6]"
                                            }`}
                                          >
                                            {isClass ? <Video size={19} /> : <Play size={18} />}
                                          </div>
                                          <div className="min-w-0">
                                            <p className="text-sm sm:text-base font-bold text-stone-900 truncate">
                                              {ev.title}
                                            </p>
                                            <p className="text-xs sm:text-sm font-medium text-stone-500 flex items-center gap-1 mt-0.5">
                                              <Clock size={12} className="shrink-0" />
                                              <span>{dateLabel} · {timeLabel}</span>
                                            </p>
                                          </div>
                                        </div>
                                        <span
                                          className={`shrink-0 px-3 py-1 rounded-full text-xs font-bold ${
                                            isPast
                                              ? "bg-stone-200/80 text-stone-600"
                                              : isClass
                                              ? "bg-[#fdebe6] text-[#d9583b]"
                                              : "bg-[#efeafd] text-[#6d4ce6]"
                                          }`}
                                        >
                                          {isPast
                                            ? isClass
                                              ? "Past Live Class"
                                              : "Past Webinar"
                                            : isClass
                                            ? "Live Class"
                                            : "Webinar"}
                                        </span>
                                      </Link>
                                    );
                                  })}
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-[#faf9f5] border border-stone-200/70">
                                    <div className="w-10 h-10 rounded-xl bg-stone-100 border border-stone-200/80 text-stone-500 flex items-center justify-center shrink-0">
                                      <CalendarOff size={18} />
                                    </div>
                                    <div className="min-w-0">
                                      <p className="text-sm sm:text-base font-bold text-stone-800">
                                        Oops! No scheduled or upcoming events
                                      </p>
                                      <p className="text-xs sm:text-sm font-medium text-stone-500">
                                        Nothing is scheduled for or after this date.
                                      </p>
                                    </div>
                                  </div>
                                )}
                              </>
                            )}

                            <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-semibold text-stone-500 pt-1">
                              <span className="inline-flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#142729]" />
                                <span>Today</span>
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#d9583b]" />
                                <span>Live Class</span>
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#6d4ce6]" />
                                <span>Webinar</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Sent Notifications Card */}
                  <div className="bg-white/95 border border-[#e5e9e5] rounded-3xl p-4 sm:p-6 shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)] flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <h2 className="text-base sm:text-xl lg:text-lg font-black text-stone-900 flex items-center gap-2">
                        <Bell size={19} className="text-[#142729]" /> Sent Notifications
                      </h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('notifications')}
                        className="text-xs sm:text-sm lg:text-xs font-bold text-[#142729] hover:text-[#155e63] inline-flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        View All <ArrowRight size={13} />
                      </button>
                    </div>

                    <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1 custom-scrollbar flex-1">
                      {notifications.length === 0 && (
                        <p className="text-stone-400 text-center py-12 font-medium text-sm sm:text-base lg:text-lg">No notifications sent yet</p>
                      )}
                      {notifications.map((n, i) => (
                        <div
                          key={n.id || i}
                          className="flex items-start gap-3 bg-[#f1f5f2] border border-stone-200/80 hover:border-[#e5e9e5] rounded-2xl p-3.5 transition-colors"
                        >
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 border ${n.isRead
                            ? 'bg-stone-100 border-stone-200 text-stone-500'
                            : 'bg-[#f8f7f2] border-[#e5e9e5] text-[#142729]'
                            }`}>
                            <Bell size={15} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start gap-2">
                              <h4 className="font-bold text-stone-900 text-base smLtext-xl lg:text-lg truncate">{n.title}</h4>
                              <span className={`text-xs text-base lg:text-sm px-2 py-0.5 rounded-full font-bold shrink-0 ${n.isRead
                                ? 'bg-stone-100 text-stone-500'
                                : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                                }`}>
                                {n.isRead ? 'Read' : 'Unread'}
                              </span>
                            </div>
                            <p className="text-sm sm:text-lg lg:text-base text-stone-600 mt-0.5 line-clamp-2 leading-relaxed">{n.message}</p>
                            <p className="text-xs sm:text-base lg:text=sm text-stone-400 font-medium mt-1">To: {n.user?.name || 'Student'}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
            {/* Send notification form */}
            <div className="lg:col-span-4 bg-white/95 border border-[#e5e9e5] rounded-3xl p-4 sm:p-6 shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)]">
              <h2 className="text-lg sm:text-xl font-black text-stone-900 mb-5 sm:mb-6 flex items-center gap-2">
                <Send size={19} className="text-[#142729]" /> Send Notification
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="text-sm sm:text-lg lg:text-sm font-bold text-stone-700 block mb-2">Select Target Audience</label>
                  <select
                    value={selectedStudent}
                    onChange={e => setSelectedStudent(e.target.value)}
                    className="w-full bg-[#f1f5f2] border border-stone-300 text-stone-900 rounded-xl p-3 focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 font-medium transition-colors"
                  >
                    <option value="">-- Choose target audience --</option>

                    <optgroup label="🌐 Global & General Audiences">
                      <option value="all">🌐 All Students (Global Broadcast)</option>
                      <option value="group:general">👤 General Students (No Level)</option>
                      <option value="group:webinar">🎟️ Webinar Registered Students</option>
                    </optgroup>

                    <optgroup label="💎 Level Memberships (Dynamic)">
                      {dynamicLevels.map((lvl: any) => {
                        const priceDisplay = lvl.price ? (String(lvl.price).startsWith('₹') ? lvl.price : `₹${lvl.price}`) : '';
                        return (
                          <option key={lvl.id || lvl.code} value={`group:${lvl.code}`}>
                            {lvl.icon || '⚡'} {lvl.code} - {lvl.name} {priceDisplay ? `(${priceDisplay})` : ''}
                          </option>
                        );
                      })}
                    </optgroup>

                    {standaloneCourses.length > 0 && (
                      <optgroup label="📚 Standalone / Individual Courses (Dynamic)">
                        {standaloneCourses.map((c: any) => {
                          const priceDisplay = c.price ? (String(c.price).startsWith('₹') ? c.price : `₹${c.price}`) : '';
                          return (
                            <option key={c.id} value={`course:${c.id}`}>
                              ✨ Standalone: {c.title} {priceDisplay ? `(${priceDisplay})` : ''}
                            </option>
                          );
                        })}
                      </optgroup>
                    )}
                  </select>
                </div>
                <div>
                  <label className="text-sm sm:text-lg lg:text-sm font-bold text-stone-700 block mb-2">Title</label>
                  <input
                    type="text"
                    value={notifTitle}
                    onChange={e => setNotifTitle(e.target.value)}
                    placeholder="e.g. Congratulations!"
                    className="w-full bg-[#f1f5f2] border border-stone-300 text-stone-900 placeholder:text-stone-400 rounded-xl p-3 focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 transition-colors"
                  />
                </div>
                <div>
                  <label className="text-sm sm:text-lg lg:text-sm font-bold text-stone-700 block mb-2">Message</label>
                  <textarea
                    value={notifMessage}
                    onChange={e => setNotifMessage(e.target.value)}
                    placeholder="e.g. You earned the Diamond Badge!"
                    rows={3}
                    className="w-full bg-[#f1f5f2] border border-stone-300 text-stone-900 placeholder:text-stone-400 rounded-xl p-3 focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 resize-none transition-colors"
                  />
                </div>
                <button
                  onClick={handleSendNotification}
                  disabled={sending || !selectedStudent || !notifTitle || !notifMessage}
                  className="w-full bg-gradient-to-r from-[#155e63] via-[#142729] to-[#155e63] hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-[#142729]/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {sending ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
                  {sending ? 'Sending...' : getSendButtonLabel()}
                </button>
              </div>
            </div>

            {/* Notification history table (matching reference design) */}
            <div className="lg:col-span-8 bg-white/95 border border-[#e5e9e5] rounded-3xl p-4 sm:p-6 shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)]">
              {/* Top Header + Search */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#f8f7f2] border border-[#e5e9e5] flex items-center justify-center text-[#142729] shrink-0">
                    <Bell size={20} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-stone-900 leading-tight">Sent Notifications</h2>
                  </div>
                </div>

                <div className="relative w-full sm:w-64 shrink-0">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                  <input
                    type="text"
                    value={notifSearch}
                    onChange={(e) => setNotifSearch(e.target.value)}
                    placeholder="Search by title or message..."
                    className="w-full bg-[#f1f5f2] border border-[#e5e9e5] text-stone-900 placeholder:text-stone-400 rounded-xl pl-9 pr-3.5 py-2 text-xs font-medium focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 transition-colors"
                  />
                </div>
              </div>

              {/* Notifications Table */}
              <div className="overflow-x-auto max-h-[520px] overflow-y-auto custom-scrollbar">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead className="sticky top-0 z-10">
                    <tr className="bg-[#f8f7f2] border-y border-[#e5e9e5]/80 text-stone-700 text-xs sm:text-lg lg:text-sm font-bold">
                      <th className="py-3 pl-4 pr-3 rounded-l-xl">
                        <button
                          type="button"
                          onClick={() => toggleNotifSort('title')}
                          className="inline-flex items-center gap-1.5 hover:text-[#142729] transition-colors cursor-pointer"
                        >
                          <span>Title</span>
                          <ArrowUpDown size={12} className="text-stone-400" />
                        </button>
                      </th>
                      <th className="py-3 px-3">Message Preview</th>
                      <th className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => toggleNotifSort('recipient')}
                          className="inline-flex items-center gap-1.5 hover:text-[#142729] transition-colors cursor-pointer"
                        >
                          <span>Recipients</span>
                          <ArrowUpDown size={12} className="text-stone-400" />
                        </button>
                      </th>
                      <th className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => toggleNotifSort('status')}
                          className="inline-flex items-center gap-1.5 hover:text-[#142729] transition-colors cursor-pointer"
                        >
                          <span>Status</span>
                          <ArrowUpDown size={12} className="text-stone-400" />
                        </button>
                      </th>
                      <th className="py-3 px-3">
                        <button
                          type="button"
                          onClick={() => toggleNotifSort('createdAt')}
                          className="inline-flex items-center gap-1.5 hover:text-[#142729] transition-colors cursor-pointer"
                        >
                          <span>Sent On</span>
                          <ArrowUpDown size={12} className="text-stone-400" />
                        </button>
                      </th>
                      <th className="py-3 pl-3 pr-4 rounded-r-xl text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredNotifications.map((n, i) => (
                      <tr key={n.id || i} className="hover:bg-[#f8f7f2]/40 transition-colors">
                        <td className="py-3.5 pl-4 pr-1.7 align-middle ">
                          <p className="font-bold text-stone-900 text-xs sm:text-lg lg:text-[0.9rem] leading-snug line-clamp-2">
                            {n.title}
                          </p>
                        </td>
                        <td className="py-3.5 px-2 align-middle ">
                          <p className="text-xs sm:text-base lg:text-[0.9rem] text-stone-600 leading-relaxed line-clamp-2">
                            {n.message}
                          </p>
                        </td>
                        <td className="py-3.5 px-3 align-middle whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5 text-xs sm:text-base lg:text-sm font-medium text-stone-700">
                            <User size={15} className="text-stone-400 shrink-0" />
                            <span>{n.user?.name || 'Student'}</span>
                          </div>
                        </td>
                        <td className="py-3.5 px-3 align-middle whitespace-nowrap">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs sm:text-base lg:text-xs font-bold ${n.isRead
                              ? 'bg-stone-100 text-stone-500 border border-stone-200'
                              : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                              }`}
                          >
                            {n.isRead ? 'Seen' : 'Unseen'}
                          </span>
                        </td>
                        <td className="py-3.5 px-3 align-middle whitespace-nowrap">
                          {n.createdAt ? (
                            <div className="text-xs sm:text-base lg:text-xs leading-tight">
                              <p className="font-semibold text-stone-700">
                                {new Date(n.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                              </p>
                              <p className="text-stone-400 mt-0.5">
                                {new Date(n.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          ) : (
                            <span className="text-xs sm:text-base lg:text-xs text-stone-400">—</span>
                          )}
                        </td>
                        <td className="py-3.5 pl-3 pr-4 align-middle whitespace-nowrap">
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              type="button"
                              onClick={() => setViewingNotification(n)}
                              className="p-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 hover:text-[#155e63] transition-colors cursor-pointer shadow-2xs"
                              title="View Notification Details"
                              aria-label="View"
                            >
                              <Eye size={15} />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setNotifTitle(n.title || '');
                                setNotifMessage(n.message || '');
                              }}
                              className="p-2 rounded-xl bg-white hover:bg-[#f8f7f2] border border-[#e5e9e5] text-[#142729] transition-colors cursor-pointer shadow-2xs"
                              title="Resend Notification"
                              aria-label="Resend"
                            >
                              <Send size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {filteredNotifications.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-10 text-center text-stone-400 text-sm font-medium">
                          {notifications.length === 0 ? 'No notifications sent yet' : 'No matching notifications found'}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Notification Detail Modal */}
        {viewingNotification && (
          <div
            className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setViewingNotification(null)}
          >
            <div
              className="w-full max-w-lg bg-white border border-[#e5e9e5] rounded-3xl p-6 shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#f8f7f2] border border-[#e5e9e5] flex items-center justify-center text-[#142729] shrink-0">
                    <Bell size={18} />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-stone-900">{viewingNotification.title}</h3>
                    <p className="text-xs text-stone-500 font-medium mt-0.5">
                      To: {viewingNotification.user?.name || 'Student'}
                      {viewingNotification.createdAt
                        ? ` · ${new Date(viewingNotification.createdAt).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' })}`
                        : ''}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setViewingNotification(null)}
                  className="w-8 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="bg-[#f1f5f2] border border-[#e5e9e5]/80 rounded-2xl p-4 text-sm text-stone-700 leading-relaxed whitespace-pre-wrap">
                {viewingNotification.message}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span
                  className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold ${viewingNotification.isRead
                    ? 'bg-stone-100 text-stone-500 border border-stone-200'
                    : 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                    }`}
                >
                  {viewingNotification.isRead ? 'Seen' : 'Unseen'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setNotifTitle(viewingNotification.title || '');
                      setNotifMessage(viewingNotification.message || '');
                      setViewingNotification(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#155e63] via-[#142729] to-[#155e63] text-white text-xs font-bold shadow-sm cursor-pointer"
                  >
                    <Send size={13} /> Resend in Composer
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Win Wall Tab */}
        {activeTab === 'wins' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {/* Post a Win form */}
            <div className="bg-white/95 border border-[#e5e9e5] rounded-3xl p-4 sm:p-6 shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)]">
              <h2 className="text-lg sm:text-xl font-black text-stone-900 mb-5 sm:mb-6 flex items-center gap-2">
                <Plus size={19} className="text-[#142729]" /> Post a Community Win
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs sm:text-lg lg:text-sm font-bold text-stone-600 block mb-1">Sales Amount (₹ optional)</label>
                    <input
                      type="number"
                      placeholder="e.g. 4500"
                      value={winSalesAmount}
                      onChange={e => setWinSalesAmount(e.target.value)}
                      className="w-full bg-[#f1f5f2] border border-stone-300 text-stone-900 placeholder:text-stone-400 rounded-xl p-2.5 text-xs lg:text-sm sm:text-lg  focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="text-xs sm:text-lg lg:text-sm font-bold text-stone-600 block mb-1">Technique Used</label>
                    <input
                      type="text"
                      placeholder="e.g. Ocean Wave Lacing"
                      value={winTechnique}
                      onChange={e => setWinTechnique(e.target.value)}
                      className="w-full bg-[#f1f5f2] border border-stone-300 text-stone-900 placeholder:text-stone-400 rounded-xl p-2.5 text-xs sm:text-lg lg:text-sm focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs sm:text-lg lg:text-sm font-bold text-stone-700 block mb-2">Achievement / Story</label>
                  <textarea
                    value={winAchievement}
                    onChange={e => setWinAchievement(e.target.value)}
                    placeholder="e.g. Got her first corporate order for 50 custom clocks!"
                    rows={3}
                    className="w-full bg-[#f1f5f2] border border-stone-300 text-stone-900 placeholder:text-stone-400 rounded-xl p-3 focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 resize-none text-xs sm:text-lg lg:text-sm transition-colors"
                  />
                </div>

                {/* Browser File Upload (Image, Video, Document) */}
                <div className="space-y-1.5">
                  <label className="text-xs sm:text-lg lg:text-sm font-bold text-stone-600 block">Upload File (Image, Video, Document)</label>
                  <label className="relative block w-full ">
                    <input
                      type="file"
                      accept="image/*,video/*,.pdf,.doc,.docx"
                      onChange={handleAdminFileSelect}
                      disabled={uploadingWinFile}
                      className="w-full text-xs sm:text-lg lg:text-sm text-stone-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#f8f7f2] file:text-[#155e63] hover:file:bg-[#f8d4bf] cursor-pointer bg-[#f1f5f2] border border-stone-300 rounded-xl p-1 disabled:opacity-50"
                    />
                    {uploadingWinFile && (
                      <span className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-xl text-xs font-bold text-[#142729]">
                        ⏳ Uploading file... please wait
                      </span>
                    )}
                  </label>

                  {/*
                  <input
                    type="text"
                    placeholder="Or paste external file / image URL..."
                    value={winImage}
                    onChange={e => setWinImage(e.target.value)}
                    className="w-full bg-[#f1f5f2] border border-stone-300 text-stone-900 placeholder:text-stone-400 rounded-xl p-2 text-xs focus:outline-none focus:border-[#142729] focus:ring-1 focus:ring-[#142729]/30 mt-1 transition-colors"
                  />
                  */}

                  {winImage && (
                    <div className="mt-2 p-2 rounded-xl bg-stone-50 border border-stone-200 relative">
                      <button
                        type="button"
                        onClick={() => { discardUploadedFile(winImage, token); setWinImage(''); }}
                        className="absolute right-2 top-2 bg-stone-200 hover:bg-stone-300 text-stone-700 p-1 rounded-lg z-10 text-xs cursor-pointer"
                      >
                        ✕
                      </button>

                      {/* Preview Box */}
                      {(() => {
                        const mediaUrl = winImage;
                        if (!mediaUrl) return null;

                        const ytEmbed = mediaUrl.includes('youtube.com') || mediaUrl.includes('youtu.be') ? (
                          (() => {
                            const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
                            const match = mediaUrl.match(regExp);
                            return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
                          })()
                        ) : null;

                        if (ytEmbed) {
                          return (
                            <div className="mt-2 rounded-xl overflow-hidden border border-stone-200 aspect-video bg-black shadow-md">
                              <iframe src={ytEmbed} title="YouTube Preview" allowFullScreen className="w-full h-full border-0" />
                            </div>
                          );
                        }

                        const isVideo =
                          mediaUrl.startsWith('data:video') ||
                          /\.(mp4|webm|mov|m4v|avi|mkv)(\?.*)?$/i.test(mediaUrl) ||
                          mediaUrl.includes('/video/upload/') ||
                          mediaUrl.includes('/uploads/videos/') ||
                          mediaUrl.includes('/videos/');
                        if (isVideo) {
                          return <video src={getMediaUrl(mediaUrl)} controls className="max-h-36 rounded-lg w-full object-contain mt-2 bg-black" />;
                        }

                        const isDoc = !isVideo && (mediaUrl.startsWith('data:application') || /\.(pdf|doc|docx)$/i.test(mediaUrl));
                        if (isDoc) {
                          return (
                            <div className="p-3 text-xs sm:text-lg lg:text-sm font-bold text-[#155e63] flex items-center gap-2 mt-2 bg-[#f8f7f2]/50 border border-[#e5e9e5] rounded-xl">
                              📄 Attached Document / File Ready!
                            </div>
                          );
                        }

                        const isWebUrl = mediaUrl.startsWith('http://') || mediaUrl.startsWith('https://');
                        const isDirectImage = !isVideo && !isDoc && (mediaUrl.startsWith('data:image') || /\.(jpeg|jpg|gif|png|webp|svg)$/i.test(mediaUrl) || mediaUrl.includes('unsplash.com') || (mediaUrl.includes('cloudinary') && !mediaUrl.includes('/video/')));

                        if (isWebUrl && !isDirectImage) {
                          return (
                            <div className="p-3 text-xs sm:text-lg lg:text-sm font-bold text-sky-700 flex items-center gap-2 mt-2 bg-sky-50 border border-sky-200 rounded-xl truncate">
                              🔗 External Web Link: <span className="text-stone-900 underline truncate">{mediaUrl}</span>
                            </div>
                          );
                        }

                        return <img src={getMediaUrl(mediaUrl)} alt="Upload preview" className="max-h-36 rounded-lg w-full object-cover mt-2 border border-stone-200" />;
                      })()}
                    </div>
                  )}
                </div>

                <button
                  onClick={handlePostWin}
                  disabled={postingWin || uploadingWinFile || !winAchievement}
                  className="w-full bg-gradient-to-r from-[#155e63] via-[#142729] to-[#155e63] hover:opacity-95 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 rounded-xl transition-all shadow-md shadow-[#142729]/25 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {postingWin || uploadingWinFile ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Heart size={16} />
                  )}
                  {uploadingWinFile ? 'Uploading file...' : postingWin ? 'Posting...' : 'Post Win to Wall'}
                </button>
              </div>
            </div>

            {/* Win history */}
            <div className="bg-white/95 border border-[#e5e9e5] rounded-3xl p-4 sm:p-6 shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)]">
              <h2 className="text-lg sm:text-xl font-black text-stone-900 mb-5 sm:mb-6 flex items-center gap-2">
                <Trophy size={19} className="text-[#142729]" /> Community Win Wall
              </h2>
              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                {wins.length === 0 && <p className="text-stone-400 text-center py-8 font-medium">No wins posted yet</p>}
                {wins.map((w, i) => (
                  <div key={w.id || i} className="bg-[#f1f5f2] border border-stone-200 rounded-2xl p-4 flex gap-4 shadow-xs">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#155e63] via-[#142729] to-[#155e63] flex items-center justify-center text-white font-bold shrink-0 shadow-xs">
                      {w.studentName?.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-bold text-stone-900 text-sm sm:text-xl lg:text-lg flex items-center gap-2">
                            {w.studentName}
                            {w.studentName?.includes('Admin') && (
                              <span className="text-xs font-bold text-[#155e63] bg-[#f8f7f2] border border-[#e5e9e5] px-2 py-0.5 rounded-md">Admin</span>
                            )}
                          </h4>
                          <p className="text-xs sm:text-lg lg:text-base text-stone-600 mt-1 leading-relaxed">{w.achievement}</p>
                        </div>
                        <button
                          onClick={() => handleDeleteWin(w.id)}
                          disabled={deletingWinId === w.id}
                          className="text-stone-400 hover:text-red-500 transition-colors p-1 ml-2 shrink-0 cursor-pointer disabled:opacity-50"
                        >
                          {deletingWinId === w.id ? (
                            <Loader2 size={14} className="animate-spin text-red-500" />
                          ) : (
                            <Trash2 size={14} />
                          )}
                        </button>
                      </div>

                      {/* Attached Photo / Video / Document / YouTube / External Link */}
                      {(() => {
                        const mediaUrl = w.image;
                        if (!mediaUrl) return null;

                        const ytEmbed = mediaUrl.includes('youtube.com') || mediaUrl.includes('youtu.be') ? (
                          (() => {
                            const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
                            const match = mediaUrl.match(regExp);
                            return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
                          })()
                        ) : null;

                        if (ytEmbed) {
                          return (
                            <div className="mt-2 rounded-2xl overflow-hidden border border-stone-200 bg-black aspect-video shadow-md">
                              <iframe
                                src={ytEmbed}
                                title="YouTube Video"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="w-full h-full border-0"
                              />
                            </div>
                          );
                        }

                        const isVideo =
                          mediaUrl.startsWith('data:video') ||
                          /\.(mp4|webm|mov|m4v|avi|mkv)(\?.*)?$/i.test(mediaUrl) ||
                          mediaUrl.includes('/video/upload/') ||
                          mediaUrl.includes('/uploads/videos/') ||
                          mediaUrl.includes('/videos/');
                        if (isVideo) {
                          return (
                            <div className="mt-2 rounded-2xl overflow-hidden border border-stone-200 bg-black shadow-md">
                              <video src={getMediaUrl(mediaUrl)} controls className="w-full max-h-56 object-contain bg-black" />
                            </div>
                          );
                        }

                        const isDoc = !isVideo && (mediaUrl.startsWith('data:application') || /\.(pdf|doc|docx|zip|rar)$/i.test(mediaUrl));
                        if (isDoc) {
                          return (
                            <div className="mt-2 p-3 rounded-2xl bg-white border border-stone-200 flex items-center justify-between gap-3 shadow-xs">
                              <div className="flex items-center gap-2.5 overflow-hidden min-w-0">
                                <div className="w-8 h-8 rounded-xl bg-[#f8f7f2] border border-[#e5e9e5] flex items-center justify-center text-[#155e63] font-bold shrink-0 text-sm">
                                  📄
                                </div>
                                <div className="truncate min-w-0">
                                  <p className="text-xs font-bold text-stone-900 truncate">Attached Document / File</p>
                                  <p className="text-xs text-stone-500">Click to download or view</p>
                                </div>
                              </div>
                              <a
                                href={getMediaUrl(mediaUrl)}
                                download="community-file"
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1 rounded-xl bg-[#f8f7f2] hover:bg-[#f8d4bf] border border-[#e5e9e5] text-[#155e63] text-xs font-bold transition-all shrink-0"
                              >
                                Download File
                              </a>
                            </div>
                          );
                        }

                        const isWebUrl = mediaUrl.startsWith('http://') || mediaUrl.startsWith('https://');
                        const isDirectImage = !isVideo && !isDoc && (mediaUrl.startsWith('data:image') || /\.(jpeg|jpg|gif|png|webp|svg)$/i.test(mediaUrl) || mediaUrl.includes('unsplash.com') || (mediaUrl.includes('cloudinary') && !mediaUrl.includes('/video/')));

                        if (isWebUrl && !isDirectImage) {
                          return (
                            <div className="mt-2 p-3 rounded-2xl bg-white border border-stone-200 flex items-center justify-between gap-3 shadow-xs">
                              <div className="flex items-center gap-2.5 overflow-hidden min-w-0">
                                <div className="w-8 h-8 rounded-xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700 font-bold shrink-0 text-sm">
                                  🔗
                                </div>
                                <div className="truncate min-w-0">
                                  <p className="text-xs font-bold text-stone-900 truncate">External Web Link</p>
                                  <p className="text-xs text-stone-500 truncate">{mediaUrl}</p>
                                </div>
                              </div>
                              <a
                                href={mediaUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="px-3 py-1 rounded-xl bg-sky-100 hover:bg-sky-200 border border-sky-300 text-sky-800 text-xs font-bold transition-all shrink-0 flex items-center gap-1"
                              >
                                Open Link ↗
                              </a>
                            </div>
                          );
                        }

                        return (
                          <div className="mt-2 rounded-2xl overflow-hidden border border-stone-200 bg-stone-100 max-h-64 shadow-md">
                            <img src={getMediaUrl(mediaUrl)} alt="Attachment" className="w-full h-full max-h-64 object-cover" />
                          </div>
                        );
                      })()}

                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-xs font-bold text-[#142729]">❤️ {w.likes}</span>
                        <span className="text-xs text-stone-400 font-medium">· {w.timeAgo}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
