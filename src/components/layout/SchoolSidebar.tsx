import React from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { useAuth } from "../../features/auth/AuthProvider";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  CalendarDays,
  Coins,
  ShieldCheck,
  FolderOpen,
  CheckCircle2,
  Key,
  Settings,
  X,
  GraduationCap,
  ShieldCheck as StaffShield,
} from "lucide-react";

export interface SchoolSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

// Map of demo schools for dynamic metadata rendering
const DEMO_SCHOOL_MAP: Record<string, { name: string; label: string }> = {
  WBA0021: { name: "SK Taman Melati", label: "Wilayah Persekutuan Kuala Lumpur" },
  WBA0022: { name: "SK Setiawangsa", label: "Wilayah Persekutuan Kuala Lumpur" },
  WBA0023: { name: "SK Bukit Damansara", label: "Selangor" },
};

export const SchoolSidebar: React.FC<SchoolSidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { schoolId = "WBA0021" } = useParams<{ schoolId?: string }>();
  const { user, claims } = useAuth();

  // Retrieve authorized role for active school
  const userRoles = claims?.roles || {};
  const currentRole = userRoles[schoolId] || "pemerhati"; // Fallback to read-only observer if undefined

  // Friendly role translation
  const getRoleLabel = (role: string) => {
    switch (role?.toLowerCase()) {
      case "admin":
        return "PENTADBIR (ADMIN)";
      case "penyelaras":
        return "PENYELARAS PIBG";
      case "pemerhati":
        return "PEMERHATI SESI";
      default:
        return "PENGGUNA SEKOLAH";
    }
  };

  const currentRoleLabel = getRoleLabel(currentRole);

  const menuItems = [
    {
      label: "Dashboard",
      path: `/sekolah/${schoolId}/dashboard`,
      icon: LayoutDashboard,
      desc: "Ringkasan & Stats",
    },
    {
      label: "Maklumat Ahli",
      path: `/sekolah/${schoolId}/members`,
      icon: Users,
      desc: "Senarai Ahli Sekolah",
    },
    {
      label: "Jawatankuasa",
      path: `/sekolah/${schoolId}/committee`,
      icon: UserCheck,
      desc: "Ahli Jawatankuasa",
    },
    {
      label: "Mesyuarat",
      path: `/sekolah/${schoolId}/meetings`,
      icon: CalendarDays,
      desc: "Minit & Notis",
    },
    {
      label: "Kewangan",
      path: `/sekolah/${schoolId}/finance`,
      icon: Coins,
      desc: "Penyata & Urusniaga",
    },
    {
      label: "Audit Sesi",
      path: `/sekolah/${schoolId}/audit`,
      icon: ShieldCheck,
      desc: "Audit & Verifikasi",
    },
    {
      label: "Fail & Dokumen",
      path: `/sekolah/${schoolId}/documents`,
      icon: FolderOpen,
      desc: "Penyimpanan Fail",
    },
    {
      label: "Pematuhan",
      path: `/sekolah/${schoolId}/compliance`,
      icon: CheckCircle2,
      desc: "Status Tatatertib",
    },
    {
      label: "Hak Akses",
      path: `/sekolah/${schoolId}/access`,
      icon: Key,
      desc: "Pengurusan Kuasa",
      requiredRole: "admin", // restricted item example
    },
    {
      label: "Tetapan Sekolah",
      path: `/sekolah/${schoolId}/settings`,
      icon: Settings,
      desc: "Profil & Lencana",
      requiredRole: "admin", // restricted item example
    },
  ];

  // Filter items based on user role if requested
  const filteredMenuItems = menuItems.filter((item) => {
    if (!item.requiredRole) return true;
    if (claims?.isAdmin) return true; // global admin override
    if (item.requiredRole === "admin" && currentRole === "admin") return true;
    return false; // hide administrative actions from observer/penyelaras
  });

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  const schoolMeta = DEMO_SCHOOL_MAP[schoolId] || {
    name: "Sekolah Berdaftar",
    label: "Portal Urus Setia",
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-xs md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-white border-r border-slate-200 transition-transform duration-300 md:static md:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand/School header section */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 text-white p-2 rounded-md flex items-center justify-center font-bold">
              <GraduationCap className="h-4.5 w-4.5" />
            </div>
            <div className="overflow-hidden">
              <span className="font-bold text-slate-900 tracking-tight leading-tight text-sm block truncate max-w-[150px]">
                {schoolMeta.name}
              </span>
              <span className="text-[9px] text-slate-400 font-bold tracking-wider uppercase block">
                Kod: {schoolId}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md md:hidden cursor-pointer"
            aria-label="Tutup Menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 px-3 flex justify-between items-center">
            <span>Menu Utama</span>
            <span className="text-[8px] bg-slate-100 text-slate-500 font-mono px-1.5 py-0.5 rounded uppercase">
              {currentRole}
            </span>
          </div>
          {filteredMenuItems.map((item) => {
            const IconComponent = item.icon;
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  // close sidebar on link selection in mobile
                  if (window.innerWidth < 768) {
                    onClose();
                  }
                }}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all group cursor-pointer ${
                  active
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                }`}
              >
                <IconComponent
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    active ? "text-blue-700" : "text-slate-400 group-hover:text-slate-600"
                  }`}
                />
                <div className="flex flex-col">
                  <span>{item.label}</span>
                  <span
                    className={`text-[9px] ${
                      active ? "text-blue-500 font-normal" : "text-slate-400 group-hover:text-slate-500"
                    }`}
                  >
                    {item.desc}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User identification footer info */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-3">
            {user?.photoURL ? (
              <img
                src={user.photoURL}
                alt="Profile"
                referrerPolicy="no-referrer"
                className="h-9 w-9 rounded-full object-cover border border-slate-200"
              />
            ) : (
              <div className="h-9 w-9 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center font-bold text-xs uppercase">
                {user?.displayName ? user.displayName.substring(0, 2) : "CG"}
              </div>
            )}
            <div className="flex flex-col overflow-hidden">
              <p className="text-xs font-bold text-slate-900 truncate leading-none">
                {user?.displayName || user?.email?.split("@")[0] || "Cikgu Penyelaras"}
              </p>
              <p className="text-[9px] text-blue-600 font-bold truncate mt-1 leading-none tracking-wider uppercase">
                {currentRoleLabel}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
