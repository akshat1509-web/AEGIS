"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Shield, Check, ChevronRight, User, Mail, Cpu, Globe, Lock,
  Bell, Eye, ArrowRight
} from "lucide-react";
import { login, demoLogin } from "@/lib/auth";

const STEPS = [
  { id: 1, title: "Identity", desc: "Your basic information" },
  { id: 2, title: "Consent", desc: "What we analyze" },
  { id: 3, title: "Accounts", desc: "Connect your accounts" },
  { id: 4, title: "Device", desc: "Device fingerprinting" },
  { id: 5, title: "Twin Ready", desc: "Building your twin" },
];

const ACCOUNT_OPTIONS = [
  { provider: "Google", desc: "Gmail, Calendar, Drive", icon: "G", risk: "Exposes email, contacts" },
  { provider: "LinkedIn", desc: "Professional profile", icon: "in", risk: "High OSINT exposure" },
  { provider: "GitHub", desc: "Code repositories", icon: "</>", risk: "Email in commits" },
  { provider: "Twitter/X", desc: "Public posts", icon: "X", risk: "Behavioral data" },
];

const DATA_POINTS = [
  { label: "Email addresses", icon: Mail, captured: true },
  { label: "Browser fingerprint", icon: Eye, captured: true },
  { label: "Operating system", icon: Cpu, captured: true },
  { label: "Public profiles", icon: Globe, captured: true },
  { label: "Breach history", icon: Shield, captured: true },
  { label: "Device identifiers", icon: Lock, captured: true },
];

