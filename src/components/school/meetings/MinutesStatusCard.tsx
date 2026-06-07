import React from "react";
import { FileText, CheckCircle2, AlertCircle, Clock, ShieldCheck, Download, Edit3 } from "lucide-react";
import { Meeting, MinutesApprovalStatus } from "../../../types/meeting";
import { Badge } from "../../ui/Badge";

export interface MinutesStatusCardProps {
  meeting: Meeting;
  isSecretary: boolean;
  onUploadMinutes?: () => void;
  onApproveMinutes?: () => void;
}

export const MinutesStatusCard: React.FC<MinutesStatusCardProps> = ({
  meeting,
  isSecretary,
  onUploadMinutes,
  onApproveMinutes,
}) => {
  const getStatusDisplay = (status: MinutesApprovalStatus) => {
    switch (status) {
      case "Disahkan":
        return {
          bg: "bg-emerald-50 border-emerald-100",
          text: "text-emerald-800",
          title: "Minit Telah Sah & Diperakui",
          icon: <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0" />,
          desc: `Telah diluluskan secara rasmi oleh Guru Besar/Pengetua pada ${meeting.date}. Dokumen ini sedia murni untuk fail audit KPM.`,
        };
      case "Menunggu_Tandatangan":
        return {
          bg: "bg-amber-50 border-amber-200",
          text: "text-amber-800",
          title: "Menunggu Tandatangan Pegawai",
          icon: <Clock className="h-5 w-5 text-amber-500 shrink-0 animate-pulse" />,
          desc: "Draf minit telah dihantar oleh Setiausaha. Menunggu pemeriksaan dan tandatangan Guru Besar / Pengetua.",
        };
      case "Draf":
        return {
          bg: "bg-blue-50 border-blue-200",
          text: "text-blue-805",
          title: "Syllabus Draf Minit Berkas",
          icon: <Edit3 className="h-5 w-5 text-blue-505 shrink-0" />,
          desc: "Minit sedang disunting oleh Setiausaha PIBG. Belum bersedia untuk edaran umum atau kelulusan.",
        };
      case "Tiada":
      default:
        return {
          bg: "bg-slate-50 border-slate-200",
          text: "text-slate-600",
          title: "Minit Belum Difailkan",
          icon: <AlertCircle className="h-5 w-5 text-slate-400 shrink-0" />,
          desc: "Tiada rekod minit mesyuarat dimuat naik untuk sesi ini lagi. Sebaik sahaja mesyuarat selesai, Setiausaha PIBG dikehendaki memaut fail PDF.",
        };
    }
  };

  const currentStatus = getStatusDisplay(meeting.minutesStatus);

  return (
    <div className={`p-4 rounded-xl border ${currentStatus.bg} ${currentStatus.text} space-y-4`}>
      <div className="flex items-start gap-3">
        {currentStatus.icon}
        <div className="space-y-1">
          <h4 className="text-xs font-bold uppercase tracking-wider">{currentStatus.title}</h4>
          <p className="text-[11px] leading-relaxed opacity-90">{currentStatus.desc}</p>
        </div>
      </div>

      {meeting.minutesFileUrl && (
        <div className="bg-white/70 backdrop-blur-xs border border-white p-2.5 rounded-lg flex items-center justify-between text-xs text-slate-800 font-semibold gap-2">
          <div className="flex items-center gap-2 overflow-hidden">
            <FileText className="h-4 w-4 text-slate-500 shrink-0" />
            <span className="truncate">{meeting.title}_Minit.pdf</span>
          </div>
          <a
            href={meeting.minutesFileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-[10.5px] font-bold text-blue-600 hover:text-blue-700 shrink-0"
          >
            <Download className="h-3.5 w-3.5" /> Unduh PDF
          </a>
        </div>
      )}

      {/* Inline context action triggers */}
      <div className="flex gap-2 justify-end pt-1">
        {isSecretary && meeting.minutesStatus === "Tiada" && onUploadMinutes && (
          <button
            type="button"
            onClick={onUploadMinutes}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[10.5px] font-bold hover:bg-blue-500 active:scale-95 transition cursor-pointer"
          >
            Muat Naik PDF Minit
          </button>
        )}

        {isSecretary && meeting.minutesStatus === "Draf" && onUploadMinutes && (
          <button
            type="button"
            onClick={onUploadMinutes}
            className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-[10.5px] font-bold hover:bg-blue-500 active:scale-95 transition cursor-pointer"
          >
            Hantar untuk Perakuan GB
          </button>
        )}

        {!isSecretary && meeting.minutesStatus === "Menunggu_Tandatangan" && onApproveMinutes && (
          <button
            type="button"
            onClick={onApproveMinutes}
            className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-[10.5px] font-bold hover:bg-emerald-500 active:scale-95 transition cursor-pointer"
          >
            Tandatangan & Sahkan Minit
          </button>
        )}
      </div>
    </div>
  );
};
