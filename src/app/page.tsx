"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield, Play, Globe, Activity, Lock, ArrowRight, CheckCircle2,
  ChevronRight, AlertTriangle, Cpu, Terminal, Eye, ExternalLink, Zap
} from "lucide-react";
import { CyberBackground } from "@/components/ui/CyberBackground";
import { HeroCyberGlobe } from "@/components/ui/HeroCyberGlobe";

// --- Shield Canvas Splash Engine (Preserved Exactly) ---
function getShieldPoints(count: number): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = [];
  const path: [number, number][] = [
    [-0.55, -0.72], [-0.3, -0.82], [0, -0.88], [0.3, -0.82], [0.55, -0.72],
    [0.7, -0.5], [0.75, -0.2], [0.72, 0.1], [0.65, 0.35], [0.5, 0.58],
    [0.3, 0.75], [0.12, 0.88], [0, 0.95],
    [-0.12, 0.88], [-0.3, 0.75],
    [-0.5, 0.58], [-0.65, 0.35], [-0.72, 0.1], [-0.75, -0.2], [-0.7, -0.5],
    [-0.55, -0.72],
  ];
  const inner: [number, number][] = path.map(([x, y]) => [x * 0.55, y * 0.55]);
  const emblem: [number, number][] = [
    [0, -0.38], [0.18, 0.08], [0.12, 0.08], [0.08, -0.02],
    [-0.08, -0.02], [-0.12, 0.08], [-0.18, 0.08], [0, -0.38],
    [-0.04, -0.04], [0.04, -0.04],
  ];

  const allPaths = [path, inner, emblem];
  allPaths.forEach((pts, pi) => {
    const total = pi === 2 ? Math.floor(count * 0.2) : Math.floor(count * 0.4);
    for (let i = 0; i < total; i++) {
      const t = i / total;
      const idx = t * (pts.length - 1);
      const a = pts[Math.floor(idx)];
      const b = pts[Math.min(Math.ceil(idx), pts.length - 1)];
      const frac = idx - Math.floor(idx);
      points.push({
        x: a[0] + (b[0] - a[0]) * frac + (Math.random() - 0.5) * 0.02,
        y: a[1] + (b[1] - a[1]) * frac + (Math.random() - 0.5) * 0.02,
      });
    }
  });
  return points;
}

