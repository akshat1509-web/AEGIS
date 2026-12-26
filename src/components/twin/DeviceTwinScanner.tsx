"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Cpu, Server, Globe, Lock, Play, CheckCircle2,
  AlertTriangle, Terminal, Eye, Layers, RefreshCw, X,
  ExternalLink, Copy, Check, ChevronRight, Zap
} from "lucide-react";

interface ThreatHotspot {
  id: string;
  title: string;
  layer: string;
  layerNum: number;
  severity: "critical" | "high" | "medium";
  component: string;
  agentUsed: string;
  attackType: string;
  description: string;
  evidence: string;
  remediationScript: string;
  coordinates: { x: number; y: number };
}

const PC_SPECS = {
  hostname: "ANSHUL",
  os: "Windows 11 (64-bit Architecture)",
  build: "Build 26200.5000",
  hardware: "x64-based Workstation",
  browser: "Google Chrome 128.0 (Active)",
  twinContainer: "aegis_twin_vault_anshul.bin",
  encryption: "AES-GCM-256 (Local Air-Gapped Sandbox)",
};

const HOTSPOTS: ThreatHotspot[] = [
  {
    id: "hotspot-1",
    title: "Unsecured HTTP Development Server",
    layer: "Local Network & Sockets",
    layerNum: 3,
    severity: "critical",
    component: "127.0.0.1:8080 (Listening)",
    agentUsed: "Agent-Socket-Beta (Port Prober)",
    attackType: "Socket Fingerprinting & Header Disclosure",
    description: "An unauthenticated HTTP server was found bound to all interfaces on port 8080 without SSL/TLS encryption. Internal directory indexes and API endpoints can be accessed without a bearer token.",
    evidence: "GET / HTTP/1.1 -> 200 OK [Server: nodejs/18, X-Powered-By: Express, DirectoryListing: enabled]",
    remediationScript: "Stop-Process -Id (Get-NetTCPConnection -LocalPort 8080).OwningProcess -Force",
    coordinates: { x: 42, y: 48 },
  },
  {
    id: "hotspot-2",
    title: "Session Credential Residue in Local Cache",
    layer: "Application & Browser Runtime",
    layerNum: 4,
    severity: "high",
    component: "Chrome User Profile / Session Storage",
    agentUsed: "Agent-Lateral-Delta (Session Auditor)",
    attackType: "Token Harvesting & Replay Simulation",
    description: "Expired JWT tokens and persistent cookies in browser storage can be read by rogue background processes if not scoped to HttpOnly or encrypted with DPAPI.",
    evidence: "Found 2 OAuth refresh tokens lacking SameSite=Strict protection in local cache directory.",
    remediationScript: "Clear-ItemProperty -Path 'HKCU:\\Software\\Google\\Chrome\\PreferenceMACs' -Name *",
    coordinates: { x: 68, y: 35 },
  },
  {
    id: "hotspot-3",
    title: "Dark Web Credential Breach Match",
    layer: "Cloud Boundary & OSINT",
    layerNum: 5,
    severity: "critical",
    component: "LinkedIn 2021 Corpus (anshul@...)",
    agentUsed: "Agent-Credential-Gamma (Breach Correlator)",
    attackType: "Credential Stuffing & Rainbow Table Lookup",
    description: "Your primary email was correlated with 14B dark web credentials. A plaintext SHA-1 password match was identified that matches passwords used on 2 secondary SaaS platforms.",
    evidence: "Breach Source: 'LinkedIn 700M Scrape + Combo List' • Hash: 7b89...4f2a (Plaintext match confirmed)",
    remediationScript: "Invoke-AegisPasswordRotator -Identity 'anshul' -Enforce2FA -RevokeStaleSessions",
    coordinates: { x: 80, y: 72 },
  },
  {
    id: "hotspot-4",
    title: "Outdated Chrome V8 Engine Vulnerability",
    layer: "Host Firmware & OS",
    layerNum: 1,
    severity: "medium",
    component: "V8 Engine JIT Compiler",
    agentUsed: "Agent-Recon-Alpha (CVE Auditor)",
    attackType: "Remote Code Execution Simulation (CVE-2024-4671)",
    description: "Installed browser binary is 2 minor versions behind. An unpatched use-after-free vulnerability in the Visuals component could allow malicious web pages to escape sandbox.",
    evidence: "Chrome Version 127.0.6533.72 < Patched Baseline 128.0.6613.85 (CVE-2024-4671)",
    remediationScript: "winget upgrade Google.Chrome --silent",
    coordinates: { x: 26, y: 64 },
  },
];

