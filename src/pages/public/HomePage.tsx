import React from "react";
import { Link } from "react-router-dom";
import { HeroPortalPibg } from "../../components/public/HeroPortalPibg";
import { QuickAccessCards } from "../../components/public/QuickAccessCards";
import { OfficialDocumentList } from "../../components/public/OfficialDocumentList";
import { PublicFormList } from "../../components/public/PublicFormList";
import { ProcessGuideCards } from "../../components/public/ProcessGuideCards";
import { PublicFaqAccordion } from "../../components/public/PublicFaqAccordion";
import { BookOpen, ExternalLink, ShieldAlert, LogIn, Sparkles, Scale, Info } from "lucide-react";
import { LoginSekolahPage } from "../../routes/router";

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-16 pb-20">
      {/* 1. Hero Section with Major CTA */}
      <HeroPortalPibg />

      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* 2. Quick Access Navigation Cards */}
        <section className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-1">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
              <Sparkles className="h-4.5 w-4.5 text-blue-600" />
              Pautan Akses Cepat Ahli Portal
            </h2>
            <p className="text-xs text-slate-500 font-medium">
              Sari pautan utama rujukan awam ibu bapa, penjaga dan staf
            </p>
          </div>
          <QuickAccessCards />
        </section>

        {/* 3. Official Links Section (Permalink Rujukan Perundangan) */}
        <section id="spi-section" className="bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 md:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-600">
                <Scale className="h-3.5 w-3.5 text-slate-500" />
                <span>Rangka Perlembagaan</span>
              </div>
              <h3 className="text-lg font-bold text-slate-900 tracking-tight">
                Pautan Kerajaan & Rujukan Undang-Undang KPM
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Tadbir urus PIBG tertakluk di bawah Seksyen 130 Akta Pendidikan 1996 dan seliaan Jabatan Pendidikan Negeri serta Pejabat Pendidikan Daerah berkaitan.
              </p>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  label: "Portal Rasmi KPM",
                  url: "https://www.moe.gov.my",
                  desc: "Gerbang utama maklumat kurikulum, pengumuman rasmi dan sistem pendaftaran persekolahan.",
                  badge: "Kementerian"
                },
                {
                  label: "SPI Bil. 5/2001: Batasan Kuasa",
                  url: "https://www.moe.gov.my",
                  desc: "Panduan khusus melarang PIBG bertindak sebagai kesatuan sekerja atau mencampuri urusan pentadbiran.",
                  badge: "Pekeliling Utama"
                },
                {
                  label: "Akta Pendidikan 1996 (Akta 550)",
                  url: "https://www.moe.gov.my",
                  desc: "Undang-undang rasmi persekutuan Malaysia yang mengiktiraf kewujudan persatuan pendamping murid.",
                  badge: "Dokumen Persekutuan"
                },
                {
                  label: "Sistem Pengurusan PIBG PPD/JPN",
                  url: "https://www.moe.gov.my",
                  desc: "Gerbang muat naik draf perlembagaan di kaunter urus setia pentadbiran JPN/PPD.",
                  badge: "Pihak Berkuasa"
                }
              ].map((lnk, i) => (
                <a
                  key={i}
                  href={lnk.url}
                  target="_blank"
                  referrerPolicy="no-referrer"
                  rel="noopener noreferrer"
                  className="group block p-4 bg-white border border-slate-200 hover:border-slate-350 hover:shadow-2xs rounded-xl transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded uppercase tracking-wider">
                      {lnk.badge}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {lnk.label}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                    {lnk.desc}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Process Guide (Panduan Proses Ringkas PIBG) */}
        <section className="space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
              Aliran & Manual Kepatuhan PIBG Digital
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Empat langkah utama menjamin keabsahan persidangan agung sekolah dan integriti dana kebajikan.
            </p>
          </div>
          <ProcessGuideCards />
        </section>

        {/* 5. Official Documents (Dokumen Rasmi Utama) */}
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                Pustaka Dokumen Rasmi Utama
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Rujuk, semak, dan cetak naskah surat pekeliling ikhtisas rasmi persekutuan.
              </p>
            </div>
            <Link to="/dokumen" className="text-xs font-bold text-blue-600 hover:underline">
              Lihat Kategori Lengkap →
            </Link>
          </div>
          <OfficialDocumentList />
        </section>

        {/* 6. Popular Forms (Borang popular) */}
        <section className="space-y-6">
          <div className="flex items-baseline justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
                Borang & Templat Popular
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Dapatkan draf permohonan keahlian, borang usul, dan audit instant yang sedia diunduh.
              </p>
            </div>
            <Link to="/borang" className="text-xs font-bold text-blue-600 hover:underline">
              Cari Semua Borang →
            </Link>
          </div>
          <PublicFormList />
        </section>

        {/* 7. FAQ Section (FAQ ringkas) */}
        <section className="space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900">
              Kemusykilan Awam & Soalan Lazim (FAQ)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Himpunan persoalan popular menyentuh tatacara kutipan sumbangan serta gred pematuhan PIBG sekolah.
            </p>
          </div>
          <PublicFaqAccordion />
        </section>

        {/* 8. Call to Action Callout - Log Masuk Utama Sekolah */}
        <section>
          <div className="bg-slate-900 rounded-2xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-radial from-slate-800 to-transparent opacity-60 pointer-events-none" />
            <div className="space-y-3 max-w-xl relative z-10">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-slate-800 border border-slate-700 text-[10px] font-bold text-blue-400 capitalize">
                <Info className="h-3 w-3" /> Akaun Sekolah Berdaftar
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Log Masuk Portal PIBG Gua Musang
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Khusus untuk Guru Pengelola Utama, Juruaudit Kewangan Sekolah, Setiausaha Kerja, dan pengerusi jawatankuasa untuk mengunci masuk pematuhan, minit, dan data urus setia.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 relative z-10 w-full sm:w-auto shrink-0">
              <Link
                to="/login"
                onMouseEnter={() => LoginSekolahPage.preload()}
                onFocus={() => LoginSekolahPage.preload()}
                onTouchStart={() => LoginSekolahPage.preload()}
                className="w-full sm:w-auto"
              >
                <button className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-lg transition-all scale-100 hover:scale-[1.02] active:scale-[0.98] cursor-pointer">
                  <LogIn className="h-4.5 w-4.5" />
                  <span>Log Masuk Pentadbir</span>
                </button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
