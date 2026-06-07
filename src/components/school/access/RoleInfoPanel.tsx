import React from "react";
import { Shield, Key, Eye, Edit3, CheckSquare, Info } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/Card";

export const RoleInfoPanel: React.FC = () => {
  return (
    <Card id="role-info-panel" className="bg-slate-50 border-slate-200">
      <CardHeader className="pb-3">
        <CardTitle className="text-slate-900 flex items-center gap-2 text-sm font-bold">
          <Shield className="h-4.5 w-4.5 text-blue-600" />
          Rujukan Kuasa & Peranan Pengguna KPM/MOE
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 text-xs">
        <p className="text-slate-500 leading-relaxed">
          Tahap keselamatan portal diselaraskan mengikut status keahlian rasmi di sekolah. Berikut merupakan ringkasan skop kebenaran:
        </p>

        <div className="space-y-3.5">
          {/* Secretary PIBG */}
          <div className="flex gap-2.5">
            <div className="h-6 w-6 rounded-full bg-blue-105 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
              SU
            </div>
            <div className="space-y-0.5">
              <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                Setiausaha PIBG <span className="text-[9px] font-mono text-blue-600 bg-blue-50 border border-blue-100 px-1 py-0.2 rounded font-semibold">secretary_pibg</span>
              </h4>
              <p className="text-[10.5px] text-slate-500 leading-normal">
                Urus setia utama portal. Memegang hak eksklusif mengurus takwim mesyuarat, merekod baki kewangan, memuat naik dokumen surat pekeliling, dan mengurus jemputan akses pegawai.
              </p>
            </div>
          </div>

          {/* Guru Besar */}
          <div className="flex gap-2.5">
            <div className="h-6 w-6 rounded-full bg-emerald-105 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
              GB
            </div>
            <div className="space-y-0.5">
              <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                Guru Besar / Pengetua <span className="text-[9px] font-mono text-emerald-600 bg-emerald-50 border border-emerald-100 px-1 py-0.2 rounded font-semibold">principal</span>
              </h4>
              <p className="text-[10.5px] text-slate-500 leading-normal">
                Pentadbir Tertinggi Sekolah. Berkuasa penuh meneliti laporan kewangan, menyemak minit mesyuarat agung, menyuarakan ulasan kelulusan permohonan dana, serta mengesahkan status audit tahunan.
              </p>
            </div>
          </div>

          {/* PK Pentadbiran */}
          <div className="flex gap-2.5">
            <div className="h-6 w-6 rounded-full bg-amber-105 text-amber-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
              PK
            </div>
            <div className="space-y-0.5">
              <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
                PK Pentadbiran <span className="text-[9px] font-mono text-amber-600 bg-amber-50 border border-amber-100 px-1 py-0.2 rounded font-semibold">pk_pentadbiran</span>
              </h4>
              <p className="text-[10.5px] text-slate-500 leading-normal">
                Pembantu Kanan Pentadbiran. Mempunyai akses penyeliaan ke atas semua minit edaran dan laporan kewangan bagi menjamin kelancaran kurikulum jawatankuasa sekolah.
              </p>
            </div>
          </div>
        </div>

        <div className="p-3 bg-blue-50 border border-blue-100 rounded-lg text-[10.5px] text-slate-600 flex gap-1.5 leading-normal">
          <Info className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
          <span>Sila pastikan hanya emel rasmi berdomain <code>@moe-dl.edu.my</code> atau <code>@moe.gov.my</code> dijemput untuk peranan Guru Besar dan PK Pentadbiran bagi mengelak kompromi keizinan.</span>
        </div>
      </CardContent>
    </Card>
  );
};
