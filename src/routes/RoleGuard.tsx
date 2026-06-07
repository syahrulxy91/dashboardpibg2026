import React from "react";
import { useParams, Navigate, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../features/auth/AuthProvider";
import { ShieldAlert, AlertCircle, LogOut, ArrowLeft, RefreshCw, KeyRound } from "lucide-react";
import { Button } from "../components/ui/Button";

interface RoleGuardProps {
  children: React.ReactElement;
  requiredRole?: "admin" | "penyelaras" | "pemerhati";
}

/**
 * Access Denied screen for unauthorized users.
 */
export const AccessDeniedScreen: React.FC<{
  type: "no_school" | "unauthorized_school" | "insufficient_role";
  requestedSchoolId?: string;
  allowedSchools?: string[];
  onLogout: () => Promise<void>;
  onRefresh: () => void;
}> = ({ type, requestedSchoolId, allowedSchools = [], onLogout, onRefresh }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6 py-12">
      <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl shadow-sm p-8 space-y-6 text-center">
        {/* Guard warning icon wrap */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 border border-red-100 text-red-600 animate-pulse">
          <ShieldAlert className="h-7 w-7" />
        </div>

        <div className="space-y-2">
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">
            Akses Disekat (403)
          </h2>
          <p className="text-xs text-slate-500 leading-relaxed max-w-sm mx-auto">
            {type === "no_school" && (
              "Akaun anda berjaya didaftar masuk tetapi belum dikaitkan dengan mana-mana kod sekolah KPM yang sah. Sila hubungi urus setia JPN pelaksana."
            )}
            {type === "unauthorized_school" && (
              `Anda tidak mempunyai kebenaran sah untuk mengakses maklumat dan fail laporan kewangan bagi Kod Sekolah: ${requestedSchoolId}.`
            )}
            {type === "insufficient_role" && (
              "Tahap peranan (role) akaun anda tidak mencukupi untuk melakukan perubahan pangkalan data ini."
            )}
          </p>
        </div>

        {/* School reference helper info */}
        {allowedSchools.length > 0 && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 text-left space-y-2.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Sekolah Terpaut yang Sah
            </span>
            <div className="flex flex-wrap gap-2">
              {allowedSchools.map((sch) => (
                <button
                  key={sch}
                  onClick={() => navigate(`/sekolah/${sch}/dashboard`)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-100 rounded-lg text-xs font-bold font-mono transition-colors cursor-pointer"
                >
                  <KeyRound className="h-3 w-3" />
                  {sch}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action Panel Buttons */}
        <div className="flex flex-col gap-2.5 pt-2">
          <Button
            variant="outline"
            size="md"
            className="w-full font-semibold flex items-center justify-center gap-1.5"
            onClick={onRefresh}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Muat Semula Status Sesi
          </Button>

          <Button
            variant="destructive"
            size="md"
            className="w-full font-semibold flex items-center justify-center gap-1.5 bg-red-600 hover:bg-red-700 text-white border-none"
            onClick={onLogout}
          >
            <LogOut className="h-3.5 w-3.5" />
            Log Keluar dari Akaun
          </Button>
        </div>

        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors"
          >
            <ArrowLeft className="h-3 w-3" />
            Kembali ke Portal Awam
          </Link>
        </div>
      </div>
    </div>
  );
};

export const RoleGuard: React.FC<RoleGuardProps> = ({ children, requiredRole }) => {
  const { schoolId } = useParams<{ schoolId?: string }>();
  const { user, claims, logout, refreshTokenClaims } = useAuth();

  const handleRefresh = async () => {
    try {
      await refreshTokenClaims();
    } catch (err) {
      console.error(err);
    }
  };

  if (!user || !claims) {
    return <Navigate to="/login" replace />;
  }

  // 1. If general global JPN admin bypass is authorized, let them access anything
  if (claims.isAdmin) {
    return children;
  }

  // 2. If user lacks any school mapping
  const allowedSchools = claims.schoolIds || [];
  if (allowedSchools.length === 0) {
    return (
      <AccessDeniedScreen
        type="no_school"
        onLogout={logout}
        onRefresh={handleRefresh}
      />
    );
  }

  // 3. Verify requested schoolId from the route is authorized
  if (schoolId) {
    if (!allowedSchools.includes(schoolId)) {
      return (
        <AccessDeniedScreen
          type="unauthorized_school"
          requestedSchoolId={schoolId}
          allowedSchools={allowedSchools}
          onLogout={logout}
          onRefresh={handleRefresh}
        />
      );
    }

    // 4. Role authorization check inside that target school if role is required
    if (requiredRole) {
      const userRoles = claims.roles || {};
      const actualRole = userRoles[schoolId];
      if (actualRole !== "admin" && actualRole !== requiredRole) {
        return (
          <AccessDeniedScreen
            type="insufficient_role"
            requestedSchoolId={schoolId}
            onLogout={logout}
            onRefresh={handleRefresh}
          />
        );
      }
    }
  }

  return children;
};
