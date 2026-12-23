"use client";

import { useState } from "react";
import { ownershipPrice } from "./content";

const money = (n) =>
  "₹" + Math.round(n).toLocaleString("en-IN", { maximumFractionDigits: 0 });

const short = (n) => {
  if (n >= 1e7) return "₹" + +(n / 1e7).toFixed(1) + "Cr";
  if (n >= 1e5) return "₹" + +(n / 1e5).toFixed(1) + "L";
  return "₹" + +(n / 1e3).toFixed(0) + "K";
};

export default function CostChart() {
  const [monthly, setMonthly] = useState(10000);
  const years = [1, 2, 3, 4, 5];
  const totals = years.map((y) => monthly * 12 * y);
  const top = Math.max(totals[4], ownershipPrice || 0) || 1;

  return (
    <div className="cost">
      <div className="cost-controls">
        <label htmlFor="monthly">
          What do you spend on software every month?
        </label>
        <div className="cost-input">
          <output htmlFor="monthly">{money(monthly)}</output>
          <input
            id="monthly"
            type="range"
            min="1000"
            max="50000"
            step="500"
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
          />
        </div>
      </div>

      <div
        className="cost-chart"
        role="img"
        aria-label={`A subscription of ${money(monthly)} a month adds up to ${money(totals[4])} over five years`}
      >
        <div className="cost-plot">
          {ownershipPrice ? (
            <div
              className="cost-line"
              style={{ bottom: `${(ownershipPrice / top) * 100}%` }}
            >
              <span>Coachfyx one-time price {money(ownershipPrice)}</span>
            </div>
          ) : null}
          {years.map((y, i) => {
            const pct = (totals[i] / top) * 100;
            return (
              <div className="cost-col" key={y}>
                <span className="cost-val" style={{ bottom: `calc(${pct}% + 6px)` }}>
                  {short(totals[i])}
                </span>
                <div className="cost-bar" style={{ height: `${pct}%` }} />
              </div>
            );
          })}
        </div>
        <div className="cost-years">
          {years.map((y) => (
            <span key={y}>Year {y}</span>
          ))}
        </div>
      </div>

      <p className="cost-summary">
        Over 5 years, <strong>{money(monthly)} a month</strong> adds up to{" "}
        <strong>{money(totals[4])}</strong> — and you still don’t own the
        software.
      </p>
      <p className="cost-note">
        Illustration based on the amount you choose. Real subscription prices
        often rise over time. Ask for your Coachfyx quote to compare.
      </p>
    </div>
  );
}
