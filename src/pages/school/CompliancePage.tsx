import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { StatCard } from "../../components/ui/StatCard";
import { EmptyState } from "../../components/ui/EmptyState";
import {
  CheckCircle2,
  AlertTriangle,
  ShieldCheck,
  Flag,
  Sparkles,
  Search,
  Filter,
  X,
  RefreshCw,
  AlertCircle
} from "lucide-react";
import { mockComplianceRequirements, mockComplianceFlags } from "../../data/mockSchoolDashboard";
import { ComplianceRequirement, ComplianceFlag } from "../../types/schoolDashboard";

// ==========================================
// Sub-component 1: ComplianceSummaryCards
// ==========================================
interface ComplianceSummaryCardsProps {
  requirements: ComplianceRequirement[];
  flags: ComplianceFlag[];
}

export const ComplianceSummaryCards: React.FC<ComplianceSummaryCardsProps> = ({ requirements, flags }) => {
  const activeIssues = flags.filter((f) => f.status !== "Selesai").length;
  const passedTargets = requirements.filter((r) => r.status === "Patuh").length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="compliance-summary-cards">
      <StatCard
        title="Status Kepatuhan Am"
        value={activeIssues > 1 ? "Gred B" : "Gred A-"}
        description={activeIssues > 1 ? "Sekolah Memenuhi Standard" : "Sekolah Tahap Cemerlang"}
        icon={<Flag className="h-5 w-5 text-indigo-600" />}
        highlightColor="indigo"
        id="card-general-grade"
      />
      <StatCard
        title="Sasaran Mandatori Ditutupi"
        value={`${passedTargets} / ${requirements.length}`}
        description="Pematuhan pekeliling standard JPN"
        icon={<CheckCircle2 className="h-5 w-5 text-emerald-600" />}
        highlightColor="emerald"
        id="card-passed-targets"
      />
      <StatCard
        title="Jumlah Isu & Amaran Aktif"
        value={`${activeIssues} Isu`}
        description="Sila berikan maklum balas segera"
        icon={<AlertTriangle className="h-5 w-5 text-amber-600" />}
        highlightColor="amber"
        id="card-active-issues"
      />
    </div>
  );
};

// ==========================================
// Sub-component 2: ComplianceFlagTable
// ==========================================
interface ComplianceFlagTableProps {
  flags: ComplianceFlag[];
  onToggleStatus: (id: string) => void;
}

