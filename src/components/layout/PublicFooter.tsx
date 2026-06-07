import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export const PublicFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and brief description */}
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-2.5 text-white">
              <div className="bg-blue-600 p-2 rounded-xl">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="font-bold text-lg tracking-tight">Portal PIBG Gua Musang</span>
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Portal PIBG Gua Musang ialah portal pentadbiran bersepadu bagi memperkasakan pengurusan maklumat, mesyuarat, pematuhan, dan kewangan persatuan ibu bapa dan guru (PIBG).
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Pautan Pantas
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Laman Utama
                </Link>
              </li>
              <li>
                <Link to="/panduan" className="hover:text-white transition-colors">
                  Panduan Portal
                </Link>
              </li>
              <li>
                <Link to="/dokumen" className="hover:text-white transition-colors">
                  Dokumen Awam
                </Link>
              </li>
              <li>
                <Link to="/borang" className="hover:text-white transition-colors">
                  Borang & Muat Turun
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact or legal info */}
          <div>
            <h3 className="text-white text-sm font-semibold tracking-wider uppercase mb-4">
              Pematuhan & Undang-undang
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Soalan Lazim (FAQ)
                </Link>
              </li>
              <li>
                <span className="text-slate-500">Dasar Privasi</span>
              </li>
              <li>
                <span className="text-slate-500">Syarat Perkhidmatan</span>
              </li>
              <li>
                <span className="text-slate-500">Bantuan Sokongan</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {currentYear} Portal PIBG Gua Musang. Hak Cipta Terpelihara.
          </p>
          <p className="flex items-center gap-1">
            <span>Portal Pentadbiran Bersepadu PIBG Gua Musang</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
