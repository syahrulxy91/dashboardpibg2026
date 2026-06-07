import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { OfficialDocumentList } from "../../components/public/OfficialDocumentList";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { ShieldCheck, Info, FileText, Globe } from "lucide-react";

export const DokumenPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <PageHeader
        title="Pustaka Pekeliling, Akta & Dokumen KPM"
        description="Pusat rujukan bersepadu bagi Surat Pekeliling Ikhtisas (SPI) Bil. 5/2001, Akta Pendidikan 1996, dan garis panduan tadbir urus dana murni sekolah."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Document list section */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <FileText className="h-4.5 w-4.5 text-blue-600" />
                Cari & Akses Siri Pekeliling Rasmi
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <OfficialDocumentList />
            </CardContent>
          </Card>
        </div>

        {/* Informative Side Card on regulatory bodies */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold text-slate-1000 flex items-center gap-2">
                <ShieldCheck className="h-4.5 w-4.5 text-emerald-600" />
                Pematuhan Statutori PIBG
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-4 text-xs text-slate-650 leading-relaxed">
              <div className="p-3.5 bg-emerald-50/50 border border-emerald-100 rounded-lg text-emerald-905">
                <strong>Status Lencana Cemerlang:</strong> SK Taman Melati mengekalkan penarafan pematuhan bertahap hijau hasil pelaporan minit agung berjadual secara sistematik.
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-805">Pusat Rujukan Luar Kerajaan:</h4>
                <ul className="space-y-2 list-disc list-inside text-slate-500">
                  <li>Portal Rasmi Kementerian Pendidikan</li>
                  <li>Sektor Pengurusan Jawatankuasa JPN</li>
                  <li>Undang-Undang Kecil Perlembagaan PIBG</li>
                </ul>
              </div>

              {/* Firestore database tips for developers */}
              <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-lg space-y-2 text-slate-700">
                <h4 className="font-bold text-slate-900 flex items-center gap-1">
                  <Info className="h-3.5 w-3.5 text-blue-600" />
                  Tips Integrasi Aksen Data:
                </h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Senarai fail rujukan ini boleh dihubungkan ke Firestore koleksi <code>pibg_public_docs</code> untuk dimuat naik secara dinamik oleh pentadbir digital sekolah kelak.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
