"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldAlert, ShieldCheck, CheckCircle2, ChevronRight,
  ArrowRight, Key, Smartphone, Server, RefreshCw, X
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_REMEDIATIONS } from "@/lib/demo-data";

export default function RemediationPage() {
  const [activeFilter, setActiveFilter] = useState<"all" | "critical" | "high" | "medium" | "low">("all");
  const [completedItems, setCompletedItems] = useState<string[]>([]);
  const [activeActionModal, setActiveActionModal] = useState<any>(null);

  const recommendations = [
    {
      id: "rem-1",
      title: "Change leaked password",
      subtext: "Update password for your exposed email",
      severity: "critical" as const,
      category: "credential",
      icon: Key,
      iconColor: "#ef4444",
      iconBg: "#7f1d1d",
      steps: [
        "Sign in to your primary email provider account security center.",
        "Generate a strong 16+ character unique passphrase or password.",
        "Invalidate active sessions on unknown or stale devices.",
        "Confirm no unauthorized password reset email forwarding rules exist.",
      ],
    },
    {
      id: "rem-2",
      title: "Enable Two-Factor Authentication",
      subtext: "Add 2FA to your important accounts",
      severity: "high" as const,
      category: "mfa",
      icon: Smartphone,
      iconColor: "#f59e0b",
      iconBg: "#78350f",
      steps: [
        "Download an authenticator app (e.g. Google Authenticator, Bitwarden, or 1Password).",
        "Scan the enrollment QR code inside your account security preferences.",
        "Store your offline emergency backup recovery codes in a secure vault.",
        "Enforce 2FA verification for all sensitive account logins.",
      ],
    },
    {
      id: "rem-3",
      title: "Close exposed port 8080",
      subtext: "Restrict or configure firewall rules",
      severity: "medium" as const,
      category: "network",
      icon: Server,
      iconColor: "#fbbf24",
      iconBg: "#713f12",
      steps: [
        "Inspect local router or cloud security group ingress rules for port 8080.",
        "Bind service listeners to localhost (127.0.0.1) instead of 0.0.0.0.",
        "Enforce reverse proxy with SSL termination and IP allowlisting.",
      ],
    },
    {
      id: "rem-4",
      title: "Update Chrome Browser",
      subtext: "Install the latest version",
      severity: "medium" as const,
      category: "software",
      icon: RefreshCw,
      iconColor: "#fbbf24",
      iconBg: "#713f12",
      steps: [
        "Open Chrome and navigate to Settings -> About Google Chrome.",
        "Allow the browser to download the latest security patch.",
        "Relaunch Chrome to apply V8 engine mitigations against CVE-2026-5678.",
      ],
    },
  ];

  const filtered = recommendations.filter(
    (r) => activeFilter === "all" || r.severity === activeFilter
  );

  const handleComplete = (id: string) => {
    setCompletedItems((prev) => [...prev, id]);
    setActiveActionModal(null);
  };

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-5xl mx-auto">
        {/* Header matching Screen 10 */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Remediation Recommendations
          </h1>
          <p className="text-sm text-aegis-text-secondary mt-1">
            Actionable steps to improve your security.
          </p>
        </div>

        {/* Filter Pills matching Screen 10 */}
        <div className="flex flex-wrap gap-2.5">
          {["all", "critical", "high", "medium", "low"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveFilter(tab as any)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all ${
                activeFilter === tab
                  ? "bg-[#1d64ec] text-white shadow-[0_0_15px_rgba(29,100,236,0.4)]"
                  : "bg-[#0a1120] text-[#8da4c4] hover:text-white border border-[#182846]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Action Cards matching Screen 10 */}
        <div className="space-y-4">
          {filtered.map((item) => {
            const Icon = item.icon;
            const isCompleted = completedItems.includes(item.id);

            const severityBadge =
              item.severity === "critical"
                ? "bg-[#ef4444] text-white shadow-[0_0_8px_#ef4444]"
                : item.severity === "high"
                ? "bg-[#f97316] text-white"
                : "bg-[#f59e0b] text-[#060a13]";

            return (
              <div
                key={item.id}
                className="aegis-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#243c68] transition-all"
              >
                {/* Left: Icon & Info */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: item.iconBg }}
                  >
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      {item.title}
                      {isCompleted && (
                        <span className="inline-flex items-center gap-1 text-[11px] text-[#10b981] font-medium">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Resolved
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-[#8da4c4] mt-0.5">{item.subtext}</p>
                  </div>
                </div>

                {/* Right: Severity Badge & Take Action Button */}
                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#182846]">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold uppercase font-mono ${severityBadge}`}
                  >
                    {item.severity}
                  </span>

                  <button
                    onClick={() => setActiveActionModal(item)}
                    disabled={isCompleted}
                    className={`px-6 py-2.5 rounded-full font-semibold text-xs sm:text-sm transition-all ${
                      isCompleted
                        ? "bg-[#0f192d] text-[#64748b] border border-[#182846] cursor-not-allowed"
                        : "bg-[#1d64ec] hover:bg-[#2b72fb] text-white shadow-[0_0_15px_rgba(29,100,236,0.35)]"
                    }`}
                  >
                    {isCompleted ? "Completed" : "Take Action"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Modal */}
        <AnimatePresence>
          {activeActionModal && (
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
                      Guided Remediation
                    </span>
                    <h2 className="text-lg font-bold text-white mt-1">{activeActionModal.title}</h2>
                  </div>
                  <button
                    onClick={() => setActiveActionModal(null)}
                    className="p-1 text-aegis-text-dim hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <div className="space-y-3">
                  <p className="text-xs text-aegis-text-secondary">
                    Follow these verified mitigation steps to sever active attack paths associated with this weakness:
                  </p>
                  <div className="space-y-2">
                    {activeActionModal.steps.map((step: string, idx: number) => (
                      <div
                        key={idx}
                        className="p-3 rounded-xl bg-[#111d33] border border-aegis-border/60 text-xs text-white flex items-start gap-3"
                      >
                        <span className="w-5 h-5 rounded-full bg-aegis-cyan/15 text-aegis-cyan font-bold font-mono text-[11px] flex items-center justify-center flex-shrink-0">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-aegis-border flex items-center justify-between">
                  <button
                    onClick={() => setActiveActionModal(null)}
                    className="px-4 py-2 rounded-xl text-xs text-aegis-text-dim hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleComplete(activeActionModal.id)}
                    className="px-6 py-2.5 rounded-full bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-bold text-xs shadow-[0_0_15px_rgba(0,212,255,0.25)] flex items-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Mark Remediated
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </DashboardShell>
  );
}
