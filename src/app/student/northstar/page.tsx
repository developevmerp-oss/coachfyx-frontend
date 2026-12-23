"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { StudentNav, getLevelCode, getLevelRank } from "@/components/layout/StudentNav";
import { StatCardSkeleton, AdminTableSkeleton } from "@/components/ui/SkeletonLoader";
import { API_BASE_URL, getImageUrl } from "@/config/api";
import { uploadMediaFile, discardUploadedFile } from "@/utils/uploadFile";
import {
  Target,
  TrendingUp,
  DollarSign,
  Plus,
  Trash2,
  Lock,
  Sparkles,
  Award,
  CheckCircle2,
  Calendar,
  Layers,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Loader2,
  Image as ImageIcon,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import { ConfettiBlast } from "@/components/ui/ConfettiBlast";

export default function NorthstarTrackingPage() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [salesRecords, setSalesRecords] = useState<any[]>([]);
  const [showAddSaleModal, setShowAddSaleModal] = useState(false);
  const getLocalTodayDate = () => {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  };
  const todayStr = getLocalTodayDate();

  const [saleForm, setSaleForm] = useState({
    amount: "",
    productName: "",
    date: getLocalTodayDate(),
    imageUrl: "",
  });
  const [saleImages, setSaleImages] = useState<Record<string, string>>({});
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageError, setImageError] = useState("");
  const [dateError, setDateError] = useState("");
  const [savingSale, setSavingSale] = useState(false);
  const [deletingSaleId, setDeletingSaleId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "rejected" | "approved">("all");
  const [celebrationModal, setCelebrationModal] = useState<{
    type: "submitted" | "approved";
    productName: string;
    amount?: number | string;
  } | null>(null);

  const targetMonthlyGoal = 300000; // ₹3 Lakh target roadmap

  const fetchStudentData = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      window.location.href = "/login";
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/student`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });
      const data = await res.json();
      setStats(data);
      if (Array.isArray(data.salesRecords)) {
        setSalesRecords(data.salesRecords);

        // Check for newly approved sales to celebrate with +100 XP popup
        try {
          const storageKey = `northstar_celebrated_approved_${user?.id || "student"}`;
          const rawStored = localStorage.getItem(storageKey);
          const approvedList = data.salesRecords.filter(
            (r: any) => r.status === "approved"
          );

          if (rawStored === null) {
            // First visit: seed existing approved IDs so old records don't pop up
            const existingIds = approvedList.map((r: any) => String(r.id));
            localStorage.setItem(storageKey, JSON.stringify(existingIds));
          } else {
            const celebratedIds: string[] = JSON.parse(rawStored || "[]");
            const newlyApproved = approvedList.find(
              (r: any) => !celebratedIds.includes(String(r.id))
            );
            if (newlyApproved) {
              const updatedIds = Array.from(
                new Set([...celebratedIds, ...approvedList.map((r: any) => String(r.id))])
              );
              localStorage.setItem(storageKey, JSON.stringify(updatedIds));
              setCelebrationModal({
                type: "approved",
                productName: newlyApproved.productName,
                amount: newlyApproved.amount,
              });
            }
          }
        } catch { }
      }
    } catch (_) { }
    setLoading(false);
  };

  useEffect(() => {
    fetchStudentData();
    try {
      const saved = localStorage.getItem("northstar_sale_images");
      if (saved) setSaleImages(JSON.parse(saved));
    } catch { }

    const handleFocus = () => {
      fetchStudentData();
    };
    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        fetchStudentData();
      }
    };
    window.addEventListener("focus", handleFocus);
    document.addEventListener("visibilitychange", handleVisibility);
    return () => {
      window.removeEventListener("focus", handleFocus);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const handleSaleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setImageError("Image must be smaller than 10MB");
      return;
    }
    setUploadingImage(true);
    setImageError("");
    const token = localStorage.getItem("token");
    try {
      const { url } = await uploadMediaFile(file, token);
      setSaleForm((prev) => ({ ...prev, imageUrl: url }));
    } catch (err: any) {
      setImageError(err?.message || "Failed to upload image. Please try again.");
    } finally {
      setUploadingImage(false);
      e.target.value = "";
    }
  };

  const handleLogout = () => {
    logout();
  };

  const handleAddSale = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!saleForm.amount || !saleForm.productName) return;
    if (!saleForm.date || saleForm.date > todayStr) {
      setDateError("Future dates are not allowed. Please select today or a past date.");
      return;
    }
    if (!saleForm.imageUrl) {
      setImageError("Please upload a product image.");
      return;
    }

    setSavingSale(true);
    setImageError("");
    setDateError("");

    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/student/sales`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(saleForm),
      });

      const result = await res.json();
      if (result.success) {
        if (saleForm.imageUrl && result.record?.id) {
          const updatedImages = { ...saleImages, [result.record.id]: saleForm.imageUrl };
          setSaleImages(updatedImages);
          try {
            localStorage.setItem("northstar_sale_images", JSON.stringify(updatedImages));
          } catch { }
        }
        const submittedProductName = saleForm.productName;
        const submittedAmount = saleForm.amount;
        setSaleForm({
          amount: "",
          productName: "",
          date: getLocalTodayDate(),
          imageUrl: "",
        });
        setImageError("");
        setShowAddSaleModal(false);
        setCelebrationModal({
          type: "submitted",
          productName: submittedProductName,
          amount: submittedAmount,
        });
        fetchStudentData();
      } else {
        setImageError(result.message || "Failed to submit sale.");
      }
    } catch (_) { }
    setSavingSale(false);
  };

  const handleDeleteSale = async (id: string) => {
    if (!confirm("Are you sure you want to delete this sales entry?")) return;

    setDeletingSaleId(id);
    const token = localStorage.getItem("token");
    try {
      await fetch(`${API_BASE_URL}/dashboard/student/sales/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (saleImages[id]) {
        const updatedImages = { ...saleImages };
        delete updatedImages[id];
        setSaleImages(updatedImages);
        try {
          localStorage.setItem("northstar_sale_images", JSON.stringify(updatedImages));
        } catch { }
      }
      fetchStudentData();
    } catch (_) {
    } finally {
      setDeletingSaleId(null);
    }
  };

  const effectiveLevel = user?.membershipLevel || stats?.membershipLevel || user?.rank;
  const studentLevelCode = getLevelCode(effectiveLevel, stats?.points || 0);
  const isAccessible = getLevelRank(studentLevelCode) >= 3;

  const approvedSales = salesRecords.filter(
    (r) => r.status !== "pending" && r.status !== "rejected"
  );
  const totalRevenue = approvedSales.reduce((acc, r) => acc + (parseFloat(r.amount) || 0), 0);
  const goalPercent = Math.min(100, Math.round((totalRevenue / targetMonthlyGoal) * 100));

  const sortedSales = [...salesRecords].reverse().sort((a, b) => {
    if (a.createdAt && b.createdAt) {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    return 0;
  });

  const filteredSales = sortedSales.filter((sale) => {
    const normalizedStatus =
      sale.status === "pending"
        ? "pending"
        : sale.status === "rejected"
          ? "rejected"
          : "approved";
    return statusFilter === "all" || normalizedStatus === statusFilter;
  });

  return (
    <div
      className="min-h-screen bg-[#f8f7f2] text-stone-900 font-sans transition-colors lg:pl-64"
      style={{
        backgroundColor: "#f8f7f2",
        backgroundAttachment: "fixed",
      }}
    >
      <StudentNav
        user={user || stats}
        level={effectiveLevel || "Fast Track (L0)"}
        points={stats?.points || 0}
        logout={handleLogout}
        notifications={stats?.notifications}
      />

      <main className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Level Lock Check */}
        {!isAccessible ? (
          <div className="rounded-3xl border border-[#e5e9e5] bg-white/95 p-8 md:p-12 text-center max-w-2xl mx-auto shadow-2xl">
            <div className="size-16 rounded-3xl bg-[#f8f7f2] border border-[#e5e9e5] flex items-center justify-center text-[#104b50] mx-auto mb-4">
              <Lock size={32} />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#104b50] block mb-1">
              Level 3 (Diamond Membership) Required
            </span>
            <h2 className="text-2xl font-black text-stone-900 mb-3">
              Northstar Tracking Engine is Locked
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed mb-6">
              The full commercial revenue tracker, client conversion analytics, and 90-day milestone scorecards are exclusive to <strong>Level 3 (Diamond Membership)</strong> and <strong>Level 3+ (Masters Club)</strong> members.
            </p>
            <div className="rounded-2xl border border-stone-200 bg-[#f8f7f2] p-4 mb-6 text-left">
              <div className="flex justify-between text-xs font-bold text-stone-600">
                <span>Your Current Membership:</span>
                <span className="text-[#104b50] font-bold">{stats?.membershipLevel || "L0 Fast Track"}</span>
              </div>
            </div>
            <Link
              href="/student/courses"
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#104b50] via-[#155e63] to-[#104b50] text-white font-bold text-sm h-11 px-8 rounded-xl shadow-md shadow-[#155e63]/20 hover:scale-105 transition-all"
            >
              Explore Available Courses
            </Link>
          </div>
        ) : (
          <div className="space-y-8">
            {loading ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <StatCardSkeleton />
                  <StatCardSkeleton />
                  <StatCardSkeleton />
                  <StatCardSkeleton />
                </div>
                <AdminTableSkeleton rows={5} cols={4} />
              </div>
            ) : (
              <>
                {/* Dark Forest-Green Hero Banner (Reference Image 1 UI) */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#142729] via-[#155e63] to-[#0f1f21] border border-[#1d6b70] p-6 sm:p-8 text-white shadow-md">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#f6e9d6]/10 blur-3xl"
                  />
                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                    {/* Left: Title, Description & Log Sale CTA */}
                    <div className="lg:col-span-7 space-y-4">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f6e9d6] text-[#155e63] text-[11px] font-extrabold uppercase tracking-wider">
                        <span className="w-2 h-2 rounded-full bg-[#155e63]" />
                        <span>NORTHSTAR</span>
                      </span>

                      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black leading-[1.1] tracking-tight text-white">
                        Build something.{" "}
                        <span className="text-[#d69b53] block sm:inline">Put it out there.</span>
                      </h2>

                      <p className="text-xs sm:text-sm text-emerald-100/80 max-w-xl leading-relaxed">
                        Log your custom client sales toward your ₹3,00,000 monthly Northstar target. Every approved order earns you <strong className="text-white">+100 XP</strong> and tracks your business growth.
                      </p>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => setShowAddSaleModal(true)}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f6e9d6] hover:bg-[#edd9bc] text-[#142729] text-xs sm:text-sm font-extrabold shadow-sm transition-colors cursor-pointer"
                        >
                          <Plus size={16} />
                          <span>Log New Client Sale (+100 XP)</span>
                        </button>
                      </div>
                    </div>

                    {/* Right: 3-Step System Method */}
                    <div className="lg:col-span-5 space-y-2.5">
                      {[
                        { num: "01", title: "Log your sale", desc: "Add product name, sale amount, date and artwork photo." },
                        { num: "02", title: "Admin review", desc: "Admin verifies your client order and approves it." },
                        { num: "03", title: "Earn XP & track goal", desc: "Get +100 XP and move closer to your ₹3,00,000 target." },
                      ].map((step) => (
                        <div
                          key={step.num}
                          className="flex items-center gap-3 p-3 rounded-2xl bg-white/[0.06] border border-white/10"
                        >
                          <span className="w-7 h-7 rounded-full bg-[#155e63] border border-white/15 text-[#d69b53] text-[11px] font-black flex items-center justify-center shrink-0">
                            {step.num}
                          </span>
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-white leading-tight">{step.title}</p>
                            <p className="text-[11px] text-emerald-100/70 truncate mt-0.5">{step.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Northstar KPI Summary Cards (Image 1 Pill Card Style) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#f6e9d6] border border-[#ebd2b0] flex items-center justify-center text-[#4b7c18] shrink-0">
                      <DollarSign size={20} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-stone-500 block">Total Revenue Logged</span>
                      <p className="text-xl font-black text-stone-900 truncate">₹{totalRevenue.toLocaleString()}</p>
                      <p className="text-[11px] text-stone-400 truncate">Real client transactions</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#fef6d8] border border-[#f5e6b3] flex items-center justify-center text-[#b47b09] shrink-0">
                      <Target size={20} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-stone-500 block">Northstar Target</span>
                      <p className="text-xl font-black text-stone-900 truncate">₹3,00,000</p>
                      <p className="text-[11px] text-stone-400 truncate">Monthly business ambition</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#efeafd] border border-[#dfd5fa] flex items-center justify-center text-[#6d4ce6] shrink-0">
                      <Layers size={20} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-stone-500 block">Total Custom Orders</span>
                      <p className="text-xl font-black text-stone-900 truncate">{approvedSales.length}</p>
                      <p className="text-[11px] text-stone-400 truncate">Approved customer sales</p>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-[#1d6b70] bg-[#142729] p-4 sm:p-5 shadow-sm flex items-center gap-3.5 text-white">
                    <div className="w-11 h-11 rounded-xl bg-[#155e63] border border-white/15 flex items-center justify-center text-[#d69b53] shrink-0">
                      <TrendingUp size={20} />
                    </div>
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-emerald-100/75 block">Average Order Value</span>
                      <p className="text-xl font-black text-white truncate">
                        ₹{approvedSales.length > 0 ? Math.round(totalRevenue / approvedSales.length).toLocaleString() : "0"}
                      </p>
                      <p className="text-[11px] text-[#d69b53] truncate">Per approved order</p>
                    </div>
                  </div>
                </div>

                {/* Target Progress Bar */}
                <div className="rounded-3xl border border-stone-200/80 bg-white p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-base sm:text-lg font-extrabold text-stone-900">Roadmap Milestone Progress</h3>
                      <p className="text-xs text-stone-500">Current progress toward ₹3 Lakh/Month target</p>
                    </div>
                    <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#f6e9d6] text-[#3d6b14] text-xs font-black self-start sm:self-auto">
                      {goalPercent}% Reached
                    </span>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-stone-100 p-0.5 border border-stone-200/70">
                    <div
                      className="h-full rounded-full bg-[#142729] transition-all duration-1000"
                      style={{ width: `${Math.max(2, goalPercent)}%` }}
                    />
                  </div>
                </div>

                {/* Filter Tabs + Logged Client Orders Product Cards Grid (Reference Image 1 UI) */}
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {(
                        [
                          { key: "all", label: "All orders" },
                          { key: "approved", label: "Approved" },
                          { key: "pending", label: "Pending" },
                          { key: "rejected", label: "Rejected" },
                        ] as const
                      ).map((tab) => (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setStatusFilter(tab.key)}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${statusFilter === tab.key
                            ? "bg-white text-stone-900 border border-stone-200 shadow-2xs"
                            : "text-stone-500 hover:text-stone-800"
                            }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>

                    <span className="text-xs font-medium text-stone-400">
                      {filteredSales.length} {filteredSales.length === 1 ? "order" : "orders"}
                    </span>
                  </div>

                  {salesRecords.length === 0 ? (
                    <div className="text-center py-12 border border-dashed border-stone-200 rounded-3xl bg-white p-6">
                      <p className="text-stone-500 text-sm mb-3">No sales logged yet. Start recording your custom resin orders!</p>
                      <button
                        type="button"
                        onClick={() => setShowAddSaleModal(true)}
                        className="inline-flex items-center justify-center gap-2 bg-[#142729] hover:bg-[#155e63] text-white font-bold text-xs px-5 py-2.5 rounded-full cursor-pointer"
                      >
                        <Plus size={14} /> Log First Sale
                      </button>
                    </div>
                  ) : filteredSales.length === 0 ? (
                    <div className="text-center py-10 border border-dashed border-stone-200 rounded-3xl bg-white text-stone-400 text-sm font-medium">
                      No {statusFilter} orders found.
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                      {filteredSales.map((sale) => {
                        const isRejected = sale.status === "rejected";
                        const isPending = sale.status === "pending";
                        const imgSrc = sale.imageUrl || saleImages[sale.id];

                        const headerBg = isRejected
                          ? "from-[#fdebe6] to-[#fadcd4]"
                          : isPending
                            ? "from-[#e0f2fe] to-[#d0ebfc]"
                            : "from-[#fef6d8] to-[#fceec0]";

                        return (
                          <div
                            key={sale.id}
                            className="rounded-3xl bg-white border border-stone-200/80 overflow-hidden shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex flex-col justify-between"
                          >
                            {/* Top Header: Whole Product Image (when present) or Pastel Gradient Banner */}
                            <div className={`relative w-full aspect-[16/10] bg-gradient-to-br ${headerBg} flex items-center justify-center overflow-hidden border-b border-stone-100`}>
                              {imgSrc ? (
                                <>
                                  <img
                                    src={getImageUrl(imgSrc)}
                                    alt={sale.productName}
                                    className="w-full h-full object-cover"
                                  />
                                  <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 via-transparent to-transparent pointer-events-none" />
                                </>
                              ) : (
                                <>
                                  <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute -bottom-8 -right-6 w-28 h-28 rounded-full border-[14px] border-white/40"
                                  />
                                  <div className="relative z-10 w-12 h-12 rounded-2xl bg-white/90 border border-white shadow-xs flex items-center justify-center text-[#142729]">
                                    <Layers size={22} />
                                  </div>
                                </>
                              )}

                              <div className="absolute top-3 right-3 z-10">
                                {isRejected ? (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#fdebe6] text-[#d9583b] border border-[#f5c7ba]">
                                    REJECTED
                                  </span>
                                ) : isPending ? (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#fef6d8] text-[#9a6b08] border border-[#f0dc9c]">
                                    PENDING APPROVAL
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-[#f6e9d6] text-[#3d6b14] border border-[#d6eab0]">
                                    APPROVED (+100 XP)
                                  </span>
                                )}
                              </div>
                            </div>

                            {/* Card Body */}
                            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                              <div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block mb-1">
                                  CLIENT ORDER · {sale.date ? new Date(sale.date).toLocaleDateString("en-IN") : "RECENT"}
                                </span>
                                <h4 className="text-base font-extrabold text-stone-900 line-clamp-2 leading-snug">
                                  {sale.productName}
                                </h4>
                              </div>

                              <div
                                className={`px-3 py-2 rounded-xl border text-xs font-medium ${
                                  isRejected
                                    ? "bg-[#fdf2ef] border-[#fad5ca] text-[#d9583b]"
                                    : isPending
                                      ? "bg-[#fef9e7] border-[#f5e6b3] text-[#9a6b08]"
                                      : "bg-[#f1f5f2] border-[#ebd2b0] text-[#3d6b14]"
                                }`}
                              >
                                {isRejected
                                  ? "Rejected — please review details and re-log."
                                  : isPending
                                    ? "In review — waiting for admin approval."
                                    : "Approved! +100 XP earned toward Northstar."}
                              </div>

                              <div className="pt-2 border-t border-stone-100 flex items-center justify-between gap-2">
                                <div>
                                  <span className="block text-[10px] font-bold uppercase tracking-wider text-stone-400">
                                    SALE AMOUNT
                                  </span>
                                  <span className="text-xl font-black text-stone-900">
                                    ₹{parseFloat(sale.amount).toLocaleString()}
                                  </span>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => handleDeleteSale(sale.id)}
                                  disabled={deletingSaleId === sale.id}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-stone-50 hover:bg-rose-50 text-stone-400 hover:text-rose-600 border border-stone-200/80 hover:border-rose-200 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                                  title="Delete entry"
                                >
                                  {deletingSaleId === sale.id ? (
                                    <Loader2 size={13} className="animate-spin text-rose-500" />
                                  ) : (
                                    <Trash2 size={13} />
                                  )}
                                  <span>Delete</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}

        {/* Add Sale Modal */}
        {showAddSaleModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#f8f7f2]/80 backdrop-blur-md">
            <div className="relative w-full max-w-md rounded-3xl border border-[#e5e9e5] bg-white/95 p-6 sm:p-8 shadow-2xl text-stone-900">
              <h3 className="text-xl font-black text-stone-900 mb-2">Log New Client Sale</h3>
              <p className="text-xs text-stone-500 mb-6">
                Record your real custom resin commissions with a product photo. You earn +100 XP once approved by Admin!
              </p>

              <form onSubmit={handleAddSale} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600">Product / Commission Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 18-inch Geode Wall Clock"
                    value={saleForm.productName}
                    onChange={(e) => setSaleForm({ ...saleForm, productName: e.target.value })}
                    className="flex h-11 w-full rounded-xl border border-stone-200 bg-[#f8f7f2] px-4 text-sm text-stone-900 placeholder-slate-500 focus:border-[#155e63] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600">Sale Amount (₹)</label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="e.g. 5500"
                    value={saleForm.amount}
                    onChange={(e) => setSaleForm({ ...saleForm, amount: e.target.value })}
                    className="flex h-11 w-full rounded-xl border border-stone-200 bg-[#f8f7f2] px-4 text-sm text-stone-900 placeholder-slate-500 focus:border-[#155e63] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600">Date</label>
                  <input
                    type="date"
                    required
                    max={todayStr}
                    value={saleForm.date}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val && val > todayStr) {
                        setDateError("Future dates are not allowed. Please select today or a past date.");
                        return;
                      }
                      setDateError("");
                      setSaleForm({ ...saleForm, date: val });
                    }}
                    className={`flex h-11 w-full rounded-xl border bg-[#f8f7f2] px-4 text-sm text-stone-900 placeholder-slate-500 focus:border-[#155e63] focus:outline-none ${dateError ? "border-rose-500" : "border-stone-200"
                      }`}
                  />
                  {dateError && (
                    <p className="text-xs font-semibold text-rose-600">{dateError}</p>
                  )}
                </div>

                {/* Product Image / Media Upload (Required) */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-stone-600 flex items-center gap-1.5">
                    <ImageIcon size={13} className="text-[#155e63]" />
                    <span>Product Image / Media <span className="text-red-500">*</span></span>
                  </label>

                  {saleForm.imageUrl ? (
                    <div className="relative rounded-xl border border-stone-200 bg-[#f8f7f2] p-2">
                      <button
                        type="button"
                        onClick={() => {
                          discardUploadedFile(saleForm.imageUrl, localStorage.getItem("token"));
                          setSaleForm((prev) => ({ ...prev, imageUrl: "" }));
                        }}
                        className="absolute right-3 top-3 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-stone-600 hover:text-stone-900 flex items-center justify-center shadow-sm cursor-pointer"
                        title="Remove image"
                      >
                        <X size={14} />
                      </button>
                      <img
                        src={getImageUrl(saleForm.imageUrl)}
                        alt="Product preview"
                        className="w-full max-h-40 object-cover rounded-lg"
                      />
                    </div>
                  ) : (
                    <label className="relative flex flex-col items-center justify-center gap-1.5 w-full rounded-xl border border-dashed border-stone-300 bg-[#f8f7f2] hover:border-[#155e63] px-4 py-4 text-center cursor-pointer transition-colors">
                      {uploadingImage ? (
                        <div className="flex items-center gap-2 text-xs font-bold text-[#155e63]">
                          <Loader2 size={15} className="animate-spin" />
                          <span>Uploading image...</span>
                        </div>
                      ) : (
                        <>
                          <div className="flex items-center gap-1.5 text-xs font-bold text-[#104b50]">
                            <Upload size={14} />
                            <span>Upload Product Image</span>
                          </div>
                          <span className="text-[11px] text-stone-400">PNG, JPG, WEBP up to 10MB</span>
                        </>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        disabled={uploadingImage}
                        onChange={handleSaleImageUpload}
                        className="hidden"
                      />
                    </label>
                  )}

                  {imageError && (
                    <p className="text-xs font-semibold text-rose-600">{imageError}</p>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-4">
                  <button
                    type="submit"
                    disabled={savingSale || uploadingImage || !saleForm.imageUrl}
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#104b50] via-[#155e63] to-[#104b50] text-white font-black text-sm h-11 rounded-xl shadow-lg hover:scale-105 transition-all cursor-pointer disabled:opacity-50"
                  >
                    {savingSale && <Loader2 size={16} className="animate-spin" />}
                    {savingSale ? "Submitting..." : "Submit Sale for Approval"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddSaleModal(false)}
                    className="border border-stone-300 bg-stone-100 text-stone-600 font-semibold text-sm h-11 px-5 rounded-xl cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* White Celebration Popup (Submitted / Admin Approved) with Confetti Blast */}
        {celebrationModal && (
          <>
            <ConfettiBlast />
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-sm animate-in fade-in duration-200">
              <div className="relative w-full max-w-md rounded-3xl border border-[#e5e9e5] bg-white p-6 sm:p-8 shadow-2xl text-stone-900 text-center animate-in zoom-in-95 duration-200">
                <button
                  type="button"
                  onClick={() => setCelebrationModal(null)}
                  aria-label="Close"
                  className="absolute right-4 top-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-800 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>

                <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto mb-4">
                  {celebrationModal.type === "approved" ? (
                    <Award size={28} />
                  ) : (
                    <CheckCircle2 size={28} />
                  )}
                </div>

                {celebrationModal.type === "submitted" ? (
                  <>
                    <h3 className="text-xl font-black text-stone-900">
                      Sale Submitted Successfully!
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                      Your product{" "}
                      <span className="font-bold text-stone-900">
                        &quot;{celebrationModal.productName}&quot;
                      </span>{" "}
                      has been sent for admin review.
                    </p>
                    <div className="mt-4 p-3.5 rounded-2xl bg-[#f8f7f2] border border-[#e5e9e5] text-[#104b50] text-xs sm:text-sm font-bold">
                      You will receive{" "}
                      <span className="px-2 py-0.5 rounded-md bg-white border border-[#e5e9e5] font-black text-[#155e63]">
                        +100 XP
                      </span>{" "}
                      once approved by Admin!
                    </div>
                  </>
                ) : (
                  <>
                    <h3 className="text-xl font-black text-stone-900">
                      Product Approved by Admin!
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 mt-2 leading-relaxed">
                      Your logged sale{" "}
                      <span className="font-bold text-stone-900">
                        &quot;{celebrationModal.productName}&quot;
                      </span>
                      {celebrationModal.amount
                        ? ` (₹${parseFloat(String(celebrationModal.amount)).toLocaleString("en-IN")})`
                        : ""}{" "}
                      has been approved by Admin.
                    </p>
                    <div className="mt-4 p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold">
                      Congratulations! You earned{" "}
                      <span className="px-2 py-0.5 rounded-md bg-white border border-emerald-300 font-black text-emerald-700">
                        +100 XP
                      </span>{" "}
                      on your profile.
                    </div>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setCelebrationModal(null)}
                  className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-[#104b50] via-[#155e63] to-[#104b50] hover:opacity-95 text-white font-bold text-sm shadow-md cursor-pointer transition-all"
                >
                  Awesome, Got It!
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
