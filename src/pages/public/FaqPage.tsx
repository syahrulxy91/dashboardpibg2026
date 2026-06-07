import React from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { PublicFaqAccordion } from "../../components/public/PublicFaqAccordion";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { HelpCircle, Mail, Phone, Info } from "lucide-react";

export const FaqPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      <PageHeader
        title="Soalan Lazim & Tatacara Perundangan PIBG"
        description="Mencari jawapan tuntas mengenai pembentangan draf usul, batasan kutipan yuran kebajikan (SPI Bil. 5/2001), keabsahan kuorum persidangan agung, dan integriti dana."
      />

      <div className="space-y-8">
        {/* Accordion Component Embed */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-bold text-slate-1000 flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-blue-600" />
              Kemusykilan Awam Urus Setia PIBG
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 pt-0">
            <PublicFaqAccordion />
          </CardContent>
        </Card>

        {/* Footnote callout with development guidance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Urus Setia Sokongan Teknikal
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-2 text-xs text-slate-600">
              <p className="leading-relaxed">
                Sekiranya soalan anda tiada dalam senarai di atas, sila hubungi emel sokongan rasmi atau ajukan terus kepada penyelaras sekolah anda untuk dikemukakan ke kaunter PPD.
              </p>
              <div className="pt-2 text-[11px] text-slate-500 font-medium">
                Emel: <span className="text-slate-900">sokongan@pibgguamusang.gov.my</span> • Talian: <span className="text-slate-900">03-8888 2323</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Peta Data Firestore (Penyelaras)
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-2 text-xs text-slate-600">
              <p className="leading-relaxed">
                Bagi pembangun sistem, data FAQ awam ini sedia dipetakan kepada koleksi Firestore <code>pibg_public_faqs</code> untuk pemuatan dinamik secara terus.
              </p>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-600 bg-blue-50/50 px-2 py-0.5 rounded">
                <Info className="h-3.5 w-3.5" /> Struktur Data Sedia Dipendekkan
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
