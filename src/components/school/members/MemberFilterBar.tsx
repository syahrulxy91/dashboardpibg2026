import React from "react";
import { Search, Filter, FileSpreadsheet, Download, RefreshCw } from "lucide-react";
import { MemberCategory, MemberStatus } from "../../../types/member";

interface MemberFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  categoryFilter: "All" | MemberCategory;
  onCategoryFilterChange: (value: "All" | MemberCategory) => void;
  statusFilter: "All" | MemberStatus;
  onStatusFilterChange: (value: "All" | MemberStatus) => void;
  onImportClick: () => void;
  onExportClick: () => void;
  onResetFilters: () => void;
  totalCount: number;
  filteredCount: number;
}

export const MemberFilterBar: React.FC<MemberFilterBarProps> = ({
  search,
  onSearchChange,
  categoryFilter,
  onCategoryFilterChange,
  statusFilter,
  onStatusFilterChange,
  onImportClick,
  onExportClick,
  onResetFilters,
  totalCount,
  filteredCount,
}) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-3xs space-y-4" id="member-filter-bar">
      {/* Search and Main Actions */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Search Input Box */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari ahli berdasarkan Nama, No. Telefon, Emel atau ID..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-xl outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-medium text-slate-900"
          />
        </div>

        {/* Import / Export Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onImportClick}
            className="inline-flex items-center gap-1.5 py-2 px-3.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200 rounded-xl text-xs font-bold transition active:scale-95 cursor-pointer"
          >
            <FileSpreadsheet className="h-4 w-4 shrink-0 text-emerald-600" />
            Import Ahli (CSV)
          </button>
          <button
            type="button"
            onClick={onExportClick}
            className="inline-flex items-center gap-1.5 py-2 px-3.5 bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 rounded-xl text-xs font-bold transition active:scale-95 cursor-pointer"
          >
            <Download className="h-4 w-4 shrink-0 text-slate-500" />
            Eksport Senarai
          </button>
          <button
            type="button"
            onClick={onResetFilters}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 border border-slate-200 rounded-xl transition cursor-pointer"
            title="Set Semula Penapis"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Structured Categorical Filters Row */}
      <div className="flex flex-wrap items-center gap-6 pt-4 border-t border-slate-100 text-xs">
        {/* Category Filters */}
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-slate-500 uppercase tracking-tight text-[11px]">Sektor Kategori:</span>
          <div className="flex gap-1 flex-wrap">
            {(["All", "Guru", "Ibu Bapa", "Masyarakat", "NGO"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => onCategoryFilterChange(cat)}
                className={`px-3 py-1 text-[11px] font-bold rounded-lg border transition cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-blue-50 text-blue-700 border-blue-200 shadow-3xs"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                }`}
              >
                {cat === "All" ? "Semua Kategori" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex items-center gap-2">
          <span className="font-mono font-bold text-slate-500 uppercase tracking-tight text-[11px]">Status Keahlian:</span>
          <div className="flex gap-1 flex-wrap">
            {(["All", "Aktif", "Tidak Aktif", "Digantung"] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => onStatusFilterChange(st)}
                className={`px-3 py-1 text-[11px] font-bold rounded-lg border transition cursor-pointer ${
                  statusFilter === st
                    ? "bg-slate-800 text-white border-slate-800 shadow-3xs"
                    : "bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200"
                }`}
              >
                {st === "All" ? "Semua Status" : st}
              </button>
            ))}
          </div>
        </div>

        {/* Records Count display */}
        <div className="ml-auto text-[11px] text-slate-500 font-medium font-mono">
          Paparan: <strong className="text-slate-800">{filteredCount}</strong> daripada <strong className="text-slate-800">{totalCount}</strong> rekod
        </div>
      </div>
    </div>
  );
};
