import React from "react";
import { Meeting, MeetingType, MeetingStatus, MinutesApprovalStatus } from "../../../types/meeting";
import { Badge } from "../../ui/Badge";
import { Calendar, MapPin, Eye, FileSpreadsheet, Lock, AlertOctagon, HelpCircle, Check, X, FileText } from "lucide-react";

export interface MeetingTableProps {
  meetings: Meeting[];
  onViewDetails: (meeting: Meeting) => void;
  onEditMeeting?: (meeting: Meeting) => void;
  isSecretary: boolean;
}

export const MeetingTable: React.FC<MeetingTableProps> = ({
  meetings,
  onViewDetails,
  onEditMeeting,
  isSecretary,
}) => {
  const getMeetingTypeBadge = (type: MeetingType) => {
    switch (type) {
      case "MAT":
        return <Badge variant="danger">MAT</Badge>;
      case "AJK":
        return <Badge variant="blue">AJK</Badge>;
      case "EGM":
      default:
        return <Badge variant="warning">EGM</Badge>;
    }
  };

  const getMeetingStatusBadge = (status: MeetingStatus) => {
    switch (status) {
      case "Selesai":
        return <Badge variant="success">Selesai</Badge>;
      case "Sedang_Berlangsung":
        return <Badge variant="info">Berlangsung</Badge>;
      case "Draf_Minit":
        return <Badge variant="warning">Draf Minit</Badge>;
      case "Panggilan":
        return <Badge variant="neutral">Notis Edaran</Badge>;
      case "Draf":
      default:
        return <Badge variant="neutral">Draf</Badge>;
    }
  };

  const getMinutesApprovalBadge = (status: MinutesApprovalStatus) => {
    switch (status) {
      case "Disahkan":
        return <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">Disahkan</span>;
      case "Menunggu_Tandatangan":
        return <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-1.5 py-0.5 rounded animate-pulse">Menunggu GB</span>;
      case "Draf":
        return <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-700 bg-blue-50 border border-blue-105 px-1.5 py-0.5 rounded">Draf Minit</span>;
      case "Tiada":
      default:
        return <span className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-400 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded">Tiada</span>;
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs" id="meetings-list-table">
      {meetings.length === 0 ? (
        <div className="p-12 text-center text-slate-500 space-y-2">
          <AlertOctagon className="h-8 w-8 text-slate-300 mx-auto" />
          <h4 className="text-xs font-bold text-slate-850">Hasil Carian Kosong</h4>
          <p className="text-[10.5px] text-slate-500 max-w-sm mx-auto">
            Tiada rekod mesyuarat bersesuaian dikesan buat masa sekarang. Sila tambah draf mesyuarat baru.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider">Tajuk Mesyuarat</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-center">Jenis</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider">Tarikh & Masa</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider">Tempat</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider">Status Sidang</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-center">Notis Panggilan</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-center">Kuorum Min</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-center">Kehadiran</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider">Status Minit</th>
                <th className="p-4 font-mono font-bold text-slate-500 uppercase tracking-wider text-right">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {meetings.map((meet) => {
                const hadirCount = meet.attendance.filter((a) => a.status === "hadir").length;
                const quorumMet = hadirCount >= meet.quorumRequired;

                return (
                  <tr key={meet.id} className="hover:bg-slate-55/65 transition-colors">
                    {/* Title Column */}
                    <td className="p-4 max-w-xs">
                      <div className="space-y-0.5">
                        <span className="font-extrabold text-slate-905 block line-clamp-2 leading-relaxed">
                          {meet.title}
                        </span>
                        <span className="font-mono text-[9px] text-slate-400 font-semibold block uppercase">
                          Sesi-ID: {meet.id}
                        </span>
                      </div>
                    </td>

                    {/* Meeting Type Column */}
                    <td className="p-4 text-center">
                      {getMeetingTypeBadge(meet.type)}
                    </td>

                    {/* Date Column */}
                    <td className="p-4">
                      <div className="flex flex-col gap-0.5 text-slate-700 font-semibold">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-slate-400 shrink-0" />
                          {meet.date}
                        </span>
                        <span className="text-[10px] text-slate-500 font-medium pl-4">
                          {meet.time}
                        </span>
                      </div>
                    </td>

                    {/* Venue Column */}
                    <td className="p-4 max-w-[120px] truncate">
                      <span className="flex items-center gap-1 text-slate-650" title={meet.venue}>
                        <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                        {meet.venue}
                      </span>
                    </td>

                    {/* Sidang Status Column */}
                    <td className="p-4">
                      {getMeetingStatusBadge(meet.status)}
                    </td>

                    {/* Notice Issued Column */}
                    <td className="p-4 text-center">
                      {meet.noticeIssued ? (
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded leading-none">
                          <Check className="h-3 w-3 shrink-0" /> Ya
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded leading-none">
                          <X className="h-3 w-3 shrink-0" /> Draf
                        </span>
                      )}
                    </td>

                    {/* Quorum required */}
                    <td className="p-4 text-center font-mono font-bold text-slate-750">
                      {meet.quorumRequired}
                    </td>

                    {/* Attendances counts */}
                    <td className="p-4 text-center font-mono">
                      <span className={`px-2 py-0.5 rounded-lg text-[10.5px] font-bold ${quorumMet ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-amber-50 text-amber-600 border border-amber-100"}`}>
                        {hadirCount} orang
                      </span>
                    </td>

                    {/* Minutes Status */}
                    <td className="p-4">
                      {getMinutesApprovalBadge(meet.minutesStatus)}
                    </td>

                    {/* Actions Drawer button */}
                    <td className="p-4 text-right">
                      <div className="flex gap-1.5 justify-end">
                        <button
                          type="button"
                          onClick={() => onViewDetails(meet)}
                          className="inline-flex items-center gap-1 py-1.5 px-2 bg-blue-50 text-blue-650 hover:bg-blue-100 border border-blue-150 rounded-lg text-[10.5px] font-bold transition active:scale-95 cursor-pointer"
                          title="Lihat Butiran & Urus Sidang"
                        >
                          <Eye className="h-3.5 w-3.5 shrink-0" />
                          Urus
                        </button>
                        {isSecretary && onEditMeeting && (
                          <button
                            type="button"
                            onClick={() => onEditMeeting(meet)}
                            className="inline-flex items-center gap-1 py-1.5 px-2 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-250 rounded-lg text-[10.5px] font-bold transition active:scale-95 cursor-pointer"
                            title="Kemaskini Log Perbincangan"
                          >
                            Edit
                          </button>
                        )}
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
