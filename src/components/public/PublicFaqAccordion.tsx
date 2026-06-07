import React, { useState } from "react";
import { usePublicFaqs } from "../../hooks/useFirebaseData";
import { HelpCircle, ChevronRight, ChevronDown, CheckCircle, Loader2 } from "lucide-react";

export const PublicFaqAccordion: React.FC = () => {
  const { data: faqs, loading, error } = usePublicFaqs();
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [expandedId, setExpandedId] = useState<string | null>("faq-01");

  const categories = ["Semua", "Umum", "Kewangan", "Pematuhan"];

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-12 space-y-3">
        <Loader2 className="h-6 w-6 text-blue-600 animate-spin" />
        <span className="text-xs font-semibold text-slate-500">Memuatkan Soalan Lazim...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-center text-xs text-red-700">
        Gagal memuatkan data Soalan Lazim dari pelayan. Sila cuba lagi.
      </div>
    );
  }

  const filteredFaqs = selectedCategory === "Semua"
    ? faqs
    : faqs.filter(faq => faq.category === selectedCategory);

  const toggleExpand = (id: string) => {
    if (expandedId === id) {
      setExpandedId(null);
    } else {
      setExpandedId(id);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Category Sidebar/pill filters */}
      <div className="col-span-1 space-y-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block mb-3">
          Sari Soalan Lazim
        </span>
        <div className="flex flex-row lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap w-full text-left px-3.5 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-blue-50 text-blue-700 font-extrabold border-l-2 border-blue-600 rounded-l-none"
                  : "bg-slate-50 text-slate-600 hover:bg-slate-100"
              }`}
            >
              Kategori {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion Questions */}
      <div className="col-span-1 lg:col-span-3 space-y-4">
        {filteredFaqs.map((faq) => {
          const isOpen = expandedId === faq.id;
          return (
            <div
              key={faq.id}
              className={`bg-white rounded-xl border transition-all ${
                isOpen ? "border-blue-400 shadow-2xs" : "border-slate-200"
              }`}
            >
              {/* Question button */}
              <button
                onClick={() => toggleExpand(faq.id)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 font-bold text-sm text-slate-900 cursor-pointer"
              >
                <span className="flex items-center gap-2.5">
                  <span className="text-blue-500 text-xs">Q.</span>
                  {faq.question}
                </span>
                {isOpen ? (
                  <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                ) : (
                  <ChevronRight className="h-4 w-4 text-slate-400 shrink-0" />
                )}
              </button>

              {/* Answer content (animated style with height transition or simple display) */}
              {isOpen && (
                <div className="px-5 pb-5 pt-1 border-t border-slate-100 text-xs text-slate-600 leading-relaxed space-y-2">
                  <p>{faq.answer}</p>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
                    <CheckCircle className="h-3 w-3" />
                    <span>Disahkan oleh Urus Setia Sekolah • Akta 550</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        {filteredFaqs.length === 0 && (
          <div className="p-12 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
            <HelpCircle className="h-8 w-8 text-slate-350 mx-auto mb-2" />
            <p className="text-xs font-semibold text-slate-500">Tiada soalan lazim ditemui.</p>
          </div>
        )}
      </div>
    </div>
  );
};
