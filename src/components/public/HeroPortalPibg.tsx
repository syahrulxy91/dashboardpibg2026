import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight, LogIn, ShieldAlert, Award, FileText } from "lucide-react";
import { LoginSekolahPage } from "../../routes/router";

export const HeroPortalPibg: React.FC = () => {
  // Proactively fetch the login chunk in the background after the landing is fully stable
  useEffect(() => {
    const timer = setTimeout(() => {
      LoginSekolahPage.preload().catch(() => {});
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="relative overflow-hidden bg-radial from-slate-50 to-white py-16 sm:py-24 border-b border-slate-100">
      {/* Absolute decorative minimal shapes */}
      <div className="absolute top-0 right-0 -z-10 translate-x-20 -translate-y-20 transform opacity-10 blur-3xl">
        <div className="aspect-1155/678 w-[72.1875rem] bg-gradient-to-tr from-[#3b82f6] to-[#6366f1]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Ministry & System Badge */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-600 mb-6"
        >
          <Award className="h-3.5 w-3.5 text-amber-500" />
          <span>Portal PIBG Gua Musang • Portal Khidmat PIBG</span>
        </motion.div>

        {/* Deep Display Typography */}
        <motion.h1 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight"
        >
          Urus Selia Persatuan & Integriti <br className="hidden sm:inline" />
          <span className="text-blue-600">Kebajikan Murid</span> Secara Digital
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed"
        >
          Selamat datang ke portal penyaluran usul, kebenaran sumbangan kebajikan, dan penyemakan gred pematuhan kawal selia SK Taman Melati (Kod: WBA0021). Berteraskan garis panduan Akta Pendidikan 1996 & Pekeliling SPI Bil. 5/2001.
        </motion.p>

        {/* Most Dominant CTA Button & Secondary Link */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            to="/login"
            id="cta-log-masuk-sekolah"
            onMouseEnter={() => LoginSekolahPage.preload()}
            onFocus={() => LoginSekolahPage.preload()}
            onTouchStart={() => LoginSekolahPage.preload()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg shadow-sm hover:shadow-md transition-all group scale-100 hover:scale-[1.02] active:scale-[0.98]"
          >
            <LogIn className="h-4.5 w-4.5 group-hover:translate-x-0.5 transition-transform" />
            <span>LOG MASUK SEKOLAH</span>
          </Link>

          <a
            href="#spi-section"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-700 font-semibold text-sm rounded-lg transition-colors"
          >
            <FileText className="h-4 w-4 text-slate-400" />
            <span>Rujukan SPI 5/2001 & Akta 550</span>
          </a>
        </motion.div>

        {/* Regulatory Banner Quick Info */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-12 p-3 bg-amber-50/70 border border-amber-200/60 rounded-xl max-w-xl mx-auto text-amber-900 text-[11px] sm:text-xs flex items-center justify-center gap-2"
        >
          <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0" />
          <span><strong>Perhatian Ibu Bapa:</strong> Segala pemungutan sumbangan kebajikan di portal ini tertakluk kepada audit berkelulusan JPN Malaysia.</span>
        </motion.div>
      </div>
    </div>
  );
};
