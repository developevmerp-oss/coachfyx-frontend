"use client";

import React, { useEffect, useState } from "react";
import { OPEN_DEMO_POPUP_EVENT } from "@/utils/demoPopup";
import DemoMiddleware from "./DemoMiddleware";

export default function GlobalDemoPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(OPEN_DEMO_POPUP_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DEMO_POPUP_EVENT, onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4 sm:p-6"
      onClick={() => setOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Book a demo"
    >
      <div
        className="w-full max-w-5xl shadow-2xl rounded-3xl lg:rounded-[40px]"
        onClick={(e) => e.stopPropagation()}
      >
        <DemoMiddleware isModal onClose={() => setOpen(false)} />
      </div>
    </div>
  );
}
