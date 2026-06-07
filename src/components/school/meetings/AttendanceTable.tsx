import React, { useState } from "react";
import { Users, Search, Check, AlertCircle, Edit2, RotateCcw, CloudLightning, HelpCircle } from "lucide-react";
import { AttendanceRecord } from "../../../types/meeting";
import { SearchInput } from "../../ui/SearchInput";

export interface AttendanceTableProps {
  attendance: AttendanceRecord[];
  onUpdateStatus?: (userId: string, status: "hadir" | "tidak_hadir" | "bersebab", remarks?: string) => void;
  isSecretary: boolean;
}

export const AttendanceTable: React.FC<AttendanceTableProps> = ({
  attendance,
  onUpdateStatus,
  isSecretary,
}) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editedRemarks, setEditedRemarks] = useState("");

  const filtered = attendance.filter((item) => {
    const q = searchTerm.toLowerCase();
    return (
      item.name.toLowerCase().includes(q) ||
      item.role.toLowerCase().includes(q) ||
      item.email.toLowerCase().includes(q)
    );
  });

  const presentCount = attendance.filter((a) => a.status === "hadir").length;

  const getStatusBadgeStyle = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "hadir":
        return "bg-emerald-50 text-emerald-700 border-emerald-100";
      case "tidak_hadir":
        return "bg-red-50 text-red-700 border-red-100";
      case "bersebab":
        return "bg-amber-50 text-amber-700 border-amber-100";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const getStatusLabel = (status: AttendanceRecord["status"]) => {
    switch (status) {
      case "hadir":
        return "Hadir";
      case "tidak_hadir":
        return "Tidak Hadir";
      case "bersebab":
        return "Bersebab";
    }
  };

  return (
    <div className="space-y-4" id="attendance-table-component">
      {/* Search and Summary */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-50/70 p-3 rounded-xl border border-slate-200">
        <SearchInput
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Cari nama pegawai/biro..."
          className="max-w-xs w-full bg-white text-xs"
        />

        <div className="flex items-center gap-3 text-[10.5px] font-bold text-slate-500 font-mono">
          <span>Keahlian Rasmi: {attendance.length} S/U</span>
          <span className="text-slate-300">•</span>
          <span className="text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
            Hadir: {presentCount}
          </span>
        </div>
      </div>

      {/* Embedded Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden text-xs">
        {filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-400">
            Tiada rekod ahli berdaftar ditemui untuk carian &quot;{searchTerm}&quot;.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-200">
                  <th className="p-3 font-mono font-bold text-slate-500 uppercase tracking-tight">Kakitangan</th>
                  <th className="p-3 font-mono font-bold text-slate-500 uppercase tracking-tight">Peranan / Biro</th>
                  <th className="p-3 font-mono font-bold text-slate-500 uppercase tracking-tight">Status Kehadiran</th>
                  {isSecretary && (
                    <th className="p-3 font-mono font-bold text-slate-500 uppercase tracking-tight text-right">Tindakan Keizinan</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filtered.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* User Profile */}
                    <td className="p-3">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900">{user.name}</span>
                        <span className="text-[10px] text-slate-500">{user.email}</span>
                      </div>
                    </td>

                    {/* PIBG / KPM designation details */}
                    <td className="p-3">
                      <span className="text-slate-600 font-semibold">{user.role}</span>
                    </td>

                    {/* Status badges */}
                    <td className="p-3">
                      <div className="flex flex-col gap-1 items-start">
                        <span className={`inline-flex px-2 py-0.5 rounded text-[10.5px] font-bold border ${getStatusBadgeStyle(user.status)}`}>
                          {getStatusLabel(user.status)}
                        </span>
                        {user.remarks && (
                          <span className="text-[10px] text-slate-500 italic max-w-xs truncate">
                            Catatan: {user.remarks}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Selection Controls for Secretary */}
                    {isSecretary && (
                      <td className="p-3 text-right">
                        {editingId === user.id ? (
                          <div className="flex items-center justify-end gap-1.5">
                            <input
                              type="text"
                              value={editedRemarks}
                              onChange={(e) => setEditedRemarks(e.target.value)}
                              placeholder="Tambah catatan bersebab..."
                              className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[10px] outline-hidden w-36 font-semibold"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (onUpdateStatus) {
                                  onUpdateStatus(user.id, "bersebab", editedRemarks);
                                }
                                setEditingId(null);
                                setEditedRemarks("");
                              }}
                              className="p-1.5 bg-emerald-500 text-white rounded hover:bg-emerald-600 transition"
                              title="Sahkan Bersebab"
                            >
                              <Check className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(null);
                                setEditedRemarks("");
                              }}
                              className="p-1.5 bg-slate-200 text-slate-650 rounded hover:bg-slate-300 transition"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center justify-end gap-1">
                            <button
                              type="button"
                              onClick={() => onUpdateStatus && onUpdateStatus(user.id, "hadir")}
                              className={`px-2 py-1 rounded text-[10.5px] font-bold transition cursor-pointer ${
                                user.status === "hadir"
                                  ? "bg-emerald-600 text-white shadow-xs"
                                  : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                              }`}
                            >
                              Hadir
                            </button>
                            <button
                              type="button"
                              onClick={() => onUpdateStatus && onUpdateStatus(user.id, "tidak_hadir")}
                              className={`px-2 py-1 rounded text-[10.5px] font-bold transition cursor-pointer ${
                                user.status === "tidak_hadir"
                                  ? "bg-red-600 text-white shadow-xs"
                                  : "bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-700"
                              }`}
                            >
                              Tidak
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setEditingId(user.id);
                                setEditedRemarks(user.remarks || "");
                              }}
                              className={`px-2 py-1 rounded text-[10.5px] font-bold transition cursor-pointer ${
                                user.status === "bersebab"
                                  ? "bg-amber-600 text-white shadow-xs"
                                  : "bg-slate-100 text-slate-600 hover:bg-amber-50 hover:text-amber-700"
                              }`}
                            >
                              Sebab
                            </button>
                          </div>
                        )}
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
