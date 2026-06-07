import React, { useState } from "react";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { Building, Sliders, Mail, Phone, MapPin, BadgePercent, CheckCircle } from "lucide-react";

export const SchoolSettingsPage: React.FC = () => {
  const [name, setName] = useState("SK Taman Melati");
  const [code, setCode] = useState("WBA0021");
  const [email, setEmail] = useState("sktamanmelati@melati.edu.my");
  const [phone, setPhone] = useState("03-4100 2323");
  const [address, setAddress] = useState("Jalan Melati Utama, Taman Melati, 53100 Wilayah Persekutuan Kuala Lumpur");
  const [session, setSession] = useState("Sesi 2025/2026");
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaved(true);
    setTimeout(() => {
      setIsSaved(false);
      alert("Tetapan sekolah berjaya disimpan!");
    }, 1000);
  };

  return (
    <div className="space-y-8">
      <PageHeader
        title="Tetapan Maklumat Sekolah"
        description="Kemaskini profil fizikal sekolah, e-mel perasmian, nombor telefon, kod keahlian, dan urus sesi pengurusan pendaftaran semasa."
      />

      {isSaved && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl flex items-center gap-2 text-xs font-semibold">
          <CheckCircle className="h-4 w-4 text-emerald-500" />
          Maklumat berjaya dikemaskini.
        </div>
      )}

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main form */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-1000">
                <Building className="h-5 w-5 text-blue-600" /> Profil Institusi Sekolah
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-5">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block" htmlFor="schName">
                    Nama Sekolah
                  </label>
                  <input
                    id="schName"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm transition-all focus:border-blue-500 focus:bg-white outline-hidden"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block" htmlFor="schCode">
                    Kod Sekolah (JPW)
                  </label>
                  <input
                    id="schCode"
                    type="text"
                    disabled
                    value={code}
                    className="w-full px-3.5 py-2.5 bg-slate-100 border border-slate-200 rounded-lg text-sm text-slate-500 pointer-events-none"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block" htmlFor="schEmail">
                    E-mel Rasmi
                  </label>
                  <input
                    id="schEmail"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm transition-all focus:border-blue-500 focus:bg-white outline-hidden"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700 block" htmlFor="schPhone">
                    Nombor Telefon
                  </label>
                  <input
                    id="schPhone"
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm transition-all focus:border-blue-500 focus:bg-white outline-hidden"
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block" htmlFor="schAddress">
                  Alamat Fizikal
                </label>
                <textarea
                  id="schAddress"
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-lg text-sm transition-all focus:border-blue-500 focus:bg-white outline-hidden resize-none"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right preferences side */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-slate-1000">
                <Sliders className="h-5 w-5 text-indigo-500" /> Sesi Pengurusan Aktif
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 pt-0 space-y-6">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block" htmlFor="schSession">
                  Sesi Semasa
                </label>
                <select
                  id="schSession"
                  value={session}
                  onChange={(e) => setSession(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-sm focus:border-blue-500 outline-hidden cursor-pointer"
                >
                  <option value="Sesi 2025/2026">Sesi 2025/2026</option>
                  <option value="Sesi 2026/2027">Sesi 2026/2027</option>
                  <option value="Sesi 2027/2028">Sesi 2027/2028</option>
                </select>
                <p className="text-[10px] text-slate-500 leading-normal">
                  Sesi ini mengawal tempoh pelantikan jawatankuasa kerja semasa yang dipaparkan dalam laporan.
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <Button type="submit" className="w-full font-bold shadow-xs">
                  Simpan Semua Tetapan
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </form>
    </div>
  );
};