const BUILD_STEPS = [
  "Analyzing email exposure...",
  "Scanning breach databases...",
  "Mapping public profiles...",
  "Building graph model...",
  "Calculating risk scores...",
  "Generating attack paths...",
  "Compiling remediation plan...",
  "Twin construction complete.",
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("anshul@example.com");
  const [consented, setConsented] = useState(false);
  const [connectedAccounts, setConnectedAccounts] = useState<string[]>(["Google", "LinkedIn"]);
  const [buildPhase, setBuildPhase] = useState(0);
  const [building, setBuilding] = useState(false);
  const [done, setDone] = useState(false);
  const [deviceInfo, setDeviceInfo] = useState<{ label: string; value: string; captured: boolean }[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const getBrowser = () => {
        const ua = navigator.userAgent;
        if (ua.includes("Firefox")) return "Firefox";
        if (ua.includes("Chrome")) return "Chrome";
        if (ua.includes("Safari") && !ua.includes("Chrome")) return "Safari";
        return "Chrome 128";
      };

      setDeviceInfo([
        { label: "Browser", value: getBrowser(), captured: true },
        { label: "Operating System", value: navigator.platform || "macOS / Windows", captured: true },
        { label: "Screen Resolution", value: `${window.screen.width}x${window.screen.height}`, captured: true },
        { label: "Timezone", value: Intl.DateTimeFormat().resolvedOptions().timeZone, captured: true },
        { label: "Language", value: navigator.language, captured: true },
        { label: "Hardware Concurrency", value: `${navigator.hardwareConcurrency || 8} cores`, captured: true },
      ]);
    }
  }, []);

  const toggleAccount = (provider: string) => {
    setConnectedAccounts((prev) =>
      prev.includes(provider) ? prev.filter((p) => p !== provider) : [...prev, provider]
    );
  };

  const startTwinBuild = () => {
    setBuilding(true);
    let phase = 0;
    const interval = setInterval(() => {
      phase++;
      setBuildPhase(phase);
      if (phase >= BUILD_STEPS.length - 1) {
        clearInterval(interval);
        setDone(true);
        demoLogin();
      }
    }, 550);
  };

  return (
    <div className="min-h-screen bg-aegis-bg flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden">
      <div className="absolute inset-0 aegis-grid-bg opacity-30 pointer-events-none" />

      <div className="w-full max-w-2xl relative z-10">
        {/* Step progress pills */}
        <div className="flex items-center justify-between mb-8">
          {STEPS.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1">
              <div className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-all duration-200 ${
                    step > s.id
                      ? "bg-aegis-success text-[#060b18]"
                      : step === s.id
                      ? "border-2 border-aegis-cyan text-aegis-cyan bg-aegis-cyan/15 shadow-[0_0_12px_rgba(0,212,255,0.3)]"
                      : "border border-aegis-border text-aegis-text-dim bg-[#111d33]"
                  }`}
                >
                  {step > s.id ? <Check className="w-3.5 h-3.5" /> : s.id}
                </div>
                <span className="text-xs text-aegis-text-secondary hidden sm:block font-medium">{s.title}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div
                  className={`flex-1 h-0.5 mx-3 transition-colors ${
                    step > s.id ? "bg-aegis-cyan" : "bg-aegis-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Card Body */}
        <div className="aegis-card p-6 sm:p-8 rounded-2xl border border-aegis-border shadow-2xl">
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-aegis-cyan/15 border border-aegis-cyan/30 flex items-center justify-center text-aegis-cyan">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Welcome to AEGIS</h2>
                  <p className="text-xs text-aegis-text-secondary">Let's build your autonomous cybersecurity twin.</p>
                </div>
              </div>

              <p className="text-xs text-aegis-text-secondary leading-relaxed">
                We'll begin by checking breach databases, domain exposures, and authorized OSINT records for your primary email handle.
              </p>

              <div>
                <label className="block text-xs text-aegis-text-secondary mb-1.5 font-medium">Primary Email Address</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#111d33] border border-aegis-border rounded-xl px-4 py-3 text-sm text-white placeholder:text-aegis-text-dim focus:outline-none focus:border-aegis-cyan transition-colors"
                />
              </div>

              <div className="flex items-center gap-2 text-xs text-aegis-text-dim">
                <Lock className="w-3.5 h-3.5 text-aegis-cyan" />
                <span>Zero-knowledge client encryption enabled by default.</span>
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!email.includes("@")}
                className="w-full bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-bold py-3 rounded-xl transition-all shadow-md text-xs sm:text-sm flex items-center justify-center gap-2"
              >
                Continue <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">Data Collection Consent</h2>
                <p className="text-xs text-aegis-text-secondary mt-1">
                  AEGIS only queries authorized telemetry to construct your security graph.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {DATA_POINTS.map((dp, i) => {
                  const Icon = dp.icon;
                  return (
                    <div
                      key={i}
                      className="p-3 rounded-xl bg-[#111d33] border border-aegis-border flex items-center gap-3 text-xs"
                    >
                      <Icon className="w-4 h-4 text-aegis-cyan" />
                      <span className="text-white font-medium">{dp.label}</span>
                    </div>
                  );
                })}
              </div>

              <label className="flex items-start gap-3 p-3.5 rounded-xl bg-[#111d33] border border-aegis-border cursor-pointer">
                <input
                  type="checkbox"
                  checked={consented}
                  onChange={(e) => setConsented(e.target.checked)}
                  className="mt-0.5 rounded border-aegis-border bg-aegis-surface text-aegis-cyan focus:ring-0"
                />
                <span className="text-xs text-aegis-text leading-relaxed">
                  I explicitly authorize AEGIS to query breach repositories, public OSINT records, and device identifiers to generate my cybersecurity twin.
                </span>
              </label>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(1)}
                  className="w-1/3 py-3 rounded-xl bg-[#111d33] text-aegis-text-dim hover:text-white text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!consented}
                  className="w-2/3 bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-bold py-3 rounded-xl transition-all shadow-md text-xs sm:text-sm disabled:opacity-40"
                >
                  Confirm & Continue
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">Connect Monitored Accounts</h2>
                <p className="text-xs text-aegis-text-secondary mt-1">
                  Select external services to include in your attack surface mapping.
                </p>
              </div>

              <div className="space-y-3">
                {ACCOUNT_OPTIONS.map((acc) => {
                  const isChecked = connectedAccounts.includes(acc.provider);
                  return (
                    <div
                      key={acc.provider}
                      onClick={() => toggleAccount(acc.provider)}
                      className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                        isChecked
                          ? "bg-[#111d33] border-aegis-cyan/50 shadow-[0_0_10px_rgba(0,212,255,0.1)]"
                          : "bg-[#0d1424] border-aegis-border hover:border-aegis-border/80"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-aegis-surface border border-aegis-border flex items-center justify-center font-bold font-mono text-white text-xs">
                          {acc.icon}
                        </div>
                        <div>
                          <span className="text-sm font-semibold text-white">{acc.provider}</span>
                          <p className="text-xs text-aegis-text-dim">{acc.desc}</p>
                        </div>
                      </div>
                      <span className={`text-xs font-mono font-semibold ${isChecked ? "text-aegis-cyan" : "text-aegis-text-dim"}`}>
                        {isChecked ? "CONNECTED" : "DISCONNECTED"}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(2)}
                  className="w-1/3 py-3 rounded-xl bg-[#111d33] text-aegis-text-dim hover:text-white text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="w-2/3 bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-bold py-3 rounded-xl transition-all shadow-md text-xs sm:text-sm"
                >
                  Continue
                </button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-white">Device Fingerprinting</h2>
                <p className="text-xs text-aegis-text-secondary mt-1">
                  Local browser properties captured to model your hardware endpoint.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {deviceInfo.map((d, idx) => (
                  <div key={idx} className="p-3 bg-[#111d33] border border-aegis-border rounded-xl">
                    <span className="text-[11px] text-aegis-text-dim block">{d.label}</span>
                    <span className="text-xs font-semibold text-white font-mono">{d.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setStep(3)}
                  className="w-1/3 py-3 rounded-xl bg-[#111d33] text-aegis-text-dim hover:text-white text-xs font-semibold"
                >
                  Back
                </button>
                <button
                  onClick={() => {
                    setStep(5);
                    startTwinBuild();
                  }}
                  className="w-2/3 bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-bold py-3 rounded-xl transition-all shadow-md text-xs sm:text-sm"
                >
                  Build My Digital Twin
                </button>
              </div>
            </div>
          )}

          {step === 5 && (
            <div className="space-y-6 text-center py-4">
              <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-2 border-aegis-cyan/30 animate-ping" />
                <div className="w-20 h-20 rounded-full bg-[#111d33] border-2 border-aegis-cyan flex items-center justify-center shadow-[0_0_25px_rgba(0,212,255,0.4)]">
                  <Shield className="w-8 h-8 text-aegis-cyan" />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-white">
                  {done ? "Your Digital Twin is Ready" : "Synthesizing Digital Twin"}
                </h2>
                <p className="text-xs text-aegis-cyan font-mono mt-2 min-h-5">
                  {BUILD_STEPS[buildPhase]}
                </p>
              </div>

              {done && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4"
                >
                  <button
                    onClick={() => router.push("/dashboard")}
                    className="w-full bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] font-bold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(0,212,255,0.3)] text-sm flex items-center justify-center gap-2"
                  >
                    Enter Command Center <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
