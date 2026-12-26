"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search, Bell, Settings, Scan, User, LogOut, ChevronDown, ChevronRight
} from "lucide-react";
import { getUser, logout } from "@/lib/auth";
import type { AegisUser } from "@/lib/auth";

export function TopBar() {
  const router = useRouter();
  const [user, setUser] = useState<AegisUser | null>(null);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setUser(getUser());
  }, []);

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  const notifications = [
    { id: 1, text: "New breach detected for your email", time: "2m ago", type: "critical" as const },
    { id: 2, text: "Scan completed successfully", time: "1h ago", type: "info" as const },
    { id: 3, text: "Risk score updated to Medium", time: "3h ago", type: "warning" as const },
  ];

  return (
    <header className="h-16 bg-[#060a13] border-b border-[#182846] flex items-center justify-between px-8 flex-shrink-0 z-30">
      {/* Search Bar matching Reference Panel 4 */}
      <div className="flex items-center flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748b]" />
          <input
            type="text"
            placeholder="Search anything..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#0a1120] border border-[#182846] rounded-xl pl-10 pr-9 py-2 text-sm text-[#f1f5f9] placeholder:text-[#64748b] focus:outline-none focus:border-[#1d64ec] transition-colors"
          />
          <ChevronRight className="absolute right-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#64748b]" />
        </div>
      </div>

      {/* Right Controls matching Reference */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false); }}
            className="p-2 rounded-xl text-[#8da4c4] hover:bg-[#0a1120] hover:text-white transition-colors relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#ef4444] rounded-full" />
          </button>

          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className="absolute right-0 top-full mt-2 w-80 bg-[#0a1120] border border-[#182846] rounded-2xl shadow-2xl z-50 overflow-hidden">
                <div className="px-4 py-3 border-b border-[#182846] flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">Notifications</span>
                  <span className="text-xs bg-[#ef4444]/20 text-[#ef4444] px-2 py-0.5 rounded-full font-mono">3 new</span>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div key={n.id} className="px-4 py-3 hover:bg-[#0f192d] transition-colors border-b border-[#182846]/40 cursor-pointer">
                      <div className="flex items-start gap-2.5">
                        <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${
                          n.type === "critical" ? "bg-[#ef4444]" : n.type === "warning" ? "bg-[#f59e0b]" : "bg-[#00d4ff]"
                        }`} />
                        <div>
                          <p className="text-xs text-[#f1f5f9] leading-tight">{n.text}</p>
                          <p className="text-[10px] text-[#64748b] mt-1 font-mono">{n.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Settings */}
        <button
          onClick={() => router.push("/settings")}
          className="p-2 rounded-xl text-[#8da4c4] hover:bg-[#0a1120] hover:text-white transition-colors"
          title="Settings"
        >
          <Settings className="w-4 h-4" />
        </button>

        {/* User Pill with Avatar matching Reference panel 4 */}
        <div className="relative">
          <button
            onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false); }}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl bg-[#0a1120] border border-[#182846] hover:border-[#243c68] transition-colors"
          >
            <div className="w-6 h-6 rounded-full bg-[#1d64ec] flex items-center justify-center text-white font-bold text-xs">
              A
            </div>
            <span className="text-xs font-semibold text-white">Anshul</span>
            <ChevronDown className="w-3 h-3 text-[#64748b]" />
          </button>

          {showUserMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowUserMenu(false)} />
              <div className="absolute right-0 top-full mt-2 w-52 bg-[#0a1120] border border-[#182846] rounded-2xl shadow-2xl z-50 overflow-hidden py-1">
                <button
                  onClick={() => { setShowUserMenu(false); router.push("/settings"); }}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-[#8da4c4] hover:bg-[#0f192d] hover:text-white transition-colors"
                >
                  <Settings className="w-3.5 h-3.5" />
                  Account Settings
                </button>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2 px-4 py-2.5 text-xs text-[#ef4444] hover:bg-[#0f192d] transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Sign Out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
