import React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { PublicLayout } from "../components/layout/PublicLayout";
import { SchoolShell } from "../components/layout/SchoolShell";
import { ProtectedRoute, AuthLoadingScreen } from "./ProtectedRoute";
import { RoleGuard } from "./RoleGuard";
import { useAuth } from "../features/auth/AuthProvider";
import { lazyWithPreload } from "../lib/lazyPreload";

// Public Pages Imports (statically load target landing)
import { HomePage } from "../pages/public/HomePage";

// Lazy Preload Public Pages
export const PanduanPage = lazyWithPreload(() =>
  import("../pages/public/PanduanPage").then((m) => ({ default: m.PanduanPage }))
);
export const DokumenPage = lazyWithPreload(() =>
  import("../pages/public/DokumenPage").then((m) => ({ default: m.DokumenPage }))
);
export const BorangPage = lazyWithPreload(() =>
  import("../pages/public/BorangPage").then((m) => ({ default: m.BorangPage }))
);
export const FaqPage = lazyWithPreload(() =>
  import("../pages/public/FaqPage").then((m) => ({ default: m.FaqPage }))
);
export const LoginSekolahPage = lazyWithPreload(() =>
  import("../pages/public/LoginSekolahPage").then((m) => ({ default: m.LoginSekolahPage }))
);

// Lazy Preload School module Pages
export const DashboardPage = lazyWithPreload(() =>
  import("../pages/school/DashboardPage").then((m) => ({ default: m.DashboardPage }))
);
export const MembersPage = lazyWithPreload(() =>
  import("../pages/school/MembersPage").then((m) => ({ default: m.MembersPage }))
);
export const CommitteePage = lazyWithPreload(() =>
  import("../pages/school/CommitteePage").then((m) => ({ default: m.CommitteePage }))
);
export const MeetingsPage = lazyWithPreload(() =>
  import("../pages/school/MeetingsPage").then((m) => ({ default: m.MeetingsPage }))
);
export const FinancePage = lazyWithPreload(() =>
  import("../pages/school/FinancePage").then((m) => ({ default: m.FinancePage }))
);
export const AuditPage = lazyWithPreload(() =>
  import("../pages/school/AuditPage").then((m) => ({ default: m.AuditPage }))
);
export const DocumentsPage = lazyWithPreload(() =>
  import("../pages/school/DocumentsPage").then((m) => ({ default: m.DocumentsPage }))
);
export const CompliancePage = lazyWithPreload(() =>
  import("../pages/school/CompliancePage").then((m) => ({ default: m.CompliancePage }))
);
export const AccessPage = lazyWithPreload(() =>
  import("../pages/school/AccessPage").then((m) => ({ default: m.AccessPage }))
);
export const SchoolSettingsPage = lazyWithPreload(() =>
  import("../pages/school/SchoolSettingsPage").then((m) => ({ default: m.SchoolSettingsPage }))
);

/**
 * SchoolRedirector checks User claims and automatically routes the general
 * "/school" entry points to their dynamic /sekolah/:schoolId target.
 */
export const SchoolRedirector: React.FC = () => {
  const { claims, loading } = useAuth();

  if (loading) {
    return <AuthLoadingScreen />;
  }

  const destinationSchoolId = claims?.defaultSchoolId || claims?.schoolIds?.[0];

  if (destinationSchoolId) {
    return <Navigate to={`/sekolah/${destinationSchoolId}/dashboard`} replace />;
  }

  // If no school, render under /sekolah/no-access so RoleGuard intercepts and displays no_school AccessDeniedScreen
  return <Navigate to="/sekolah/no-access/dashboard" replace />;
};

export const router = createBrowserRouter([
  {
    path: "/",
    element: <PublicLayout />,
    children: [
      {
        path: "",
        element: <HomePage />,
      },
      {
        path: "panduan",
        element: <PanduanPage />,
      },
      {
        path: "dokumen",
        element: <DokumenPage />,
      },
      {
        path: "borang",
        element: <BorangPage />,
      },
      {
        path: "faq",
        element: <FaqPage />,
      },
      {
        path: "login",
        element: <LoginSekolahPage />,
      },
    ],
  },
  // Dynamic School ID routes (Multi-School & Role Guarded)
  {
    path: "/sekolah/:schoolId",
    element: (
      <ProtectedRoute>
        <RoleGuard>
          <SchoolShell />
        </RoleGuard>
      </ProtectedRoute>
    ),
    children: [
      {
        path: "",
        element: <Navigate to="dashboard" replace />,
      },
      {
        path: "dashboard",
        element: <DashboardPage />,
      },
      {
        path: "members",
        element: <MembersPage />,
      },
      {
        path: "committee",
        element: <CommitteePage />,
      },
      {
        path: "meetings",
        element: <MeetingsPage />,
      },
      {
        path: "finance",
        element: <FinancePage />,
      },
      {
        path: "audit",
        element: <AuditPage />,
      },
      {
        path: "documents",
        element: <DocumentsPage />,
      },
      {
        path: "compliance",
        element: <CompliancePage />,
      },
      {
        path: "access",
        element: <AccessPage />,
      },
      {
        path: "settings",
        element: <SchoolSettingsPage />,
      },
    ],
  },
  // Fallback for flat /school links or direct addresses - redirecting based on authenticated profile
  {
    path: "/school",
    element: (
      <ProtectedRoute>
        <SchoolRedirector />
      </ProtectedRoute>
    ),
  },
  {
    path: "/school/*",
    element: (
      <ProtectedRoute>
        <SchoolRedirector />
      </ProtectedRoute>
    ),
  },
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);
