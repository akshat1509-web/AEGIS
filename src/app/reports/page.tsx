"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText, Download, Plus, Shield, CheckCircle2,
  Calendar, ArrowDownToLine, Loader2
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_REPORTS, DEMO_USER } from "@/lib/demo-data";

export default function ReportsPage() {
  const [generating, setGenerating] = useState(false);
  const [downloadingId, setDownloadingId] = useState<string | null>(null);

  const reports = [
    {
      id: "rep-1",
      title: "Full Security Report",
      desc: "Complete analysis of your digital security",
      iconColor: "#00d4ff",
      iconBg: "rgba(0,212,255,0.12)",
      date: "Generated Sep 9, 2026",
    },
    {
      id: "rep-2",
      title: "Vulnerability Report",
      desc: "Detailed list of vulnerabilities",
      iconColor: "#6366f1",
      iconBg: "rgba(99,102,241,0.12)",
      date: "Generated Sep 8, 2026",
    },
    {
      id: "rep-3",
      title: "Attack Simulation Report",
      desc: "Step-by-step attack path analysis",
      iconColor: "#f59e0b",
      iconBg: "rgba(245,158,11,0.12)",
      date: "Generated Sep 7, 2026",
    },
    {
      id: "rep-4",
      title: "Remediation Report",
      desc: "Recommended actions and guidelines",
      iconColor: "#ef4444",
      iconBg: "rgba(239,68,68,0.12)",
      date: "Generated Sep 6, 2026",
    },
  ];

  const handleDownload = (id: string, title: string, type: "JSON" | "PDF") => {
    setDownloadingId(`${id}-${type}`);
    setTimeout(() => {
      // Create a genuine downloadable text/json report file
      const reportData = {
        platform: "AEGIS Autonomous Digital Immune System",
        reportType: title,
        targetUser: DEMO_USER.name,
        targetEmail: DEMO_USER.email,
        riskScore: DEMO_USER.riskScore,
        generatedAt: new Date().toISOString(),
        summary: "Executive audit covering 12 vulnerabilities, digital twin relationships, and continuous threat monitoring.",
      };

      const blob = new Blob([JSON.stringify(reportData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `AEGIS_${title.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      setDownloadingId(null);
    }, 600);
  };

  const handleGenerateNew = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
    }, 1200);
  };

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-5xl mx-auto">
        {/* Header matching Screen 12 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Security Reports
            </h1>
            <p className="text-sm text-aegis-text-secondary mt-1">
              Download and share your security report.
            </p>
          </div>

          <button
            onClick={handleGenerateNew}
            disabled={generating}
            className="bg-[#1d64ec] hover:bg-[#2b72fb] text-white px-7 py-3 rounded-full font-semibold text-xs sm:text-sm transition-all shadow-[0_0_20px_rgba(29,100,236,0.4)] flex items-center gap-2 disabled:opacity-50"
          >
            {generating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Generate New Report
              </>
            )}
          </button>
        </div>

        {/* Report Cards matching Screen 12 */}
        <div className="space-y-4">
          {reports.map((r) => (
            <div
              key={r.id}
              className="aegis-card p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-aegis-cyan/30 transition-all"
            >
              {/* Left: Document Icon & Details */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border border-aegis-border/60"
                  style={{ backgroundColor: r.iconBg }}
                >
                  <FileText className="w-5 h-5" style={{ color: r.iconColor }} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white">{r.title}</h3>
                  <p className="text-xs text-aegis-text-secondary mt-0.5">{r.desc}</p>
                </div>
              </div>

              {/* Right: Download & PDF Action Buttons */}
              <div className="flex items-center gap-2.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-aegis-border/60">
                <button
                  onClick={() => handleDownload(r.id, r.title, "JSON")}
                  disabled={downloadingId === `${r.id}-JSON`}
                  className="px-4 py-2 rounded-xl bg-[#111d33] hover:bg-[#162544] border border-aegis-border text-xs text-white font-medium transition-colors flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5 text-aegis-cyan" />
                  Download
                </button>
                <button
                  onClick={() => handleDownload(r.id, r.title, "PDF")}
                  disabled={downloadingId === `${r.id}-PDF`}
                  className="px-4 py-2 rounded-xl bg-[#111d33] hover:bg-[#162544] border border-aegis-border text-xs text-aegis-text-secondary hover:text-white font-medium transition-colors"
                >
                  PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardShell>
  );
}
