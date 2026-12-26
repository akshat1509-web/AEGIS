"use client";

import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";
import { CyberBackground } from "@/components/ui/CyberBackground";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-[#060a13] overflow-hidden relative">
      <CyberBackground />
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        <TopBar />
        <main className="flex-1 overflow-y-auto relative">
          {children}
        </main>
      </div>
    </div>
  );
}
