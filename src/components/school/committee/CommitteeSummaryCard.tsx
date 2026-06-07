import React from "react";
import { Users, ShieldAlert, BadgeCheck, FileCheck, Landmark, Percent } from "lucide-react";
import { CommitteeSummary } from "../../../types/member";

interface CommitteeSummaryCardProps {
  summary: CommitteeSummary;
  onApplyApproval?: () => void;
  isSecretary: boolean;
}

export const CommitteeSummaryCard: React.FC<CommitteeSummaryCardProps> = ({
  summary,
  onApplyApproval,
  isSecretary,
}) => {
  const getApprovalBadge = (status: CommitteeSummary["parentBodyApprovalStatus"]) => {
    switch (status) {
      case "Diluluskan":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-150 rounded-full">
            <BadgeCheck className="h-4.5 w-4.5 text-emerald-600" />
            Diluluskan JPW / PPD
          </span>
        );
      case "Dipohon":
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-150 rounded-full animate-pulse">
            <ShieldAlert className="h-4.5 w-4.5 text-amber-550" />
            Menunggu Kelulusan PPD
          </span>
        );
      case "Tiada":
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold text-slate-500 bg-slate-100 border border-slate-200 rounded-full">
            Belum Dikemukakan
          </span>
        );
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4" id="committee-summary-grid">
      {/* 1. Filled Seats vs Total */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-3xs flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block font-mono">
            Mandat Kerusi Jawatankuasa
          </span>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-extrabold text-slate-900">{summary.filledSeats}</span>
            <span className="text-xs text-slate-400 font-semibold">/ {summary.totalSeats} Kerusi</span>
          </div>
          <span className="text-[10.5px] text-slate-650 block font-medium">
            {summary.emptySeats === 0 ? "Barisan kepimpinan penuh" : `${summary.emptySeats} kekosongan jawatan`}
          </span>
        </div>
        <div className="h-11 w-11 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center shrink-0 border border-blue-100">
          <Users className="h-5 w-5" />
        </div>
      </div>

      {/* 2. Compliance rate */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-3xs flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block font-mono">
            Kadar Kepatuhan Struktur
          </span>
          <div className="flex items-baseline gap-1">
            <span className={`text-2xl font-extrabold ${summary.complianceRate >= 100 ? "text-emerald-600" : "text-amber-550"}`}>
              {summary.complianceRate}%
            </span>
          </div>
          <span className="text-[10.5px] text-slate-650 block font-medium">
            {summary.isCompliant ? "Mematuhi Akta Pendidikan KPM" : "Perlu penstrukturan wakil"}
          </span>
        </div>
        <div className="h-11 w-11 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shrink-0 border border-emerald-100">
          <Percent className="h-5 w-5" />
        </div>
      </div>

      {/* 3. JPW State approval Status */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-3xs col-span-1 md:col-span-2 flex flex-col justify-between gap-3">
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <span className="text-[10px] text-slate-505 font-bold uppercase tracking-wider block font-mono">
              Status Pengesahan JPW / PPD
            </span>
            <p className="text-[10.5px] text-slate-600 font-medium leading-tight">
              Kelulusan pelantikan rasmi di bawah SK Jabatan Pendidikan Negeri.
            </p>
          </div>
          {getApprovalBadge(summary.parentBodyApprovalStatus)}
        </div>

        {/* Action Button for secretary */}
        <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-xs">
          <span className="text-slate-450 text-[10px] font-medium italic">Undang-undang Akta 550 PIBG</span>
          {isSecretary && summary.parentBodyApprovalStatus !== "Diluluskan" && (
            <button
              type="button"
              onClick={onApplyApproval}
              disabled={summary.parentBodyApprovalStatus === "Dipohon"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 text-[11px] font-bold rounded-xl transition cursor-pointer"
            >
              <FileCheck className="h-3.5 w-3.5 shrink-0" />
              {summary.parentBodyApprovalStatus === "Dipohon" ? "Tuntutan Diproses" : "Pohon Kelulusan JPW"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
