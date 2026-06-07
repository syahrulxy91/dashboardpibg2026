import React from "react";
import { Outlet } from "react-router-dom";
import { PublicHeader } from "./PublicHeader";
import { PublicFooter } from "./PublicFooter";

export const PublicLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Top Header navbar */}
      <PublicHeader />

      {/* Primary scrollable container slot */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Foot banner */}
      <PublicFooter />
    </div>
  );
};
