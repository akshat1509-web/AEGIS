"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Activity, Search, Eye, Users, Radio,
  Play, Wrench, Crown, Settings, Bot, Menu, X,
  ChevronDown, Cpu, Globe, Zap
} from "lucide-react";

const GROUPS = [
  {
    label: "Identity",
    accent: "#00FFD1",
    items: [
      { href: "/twin",          label: "Digital Twin",   icon: Activity, desc: "Living graph of your digital identity" },
      { href: "/cloneability",  label: "Cloneability",   icon: Eye,      desc: "Identity clone risk analysis" },
      { href: "/shadow",        label: "Digital Shadow", icon: Globe,    desc: "Dark web & data broker exposure" },
    ],
  },
  {
    label: "Threats",
    accent: "#FF3864",
    items: [
      { href: "/attack-surface",     label: "Attack Surface",   icon: Search, desc: "OSINT & breach scanner" },
      { href: "/social-engineering", label: "SE Simulator",     icon: Users,  desc: "AI attack chain simulation" },
      { href: "/threats",            label: "Threat Center",    icon: Radio,  desc: "Live threat intelligence feed" },
      { href: "/replay",             label: "Attack Replay",    icon: Play,   desc: "Cinematic attack walkthrough" },
    ],
  },
  {
    label: "Defense",
    accent: "#7C3AED",
    items: [
      { href: "/remediation", label: "Remediation", icon: Wrench, desc: "Prioritized fix plan" },
      { href: "/copilot",     label: "AI Copilot",  icon: Bot,    desc: "Your personal security AI" },
    ],
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openGroup, setOpenGroup] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  // Close dropdown on outside click
  useEffect(() => {
    const fn = () => setOpenGroup(null);
    document.addEventListener("click", fn);
    return () => document.removeEventListener("click", fn);
  }, []);

  // Synchronize with home page boot intro
  useEffect(() => {
    if (pathname !== "/") {
      setIsVisible(true);
      return;
    }

    const seen = sessionStorage.getItem("aegis-intro-seen") === "true";
    if (seen) {
      setIsVisible(true);
      return;
    }

    setIsVisible(false);

    const handleIntroComplete = () => {
      setIsVisible(true);
    };

    window.addEventListener("aegis-intro-complete", handleIntroComplete);
    return () => {
      window.removeEventListener("aegis-intro-complete", handleIntroComplete);
    };
  }, [pathname]);

  const isGroupActive = (group: typeof GROUPS[0]) =>
    group.items.some((item) => pathname === item.href);

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={isVisible ? { y: 0, opacity: 1 } : { y: -80, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.05] bg-[#050508]/95 backdrop-blur-xl"
      >
        <div className="max-w-screen-xl mx-auto px-6 h-16 flex items-center gap-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 flex-shrink-0 group" onClick={() => setOpenGroup(null)}>
            <div className="w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
              style={{ background: "rgba(0,255,209,0.08)", border: "1px solid rgba(0,255,209,0.2)" }}>
              <Shield className="w-3.5 h-3.5 text-[#00FFD1]" />
            </div>
            <span className="font-black text-sm tracking-[0.25em] text-white font-mono">AEGIS</span>
          </Link>

          {/* Desktop grouped nav */}
          <div className="hidden md:flex items-center gap-1 flex-1">
            {GROUPS.map((group) => {
              const active = isGroupActive(group);
              const open = openGroup === group.label;
              return (
                <div key={group.label} className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setOpenGroup(open ? null : group.label);
                    }}
                    className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                      active || open
                        ? "text-white bg-white/[0.06]"
                        : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
                    }`}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full transition-all"
                      style={{ background: active ? group.accent : "transparent", border: `1px solid ${active ? group.accent : "rgba(255,255,255,0.2)"}` }}
                    />
                    {group.label}
                    <ChevronDown
                      className="w-3 h-3 transition-transform duration-200"
                      style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)", color: active ? group.accent : undefined }}
                    />
                  </button>

                  {/* Dropdown */}
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-full mt-2 left-0 w-64 rounded-2xl overflow-hidden"
                        style={{
                          background: "rgba(10,10,18,0.98)",
                          backdropFilter: "blur(24px)",
                          border: "1px solid rgba(255,255,255,0.07)",
                          boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.04)",
                        }}
                      >
                        <div className="p-2">
                          <div
                            className="px-3 py-2 text-[10px] font-mono tracking-[0.3em] uppercase mb-1"
                            style={{ color: group.accent + "70" }}
                          >
                            {group.label}
                          </div>
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                              <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpenGroup(null)}
                                className={`flex items-start gap-3 px-3 py-3 rounded-xl transition-all duration-150 group/item ${
                                  isActive ? "bg-white/[0.07]" : "hover:bg-white/[0.05]"
                                }`}
                              >
                                <div
                                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 transition-all"
                                  style={{
                                    background: isActive ? `${group.accent}15` : "rgba(255,255,255,0.04)",
                                    border: `1px solid ${isActive ? group.accent + "25" : "rgba(255,255,255,0.06)"}`,
                                  }}
                                >
                                  <Icon className="w-3.5 h-3.5" style={{ color: isActive ? group.accent : "rgba(255,255,255,0.4)" }} />
                                </div>
                                <div>
                                  <div className={`text-sm font-medium ${isActive ? "text-white" : "text-white/60 group-hover/item:text-white/80"} transition-colors`}>
                                    {item.label}
                                  </div>
                                  <div className="text-xs text-white/25 mt-0.5 leading-snug">{item.desc}</div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-2 ml-auto">
            {/* Risk chip */}
            <Link href="/twin"
              onClick={() => setOpenGroup(null)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-all hover:bg-white/[0.05]"
              style={{ border: "1px solid rgba(255,184,0,0.15)", background: "rgba(255,184,0,0.04)" }}
            >
              <span className="relative flex w-1.5 h-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#FFB800] opacity-50" />
                <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-[#FFB800]" />
              </span>
              <span className="text-white/30">RISK</span>
              <span className="font-black text-[#FFB800]">74</span>
            </Link>

            <Link href="/copilot" onClick={() => setOpenGroup(null)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
              style={{ color: "#7C3AED", background: "rgba(124,58,237,0.07)", border: "1px solid rgba(124,58,237,0.18)" }}
            >
              <Bot className="w-3 h-3" /> AI Copilot
            </Link>

            <Link href="/premium" onClick={() => setOpenGroup(null)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
              style={{ color: "#FFB800", background: "rgba(255,184,0,0.07)", border: "1px solid rgba(255,184,0,0.18)" }}
            >
              <Crown className="w-3 h-3" /> Pro
            </Link>

            <Link href="/settings" onClick={() => setOpenGroup(null)}
              className="p-2 rounded-lg text-white/25 hover:text-white/60 hover:bg-white/[0.05] transition-all"
            >
              <Settings className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden ml-auto p-2 rounded-lg text-white/40 hover:text-white hover:bg-white/[0.06] transition-all"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 260 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 md:hidden flex flex-col"
              style={{ background: "rgba(7,7,14,0.99)", backdropFilter: "blur(30px)", borderLeft: "1px solid rgba(255,255,255,0.06)" }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 h-16 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-[#00FFD1]" />
                  <span className="font-black font-mono text-sm tracking-widest text-white">AEGIS</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg text-white/30 hover:text-white/60">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Risk card */}
              <div className="mx-4 mt-4 p-4 rounded-2xl flex items-center gap-4" style={{ background: "rgba(255,184,0,0.05)", border: "1px solid rgba(255,184,0,0.12)" }}>
                <div>
                  <div className="text-xs text-white/30 mb-0.5">Your Risk Score</div>
                  <div className="text-3xl font-black font-mono text-[#FFB800]">74</div>
                </div>
                <div className="ml-auto w-12 h-12">
                  <svg viewBox="0 0 48 48" className="w-12 h-12 -rotate-90">
                    <circle cx="24" cy="24" r="18" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                    <circle cx="24" cy="24" r="18" fill="none" stroke="#FFB800" strokeWidth="3"
                      strokeDasharray={`${2 * Math.PI * 18}`} strokeDashoffset={`${2 * Math.PI * 18 * 0.26}`}
                      strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              {/* Nav groups */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {GROUPS.map((group) => (
                  <div key={group.label}>
                    <button
                      onClick={() => setMobileGroup(mobileGroup === group.label ? null : group.label)}
                      className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-mono tracking-widest"
                      style={{ color: group.accent + "80" }}
                    >
                      {group.label.toUpperCase()}
                      <ChevronDown className="w-3 h-3 transition-transform" style={{ transform: mobileGroup === group.label ? "rotate(180deg)" : "rotate(0)" }} />
                    </button>
                    <AnimatePresence>
                      {(mobileGroup === group.label || isGroupActive(group)) && (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden space-y-0.5 mt-1">
                          {group.items.map((item) => {
                            const Icon = item.icon;
                            const isActive = pathname === item.href;
                            return (
                              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm transition-all ${
                                  isActive ? "bg-white/[0.07] text-white" : "text-white/40 hover:text-white/70 hover:bg-white/[0.04]"
                                }`}>
                                <Icon className="w-4 h-4 flex-shrink-0" style={{ color: isActive ? group.accent : undefined }} />
                                {item.label}
                              </Link>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
                <div className="h-px bg-white/[0.05] my-2" />
                {[
                  { href: "/copilot", label: "AI Copilot", icon: Bot, color: "#7C3AED" },
                  { href: "/premium", label: "Premium", icon: Crown, color: "#FFB800" },
                  { href: "/settings", label: "Settings", icon: Settings, color: "rgba(255,255,255,0.3)" },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm text-white/40 hover:text-white/70 hover:bg-white/[0.04] transition-all">
                      <Icon className="w-4 h-4" style={{ color: item.color }} />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
