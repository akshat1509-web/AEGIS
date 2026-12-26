"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Settings, User, Key, Bell, Shield, Trash2, Download,
  Link as LinkIcon, Fingerprint, Eye, EyeOff, Check, ChevronRight, AlertTriangle
} from "lucide-react";
import { DashboardShell } from "@/components/layout/DashboardShell";
import { DEMO_USER } from "@/lib/demo-data";

const SECTIONS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "accounts", label: "Connected Accounts", icon: LinkIcon },
  { id: "passkeys", label: "Passkeys & MFA", icon: Fingerprint },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "privacy", label: "Privacy Controls", icon: Shield },
  { id: "api-keys", label: "API Integrations", icon: Key },
  { id: "data", label: "Data & Export", icon: Download },
];

const CONNECTED_ACCOUNTS = [
  { provider: "Google", email: "anshul@example.com", status: "connected", risk: "medium" },
  { provider: "GitHub", email: "anshul-dev", status: "connected", risk: "medium" },
  { provider: "LinkedIn", email: "anshul-profile", status: "connected", risk: "high" },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [notifications, setNotifications] = useState({
    breach: true, cve: true, threatFeed: false, weeklyReport: true, darkWeb: true,
  });
  const [privacy, setPrivacy] = useState({
    shareAnalytics: false, storeRaw: true, encryptTwin: true, auditLog: true,
  });
  const [deletingTwin, setDeletingTwin] = useState(false);
  const [twinDeleted, setTwinDeleted] = useState(false);

  const [apiKeys, setApiKeys] = useState({
    shodan: "",
    hibp: "",
    virustotal: "",
    abuseipdb: "",
    securitytrails: "",
  });

  useEffect(() => {
    if (typeof window !== "undefined") {
      setApiKeys({
        shodan: localStorage.getItem("aegis_api_shodan") || "",
        hibp: localStorage.getItem("aegis_api_hibp") || "",
        virustotal: localStorage.getItem("aegis_api_virustotal") || "",
        abuseipdb: localStorage.getItem("aegis_api_abuseipdb") || "",
        securitytrails: localStorage.getItem("aegis_api_securitytrails") || "",
      });
    }
  }, []);

  const saveApiKeys = (keys: typeof apiKeys) => {
    localStorage.setItem("aegis_api_shodan", keys.shodan);
    localStorage.setItem("aegis_api_hibp", keys.hibp);
    localStorage.setItem("aegis_api_virustotal", keys.virustotal);
    localStorage.setItem("aegis_api_abuseipdb", keys.abuseipdb);
    localStorage.setItem("aegis_api_securitytrails", keys.securitytrails);
  };

  const Toggle = ({ value, onChange }: { value: boolean; onChange: (v: boolean) => void }) => (
    <button
      onClick={() => onChange(!value)}
      className={`relative w-10 h-6 rounded-full transition-all duration-300 ${
        value ? "bg-aegis-cyan" : "bg-[#1e3a5f]"
      }`}
    >
      <div
        className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-transform duration-300 ${
          value ? "translate-x-5" : "translate-x-1"
        }`}
      />
    </button>
  );

  return (
    <DashboardShell>
      <div className="p-6 sm:p-8 space-y-6 max-w-7xl mx-auto">
        <div className="border-b border-aegis-border pb-4">
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Account & Preferences
          </h1>
          <p className="text-sm text-aegis-text-secondary mt-1">
            Manage your credentials, connected data sources, privacy policies, and API keys.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Settings Nav Sidebar */}
          <div className="lg:col-span-1">
            <div className="aegis-card p-4 space-y-1">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-aegis-border">
                <div className="w-10 h-10 rounded-full bg-aegis-cyan/15 border border-aegis-cyan/30 flex items-center justify-center text-aegis-cyan font-bold font-mono">
                  A
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">{DEMO_USER.name}</div>
                  <div className="text-xs text-aegis-cyan font-mono uppercase">{DEMO_USER.plan} plan</div>
                </div>
              </div>

              {SECTIONS.map((s) => {
                const Icon = s.icon;
                return (
                  <button
                    key={s.id}
                    onClick={() => setActiveSection(s.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                      activeSection === s.id
                        ? "bg-aegis-cyan/15 text-aegis-cyan font-semibold border-l-2 border-aegis-cyan"
                        : "text-aegis-text-secondary hover:text-white hover:bg-[#111d33]"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section Panel */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.15 }}
            >
              {activeSection === "profile" && (
                <div className="aegis-card p-6 space-y-6">
                  <h2 className="text-lg font-bold text-white">Profile Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs text-aegis-text-secondary mb-1">Full Name</label>
                      <input
                        type="text"
                        defaultValue={DEMO_USER.name}
                        className="w-full bg-[#111d33] border border-aegis-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-aegis-cyan"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-aegis-text-secondary mb-1">Email</label>
                      <input
                        type="email"
                        defaultValue={DEMO_USER.email}
                        className="w-full bg-[#111d33] border border-aegis-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-aegis-cyan"
                      />
                    </div>
                  </div>
                  <div className="pt-2">
                    <button className="bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] px-5 py-2 rounded-xl text-xs font-semibold shadow-sm">
                      Save Changes
                    </button>
                  </div>
                </div>
              )}

              {activeSection === "accounts" && (
                <div className="aegis-card p-6 space-y-4">
                  <h2 className="text-lg font-bold text-white">Connected Accounts</h2>
                  <p className="text-xs text-aegis-text-secondary">
                    These external accounts are actively correlated with your digital twin graph.
                  </p>
                  <div className="space-y-3 pt-2">
                    {CONNECTED_ACCOUNTS.map((acc, idx) => (
                      <div
                        key={idx}
                        className="p-4 rounded-xl bg-[#111d33] border border-aegis-border flex items-center justify-between"
                      >
                        <div>
                          <span className="text-sm font-semibold text-white">{acc.provider}</span>
                          <p className="text-xs text-aegis-text-dim mt-0.5">{acc.email}</p>
                        </div>
                        <span className="text-xs text-aegis-success font-mono">CONNECTED</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeSection === "passkeys" && (
                <div className="aegis-card p-6 space-y-4">
                  <h2 className="text-lg font-bold text-white">Passkeys & Multi-Factor Authentication</h2>
                  <p className="text-xs text-aegis-text-secondary">
                    FIDO2 WebAuthn passkeys provide phishing-resistant authentication.
                  </p>
                  <div className="p-4 rounded-xl bg-[#111d33] border border-aegis-border flex items-center justify-between">
                    <div>
                      <span className="text-sm font-semibold text-white">Touch ID / Hardware Token</span>
                      <p className="text-xs text-aegis-text-dim mt-0.5">Enrolled on current browser</p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-aegis-success/20 text-aegis-success text-xs font-mono">
                      ACTIVE
                    </span>
                  </div>
                </div>
              )}

              {activeSection === "notifications" && (
                <div className="aegis-card p-6 space-y-5">
                  <h2 className="text-lg font-bold text-white">Notification Preferences</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-semibold text-white">Breach Ingestion Alerts</span>
                        <p className="text-xs text-aegis-text-dim">Notify immediately when your credentials appear in newly dumped breach corpora.</p>
                      </div>
                      <Toggle value={notifications.breach} onChange={(v) => setNotifications({ ...notifications, breach: v })} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-semibold text-white">Critical CVE Impacting Devices</span>
                        <p className="text-xs text-aegis-text-dim">Real-time alerts when high-severity CVEs match software installed on your monitored devices.</p>
                      </div>
                      <Toggle value={notifications.cve} onChange={(v) => setNotifications({ ...notifications, cve: v })} />
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "privacy" && (
                <div className="aegis-card p-6 space-y-5">
                  <h2 className="text-lg font-bold text-white">Privacy Controls</h2>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-semibold text-white">Encrypt Digital Twin Graph</span>
                        <p className="text-xs text-aegis-text-dim">Encrypt relationship nodes with zero-knowledge keys.</p>
                      </div>
                      <Toggle value={privacy.encryptTwin} onChange={(v) => setPrivacy({ ...privacy, encryptTwin: v })} />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-sm font-semibold text-white">Audit Trail Logging</span>
                        <p className="text-xs text-aegis-text-dim">Log all read access and automated scan triggers.</p>
                      </div>
                      <Toggle value={privacy.auditLog} onChange={(v) => setPrivacy({ ...privacy, auditLog: v })} />
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "api-keys" && (
                <div className="aegis-card p-6 space-y-4">
                  <h2 className="text-lg font-bold text-white">API Integrations</h2>
                  <p className="text-xs text-aegis-text-secondary">
                    Configure your authorized cybersecurity intelligence API keys for direct querying.
                  </p>
                  <div className="space-y-3 pt-2">
                    {["shodan", "hibp", "virustotal", "abuseipdb", "securitytrails"].map((service) => (
                      <div key={service}>
                        <label className="block text-xs text-aegis-text-secondary uppercase tracking-wider mb-1">
                          {service} API Key
                        </label>
                        <input
                          type="password"
                          value={(apiKeys as any)[service]}
                          onChange={(e) => setApiKeys({ ...apiKeys, [service]: e.target.value })}
                          placeholder="sk-..."
                          className="w-full bg-[#111d33] border border-aegis-border rounded-xl px-4 py-2.5 text-sm text-white font-mono focus:outline-none focus:border-aegis-cyan"
                        />
                      </div>
                    ))}
                    <div className="pt-2">
                      <button
                        onClick={() => saveApiKeys(apiKeys)}
                        className="bg-aegis-cyan hover:bg-[#33ddff] text-[#060b18] px-5 py-2 rounded-xl text-xs font-semibold shadow-sm"
                      >
                        Save API Keys
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeSection === "data" && (
                <div className="aegis-card p-6 space-y-6">
                  <h2 className="text-lg font-bold text-white">Data & Export</h2>
                  <p className="text-xs text-aegis-text-secondary">
                    Export your complete digital twin telemetry in compliance with data portability regulations.
                  </p>
                  <div className="flex gap-3">
                    <a
                      href="/reports"
                      className="px-5 py-2.5 rounded-xl bg-[#111d33] hover:bg-[#162544] border border-aegis-border text-xs text-white font-semibold transition-colors"
                    >
                      Export Telemetry (JSON)
                    </a>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
