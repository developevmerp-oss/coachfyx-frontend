"use client";

import React, { useEffect, useState } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { Clock } from "lucide-react";

const CALCOM_USERNAME =
  process.env.NEXT_PUBLIC_CALCOM_USERNAME?.trim() || "infyx-infotech";

export default function BookDemoCalendar() {
  const brandColor = "#155e63";
  const [duration, setDuration] = useState<"30min" | "60min">("30min");

  useEffect(() => {
    (async () => {
      try {
        const cal = await getCalApi({ namespace: "coachfyx-booking" });
        cal("ui", {
          theme: "light",
          styles: {
            branding: {
              brandColor,
            },
          },
        });
      } catch {
        /* embed init optional */
      }
    })();
  }, [brandColor]);

  return (
    <div className="w-full">
      {/* Segmented Control Toggle */}
      <div className="mb-6 flex justify-center">
        <div className="inline-flex items-center rounded-full bg-slate-100/80 p-1.5 shadow-inner backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setDuration("30min")}
            className={`relative flex items-center justify-center space-x-2 rounded-full px-6 py-2.5 text-[15px] font-semibold transition-all duration-300 ease-out cursor-pointer ${
              duration === "30min"
                ? "text-white shadow-md scale-[1.02]"
                : "text-slate-600 hover:text-slate-900"
            }`}
            style={{
              backgroundColor: duration === "30min" ? "#1B253F" : "transparent",
            }}
          >
            {duration === "30min" && (
              <Clock className="h-4 w-4 text-white/90" strokeWidth={2.5} />
            )}
            <span>30 Min</span>
          </button>

          <button
            type="button"
            onClick={() => setDuration("60min")}
            className={`relative flex items-center justify-center space-x-2 rounded-full px-6 py-2.5 text-[15px] font-semibold transition-all duration-300 ease-out cursor-pointer ${
              duration === "60min"
                ? "text-white shadow-md scale-[1.02]"
                : "text-slate-600 hover:text-slate-900"
            }`}
            style={{
              backgroundColor: duration === "60min" ? "#1B253F" : "transparent",
            }}
          >
            {duration === "60min" && (
              <Clock className="h-4 w-4 text-white/90" strokeWidth={2.5} />
            )}
            <span>60 Min</span>
          </button>
        </div>
      </div>

      {/* Cal.com Embed (exact evmerp-website layout) */}
      <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <Cal
          key={duration}
          namespace="coachfyx-booking"
          calLink={`${CALCOM_USERNAME}/${duration}`}
          style={{
            width: "100%",
            height: "100%",
            overflow: "auto",
          }}
          config={{
            layout: "column_view",
          }}
        />
      </div>
    </div>
  );
}
