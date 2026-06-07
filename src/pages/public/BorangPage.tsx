import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { PublicFormList } from "../../components/public/PublicFormList";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { ClipboardList, Info, Shield, CheckCircle } from "lucide-react";

export const BorangPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <PageHeader
        title="Kabinet Borang & Templat Digital"
        description="Siri templat sumbangan PIBG, senarai semak pengauditan kewangan tahunan, borang usul ibu bapa, serta borang pendaftaran keahlian sistem digital."
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Forms filter and search list */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ClipboardList className="h-4.5 w-4.5 text-blue-600" />
                Cari Borang Kebajikan & Laporan
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0">
              <PublicFormList />
            </CardContent>
          </Card>
        </div>

        {/* Informational sidebar guidelines */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-bold text-slate-1000 flex items-center gap-2">
                <Shield className="h-4.5 w-4.5 text-indigo-600" />
                Pengisian & Pengesahan
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-4 text-xs text-slate-600 leading-relaxed">
              <div className="p-3 bg-indigo-50/50 border border-indigo-100 rounded-lg text-indigo-905">
                <strong>Format Fail Standard:</strong> Semua templat disediakan dalam format yang serasi dengan aplikasi pengolahan perkataan/spreadsheet standard (PDF, Word, Excel).
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-slate-800">Prosedur Hantaran Penyata:</h4>
                <p className="text-slate-500 text-[11px] leading-relaxed">
                  Borang-borang yang telah lengkap diisi hendaklah disahkan terlebih dahulu oleh Pentadbir Sekolah / YDP sebelum draf laporan fizikal dihantar ke kaunter PPD untuk kelulusan muktamad.
                </p>
              </div>

              {/* Firestore data structure guidelines for developers */}
              <div className="p-4 bg-slate-50 border border-slate-205 rounded-lg space-y-2 text-slate-705">
                <h4 className="font-bold text-slate-900 flex items-center gap-1">
                  <Info className="h-3.5 w-3.5 text-blue-600" />
                  Peta Firestore Pelan:
                </h4>
                <p className="text-[11px] text-slate-400 leading-normal">
                  Data muatan borang ini sedia dihubungkan ke koleksi Firestore <code>pibg_public_forms</code> bagi penyelarasan muat naik fail baharu secara langsung dari panel pentadbiran.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
