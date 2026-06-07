import React, { useState, Suspense } from "react";
import { Outlet } from "react-router-dom";
import { SchoolSidebar } from "./SchoolSidebar";
import { SchoolTopbar } from "./SchoolTopbar";
import { AuthLoadingScreen } from "../../routes/ProtectedRoute";

export const SchoolShell: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar navigation */}
      <SchoolSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content wrapper */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar header */}
        <SchoolTopbar onToggleSidebar={() => setSidebarOpen(true)} />

        {/* Dynamic child router view section */}
        <main className="flex-1 overflow-y-auto px-4 py-8 md:px-8">
          <div className="max-w-7xl mx-auto">
            <Suspense fallback={<AuthLoadingScreen />}>
              <Outlet />
            </Suspense>
          </div>
        </main>
      </div>
    </div>
  );
};
