
"use client";

import { useState } from "react";
import DashboardHeader from "@/components/dashboard/dashboard-header";
import Sidebar from "./Sidebar";

export default function DashboardShell({
  children,
  name,
}: {
  children: React.ReactNode;
  name: string;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-950">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardHeader
          name={name}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
