"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { StudentNav } from "@/components/layout/StudentNav";
import { ClipboardList, CheckCircle2, Clock, Upload, X, Loader2, Link as LinkIcon, Image as ImageIcon, Send, Target, Zap, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { ListSkeleton } from "@/components/ui/SkeletonLoader";
import { API_BASE_URL } from "@/config/api";
import { getLevelCode } from "@/components/layout/StudentNav";
import { uploadMediaFile, discardUploadedFile } from "@/utils/uploadFile";

export default function StudentAssignments() {
  const { user, token, logout } = useAuth();
  const [assignments, setAssignments] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({ points: 0, notifications: [] });
  const [showSubmitModal, setShowSubmitModal] = useState<string | null>(null);
  const [fileUrl, setFileUrl] = useState("");
  const [mediaSource, setMediaSource] = useState<'url' | 'upload'>('url');
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [taskFilter, setTaskFilter] = useState<'all' | 'todo' | 'review' | 'approved'>('all');

  const fetchData = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      // Nav Stats
      const statsRes = await fetch(`${API_BASE_URL}/dashboard/student`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const statsData = await statsRes.json();
      if (statsData && !statsData.message) {
        setStats({
          points: statsData.points ?? 0,
          notifications: statsData.notifications ?? [],
          membershipLevel: statsData.membershipLevel,
          rank: statsData.rank,
          currentTier: statsData.currentTier,
          ...statsData,
        });
      }

      // Assignments
      const assnRes = await fetch(`${API_BASE_URL}/assignments/student`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const assnData = await assnRes.json();
      if (Array.isArray(assnData)) {
        setAssignments(assnData);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [token]);

  const handleCloseModal = () => {
    setShowSubmitModal(null);
    setFileUrl("");
    setUploadError("");
    setUploadingMedia(false);
  };

  const handleMediaUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingMedia(true);
    setUploadError("");

    try {
      const { url } = await uploadMediaFile(file, token);
      setFileUrl(url);
    } catch (err: any) {
      console.error("Upload error:", err);
      setUploadError(err.message || "Failed to upload file");
    } finally {
      setUploadingMedia(false);
    }
  };

  const pillBtnClass = (active: boolean) =>
    `inline-flex items-center gap-1 sm:gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
      active
        ? "bg-[#104b50] text-white shadow-2xs"
        : "text-stone-600 hover:text-stone-900 hover:bg-stone-200/60"
    }`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showSubmitModal || !fileUrl) return;

    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE_URL}/assignments/${showSubmitModal}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ fileUrl })
      });
      
      if (res.ok) {
        handleCloseModal();
        await fetchData(); // Refresh to show the submission
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const candidateLevels = [
    stats?.membershipLevel,
    user?.membershipLevel,
    stats?.currentTier?.code,
    stats?.currentTier?.name,
    user?.level,
    user?.rank,
    stats?.rank,
  ].filter(Boolean);

  let effectiveLevel = candidateLevels[0] || "";
  for (const cand of candidateLevels) {
    if (getLevelCode(cand, stats.points || 0) !== "GENERAL") {
      effectiveLevel = cand;
      break;
    }
  }

  const studentLevelCode = getLevelCode(effectiveLevel, stats.points || 0);
  const isGeneral = studentLevelCode === "GENERAL";

  const getLevelName = () => {
    if (isGeneral) return "General Member";
    if (effectiveLevel) return effectiveLevel;
    if (stats?.membershipLevel) return stats.membershipLevel;
    if (user?.membershipLevel) return user.membershipLevel;
    if (stats?.rank) return stats.rank;
    if (stats?.currentTier?.name) {
      return `${stats.currentTier.name} (${stats.currentTier.code})`;
    }
    return "Fast Track (L0)";
  };

  return (
    <div
      className="min-h-screen bg-[#f8f7f2] text-stone-900 flex flex-col transition-colors lg:pl-64"
      style={{
        backgroundColor: "#f8f7f2",
        backgroundAttachment: "fixed",
      }}
    >
      <StudentNav 
        user={user || stats} 
        level={getLevelName()} 
        points={stats.points} 
        logout={logout} 
        notifications={stats.notifications}
      />

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6">
        {isLoading ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 rounded-2xl bg-white border border-stone-200/80 shimmer-box" />
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="bg-white border border-stone-200/80 rounded-3xl p-6 shadow-sm flex flex-col space-y-4"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-48 h-6 rounded-lg shimmer-box" />
                    <div className="w-16 h-6 rounded-full shimmer-box" />
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-3.5 rounded shimmer-box" />
                    <div className="w-4/5 h-3.5 rounded shimmer-box" />
                  </div>
                  <div className="flex justify-between items-center pt-4">
                    <div className="w-28 h-4 rounded shimmer-box" />
                    <div className="w-32 h-10 rounded-full shimmer-box" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (() => {
          const getMySubmission = (assn: any) =>
            assn.submissions?.find((sub: any) => sub.studentId === user?.id);

          const todoCount = assignments.filter((a) => {
            const sub = getMySubmission(a);
            return !sub || sub.status === 'rejected';
          }).length;

          const inReviewCount = assignments.filter((a) => {
            const sub = getMySubmission(a);
            return sub && sub.status !== 'approved' && sub.status !== 'rejected';
          }).length;

          const approvedSubmissions = assignments
            .map((a) => getMySubmission(a))
            .filter((sub) => sub && sub.status === 'approved');

          const approvedCount = approvedSubmissions.length;
          const earnedTaskXp = approvedSubmissions.reduce(
            (sum, sub) => sum + (Number(sub?.pointsAwarded) || 0),
            0
          );

          const filteredAssignments = assignments.filter((a) => {
            const sub = getMySubmission(a);
            if (taskFilter === 'todo') return !sub || sub.status === 'rejected';
            if (taskFilter === 'review') return sub && sub.status !== 'approved' && sub.status !== 'rejected';
            if (taskFilter === 'approved') return sub && sub.status === 'approved';
            return true;
          });

          return (
            <div className="space-y-5">
              {/* Top 3 Pill Stat Cards (Reference Image 1 UI) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#fdebe6] border border-[#fad5ca] flex items-center justify-center text-[#d9583b] shrink-0">
                    <Target size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-stone-500 block">To do</span>
                    <p className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">{todoCount}</p>
                    <p className="text-[11px] text-stone-400 truncate">Upload before the deadline</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#fef6d8] border border-[#f5e6b3] flex items-center justify-center text-[#b47b09] shrink-0">
                    <Clock size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-stone-500 block">Waiting for review</span>
                    <p className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">{inReviewCount}</p>
                    <p className="text-[11px] text-stone-400 truncate">Your mentor is checking it</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#1d6b70] bg-[#142729] p-4 sm:p-5 shadow-sm flex items-center gap-3.5 text-white">
                  <div className="w-11 h-11 rounded-xl bg-[#155e63] border border-white/15 flex items-center justify-center text-[#d69b53] shrink-0">
                    <Zap size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-emerald-100/75 block">XP earned from tasks</span>
                    <p className="text-xl sm:text-2xl font-black text-white leading-tight">{earnedTaskXp.toLocaleString()}</p>
                    <p className="text-[11px] text-[#d69b53] truncate">{approvedCount} approved</p>
                  </div>
                </div>
              </div>

              {/* Filter Pill Tabs Row */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {(
                    [
                      { key: 'all', label: 'All tasks' },
                      { key: 'todo', label: 'To do' },
                      { key: 'review', label: 'In review' },
                      { key: 'approved', label: 'Approved' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setTaskFilter(tab.key)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        taskFilter === tab.key
                          ? 'bg-white text-stone-900 border border-stone-200 shadow-2xs'
                          : 'text-stone-500 hover:text-stone-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <span className="text-xs font-medium text-stone-400">
                  {filteredAssignments.length} {filteredAssignments.length === 1 ? 'task' : 'tasks'}
                </span>
              </div>

              {/* Tasks Grid (2 Columns on Desktop, 1 on Mobile/Tablet) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {filteredAssignments.length === 0 && (
                  <div className="col-span-full py-16 flex flex-col items-center justify-center text-center bg-white border border-stone-200/80 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] rounded-3xl p-6">
                    <CheckCircle2 size={52} className="text-[#4b7c18]/50 mb-3" />
                    <h3 className="text-lg font-bold text-stone-900 mb-1">
                      {assignments.length === 0 ? "You're All Caught Up!" : "No Tasks in This Filter"}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-500">
                      {assignments.length === 0
                        ? "No active assignments available right now. Take a break or explore new courses."
                        : "Try switching tabs to view your other tasks."}
                    </p>
                  </div>
                )}

                {filteredAssignments.map((assn, idx) => {
                  const mySubmission = getMySubmission(assn);
                  const isApproved = mySubmission?.status === 'approved';
                  const isRejected = mySubmission?.status === 'rejected';
                  const isPending = Boolean(mySubmission) && !isApproved && !isRejected;

                  return (
                    <motion.div
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={assn.id}
                      className={`bg-white rounded-3xl p-5 sm:p-6 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex flex-col justify-between ${
                        isApproved
                          ? 'border-2 border-[#d9f2a6]'
                          : 'border border-stone-200/80'
                      }`}
                    >
                      <div>
                        {/* Top Badges & XP Pill */}
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-3">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {assn.course?.title && (
                              <span className="px-2.5 py-0.5 rounded-full bg-[#efeafd] text-[#6d4ce6] text-[10px] font-extrabold uppercase tracking-wider">
                                {assn.course.title}
                              </span>
                            )}
                            <span className="px-2.5 py-0.5 rounded-full bg-[#fef6d8] text-[#9a6b08] text-[10px] font-extrabold uppercase tracking-wider">
                              DAILY TASK
                            </span>
                          </div>

                          <span className="px-3 py-1 rounded-full bg-[#fef6d8] text-[#9a6b08] text-xs font-extrabold whitespace-nowrap">
                            +{assn.points} XP
                          </span>
                        </div>

                        {/* Title & Description */}
                        <h3 className="text-base sm:text-lg font-extrabold text-stone-900 leading-snug">
                          {assn.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
                          {assn.description}
                        </p>

                        {/* Due Date Row */}
                        <div className="flex items-center gap-3 text-xs font-medium text-stone-400 mt-4">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar size={13} />
                            <span>
                              Due {new Date(assn.dueDate).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                            </span>
                          </span>
                        </div>

                        {/* Status / Mentor Feedback Highlight */}
                        {(isApproved || isRejected) && (
                          <div
                            className={`mt-3.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium ${
                              isApproved
                                ? 'bg-[#f1f5f2] border-[#ebd2b0] text-[#3d6b14]'
                                : 'bg-[#fdf2ef] border-[#fad5ca] text-[#d9583b]'
                            }`}
                          >
                            {isApproved
                              ? mySubmission?.feedback || `Approved! +${mySubmission.pointsAwarded} XP awarded to your account.`
                              : mySubmission?.feedback || 'Needs revision — please review and resubmit your work.'}
                          </div>
                        )}
                      </div>

                      {/* Bottom Footer */}
                      <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between gap-3 flex-wrap">
                        {isApproved ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3d6b14]">
                            <CheckCircle2 size={14} />
                            <span>Approved</span>
                          </span>
                        ) : isPending ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#9a6b08]">
                            <Clock size={14} />
                            <span>In review</span>
                          </span>
                        ) : isRejected ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#d9583b]">
                            <X size={14} />
                            <span>Needs revision</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500">
                            <Target size={14} />
                            <span>To do</span>
                          </span>
                        )}

                        {isApproved ? (
                          <span className="text-xs font-medium text-stone-500">
                            +{mySubmission.pointsAwarded} XP added to your total
                          </span>
                        ) : isPending ? (
                          <span className="px-4 py-1.5 rounded-full bg-stone-50 border border-stone-200 text-stone-700 text-xs font-bold">
                            Pending Review
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setShowSubmitModal(assn.id)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#142729] hover:bg-[#155e63] text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
                          >
                            <Upload size={13} />
                            <span>{isRejected ? 'Resubmit Work' : 'Submit Work'}</span>
                          </button>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })()}
      </main>

      {/* Submit Assignment Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-[#f8f7f2]/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white/95 border border-[#e5e9e5] shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)] rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl"
          >
            <div className="flex justify-between items-center mb-5 pb-3 border-b border-stone-100">
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900 flex items-center gap-2.5">
                <Upload className="text-[#155e63]" size={22} /> Submit Assignment
              </h2>
              <button 
                type="button"
                onClick={handleCloseModal} 
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-900 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Artwork Media Card with Segmented URL / Upload Toggle */}
              <div className="rounded-2xl border border-stone-200/90 bg-[#f8f7f2] p-3.5 sm:p-4 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#fdeee2] text-[#155e63] flex items-center justify-center shrink-0">
                      <span className="w-5 h-5 rounded-full border-[1.5px] border-[#155e63] flex items-center justify-center">
                        <ImageIcon size={11} className="text-[#155e63]" />
                      </span>
                    </span>
                    <span className="text-xs sm:text-sm md:text-base font-semibold text-stone-900">
                      Artwork Media
                    </span>
                  </div>

                  {/* Segmented Options: URL vs Upload */}
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setMediaSource("url")}
                      className={pillBtnClass(mediaSource === "url")}
                    >
                      <LinkIcon size={14} className="shrink-0" />
                      <span>URL</span>
                    </button>

                    <span className="h-4 sm:h-5 w-px bg-stone-200 shrink-0" aria-hidden="true" />

                    <button
                      type="button"
                      onClick={() => setMediaSource("upload")}
                      className={pillBtnClass(mediaSource === "upload")}
                    >
                      <Upload size={14} className="shrink-0" />
                      <span>Upload</span>
                    </button>
                  </div>
                </div>

                {/* Mutually Exclusive Input Body */}
                <div className="mt-3 pt-3 border-t border-stone-200/80 space-y-2.5">
                  {mediaSource === "url" ? (
                    <div>
                      <input 
                        type="url" 
                        value={fileUrl} 
                        onChange={e => setFileUrl(e.target.value)} 
                        placeholder="e.g. Google Drive link, Instagram post, etc."
                        className="w-full bg-white border border-stone-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#155e63] focus:ring-1 focus:ring-[#155e63]/30 transition-colors font-mono" 
                      />
                      <p className="text-xs text-stone-500 mt-1.5">
                        Make sure your link is publicly accessible so mentors can review it.
                      </p>
                    </div>
                  ) : (
                    <div>
                      <input
                        type="file"
                        accept="image/*,video/*,.pdf,.doc,.docx"
                        onChange={handleMediaUpload}
                        disabled={uploadingMedia}
                        className="w-full bg-white border border-stone-200 rounded-xl px-3 py-2 text-xs sm:text-sm text-stone-700 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#f8f7f2] file:text-[#104b50] hover:file:bg-[#f8d4bf] cursor-pointer"
                      />
                      {uploadingMedia ? (
                        <p className="text-xs text-[#155e63] mt-1.5 font-bold animate-pulse flex items-center gap-1.5">
                          <span className="inline-block animate-spin">⏳</span> Uploading media file... Please wait
                        </p>
                      ) : fileUrl ? (
                        <p className="text-xs text-emerald-700 mt-1.5 font-semibold flex items-center gap-1.5">
                          <CheckCircle2 size={13} className="shrink-0 text-emerald-600" /> Media file uploaded &amp; attached!
                        </p>
                      ) : (
                        <p className="text-xs text-stone-500 mt-1.5">
                          Choose photo, video or document (JPEG, PNG, WEBP, MP4, PDF).
                        </p>
                      )}
                    </div>
                  )}

                  {/* Attached Media Confirmation Badge */}
                  {fileUrl && (
                    <div className="p-2.5 sm:p-3 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-2 text-xs text-emerald-800 font-bold">
                      <span className="flex items-center gap-1.5 truncate">
                        <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
                        <span className="truncate">
                          Attached: {fileUrl.length > 36 ? fileUrl.slice(0, 36) + "..." : fileUrl}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          discardUploadedFile(fileUrl, token);
                          setFileUrl("");
                        }}
                        className="px-2.5 py-1 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-bold cursor-pointer shrink-0 transition-colors"
                      >
                        Remove
                      </button>
                    </div>
                  )}

                  {uploadError && (
                    <p className="text-xs text-rose-600 mt-1 font-medium">{uploadError}</p>
                  )}
                </div>
              </div>
              
              <div className="flex gap-4 pt-1">
                <button 
                  type="button" 
                  onClick={handleCloseModal} 
                  className="flex-1 py-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl font-bold transition-colors cursor-pointer text-xs sm:text-sm"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  disabled={isSubmitting || uploadingMedia || !fileUrl}
                  className="flex-1 py-3 bg-gradient-to-r from-[#104b50] via-[#155e63] to-[#104b50] hover:opacity-95 text-white disabled:opacity-50 rounded-xl font-bold transition-all shadow-md shadow-[#155e63]/20 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : uploadingMedia ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Uploading Media...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Submit to Mentor</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
