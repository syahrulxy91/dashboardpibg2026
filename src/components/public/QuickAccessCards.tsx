import React from "react";
import { Link } from "react-router-dom";
import { Compass, BookOpen, FileCheck, HelpCircle } from "lucide-react";

export const QuickAccessCards: React.FC = () => {
  const links = [
    {
      title: "Panduan Proses PIBG",
      description: "Panduan langkah demi langkah proses pelantikan, pengauditan, dan penyerahan usul tahunan.",
      icon: Compass,
      path: "/panduan",
      color: "text-blue-600 bg-blue-50 border-blue-100",
      badge: "Sila Baca"
    },
    {
      title: "Dokumen & Pekeliling KPM",
      description: "Himpunan undang-undang Akta 550 dan memo rasmi Surat Pekeliling Ikhtisas (SPI).",
      icon: BookOpen,
      path: "/dokumen",
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
      badge: "Garis Panduan"
    },
    {
      title: "Borang & Borang Kebajikan",
      description: "Muat turun surat sumbangan, cadangan dana usul, dan templat pendaftaran profil ahli.",
      icon: FileCheck,
      path: "/borang",
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
      badge: "Unduh Fail"
    },
    {
      title: "Soalan Lazim (FAQ)",
      description: "Jawapan tuntas undang-undang dan tatacara kelulusan sumbangan PIBG sekolah negeri.",
      icon: HelpCircle,
      path: "/faq",
      color: "text-amber-600 bg-amber-50 border-amber-100",
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {links.map((lnk, idx) => {
        const Icon = lnk.icon;
        return (
          <Link
            key={idx}
            to={lnk.path}
            className="group flex flex-col justify-between bg-white rounded-xl p-5 border border-slate-200 hover:border-blue-300 hover:shadow-xs transition-all relative overflow-hidden"
          >
            <div>
              {/* Top Row Icon + Badge */}
              <div className="flex items-center justify-between mb-4">
                <div className={`p-2.5 rounded-lg border ${lnk.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                {lnk.badge && (
                  <span className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded-full bg-slate-100 text-slate-500">
                    {lnk.badge}
                  </span>
                )}
              </div>

              {/* Title & Description */}
              <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                {lnk.title}
              </h3>
              <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                {lnk.description}
              </p>
            </div>

            {/* Bottom inline navigation text */}
            <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-blue-600 group-hover:underline">
              <span>Ke Halaman</span>
              <span className="group-hover:translate-x-1 duration-155 transition-transform text-[14px]">→</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};
