"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Crown, Check, Zap, Shield, Star, ChevronRight } from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";

const PLANS = [
  {
    id: "starter",
    name: "Starter",
    price: 0,
    period: "month",
    description: "Begin your cybersecurity journey",
    badge: null,
    features: [
      "Basic Digital Twin (5 nodes)",
      "1 breach scan per week",
      "Attack surface overview",
      "3 AI Copilot queries/day",
      "Basic remediation tips",
    ],
    cta: "Current Plan",
    disabled: true,
    color: "#00d4ff",
  },
  {
    id: "professional",
    name: "Professional",
    price: 299,
    period: "month",
    description: "Full cybersecurity twin for individuals",
    badge: "MOST POPULAR",
    features: [
      "Complete Digital Twin (unlimited nodes)",
      "Daily attack surface scans",
      "Real-time threat monitoring",
      "Unlimited AI Copilot",
      "Social engineering simulator",
      "Cloneability analysis",
      "Attack replay engine",
      "Prioritized remediation plans",
      "Dark web monitoring",
      "CVE alerts for your devices",
    ],
    cta: "Activate Professional",
    disabled: false,
    color: "#6366f1",
  },
  {
    id: "guardian",
    name: "Guardian",
    price: 999,
    period: "month",
    description: "Maximum protection for power users",
    badge: "BEST VALUE",
    features: [
      "Everything in Professional",
      "Continuous 24/7 monitoring",
      "Family twin protection (5 members)",
      "VIP threat intelligence feeds",
      "Automated remediation assistance",
      "Priority AI model reasoning",
      "Monthly comprehensive PDF reports",
      "Custom breach alert channels",
    ],
    cta: "Activate Guardian",
    disabled: false,
    color: "#00d4ff",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    period: null,
    description: "Tailored defense for executives & organizations",
    badge: null,
    features: [
      "Everything in Guardian",
      "Unlimited team members",
      "Corporate digital twin",
      "SOC integration",
      "Custom threat intelligence",
      "SLA guarantees",
      "Dedicated security team",
      "Compliance reporting (SOC 2, ISO 27001)",
    ],
    cta: "Contact Sales",
    disabled: false,
    color: "#ef4444",
  },
];

export default function PremiumPage() {
  const [activePlan, setActivePlan] = useState("professional");
  const [activating, setActivating] = useState<string | null>(null);

  const handleActivate = async (planId: string) => {
    if (planId === "enterprise") {
      window.location.href = "mailto:sales@aegis.security";
      return;
    }
    setActivating(planId);
    await new Promise((r) => setTimeout(r, 1000));
    setActivePlan(planId);
    setActivating(null);
  };

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aegis-violet/15 border border-aegis-violet/30 text-aegis-violet text-xs font-mono">
            <Crown className="w-3.5 h-3.5" />
            AEGIS SUBSCRIPTION TIERS
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Protect Your Digital Life. Completely.
          </h1>
          <p className="text-sm text-aegis-text-secondary">
            Continuous threat surveillance, graph correlation, and automated attack-path modeling.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PLANS.map((plan) => {
            const isCurrent = activePlan === plan.id;
            return (
              <div
                key={plan.id}
                className={`aegis-card p-6 flex flex-col justify-between relative transition-all ${
                  isCurrent ? "border-aegis-cyan shadow-[0_0_20px_rgba(0,212,255,0.15)]" : ""
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-aegis-cyan text-[#060b18] text-[10px] font-bold font-mono uppercase tracking-wider">
                    {plan.badge}
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                    <p className="text-xs text-aegis-text-dim mt-0.5">{plan.description}</p>
                  </div>

                  <div className="py-2">
                    {plan.price !== null ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl font-black text-white font-mono">₹{plan.price}</span>
                        <span className="text-xs text-aegis-text-dim">/{plan.period}</span>
                      </div>
                    ) : (
                      <div className="text-2xl font-bold text-white font-mono">Custom</div>
                    )}
                  </div>

                  <div className="space-y-2 border-t border-aegis-border/60 pt-4">
                    {plan.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-aegis-text">
                        <Check className="w-3.5 h-3.5 text-aegis-cyan mt-0.5 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6">
                  <button
                    onClick={() => handleActivate(plan.id)}
                    disabled={isCurrent || activating !== null}
                    className={`w-full py-2.5 rounded-xl font-semibold text-xs transition-all ${
                      isCurrent
                        ? "bg-[#111d33] text-aegis-cyan border border-aegis-cyan/30 cursor-default"
                        : "bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] shadow-sm"
                    }`}
                  >
                    {activating === plan.id
                      ? "Activating..."
                      : isCurrent
                      ? "Active Plan"
                      : plan.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </DashboardShell>
  );
}
