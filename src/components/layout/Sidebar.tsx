"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Activity, Globe, ShieldAlert, Swords,
  Radar, Bot, FileText, Settings, Crown, ChevronLeft, ChevronRight,
  Shield, Menu, X
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/twin", label: "Digital Twin", icon: Activity },
  { href: "/attack-surface", label: "Attack Surface", icon: Globe },
  { href: "/vulnerabilities", label: "Vulnerabilities", icon: ShieldAlert },
  { href: "/attack-simulation", label: "Attack Simulation", icon: Swords },
  { href: "/threat-intelligence", label: "Threat Intelligence", icon: Radar },
  { href: "/copilot", label: "AI Copilot", icon: Bot },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  const NavContent = () => (
    <div className="flex flex-col h-full bg-[#060a13]">
      {/* Logo matching Screen 4 reference */}
      <div className={`flex items-center px-6 py-6 border-b border-[#182846]/60 ${collapsed ? "justify-center" : ""}`}>
        <Link href="/" className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#1d64ec]/15 border border-[#1d64ec]/40 flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-[#00d4ff]" />
          </div>
          {!collapsed && (
            <span className="text-lg font-black text-white tracking-[0.2em] font-sans">
              A E G I S
            </span>
          )}
        </Link>
      </div>

      {/* Navigation matching reference panel 4 */}
      <nav className="flex-1 px-3 py-5 space-y-1.5 overflow-y-auto no-scrollbar">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`
                flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                ${active
                  ? "bg-[#1d64ec] text-white font-semibold shadow-[0_0_15px_rgba(29,100,236,0.35)]"
                  : "text-[#8da4c4] hover:bg-[#0a1120] hover:text-white"
                }
                ${collapsed ? "justify-center px-2" : ""}
              `}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={`w-[18px] h-[18px] flex-shrink-0 ${active ? "text-white" : "text-[#8da4c4]"}`} />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Profile / Plan info */}
      {!collapsed && (
        <div className="p-3 border-t border-[#182846]/60">
          <Link
            href="/premium"
            className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#0a1120] border border-[#182846] text-[#8da4c4] hover:text-white transition-all text-xs"
          >
            <Crown className="w-4 h-4 text-[#f59e0b]" />
            <span className="font-medium text-white">Premium Plan</span>
            <span className="ml-auto text-[10px] font-mono text-[#00d4ff]">ACTIVE</span>
          </Link>
        </div>
      )}

      {/* Collapse Toggle */}
      <div className="hidden lg:block px-3 py-2 border-t border-[#182846]/40">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 py-1.5 rounded-lg text-[#64748b] hover:text-white transition-all text-xs"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          {!collapsed && <span>Collapse</span>}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-3 left-4 z-50 p-2 rounded-lg bg-[#0a1120] border border-[#182846] text-white"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      )}
      <aside
        className={`
          lg:hidden fixed inset-y-0 left-0 z-50 w-64 bg-[#060a13] border-r border-[#182846]
          transform transition-transform duration-300
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 p-1 rounded text-[#64748b] hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
        <NavContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:block flex-shrink-0 h-screen bg-[#060a13] border-r border-[#182846]
          transition-all duration-300
          ${collapsed ? "w-[72px]" : "w-[240px]"}
        `}
      >
        <NavContent />
      </aside>
    </>
  );
}
