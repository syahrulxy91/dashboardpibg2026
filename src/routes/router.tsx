import React from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { PublicLayout } from "../components/layout/PublicLayout";
import { SchoolShell } from "../components/layout/SchoolShell";
import { ProtectedRoute, AuthLoadingScreen } from "./ProtectedRoute";
import { RoleGuard } from "./RoleGuard";
import { useAuth } from "../features/auth/AuthProvider";

// Public Pages Imports
import { HomePage } from "../pages/public/HomePage";
import { PanduanPage } from "../pages/public/PanduanPage";
import { DokumenPage } from "../pages/public/DokumenPage";
import { BorangPage } from "../pages/public/BorangPage";
import { FaqPage } from "../pages/public/FaqPage";
import { LoginSekolahPage } from "../pages/public/LoginSekolahPage";

// School Pages Imports
import { DashboardPage } from "../pages/school/DashboardPage";
import { MembersPage } from "../pages/school/MembersPage";
import { CommitteePage } from "../pages/school/CommitteePage";
import { MeetingsPage } from "../pages/school/MeetingsPage";
import { FinancePage } from "../pages/school/FinancePage";
import { AuditPage } from "../pages/school/AuditPage";
import { DocumentsPage } from "../pages/school/DocumentsPage";
import { CompliancePage } from "../pages/school/CompliancePage";
import { AccessPage } from "../pages/school/AccessPage";
import { SchoolSettingsPage } from "../pages/school/SchoolSettingsPage";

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
