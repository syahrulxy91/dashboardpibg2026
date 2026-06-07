import React from "react";
import { Link, useNavigate, useLocation, useParams } from "react-router-dom";
import { Menu, LogOut, Bell, Building } from "lucide-react";
import { useAuth } from "../../features/auth/AuthProvider";

export interface SchoolTopbarProps {
  onToggleSidebar: () => void;
}

// Map of schools for topbar naming in alignment with Sidebar mapping
const SCHOOLS_METADATA_MAP: Record<string, string> = {
  WBA0021: "SK Taman Melati",
  WBA0022: "SK Setiawangsa",
  WBA0023: "SK Bukit Damansara",
};

export const SchoolTopbar: React.FC<SchoolTopbarProps> = ({ onToggleSidebar }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { schoolId = "WBA0021" } = useParams<{ schoolId?: string }>();
  const { logout } = useAuth();

  // Simple page mapping for breadcrumbs
  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes("dashboard")) return "Dashboard Pentadbiran";
    if (path.includes("members")) return "Maklumat Ahli";
    if (path.includes("committee")) return "Carta & Ahli Jawatankuasa";
    if (path.includes("meetings")) return "Pengurusan Mesyuarat";
    if (path.includes("finance")) return "Pengurusan Kewangan";
    if (path.includes("audit")) return "Sesi Verifikasi & Audit";
    if (path.includes("documents")) return "Kabinet Fail & Dokumen";
    if (path.includes("compliance")) return "Pematuhan & Tatatertib";
    if (path.includes("access")) return "Kawalan Kuasa & Akses";
    if (path.includes("settings")) return "Tetapan Sekolah";
    return "Menu Utama";
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (err) {
      console.error("Gagal log keluar:", err);
    }
  };

  const currentSchoolName = SCHOOLS_METADATA_MAP[schoolId] || "Sekolah Berdaftar";

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between shrink-0 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        {/* Toggle Sidebar mobile */}
        <button
          onClick={onToggleSidebar}
          className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg md:hidden cursor-pointer"
          aria-label="Buka Menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Dynamic Breadcrumbs */}
        <nav className="flex items-center gap-2 text-xs md:text-sm font-medium">
          <span className="text-slate-400">Portal Sekolah</span>
          <span className="text-slate-300">/</span>
          <span className="text-slate-800 font-semibold">{getPageTitle()}</span>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        {/* School Identifier Badge */}
        <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 rounded-lg border border-slate-200">
          <Building className="h-4 w-4 text-slate-500" />
          <span className="text-xs text-slate-600 font-bold">{currentSchoolName}</span>
          <span className="text-slate-300">|</span>
          <span className="text-[10px] bg-blue-100 text-blue-700 font-bold px-1.5 py-0.5 rounded uppercase font-mono">
            {schoolId}
          </span>
        </div>

        {/* Notification bell Mock */}
        <button
          className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-lg relative cursor-pointer"
          aria-label="Pemberitahuan"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute top-1 right-1 h-2 w-2 bg-rose-500 rounded-full ring-2 ring-white" />
        </button>

        <span className="h-6 w-px bg-slate-200" />

        {/* Keluar Action btn */}
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:text-white bg-rose-50 hover:bg-rose-600 border border-rose-200 hover:border-rose-600 rounded-lg transition-all cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Keluar</span>
        </button>
      </div>
    </header>
  );
};

