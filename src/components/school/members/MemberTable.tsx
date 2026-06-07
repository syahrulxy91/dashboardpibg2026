import React from "react";
import { Mail, Phone, Calendar, Shield, Edit2, Trash2, UserPlus, AlertTriangle } from "lucide-react";
import { Member, MemberCategory, MemberStatus } from "../../../types/member";
import { Badge } from "../../ui/Badge";

interface MemberTableProps {
  members: Member[];
  onEditMember: (member: Member) => void;
  onDeleteMember: (memberId: string) => void;
  onAssignToCommittee?: (member: Member) => void;
  committeePositionMap?: Record<string, string>; // Maps positionId to Position Title
}

export const MemberTable: React.FC<MemberTableProps> = ({
  members,
  onEditMember,
  onDeleteMember,
  onAssignToCommittee,
  committeePositionMap = {},
}) => {
  const getCategoryBadge = (category: MemberCategory) => {
    switch (category) {
      case "Guru":
        return <Badge variant="primary">Pendidik (Guru)</Badge>;
      case "Ibu Bapa":
        return <Badge variant="info">Ibu Bapa / Penjaga</Badge>;
      case "Masyarakat":
        return <Badge variant="warning">Masyarakat Awam</Badge>;
      case "NGO":
        return <Badge variant="danger">NGO / Khas</Badge>;
      default:
        return <Badge variant="neutral">{category}</Badge>;
    }
  };

  const getStatusBadge = (status: MemberStatus) => {
    switch (status) {
      case "Aktif":
        return <Badge variant="success">Aktif Berdaftar</Badge>;
      case "Tidak Aktif":
        return <Badge variant="neutral">Tidak Aktif</Badge>;
      case "Digantung":
        return <Badge variant="danger">Digantung Keahlian</Badge>;
      default:
        return <Badge variant="neutral">{status}</Badge>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs" id="member-list-table">
      {members.length === 0 ? (
        <div className="p-12 text-center text-slate-500 space-y-3">
          <AlertTriangle className="h-10 w-10 text-amber-500 mx-auto animate-bounce" />
          <h4 className="text-sm font-bold text-slate-800">Tiada Profil Ahli Dikesan</h4>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Sila bersihkan penapis carian atau daftar profil ahli baru bagi memenuhi takwim keahlian rasmi sekolah.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-sans">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 font-mono font-bold text-slate-550 uppercase tracking-wider text-[10.5px]">ID Ahli</th>
                <th className="p-4 font-mono font-bold text-slate-550 uppercase tracking-wider text-[10.5px]">Maklumat Ahli / Hubungan</th>
                <th className="p-4 font-mono font-bold text-slate-550 uppercase tracking-wider text-[10.5px]">Sektor Profil</th>
                <th className="p-4 font-mono font-bold text-slate-550 uppercase tracking-wider text-[10.5px]">Jawatan Umum</th>
                <th className="p-4 font-mono font-bold text-slate-550 uppercase tracking-wider text-[10.5px]">Jawatan Jawatankuasa (PIBG)</th>
                <th className="p-4 font-mono font-bold text-slate-550 uppercase tracking-wider text-[10.5px]">Status Berdaftar</th>
                <th className="p-4 font-mono font-bold text-slate-550 uppercase tracking-wider text-[10.5px] text-right">Tindakan Kelola</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {members.map((member) => {
                const assignedPositionTitle = member.positionId ? committeePositionMap[member.positionId] : null;

                return (
                  <tr key={member.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* ID Ahli */}
                    <td className="p-4">
                      <span className="font-mono text-xs font-extrabold text-slate-450 uppercase block">
                        {member.id}
                      </span>
                      <span className="text-[9px] text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                        <Calendar className="h-3 w-3 shrink-0" />
                        Sejak {member.joinedDate}
                      </span>
                    </td>

                    {/* Member Name and contact details */}
                    <td className="p-4 max-w-xs">
                      <div className="space-y-1">
                        <span className="font-extrabold text-slate-900 block text-xs leading-tight">
                          {member.name}
                        </span>
                        <div className="flex flex-col gap-0.5 text-[10.5px] text-slate-500 font-medium">
                          <span className="flex items-center gap-1">
                            <Mail className="h-3 w-3 text-slate-400 shrink-0" />
                            {member.email}
                          </span>
                          <span className="flex items-center gap-1">
                            <Phone className="h-3 w-3 text-slate-400 shrink-0" />
                            {member.phone}
                          </span>
                        </div>
                      </div>
                    </td>

                    {/* Sector Profile Category */}
                    <td className="p-4 whitespace-nowrap">
                      {getCategoryBadge(member.category)}
                    </td>

                    {/* General Role (e.g. Guru Kelas) */}
                    <td className="p-4 font-semibold text-slate-650">
                      {member.role}
                    </td>

                    {/* Board Committee role */}
                    <td className="p-4">
                      {assignedPositionTitle ? (
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-150 px-2 py-0.5 rounded-lg">
                          <Shield className="h-3 w-3 text-indigo-550 shrink-0" />
                          {assignedPositionTitle}
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5 md:gap-2">
                          <span className="text-[10px] text-slate-400 italic font-medium">Ahli Biasa</span>
                          {onAssignToCommittee && member.status === "Aktif" && (
                            <button
                              type="button"
                              onClick={() => onAssignToCommittee(member)}
                              className="p-1 hover:bg-indigo-50 text-indigo-550 hover:text-indigo-700 rounded-md border border-slate-200 hover:border-indigo-200 transition"
                              title="Lantik ke dalam Jawatankuasa PIBG"
                            >
                              <UserPlus className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Member status */}
                    <td className="p-4 whitespace-nowrap">
                      {getStatusBadge(member.status)}
                    </td>

                    {/* Action buttons list */}
                    <td className="p-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          type="button"
                          onClick={() => onEditMember(member)}
                          className="p-1.5 hover:bg-slate-100 text-slate-500 hover:text-blue-600 rounded-lg border border-slate-200 hover:border-blue-200 transition"
                          title="Sunting Maklumat Ahli"
                        >
                          <Edit2 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`Adakah anda pasti mahu memadam profil ahli '${member.name}'?`)) {
                              onDeleteMember(member.id);
                            }
                          }}
                          className="p-1.5 hover:bg-rose-50 text-slate-500 hover:text-rose-600 rounded-lg border border-slate-200 hover:border-rose-200 transition"
                          title="Gugurkan Rekod Ahli"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
