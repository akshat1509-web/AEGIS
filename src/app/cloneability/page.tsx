"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye, Mic, Camera, IdCard, Pen, Users, AlertTriangle,
  ChevronDown, ChevronUp, Shield, Upload, FileAudio, FileImage,
  RefreshCw, Check, ArrowRight, X
} from "lucide-react";
import { DEMO_CLONEABILITY } from "@/lib/demo-data";
import { getRiskColor, getRiskLabel } from "@/lib/utils";

const ICON_MAP: Record<string, any> = {
  mic: Mic, camera: Camera, "id-card": IdCard, pen: Pen, users: Users,
};

export default function CloneabilityPage() {
  const [expanded, setExpanded] = useState<number | null>(0);

  // Biometric Scanner States
  const [activeFile, setActiveFile] = useState<"voice" | "face" | null>(null);
  const [fileName, setFileName] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [scanComplete, setScanComplete] = useState(false);

  // Mitigation Checklist States
  const [optOutVoice, setOptOutVoice] = useState(false);
  const [optOutFace, setOptOutFace] = useState(false);
  const [optOutId, setOptOutId] = useState(false);
  const [optOutText, setOptOutText] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  // Recalculated overall score based on mitigations and scan findings
  const getOverallScore = () => {
    let score = DEMO_CLONEABILITY.overall;
    if (scanComplete) score = Math.min(96, score + 12); // scan exposes more details, increasing score
    if (optOutVoice) score -= 15;
    if (optOutFace) score -= 18;
    if (optOutId) score -= 12;
    if (optOutText) score -= 8;
    return Math.max(12, score);
  };

  const overallColor = getRiskColor(getOverallScore());

  // Canvas biometrics animator
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    let tick = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      tick++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      if (activeFile === "voice") {
        // Draw Sine Wave Spectrogram (Voice)
        ctx.strokeStyle = "rgba(0, 255, 209, 0.4)";
        ctx.lineWidth = 2;
        const amplitude = 35;
        
        // Draw 3 layers of sine waves
        for (let wave = 0; wave < 3; wave++) {
          ctx.beginPath();
          const speed = 0.04 + wave * 0.015;
          const frequency = 0.015 - wave * 0.003;
          ctx.strokeStyle = wave === 0 ? "rgba(0, 255, 209, 0.6)" : wave === 1 ? "rgba(124, 58, 237, 0.4)" : "rgba(255, 56, 100, 0.3)";
          
          for (let x = 0; x < w; x++) {
            const y = h / 2 + Math.sin(x * frequency + tick * speed) * amplitude * (0.4 + 0.6 * Math.sin(tick * 0.01));
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }

        // Draw frequency bars in background
        ctx.fillStyle = "rgba(0, 255, 209, 0.03)";
        const barWidth = 6;
        for (let i = 0; i < w; i += 12) {
          const barHeight = Math.abs(Math.sin(i * 0.05 + tick * 0.05)) * (h * 0.4);
          ctx.fillRect(i, h - barHeight, barWidth, barHeight);
        }
      } else if (activeFile === "face") {
        // Draw Face Mesh Scan target
        const cx = w / 2;
        const cy = h / 2;
        const r = Math.min(w, h) * 0.32;

        // Draw outer scanning circular HUD
        ctx.strokeStyle = "rgba(124, 58, 237, 0.2)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 1.2, 0, Math.PI * 2);
        ctx.stroke();

        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(tick * 0.005);
        ctx.strokeStyle = "rgba(124, 58, 237, 0.4)";
        ctx.setLineDash([4, 12]);
        ctx.beginPath();
        ctx.arc(0, 0, r * 1.1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        // Draw face mesh coordinates (nodes)
        const facePoints = [
          { x: 0, y: -r * 0.6 }, // forehead
          { x: -r * 0.35, y: -r * 0.2 }, { x: r * 0.35, y: -r * 0.2 }, // eyes
          { x: 0, y: r * 0.1 }, // nose
          { x: -r * 0.45, y: r * 0.2 }, { x: r * 0.45, y: r * 0.2 }, // cheekbones
          { x: -r * 0.25, y: r * 0.5 }, { x: r * 0.25, y: r * 0.5 }, // mouth edges
          { x: 0, y: r * 0.7 } // chin
        ];

        // Draw connecting vector grid lines
        ctx.strokeStyle = "rgba(124, 58, 237, 0.18)";
        ctx.lineWidth = 1;
        for (let i = 0; i < facePoints.length; i++) {
          for (let j = i + 1; j < facePoints.length; j++) {
            // Draw connection between coordinates
            ctx.beginPath();
            ctx.moveTo(cx + facePoints[i].x, cy + facePoints[i].y);
            ctx.lineTo(cx + facePoints[j].x, cy + facePoints[j].y);
            ctx.stroke();
          }
        }

        // Draw nodes
        facePoints.forEach(p => {
          ctx.beginPath();
          ctx.arc(cx + p.x, cy + p.y, 4, 0, Math.PI * 2);
          ctx.fillStyle = "#7C3AED";
          ctx.fill();
          
          // Green crosshair circle around eyes
          if (Math.abs(p.y + r * 0.2) < 5) {
            ctx.beginPath();
            ctx.arc(cx + p.x, cy + p.y, 10, 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(0, 255, 209, 0.6)";
            ctx.stroke();
          }
        });

        // Vertical scan line
        const scanY = cy - r * 1.3 + ((tick * 1.8) % (r * 2.6));
        ctx.strokeStyle = "rgba(0, 255, 209, 0.6)";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(cx - r * 1.3, scanY);
        ctx.lineTo(cx + r * 1.3, scanY);
        ctx.stroke();

        // Glow gradient along scan line
        const grad = ctx.createLinearGradient(0, scanY - 12, 0, scanY + 12);
        grad.addColorStop(0, "transparent");
        grad.addColorStop(0.5, "rgba(0, 255, 209, 0.12)");
        grad.addColorStop(1, "transparent");
        ctx.fillStyle = grad;
        ctx.fillRect(cx - r * 1.3, scanY - 12, r * 2.6, 24);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener("resize", resize);
    };
  }, [activeFile]);

  // Handle Mock File Drop/Click Selection
  const loadDemoFile = (type: "voice" | "face") => {
    setActiveFile(type);
    setScanComplete(false);
    setScanProgress(0);
    setScanLogs([]);
    if (type === "voice") {
      setFileName("voice_sample_podcast.wav (1.8MB)");
    } else {
      setFileName("avatar_photo_linkedin.png (920KB)");
    }
  };

  const triggerScan = () => {
    if (scanning || !activeFile) return;
    setScanning(true);
    setScanProgress(0);
    setScanLogs([`[BOOT] Loading biometric analyser mapping for ${fileName}...`]);

    const logs = activeFile === "voice" 
      ? [
          "[AUDIO] Pitch frequency mapping: 124Hz average",
          "[AUDIO] Analyzing formant distribution patterns...",
          "[AI] Stylometric model match with public podcast data (92%)",
          "[AI] Scraped vocal sample matches discovered in ElevenLabs registry",
          "[VOICE CLONEABILITY] Calculated clone difficulty index: 92/100 (Critical)",
          "[SCAN COMPLETE] Biometric clone profile constructed."
        ]
      : [
          "[BIOMETRICS] Detecting head tilt, yaw, and landmark keypoints...",
          "[BIOMETRICS] 68 coordinate vectors mapped on canvas mesh.",
          "[AI] Scraped photo matches discovered on corporate TechCorp website",
          "[AI] Face synthesis rendering profile: High Fidelity (82%)",
          "[FACE CLONEABILITY] Calculated deepfake vulnerability index: 82/100 (High)",
          "[SCAN COMPLETE] Biometric clone profile constructed."
        ];

    let progress = 0;
    const iv = setInterval(() => {
      progress += 5;
      setScanProgress(progress);

      const logIdx = Math.floor((progress / 100) * logs.length);
      setScanLogs(prev => {
        const next = [...prev];
        if (logs[logIdx] && !next.includes(logs[logIdx])) {
          next.push(logs[logIdx]);
        }
        return next;
      });

      if (progress >= 100) {
        clearInterval(iv);
        setScanning(false);
        setScanComplete(true);
      }
    }, 120);
  };

  const clearFile = () => {
    setActiveFile(null);
    setFileName("");
    setScanComplete(false);
    setScanProgress(0);
    setScanLogs([]);
  };

  return (
    <div className="min-h-screen bg-aegis-bg pt-24 text-white font-sans">
      
      {/* Header */}
      <div className="border-b border-aegis-border bg-[#0d0d14]/30">
        <div className="max-w-screen-xl mx-auto px-6 py-8">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-5 h-5 text-aegis-violet" />
            <span className="text-xs font-mono text-aegis-violet uppercase tracking-widest">Cloneability Analyzer</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">How Easily Can You Be Cloned?</h1>
          <p className="text-white/40 max-w-2xl">
            AI analyzes your publicly available voice samples, photos, writing patterns, and digital footprint to calculate how feasible it is for an attacker to clone your identity.
          </p>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-8 space-y-8">
        
        {/* ── NEW: DYNAMIC BIOMETRIC CLONING ANALYSER ZONE ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Upload & Controller */}
          <div className="lg:col-span-1 flex flex-col justify-between aegis-card p-6 border border-white/5 bg-black/25 relative min-h-[300px]">
            <div>
              <h3 className="text-sm font-semibold tracking-wider font-mono text-aegis-violet uppercase mb-3 flex items-center gap-1.5">
                <Upload className="w-4 h-4 text-aegis-violet" />
                Select Biometric File
              </h3>
              
              {!activeFile ? (
                <div className="flex flex-col gap-3 justify-center py-6">
                  <p className="text-xs text-white/40 text-center mb-2">
                    Drag and drop or choose a demo file below to analyze biometric clone vulnerability.
                  </p>
                  <button
                    onClick={() => loadDemoFile("voice")}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all text-xs font-semibold cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Mic className="w-4 h-4 text-[#00FFD1]" /> Load Demo Voice File
                    </span>
                    <span className="text-[10px] text-white/30 font-mono">.wav</span>
                  </button>
                  <button
                    onClick={() => loadDemoFile("face")}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] transition-all text-xs font-semibold cursor-pointer"
                  >
                    <span className="flex items-center gap-2">
                      <Camera className="w-4 h-4 text-aegis-violet" /> Load Demo Headshot Photo
                    </span>
                    <span className="text-[10px] text-white/30 font-mono">.png</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-4 py-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-white/[0.03] border border-white/10">
                    <div className="flex items-center gap-2 min-w-0">
                      {activeFile === "voice" ? <FileAudio className="w-5 h-5 text-aegis-teal flex-shrink-0" /> : <FileImage className="w-5 h-5 text-aegis-violet flex-shrink-0" />}
                      <span className="text-xs font-mono truncate text-white/80">{fileName}</span>
                    </div>
                    <button onClick={clearFile} className="text-white/30 hover:text-white/60 p-1 cursor-pointer">
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  {!scanComplete && (
                    <button
                      onClick={triggerScan}
                      disabled={scanning}
                      className="w-full py-3 bg-aegis-violet text-white rounded-lg text-xs font-bold font-mono hover:scale-[1.02] transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {scanning ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" /> ANALYSING BIOMETRICS ({scanProgress}%)
                        </>
                      ) : (
                        "RUN BIOMETRIC ANALYSIS"
                      )}
                    </button>
                  )}

                  {scanComplete && (
                    <div className="p-3 border border-[#00FFD1]/20 bg-[#00FFD1]/5 text-aegis-teal rounded-lg text-xs font-mono flex items-center gap-2">
                      <Check className="w-4 h-4" /> Biometric clone profile completed.
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Diagnostics Logs Feed */}
            {activeFile && (
              <div className="mt-4 border-t border-white/5 pt-4">
                <div className="text-[9px] font-mono text-white/30 uppercase mb-2">Diagnostic Scan Log</div>
                <div className="bg-black/40 border border-white/5 rounded-lg p-2.5 font-mono text-[9px] text-aegis-teal overflow-y-auto space-y-1 h-[90px] no-scrollbar">
                  {scanLogs.length > 0 ? (
                    scanLogs.map((log, idx) => <p key={idx} className="leading-tight">{log}</p>)
                  ) : (
                    <p className="text-white/20 italic">Awaiting analysis scan...</p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Active Biometrics Animation Canvas */}
          <div className="lg:col-span-2 aegis-card p-6 border border-white/5 bg-black/25 flex flex-col justify-between min-h-[300px]">
            <div className="text-xs font-mono text-white/40 uppercase mb-2">Biometric Spectrum Visualizer</div>
            
            <div className="flex-1 bg-black/30 border border-white/5 rounded-xl overflow-hidden relative min-h-[180px]">
              {activeFile ? (
                <canvas ref={canvasRef} className="w-full h-full" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 select-none">
                  <Upload className="w-10 h-10 text-white/10 mb-3" />
                  <p className="text-xs text-white/30 max-w-[240px]">Awaiting biometric file selection. Choose a voice snippet or headshot to visualize.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Overall Score */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="aegis-card rounded-2xl p-8 flex flex-col items-center justify-center text-center bg-[#0d0d14]/50">
              <div className="relative mb-6">
                <svg width="160" height="160" viewBox="0 0 160 160">
                  <circle cx="80" cy="80" r="65" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="10" />
                  <motion.circle
                    cx="80" cy="80" r="65"
                    fill="none"
                    stroke={overallColor}
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 65}`}
                    animate={{ strokeDashoffset: 2 * Math.PI * 65 * (1 - getOverallScore() / 100) }}
                    transition={{ duration: 1.0, ease: "easeOut" }}
                    transform="rotate(-90 80 80)"
                    style={{ filter: `drop-shadow(0 0 8px ${overallColor}60)` }}
                  />
                  <text x="80" y="75" textAnchor="middle" fill={overallColor} fontSize="32" fontWeight="700" fontFamily="JetBrains Mono">
                    {getOverallScore()}
                  </text>
                  <text x="80" y="98" textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize="11" fontFamily="Space Grotesk">
                    CLONE RISK
                  </text>
                </svg>
                <div className="absolute inset-0 rounded-full" style={{ boxShadow: `0 0 40px ${overallColor}20` }} />
              </div>
              <div className="text-xl font-bold" style={{ color: overallColor }}>
                {getRiskLabel(getOverallScore())} Risk
              </div>
              <p className="text-sm text-white/40 mt-2">
                Your identity cloneability risk estimates biometric synthesis feasibility.
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-3">
            {DEMO_CLONEABILITY.dimensions.map((dim, i) => {
              const Icon = ICON_MAP[dim.icon] || Eye;
              let score = dim.score;
              // Reduce dimensions based on mitigation states
              if (dim.type === "Voice Clone" && optOutVoice) score = Math.max(10, score - 30);
              if (dim.type === "Face Clone" && optOutFace) score = Math.max(10, score - 32);
              if (dim.type === "Identity Clone" && optOutId) score = Math.max(10, score - 24);
              if (dim.type === "Writing Style Clone" && optOutText) score = Math.max(10, score - 16);

              const color = getRiskColor(score);
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setExpanded(expanded === i ? null : i)}
                  className="aegis-card rounded-xl p-4 cursor-pointer hover:border-aegis-border-bright transition-all"
                >
                  <Icon className="w-5 h-5 mb-3" style={{ color }} />
                  <div className="text-xl font-bold font-mono mb-1" style={{ color }}>
                    {score}
                  </div>
                  <div className="text-xs text-white/60 mb-2">{dim.type}</div>
                  <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      animate={{ width: `${score}%` }}
                      transition={{ duration: 0.8 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: color }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Detail Cards */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-white">Risk Breakdown & Mitigations</h2>
          {DEMO_CLONEABILITY.dimensions.map((dim, i) => {
            const Icon = ICON_MAP[dim.icon] || Eye;
            let score = dim.score;
            let state = false;
            let toggleFn: any = null;

            if (dim.type === "Voice Clone") { score = optOutVoice ? Math.max(10, score - 30) : score; state = optOutVoice; toggleFn = setOptOutVoice; }
            if (dim.type === "Face Clone") { score = optOutFace ? Math.max(10, score - 32) : score; state = optOutFace; toggleFn = setOptOutFace; }
            if (dim.type === "Identity Clone") { score = optOutId ? Math.max(10, score - 24) : score; state = optOutId; toggleFn = setOptOutId; }
            if (dim.type === "Writing Style Clone") { score = optOutText ? Math.max(10, score - 16) : score; state = optOutText; toggleFn = setOptOutText; }

            const color = getRiskColor(score);
            const isOpen = expanded === i;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="aegis-card rounded-2xl overflow-hidden"
              >
                <div className="w-full flex items-center gap-4 p-5 text-left bg-white/[0.01]">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${color}15` }}>
                    <Icon className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="flex-1 cursor-pointer" onClick={() => setExpanded(isOpen ? null : i)}>
                    <div className="flex items-center gap-3">
                      <span className="font-semibold text-white">{dim.type}</span>
                      <span className={`px-2 py-0.5 rounded-full text-xs font-mono border ${
                        score > 80 ? "badge-critical" :
                        score > 60 ? "badge-high" :
                        score > 40 ? "badge-medium" : "badge-low"
                      }`}>
                        {score > 80 ? "CRITICAL" : score > 60 ? "HIGH" : score > 40 ? "MEDIUM" : "LOW"}
                      </span>
                    </div>
                    <p className="text-sm text-white/40 mt-0.5">{dim.description}</p>
                  </div>
                  
                  {/* Interactive toggle switch for fast testing */}
                  {toggleFn && (
                    <div className="flex items-center gap-2 border-l border-white/5 pl-4 mr-4">
                      <span className="text-[10px] font-mono text-white/35">Mitigate:</span>
                      <input
                        type="checkbox"
                        checked={state}
                        onChange={(e) => toggleFn(e.target.checked)}
                        className="rounded accent-aegis-teal border-white/20 bg-black cursor-pointer w-4 h-4"
                      />
                    </div>
                  )}

                  <div className="text-right mr-2 cursor-pointer" onClick={() => setExpanded(isOpen ? null : i)}>
                    <div className="text-2xl font-bold font-mono" style={{ color }}>{score}</div>
                    <div className="text-xs text-white/30">/100</div>
                  </div>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-white/30 cursor-pointer" onClick={() => setExpanded(null)} /> : <ChevronDown className="w-4 h-4 text-white/30 cursor-pointer" onClick={() => setExpanded(i)} />}
                </div>

                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-aegis-border px-5 pb-5 pt-4 bg-[#0a0a0f]/40"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-mono text-aegis-crimson uppercase tracking-widest mb-3">Data Sources Found</h4>
                        <div className="space-y-2">
                          {dim.sources.map((s, j) => (
                            <div key={j} className="flex items-center gap-2">
                              <AlertTriangle className="w-3 h-3 text-aegis-crimson flex-shrink-0" />
                              <span className="text-sm text-white/60">{s}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div>
                        <h4 className="text-xs font-mono text-aegis-teal uppercase tracking-widest mb-3">Recommended Mitigations</h4>
                        <div className="space-y-2">
                          {dim.mitigations.map((m, j) => (
                            <div key={j} className="flex items-center gap-2">
                              <Shield className="w-3 h-3 text-aegis-teal flex-shrink-0" />
                              <span className="text-sm text-white/60">{m}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
