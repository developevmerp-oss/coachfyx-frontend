"use client";

import React, { useState, useEffect, Suspense } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import {
  Eye,
  EyeOff,
  ArrowRight,
  Trophy,
  BookOpen,
  Zap,
  AlertCircle,
  Video,
  Bot,
  Award,
  BarChart3,
  CheckSquare,
  Image as ImageIcon,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { API_BASE_URL } from "@/config/api";
import { trackingService } from "@/services/trackingService";
import { useForm, type FieldErrors } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { IndiaFlag } from "@/components/ui/IndiaFlag";

export type RegisterFormData = {
  name: string;
  city?: string;
  email: string;
  phone?: string;
  password: string;
  bio?: string;
};

const registerSchema: Yup.ObjectSchema<RegisterFormData> = Yup.object().shape({
  name: Yup.string()
    .trim()
    .required("Full name is required")
    .matches(/^[a-zA-Z\s]+$/, "Only alphabets are allowed in name")
    .min(2, "Name must be at least 2 characters"),
  city: Yup.string()
    .trim()
    .test(
      "alphabet-city",
      "Only alphabets are allowed in city",
      (val) => !val || /^[a-zA-Z\s]+$/.test(val)
    )
    .optional(),
  email: Yup.string()
    .trim()
    .required("Email address is required")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address (e.g. artist@example.com)"
    ),
  phone: Yup.string()
    .test(
      "phone-format",
      "Phone number must be exactly 10 digits",
      (val) => {
        if (!val || val.trim() === "") return true;
        const cleaned = val.replace(/\s+/g, "");
        return /^\d{10}$/.test(cleaned);
      }
    )
    .optional(),
  password: Yup.string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .matches(/[a-zA-Z]/, "Password must contain at least one alphabet letter")
    .matches(/\d/, "Password must contain at least one number")
    .matches(
      /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?~`]/,
      "Password must contain at least one special character (e.g. @, #, $, %)"
    ),
  bio: Yup.string().optional(),
});

const PLATFORM_FEATURES = [
  {
    label: "Live Classes",
    icon: Video,
    tileBg: "from-[#FF6B3D] to-[#F43F5E]",
    badge: "• Live",
    badgeColor: "text-rose-500",
    title: "Zoom Sessions",
    subtitle: "Join batch classes",
  },
  {
    label: "Courses",
    icon: BookOpen,
    tileBg: "from-[#38BDF8] to-[#0284C7]",
    badge: "• Updated",
    badgeColor: "text-sky-600",
    title: "Video Modules",
    subtitle: "Step-by-step lessons",
  },
  {
    label: "AI Tutor",
    icon: Bot,
    tileBg: "from-[#34D399] to-[#059669]",
    badge: "• Active",
    badgeColor: "text-emerald-600",
    title: "24/7 AI Guide",
    subtitle: "Instant study help",
  },
  {
    label: "Leaderboard",
    icon: Trophy,
    tileBg: "from-[#F472B6] to-[#EC4899]",
    badge: "🏆 Top",
    badgeColor: "text-amber-600",
    title: "Weekly Rank",
    subtitle: "2,450 XP earned",
  },
  {
    label: "Certificate",
    icon: Award,
    tileBg: "from-[#FBBF24] to-[#F59E0B]",
    badge: "• Verified",
    badgeColor: "text-amber-600",
    title: "Course Award",
    subtitle: "Download & share",
  },
  {
    label: "Dashboard",
    icon: BarChart3,
    tileBg: "from-[#60A5FA] to-[#4F46E5]",
    badge: "• Insights",
    badgeColor: "text-indigo-600",
    title: "Progress Analytics",
    subtitle: "Track learning milestones",
  },
  {
    label: "Daily Tasks",
    icon: CheckSquare,
    tileBg: "from-[#2DD4BF] to-[#0D9488]",
    badge: "• Streak",
    badgeColor: "text-teal-600",
    title: "Action Checklist",
    subtitle: "Stay consistent daily",
  },
  {
    label: "Portfolio",
    icon: ImageIcon,
    tileBg: "from-[#FB7185] to-[#E11D48]",
    badge: "• Showcase",
    badgeColor: "text-rose-600",
    title: "Student Work",
    subtitle: "Upload your creations",
  },
  {
    label: "Community",
    icon: MessageSquare,
    tileBg: "from-[#A78BFA] to-[#7C3AED]",
    badge: "• New",
    badgeColor: "text-violet-600",
    title: "Win Wall & Feed",
    subtitle: "Grow with peers",
  },
];

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, user, token } = useAuth();
  const redirectUrl = searchParams.get("redirect");

  // If already logged in, redirect immediately
  useEffect(() => {
    if (token && user) {
      if (redirectUrl) {
        router.replace(redirectUrl);
      } else if (user.role === "admin") {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/student/feed");
      }
    }
  }, [token, user, redirectUrl, router]);

  const isFastStartBundle =
    searchParams.get("bundle") === "fast-start" || searchParams.get("course") === "l0";

  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: yupResolver(registerSchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      city: "",
      email: "",
      phone: "",
      password: "",
      bio: "",
    },
  });

  const watchName = watch("name");
  const watchCity = watch("city");
  const watchPhone = watch("phone");

  // Auto-cycle tooltip one by one across the 9 feature icons
  useEffect(() => {
    if (hoveredIdx !== null) return;
    const timer = setInterval(() => {
      setActiveTooltip((prev) => (prev + 1) % PLATFORM_FEATURES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [hoveredIdx]);

  // Read query params if any pre-fill values are present
  useEffect(() => {
    const qName = searchParams.get("name") || "";
    const qEmail = searchParams.get("email") || "";
    const qPhone = searchParams.get("phone") || "";

    if (qName) {
      setValue("name", qName.replace(/[0-9]/g, ""));
    }
    if (qEmail) {
      setValue("email", qEmail);
    }
    if (qPhone) {
      setValue("phone", qPhone.replace(/\D/g, "").slice(-10));
    }
  }, [searchParams, setValue]);

  const handleAlphabetOnlyKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      [
        "Backspace",
        "Tab",
        "Delete",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Enter",
        "Home",
        "End",
      ].includes(e.key) ||
      e.ctrlKey ||
      e.metaKey
    ) {
      return;
    }
    if (!/^[a-zA-Z\s]$/.test(e.key)) {
      e.preventDefault();
    }
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^a-zA-Z\s]/g, "");
    setValue("name", cleaned, { shouldValidate: true });
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/[^a-zA-Z\s]/g, "");
    setValue("city", cleaned, { shouldValidate: true });
  };

  const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (
      [
        "Backspace",
        "Tab",
        "Delete",
        "ArrowLeft",
        "ArrowRight",
        "ArrowUp",
        "ArrowDown",
        "Enter",
        "Home",
        "End",
      ].includes(e.key) ||
      e.ctrlKey ||
      e.metaKey
    ) {
      return;
    }
    if (!/^[0-9]$/.test(e.key)) {
      e.preventDefault();
      return;
    }
    const target = e.target as HTMLInputElement;
    const selectedLength = (target.selectionEnd ?? 0) - (target.selectionStart ?? 0);
    if (target.value.length >= 10 && selectedLength === 0) {
      e.preventDefault();
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
    setValue("phone", digitsOnly, { shouldValidate: true });
  };

  const onFormValid = async (data: RegisterFormData) => {
    setServerError("");
    setLoading(true);

    try {
      const formattedPhone =
        data.phone && data.phone.trim().length > 0
          ? data.phone.startsWith("+91")
            ? data.phone.trim()
            : `+91 ${data.phone.trim()}`
          : undefined;

      const payload = {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        password: data.password,
        city: data.city?.trim() || undefined,
        phone: formattedPhone,
        bio: data.bio?.trim() || undefined,
        bundle: isFastStartBundle ? "fast-start" : undefined,
      };

      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.message || "Registration failed");
      }

      try {
        trackingService.trackRegistration({ method: "email" });
      } catch {
        // tracking error ignored
      }

      if (resData.token) {
        login(resData.token, resData.user, redirectUrl || undefined);
      } else {
        router.push(
          redirectUrl
            ? `/login?registered=true&redirect=${encodeURIComponent(redirectUrl)}`
            : "/login?registered=true"
        );
      }
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Registration failed";
      setServerError(message);
    } finally {
      setLoading(false);
    }
  };

  const onFormError = (formErrors: FieldErrors<RegisterFormData>) => {
    const fieldOrder: (keyof RegisterFormData)[] = [
      "name",
      "city",
      "email",
      "phone",
      "password",
    ];
    const firstInvalidField = fieldOrder.find((f) => formErrors[f]);
    if (firstInvalidField) {
      const el = document.getElementById(`register-${firstInvalidField}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }
    }
  };

  const displayedTooltipIdx = hoveredIdx !== null ? hoveredIdx : activeTooltip;

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#f8f7f2] font-sans selection:bg-[#155e63] selection:text-white">
      {/* ─── LEFT PANEL: CLEAN COACHFYX REGISTRATION FORM ─── */}
      <div className="flex flex-col justify-center items-center px-6 py-10 sm:px-12 lg:px-14 bg-[#f8f7f2]">
        <div className="w-full max-w-[460px]">
          {/* Brand Logo */}
          <div className="mb-7">
            <BrandLogo href="/" size="md" />
          </div>

          {isFastStartBundle ? (
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#155e63] bg-[#dcebe5] border border-[#155e63]/20 px-3 py-1 rounded-full mb-2.5">
                <Zap size={13} /> Fast Start Level 0
              </div>
              <h1 className="text-3xl font-bold text-[#142729] tracking-tight mb-1.5">
                Create Your Academy Login
              </h1>
              <p className="text-[#687775] text-sm leading-relaxed">
                Set your password to instantly unlock Level 0 courses &amp; student dashboard.
              </p>
            </div>
          ) : (
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-[#142729] tracking-tight mb-1.5">
                Create your account
              </h1>
              <p className="text-[#687775] text-sm leading-relaxed">
                Start your learning journey with Coachfyx today — it&apos;s free.
              </p>
            </div>
          )}

          {serverError && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2.5">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{serverError}</span>
            </div>
          )}

          <form
            onSubmit={handleSubmit(onFormValid, onFormError)}
            className="space-y-4"
            noValidate
          >
            {/* Row 1: Full Name * + City */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  className="block text-xs font-semibold text-[#202b2c] mb-1.5"
                  htmlFor="register-name"
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  id="register-name"
                  placeholder="Your full name"
                  autoComplete="name"
                  value={watchName || ""}
                  onKeyDown={handleAlphabetOnlyKeyDown}
                  onChange={handleNameChange}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-[#142729] placeholder:text-[#687775]/60 focus:outline-none transition-all text-sm ${
                    errors.name
                      ? "!border-rose-500 !ring-2 !ring-rose-500/20"
                      : "border-[#e5e9e5] focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20"
                  }`}
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1" role="alert">
                    <AlertCircle size={12} className="shrink-0 text-rose-500" />
                    <span>{errors.name.message}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  className="block text-xs font-semibold text-[#202b2c] mb-1.5"
                  htmlFor="register-city"
                >
                  City
                </label>
                <input
                  type="text"
                  id="register-city"
                  placeholder="e.g. Mumbai"
                  autoComplete="address-level2"
                  value={watchCity || ""}
                  onKeyDown={handleAlphabetOnlyKeyDown}
                  onChange={handleCityChange}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-[#142729] placeholder:text-[#687775]/60 focus:outline-none transition-all text-sm ${
                    errors.city
                      ? "!border-rose-500 !ring-2 !ring-rose-500/20"
                      : "border-[#e5e9e5] focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20"
                  }`}
                />
                {errors.city && (
                  <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1" role="alert">
                    <AlertCircle size={12} className="shrink-0 text-rose-500" />
                    <span>{errors.city.message}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Row 2: Email Address * + Phone Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  className="block text-xs font-semibold text-[#202b2c] mb-1.5"
                  htmlFor="register-email"
                >
                  Email Address *
                </label>
                <input
                  type="email"
                  id="register-email"
                  placeholder="name@example.com"
                  autoComplete="email"
                  {...register("email")}
                  className={`w-full px-3.5 py-2.5 rounded-xl bg-white border text-[#142729] placeholder:text-[#687775]/60 focus:outline-none transition-all text-sm ${
                    errors.email
                      ? "!border-rose-500 !ring-2 !ring-rose-500/20"
                      : "border-[#e5e9e5] focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20"
                  }`}
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1" role="alert">
                    <AlertCircle size={12} className="shrink-0 text-rose-500" />
                    <span>{errors.email.message}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  className="block text-xs font-semibold text-[#202b2c] mb-1.5"
                  htmlFor="register-phone"
                >
                  Phone Number
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 z-10 select-none">
                    <IndiaFlag className="w-4 h-3" />
                    <span className="text-xs font-bold text-[#202b2c] tracking-tight">+91</span>
                    <span className="h-4 w-px bg-[#e5e9e5] ml-0.5" />
                  </div>
                  <input
                    type="tel"
                    id="register-phone"
                    inputMode="numeric"
                    maxLength={10}
                    placeholder="9876543210"
                    autoComplete="tel-national"
                    value={watchPhone || ""}
                    onKeyDown={handlePhoneKeyDown}
                    onChange={handlePhoneChange}
                    className={`w-full !pl-[72px] pr-3.5 py-2.5 rounded-xl bg-white border text-[#142729] placeholder:text-[#687775]/60 focus:outline-none transition-all text-sm ${
                      errors.phone
                        ? "!border-rose-500 !ring-2 !ring-rose-500/20"
                        : "border-[#e5e9e5] focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20"
                    }`}
                  />
                </div>
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1" role="alert">
                    <AlertCircle size={12} className="shrink-0 text-rose-500" />
                    <span>{errors.phone.message}</span>
                  </p>
                )}
              </div>
            </div>

            {/* Password * */}
            <div>
              <label
                className="block text-xs font-semibold text-[#202b2c] mb-1.5"
                htmlFor="register-password"
              >
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="register-password"
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                  {...register("password")}
                  className={`w-full px-3.5 py-2.5 pr-11 rounded-xl bg-white border text-[#142729] placeholder:text-[#687775]/60 focus:outline-none transition-all text-sm ${
                    errors.password
                      ? "!border-rose-500 !ring-2 !ring-rose-500/20"
                      : "border-[#e5e9e5] focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#687775] hover:text-[#142729] transition-colors p-1 cursor-pointer"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {!errors.password && (
                <p className="mt-1 text-[11px] text-[#687775]">
                  Must be at least 6 characters with a letter, number &amp; special character.
                </p>
              )}
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1" role="alert">
                  <AlertCircle size={12} className="shrink-0 text-rose-500" />
                  <span>{errors.password.message}</span>
                </p>
              )}
            </div>

            {/* Learning Goals / Experience */}
            <div>
              <label
                className="block text-xs font-semibold text-[#202b2c] mb-1.5"
                htmlFor="register-bio"
              >
                Learning Goals / Experience{" "}
                <span className="text-[#687775] font-normal">(optional)</span>
              </label>
              <textarea
                id="register-bio"
                rows={2}
                {...register("bio")}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e5e9e5] text-[#142729] placeholder:text-[#687775]/60 focus:outline-none focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20 transition-all text-sm resize-none"
                placeholder="Tell us about your learning goals..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-5 rounded-xl font-semibold text-white bg-gradient-to-r from-[#155e63] via-[#1b7478] to-[#104b50] hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-[#155e63] transition-all shadow-lg shadow-[#155e63]/25 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm mt-2 cursor-pointer"
            >
              {loading ? "Setting up your student portal..." : (
                <>
                  {isFastStartBundle ? "Unlock Level 0 & Enter Dashboard" : "Start My Journey"}{" "}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-[#687775]">
            Already have an account?{" "}
            <Link
              href={redirectUrl ? `/login?redirect=${encodeURIComponent(redirectUrl)}` : "/login"}
              className="font-semibold text-[#155e63] hover:text-[#104b50] transition-colors"
            >
              Log in here →
            </Link>
          </p>

          <p className="mt-6 text-center text-[11px] text-[#687775]/80">
            By continuing, you agree to our{" "}
            <Link href="/terms" className="text-[#155e63] underline hover:text-[#104b50]">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="text-[#155e63] underline hover:text-[#104b50]">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>

      {/* ─── RIGHT PANEL: COACHFYX TEAL FEATURE SHOWCASE ─── */}
      <div className="relative hidden lg:flex flex-col items-center justify-center px-10 py-14 overflow-hidden bg-gradient-to-br from-[#142729] via-[#155e63] to-[#1b7478] text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 left-20 w-24 h-24 rounded-2xl border border-[#e7b36b]/20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-12 right-20 w-28 h-28 rounded-2xl border border-[#dcebe5]/15"
        />

        <div className="relative z-10 w-full max-w-[540px] text-center">
          <h2 className="text-3xl xl:text-[2.15rem] font-bold tracking-tight leading-tight mb-4">
            Coachfyx – The Complete{" "}
            <span className="text-[#e7b36b]">Learning and Engagement</span> Platform
          </h2>
          <p className="text-sm xl:text-[15px] text-[#dcebe5]/90 leading-relaxed max-w-md mx-auto mb-12">
            Structured courses, live Zoom classes, AI mentorship, and progress tracking designed to enhance skills, engagement, and growth.
          </p>

          {/* 3x3 Feature Grid with Animated Active Icon & Auto-Cycling Tooltips */}
          <div className="grid grid-cols-3 gap-4 sm:gap-5">
            {PLATFORM_FEATURES.map((feat, idx) => {
              const IconComp = feat.icon;
              const showTip = displayedTooltipIdx === idx;
              return (
                <div
                  key={feat.label}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  className={`relative flex flex-col items-center justify-center rounded-2xl border px-3 py-5 transition-all duration-500 ease-out cursor-default ${
                    showTip
                      ? "bg-white/20 border-[#e7b36b]/70 -translate-y-1.5 scale-[1.06] shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)] ring-2 ring-[#e7b36b]/40"
                      : "bg-white/10 border-white/15 hover:bg-white/15"
                  }`}
                >
                  {/* Floating Auto Tooltip with smooth pop-in */}
                  <div
                    className={`pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 z-30 w-[152px] rounded-xl bg-white px-3 py-2 text-left shadow-2xl transition-all duration-500 ease-out ${
                      showTip
                        ? "opacity-100 translate-y-0 -rotate-2 scale-100"
                        : "opacity-0 translate-y-2 rotate-0 scale-90"
                    }`}
                  >
                    <div className={`text-[10px] font-bold leading-tight ${feat.badgeColor}`}>
                      {feat.badge}
                    </div>
                    <div className="text-[11px] font-bold text-[#142729] leading-tight mt-0.5 truncate">
                      {feat.title}
                    </div>
                    <div className="text-[10px] text-[#687775] leading-tight truncate">
                      {feat.subtitle}
                    </div>
                  </div>

                  {/* Colorful Icon Tile with animated transition */}
                  <div
                    className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${feat.tileBg} flex items-center justify-center shadow-lg mb-3 transition-all duration-500 ease-out ${
                      showTip ? "scale-115 rotate-6 shadow-xl" : "scale-100 rotate-0"
                    }`}
                  >
                    <IconComp
                      className={`w-5 h-5 text-white transition-transform duration-500 ${
                        showTip ? "scale-110 -rotate-6" : ""
                      }`}
                      strokeWidth={2.2}
                    />
                  </div>

                  <span
                    className={`text-xs font-semibold tracking-tight transition-colors duration-300 ${
                      showTip ? "text-[#e7b36b]" : "text-white/95"
                    }`}
                  >
                    {feat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#f8f7f2] text-[#687775] flex items-center justify-center">
          Loading...
        </div>
      }
    >
      <RegisterForm />
    </Suspense>
  );
}
