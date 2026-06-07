import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import { PublicHeader } from "./PublicHeader";
import { PublicFooter } from "./PublicFooter";
import { AuthLoadingScreen } from "../../routes/ProtectedRoute";

export const PublicLayout: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      {/* Top Header navbar */}
      <PublicHeader />

      {/* Primary scrollable container slot */}
      <main className="flex-grow">
        <Suspense fallback={<AuthLoadingScreen />}>
          <Outlet />
        </Suspense>
      </main>

      {/* Foot banner */}
      <PublicFooter />
    </div>
  );
};
