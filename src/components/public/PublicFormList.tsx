import React, { useState } from "react";
import { usePublicForms } from "../../hooks/useFirebaseData";
import { FormItem } from "../../data/mockData";
import { Search, Download, FileSpreadsheet, FileText, FileEdit, HelpCircle, Loader2, CheckCircle2 } from "lucide-react";

export const PublicFormList: React.FC = () => {
  const { data: forms, loading, error } = usePublicForms();
  const [searchTerm, setSearchTerm] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-3">
        <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
        <span className="text-xs font-semibold text-slate-500">Memuatkan Senarai Borang...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center text-xs text-red-700">
        Gagal memuatkan data borang dari pelayan. Sila cuba lagi.
      </div>
    );
  }

  const filteredForms = forms.filter(
    (frm) =>
      frm.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      frm.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      frm.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDownload = (frm: FormItem) => {
    setToastMessage(`Muat turun ${frm.code} - ${frm.title} (${frm.fileSize}) sedia dimulakan...`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const getFormatColor = (format: string) => {
    switch (format) {
      case "PDF":
        return "text-rose-600 bg-rose-50 border-rose-100";
      case "XLSX":
        return "text-emerald-600 bg-emerald-50 border-emerald-100";
      default:
        return "text-sky-600 bg-sky-50 border-sky-100";
    }
  };

  const getFormatIcon = (format: string) => {
    switch (format) {
      case "XLSX":
        return FileSpreadsheet;
      case "PDF":
        return FileText;
      default:
        return FileEdit;
    }
  };

  return (
    <div className="space-y-6">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-pulse">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Search Input Custom Component */}
      <div className="relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Cari borang (e.g., Ahli, Sumbangan, Audit, PIBG...)"
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm transition-all focus:bg-white focus:border-blue-500 outline-hidden"
        />
        <Search className="h-4.5 w-4.5 text-slate-400 absolute left-3.5 top-3" />
      </div>

      {/* Grid listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredForms.map((frm) => {
          const FormatIcon = getFormatIcon(frm.fileFormat);
          return (
            <div
              key={frm.id}
              className="flex flex-col justify-between bg-white rounded-xl p-5 border border-slate-200 hover:border-slate-350 hover:shadow-2xs transition-all"
            >
              <div>
                {/* Header elements */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-[10px] text-slate-400 font-extrabold tracking-wider">
                    {frm.code}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold border rounded px-2 py-0.5 ${getFormatColor(frm.fileFormat)}`}>
                    <FormatIcon className="h-3 w-3" /> {frm.fileFormat}
                  </span>
                </div>

                {/* Body details */}
                <h4 className="text-sm font-bold text-slate-1000 leading-snug">
                  {frm.title}
                </h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  {frm.description}
                </p>
              </div>

              {/* Action and stats bar */}
              <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-400">
                  {frm.category} ({frm.fileSize})
                </span>
                <button
                  onClick={() => handleDownload(frm)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-md transition-colors cursor-pointer"
                >
                  <span>Muat Turun</span>
                  <Download className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          );
        })}

        {filteredForms.length === 0 && (
          <div className="col-span-full py-12 text-center bg-slate-50 rounded-xl border border-dashed border-slate-205">
            <HelpCircle className="h-8 w-8 text-slate-350 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-500">
              Tiada borang ditemui untuk "{searchTerm}"
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
