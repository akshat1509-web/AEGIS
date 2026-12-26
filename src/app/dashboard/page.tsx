"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Shield, AlertTriangle, Activity, Users, Crown,
  TrendingUp, ChevronRight
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_USER, DEMO_DASHBOARD_STATS, DEMO_RECENT_THREATS } from "@/lib/demo-data";
import { getTimeGreeting } from "@/lib/utils";

export default function DashboardPage() {
  const [greeting, setGreeting] = useState("Good Evening");

  useEffect(() => {
    setGreeting(getTimeGreeting());
  }, []);

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto flex flex-col justify-start">
        {/* Top Greeting Bar matching Reference Panel 4 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              {greeting}, {DEMO_USER.name}
            </h1>
            <p className="text-xs sm:text-sm text-[#94a3b8] mt-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
              Your digital immune system is active
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0a1120] border border-[#182846] text-xs font-semibold text-white shadow-sm">
              <Crown className="w-3.5 h-3.5 text-[#f59e0b]" />
              <span>Premium Plan</span>
              <span className="text-[#00d4ff] font-mono text-[11px]">Active</span>
            </div>
          </div>
        </div>

        {/* 4 Stat Cards matching Reference Panel 4 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* 1. Overall Risk */}
          <div className="aegis-card p-5 space-y-1.5 relative">
            <div className="flex items-center justify-between text-xs text-[#8da4c4]">
              <span>Overall Risk</span>
              <Activity className="w-4 h-4 text-[#f59e0b]" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-[#f59e0b] font-mono">
              Medium
            </div>
            <div className="text-xs text-[#10b981] flex items-center gap-1 font-medium pt-0.5">
              <span>↑ 20% from last scan</span>
            </div>
          </div>

          {/* 2. Exposures */}
          <div className="aegis-card p-5 space-y-1.5 relative">
            <div className="flex items-center justify-between text-xs text-[#8da4c4]">
              <span>Exposures</span>
              <AlertTriangle className="w-4 h-4 text-[#ef4444]" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
              12
            </div>
            <div className="text-xs text-[#ef4444] font-medium pt-0.5">
              3 critical
            </div>
          </div>

          {/* 3. Monitored Accounts */}
          <div className="aegis-card p-5 space-y-1.5 relative">
            <div className="flex items-center justify-between text-xs text-[#8da4c4]">
              <span>Monitored Accounts</span>
              <Users className="w-4 h-4 text-[#10b981]" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
              28
            </div>
            <div className="text-xs text-[#10b981] font-medium pt-0.5">
              All active
            </div>
          </div>

          {/* 4. Threats This Week */}
          <div className="aegis-card p-5 space-y-1.5 relative">
            <div className="flex items-center justify-between text-xs text-[#8da4c4]">
              <span>Threats This Week</span>
              <Shield className="w-4 h-4 text-[#00d4ff]" />
            </div>
            <div className="text-2xl sm:text-3xl font-bold text-white font-mono">
              7
            </div>
            <div className="text-xs text-[#00d4ff] font-medium pt-0.5">
              2 relevant to you
            </div>
          </div>
        </div>

        {/* Middle Row: Trend Chart (65%) + Recent Threats (35%) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left: Risk Score Trend Chart */}
          <div className="lg:col-span-8 aegis-card p-6 flex flex-col justify-between min-h-[360px]">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-bold text-white tracking-wide">Risk Score Trend</h3>
              <TrendingUp className="w-4 h-4 text-[#00d4ff]" />
            </div>

            {/* Custom SVG Line Chart matching Reference Panel 4 exactly */}
            <div className="w-full flex-1 flex items-center justify-center py-2">
              <svg viewBox="0 0 540 230" className="w-full h-full max-h-[280px]">
                <defs>
                  <linearGradient id="curveGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#00d4ff" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#00d4ff" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal Grid Lines & Y-axis Labels */}
                {[
                  { y: 25, label: "100" },
                  { y: 65, label: "75" },
                  { y: 105, label: "50" },
                  { y: 145, label: "25" },
                  { y: 185, label: "0" },
                ].map((row, i) => (
                  <g key={i}>
                    <text
                      x="26"
                      y={row.y + 4}
                      fill="#64748b"
                      fontSize="11"
                      fontFamily="JetBrains Mono"
                      textAnchor="end"
                    >
                      {row.label}
                    </text>
                    <line
                      x1="45"
                      y1={row.y}
                      x2="515"
                      y2={row.y}
                      stroke="#182846"
                      strokeWidth="1"
                      strokeDasharray="2 3"
                    />
                  </g>
                ))}

                {/* Area Fill under the smooth curve */}
                <path
                  d="M 60 145 C 110 135, 130 115, 170 115 C 210 115, 230 135, 280 130 C 330 125, 370 85, 420 80 C 460 75, 475 55, 490 50 L 490 185 L 60 185 Z"
                  fill="url(#curveGradient)"
                />

                {/* Smooth Glowing Line */}
                <path
                  d="M 60 145 C 110 135, 130 115, 170 115 C 210 115, 230 135, 280 130 C 330 125, 370 85, 420 80 C 460 75, 475 55, 490 50"
                  fill="none"
                  stroke="#00d4ff"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ filter: "drop-shadow(0 0 8px rgba(0, 212, 255, 0.7))" }}
                />

                {/* Data Points */}
                {[
                  { cx: 60, cy: 145 },
                  { cx: 170, cy: 115 },
                  { cx: 280, cy: 130 },
                  { cx: 420, cy: 80 },
                ].map((pt, idx) => (
                  <circle
                    key={idx}
                    cx={pt.cx}
                    cy={pt.cy}
                    r="4.5"
                    fill="#060a13"
                    stroke="#00d4ff"
                    strokeWidth="2.5"
                  />
                ))}

                {/* Target Terminal Node on Aug 29 with Pulsing Glow */}
                <circle cx="490" cy="50" r="10" fill="none" stroke="#00d4ff" strokeWidth="1.5" opacity="0.6" />
                <circle cx="490" cy="50" r="5" fill="#00d4ff" />

                {/* X-axis Labels */}
                {[
                  { x: 60, label: "Aug 1" },
                  { x: 170, label: "Aug 8" },
                  { x: 280, label: "Aug 15" },
                  { x: 420, label: "Aug 22" },
                  { x: 490, label: "Aug 29" },
                ].map((col, idx) => (
                  <text
                    key={idx}
                    x={col.x}
                    y="215"
                    fill="#8da4c4"
                    fontSize="11"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                    textAnchor="middle"
                  >
                    {col.label}
                  </text>
                ))}
              </svg>
            </div>
          </div>

          {/* Right: Recent Threats List */}
          <div className="lg:col-span-4 aegis-card p-6 flex flex-col justify-between min-h-[360px]">
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#182846]/60">
                <h3 className="text-sm font-bold text-white tracking-wide">Recent Threats</h3>
                <Link
                  href="/threat-intelligence"
                  className="text-xs text-[#1d64ec] hover:text-[#00d4ff] transition-colors font-semibold"
                >
                  View All
                </Link>
              </div>

              <div className="space-y-3.5">
                {DEMO_RECENT_THREATS.map((threat) => (
                  <div
                    key={threat.id}
                    className="p-3.5 rounded-xl bg-[#0f192d] border border-[#182846] hover:border-[#243c68] transition-all flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                          threat.severity === "critical"
                            ? "bg-[#ef4444] shadow-[0_0_8px_#ef4444]"
                            : threat.severity === "high"
                            ? "bg-[#f59e0b] shadow-[0_0_8px_#f59e0b]"
                            : "bg-[#00d4ff] shadow-[0_0_8px_#00d4ff]"
                        }`}
                      />
                      <div>
                        <h4 className="text-xs font-semibold text-white">{threat.title}</h4>
                        <p className="text-[11px] text-[#8da4c4] mt-0.5">{threat.desc}</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-[#64748b] whitespace-nowrap">
                      {threat.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#182846]/60 mt-4 flex items-center justify-between text-xs text-[#64748b]">
              <span>Threat source: CIRCL + HaveIBeenPwned</span>
              <Link href="/twin" className="text-[#1d64ec] hover:text-[#00d4ff] flex items-center gap-1 font-medium">
                Inspect Digital Twin <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
