"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
} from "recharts";
import { Target } from "lucide-react";

export const SkillMastery = ({ skills }: { skills: any }) => {
  // Radar data with labels matching Image 4
  const dynamicData = [
    {
      subject: "Skill Mastery",
      score: Number(skills?.skillMastery ?? skills?.resinBasics ?? 0),
      fullMark: 100,
    },
    {
      subject: "Consistency",
      score: Number(skills?.consistency ?? skills?.mixing ?? 0),
      fullMark: 100,
    },
    {
      subject: "Creative Excellence",
      score: Number(skills?.creativeExcellence ?? skills?.creativity ?? 0),
      fullMark: 100,
    },
    {
      subject: "Growth & Action",
      score: Number(skills?.implementationGrowth ?? skills?.colourTheory ?? 0),
      fullMark: 100,
    },
    {
      subject: "Business Progress",
      score: Number(skills?.businessProgress ?? skills?.finishing ?? 0),
      fullMark: 100,
    },
    {
      subject: "Leadership",
      score: Number(skills?.communityLeadership ?? skills?.professionalQuality ?? 0),
      fullMark: 100,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="bg-white/95 border border-[#e5e9e5] p-5 sm:p-6 rounded-3xl h-full shadow-[0_10px_30px_-12px_rgba(20, 39, 41,0.08)] flex flex-col justify-between"
    >
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-1">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f6e9d6] to-[#f8f7f2] border border-[#fb923c]/40 flex items-center justify-center text-[#104b50] shadow-xs shrink-0">
          <Target size={17} className="text-[#104b50]" />
        </div>
        <h2 className="text-base sm:text-lg font-extrabold text-stone-900 tracking-tight">6-Point Skill Mastery</h2>
      </div>

      {/* Radar Matrix Chart */}
      <div className="w-full h-[260px] sm:h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart cx="50%" cy="50%" outerRadius="74%" data={dynamicData}>
            <defs>
              <linearGradient id="skillMasteryGreen" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#155e63" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#104b50" stopOpacity={0.2} />
              </linearGradient>
            </defs>
            <PolarGrid stroke="#e5ded6" strokeWidth={1.2} />
            <PolarAngleAxis
              dataKey="subject"
              tick={{ fill: "#44403c", fontSize: 11.5, fontWeight: 700 }}
            />
            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
            <Radar
              name="Skills"
              dataKey="score"
              stroke="#104b50"
              strokeWidth={2.5}
              fill="url(#skillMasteryGreen)"
              dot={{ r: 4.5, fill: "#104b50", stroke: "#ffffff", strokeWidth: 1.5 }}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};
