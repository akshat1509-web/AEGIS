"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mail, Briefcase, Shield, Cloud, Smartphone, Cpu,
  Share2, Camera, AlertTriangle, CheckCircle, ChevronRight, X, ExternalLink
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DeviceTwinScanner } from "@/components/twin/DeviceTwinScanner";
import { DEMO_USER } from "@/lib/demo-data";

const GithubIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ className, style }: { className?: string; style?: React.CSSProperties }) => (
  <svg className={className} style={style} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface TwinNode {
  id: string;
  label: string;
  sublabel: string;
  icon: any;
  statusColor: string;
  iconBg: string;
  x: number;
  y: number;
  details: {
    type: string;
    exposures: number;
    description: string;
    findings: string[];
    risk: "Low" | "Medium" | "High" | "Critical";
  };
}

const TWIN_NODES: TwinNode[] = [
  {
    id: "work-email",
    label: "Work Email",
    sublabel: "No issues",
    icon: Briefcase,
    statusColor: "#10b981",
    iconBg: "#064e3b",
    x: 72,
    y: 20,
    details: {
      type: "Email & Workspace",
      exposures: 0,
      description: "Google Workspace corporate domain monitored for forwarding rules and unauthorized OAuth grants.",
      findings: ["SPF & DMARC strict alignment verified", "No breach records found in last 365 days"],
      risk: "Low",
    },
  },
  {
    id: "github",
    label: "Github",
    sublabel: "1 exposure",
    icon: GithubIcon,
    statusColor: "#f59e0b",
    iconBg: "#78350f",
    x: 82,
    y: 48,
    details: {
      type: "Code Repository",
      exposures: 1,
      description: "Public repositories scanned for accidentally committed secrets, tokens, or infrastructure metadata.",
      findings: ["Public repository contains dev environment config", "No active secret keys detected"],
      risk: "Medium",
    },
  },
  {
    id: "linkedin",
    label: "Linkedin",
    sublabel: "2 exposures",
    icon: LinkedinIcon,
    statusColor: "#00d4ff",
    iconBg: "#0c4a6e",
    x: 74,
    y: 78,
    details: {
      type: "Professional Network",
      exposures: 2,
      description: "Public OSINT scraping profile containing organizational connections, job title, and company hierarchy.",
      findings: ["Historical breach inclusion (2021 data scrape)", "High profile visibility facilitates spear-phishing"],
      risk: "High",
    },
  },
  {
    id: "other-accounts",
    label: "Other Accounts",
    sublabel: "5 accounts",
    icon: Camera,
    statusColor: "#00d4ff",
    iconBg: "#1e3a8a",
    x: 50,
    y: 88,
    details: {
      type: "Consumer Accounts",
      exposures: 1,
      description: "Monitored consumer accounts including Canva, Dropbox, Gravatar, and Adobe.",
      findings: ["Canva bcrypt password hash in breach dump", "Gravatar email hash indexed publicly"],
      risk: "Medium",
    },
  },
  {
    id: "cloud-storage",
    label: "Cloud Storage",
    sublabel: "1 exposure",
    icon: Cloud,
    statusColor: "#00d4ff",
    iconBg: "#1e3a8a",
    x: 24,
    y: 80,
    details: {
      type: "Cloud Infrastructure",
      exposures: 1,
      description: "AWS and GCP storage buckets associated with verified domains.",
      findings: ["Public read bucket on secondary subdomain", "Access logging enabled"],
      risk: "High",
    },
  },
  {
    id: "devices",
    label: "Devices",
    sublabel: "4 devices",
    icon: Smartphone,
    statusColor: "#00d4ff",
    iconBg: "#1e3a8a",
    x: 16,
    y: 52,
    details: {
      type: "Hardware Endpoint",
      exposures: 1,
      description: "Telemetry from macOS, iOS, and Linux workstations with local browser checks.",
      findings: ["Chrome browser outdated on primary workstation", "System integrity protection enabled"],
      risk: "Medium",
    },
  },
  {
    id: "social-media",
    label: "Social Media",
    sublabel: "3 accounts",
    icon: Share2,
    statusColor: "#00d4ff",
    iconBg: "#1e3a8a",
    x: 22,
    y: 22,
    details: {
      type: "Social Footprint",
      exposures: 0,
      description: "Twitter/X, Instagram, and Reddit presence indexed for username reuse.",
      findings: ["No credential reuse with email accounts", "2FA active across all platforms"],
      risk: "Low",
    },
  },
  {
    id: "personal-email",
    label: "Personal Email",
    sublabel: "2 exposures",
    icon: Mail,
    statusColor: "#ef4444",
    iconBg: "#7f1d1d",
    x: 48,
    y: 12,
    details: {
      type: "Primary Identity",
      exposures: 2,
      description: "Primary personal email address found in 3 major credential dumps.",
      findings: ["Plaintext password leaked in combo list", "Target of active phishing campaigns"],
      risk: "Critical",
    },
  },
];

export default function DigitalTwinPage() {
  const [viewMode, setViewMode] = useState<"blueprint" | "graph" | "list">("blueprint");
  const [selectedNode, setSelectedNode] = useState<TwinNode | null>(TWIN_NODES[0]);

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto">
        {/* Header matching Screen 5 Reference */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs font-black tracking-[0.25em] text-[#00d4ff] uppercase mb-1">
              A E G I S
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Your Digital Twin
            </h1>
            <p className="text-xs sm:text-sm text-[#94a3b8] mt-1">
              Live virtual clone of your machine (ANSHUL) and identity footprint.
            </p>
          </div>

          {/* 3-Way Mode Toggle */}
          <div className="inline-flex p-1 bg-[#0a1120] border border-[#182846] rounded-xl flex-wrap gap-1">
            <button
              onClick={() => setViewMode("blueprint")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 ${
                viewMode === "blueprint"
                  ? "bg-[#1d64ec] text-white shadow-[0_0_12px_rgba(29,100,236,0.4)]"
                  : "text-[#8da4c4] hover:text-white"
              }`}
            >
              <Cpu className="w-3.5 h-3.5 text-[#00d4ff]" />
              3D Device Blueprint & Scan
            </button>
            <button
              onClick={() => setViewMode("graph")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                viewMode === "graph"
                  ? "bg-[#1d64ec] text-white shadow-[0_0_12px_rgba(29,100,236,0.4)]"
                  : "text-[#8da4c4] hover:text-white"
              }`}
            >
              Identity Graph
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                viewMode === "list"
                  ? "bg-[#1d64ec] text-white shadow-[0_0_12px_rgba(29,100,236,0.4)]"
                  : "text-[#8da4c4] hover:text-white"
              }`}
            >
              Asset List
            </button>
          </div>
        </div>

        {/* Main Content Area */}
        {viewMode === "blueprint" ? (
          <DeviceTwinScanner />
        ) : viewMode === "graph" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Graph Visualizer Canvas (Screen 5 Centerpiece) */}
            <div className="lg:col-span-8 aegis-card relative overflow-hidden h-[540px] flex items-center justify-center p-4">
              {/* Radial Cyber Ambient Glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at 50% 50%, rgba(29, 100, 236, 0.12) 0%, transparent 70%)"
                }}
              />

              {/* Connecting Lines SVG */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {TWIN_NODES.map((node) => (
                  <line
                    key={node.id}
                    x1="50%"
                    y1="50%"
                    x2={`${node.x}%`}
                    y2={`${node.y}%`}
                    stroke={node.statusColor}
                    strokeWidth={selectedNode?.id === node.id ? "2.5" : "1.2"}
                    strokeDasharray={node.statusColor === "#ef4444" ? "3 3" : undefined}
                    opacity={selectedNode?.id === node.id ? "0.9" : "0.4"}
                  />
                ))}
              </svg>

              {/* Center "You" Node */}
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute z-20 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                onClick={() => setSelectedNode(null)}
              >
                <div className="w-24 h-24 rounded-full bg-[#0a1428] border-2 border-[#00d4ff] flex flex-col items-center justify-center shadow-[0_0_35px_rgba(0,212,255,0.45)] hover:scale-105 transition-transform">
                  <span className="text-white font-extrabold text-lg">You</span>
                  <span className="text-[11px] text-[#00d4ff] font-mono font-semibold mt-0.5">{DEMO_USER.name}</span>
                </div>
              </motion.div>

              {/* Radial Nodes matching Screen 5 layout */}
              {TWIN_NODES.map((node) => {
                const Icon = node.icon;
                const isSelected = selectedNode?.id === node.id;
                return (
                  <motion.div
                    key={node.id}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
                    onClick={() => setSelectedNode(node)}
                    whileHover={{ scale: 1.1 }}
                  >
                    <div className="flex flex-col items-center">
                      <div
                        className="w-13 h-13 rounded-full flex items-center justify-center border transition-all duration-200"
                        style={{
                          backgroundColor: node.iconBg,
                          borderColor: isSelected ? "#ffffff" : node.statusColor,
                          boxShadow: isSelected ? `0 0 25px ${node.statusColor}` : `0 0 12px ${node.statusColor}50`,
                        }}
                      >
                        <Icon className="w-6 h-6" style={{ color: "#ffffff" }} />
                      </div>
                      <div className="mt-2 text-center whitespace-nowrap">
                        <span className="text-xs font-bold text-white block group-hover:text-[#00d4ff] transition-colors">
                          {node.label}
                        </span>
                        <span
                          className="text-[11px] font-mono font-medium block"
                          style={{ color: node.statusColor }}
                        >
                          {node.sublabel}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}

              <div className="absolute bottom-4 left-5 text-xs text-[#64748b]">
                Click any node to inspect exposure metrics & telemetry provenance
              </div>
            </div>

            {/* Right Node Detail Inspector */}
            <div className="lg:col-span-4 aegis-card p-6 flex flex-col justify-between h-[540px]">
              {selectedNode ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between border-b border-[#182846] pb-4">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-11 h-11 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: selectedNode.iconBg }}
                      >
                        <selectedNode.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white">{selectedNode.label}</h3>
                        <p className="text-xs text-[#64748b]">{selectedNode.details.type}</p>
                      </div>
                    </div>
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-mono font-semibold ${
                        selectedNode.details.risk === "Critical"
                          ? "badge-critical"
                          : selectedNode.details.risk === "High"
                          ? "badge-high"
                          : selectedNode.details.risk === "Medium"
                          ? "badge-medium"
                          : "badge-low"
                      }`}
                    >
                      {selectedNode.details.risk}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold text-[#8da4c4] uppercase tracking-wider mb-1.5">
                      Description
                    </h4>
                    <p className="text-xs text-[#cbd5e1] leading-relaxed">
                      {selectedNode.details.description}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-semibold text-[#8da4c4] uppercase tracking-wider">
                      Security Evidence
                    </h4>
                    {selectedNode.details.findings.map((f, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-xl bg-[#0f192d] border border-[#182846] text-xs text-[#f1f5f9] flex items-start gap-2.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff] mt-1.5 flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-3 text-[#64748b]">
                  <Shield className="w-12 h-12 text-[#1d64ec]/40" />
                  <p className="text-xs max-w-xs">Select any node on the graph to inspect exposure metrics and connected attack pathways.</p>
                </div>
              )}

              <div className="pt-4 border-t border-[#182846]">
                <button className="w-full py-2.5 rounded-xl bg-[#0f192d] hover:bg-[#15223c] border border-[#182846] text-xs text-[#00d4ff] font-semibold transition-colors flex items-center justify-center gap-1.5">
                  Launch Asset Scan <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* List View Mode */
          <div className="aegis-card divide-y divide-[#182846]">
            {TWIN_NODES.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.id}
                  className="p-4 sm:p-5 flex items-center justify-between hover:bg-[#0f192d]/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: node.iconBg }}
                    >
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{node.label}</h3>
                      <p className="text-xs text-[#64748b]">{node.details.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span
                      className="text-xs font-mono font-semibold"
                      style={{ color: node.statusColor }}
                    >
                      {node.sublabel}
                    </span>
                    <button
                      onClick={() => {
                        setSelectedNode(node);
                        setViewMode("graph");
                      }}
                      className="text-xs text-[#00d4ff] hover:underline"
                    >
                      View in Graph →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
