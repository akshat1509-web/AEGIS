"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Radar, Shield, AlertTriangle, ExternalLink, ChevronRight,
  Filter, Search, Globe, Clock, CheckCircle
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_THREAT_FEED } from "@/lib/demo-data";

export default function ThreatIntelligencePage() {
  const [activeTab, setActiveTab] = useState<"live" | "relevant" | "trending">("live");
  const [selectedThreat, setSelectedThreat] = useState<typeof DEMO_THREAT_FEED[0] | null>(null);

  const filteredFeed = DEMO_THREAT_FEED.filter((t) => {
    if (activeTab === "relevant") return t.relevance === "high";
    if (activeTab === "trending") return t.severity === "critical";
    return true;
  });

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-5xl mx-auto">
        {/* Header matching Screen 9 */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight uppercase">
            Global Threat Intelligence
          </h1>
          <p className="text-sm text-aegis-text-secondary mt-1">
            Live cybersecurity threats and trends.
          </p>
        </div>

        {/* 3 Tabs matching Screen 9 */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActiveTab("live")}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
              activeTab === "live"
                ? "bg-[#1d64ec] text-white shadow-[0_0_15px_rgba(29,100,236,0.4)]"
                : "bg-[#0a1120] text-[#8da4c4] hover:text-white border border-[#182846]"
            }`}
          >
            Live Feed
          </button>
          <button
            onClick={() => setActiveTab("relevant")}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
              activeTab === "relevant"
                ? "bg-[#1d64ec] text-white shadow-[0_0_15px_rgba(29,100,236,0.4)]"
                : "bg-[#0a1120] text-[#8da4c4] hover:text-white border border-[#182846]"
            }`}
          >
            Relevant to You
          </button>
          <button
            onClick={() => setActiveTab("trending")}
            className={`px-5 py-2 rounded-full text-xs font-semibold transition-all ${
              activeTab === "trending"
                ? "bg-[#1d64ec] text-white shadow-[0_0_15px_rgba(29,100,236,0.4)]"
                : "bg-[#0a1120] text-[#8da4c4] hover:text-white border border-[#182846]"
            }`}
          >
            Trending
          </button>
        </div>

        {/* Feed Items matching Screen 9 List */}
        <div className="aegis-card divide-y divide-aegis-border/60 overflow-hidden">
          {filteredFeed.map((item) => {
            const iconBg =
              item.severity === "critical"
                ? "bg-aegis-crimson/15 text-aegis-crimson border-aegis-crimson/30"
                : "bg-aegis-amber/15 text-aegis-amber border-aegis-amber/30";

            return (
              <div
                key={item.id}
                onClick={() => setSelectedThreat(item)}
                className="p-4 sm:p-5 flex items-center justify-between hover:bg-[#111d33] transition-colors cursor-pointer group"
              >
                {/* Left icon and title */}
                <div className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center border flex-shrink-0 ${iconBg}`}
                  >
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white group-hover:text-aegis-cyan transition-colors">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-3 text-[11px] text-aegis-text-dim mt-0.5">
                      <span>Source: {item.source}</span>
                      <span>•</span>
                      <span className="capitalize">{item.type}</span>
                    </div>
                  </div>
                </div>

                {/* Right relative time and chevron */}
                <div className="flex items-center gap-3 text-xs text-aegis-text-dim font-mono">
                  <span>{item.time}</span>
                  <ChevronRight className="w-4 h-4 text-aegis-text-dim group-hover:text-white transition-colors" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detail Modal */}
        {selectedThreat && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-full max-w-lg bg-aegis-surface border border-aegis-border rounded-2xl p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-start justify-between border-b border-aegis-border pb-3">
                <div>
                  <span className="text-xs font-mono uppercase text-aegis-cyan tracking-wider">
                    Threat Intelligence Advisory
                  </span>
                  <h2 className="text-base font-bold text-white mt-1">{selectedThreat.title}</h2>
                </div>
                <button
                  onClick={() => setSelectedThreat(null)}
                  className="text-aegis-text-dim hover:text-white text-sm"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-3 p-3 bg-[#111d33] rounded-xl border border-aegis-border/60">
                  <div>
                    <span className="text-aegis-text-dim block">Severity</span>
                    <span className="font-semibold text-white uppercase font-mono">{selectedThreat.severity}</span>
                  </div>
                  <div>
                    <span className="text-aegis-text-dim block">Source</span>
                    <span className="font-semibold text-white font-mono">{selectedThreat.source}</span>
                  </div>
                  <div>
                    <span className="text-aegis-text-dim block">Detection Recency</span>
                    <span className="font-semibold text-white">{selectedThreat.time}</span>
                  </div>
                  <div>
                    <span className="text-aegis-text-dim block">Relevance to Your Twin</span>
                    <span className="font-semibold text-aegis-cyan uppercase font-mono">{selectedThreat.relevance}</span>
                  </div>
                </div>

                {selectedThreat.iocs && selectedThreat.iocs.length > 0 && (
                  <div>
                    <span className="text-aegis-text-dim block font-medium mb-1">Indicators of Compromise (IOCs)</span>
                    <div className="space-y-1">
                      {selectedThreat.iocs.map((ioc, idx) => (
                        <div key={idx} className="p-2 rounded bg-[#111d33] font-mono text-[11px] text-aegis-cyan">
                          {ioc}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setSelectedThreat(null)}
                  className="px-5 py-2 rounded-xl bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-semibold text-xs transition-colors"
                >
                  Acknowledge Advisory
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
