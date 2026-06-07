import React, { useState } from "react";
import { Key, UserMinus, ShieldAlert, ArrowRight, Mail, Clock, Search, HelpCircle, Eye } from "lucide-react";
import { Badge } from "../../ui/Badge";
import { SearchInput } from "../../ui/SearchInput";
import { Button } from "../../ui/Button";

export interface UserAccessData {
  id: string;
  name: string;
  email: string;
  role: "secretary_pibg" | "principal" | "pk_pentadbiran" | "admin" | string;
  status: "aktif" | "suspended" | string;
  lastLogin: string;
}

export interface AccessTableProps {
  users: UserAccessData[];
  onRevokeAccess: (user: UserAccessData) => void;
  isSecretary: boolean;
  loading?: boolean;
}

const ROLE_LABELS_MAP: Record<string, { label: string; color: "blue" | "success" | "warning" | "danger" | "neutral" | "info" }> = {
  secretary_pibg: { label: "Setiausaha PIBG", color: "blue" },
  principal: { label: "Guru Besar (MOE)", color: "success" },
  pk_pentadbiran: { label: "PK Pentadbiran (MOE)", color: "warning" },
  admin: { label: "Pengelola Portal Utama", color: "danger" },
};

export const AccessTable: React.FC<AccessTableProps> = ({
  users,
  onRevokeAccess,
  isSecretary,
  loading = false,
}) => {
  const [searchQuery, setSearchQuery] = useState("");

  const getRoleLabelAndColor = (roleStr: string) => {
    return ROLE_LABELS_MAP[roleStr] || { label: roleStr, color: "neutral" };
  };

  // Filter based on search input (name or email)
  const filteredUsers = users.filter((u) => {
    const q = searchQuery.toLowerCase();
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.role.toLowerCase().includes(q);
  });

  return (
    <div className="space-y-4" id="access-table-component">
      
      {/* Search Header Row */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
        <SearchInput
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Cari mengikut nama, e-mel, atau peranan..."
          className="max-w-md w-full bg-white"
        />
        <div className="text-[11px] font-bold text-slate-500 font-mono">
          Bilangan Kakitangan: <span className="bg-slate-200 text-slate-800 px-2 py-0.5 rounded ml-0.5">{filteredUsers.length}</span>
        </div>
      </div>

      {/* Main Responsive Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        {loading ? (
          <div className="p-12 text-center text-slate-550 space-y-3 animate-pulse">
            <div className="h-6 bg-slate-100 rounded-sm w-1/4 mx-auto" />
            <div className="h-4 bg-slate-50 rounded-sm w-1/3 mx-auto" />
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="p-12 text-center text-slate-500 space-y-2">
            <Search className="h-8 w-8 text-slate-350 mx-auto" />
            <h4 className="text-xs font-bold text-slate-800">Carian Tiada Hasil</h4>
            <p className="text-[10.5px] text-slate-500 max-w-sm mx-auto">
              Tiada rekod pegawai berdaftar berpadanan dengan kata kunci &quot;{searchQuery}&quot;. Sila ubah perkataan rujukan.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/70 border-b border-slate-200">
                  <th className="p-4 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Nama & Akaun</th>
                  <th className="p-4 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Peranan Lantikan</th>
                  <th className="p-4 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Log Masuk Akhir</th>
                  <th className="p-4 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider">Status Akses</th>
                  <th className="p-4 text-xs font-mono font-bold text-slate-500 uppercase tracking-wider text-right">Tindakan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {filteredUsers.map((user) => {
                  const roleConfig = getRoleLabelAndColor(user.role);
                  return (
                    <tr key={user.id} className="hover:bg-slate-55/60 transition-colors">
                      {/* Name / Contact details column */}
                      <td className="p-4">
                        <div className="flex flex-col">
                          <span className="font-bold text-slate-950 text-xs pb-0.5">{user.name}</span>
                          <span className="text-[10.5px] text-slate-500 flex items-center gap-1.5 leading-none">
                            <Mail className="h-3 w-3 text-slate-400" /> {user.email}
                          </span>
                        </div>
                      </td>

                      {/* Display Role Badges */}
                      <td className="p-4">
                        <div className="flex flex-col gap-1 items-start">
                          <Badge variant={roleConfig.color}>
                            {roleConfig.label}
                          </Badge>
                          <span className="text-[9px] font-mono font-semibold text-slate-400">
                            {user.role}
                          </span>
                        </div>
                      </td>

                      {/* Last active dates */}
                      <td className="p-4">
                        <span className="text-slate-650 flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5 text-slate-400" /> {user.lastLogin}
                        </span>
                      </td>

                      {/* Active level statuses */}
                      <td className="p-4">
                        <span className="inline-flex items-center gap-1.5 font-bold text-slate-700">
                          <span className={`inline-block h-1.5 w-1.5 rounded-full ${user.status === "aktif" ? "bg-emerald-500" : "bg-rose-500"}`} />
                          {user.status === "aktif" ? "Aktif" : "Digantung"}
                        </span>
                      </td>

                      {/* Operations: Revoke and Cancel triggers */}
                      <td className="p-4 text-right">
                        {isSecretary ? (
                          <button
                            type="button"
                            onClick={() => onRevokeAccess(user)}
                            className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-red-50 hover:bg-red-100 border border-red-150 rounded-lg text-[10.5px] font-bold text-red-700 active:scale-95 transition cursor-pointer"
                          >
                            <UserMinus className="h-3.5 w-3.5 shrink-0 text-red-500" />
                            Gantung Akses
                          </button>
                        ) : (
                          <div className="relative group inline-block">
                            <button
                              type="button"
                              disabled
                              className="inline-flex items-center gap-1.5 py-1.5 px-3 bg-slate-50 border border-slate-200 rounded-lg text-[10.5px] font-bold text-slate-400 cursor-not-allowed opacity-70"
                            >
                              <UserMinus className="h-3.5 w-3.5 shrink-0" />
                              Sekat Akses
                            </button>
                            <div className="absolute right-0 bottom-full mb-1 hidden group-hover:block bg-slate-800 text-white text-[9px] p-2 rounded shadow-md w-40 text-center leading-normal z-10 font-bold">
                              Hanya Setiausaha PIBG berhak menggantung akses.
                            </div>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
