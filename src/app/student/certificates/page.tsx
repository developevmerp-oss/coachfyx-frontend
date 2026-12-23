"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import Link from "next/link";
import { CardGridSkeleton } from "@/components/ui/SkeletonLoader";
import { API_BASE_URL, getImageUrl } from "@/config/api";
import { StudentNav } from "@/components/layout/StudentNav";
import { Download, ExternalLink, Loader2, X, Award, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";

export default function StudentCertificates() {
  const { token, user, logout } = useAuth();
  const [certificates, setCertificates] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [previewCert, setPreviewCert] = useState<{ url: string; title: string; id: string } | null>(null);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const cleanCourseTitle = (rawTitle?: string): string => {
    if (!rawTitle) return "";
    return rawTitle.replace(/^\s*\d+[\.\:\-\)\s]+\s*/, "").replace(/ Completion Certificate$/i, "").trim();
  };

  const handleDownloadCertificate = async (rawUrl: string, title: string, certId: string) => {
    const url = getImageUrl(rawUrl);
    if (!url) return;
    setDownloadingId(certId);
    const safeName = `${(user?.name || "Student").trim()}_${title || "Certificate"}_Certificate`
      .replace(/[^a-zA-Z0-9_\-]+/g, "_")
      .replace(/^_+|_+$/g, "");
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Failed to fetch certificate");
      const blob = await response.blob();
      const ext = blob.type.includes("pdf") ? "pdf" : "png";
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = `${safeName}.${ext}`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(blobUrl);
    } catch {
      const link = document.createElement("a");
      link.href = url;
      link.download = `${safeName}.png`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } finally {
      setDownloadingId(null);
    }
  };

  useEffect(() => {
    if (!token) return;
    setIsLoading(true);
    fetch(`${API_BASE_URL}/certificates/mine`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setCertificates(data);
      })
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, [token]);

  return (
    <div
      className="min-h-screen bg-[#f8f7f2] text-stone-900 transition-colors lg:pl-64"
      style={{
        backgroundColor: "#f8f7f2",
        backgroundAttachment: "fixed",
      }}
    >
      <StudentNav user={user} level={user?.membershipLevel || "General"} points={user?.points || 0} logout={logout} />

      <main className="w-full px-4 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-6">
        {isLoading ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-24 rounded-2xl bg-white border border-stone-200/80 shimmer-box" />
              ))}
            </div>
            <CardGridSkeleton count={2} />
          </div>
        ) : (() => {
          const latestCert = certificates[0];
          const latestCertTitle = latestCert
            ? cleanCourseTitle(latestCert.course?.title || latestCert.title || "Certificate")
            : "None yet";
          const latestCertDate = latestCert
            ? new Date(latestCert.createdAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })
            : "Complete a course to earn";

          return (
            <>
              {/* Top 3 Pill Stat Cards (Reference Image 3 UI) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#fef6d8] border border-[#f5e6b3] flex items-center justify-center text-[#b47b09] shrink-0">
                    <Award size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-stone-500 block">Certificates earned</span>
                    <p className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">{certificates.length}</p>
                    <p className="text-[11px] text-stone-400 truncate">Verified by your mentor</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#efeafd] border border-[#dfd5fa] flex items-center justify-center text-[#6d4ce6] shrink-0">
                    <CheckCircle2 size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-stone-500 block">Verified credentials</span>
                    <p className="text-xl sm:text-2xl font-black text-stone-900 leading-tight">{certificates.length}</p>
                    <p className="text-[11px] text-stone-400 truncate">Completed masterclasses</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#1d6b70] bg-[#142729] p-4 sm:p-5 shadow-sm flex items-center gap-3.5 text-white">
                  <div className="w-11 h-11 rounded-xl bg-[#155e63] border border-white/15 flex items-center justify-center text-[#d69b53] shrink-0">
                    <Sparkles size={20} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-medium text-emerald-100/75 block">Latest certificate</span>
                    <p className="text-base sm:text-lg font-black text-white leading-tight truncate">{latestCertTitle}</p>
                    <p className="text-[11px] text-[#d69b53] truncate">{latestCertDate}</p>
                  </div>
                </div>
              </div>

              {/* Certificates 2-Column Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {certificates.length === 0 && (
                  <div className="col-span-full py-14 text-center text-stone-500 bg-white rounded-3xl border border-stone-200/80 p-8 shadow-2xs">
                    You haven&apos;t earned any certificates yet. Complete a course to get certified!
                  </div>
                )}

                {certificates.map((cert) => {
                  const certTitle = cleanCourseTitle(cert.course?.title || cert.title || "Special Course");
                  const certImageUrl = getImageUrl(cert.pdfUrl || cert.certificateUrl);
                  return (
                    <div
                      key={cert.id}
                      className="bg-white rounded-3xl border border-stone-200/80 p-4 sm:p-5 shadow-[0_2px_12px_-3px_rgba(0,0,0,0.04)] hover:shadow-md transition-all flex flex-col justify-between gap-4"
                    >
                      {/* Original Certificate Image Preview Frame */}
                      {certImageUrl ? (
                        <div
                          onClick={() =>
                            setPreviewCert({
                              url: certImageUrl,
                              title: certTitle,
                              id: cert.id,
                            })
                          }
                          className="relative rounded-2xl border border-[#e9dfb8] bg-[#fffdf7] overflow-hidden aspect-[16/11] flex items-center justify-center cursor-pointer group"
                        >
                          <img
                            src={certImageUrl}
                            alt={certTitle}
                            className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-300"
                          />
                        </div>
                      ) : (
                        <div className="relative rounded-2xl border border-[#e9dfb8] bg-gradient-to-br from-[#fffdf7] via-[#fdf9eb] to-[#f8f0d8] p-5 sm:p-6 overflow-hidden">
                          <div className="relative z-10 text-center py-4">
                            <span className="block text-[10px] font-bold uppercase tracking-widest text-[#9a7b2c]">
                              CERTIFICATE OF COMPLETION
                            </span>
                            <h3 className="text-xl font-black text-stone-900 mt-1">{certTitle}</h3>
                            <p className="text-xs text-stone-500 mt-1">
                              Issued {new Date(cert.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Card Footer Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#3d6b14]">
                          <CheckCircle2 size={14} />
                          <span>Verified by Coachfyx</span>
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setPreviewCert({
                                url: getImageUrl(cert.pdfUrl || cert.certificateUrl),
                                title: certTitle,
                                id: cert.id,
                              })
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 font-bold rounded-full transition-colors cursor-pointer text-xs"
                          >
                            <ExternalLink size={13} />
                            <span>View</span>
                          </button>

                          <button
                            type="button"
                            disabled={downloadingId === cert.id}
                            onClick={() =>
                              handleDownloadCertificate(
                                cert.pdfUrl || cert.certificateUrl,
                                certTitle,
                                cert.id
                              )
                            }
                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#142729] hover:bg-[#155e63] disabled:opacity-60 text-white font-bold rounded-full transition-colors shadow-xs cursor-pointer text-xs"
                          >
                            {downloadingId === cert.id ? (
                              <Loader2 size={13} className="animate-spin" />
                            ) : (
                              <Download size={13} />
                            )}
                            <span>{downloadingId === cert.id ? "Downloading..." : "Download"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Info Banner */}
              <div className="rounded-2xl border border-stone-200/80 bg-white p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)]">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#efeafd] border border-[#dfd5fa] text-[#6d4ce6] flex items-center justify-center shrink-0">
                    <Award size={18} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-sm font-extrabold text-stone-900">How do I earn a certificate?</h4>
                    <p className="text-xs text-stone-500 mt-0.5">
                      Complete all lessons in a course. Your mentor reviews your final project, then your certificate appears here.
                    </p>
                  </div>
                </div>

                <Link
                  href="/student/courses"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-stone-50 border border-stone-200 text-stone-900 text-xs font-bold shrink-0 self-start sm:self-auto transition-colors"
                >
                  <span>Browse courses</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </>
          );
        })()}
      </main>

      {/* Certificate Preview Modal */}
      {previewCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-4xl w-full p-6 shadow-2xl relative border border-stone-200">
            <div className="flex items-center justify-between pb-4 border-b border-stone-100 mb-4">
              <div>
                <h3 className="text-lg font-black text-stone-900">{previewCert.title}</h3>
                <p className="text-xs text-stone-500 font-medium">
                  Awarded to {user?.name || "Student"}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={downloadingId === previewCert.id}
                  onClick={() =>
                    handleDownloadCertificate(previewCert.url, previewCert.title, previewCert.id)
                  }
                  className="flex items-center gap-1.5 px-3.5 py-2 bg-[#f8f7f2] text-[#104b50] border border-[#e5e9e5] rounded-xl text-xs font-bold hover:bg-[#f8f7f2] transition-colors cursor-pointer shadow-2xs disabled:opacity-60"
                >
                  {downloadingId === previewCert.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Download size={14} />
                  )}
                  <span>{downloadingId === previewCert.id ? "Downloading..." : "Download Certificate"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewCert(null)}
                  className="p-2 hover:bg-stone-100 rounded-full text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
                >
                  <X size={20} />
                </button>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-900 flex items-center justify-center shadow-inner">
              <img
                src={previewCert.url}
                alt={previewCert.title}
                className="w-full h-auto max-h-[70vh] object-contain rounded-2xl"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
