"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Eye, Database, Globe, AlertTriangle, Shield, ExternalLink, Search,
  ChevronRight, X, Info, Lock, RefreshCw
} from "lucide-react";
import { DEMO_ATTACK_SURFACE } from "@/lib/demo-data";

interface ShadowNode {
  id: string;
  label: string;
  type: "root" | "hub" | "broker" | "profile" | "darkweb" | "email";
  color: string;
  size: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  meta?: any;
}

interface ShadowLink {
  source: string;
  target: string;
  type: string;
}

export default function ShadowPage() {
  const [activeTab, setActiveTab] = useState("brokers");
  const [optedOut, setOptedOut] = useState<string[]>([]);
  const [selectedNode, setSelectedNode] = useState<ShadowNode | null>(null);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Refs for tracking animation variables across loops without triggering full component updates
  const selectedNodeRef = useRef<ShadowNode | null>(null);
  const optedOutRef = useRef<string[]>([]);
  const draggedNodeRef = useRef<ShadowNode | null>(null);

  // Sync state variables to refs
  useEffect(() => {
    selectedNodeRef.current = selectedNode;
  }, [selectedNode]);

  useEffect(() => {
    optedOutRef.current = optedOut;
  }, [optedOut]);

  // Tabs for list view
  const tabs = [
    { id: "brokers", label: "Data Brokers", count: DEMO_ATTACK_SURFACE.databrokerListings.length },
    { id: "profiles", label: "Public Profiles", count: DEMO_ATTACK_SURFACE.publicProfiles.length },
    { id: "darkweb", label: "Dark Web", count: DEMO_ATTACK_SURFACE.darkWebMentions.length },
  ];

  // Helper: Request Opt-Out function
  const handleOptOut = (brokerName: string) => {
    if (!optedOut.includes(brokerName)) {
      setOptedOut((prev) => [...prev, brokerName]);
    }
  };

  // Helper: Get list of data broker points
  const getOptedOutCount = () => optedOut.length;

  // Graph Simulation Initializer
  const initGraph = (width: number, height: number) => {
    const cx = width / 2;
    const cy = height / 2;
    
    const nodes: ShadowNode[] = [
      { id: "user", label: "Alex Morgan", type: "root", color: "#00FFD1", size: 16, x: cx, y: cy, vx: 0, vy: 0 },
      { id: "hub-brokers", label: "Data Brokers", type: "hub", color: "#FF3864", size: 12, x: cx - 110, y: cy - 100, vx: 0, vy: 0 },
      { id: "hub-profiles", label: "Public Profiles", type: "hub", color: "#7C3AED", size: 12, x: cx + 110, y: cy - 100, vx: 0, vy: 0 },
      { id: "hub-darkweb", label: "Dark Web", type: "hub", color: "#FF3864", size: 12, x: cx + 110, y: cy + 100, vx: 0, vy: 0 },
      { id: "hub-emails", label: "Exposed Emails", type: "hub", color: "#FFB800", size: 12, x: cx - 110, y: cy + 100, vx: 0, vy: 0 },
    ];
    
    const links: ShadowLink[] = [
      { source: "user", target: "hub-brokers", type: "monitors" },
      { source: "user", target: "hub-profiles", type: "scans" },
      { source: "user", target: "hub-darkweb", type: "watches" },
      { source: "user", target: "hub-emails", type: "tracks" },
    ];
    
    // Data Brokers child nodes
    DEMO_ATTACK_SURFACE.databrokerListings.forEach((broker, idx, arr) => {
      const angle = (idx / arr.length) * Math.PI * 2;
      const x = cx - 150 + Math.cos(angle) * 70;
      const y = cy - 150 + Math.sin(angle) * 70;
      nodes.push({
        id: `broker-${broker.broker}`,
        label: broker.broker,
        type: "broker",
        color: "#FF3864",
        size: 7,
        x,
        y,
        vx: 0,
        vy: 0,
        meta: broker,
      });
      links.push({ source: "hub-brokers", target: `broker-${broker.broker}`, type: "listing" });
    });
    
    // Public Profiles child nodes
    DEMO_ATTACK_SURFACE.publicProfiles.forEach((profile, idx, arr) => {
      const angle = (idx / arr.length) * Math.PI * 2;
      const x = cx + 150 + Math.cos(angle) * 75;
      const y = cy - 150 + Math.sin(angle) * 75;
      nodes.push({
        id: `profile-${profile.platform}`,
        label: profile.platform,
        type: "profile",
        color: "#7C3AED",
        size: 7,
        x,
        y,
        vx: 0,
        vy: 0,
        meta: profile,
      });
      links.push({ source: "hub-profiles", target: `profile-${profile.platform}`, type: "profile" });
    });
    
    // Dark Web Mentions child nodes
    DEMO_ATTACK_SURFACE.darkWebMentions.forEach((mention, idx, arr) => {
      const angle = (idx / arr.length) * Math.PI * 2;
      const x = cx + 140 + Math.cos(angle) * 70;
      const y = cy + 140 + Math.sin(angle) * 70;
      nodes.push({
        id: `darkweb-${mention.source}`,
        label: mention.source,
        type: "darkweb",
        color: "#FF3864",
        size: 7,
        x,
        y,
        vx: 0,
        vy: 0,
        meta: mention,
      });
      links.push({ source: "hub-darkweb", target: `darkweb-${mention.source}`, type: "mention" });
    });
    
    // Exposed Emails child nodes
    DEMO_ATTACK_SURFACE.exposedEmails.forEach((email, idx, arr) => {
      const angle = (idx / arr.length) * Math.PI * 2;
      const x = cx - 140 + Math.cos(angle) * 70;
      const y = cy + 140 + Math.sin(angle) * 70;
      nodes.push({
        id: `email-${email.address}`,
        label: email.address.split("@")[0], // show username part for spacing
        type: "email",
        color: "#FFB800",
        size: 7,
        x,
        y,
        vx: 0,
        vy: 0,
        meta: email,
      });
      links.push({ source: "hub-emails", target: `email-${email.address}`, type: "exposure" });
    });
    
    return { nodes, links };
  };

  // Setup Canvas and Force Directed Physics Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;
    
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    
    const { nodes, links } = initGraph(canvas.width, canvas.height);
    const nodesRef = { current: nodes };
    const linksRef = { current: links };
    
    const handleResize = () => {
      const oldW = canvas.width;
      const oldH = canvas.height;
      resize();
      const dx = (canvas.width - oldW) / 2;
      const dy = (canvas.height - oldH) / 2;
      nodesRef.current.forEach((n) => {
        n.x += dx;
        n.y += dy;
      });
    };
    window.addEventListener("resize", handleResize);
    
    let animationFrameId: number;
    let hoveredNode: ShadowNode | null = null;
    
    const loop = () => {
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;
      
      ctx.clearRect(0, 0, W, H);
      
      // Draw background grid lines
      ctx.strokeStyle = "rgba(0,255,209,0.02)";
      ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      
      const draggedNode = draggedNodeRef.current;
      const localOptedOut = optedOutRef.current;
      const localSelected = selectedNodeRef.current;
      
      // PHYSICS CALCULATIONS
      // 1. Node Repulsion
      const repulsionStrength = 320;
      for (let i = 0; i < nodesRef.current.length; i++) {
        const n1 = nodesRef.current[i];
        for (let j = i + 1; j < nodesRef.current.length; j++) {
          const n2 = nodesRef.current[j];
          const dx = n2.x - n1.x;
          const dy = n2.y - n1.y;
          const distSq = dx * dx + dy * dy;
          const dist = Math.sqrt(distSq) || 0.1;
          
          const force = repulsionStrength / (distSq + 120);
          const fx = (dx / dist) * force;
          const fy = (dy / dist) * force;
          
          if (n1 !== draggedNode) {
            n1.vx -= fx;
            n1.vy -= fy;
          }
          if (n2 !== draggedNode) {
            n2.vx += fx;
            n2.vy += fy;
          }
        }
      }
      
      // 2. Link Attraction
      const linkStrength = 0.05;
      linksRef.current.forEach((link) => {
        const sourceNode = nodesRef.current.find((n) => n.id === link.source);
        const targetNode = nodesRef.current.find((n) => n.id === link.target);
        if (!sourceNode || !targetNode) return;
        
        const dx = targetNode.x - sourceNode.x;
        const dy = targetNode.y - sourceNode.y;
        const dist = Math.sqrt(dx * dx + dy * dy) || 0.1;
        
        let targetLen = 50;
        if (sourceNode.type === "root" && targetNode.type === "hub") {
          targetLen = 95;
        }
        
        const force = (dist - targetLen) * linkStrength;
        const fx = (dx / dist) * force;
        const fy = (dy / dist) * force;
        
        if (sourceNode !== draggedNode) {
          sourceNode.vx += fx;
          sourceNode.vy += fy;
        }
        if (targetNode !== draggedNode) {
          targetNode.vx -= fx;
          targetNode.vy -= fy;
        }
      });
      
      // 3. Gravity towards center
      const gravity = 0.012;
      nodesRef.current.forEach((n) => {
        if (n === draggedNode) return;
        n.vx += (cx - n.x) * gravity;
        n.vy += (cy - n.y) * gravity;
      });
      
      // 4. Update coordinates & apply damping
      const damping = 0.82;
      nodesRef.current.forEach((n) => {
        if (n === draggedNode) return;
        
        n.x += n.vx;
        n.y += n.vy;
        
        n.vx *= damping;
        n.vy *= damping;
        
        // Limits
        const pad = 20;
        if (n.x < pad) { n.x = pad; n.vx = 0; }
        if (n.x > W - pad) { n.x = W - pad; n.vx = 0; }
        if (n.y < pad) { n.y = pad; n.vy = 0; }
        if (n.y > H - pad) { n.y = H - pad; n.vy = 0; }
      });
      
      // DRAW CONNECTIONS
      linksRef.current.forEach((link) => {
        const sourceNode = nodesRef.current.find((n) => n.id === link.source);
        const targetNode = nodesRef.current.find((n) => n.id === link.target);
        if (!sourceNode || !targetNode) return;
        
        ctx.beginPath();
        ctx.moveTo(sourceNode.x, sourceNode.y);
        ctx.lineTo(targetNode.x, targetNode.y);
        
        let strokeStyle = "rgba(255,255,255,0.06)";
        let lineWidth = 1;
        
        if (sourceNode.type === "root" || targetNode.type === "root") {
          strokeStyle = "rgba(0, 255, 209, 0.12)";
          lineWidth = 1.2;
        } else if (link.type === "listing") {
          const brokerName = targetNode.label;
          const isOptedOut = localOptedOut.includes(brokerName);
          strokeStyle = isOptedOut ? "rgba(0, 255, 209, 0.05)" : "rgba(255, 56, 100, 0.1)";
        } else if (link.type === "mention") {
          strokeStyle = "rgba(255, 56, 100, 0.1)";
        } else if (link.type === "exposure") {
          strokeStyle = "rgba(255, 184, 0, 0.1)";
        }
        
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      });
      
      // DRAW NODES
      nodesRef.current.forEach((n) => {
        const isSelected = localSelected?.id === n.id;
        const isHovered = hoveredNode?.id === n.id;
        
        let color = n.color;
        if (n.type === "broker" && localOptedOut.includes(n.label)) {
          color = "#00FFD1"; // Turn green if opted out
        }
        
        const size = n.size;
        
        // Node Radial Pulse Glow
        const glow = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, size * 2.8);
        glow.addColorStop(0, `${color}25`);
        glow.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(n.x, n.y, size * 2.8, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();
        
        // Main Circle Body
        ctx.beginPath();
        ctx.arc(n.x, n.y, size, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? color : `${color}22`;
        ctx.fill();
        
        ctx.strokeStyle = isSelected || isHovered ? color : `${color}80`;
        ctx.lineWidth = isSelected ? 2.5 : isHovered ? 1.5 : 1;
        ctx.stroke();
        
        // Center core
        ctx.beginPath();
        ctx.arc(n.x, n.y, size * 0.35, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        
        // Render labels
        const shouldShowLabel = n.type === "root" || n.type === "hub" || isSelected || isHovered;
        ctx.font = `${n.type === "root" ? "12px" : n.type === "hub" ? "11px" : "10px"} 'Space Grotesk', sans-serif`;
        ctx.textAlign = "center";
        
        if (shouldShowLabel) {
          ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
          ctx.fillText(n.label, n.x, n.y + size + 13);
        } else {
          ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
          ctx.fillText(n.label, n.x, n.y + size + 13);
        }
      });
      
      animationFrameId = requestAnimationFrame(loop);
    };
    
    loop();
    
    // Mouse Interaction
    const getMousePos = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };
    
    const handleMouseDown = (e: MouseEvent) => {
      const pos = getMousePos(e);
      const foundNode = nodesRef.current.find((n) => {
        const dx = pos.x - n.x;
        const dy = pos.y - n.y;
        return Math.sqrt(dx * dx + dy * dy) < n.size + 7;
      });
      
      if (foundNode) {
        draggedNodeRef.current = foundNode;
        foundNode.vx = 0;
        foundNode.vy = 0;
      }
    };
    
    const handleMouseMove = (e: MouseEvent) => {
      const pos = getMousePos(e);
      
      if (draggedNodeRef.current) {
        draggedNodeRef.current.x = pos.x;
        draggedNodeRef.current.y = pos.y;
        draggedNodeRef.current.vx = 0;
        draggedNodeRef.current.vy = 0;
        return;
      }
      
      const foundNode = nodesRef.current.find((n) => {
        const dx = pos.x - n.x;
        const dy = pos.y - n.y;
        return Math.sqrt(dx * dx + dy * dy) < n.size + 7;
      }) || null;
      
      hoveredNode = foundNode;
      canvas.style.cursor = foundNode ? "pointer" : "default";
    };
    
    const handleMouseUp = (e: MouseEvent) => {
      if (draggedNodeRef.current) {
        draggedNodeRef.current = null;
      }
    };
    
    const handleMouseClick = (e: MouseEvent) => {
      const pos = getMousePos(e);
      const foundNode = nodesRef.current.find((n) => {
        const dx = pos.x - n.x;
        const dy = pos.y - n.y;
        return Math.sqrt(dx * dx + dy * dy) < n.size + 7;
      }) || null;
      
      setSelectedNode(foundNode);
    };
    
    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseup", handleMouseUp);
    canvas.addEventListener("click", handleMouseClick);
    
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseup", handleMouseUp);
      canvas.removeEventListener("click", handleMouseClick);
    };
  }, []);

  return (
    <div className="min-h-screen bg-aegis-bg pt-24 text-white">
      {/* Title Header Section */}
      <div className="border-b border-aegis-border bg-aegis-surface/30">
        <div className="max-w-screen-xl mx-auto px-6 py-8">
          <div className="flex items-center gap-2 mb-2">
            <Eye className="w-5 h-5 text-aegis-teal" />
            <span className="text-xs font-mono text-aegis-teal uppercase tracking-widest">Digital Shadow Twin Map</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Your Data's Digital Footprint</h1>
          <p className="text-white/40 max-w-2xl">
            Visualize connection pathways between your core identity, tracking data brokers, dark web databases, and public developer profiles.
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {[
              { label: "Active Brokers", value: DEMO_ATTACK_SURFACE.databrokerListings.length - getOptedOutCount(), color: "#FF3864", icon: Database },
              { label: "Public Profiles", value: DEMO_ATTACK_SURFACE.publicProfiles.length, color: "#7C3AED", icon: Globe },
              { label: "Dark Web Exposures", value: DEMO_ATTACK_SURFACE.darkWebMentions.length, color: "#FF3864", icon: AlertTriangle },
              { label: "Opted Out Brokers", value: getOptedOutCount(), color: "#00FFD1", icon: Shield },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="aegis-card rounded-xl p-4 bg-[#0b0b12] border border-white/[0.06]"
                >
                  <Icon className="w-4 h-4 mb-2" style={{ color: stat.color }} />
                  <div className="text-2xl font-bold font-mono" style={{ color: stat.color }}>{stat.value}</div>
                  <div className="text-xs text-white/40">{stat.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-6 py-8">
        
        {/* ── INTERACTIVE GRAPH VIEWPORTS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
          {/* Left: Canvas Graph (7 columns) */}
          <div className="lg:col-span-7 aegis-card rounded-2xl overflow-hidden relative bg-[#07070c] border border-white/[0.08]" style={{ height: 450 }}>
            <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
            <div className="absolute top-4 left-4 text-[10px] font-mono text-aegis-teal/70 tracking-wider">
              AEGIS · DIGITAL SHADOW RELATIONS
            </div>
            <div className="absolute bottom-4 left-4 text-[10px] text-white/40 font-mono">
              Drag nodes to rearrange · Click nodes to inspect parameters
            </div>
            
            {/* Map Legend */}
            <div className="absolute top-4 right-4 flex flex-col gap-1.5 bg-black/70 border border-white/[0.06] rounded-xl p-2.5">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#00FFD1" }} />
                <span className="text-[9px] font-mono text-white/60">Secured Core</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#FF3864" }} />
                <span className="text-[9px] font-mono text-white/60">Exposed Broker</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#7C3AED" }} />
                <span className="text-[9px] font-mono text-white/60">Public Profile</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: "#FFB800" }} />
                <span className="text-[9px] font-mono text-white/60">Exposed Email</span>
              </div>
            </div>
          </div>

          {/* Right: Inspector Details Card (5 columns) */}
          <div className="lg:col-span-5 h-[450px]">
            <AnimatePresence mode="wait">
              {selectedNode ? (
                <motion.div
                  key={selectedNode.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="aegis-card rounded-2xl p-5 h-full bg-[#0b0b12] border border-white/[0.08] flex flex-col justify-between"
                >
                  <div>
                    {/* Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div
                          className="text-[10px] font-mono uppercase tracking-widest mb-1"
                          style={{
                            color:
                              selectedNode.type === "broker" && optedOut.includes(selectedNode.label)
                                ? "#00FFD1"
                                : selectedNode.color,
                          }}
                        >
                          {selectedNode.type.toUpperCase()} NODE
                        </div>
                        <h3 className="text-xl font-bold text-white leading-tight">
                          {selectedNode.label}
                        </h3>
                      </div>
                      <button
                        onClick={() => setSelectedNode(null)}
                        className="text-white/40 hover:text-white/80 p-1 rounded-lg hover:bg-white/5 transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Content details depending on node type */}
                    <div className="space-y-4 overflow-y-auto max-h-[260px] pr-1 scrollbar-thin">
                      
                      {/* USER ROOT NODE */}
                      {selectedNode.type === "root" && (
                        <div className="space-y-3">
                          <p className="text-xs text-white/60 leading-normal">
                            This node represents your primary identity hub inside Aegis. It consolidates threat feeds from all connected endpoints.
                          </p>
                          <div className="border-t border-white/[0.06] pt-3">
                            <span className="text-[10px] font-mono text-white/40 block mb-1">AGGREGATED RISK STATE</span>
                            <span className="text-2xl font-bold font-mono text-aegis-crimson">74 / 100</span>
                            <span className="text-xs text-white/50 block mt-1">High Risk Threshold reached. Mitigate data leaks.</span>
                          </div>
                        </div>
                      )}

                      {/* HUB NODES */}
                      {selectedNode.type === "hub" && (
                        <div className="space-y-3">
                          <p className="text-xs text-white/60 leading-normal">
                            Category cluster aggregating tracking endpoints. Click surrounding child nodes to inspect detailed parameters.
                          </p>
                          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-white/40">Category Name:</span>
                              <span className="font-mono text-white font-bold">{selectedNode.label}</span>
                            </div>
                            <div className="flex items-center justify-between text-xs mt-2">
                              <span className="text-white/40">Exposed Elements:</span>
                              <span className="font-mono text-white font-bold">
                                {selectedNode.id === "hub-brokers"
                                  ? DEMO_ATTACK_SURFACE.databrokerListings.length
                                  : selectedNode.id === "hub-profiles"
                                  ? DEMO_ATTACK_SURFACE.publicProfiles.length
                                  : selectedNode.id === "hub-darkweb"
                                  ? DEMO_ATTACK_SURFACE.darkWebMentions.length
                                  : DEMO_ATTACK_SURFACE.exposedEmails.length}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* BROKER NODES */}
                      {selectedNode.type === "broker" && selectedNode.meta && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-white/40">Opt-Out Status:</span>
                            {optedOut.includes(selectedNode.meta.broker) ? (
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#00FFD1]/10 text-aegis-teal border border-[#00FFD1]/30">
                                OPTED OUT
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FF3864]/10 text-aegis-crimson border border-[#FF3864]/30 animate-pulse">
                                ACTIVE THREAT
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white/40">Category:</span>
                            <span className="text-white font-mono">{selectedNode.meta.category}</span>
                          </div>
                          
                          <div>
                            <span className="text-[10px] font-mono text-white/40 block mb-1.5">SCRAPED DATA PARAMS</span>
                            <div className="flex flex-wrap gap-1">
                              {selectedNode.meta.dataPoints.map((dp: string, idx: number) => (
                                <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-white/[0.04] border border-white/[0.06] text-white/70">
                                  {dp.replace(/_/g, " ")}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* PUBLIC PROFILE NODES */}
                      {selectedNode.type === "profile" && selectedNode.meta && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-white/40">Risk Level:</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              selectedNode.meta.riskLevel === "high" ? "bg-[#FF3864]/10 text-aegis-crimson border border-[#FF3864]/30" :
                              selectedNode.meta.riskLevel === "medium" ? "bg-[#FFB800]/10 text-aegis-amber border border-[#FFB800]/30" :
                              "bg-[#00FFD1]/10 text-aegis-teal border border-[#00FFD1]/30"
                            }`}>
                              {selectedNode.meta.riskLevel.toUpperCase()}
                            </span>
                          </div>
                          <div className="text-xs">
                            <span className="text-white/40 block mb-0.5">Profile Address:</span>
                            <a href={`https://${selectedNode.meta.url}`} target="_blank" rel="noreferrer" className="text-aegis-teal font-mono flex items-center gap-1 hover:underline">
                              {selectedNode.meta.url} <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono text-white/40 block mb-1.5">PUBLICLY SCRAPABLE DETAILS</span>
                            <div className="flex flex-wrap gap-1">
                              {selectedNode.meta.dataPoints.map((dp: string, idx: number) => (
                                <span key={idx} className="px-2 py-0.5 rounded text-[10px] bg-white/[0.04] border border-white/[0.06] text-white/70">
                                  {dp.replace(/_/g, " ")}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* DARK WEB NODES */}
                      {selectedNode.type === "darkweb" && selectedNode.meta && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white/40">Source Forum:</span>
                            <span className="text-white font-mono font-bold">{selectedNode.meta.source}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white/40">Incident Date:</span>
                            <span className="text-white font-mono">{new Date(selectedNode.meta.date).toLocaleDateString("en-IN")}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white/40">Leakage Type:</span>
                            <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#FF3864]/10 text-aegis-crimson border border-[#FF3864]/30">
                              {selectedNode.meta.type.replace(/_/g, " ").toUpperCase()}
                            </span>
                          </div>
                          <div className="bg-white/[0.02] border border-white/[0.05] rounded-xl p-3 mt-2">
                            <span className="text-[9px] font-mono text-white/40 block mb-1">ASSOCIATED IDENTITY DATA</span>
                            <span className="text-xs font-mono text-aegis-crimson/90 block">{selectedNode.meta.email}</span>
                            <div className="flex items-center justify-between mt-2 text-[10px]">
                              <span className="text-white/40">Match Confidence:</span>
                              <span className="font-bold text-aegis-amber font-mono">{Math.round(selectedNode.meta.confidence * 100)}%</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* EXPOSED EMAIL NODES */}
                      {selectedNode.type === "email" && selectedNode.meta && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white/40">Linked Address:</span>
                            <span className="text-white font-mono font-bold">{selectedNode.meta.address}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white/40">Recorded Breaches:</span>
                            <span className="text-aegis-crimson font-mono font-bold">{selectedNode.meta.breaches}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs">
                            <span className="text-white/40">Spam List Status:</span>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                              selectedNode.meta.spam ? "bg-[#FF3864]/10 text-aegis-crimson border border-[#FF3864]/30" : "bg-[#00FFD1]/10 text-aegis-teal border border-[#00FFD1]/30"
                            }`}>
                              {selectedNode.meta.spam ? "ACTIVE SPAM TARGET" : "CLEAN"}
                            </span>
                          </div>
                          <div className="text-xs text-white/50 italic bg-white/[0.02] border border-white/[0.05] p-2.5 rounded-lg leading-normal">
                            Critical recommendation: rotate passwords across all websites linked to this email vector immediately.
                          </div>
                        </div>
                      )}

                    </div>
                  </div>

                  {/* Inspector Footer Actions */}
                  <div className="pt-4 border-t border-white/[0.08] mt-4">
                    {selectedNode.type === "broker" && selectedNode.meta && (
                      <button
                        onClick={() => handleOptOut(selectedNode.meta.broker)}
                        disabled={optedOut.includes(selectedNode.meta.broker)}
                        className={`w-full py-2.5 rounded-xl text-xs font-semibold font-mono tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                          optedOut.includes(selectedNode.meta.broker)
                            ? "bg-[#00FFD1]/10 border border-[#00FFD1]/30 text-aegis-teal cursor-default"
                            : "bg-aegis-crimson text-black hover:scale-[1.02]"
                        }`}
                      >
                        <Shield className="w-4 h-4" />
                        {optedOut.includes(selectedNode.meta.broker) ? "OPT-OUT IN PROGRESS" : "REQUEST PUBLIC OPT-OUT"}
                      </button>
                    )}
                    {selectedNode.type === "profile" && selectedNode.meta && (
                      <a
                        href={`https://${selectedNode.meta.url}`}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full py-2.5 rounded-xl text-xs font-semibold font-mono tracking-wider bg-aegis-teal text-black hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Lock className="w-4 h-4" /> LOCK PRIVACY CONTROLS
                      </a>
                    )}
                    {selectedNode.type === "darkweb" && (
                      <a
                        href="/remediation"
                        className="w-full py-2.5 rounded-xl text-xs font-semibold font-mono tracking-wider bg-aegis-crimson text-black hover:scale-[1.02] transition-all flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <AlertTriangle className="w-4 h-4" /> GO TO REMEDIATION
                      </a>
                    )}
                    {selectedNode.type !== "broker" && selectedNode.type !== "profile" && selectedNode.type !== "darkweb" && (
                      <button
                        onClick={() => setSelectedNode(null)}
                        className="w-full py-2.5 rounded-xl text-xs font-semibold font-mono border border-white/10 hover:bg-white/5 transition-all"
                      >
                        CLOSE INSPECTOR
                      </button>
                    )}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="aegis-card rounded-2xl p-5 h-full bg-[#0b0b12] border border-white/[0.08] flex flex-col items-center justify-center text-center"
                >
                  <Eye className="w-8 h-8 text-white/20 mb-3" />
                  <h4 className="text-sm font-semibold text-white mb-1">Identity Inspector Idle</h4>
                  <p className="text-xs text-white/40 max-w-[220px] leading-normal">
                    Hover and click any parameter node in the relationship graph map to inspect credentials leak metadata.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* ── TABS FOR DETAILS LIST VIEW ── */}
        <div className="flex gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? "bg-aegis-teal/10 text-aegis-teal border border-aegis-teal/20"
                  : "text-white/40 hover:text-white/70 border border-transparent hover:border-aegis-border"
              }`}
            >
              {tab.label}
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-white/10 font-mono">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Brokers List Tab */}
        {activeTab === "brokers" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {DEMO_ATTACK_SURFACE.databrokerListings.map((broker, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="aegis-card rounded-xl p-5 bg-[#0b0b12] border border-white/[0.06]"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-semibold text-white">{broker.broker}</div>
                    <div className="text-xs text-white/40">{broker.category}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    {optedOut.includes(broker.broker) ? (
                      <span className="badge-low">Opted Out</span>
                    ) : (
                      <span className="badge-critical">ACTIVE</span>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {broker.dataPoints.map((dp, j) => (
                    <span key={j} className="px-2 py-0.5 rounded-full text-xs bg-aegis-crimson/10 text-aegis-crimson border border-aegis-crimson/20">
                      {dp.replace(/_/g, " ")}
                    </span>
                  ))}
                </div>
                {!optedOut.includes(broker.broker) && (
                  <button
                    onClick={() => handleOptOut(broker.broker)}
                    className="text-xs text-aegis-teal hover:text-aegis-teal/80 flex items-center gap-1 transition-colors font-mono cursor-pointer"
                  >
                    <Shield className="w-3 h-3" /> Request Opt-Out
                  </button>
                )}
              </motion.div>
            ))}
          </div>
        )}

        {/* Public Profiles Tab */}
        {activeTab === "profiles" && (
          <div className="space-y-3">
            {DEMO_ATTACK_SURFACE.publicProfiles.map((profile, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="aegis-card rounded-xl p-5 bg-[#0b0b12] border border-white/[0.06] flex items-center gap-4"
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-semibold text-white">{profile.platform}</span>
                    <span className={`${
                      profile.riskLevel === "high" ? "badge-high" :
                      profile.riskLevel === "medium" ? "badge-medium" : "badge-low"
                    }`}>{profile.riskLevel.toUpperCase()}</span>
                  </div>
                  <p className="text-xs text-white/40 font-mono mb-2">{profile.url}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {profile.dataPoints.map((dp, j) => (
                      <span key={j} className="px-2 py-0.5 rounded-full text-xs bg-aegis-violet/10 text-aegis-violet/80 border border-aegis-violet/20">
                        {dp.replace(/_/g, " ")}
                      </span>
                    ))}
                  </div>
                </div>
                <a href={`https://${profile.url}`} target="_blank" rel="noreferrer">
                  <ExternalLink className="w-4 h-4 text-white/30 hover:text-white transition-colors cursor-pointer" />
                </a>
              </motion.div>
            ))}
          </div>
        )}

        {/* Dark Web Tab */}
        {activeTab === "darkweb" && (
          <div className="space-y-4">
            <div className="aegis-card rounded-2xl p-6 border border-aegis-crimson/20 bg-aegis-crimson/5">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-aegis-crimson" />
                <span className="text-aegis-crimson font-semibold">Dark Web Exposure Detected</span>
              </div>
              <p className="text-sm text-white/60">
                Your email address has been detected in {DEMO_ATTACK_SURFACE.darkWebMentions.length} dark web sources. These are typically credential combo lists or breach datasets circulating on cybercriminal forums.
              </p>
            </div>
            {DEMO_ATTACK_SURFACE.darkWebMentions.map((mention, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="aegis-card rounded-xl p-5 bg-[#0b0b12] border border-white/[0.06]"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-semibold text-white">{mention.source}</div>
                    <div className="text-xs text-white/40">{new Date(mention.date).toLocaleDateString("en-IN")}</div>
                  </div>
                  <span className="badge-critical">{mention.type.replace(/_/g, " ").toUpperCase()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-mono text-aegis-crimson/80">{mention.email}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-white/40">Confidence:</span>
                    <span className="text-sm font-bold font-mono text-aegis-amber">
                      {Math.round(mention.confidence * 100)}%
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
