"use client";

import Link from "next/link";

export default function WindingRoadSec() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#040711] text-white">
      <h1 className="text-3xl font-bold mb-4">The Strategic Path</h1>
      <p className="text-slate-400 max-w-md mb-6">
        Explore our learning journey and platform features on the main page.
      </p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-600 text-white font-semibold transition"
      >
        Back to Home
      </Link>
    </section>
  );
}

