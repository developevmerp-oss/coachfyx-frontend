"use client";

import React, { useState, useEffect, Suspense } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import {
  Eye,
  EyeOff,
  Sparkles,
  ArrowRight,
  Zap,
  RefreshCw,
  AlertCircle,
  Video,
  BookOpen,
  Bot,
  Trophy,
  Award,
  BarChart3,
  CheckSquare,
  Image as ImageIcon,
  MessageSquare,
  Mail,
  Lock,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { API_BASE_URL } from "@/config/api";
import { ForgotPasswordModal } from "@/components/auth/ForgotPasswordModal";
import { useForm, type FieldErrors } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";

export type LoginFormData = {
  email: string;
  password: string;
};

const loginSchema: Yup.ObjectSchema<LoginFormData> = Yup.object().shape({
  email: Yup.string()
    .trim()
    .required("Email address is required")
    .matches(
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
      "Please enter a valid email address (e.g. name@example.com)"
    ),
  password: Yup.string().required("Password is required"),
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

function LoginContent() {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [serverStatus, setServerStatus] = useState<"checking" | "ready" | "slow">("checking");
  const [wakeSeconds, setWakeSeconds] = useState(0);
  const [activeTooltip, setActiveTooltip] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { login, user, token } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(loginSchema),
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const watchEmail = watch("email");

  // Auto-cycle tooltip one by one across the 9 feature icons
  useEffect(() => {
    if (hoveredIdx !== null) return;
    const timer = setInterval(() => {
      setActiveTooltip((prev) => (prev + 1) % PLATFORM_FEATURES.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [hoveredIdx]);

  // If user is already logged in, redirect immediately
  useEffect(() => {
    if (token && user) {
      if (redirectUrl) {
        router.replace(redirectUrl);
      } else if (user.role === "admin") {
        router.replace("/admin/dashboard");
      } else {
        router.replace("/student/dashboard");
      }
    }
  }, [token, user, redirectUrl, router]);

  useEffect(() => {
    if (searchParams.get("registered") === "true") {
      setSuccessMsg("Account created! Please log in with your credentials.");
    }
  }, [searchParams]);

  // Pre-warm backend on page load
  useEffect(() => {
    const slowTimer = setTimeout(() => setServerStatus("slow"), 2500);
    const controller = new AbortController();

    fetch(`${API_BASE_URL}/health`, { signal: controller.signal })
      .then((r) => {
        if (r.ok) {
          clearTimeout(slowTimer);
          setServerStatus("ready");
        }
      })
      .catch(() => {
        clearTimeout(slowTimer);
        setServerStatus("slow");
      });

    return () => {
      controller.abort();
      clearTimeout(slowTimer);
    };
  }, []);

  // Timer counter when server is waking up
  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (loading || serverStatus === "slow") {
      interval = setInterval(() => {
        setWakeSeconds((prev) => prev + 1);
      }, 1000);
    } else {
      setWakeSeconds(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [loading, serverStatus]);

  const onFormValid = async (data: LoginFormData) => {
    setError("");
    setSuccessMsg("");
    setLoading(true);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 45000);

    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.email.trim().toLowerCase(),
          password: data.password,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const resData = await res.json();

      if (!res.ok) {
        throw new Error(resData.message || "Invalid email or password");
      }

      setServerStatus("ready");
      login(resData.token, resData.user, redirectUrl || undefined);
    } catch (err: unknown) {
      if (err instanceof Error && err.name === "AbortError") {
        setError("The server is still waking up from sleep. Please click 'Try Again' in a few seconds.");
      } else {
        const message = err instanceof Error ? err.message : "Failed to login. Please check your credentials.";
        setError(message);
      }
    } finally {
      clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  const onFormError = (formErrors: FieldErrors<LoginFormData>) => {
    const fieldOrder: (keyof LoginFormData)[] = ["email", "password"];
    const firstInvalidField = fieldOrder.find((f) => formErrors[f]);
    if (firstInvalidField) {
      const el = document.getElementById(`login-${firstInvalidField}`);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus();
      }
    }
  };

  const displayedTooltipIdx = hoveredIdx !== null ? hoveredIdx : activeTooltip;

  return (
    <div className="min-h-screen w-full grid grid-cols-1 lg:grid-cols-2 bg-[#f8f7f2] font-sans">
      {/* ─── LEFT PANEL: CLEAN COACHFYX LOGIN FORM ─── */}
      <div className="flex flex-col justify-center items-center px-6 py-12 sm:px-12 lg:px-16 bg-[#f8f7f2]">
        <div className="w-full max-w-[400px]">
          {/* Brand Logo */}
          <div className="mb-10">
            <BrandLogo href="/" size="md" />
          </div>

          <h1 className="text-3xl font-bold text-[#142729] tracking-tight mb-2">
            Welcome back
          </h1>
          <p className="text-[#687775] text-sm sm:text-[15px] leading-relaxed mb-8">
            Log in to access your learning dashboard and continue your growth journey.
          </p>

          {successMsg && (
            <div className="mb-5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold flex items-center gap-2.5">
              <Sparkles size={16} className="shrink-0" />
              {successMsg}
            </div>
          )}

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2.5">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {serverStatus === "slow" && (
            <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2.5">
              <Zap size={16} className="shrink-0 animate-bounce text-[#155e63]" />
              <span>
                <strong className="text-[#142729]">Server is waking up...</strong> Free-tier servers spin down when idle ({wakeSeconds}s). It will connect in a moment!
              </span>
            </div>
          )}

          <form onSubmit={handleSubmit(onFormValid, onFormError)} className="space-y-5" noValidate>
            {/* Email Address */}
            <div className="space-y-1.5">
              <label
                className="flex items-center gap-1.5 text-xs font-semibold text-[#202b2c]"
                htmlFor="login-email"
              >
                <Mail className="w-3.5 h-3.5 text-[#155e63]" />
                <span>Email Address</span>
              </label>
              <input
                type="email"
                id="login-email"
                placeholder="name@example.com"
                autoComplete="email"
                {...register("email")}
                className={`w-full bg-white border rounded-xl px-4 py-3 text-[#142729] placeholder:text-[#687775]/60 text-sm focus:outline-none transition-colors ${
                  errors.email
                    ? "!border-rose-500 !ring-2 !ring-rose-500/20"
                    : "border-[#e5e9e5] focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1" role="alert">
                  <AlertCircle size={13} className="shrink-0 text-rose-500" />
                  <span>{errors.email.message}</span>
                </p>
              )}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label
                  className="flex items-center gap-1.5 text-xs font-semibold text-[#202b2c]"
                  htmlFor="login-password"
                >
                  <Lock className="w-3.5 h-3.5 text-[#155e63]" />
                  <span>Password</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsForgotModalOpen(true)}
                  className="text-xs text-[#155e63] hover:text-[#104b50] font-semibold cursor-pointer transition-colors"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="login-password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  {...register("password")}
                  className={`w-full bg-white border rounded-xl px-4 py-3 text-[#142729] placeholder:text-[#687775]/60 text-sm focus:outline-none transition-colors pr-10 ${
                    errors.password
                      ? "!border-rose-500 !ring-2 !ring-rose-500/20"
                      : "border-[#e5e9e5] focus:border-[#155e63] focus:ring-2 focus:ring-[#155e63]/20"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#687775] hover:text-[#142729] p-1 cursor-pointer"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1" role="alert">
                  <AlertCircle size={13} className="shrink-0 text-rose-500" />
                  <span>{errors.password.message}</span>
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-gradient-to-r from-[#155e63] via-[#1b7478] to-[#104b50] hover:brightness-105 text-white font-semibold py-3.5 px-5 rounded-xl text-sm transition-all shadow-lg shadow-[#155e63]/25 disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <RefreshCw size={16} className="animate-spin" />
                  Logging in... ({wakeSeconds}s)
                </>
              ) : (
                <>
                  Log in to Portal <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-xs text-[#687775]">
            Don&apos;t have an account?{" "}
            <Link
              href={redirectUrl ? `/register?redirect=${encodeURIComponent(redirectUrl)}` : "/register"}
              className="text-[#155e63] hover:text-[#104b50] font-semibold"
            >
              Register now
            </Link>
          </div>

          <p className="mt-8 text-center text-[11px] text-[#687775]/80">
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
        {/* Subtle decorative rounded squares + ambient glow */}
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

      {/* Forgot Password Interactive Modal */}
      <ForgotPasswordModal
        isOpen={isForgotModalOpen}
        onClose={() => setIsForgotModalOpen(false)}
        initialEmail={watchEmail || ""}
        onSuccess={(resetEmail) => {
          setValue("email", resetEmail, { shouldValidate: true });
          setValue("password", "");
          setSuccessMsg("Password reset successfully! Please sign in with your new password.");
        }}
      />
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <LoginContent />
    </Suspense>
  );
}
