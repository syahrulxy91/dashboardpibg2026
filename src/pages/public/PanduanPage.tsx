import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { ProcessGuideCards } from "../../components/public/ProcessGuideCards";
import { Compass, UserCheck, Scale, ShieldAlert, Mail, Phone, ChevronRight, HelpCircle } from "lucide-react";

export const PanduanPage: React.FC = () => {
  const adminGuides = [
    {
      title: "Urus Setia Persatuan (AJK)",
      role: "Setiausaha & Bendahari Kerja",
      points: [
        "Pendaftaran profil AJK baru (Borang SPS-AJK-01) untuk kelulusan kemasukan platform.",
        "Pemuatnaikan draf minit mesyuarat berserta surat panggilan dalam tempoh 14 hari.",
        "Penyediaan & pengisian draf kunci kira-kira kewangan bulanan (SPS-WANG-03) bagi ketelusan penyemakan ahli."
      ]
    },
    {
      title: "Kuasa Pemeriksa Luar (Audit)",
      role: "Juruaudit Jawatankuasa Sekolah / PPD",
      points: [
        "Semakan silang persetujuan mesyuarat agung bagi sebarang cadangan pungutan sumbangan.",
        "Verifikasi baki ledger dengan penyata transaksi fizikal/digital bank.",
        "Pemberian gred lencana pematuhan berdasarkan status kecukupan kuorum draf minit."
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      <PageHeader
        title="Panduan Pentadbiran & Pematuhan PIBG"
        description="Fahami aliran kawal selia undang-undang, tatacara pengisytiharan sumbangan kebajikan, pengauditan, serta kelulusan draf minit mesyuarat."
      />

      {/* Visual Workflow Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
          <Compass className="h-5 w-5 text-blue-600" /> Aliran Proses & Langkah Utama
        </h2>
        <ProcessGuideCards />
      </section>

      {/* Deep split reading layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
        {/* Left main guidelines */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-lg font-extrabold tracking-tight text-slate-900 flex items-center gap-2">
            <Scale className="h-5 w-5 text-indigo-600" />
            Had Kuasa & Tanggungjawab Bersama (SPI Bil. 5/2001)
          </h2>

          <div className="space-y-4">
            {adminGuides.map((g, i) => (
              <Card key={i}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-extrabold text-slate-900">
                      {g.title}
                    </CardTitle>
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                      {g.role}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-3">
                  <ul className="space-y-2.5">
                    {g.points.map((pt, idx) => (
                      <li key={idx} className="text-xs text-slate-600 flex items-start gap-2 leading-relaxed">
                        <ChevronRight className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Attention card block */}
          <div className="p-5 bg-amber-50/70 border border-amber-200/60 rounded-xl space-y-2">
            <h4 className="text-xs font-bold text-amber-900 flex items-center gap-1.5">
              <ShieldAlert className="h-4 w-4 text-amber-600" />
              Notis Penting Akta 550 & Pendidikan Kebangsaan
            </h4>
            <p className="text-xs text-amber-800 leading-relaxed">
              Sebarang salah guna kuasa, penyelewengan dana sumbangan tanpa kebenaran JPN, atau kegagalan bersidang mengikut tempoh berkuorum boleh membawa kepada tindakan pembubaran dan penggantungan statutori persatuan. Sila hubungi urus setia PPD untuk bantuan rujukan lisan.
            </p>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <HelpCircle className="h-4.5 w-4.5 text-blue-500" /> Bantuan Korporat & PPD
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-5 text-xs text-slate-600">
              <p className="leading-relaxed">
                Sekiranya timbul kekhilafan berhubung penyelarasan nama sekolah, draf sumbangan, atau masalah laluan keselamatan (password), sila hubungi meja urus setia.
              </p>
              
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-lg space-y-3">
                <div>
                  <p className="font-bold text-slate-900">Meja Bantuan PIBG Gua Musang</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">Sektor Pengurusan Swasta & Komuniti</p>
                </div>
                <div className="space-y-1.5 font-medium text-slate-600">
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <Mail className="h-3 w-3 text-slate-400" /> jpwpkl.sps@moe.gov.my
                  </span>
                  <span className="flex items-center gap-1.5 text-[11px]">
                    <Phone className="h-3 w-3 text-slate-400" /> 03-4100 2323 / 03-8888 2323
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-slate-400 italic">
                *Talian khidmat pelanggan dibuka Isnin hingga Jumaat, jam 8.30 pagi hingga 4.30 petang sahaja (kecuali cuti kelepasan am).
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
