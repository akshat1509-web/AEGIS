"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play, RotateCcw, Shield, AlertTriangle, CheckCircle2,
  Terminal, ArrowRight, Lock, ExternalLink, Activity, Network
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";

export default function AttackSimulationPage() {
  const [activeStep, setActiveStep] = useState(1);
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState<string[]>([
    "[00:00:01] Simulation engine ready. Target profile: Anshul (Digital Twin ID #usr_001)",
    "[00:00:02] Evaluating attack pathway: Spear Phishing -> Credential Replay -> SaaS Lateral Movement",
    "[00:00:03] Ready for execution. Press 'Run Simulation' to initiate hypothetical attack vector.",
  ]);

  const steps = [
    {
      number: 1,
      title: "Reconnaissance",
      desc: "Gather public information",
      color: "#10b981",
      details: "OSINT collection queries public LinkedIn, GitHub repositories, and registered domain WHOIS records. Identity blueprint synthesized without touching target infrastructure.",
      simNode: "OSINT Target Profile",
    },
    {
      number: 2,
      title: "Find Exposed Credential",
      desc: "Use leaked email from breach",
      color: "#1d64ec",
      details: "Discovered 2 historical credential dumps matching primary email. Plaintext recovered via rainbow table hash matching on LinkedIn breach corpus.",
      simNode: "Breached Credential #dump_2024",
    },
    {
      number: 3,
      title: "Access Associated Account",
      desc: "Try credential stuffing",
      color: "#1d64ec",
      details: "Automated credential stuffing script targets consumer SaaS platforms sharing the same email handle. 1 password reuse match discovered on personal workspace.",
      simNode: "Compromised Consumer Account",
    },
    {
      number: 4,
      title: "Lateral Movement",
      desc: "Access linked accounts",
      color: "#1d64ec",
      details: "Compromised account grants access to email inbox and OAuth trust tokens, allowing password reset requests to be intercepted for GitHub and Cloud Storage.",
      simNode: "OAuth Chains / Lateral Pivot",
    },
    {
      number: 5,
      title: "Potential Impact",
      desc: "Data theft / identity takeover",
      color: "#1d64ec",
      details: "Full administrative takeover of cloud storage buckets, source code repository exfiltration, and sensitive executive communication interception.",
      simNode: "Sensitive Cloud Storage Exfiltration",
    },
  ];

  const handleRunSimulation = () => {
    setIsSimulating(true);
    setActiveStep(1);
    setLogs(["[00:00:01] ⚔️ Initializing multi-stage hypothetical attack vector..."]);

    const telemetryLines = [
      "[00:00:02] [PHASE 1] Scraping OSINT footprint: 7 public profiles, 3 registered domains discovered.",
      "[00:00:03] [PHASE 2] Querying breach intelligence: Match found on anshul@example.com (LinkedIn 2021).",
      "[00:00:05] [PHASE 3] Initiating credential stuffing against OAuth providers... Match confirmed!",
      "[00:00:07] [PHASE 4] Pivoting laterally: Intercepting session tokens -> GitHub repo access granted.",
      "[00:00:09] [PHASE 5] [CRITICAL] Full identity compromise simulated! Breach blast radius: 6 connected accounts.",
    ];

    steps.forEach((st, idx) => {
      setTimeout(() => {
        setActiveStep(st.number);
        setLogs((prev) => [...prev, telemetryLines[idx]]);
        if (idx === steps.length - 1) {
          setIsSimulating(false);
          setLogs((prev) => [
            ...prev,
            "[00:00:10] 🛡️ Simulation complete. Recommended breakpoint: Enforce 2FA and revoke stale OAuth tokens.",
          ]);
        }
      }, (idx + 1) * 1400);
    });
  };

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header matching Reference Screen 8 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Attack Simulation
            </h1>
            <p className="text-xs sm:text-sm text-[#94a3b8] mt-1">
              See how an attacker could exploit your vulnerabilities.
            </p>
          </div>

          <button
            onClick={handleRunSimulation}
            disabled={isSimulating}
            className="bg-[#1d64ec] hover:bg-[#2b72fb] text-white px-7 py-3 rounded-full font-semibold text-sm transition-all shadow-[0_0_20px_rgba(29,100,236,0.4)] flex items-center gap-2 disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-current" />
            {isSimulating ? "Simulating Attack..." : "Run Simulation"}
          </button>
        </div>

        {/* 2-Column Split: Steps Chain (Left) + Interactive Simulation Graph & Console (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Numbered Step Chain matching Screen 8 */}
          <div className="lg:col-span-6 aegis-card p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-6 relative">
              {/* Connecting Vertical Track */}
              <div className="absolute left-4 top-4 bottom-4 w-0.5 bg-[#182846] -z-0" />

              {steps.map((st) => {
                const isActive = activeStep === st.number;
                const isPast = activeStep > st.number;

                return (
                  <div
                    key={st.number}
                    className="flex items-start gap-4 relative z-10 cursor-pointer group"
                    onClick={() => setActiveStep(st.number)}
                  >
                    {/* Step Number Circle matching Screen 8 */}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs font-mono transition-all duration-300 flex-shrink-0 ${
                        st.number === 1
                          ? "bg-[#10b981] text-white shadow-[0_0_12px_#10b981]"
                          : isActive
                          ? "bg-[#1d64ec] text-white shadow-[0_0_15px_#1d64ec] ring-4 ring-[#1d64ec]/25 scale-110"
                          : isPast
                          ? "bg-[#1d64ec] text-white"
                          : "bg-[#0f192d] border border-[#182846] text-[#64748b]"
                      }`}
                    >
                      {st.number}
                    </div>

                    {/* Step Title & Details */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <h3
                          className={`text-sm font-bold transition-colors ${
                            isActive ? "text-[#00d4ff]" : "text-white"
                          }`}
                        >
                          {st.title}
                        </h3>
                        {isActive && (
                          <span className="text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded-full bg-[#00d4ff]/20 text-[#00d4ff] border border-[#00d4ff]/30">
                            Active Stage
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#94a3b8] mt-0.5">{st.desc}</p>

                      {/* Detail card on click */}
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="mt-3 p-3.5 rounded-xl bg-[#0f192d] border border-[#182846] text-xs text-[#cbd5e1] leading-relaxed"
                        >
                          {st.details}
                        </motion.div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-[#182846] mt-6 flex items-center justify-between">
              <span className="text-xs text-[#64748b]">Hypothetical model • Zero live malicious traffic</span>
              <button
                onClick={handleRunSimulation}
                disabled={isSimulating}
                className="text-xs font-semibold text-[#00d4ff] hover:underline flex items-center gap-1"
              >
                Restart Chain →
              </button>
            </div>
          </div>

          {/* Right Column: Lateral Movement Visualizer + Telemetry Console */}
          <div className="lg:col-span-6 space-y-6">
            {/* Visual Attack Graph Canvas Card */}
            <div className="aegis-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-[#182846] pb-3">
                <div className="flex items-center gap-2">
                  <Network className="w-4 h-4 text-[#00d4ff]" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">
                    Simulated Lateral Movement Path
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#10b981]/15 text-[#10b981] font-semibold">
                  STAGE {activeStep}/5
                </span>
              </div>

              {/* Graphical Network Animation */}
              <div className="h-44 bg-[#060a13] rounded-xl border border-[#182846] relative overflow-hidden flex items-center justify-around p-3">
                {steps.map((st, idx) => {
                  const isReached = activeStep >= st.number;
                  const isCurrent = activeStep === st.number;

                  return (
                    <div key={st.number} className="flex flex-col items-center relative z-10">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                          isCurrent
                            ? "bg-[#1d64ec] text-white shadow-[0_0_20px_#1d64ec] scale-110 border border-[#00d4ff]"
                            : isReached
                            ? "bg-[#0c4a6e] text-[#00d4ff] border border-[#00d4ff]/40"
                            : "bg-[#0f192d] text-[#64748b] border border-[#182846]"
                        }`}
                      >
                        {st.number}
                      </div>
                      <span className="text-[10px] text-center text-[#8da4c4] font-medium mt-1.5 max-w-[65px] truncate">
                        {st.title}
                      </span>
                    </div>
                  );
                })}

                {/* Connecting laser path */}
                <div className="absolute left-10 right-10 top-8 h-1 bg-[#182846] -z-0">
                  <div
                    className="h-full bg-gradient-to-r from-[#10b981] via-[#1d64ec] to-[#00d4ff] transition-all duration-500 shadow-[0_0_10px_#00d4ff]"
                    style={{ width: `${((activeStep - 1) / 4) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Live Security Telemetry Console */}
            <div className="aegis-card p-5 space-y-3 bg-[#060a13]">
              <div className="flex items-center justify-between border-b border-[#182846] pb-2">
                <div className="flex items-center gap-2 text-xs font-mono text-[#00d4ff]">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>LIVE ATTACK TELEMETRY CONSOLE</span>
                </div>
                <span className="text-[10px] font-mono text-[#64748b]">
                  {isSimulating ? "RUNNING..." : "IDLE"}
                </span>
              </div>

              <div className="space-y-1.5 font-mono text-xs max-h-48 overflow-y-auto no-scrollbar">
                {logs.map((log, idx) => (
                  <p
                    key={idx}
                    className={
                      log.includes("[CRITICAL]")
                        ? "text-[#ef4444] font-bold"
                        : log.includes("PHASE")
                        ? "text-[#00d4ff]"
                        : log.includes("⚔️") || log.includes("🛡️")
                        ? "text-[#10b981] font-semibold"
                        : "text-[#8da4c4]"
                    }
                  >
                    {log}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
