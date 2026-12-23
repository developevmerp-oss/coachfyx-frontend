"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, Tooltip, XAxis, Cell } from "recharts";

interface SalesRecord {
  id?: string;
  amount: number;
  productName?: string;
  date?: string;
}

interface MonthlySalesPoint {
  month: string;
  sales: number;
}

interface SalesAndCommunityProps {
  sales?: SalesRecord[];
  communityWins?: unknown[];
  onInteract?: () => void;
}

export const SalesAndCommunity = ({ sales }: SalesAndCommunityProps) => {
  const activeSales = sales || [];

  // Generate a continuous rolling window of 6 months ending at current/latest month
  const chartData = React.useMemo(() => {
    if (activeSales.length === 0) return [];

    const now = new Date();
    let latestDate = now;

    const salesByMonthYear: Record<string, number> = {};

    activeSales.forEach((s) => {
      let d = s.date ? new Date(s.date) : now;
      if (isNaN(d.getTime())) d = now;
      if (d > latestDate) latestDate = d;

      const mKey = `${d.getFullYear()}-${d.getMonth()}`;
      const amt = Number(s.amount) || 0;
      salesByMonthYear[mKey] = (salesByMonthYear[mKey] || 0) + amt;
    });

    const points: MonthlySalesPoint[] = [];
    for (let i = 5; i >= 0; i--) {
      const d = new Date(latestDate.getFullYear(), latestDate.getMonth() - i, 1);
      const mKey = `${d.getFullYear()}-${d.getMonth()}`;
      const mName = d.toLocaleString("default", { month: "short" });
      points.push({
        month: mName,
        sales: salesByMonthYear[mKey] || 0,
      });
    }

    return points;
  }, [activeSales]);

  const totalRevenue = activeSales.reduce(
    (sum, s) => sum + (Number(s.amount) || 0),
    0
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-white border border-stone-200/80 p-5 sm:p-6 rounded-3xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.04)] flex flex-col justify-between"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div>
          <span className="block text-[10px] font-bold uppercase tracking-widest text-stone-400 leading-none">
            THIS WEEK
          </span>
          <h2 className="text-base sm:text-lg font-extrabold text-stone-900 mt-0.5">
            Sales &amp; Income
          </h2>
        </div>

        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#f6e9d6] text-[#3d6b14] text-xs font-bold shrink-0">
          <TrendingUp size={12} />
          <span>Revenue</span>
        </span>
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-2xl sm:text-3xl font-black text-stone-900 tracking-tight">
          ₹{totalRevenue.toLocaleString("en-IN")}
        </span>
        <span className="text-xs text-stone-500 font-medium">total earned</span>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col justify-center">
        {totalRevenue === 0 || chartData.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-6 rounded-2xl bg-stone-50/70 border border-stone-100">
            <TrendingUp size={34} className="text-[#4b7c18] mb-2" />
            <p className="text-stone-700 text-xs sm:text-sm font-bold">No sales recorded yet.</p>
            <p className="text-stone-400 text-[11px] mt-0.5 px-4">
              Complete your first sale to see your revenue chart!
            </p>
          </div>
        ) : (
          <div className="h-36 sm:h-40 w-full pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#78716c", fontWeight: 600 }}
                />
                <Tooltip
                  cursor={{ fill: "rgba(195, 245, 92, 0.15)", radius: 8 }}
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderColor: "#e7e5e4",
                    borderRadius: "12px",
                    boxShadow: "0 6px 18px -2px rgba(0, 0, 0, 0.08)",
                    fontSize: "11px",
                    padding: "6px 10px",
                  }}
                  labelStyle={{ color: "#78716c", fontWeight: 600, marginBottom: "2px" }}
                  itemStyle={{ color: "#142729", fontWeight: "bold" }}
                  formatter={(value) => [`₹${Number(value || 0).toLocaleString("en-IN")}`, "Sales"]}
                />
                <Bar
                  dataKey="sales"
                  radius={[8, 8, 8, 8]}
                  maxBarSize={26}
                  minPointSize={6}
                >
                  {chartData.map((entry, idx) => (
                    <Cell
                      key={`cell-${idx}`}
                      fill={idx === chartData.length - 1 && entry.sales > 0 ? "#142729" : "#f6e9d6"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </motion.div>
  );
};