export const ComplianceFlagTable: React.FC<ComplianceFlagTableProps> = ({ flags, onToggleStatus }) => {
  if (flags.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg">
        <p className="text-sm text-slate-500 font-medium">Tiada draf isu pematuhan gantung yang tersenarai saat ini.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse" id="flags-table">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kod Rujukan</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Bahagian</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Teguran Juruaudit / Pekeliling</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Tahap Bahaya</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Tindakan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {flags.map((flag) => (
            <tr key={flag.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="p-4 whitespace-nowrap font-mono text-xs font-bold text-slate-600">
                {flag.code}
              </td>
              <td className="p-4 whitespace-nowrap">
                <span className="text-xs font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                  {flag.section}
                </span>
              </td>
              <td className="p-4 min-w-[280px]">
                <p className="font-semibold text-slate-800 leading-snug">{flag.description}</p>
                {flag.resolvedAt && (
                  <span className="text-[10px] text-emerald-600 font-medium mt-1 block">✓ Diselesaikan pada {flag.resolvedAt}</span>
                )}
              </td>
              <td className="p-4 text-center whitespace-nowrap">
                <Badge variant={flag.severity === "Bahaya" ? "danger" : flag.severity === "Amaran" ? "warning" : "info"}>
                  {flag.severity}
                </Badge>
              </td>
              <td className="p-4 whitespace-nowrap">
                <Badge variant={flag.status === "Selesai" ? "success" : flag.status === "Disemak" ? "info" : "warning"}>
                  {flag.status}
                </Badge>
              </td>
              <td className="p-4 text-right whitespace-nowrap">
                <Button
                  variant={flag.status === "Selesai" ? "outline" : "default"}
                  size="xs"
                  onClick={() => onToggleStatus(flag.id)}
                  className="font-bold text-[11px] gap-1 cursor-pointer"
                >
                  {flag.status === "Selesai" ? "Buka Semula" : "Kemaskini Rekod"}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ==========================================
// MAIN COMPLIANCE PAGE COMPONENT
// ==========================================
export const CompliancePage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId: string }>();

  // Interactive state
  const [loading, setLoading] = useState<boolean>(true);
  const [requirements, setRequirements] = useState<ComplianceRequirement[]>([]);
  const [flags, setFlags] = useState<ComplianceFlag[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("Semua");
  const [selectedSection, setSelectedSection] = useState<string>("Semua");

  // Fetch data on boot
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const filteredReq = mockComplianceRequirements.filter((r) => r.schoolId === schoolId);
      const filteredFlags = mockComplianceFlags.filter((f) => f.schoolId === schoolId);
      setRequirements(filteredReq);
      setFlags(filteredFlags);
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [schoolId]);

  // Handle local state updates (toggling issues status)
  const handleToggleStatus = (id: string) => {
    setFlags((prevFlags) =>
      prevFlags.map((flag) => {
        if (flag.id === id) {
          const isCompleted = flag.status === "Selesai";
          return {
            ...flag,
            status: isCompleted ? "Tindakan" : "Selesai",
            resolvedAt: isCompleted ? undefined : new Date().toISOString().split("T")[0]
          };
        }
        return flag;
      })
    );
  };

  // Searching & Selection Filters
  const filteredFlags = flags.filter((f) => {
    const matchesSearch =
      f.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = selectedSeverity === "Semua" || f.severity === selectedSeverity;
    const matchesSection = selectedSection === "Semua" || f.section === selectedSection;

    return matchesSearch && matchesSeverity && matchesSection;
  });

  const severityOptions = ["Semua", "Bahaya", "Amaran", "Rendah"];
  const sectionOptions = ["Semua", "Mesyuarat", "Kewangan", "Kebajikan", "Tadbir Urus"];

  return (
    <div className="space-y-8" id="compliance-section">
      <PageHeader
        title="Status Pematuhan & Tatatertib"
        description="Pantau lencana persijilan sekolah, gred kecekapan pelaporan, dan syarat-syarat mandatori pentadbiran di bawah garis panduan Jabatan Pendidikan Wilayah."
      />

      {/* Loading animation box */}
      {loading ? (
        <div className="space-y-6" id="compliance-skeleton">
          <div className="h-32 bg-slate-100 rounded-xl animate-pulse" />
          <div className="h-80 bg-slate-50 border border-slate-100 rounded-xl animate-pulse" />
        </div>
      ) : (
        <>
          {/* Compliance summary stats cards */}
          <ComplianceSummaryCards requirements={requirements} flags={flags} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* LeftMain column: Requirements Checklist & Active Flags table */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Checklist Panel */}
              <Card id="checklist-panel">
                <CardHeader className="border-b border-slate-100">
                  <CardTitle className="flex items-center gap-2 text-slate-900 text-sm uppercase font-bold tracking-wider">
                    <ShieldCheck className="h-5 w-5 text-emerald-600" /> Senarai Semak Sasaran Mandatori Sekolah
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  {requirements.map((req) => (
                    <div
                      key={req.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 border border-slate-200/60 rounded-xl gap-3 hover:bg-slate-100/50 transition-all duration-150"
                    >
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-slate-900 text-sm md:text-base leading-tight">{req.target}</h4>
                        <p className="text-xs text-slate-500 font-medium">Syarat Pekeliling: {req.quota}</p>
                        <p className="text-xs text-blue-600 font-bold leading-snug">Butiran Rekod Semasa: {req.state}</p>
                      </div>
                      <div className="shrink-0 self-start sm:self-center">
                        <Badge variant={req.color}>{req.status}</Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Active Issues and Flags Section */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base md:text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5">
                    <AlertCircle className="h-5 w-5 text-amber-500" /> Senarai Teguran Pematuhan & Isu
                  </h2>
                  <button
                    onClick={() => {
                      setSearchTerm("");
                      setSelectedSeverity("Semua");
                      setSelectedSection("Semua");
                    }}
                    className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1"
                  >
                    <RefreshCw className="h-3.5 w-3.5" /> Bersihkan Pilihan
                  </button>
                </div>

                {/* Filters card */}
                <Card id="compliance-filters-card">
                  <CardContent className="p-4 sm:p-5 space-y-4">
                    <div className="relative">
                      <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3.5" />
                      <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Cari rujukan atau bahagian gap pematuhan..."
                        className="w-full pl-9 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white outline-hidden font-medium"
                        id="carian-isu"
                      />
                      {searchTerm && (
                        <button
                          onClick={() => setSearchTerm("")}
                          className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Tahap Kritikal</label>
                        <select
                          value={selectedSeverity}
                          onChange={(e) => setSelectedSeverity(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-md p-2.5 font-semibold text-slate-700 cursor-pointer focus:bg-white outline-hidden"
                        >
                          {severityOptions.map((sev) => (
                            <option key={sev} value={sev}>
                              {sev}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Kawasan Sektor</label>
                        <select
                          value={selectedSection}
                          onChange={(e) => setSelectedSection(e.target.value)}
                          className="w-full text-xs bg-slate-50 border border-slate-200 rounded-md p-2.5 font-semibold text-slate-700 cursor-pointer focus:bg-white outline-hidden"
                        >
                          {sectionOptions.map((sec) => (
                            <option key={sec} value={sec}>
                              {sec}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Flags Results output */}
                {flags.length === 0 ? (
                  <EmptyState
                    title="Tiada Isu Pematuhan Terbuka"
                    description="Cemerlang! Pihak pentadbir berjaya mematuhi 100% mandat dan pekeliling KPM yang berkuatkuasa tanpa sebarang kegagalan."
                    icon={<CheckCircle2 className="h-10 w-10 text-emerald-500" />}
                  />
                ) : filteredFlags.length === 0 ? (
                  <EmptyState
                    title="Tiada Isu Pematuhan Ditemui"
                    description="Hasil carian mengikut kata kunci pematuhan ini tidak mengembalikan sebarang keputusan."
                    icon={<Search className="h-10 w-10 text-slate-300" />}
                    action={
                      <Button variant="outline" size="sm" onClick={() => { setSearchTerm(""); setSelectedSeverity("Semua"); setSelectedSection("Semua"); }}>
                        Set Semula Pen tapis
                      </Button>
                    }
                  />
                ) : (
                  <Card id="flags-table-container">
                    <CardContent className="p-0">
                      <ComplianceFlagTable flags={filteredFlags} onToggleStatus={handleToggleStatus} />
                    </CardContent>
                  </Card>
                )}

              </div>

            </div>

            {/* Right Column: Certification badge */}
            <div className="space-y-6">
              
              <Card className="relative overflow-hidden bg-slate-950 text-white shadow-xl" id="badge-pembaca">
                <div className="absolute inset-0 bg-linear-gradient(to_bottom,transparent_40%,#1e1b4b_100%) opacity-50" />
                <CardContent className="p-6 text-center space-y-5 relative">
                  <div className="mx-auto w-14 h-14 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 flex items-center justify-center">
                    <Sparkles className="h-7 w-7" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-extrabold text-base md:text-lg">Persijilan PIBG Gua Musang Digital 2026</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Sektor ini dianalisis bersandarkan purata kelulusan minit rasmi oleh pegawai PPD, baki buku tunai, kuorum penuh pendaftaran agung, serta ketiadaan draf teguran kritikal.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-900/50 backdrop-blur-xs border border-slate-800 rounded-lg">
                    <span className="text-slate-400 text-[10px] block uppercase font-mono font-bold tracking-wider">Kod Pematuhan Sistem</span>
                    <span className="text-white text-sm font-semibold font-mono tracking-wide">COMP-{schoolId}-2026</span>
                  </div>
                </CardContent>
              </Card>

              {/* Integrity Warning */}
              <Card className="border border-slate-200" id="integrity-warning">
                <CardContent className="p-5 flex gap-3.5 text-xs text-slate-600 leading-relaxed">
                  <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h5 className="font-bold text-slate-900">Perhatian Berjadual</h5>
                    <p>
                      Setiap teguran gantung bertanda merah (Bahaya) hendaklah diambil tindakan maklum balas tidak melebihi <strong>14 hari</strong> daripada tarikh laporan dikeluarkan oleh pihak pentadbir daerah.
                    </p>
                  </div>
                </CardContent>
              </Card>

            </div>

          </div>
        </>
      )}
    </div>
  );
};
