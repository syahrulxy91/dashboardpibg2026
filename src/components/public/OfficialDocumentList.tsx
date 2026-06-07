import React, { useState } from "react";
import { usePublicDocuments } from "../../hooks/useFirebaseData";
import { DocumentItem } from "../../data/mockData";
import { FileText, Download, ExternalLink, Filter, Calendar, Layers, Loader2, CheckCircle2 } from "lucide-react";

export const OfficialDocumentList: React.FC = () => {
  const { data: documents, loading, error } = usePublicDocuments();
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories = ["Semua", "Pekeliling", "Undang-Undang", "Panduan", "Rujukan"];

  const handleDownload = (doc: DocumentItem) => {
    setToastMessage(`Menyediakan muat turun: [${doc.category}] ${doc.title} (${doc.fileSize})...`);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-3">
        <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
        <span className="text-xs font-semibold text-slate-500">Memuatkan Pekeliling...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center text-xs text-red-700">
        Gagal memuatkan data dokumen rasmi dari pelayan. Sila cuba lagi.
      </div>
    );
  }

  const filteredDocs = selectedCategory === "Semua"
    ? documents
    : documents.filter(doc => doc.category === selectedCategory);

  return (
    <div className="space-y-6">
      {/* Toast Feedback */}
      {toastMessage && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold flex items-center gap-2 animate-pulse">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Category selector */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-slate-100">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mr-2">
          <Filter className="h-3 w-3" /> Tapis:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              selectedCategory === cat
                ? "bg-slate-900 text-white"
                : "bg-slate-100 hover:bg-slate-250 text-slate-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Documents with a clean reading layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredDocs.map((doc) => (
          <div
            key={doc.id}
            className="flex flex-col justify-between bg-white rounded-xl p-5 border border-slate-200 hover:border-slate-350 hover:shadow-2xs transition-all"
          >
            <div>
              {/* Header tags */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 bg-blue-50/70 border border-blue-100/40 px-2 py-0.5 rounded">
                  <Layers className="h-3 w-3" /> {doc.category}
                </span>
                <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                  <Calendar className="h-3 w-3" /> {doc.publishDate}
                </span>
              </div>

              {/* Title & description */}
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                {doc.title}
              </h4>
              <p className="text-xs text-slate-500 mt-2 line-clamp-3 leading-relaxed">
                {doc.description}
              </p>
            </div>

            {/* Actions Footer */}
            <div className="pt-4 mt-5 border-t border-slate-100 flex items-center justify-between gap-4 text-xs">
              <span className="font-mono text-[10px] text-slate-400 font-bold">
                SAIZ: {doc.fileSize}
              </span>

              <div className="flex items-center gap-2">
                {doc.referenceUrl && (
                  <a
                    href={doc.referenceUrl}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium rounded-md transition-colors"
                  >
                    <span>KPM</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
                <button
                  onClick={() => handleDownload(doc)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-md transition-colors cursor-pointer"
                >
                  <span>Unduh</span>
                  <Download className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredDocs.length === 0 && (
          <div className="col-span-full py-12 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <FileText className="h-8 w-8 text-slate-350 mx-auto mb-3" />
            <p className="text-xs font-semibold text-slate-500">Tiada dokumen rasmi untuk kategori ini.</p>
          </div>
        )}
      </div>
    </div>
  );
};
