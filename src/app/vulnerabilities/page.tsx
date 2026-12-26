"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert, AlertTriangle, AlertCircle, CheckCircle,
  ChevronRight, ExternalLink, Filter, X, ArrowRight
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_VULNERABILITIES } from "@/lib/demo-data";

export default function VulnerabilitiesPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "critical" | "high" | "medium" | "low">("all");
  const [selectedVuln, setSelectedVuln] = useState<typeof DEMO_VULNERABILITIES[0] | null>(null);

  const filterCounts = {
    all: DEMO_VULNERABILITIES.length,
    critical: DEMO_VULNERABILITIES.filter((v) => v.severity === "critical").length,
    high: DEMO_VULNERABILITIES.filter((v) => v.severity === "high").length,
    medium: DEMO_VULNERABILITIES.filter((v) => v.severity === "medium").length,
    low: DEMO_VULNERABILITIES.filter((v) => v.severity === "low").length,
  };

  const filteredVulns = DEMO_VULNERABILITIES.filter(
    (v) => activeFilter === "all" || v.severity === activeFilter
  );

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header matching Screen 7 */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Detected Vulnerabilities
          </h1>
          <p className="text-sm text-aegis-text-secondary mt-1">
            Normalized security findings correlated across your digital footprint.
          </p>
        </div>

        {/* Filter Pills matching Screen 7 */}
        <div className="flex flex-wrap gap-2.5">
          <button
            onClick={() => setActiveFilter("all")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeFilter === "all"
                ? "bg-[#1d64ec] text-white shadow-[0_0_12px_rgba(29,100,236,0.4)]"
                : "bg-[#0a1120] text-[#8da4c4] hover:text-white border border-[#182846]"
            }`}
          >
            All ({filterCounts.all})
          </button>
          <button
            onClick={() => setActiveFilter("critical")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeFilter === "critical"
                ? "bg-[#ef4444] text-white shadow-[0_0_12px_rgba(239,68,68,0.3)]"
                : "bg-[#0a1120] text-[#ef4444]/80 hover:text-[#ef4444] border border-[#182846]"
            }`}
          >
            Critical ({filterCounts.critical})
          </button>
          <button
            onClick={() => setActiveFilter("high")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeFilter === "high"
                ? "bg-[#f97316] text-white shadow-[0_0_12px_rgba(249,115,22,0.3)]"
                : "bg-[#0a1120] text-[#f97316]/80 hover:text-[#f97316] border border-[#182846]"
            }`}
          >
            High ({filterCounts.high})
          </button>
          <button
            onClick={() => setActiveFilter("medium")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeFilter === "medium"
                ? "bg-[#f59e0b] text-[#060a13]"
                : "bg-[#0a1120] text-[#f59e0b]/80 hover:text-[#f59e0b] border border-[#182846]"
            }`}
          >
            Medium ({filterCounts.medium})
          </button>
          <button
            onClick={() => setActiveFilter("low")}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeFilter === "low"
                ? "bg-[#10b981] text-[#060a13]"
                : "bg-[#0a1120] text-[#10b981]/80 hover:text-[#10b981] border border-[#182846]"
            }`}
          >
            Low ({filterCounts.low})
          </button>
        </div>

        {/* Vulnerabilities Table matching Screen 7 */}
        <div className="aegis-card overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 px-6 py-3.5 border-b border-aegis-border text-xs font-semibold text-aegis-text-dim uppercase tracking-wider">
            <div className="col-span-6 sm:col-span-6">Vulnerability</div>
            <div className="col-span-3 sm:col-span-3 text-center">Severity</div>
            <div className="col-span-3 sm:col-span-3 text-right">Source</div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-aegis-border/50">
            {filteredVulns.map((vuln) => {
              const severityPill =
                vuln.severity === "critical"
                  ? "bg-aegis-crimson text-white shadow-[0_0_8px_#ef4444]"
                  : vuln.severity === "high"
                  ? "bg-aegis-amber text-[#060b18]"
                  : vuln.severity === "medium"
                  ? "bg-amber-300 text-[#060b18]"
                  : "bg-aegis-success text-[#060b18]";

              const iconColor =
                vuln.severity === "critical"
                  ? "text-aegis-crimson"
                  : vuln.severity === "high"
                  ? "text-aegis-amber"
                  : vuln.severity === "medium"
                  ? "text-amber-300"
                  : "text-aegis-success";

              return (
                <div
                  key={vuln.id}
                  onClick={() => setSelectedVuln(vuln)}
                  className="grid grid-cols-12 px-6 py-4 items-center hover:bg-[#111d33] transition-colors cursor-pointer group"
                >
                  {/* Vulnerability Title & Icon */}
                  <div className="col-span-6 sm:col-span-6 flex items-center gap-3">
                    <span className={`w-3.5 h-3.5 rounded-full flex-shrink-0 flex items-center justify-center ${iconColor}`}>
                      <AlertCircle className="w-4 h-4" />
                    </span>
                    <div>
                      <span className="text-sm font-semibold text-white group-hover:text-aegis-cyan transition-colors">
                        {vuln.title}
                      </span>
                      <p className="text-[11px] text-aegis-text-dim hidden sm:block">Asset: {vuln.asset}</p>
                    </div>
                  </div>

                  {/* Severity Badge */}
                  <div className="col-span-3 sm:col-span-3 flex justify-center">
                    <span className={`px-3 py-0.5 rounded-full text-xs font-semibold uppercase font-mono ${severityPill}`}>
                      {vuln.severity}
                    </span>
                  </div>

                  {/* Source & Chevron */}
                  <div className="col-span-3 sm:col-span-3 flex items-center justify-end gap-2 text-xs text-aegis-text-secondary font-mono">
                    <span className="hidden sm:inline">{vuln.source}</span>
                    <ChevronRight className="w-4 h-4 text-aegis-text-dim group-hover:text-white transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail Modal / Drawer */}
        <AnimatePresence>
          {selectedVuln && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="w-full max-w-lg bg-aegis-surface border border-aegis-border rounded-2xl p-6 shadow-2xl space-y-4"
              >
                <div className="flex items-start justify-between border-b border-aegis-border pb-3">
                  <div>
                    <span className="text-xs font-mono uppercase text-aegis-cyan tracking-wider">
                      Vulnerability Assessment
                    </span>
                    <h2 className="text-lg font-bold text-white mt-0.5">{selectedVuln.title}</h2>
                  </div>
                  <button
                    onClick={() => setSelectedVuln(null)}
                    className="p-1 rounded-lg text-aegis-text-dim hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="grid grid-cols-2 gap-3 p-3 bg-[#111d33] rounded-xl border border-aegis-border/60">
                    <div>
                      <span className="text-aegis-text-dim block">Severity</span>
                      <span className="font-semibold text-white uppercase font-mono">{selectedVuln.severity}</span>
                    </div>
                    <div>
                      <span className="text-aegis-text-dim block">Source Provenance</span>
                      <span className="font-semibold text-white font-mono">{selectedVuln.source}</span>
                    </div>
                    <div>
                      <span className="text-aegis-text-dim block">Target Asset</span>
                      <span className="font-semibold text-white">{selectedVuln.asset}</span>
                    </div>
                    <div>
                      <span className="text-aegis-text-dim block">Confidence</span>
                      <span className="font-semibold text-aegis-cyan uppercase font-mono">{selectedVuln.confidence}</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-aegis-text-dim block font-medium mb-1">Technical Description</span>
                    <p className="text-aegis-text leading-relaxed bg-[#111d33] p-3 rounded-xl border border-aegis-border/40">
                      {selectedVuln.description}
                    </p>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    onClick={() => setSelectedVuln(null)}
                    className="px-4 py-2 rounded-xl text-xs text-aegis-text-dim hover:text-white"
                  >
                    Dismiss
                  </button>
                  <a
                    href="/remediation"
                    className="px-5 py-2 rounded-xl bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-semibold text-xs flex items-center gap-1.5 transition-colors"
                  >
                    Remediate Issue <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardShell>
  );
}
