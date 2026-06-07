import React from "react";
import { Link } from "react-router-dom";
import { PlusCircle, Users, Coins, FileText, CheckSquare, CalendarPlus, ShieldAlert } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/Card";
import { Button } from "../../ui/Button";

export interface QuickActionPanelProps {
  schoolId: string;
  onAddMeetingClick: () => void;
  onAddMemberClick?: () => void;
  onRecordTxClick?: () => void;
  onUploadDocClick?: () => void;
  loading?: boolean;
}

export const QuickActionPanel: React.FC<QuickActionPanelProps> = ({
  schoolId,
  onAddMeetingClick,
  onAddMemberClick,
  onRecordTxClick,
  onUploadDocClick,
  loading = false,
}) => {
  if (loading) {
    return (
      <Card id="quick-action-panel">
        <CardContent className="p-6 space-y-4 animate-pulse">
          <div className="h-10 bg-slate-205 rounded-lg w-full" />
          <div className="grid grid-cols-2 gap-3">
            <div className="h-16 bg-slate-100 rounded-lg" />
            <div className="h-16 bg-slate-100 rounded-lg" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card id="quick-action-panel" className="bg-slate-900 text-white overflow-hidden shadow-md">
      {/* Visual neon style badge decoration */}
      <div className="absolute top-0 right-0 h-44 w-32 bg-blue-500/10 rounded-full blur-2xl pointer-events-none" />
      
      <CardHeader className="py-4 border-b border-white/5">
        <CardTitle className="text-white flex items-center gap-2 text-sm font-bold">
          <PlusCircle className="h-4.5 w-4.5 text-blue-400 font-bold" />
          Urus Setia Pantas (Aktiviti Mandat)
        </CardTitle>
      </CardHeader>

      <CardContent className="p-5 space-y-4.5 relative">
        {/* Prominent Primary CTA (Add Meeting) */}
        <div className="space-y-1.5">
          <button
            type="button"
            onClick={onAddMeetingClick}
            className="w-full h-11 py-2.5 px-4 bg-blue-600 hover:bg-blue-500 active:scale-[0.99] text-white rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-900/40 border border-blue-500 uppercase tracking-wider"
          >
            <CalendarPlus className="h-4.5 w-4.5 shrink-0 animate-pulse text-blue-200" />
            Tambah Sesi Mesyuarat Baru
          </button>
          <p className="text-[10px] text-slate-400 text-center leading-normal">
            Gunakan butang di atas sebagai tindakan utama merasmikan mesyuarat murni.
          </p>
        </div>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-white/10"></div>
          <span className="flex-shrink mx-3 text-slate-500 text-[8px] font-bold tracking-widest uppercase">Pintasan Lain</span>
          <div className="flex-grow border-t border-white/10"></div>
        </div>

        {/* Shortcuts grid */}
        <div className="grid grid-cols-2 gap-3.5">
          <Link
            to={`/sekolah/${schoolId}/members`}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl space-y-1.5 text-left transition group"
          >
            <Users className="h-4 w-4 text-blue-405 group-hover:scale-105 transition-transform" />
            <div>
              <h5 className="text-[11px] font-bold text-slate-100">Daftar Ahli</h5>
              <p className="text-[9px] text-slate-400 font-medium">Buku daftar PIBG</p>
            </div>
          </Link>

          <Link
            to={`/sekolah/${schoolId}/finance`}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl space-y-1.5 text-left transition group"
          >
            <Coins className="h-4 w-4 text-emerald-405 group-hover:scale-105 transition-transform" />
            <div>
              <h5 className="text-[11px] font-bold text-slate-100">Kewangan</h5>
              <p className="text-[9px] text-slate-400 font-medium font-sans">Rekod sumbangan</p>
            </div>
          </Link>

          <Link
            to={`/sekolah/${schoolId}/documents`}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl space-y-1.5 text-left transition group"
          >
            <FileText className="h-4 w-4 text-indigo-405 group-hover:scale-105 transition-transform" />
            <div>
              <h5 className="text-[11px] font-bold text-slate-100">Lampir Fail</h5>
              <p className="text-[9px] text-slate-400 font-medium">PDF & Penyata Bank</p>
            </div>
          </Link>

          <Link
            to={`/sekolah/${schoolId}/audit`}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 rounded-xl space-y-1.5 text-left transition group"
          >
            <CheckSquare className="h-4 w-4 text-amber-405 group-hover:scale-105 transition-transform" />
            <div>
              <h5 className="text-[11px] font-bold text-slate-100">Audit Sesi</h5>
              <p className="text-[9px] text-slate-400 font-medium">Status pengesahan</p>
            </div>
          </Link>
        </div>
      </CardContent>
    </Card>
  );
};