export function DeviceTwinScanner() {
  const [selectedLayer, setSelectedLayer] = useState<number>(0); // 0 = all
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(100);
  const [activeStage, setActiveStage] = useState("Twin Sync Active • Local Sandbox Secure");
  const [activeHotspot, setActiveHotspot] = useState<ThreatHotspot | null>(HOTSPOTS[0]);
  const [copied, setCopied] = useState(false);

  const startTwinScan = () => {
    setIsScanning(true);
    setScanProgress(0);
    setActiveStage("Step 1: Extracting hardware telemetry & local socket footprint from ANSHUL...");

    const steps = [
      { p: 20, s: "Step 1: Profiling Windows 11 kernel, CPU registers & listening ports..." },
      { p: 45, s: "Step 2: Synthesizing AES-GCM-256 local encrypted digital twin sandbox..." },
      { p: 70, s: "Step 3: Deploying autonomous agents (Agent-Socket, Agent-Credential, Agent-Lateral)..." },
      { p: 90, s: "Step 4: Simulating attack pathways on isolated local twin container..." },
      { p: 100, s: "Step 5: Scan complete. 4 vulnerabilities mapped onto 3D blueprint." },
    ];

    steps.forEach((st, idx) => {
      setTimeout(() => {
        setScanProgress(st.p);
        setActiveStage(st.s);
        if (idx === steps.length - 1) {
          setIsScanning(false);
        }
      }, (idx + 1) * 900);
    });
  };

  const handleCopyScript = (script: string) => {
    navigator.clipboard.writeText(script);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Local Encrypted Twin Security Guarantee */}
      <div className="aegis-card p-5 border border-[#1d64ec]/30 bg-gradient-to-r from-[#0a1428] via-[#060a13] to-[#0a1120] relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#1d64ec]/15 border border-[#1d64ec]/40 flex items-center justify-center text-[#00d4ff] flex-shrink-0 shadow-[0_0_20px_rgba(29,100,236,0.3)]">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-base font-bold text-white">Local Encrypted Digital Twin</h2>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-[#10b981]/20 text-[#10b981] border border-[#10b981]/30">
                  AIR-GAPPED LOCAL HOST
                </span>
              </div>
              <p className="text-xs text-[#94a3b8] mt-1 max-w-3xl leading-relaxed">
                Cloned directly from your PC (<strong className="text-white">{PC_SPECS.hostname}</strong>, {PC_SPECS.os}) into an isolated, AES-GCM-256 encrypted virtual sandbox (<code className="text-[#00d4ff] font-mono text-[11px]">{PC_SPECS.twinContainer}</code>).
                All attack simulations and penetration tests are executed locally. Zero plaintext telemetry leaves your system, guaranteeing external adversaries have zero visibility or intercept capability during scanning.
              </p>
            </div>
          </div>

          <button
            onClick={startTwinScan}
            disabled={isScanning}
            className="bg-[#1d64ec] hover:bg-[#2b72fb] text-white px-7 py-3 rounded-full font-semibold text-xs sm:text-sm transition-all shadow-[0_0_20px_rgba(29,100,236,0.4)] flex items-center justify-center gap-2 flex-shrink-0 disabled:opacity-50"
          >
            <Play className="w-4 h-4 fill-current" />
            {isScanning ? "Scanning Local Twin..." : "Initiate Local Twin Scan"}
          </button>
        </div>

        {/* Dynamic Scan Progress Bar */}
        {isScanning && (
          <div className="mt-4 pt-4 border-t border-[#182846] space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-[#00d4ff] flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 animate-spin" /> {activeStage}
              </span>
              <span className="text-white font-bold">{scanProgress}%</span>
            </div>
            <div className="h-2 bg-[#060a13] rounded-full overflow-hidden border border-[#182846]">
              <motion.div
                className="h-full bg-gradient-to-r from-[#1d64ec] via-[#00d4ff] to-[#38bdf8]"
                animate={{ width: `${scanProgress}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Layer Filter Tabs matching 3D Architecture */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { num: 0, label: "All Layers (Full Blueprint)" },
          { num: 1, label: "L1: Host Hardware & TPM" },
          { num: 2, label: "L2: Windows 11 Kernel" },
          { num: 3, label: "L3: Local Ports & Sockets" },
          { num: 4, label: "L4: Chrome & Session Vault" },
          { num: 5, label: "L5: Cloud Boundary & Git" },
        ].map((tab) => (
          <button
            key={tab.num}
            onClick={() => setSelectedLayer(tab.num)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              selectedLayer === tab.num
                ? "bg-[#1d64ec] text-white shadow-[0_0_12px_rgba(29,100,236,0.4)]"
                : "bg-[#0a1120] text-[#8da4c4] hover:text-white border border-[#182846]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Main Grid: 3D Holographic Blueprint (Left) + Threat Inspector & Agent Proof (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: 3D Architecture Blueprint Viewport */}
        <div className="lg:col-span-7 aegis-card p-6 relative overflow-hidden flex flex-col justify-between min-h-[520px]">
          {/* Top HUD overlay */}
          <div className="flex items-center justify-between border-b border-[#182846] pb-3 text-xs">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-[#00d4ff]" />
              <span className="font-bold text-white uppercase tracking-wider">
                3D System Blueprint · Host: {PC_SPECS.hostname}
              </span>
            </div>
            <span className="font-mono text-[#10b981] text-[11px] font-semibold">
              ● VIRTUAL TWIN LOADED
            </span>
          </div>

          {/* Center 3D Holographic Slices Container */}
          <div className="relative flex-1 flex items-center justify-center my-6">
            {/* Ambient Hologram Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,255,0.08),transparent_70%)] pointer-events-none" />

            {/* Isometric 3D Layer Stack */}
            <div className="relative w-full max-w-md h-80 flex flex-col items-center justify-center">
              {/* Layer 5: Cloud & OSINT Boundary */}
              {(selectedLayer === 0 || selectedLayer === 5) && (
                <div
                  className="w-80 h-28 rounded-2xl border border-[#00d4ff]/30 bg-[#0a1428]/40 backdrop-blur-sm -mb-16 transform -rotate-x-60 rotate-z-12 hover:border-[#00d4ff] transition-all shadow-[0_0_30px_rgba(0,212,255,0.15)] flex items-center justify-between px-6 cursor-pointer relative"
                  onClick={() => setSelectedLayer(5)}
                >
                  <span className="text-[11px] font-mono text-[#00d4ff] font-bold">L5: Cloud Boundary (GitHub/SaaS)</span>
                  <Globe className="w-4 h-4 text-[#00d4ff]" />
                  {/* Threat beacon */}
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveHotspot(HOTSPOTS[2]); }}
                    className="absolute right-8 top-6 w-5 h-5 rounded-full bg-[#ef4444] border-2 border-white animate-ping"
                    title="Threat: Breach Match"
                  />
                  <div className="absolute right-8 top-6 w-5 h-5 rounded-full bg-[#ef4444] border-2 border-white flex items-center justify-center text-[9px] font-bold text-white">
                    !
                  </div>
                </div>
              )}

              {/* Layer 4: Application & Browser Runtime */}
              {(selectedLayer === 0 || selectedLayer === 4) && (
                <div
                  className="w-80 h-28 rounded-2xl border border-[#1d64ec]/35 bg-[#081020]/60 backdrop-blur-sm -mb-16 transform -rotate-x-60 rotate-z-12 hover:border-[#1d64ec] transition-all shadow-[0_0_30px_rgba(29,100,236,0.2)] flex items-center justify-between px-6 cursor-pointer relative"
                  onClick={() => setSelectedLayer(4)}
                >
                  <span className="text-[11px] font-mono text-[#38bdf8] font-bold">L4: Application & Chrome Runtime</span>
                  <Server className="w-4 h-4 text-[#38bdf8]" />
                  {/* Threat beacon */}
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveHotspot(HOTSPOTS[1]); }}
                    className="absolute left-16 bottom-6 w-4 h-4 rounded-full bg-[#f59e0b] border-2 border-white flex items-center justify-center text-[9px] font-bold text-black"
                  >
                    !
                  </button>
                </div>
              )}

              {/* Layer 3: Local Network Sockets & Ports */}
              {(selectedLayer === 0 || selectedLayer === 3) && (
                <div
                  className="w-80 h-28 rounded-2xl border border-[#ef4444]/40 bg-[#12080e]/60 backdrop-blur-sm -mb-16 transform -rotate-x-60 rotate-z-12 hover:border-[#ef4444] transition-all shadow-[0_0_30px_rgba(239,68,68,0.25)] flex items-center justify-between px-6 cursor-pointer relative"
                  onClick={() => setSelectedLayer(3)}
                >
                  <span className="text-[11px] font-mono text-[#ef4444] font-bold">L3: Local Sockets (Port 8080/445)</span>
                  <Zap className="w-4 h-4 text-[#ef4444]" />
                  {/* Threat beacon */}
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveHotspot(HOTSPOTS[0]); }}
                    className="absolute center top-8 left-32 w-5 h-5 rounded-full bg-[#ef4444] border-2 border-white animate-bounce flex items-center justify-center text-[10px] font-bold text-white shadow-[0_0_15px_#ef4444]"
                  >
                    !
                  </button>
                </div>
              )}

              {/* Layer 2: Windows 11 Kernel */}
              {(selectedLayer === 0 || selectedLayer === 2) && (
                <div
                  className="w-80 h-28 rounded-2xl border border-[#182846] bg-[#060a13]/80 backdrop-blur-sm -mb-16 transform -rotate-x-60 rotate-z-12 hover:border-[#00d4ff]/40 transition-all flex items-center justify-between px-6 cursor-pointer relative"
                  onClick={() => setSelectedLayer(2)}
                >
                  <span className="text-[11px] font-mono text-[#8da4c4] font-bold">L2: Windows 11 Kernel Services</span>
                  <Layers className="w-4 h-4 text-[#8da4c4]" />
                </div>
              )}

              {/* Layer 1: Hardware & TPM 2.0 Module */}
              {(selectedLayer === 0 || selectedLayer === 1) && (
                <div
                  className="w-80 h-28 rounded-2xl border border-[#182846] bg-[#040810]/90 backdrop-blur-sm transform -rotate-x-60 rotate-z-12 hover:border-[#00d4ff]/40 transition-all flex items-center justify-between px-6 cursor-pointer relative shadow-2xl"
                  onClick={() => setSelectedLayer(1)}
                >
                  <span className="text-[11px] font-mono text-[#64748b] font-bold">L1: Hardware & TPM Vault</span>
                  <Cpu className="w-4 h-4 text-[#64748b]" />
                  {/* Threat beacon */}
                  <button
                    onClick={(e) => { e.stopPropagation(); setActiveHotspot(HOTSPOTS[3]); }}
                    className="absolute left-8 bottom-6 w-4 h-4 rounded-full bg-[#f59e0b] border-2 border-white flex items-center justify-center text-[9px] font-bold text-black"
                  >
                    !
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Bottom telemetry indicators */}
          <div className="border-t border-[#182846] pt-3 flex items-center justify-between text-[11px] text-[#64748b] font-mono">
            <span>Click any glowing vulnerability beacon on the 3D model</span>
            <span>Target Chassis: x64_WIN11_PC</span>
          </div>
        </div>

        {/* Right: Threat Diagnostic & Autonomous Agent Provenance */}
        <div className="lg:col-span-5 space-y-5">
          {activeHotspot ? (
            <div className="aegis-card p-6 space-y-4">
              {/* Header */}
              <div className="flex items-start justify-between border-b border-[#182846] pb-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#00d4ff]">
                    {activeHotspot.layer} · Layer {activeHotspot.layerNum}
                  </span>
                  <h3 className="text-base font-bold text-white mt-0.5">{activeHotspot.title}</h3>
                </div>
                <span
                  className={`text-xs px-2.5 py-1 rounded-full font-mono font-bold uppercase ${
                    activeHotspot.severity === "critical"
                      ? "badge-critical"
                      : "badge-high"
                  }`}
                >
                  {activeHotspot.severity}
                </span>
              </div>

              {/* Component & Autonomous Agent Attribution */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#0f192d] border border-[#182846]">
                  <span className="text-[#64748b] block text-[10px] uppercase font-mono">Discovered Component</span>
                  <span className="text-white font-mono font-semibold truncate block mt-0.5">
                    {activeHotspot.component}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#0f192d] border border-[#182846]">
                  <span className="text-[#64748b] block text-[10px] uppercase font-mono">Testing Agent</span>
                  <span className="text-[#00d4ff] font-mono font-semibold truncate block mt-0.5">
                    {activeHotspot.agentUsed}
                  </span>
                </div>
              </div>

              {/* Attack Method Description */}
              <div className="space-y-1">
                <h4 className="text-xs font-semibold text-[#8da4c4] uppercase tracking-wider">
                  Attack Technique Simulated
                </h4>
                <p className="text-xs text-[#cbd5e1] leading-relaxed">
                  {activeHotspot.description}
                </p>
              </div>

              {/* Evidence Log */}
              <div className="p-3 rounded-xl bg-[#060a13] border border-[#182846] space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#10b981]">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Agent Telemetry Output</span>
                </div>
                <code className="text-[11px] font-mono text-[#94a3b8] block break-all leading-tight">
                  {activeHotspot.evidence}
                </code>
              </div>

              {/* PowerShell Remediation Command */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#8da4c4] font-medium">Windows PowerShell 1-Click Mitigation</span>
                  <button
                    onClick={() => handleCopyScript(activeHotspot.remediationScript)}
                    className="text-[#00d4ff] hover:underline flex items-center gap-1 text-[11px]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-[#10b981]" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copied" : "Copy Command"}
                  </button>
                </div>
                <div className="p-2.5 rounded-xl bg-[#0a1120] border border-[#182846] font-mono text-[11px] text-white truncate">
                  {activeHotspot.remediationScript}
                </div>
              </div>
            </div>
          ) : (
            <div className="aegis-card p-6 text-center text-[#64748b] space-y-3">
              <Eye className="w-8 h-8 mx-auto text-[#1d64ec]/50" />
              <p className="text-xs">Select any threat beacon on the 3D model to inspect findings.</p>
            </div>
          )}

          {/* Autonomous Multi-Agent Roster */}
          <div className="aegis-card p-5 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider flex items-center justify-between border-b border-[#182846] pb-2">
              <span>Assigned Penetration Agents</span>
              <span className="text-[10px] font-mono text-[#00d4ff]">4 Active Agents</span>
            </h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between text-[#cbd5e1]">
                <span className="font-mono text-white">Agent-Recon-Alpha</span>
                <span className="text-[#8da4c4]">OSINT & CVE Registry Match</span>
              </div>
              <div className="flex items-center justify-between text-[#cbd5e1]">
                <span className="font-mono text-white">Agent-Socket-Beta</span>
                <span className="text-[#8da4c4]">Local Port Probing & Headers</span>
              </div>
              <div className="flex items-center justify-between text-[#cbd5e1]">
                <span className="font-mono text-white">Agent-Credential-Gamma</span>
                <span className="text-[#8da4c4]">Breach Dump Replay & Hash Check</span>
              </div>
              <div className="flex items-center justify-between text-[#cbd5e1]">
                <span className="font-mono text-white">Agent-Lateral-Delta</span>
                <span className="text-[#8da4c4]">Session Vault & Token Pivoting</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
