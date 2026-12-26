"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Globe, Server, Cloud, Database, Play, Search, Shield,
  AlertTriangle, CheckCircle, ChevronRight, RefreshCw, ExternalLink
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_ATTACK_SURFACE } from "@/lib/demo-data";

export default function AttackSurfacePage() {
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(78);
  const [scanStage, setScanStage] = useState("Scanning subdomains...");

  const handleStartScan = () => {
    setScanning(true);
    setScanProgress(10);
    setScanStage("Resolving DNS records...");

    const stages = [
      { p: 30, s: "Checking exposed certificates..." },
      { p: 55, s: "Probing open network ports..." },
      { p: 78, s: "Scanning subdomains..." },
      { p: 92, s: "Correlating dark web credential dumps..." },
      { p: 100, s: "Scan complete. Attack surface updated." },
    ];

    stages.forEach((st, idx) => {
      setTimeout(() => {
        setScanProgress(st.p);
        setScanStage(st.s);
        if (idx === stages.length - 1) {
          setScanning(false);
        }
      }, (idx + 1) * 700);
    });
  };

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header & Scan Controls matching Screen 6 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Attack Surface Discovery
            </h1>
            <p className="text-xs sm:text-sm text-[#94a3b8] mt-1">
              Scanning your digital footprint across the internet.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleStartScan}
              disabled={scanning}
              className="bg-[#1d64ec] hover:bg-[#2b72fb] text-white px-7 py-3 rounded-full font-semibold text-xs sm:text-sm transition-all shadow-[0_0_20px_rgba(29,100,236,0.4)] flex items-center gap-2 disabled:opacity-50"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              {scanning ? "Scanning..." : "Start Full Scan"}
            </button>
            <button
              className="border border-[#182846] hover:border-[#243c68] bg-[#0a1120] text-white px-6 py-3 rounded-full font-semibold text-xs sm:text-sm transition-all"
            >
              Custom Scan
            </button>
          </div>
        </div>

        {/* 4 Summary Cards matching Screen 6 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {/* Domains */}
          <div className="aegis-card p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#1d64ec]/15 border border-[#1d64ec]/30 flex items-center justify-center text-[#00d4ff]">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-[#8da4c4] uppercase tracking-wider font-semibold">Domains</div>
              <div className="text-2xl font-bold text-white font-mono mt-1">3 found</div>
            </div>
          </div>

          {/* Open Ports */}
          <div className="aegis-card p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ef4444]/15 border border-[#ef4444]/30 flex items-center justify-center text-[#ef4444]">
              <Server className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-[#8da4c4] uppercase tracking-wider font-semibold">Open Ports</div>
              <div className="text-2xl font-bold text-[#ef4444] font-mono mt-1">1 risky</div>
            </div>
          </div>

          {/* Exposed Services */}
          <div className="aegis-card p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#1d64ec]/15 border border-[#1d64ec]/30 flex items-center justify-center text-[#00d4ff]">
              <Cloud className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-[#8da4c4] uppercase tracking-wider font-semibold">Exposed Services</div>
              <div className="text-2xl font-bold text-white font-mono mt-1">2 found</div>
            </div>
          </div>

          {/* Leaked Data */}
          <div className="aegis-card p-5 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-[#ef4444]/15 border border-[#ef4444]/30 flex items-center justify-center text-[#ef4444]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs text-[#8da4c4] uppercase tracking-wider font-semibold">Leaked Data</div>
              <div className="text-2xl font-bold text-[#ef4444] font-mono mt-1">1 breach</div>
            </div>
          </div>
        </div>

        {/* Scan Progress Bar matching Screen 6 */}
        <div className="aegis-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white">Scan Progress</h3>
            <span className="text-xs font-mono font-bold text-[#00d4ff]">{scanProgress}%</span>
          </div>

          <div className="h-3 bg-[#060a13] rounded-full overflow-hidden border border-[#182846] p-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-[#1d64ec] via-[#00d4ff] to-[#38bdf8] rounded-full shadow-[0_0_15px_#00d4ff]"
              animate={{ width: `${scanProgress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>

          <div className="flex items-center justify-between text-xs text-[#8da4c4] font-mono">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00d4ff] animate-pulse" />
              {scanStage}
            </span>
            <span>Target: *.example.com, identity assets</span>
          </div>
        </div>

        {/* Detailed Findings */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="aegis-card p-6 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center justify-between border-b border-[#182846] pb-3">
              <span>Discovered Domains</span>
              <span className="text-xs text-[#00d4ff] font-mono">3 Verified</span>
            </h3>

            <div className="space-y-3">
              {DEMO_ATTACK_SURFACE.domains.map((dom, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-[#0f192d] border border-[#182846] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-4 h-4 text-[#00d4ff]" />
                    <div>
                      <span className="font-semibold text-white font-mono">{dom.name}</span>
                      <p className="text-[11px] text-[#64748b] mt-0.5">{dom.records} DNS records indexed</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#10b981]/20 text-[#10b981] font-mono text-[10px] font-semibold">
                    ACTIVE
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="aegis-card p-6 space-y-4">
            <h3 className="text-sm font-bold text-white flex items-center justify-between border-b border-[#182846] pb-3">
              <span>Service Telemetry & Open Ports</span>
              <span className="text-xs text-[#ef4444] font-mono">1 Vulnerable</span>
            </h3>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#0f192d] border border-[#182846] flex items-center justify-between text-xs">
                <div className="flex items-center gap-3">
                  <Server className="w-4 h-4 text-[#ef4444]" />
                  <div>
                    <span className="font-semibold text-white font-mono">Port 8080 (HTTP-Alt)</span>
                    <p className="text-[11px] text-[#64748b] mt-0.5">Development HTTP Server exposed without TLS</p>
                  </div>
                </div>
                <span className="badge-critical text-[10px]">RISKY</span>
              </div>

              {DEMO_ATTACK_SURFACE.exposedServices.map((srv, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-[#0f192d] border border-[#182846] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-3">
                    <Cloud className="w-4 h-4 text-[#f59e0b]" />
                    <div>
                      <span className="font-semibold text-white">{srv.name}</span>
                      <p className="text-[11px] text-[#64748b] mt-0.5">Cloud bucket public read permissions</p>
                    </div>
                  </div>
                  <span className="badge-high text-[10px]">HIGH RISK</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