export default function HomePage() {
  const [introState, setIntroState] = useState<"splash" | "ready">("splash");
  const [progress, setProgress] = useState(0);
  const splashCanvasRef = useRef<HTMLCanvasElement>(null);
  const globeCanvasRef = useRef<HTMLCanvasElement>(null);

  // Splash animation controller
  useEffect(() => {
    const seen = sessionStorage.getItem("aegis_splash_seen");
    if (seen === "true") {
      setIntroState("ready");
      return;
    }

    let p = 0;
    const interval = setInterval(() => {
      p += 2.5;
      setProgress(Math.min(100, Math.round(p)));
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          sessionStorage.setItem("aegis_splash_seen", "true");
          setIntroState("ready");
        }, 400);
      }
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // Splash Particle Rendering
  useEffect(() => {
    if (introState !== "splash") return;
    const canvas = splashCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const W = (canvas.width = window.innerWidth);
    const H = (canvas.height = window.innerHeight);
    const points = getShieldPoints(520);
    const scale = Math.min(W, H) * 0.22;
    const cx = W / 2;
    const cy = H / 2 - 40;

    let t = 0;
    const render = () => {
      t += 0.02;
      ctx.fillStyle = "rgba(6, 10, 19, 0.35)";
      ctx.fillRect(0, 0, W, H);

      // Grid lines
      ctx.strokeStyle = "rgba(0, 212, 255, 0.04)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 0; y < H; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Shield particles
      points.forEach((pt, i) => {
        const px = cx + pt.x * scale + Math.sin(t + i) * 2;
        const py = cy + pt.y * scale + Math.cos(t + i) * 2;

        ctx.beginPath();
        ctx.arc(px, py, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = i % 4 === 0 ? "#00d4ff" : "rgba(0, 212, 255, 0.75)";
        ctx.shadowColor = "#00d4ff";
        ctx.shadowBlur = 8;
        ctx.fill();
      });

      // Outer HUD rings
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(0, 212, 255, 0.15)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.35, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.setLineDash([8, 12]);
      ctx.arc(cx, cy, scale * 1.5, t * 0.5, t * 0.5 + Math.PI * 1.5);
      ctx.stroke();
      ctx.setLineDash([]);

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [introState]);

  // High-End Cyber Globe Canvas in Hero (Screen 2)
  useEffect(() => {
    if (introState !== "ready") return;
    const canvas = globeCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const W = 500;
    const H = 500;
    canvas.width = W * 2;
    canvas.height = H * 2;
    ctx.scale(2, 2);

    const cx = W / 2;
    const cy = H / 2;
    const radius = 175;

    // Generate 3D sphere points (continents/nodes)
    const numPoints = 320;
    const spherePoints: { x: number; y: number; z: number; isHotspot?: boolean }[] = [];
    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;
      spherePoints.push({
        x: Math.cos(theta) * Math.sin(phi),
        y: Math.sin(theta) * Math.sin(phi),
        z: Math.cos(phi),
        isHotspot: i % 18 === 0,
      });
    }

    let rotY = 0;
    const renderGlobe = () => {
      rotY += 0.006;
      ctx.clearRect(0, 0, W, H);

      // Deep Blue Atmospheric Outer Glow
      const glowGrad = ctx.createRadialGradient(cx, cy, radius * 0.6, cx, cy, radius * 1.35);
      glowGrad.addColorStop(0, "rgba(29, 100, 236, 0.18)");
      glowGrad.addColorStop(0.5, "rgba(0, 212, 255, 0.08)");
      glowGrad.addColorStop(1, "transparent");
      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.35, 0, Math.PI * 2);
      ctx.fill();

      // Sphere Outer Boundary Ring
      ctx.strokeStyle = "rgba(0, 212, 255, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Latitude Rings
      for (let lat = -60; lat <= 60; lat += 25) {
        const rLat = radius * Math.cos((lat * Math.PI) / 180);
        const yLat = cy + radius * Math.sin((lat * Math.PI) / 180);
        ctx.beginPath();
        ctx.ellipse(cx, yLat, rLat, rLat * 0.26, 0, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(0, 212, 255, 0.08)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);

      // Projected Points
      const projected: { sx: number; sy: number; z: number; isHotspot?: boolean; idx: number }[] = [];

      spherePoints.forEach((pt, idx) => {
        const xRot = pt.x * cosY - pt.z * sinY;
        const zRot = pt.x * sinY + pt.z * cosY;
        const yRot = pt.y;

        const sx = cx + xRot * radius;
        const sy = cy + yRot * radius;

        projected.push({ sx, sy, z: zRot, isHotspot: pt.isHotspot, idx });

        // Draw points
        const isFront = zRot > -0.2;
        if (isFront) {
          ctx.beginPath();
          ctx.arc(sx, sy, pt.isHotspot ? 3.5 : 1.8, 0, Math.PI * 2);
          ctx.fillStyle = pt.isHotspot ? "#ef4444" : "#00d4ff";
          if (pt.isHotspot) {
            ctx.shadowColor = "#ef4444";
            ctx.shadowBlur = 10;
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        } else {
          ctx.beginPath();
          ctx.arc(sx, sy, 1, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
          ctx.fill();
        }
      });

      // Draw Animated Threat Arcs between front nodes
      const frontHotspots = projected.filter((p) => p.z > 0.1 && p.isHotspot);
      for (let i = 0; i < frontHotspots.length; i++) {
        for (let j = i + 1; j < frontHotspots.length; j++) {
          const p1 = frontHotspots[i];
          const p2 = frontHotspots[j];
          const dist = Math.hypot(p2.sx - p1.sx, p2.sy - p1.sy);
          if (dist < 220) {
            const midX = (p1.sx + p2.sx) / 2;
            const midY = (p1.sy + p2.sy) / 2 - 35; // Arching curve upward

            ctx.beginPath();
            ctx.moveTo(p1.sx, p1.sy);
            ctx.quadraticCurveTo(midX, midY, p2.sx, p2.sy);
            ctx.strokeStyle = "rgba(0, 212, 255, 0.35)";
            ctx.lineWidth = 1.2;
            ctx.stroke();

            // Moving packet dot along the arc
            const prog = ((rotY * 2.5 + i) % 1);
            const qx = (1 - prog) * (1 - prog) * p1.sx + 2 * (1 - prog) * prog * midX + prog * prog * p2.sx;
            const qy = (1 - prog) * (1 - prog) * p1.sy + 2 * (1 - prog) * prog * midY + prog * prog * p2.sy;

            ctx.beginPath();
            ctx.arc(qx, qy, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "#ffffff";
            ctx.shadowColor = "#00d4ff";
            ctx.shadowBlur = 8;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        }
      }

      animId = requestAnimationFrame(renderGlobe);
    };

    renderGlobe();
    return () => cancelAnimationFrame(animId);
  }, [introState]);

  return (
    <div className="min-h-screen bg-[#060a13] text-[#f1f5f9] relative overflow-x-hidden selection:bg-[#1d64ec]/30 selection:text-[#00d4ff]">
      <AnimatePresence mode="wait">
        {/* ========================================================= */}
        {/* 1. SPLASH SCREEN (PRESERVED VERBATIM)                      */}
        {/* ========================================================= */}
        {introState === "splash" ? (
          <motion.div
            key="splash"
            exit={{ opacity: 0, transition: { duration: 0.5 } }}
            className="fixed inset-0 z-50 bg-[#060a13] flex flex-col items-center justify-center"
          >
            <canvas ref={splashCanvasRef} className="absolute inset-0 w-full h-full" />

            <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-md">
              <div className="w-20 h-20 rounded-2xl bg-[#0c1426]/90 border border-[#00d4ff]/40 flex items-center justify-center mb-6 shadow-[0_0_35px_rgba(0,212,255,0.35)] backdrop-blur-md">
                <span className="text-[#00d4ff] font-bold text-3xl font-mono tracking-tighter">A</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-[0.3em] text-white font-sans">
                AEGIS
              </h1>
              <p className="text-[11px] font-mono tracking-[0.25em] text-[#00d4ff] uppercase mt-2">
                AUTONOMOUS DIGITAL IMMUNE SYSTEM
              </p>
              <p className="text-xs text-[#64748b] mt-4 italic">
                See the threats before they find you.
              </p>

              <div className="w-64 mt-8">
                <div className="h-1.5 bg-[#0f192d] rounded-full overflow-hidden border border-[#182846]">
                  <div
                    className="h-full bg-[#00d4ff] transition-all duration-75 shadow-[0_0_10px_#00d4ff]"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono text-[#64748b] mt-2">
                  <span>Initializing...</span>
                  <span>{progress}%</span>
                </div>
              </div>

              <button
                onClick={() => {
                  sessionStorage.setItem("aegis_splash_seen", "true");
                  setIntroState("ready");
                }}
                className="mt-6 text-[11px] text-[#64748b] hover:text-[#00d4ff] transition-colors"
              >
                Skip intro →
              </button>
            </div>
          </motion.div>
        ) : (
          /* ========================================================= */
          /* 2. LANDING PAGE (MATCHING REFERENCE SCREEN 2 EXACTLY)      */
          /* ========================================================= */
          <motion.div
            key="home"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col min-h-screen relative"
          >
            <CyberBackground />
            {/* Top Navigation Bar */}
            <header className="h-20 border-b border-[#182846] bg-[#060a13]/85 backdrop-blur-md sticky top-0 z-40 px-6 sm:px-12 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl font-black tracking-[0.25em] text-white font-sans">
                  A E G I S
                </span>
              </div>

              <nav className="hidden md:flex items-center gap-8 text-sm text-[#94a3b8]">
                <a href="#home" className="text-white hover:text-[#00d4ff] transition-colors font-medium">Home</a>
                <a href="#features" className="hover:text-white transition-colors">Features</a>
                <a href="#about" className="hover:text-white transition-colors">About</a>
                <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              </nav>

              <div className="flex items-center gap-4">
                <Link
                  href="/login"
                  className="text-sm text-[#94a3b8] hover:text-white transition-colors hidden sm:block font-medium"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="bg-[#1d64ec] hover:bg-[#2b72fb] text-white px-6 py-2.5 rounded-full text-sm font-semibold transition-all shadow-[0_0_20px_rgba(29,100,236,0.4)]"
                >
                  Get Started
                </Link>
              </div>
            </header>

            {/* Hero Section */}
            <section id="home" className="relative pt-12 pb-16 px-6 sm:px-12 max-w-7xl mx-auto w-full flex-1 flex flex-col justify-center">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Column (Content) */}
                <div className="lg:col-span-6 space-y-6">
                  {/* Badge */}
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0a1120] border border-[#182846] text-[#00d4ff] text-xs font-semibold shadow-sm">
                    <Shield className="w-3.5 h-3.5 text-[#00d4ff]" />
                    <span>AI-Powered Cyber Protection</span>
                  </div>

                  {/* Headline */}
                  <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-white leading-[1.12] tracking-tight">
                    Your Digital Life Deserves a Stronger Defense
                  </h1>

                  {/* Subtext */}
                  <p className="text-base sm:text-lg text-[#94a3b8] max-w-xl leading-relaxed">
                    AEGIS maps your digital presence, finds real risks, simulates attacks and helps you stay one step ahead.
                  </p>

                  {/* CTA Buttons */}
                  <div className="flex flex-wrap items-center gap-4 pt-3">
                    <Link
                      href="/signup"
                      className="bg-[#1d64ec] hover:bg-[#2b72fb] text-white px-8 py-3.5 rounded-full font-semibold text-sm transition-all shadow-[0_0_25px_rgba(29,100,236,0.4)] flex items-center gap-2"
                    >
                      Get Started
                    </Link>
                    <Link
                      href="/dashboard"
                      className="bg-[#0a1120] hover:bg-[#0f192d] border border-[#182846] hover:border-[#243c68] text-white px-7 py-3.5 rounded-full font-semibold text-sm transition-all flex items-center gap-2"
                    >
                      <Play className="w-4 h-4 fill-current text-[#00d4ff]" />
                      Watch Demo
                    </Link>
                  </div>
                </div>

                {/* Right Column (Cyber Globe + Floating Live Threats Card) */}
                <div className="lg:col-span-6 relative flex items-center justify-center">
                  <div className="w-[440px] sm:w-[480px] h-[440px] sm:h-[480px] relative flex items-center justify-center">
                    {/* The 3D Cyber Globe (Guaranteed rendering) */}
                    <HeroCyberGlobe />

                    {/* Floating Card: Global Threats (Live) matching reference */}
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="absolute top-6 -right-2 sm:right-0 bg-[#0a1120]/90 border border-[#182846] rounded-2xl p-5 shadow-2xl backdrop-blur-md w-60 z-20"
                    >
                      <div className="flex items-center justify-between mb-3 border-b border-[#182846] pb-2.5">
                        <span className="text-xs font-semibold text-white">Global Threats (Live)</span>
                        <span className="w-2 h-2 rounded-full bg-[#ef4444] animate-pulse" />
                      </div>

                      <div className="space-y-3 text-xs font-mono">
                        <div className="flex items-center justify-between">
                          <span className="text-[#00d4ff] font-bold">12.4M</span>
                          <span className="text-[#64748b] text-[11px]">Malicious URLs</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#ef4444] font-bold">3.2M</span>
                          <span className="text-[#64748b] text-[11px]">Phishing Attempts</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#f59e0b] font-bold">1.1M</span>
                          <span className="text-[#64748b] text-[11px]">Data Breaches</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#10b981] font-bold">540K</span>
                          <span className="text-[#64748b] text-[11px]">New Vulnerabilities</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Bottom 4-Column Metric Bar (Screen 2 reference) */}
              <div className="mt-14 pt-8 border-t border-[#182846] grid grid-cols-2 md:grid-cols-4 gap-6 text-center sm:text-left">
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black font-mono text-white">10K+</div>
                  <div className="text-xs text-[#94a3b8]">Users Protected</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black font-mono text-white">2M+</div>
                  <div className="text-xs text-[#94a3b8]">Threats Analyzed</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black font-mono text-white">99.7%</div>
                  <div className="text-xs text-[#94a3b8]">Detection Accuracy</div>
                </div>
                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-black font-mono text-white">24/7</div>
                  <div className="text-xs text-[#94a3b8]">AI Monitoring</div>
                </div>
              </div>
            </section>

            {/* Core Features Preview Section */}
            <section id="features" className="py-20 px-6 sm:px-12 bg-[#0a1120]/40 border-t border-[#182846]">
              <div className="max-w-7xl mx-auto space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-3">
                  <h2 className="text-xs font-mono uppercase tracking-widest text-[#00d4ff]">Autonomous Defense Architecture</h2>
                  <h3 className="text-3xl sm:text-4xl font-bold text-white">The Living Digital Twin</h3>
                  <p className="text-sm text-[#94a3b8]">
                    Continuous correlation between your digital presence, credential disclosures, public records, and dark web activity.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="aegis-card p-6 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#00d4ff]/10 border border-[#00d4ff]/30 flex items-center justify-center text-[#00d4ff]">
                      <Activity className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Digital Twin Graph</h4>
                    <p className="text-xs text-[#94a3b8] leading-relaxed">
                      Models devices, email addresses, SaaS accounts, and exposures into a real graph database to predict attack paths.
                    </p>
                    <Link href="/twin" className="inline-flex items-center gap-1.5 text-xs text-[#00d4ff] font-medium pt-2">
                      Explore Twin <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="aegis-card p-6 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#6366f1]/10 border border-[#6366f1]/30 flex items-center justify-center text-[#6366f1]">
                      <Zap className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-white">Attack Simulation</h4>
                    <p className="text-xs text-[#94a3b8] leading-relaxed">
                      Replays multi-stage attack scenarios to identify credential stuffing, lateral movement, and identity takeover vulnerability.
                    </p>
                    <Link href="/attack-simulation" className="inline-flex items-center gap-1.5 text-xs text-[#6366f1] font-medium pt-2">
                      View Simulations <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="aegis-card p-6 space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30 flex items-center justify-center text-[#f59e0b]">
                      <Terminal className="w-5 h-5" />
                    </div>
                    <h4 className="text-lg font-bold text-white">AI Security Copilot</h4>
                    <p className="text-xs text-[#94a3b8] leading-relaxed">
                      Grounded reasoning over your specific exposure evidence. Ask why your score changed or which finding to prioritize.
                    </p>
                    <Link href="/copilot" className="inline-flex items-center gap-1.5 text-xs text-[#f59e0b] font-medium pt-2">
                      Talk to Copilot <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Footer */}
            <footer className="py-8 px-6 sm:px-12 border-t border-[#182846] bg-[#060a13] text-xs text-[#64748b] flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[#00d4ff] font-bold">AEGIS</span>
                <span>— Autonomous Digital Immune System</span>
              </div>
              <div className="flex items-center gap-6">
                <Link href="/login" className="hover:text-white transition-colors">Sign In</Link>
                <Link href="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
                <Link href="/settings" className="hover:text-white transition-colors">Settings</Link>
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
