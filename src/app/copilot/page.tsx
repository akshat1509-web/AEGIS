"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot, Send, Shield, Sparkles, User, ArrowRight,
  HelpCircle, RefreshCw
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_USER } from "@/lib/demo-data";

interface Message {
  id: string;
  sender: "user" | "copilot";
  text: string;
  timestamp: string;
}

export default function CopilotPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "m-1",
      sender: "user",
      text: "What is my biggest security risk right now?",
      timestamp: "Just now",
    },
    {
      id: "m-2",
      sender: "copilot",
      text: "Your biggest security risk is a leaked email credential found in a recent data breach. This could allow attackers to access your linked accounts (e.g., GitHub, LinkedIn) through credential stuffing.\n\nI recommend changing the password immediately and enabling two-factor authentication.",
      timestamp: "Just now",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const quickPrompts = [
    "What is my biggest security risk right now?",
    "Why is my risk score calculated at Medium?",
    "Explain my exposed S3 bucket finding",
    "How do I protect against credential stuffing?",
  ];

  const handleSend = (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim()) return;

    const userMsg: Message = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: query,
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    setTimeout(() => {
      let reply =
        "Based on your Digital Twin telemetry, your exposure footprint is concentrated in primary email credential leaks and 1 public AWS bucket. Remediating these two reduces your estimated breach probability by 64%.";

      if (query.toLowerCase().includes("score") || query.toLowerCase().includes("medium")) {
        reply =
          "Your risk score is 62 (Medium). This reflects 12 detected exposures across 28 monitored accounts. The highest weightings stem from an unpatched OpenSSH vulnerability and a cracked plaintext credential dump from LinkedIn.";
      } else if (query.toLowerCase().includes("s3") || query.toLowerCase().includes("bucket")) {
        reply =
          "SecurityTrails indexed an S3 bucket linked to your domain with global read ACLs enabled. Any internet user can list its object keys. Navigate to Remediation -> Secure S3 Bucket to lock access.";
      }

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        sender: "copilot",
        text: reply,
        timestamp: "Just now",
      };

      setMessages((prev) => [...prev, aiMsg]);
      setLoading(false);
    }, 800);
  };

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-4xl mx-auto flex flex-col h-[calc(100vh-5rem)]">
        {/* Header matching Screen 11 */}
        <div className="flex items-center gap-3 border-b border-aegis-border/60 pb-4">
          <div className="w-10 h-10 rounded-xl bg-aegis-cyan/15 border border-aegis-cyan/30 flex items-center justify-center text-aegis-cyan shadow-[0_0_15px_rgba(0,212,255,0.2)]">
            <span className="font-mono font-bold text-lg">A</span>
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              AI Security Copilot
            </h1>
            <p className="text-xs text-aegis-text-secondary">
              Ask anything about your security.
            </p>
          </div>
        </div>

        {/* Message Thread Area */}
        <div className="flex-1 overflow-y-auto space-y-6 pr-2 no-scrollbar">
          {messages.map((m) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.sender === "user" ? (
                /* User Bubble matching Screen 11 right bubble */
                <div className="max-w-md bg-[#1d64ec] text-white px-5 py-3 rounded-2xl rounded-tr-sm font-medium text-sm shadow-[0_0_15px_rgba(29,100,236,0.35)]">
                  {m.text}
                </div>
              ) : (
                /* AI Copilot Bubble matching Screen 11 left card */
                <div className="flex items-start gap-3 max-w-xl">
                  <div className="w-9 h-9 rounded-full bg-[#0a1428] border border-[#00d4ff]/40 flex items-center justify-center text-[#00d4ff] flex-shrink-0 mt-1 shadow-[0_0_12px_rgba(0,212,255,0.25)]">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="aegis-card p-4 sm:p-5 rounded-2xl rounded-tl-sm text-sm text-[#cbd5e1] leading-relaxed whitespace-pre-line border border-[#182846] shadow-md">
                    {m.text}
                  </div>
                </div>
              )}
            </motion.div>
          ))}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-[#0a1428] border border-[#00d4ff]/40 flex items-center justify-center text-[#00d4ff]">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="aegis-card px-4 py-2.5 rounded-2xl text-xs text-[#8da4c4]">
                Analyzing twin telemetry and evidence graph...
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Chips */}
        <div className="flex flex-wrap gap-2 pt-2">
          {quickPrompts.slice(0, 2).map((p, i) => (
            <button
              key={i}
              onClick={() => handleSend(p)}
              className="text-[11px] px-3.5 py-1.5 rounded-full bg-[#0a1120] border border-[#182846] text-[#8da4c4] hover:text-[#00d4ff] hover:border-[#00d4ff]/30 transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Bottom Input matching Screen 11 */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="relative flex items-center"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask me anything..."
            className="w-full bg-[#0a1120] border border-[#182846] rounded-2xl pl-5 pr-14 py-3.5 text-sm text-white placeholder:text-[#64748b] focus:outline-none focus:border-[#1d64ec] transition-colors shadow-inner"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="absolute right-2.5 w-9 h-9 rounded-full bg-[#1d64ec] hover:bg-[#2b72fb] text-white flex items-center justify-center transition-all disabled:opacity-40 shadow-[0_0_12px_rgba(29,100,236,0.4)]"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </form>
      </div>
    </DashboardShell>
  );
}
