import React from "react";
import { User, Shield, ShieldCheck, ShieldAlert, UserX, UserCheck, HelpCircle } from "lucide-react";
import { CommitteePosition, Member, MemberCategory } from "../../../types/member";
import { Badge } from "../../ui/Badge";

interface PositionAssignmentTableProps {
  positions: CommitteePosition[];
  members: Member[];
  onAssignMember: (positionId: string, memberId: string | "" | null) => void;
  isSecretary: boolean;
}

export const PositionAssignmentTable: React.FC<PositionAssignmentTableProps> = ({
  positions,
  members,
  onAssignMember,
  isSecretary,
}) => {
  // Translate categories for visuals
  const renderCategoryRequired = (cat: MemberCategory) => {
    switch (cat) {
      case "Guru":
        return <span className="text-[10px] bg-slate-100 text-slate-700 border border-slate-205 px-2 py-0.5 rounded font-bold">Wajib Pendidik (Guru)</span>;
      case "Ibu Bapa":
        return <span className="text-[10px] bg-sky-50 text-sky-700 border border-sky-100 px-2 py-0.5 rounded font-bold">Wajib Ibu Bapa / Penjaga</span>;
      case "Masyarakat":
        return <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded font-bold">Wajib Ahli Komuniti</span>;
      case "NGO":
        return <span className="text-[10px] bg-purple-50 text-purple-700 border border-purple-100 px-2 py-0.5 rounded font-bold">Wajib Wakil NGO / Luar</span>;
      default:
        return <span className="text-[10px] bg-slate-50 text-slate-500 border border-slate-200 px-2 py-0.5 rounded font-bold">{cat}</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs" id="position-assignment-structure">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs font-sans">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-[10.5px]">Nama Jawatan Jawatankuasa</th>
              <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-[10.5px]">Syarat Kelayakan Sektor</th>
              <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-[10.5px]">Penyandang Semasa</th>
              <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-[10.5px] text-center">Status Pemenuhan</th>
              {isSecretary && (
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-[10.5px] text-right">Kelola Kemasukan Jawatan</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {positions.map((pos) => {
              // Find the assigned member
              const assignedMember = members.find((m) => m.id === pos.assignedMemberId);
              
              // Filter candidate list: must be active, same category, and not currently holding a separate role (or can switch)
              const candidateList = members.filter((m) => {
                const sameCategory = m.category === pos.categoryRequired;
                const isActive = m.status === "Aktif";
                return sameCategory && isActive;
              });

              // Check if currently assigned member is compliant with the category rule!
              const isCompliant = assignedMember ? assignedMember.category === pos.categoryRequired : false;

              return (
                <tr key={pos.id} className="hover:bg-slate-50/50 transition-colors">
                  {/* Position Title */}
                  <td className="p-4 max-w-[180px]">
                    <div className="space-y-0.5">
                      <span className="font-extrabold text-slate-900 block leading-tight text-xs">
                        {pos.title}
                      </span>
                      <span className="text-[10px] text-slate-450 block font-medium leading-normal">
                        {pos.description}
                      </span>
                    </div>
                  </td>

                  {/* Mandated Requirement Category */}
                  <td className="p-4 whitespace-nowrap">
                    {renderCategoryRequired(pos.categoryRequired)}
                  </td>

                  {/* Profile of currently assigned member */}
                  <td className="p-4">
                    {assignedMember ? (
                      <div className="space-y-1">
                        <span className="font-bold text-slate-900 block leading-tight">
                          {assignedMember.name}
                        </span>
                        <span className="text-[10px] text-slate-500 flex flex-wrap gap-x-2 gap-y-0.5">
                          <span>ID: {assignedMember.id}</span>
                          <span>•</span>
                          <span>{assignedMember.email}</span>
                        </span>
                      </div>
                    ) : (
                      <span className="text-slate-400 font-medium italic">
                        Kekosongan Jawatan (Tiada Penyandang)
                      </span>
                    )}
                  </td>

                  {/* Compliance Status */}
                  <td className="p-4 text-center">
                    {assignedMember ? (
                      isCompliant ? (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-lg">
                          <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                          Dipenuhi (Sah)
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-rose-700 bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-lg">
                          <ShieldAlert className="h-3.5 w-3.5 shrink-0 animate-pulse" />
                          Salah Sektor
                        </span>
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-extrabold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-lg">
                        <UserX className="h-3.5 w-3.5 shrink-0" />
                        Belum Diisi
                      </span>
                    )}
                  </td>

                  {/* Interactive Assign Selector for secretary */}
                  {isSecretary && (
                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Inline selector dropdown */}
                        <select
                          value={pos.assignedMemberId || ""}
                          onChange={(e) => onAssignMember(pos.id, e.target.value || null)}
                          className="px-2 py-1 bg-slate-50 hover:bg-slate-100 border border-slate-205 rounded-md font-bold focus:ring-1 focus:ring-blue-500 text-[10.5px] cursor-pointer"
                        >
                          <option value="">-- Melantik Calon Ahli --</option>
                          {candidateList.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.name} ({m.category})
                            </option>
                          ))}
                        </select>

                        {/* Vacate assignment shortcut button */}
                        {pos.assignedMemberId && (
                          <button
                            type="button"
                            onClick={() => onAssignMember(pos.id, null)}
                            className="p-1 hover:bg-slate-100 border border-slate-200 text-slate-400 hover:text-rose-600 rounded-md transition"
                            title="Gugurkan Kelayakan Jawatan"
                          >
                            <UserX className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
