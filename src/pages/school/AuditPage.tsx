import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import { StatCard } from "../../components/ui/StatCard";
import {
  ShieldCheck,
  CheckSquare,
  AlertTriangle,
  FileCheck,
  Search,
  Filter,
  CheckCircle2,
  Calendar,
  Layers,
  HelpCircle,
  Plus,
  RefreshCw,
  X
} from "lucide-react";
import { mockAuditCheckpoints, mockAuditFindings } from "../../data/mockSchoolDashboard";
import { AuditCheckpoint, AuditFinding } from "../../types/schoolDashboard";

// ==========================================
// Sub-component 1: AuditSummaryCard
// ==========================================
interface AuditSummaryCardProps {
  checkpoints: AuditCheckpoint[];
  findings: AuditFinding[];
}

export const AuditSummaryCard: React.FC<AuditSummaryCardProps> = ({ checkpoints, findings }) => {
  const unresolvedFindings = findings.filter((f) => f.status !== "Selesai").length;
  const passedCheckpoints = checkpoints.filter((c) => c.status === "Lulus Audit" || c.status === "Berjaya Semak").length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Visual Grade Card */}
      <Card className="relative overflow-hidden border-2 border-emerald-500/20 bg-linear-gradient(to_br,white,emerald-50/10)" id="audit-grade-card">
        <CardContent className="p-6 text-center space-y-4">
          <div className="mx-auto w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-widest block">Gred Penarafan Semasa</span>
            <h3 className="text-4xl font-black text-slate-900 mt-1">A-</h3>
            <span className="text-xs bg-emerald-100 text-emerald-850 font-bold px-2 py-1 rounded mt-1.5 inline-block">Pematuhan Cemerlang</span>
          </div>
          <p className="text-xs text-slate-500 max-w-xs mx-auto leading-relaxed">
            Berjaya melepasi semakan Buku Tunai & Pemeriksaan Stok Sukan. Sila selesaikan {unresolvedFindings} teguran berbaki untuk mencapai standard premium Gred A.
          </p>
        </CardContent>
      </Card>

      {/* Target Accomplishment Card */}
      <StatCard
        title="Checkpoints Sasaran Audit"
        value={`${passedCheckpoints} / ${checkpoints.length} Lulus`}
        description="Semakan mandatori berjadual"
        icon={<CheckCircle2 className="h-5 w-5 text-blue-600" />}
        highlightColor="blue"
        id="audit-passed-card"
      />

      {/* Teguran / Findings Stat */}
      <StatCard
        title="Baki Teguran Audit Tergantung"
        value={`${unresolvedFindings} Isu Aktif`}
        description="Memerlukan respon penyelesaian segera"
        icon={<AlertTriangle className="h-5 w-5 text-amber-600" />}
        highlightColor="amber"
        id="audit-unresolved-card"
      />
    </div>
  );
};

// ==========================================
// Sub-component 2: AuditFindingTable
// ==========================================
interface AuditFindingTableProps {
  findings: AuditFinding[];
  onToggleStatus: (id: string) => void;
}

export const AuditFindingTable: React.FC<AuditFindingTableProps> = ({ findings, onToggleStatus }) => {
  if (findings.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg">
        <p className="text-sm text-slate-500 font-medium">Tiada sebarang isu atau teguran audit yang direkodkan bagi kriteria ini.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse" id="audit-table">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kod Rujukan</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori Kabinet</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Isi Isu & Teguran</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Saranan Pembetulan</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Tahap Bahaya</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tarikh Tamat</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Tindakan</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {findings.map((finding) => (
            <tr key={finding.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="p-4 whitespace-nowrap">
                <div className="font-mono text-xs font-semibold text-slate-600 bg-slate-100 px-1.5 py-1 rounded text-center">
                  {finding.reference}
                </div>
              </td>
              <td className="p-4 whitespace-nowrap text-slate-500 font-semibold text-xs">
                {finding.category}
              </td>
              <td className="p-4 min-w-[200px]">
                <p className="font-bold text-slate-900 leading-snug">{finding.issue}</p>
              </td>
              <td className="p-4 min-w-[240px] text-xs leading-relaxed text-slate-600">
                <span className="font-semibold text-blue-700 block mb-0.5">Saranan Auditor:</span>
                {finding.recommendation}
              </td>
              <td className="p-4 text-center whitespace-nowrap">
                <Badge variant={finding.severity === "Tinggi" ? "danger" : finding.severity === "Sederhana" ? "warning" : "info"}>
                  {finding.severity}
                </Badge>
              </td>
              <td className="p-4 whitespace-nowrap">
                <Badge variant={finding.status === "Selesai" ? "success" : finding.status === "Dalam Tindakan" ? "warning" : "secondary"}>
                  {finding.status}
                </Badge>
              </td>
              <td className="p-4 whitespace-nowrap text-xs text-slate-500 font-mono">
                {finding.dueDate}
              </td>
              <td className="p-4 text-center whitespace-nowrap">
                <Button
                  variant={finding.status === "Selesai" ? "outline" : "default"}
                  size="xs"
                  onClick={() => onToggleStatus(finding.id)}
                  className="font-bold text-[11px]"
                >
                  {finding.status === "Selesai" ? "Buka Semula" : "Selesaikan Isu"}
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
// MAIN AUDIT COMPONENT
// ==========================================
export const AuditPage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId: string }>();

  // Page States
  const [loading, setLoading] = useState<boolean>(true);
  const [checkpoints, setCheckpoints] = useState<AuditCheckpoint[]>([]);
  const [findings, setFindings] = useState<AuditFinding[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedSeverity, setSelectedSeverity] = useState<string>("Semua");
  const [selectedStatus, setSelectedStatus] = useState<string>("Semua");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");

  // Load from Mock Data simulating database request
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const filteredCP = mockAuditCheckpoints.filter((cp) => cp.schoolId === schoolId);
      const filteredFND = mockAuditFindings.filter((fnd) => fnd.schoolId === schoolId);
      setCheckpoints(filteredCP);
      setFindings(filteredFND);
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [schoolId]);

  // Handle inline state change to simulate real-time status update
  const handleToggleStatus = (id: string) => {
    setFindings((prevFindings) =>
      prevFindings.map((fnd) => {
        if (fnd.id === id) {
          const nextStatus = fnd.status === "Selesai" ? "Dalam Tindakan" : "Selesai";
          return { ...fnd, status: nextStatus };
        }
        return fnd;
      })
    );
  };

  const handlePrintVerification = () => {
    alert("Menjana Sijil Kelayakan Kunci Pencapaian Audit untuk sesi ditandatangani. Pencetakan PDF akan bermula sebentar lagi.");
  };

  // Searching & Filtering
  const filteredFindings = findings.filter((f) => {
    const matchesSearch =
      f.issue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.recommendation.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.reference.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = selectedSeverity === "Semua" || f.severity === selectedSeverity;
    const matchesStatus = selectedStatus === "Semua" || f.status === selectedStatus;
    const matchesCategory = selectedCategory === "Semua" || f.category === selectedCategory;

    return matchesSearch && matchesSeverity && matchesStatus && matchesCategory;
  });

  const severityOptions = ["Semua", "Tinggi", "Sederhana", "Rendah"];
  const statusOptions = ["Semua", "Belum Mula", "Dalam Tindakan", "Selesai"];
  const categoryOptions = ["Semua", "Kewangan", "Buku Tunai", "Kuorum", "Notis", "Urus Setia"];

  return (
    <div className="space-y-8" id="audit-section">
      <PageHeader
        title="Sesi Pemeriksaan & Audit Pentadbiran"
        description="Pantau lencana kepatuhan, jadual lawatan pemeriksa JPW/PPD, senarai semak kelulusan buku akaun, dan laporan maklum balas auditor tahun semasa."
        actions={
          <Button variant="outline" size="sm" onClick={handlePrintVerification} id="btn-print-audit">
            <FileCheck className="h-4.5 w-4.5" /> Cetak Penyata Verifikasi
          </Button>
        }
      />

      {/* Loading state block */}
      {loading ? (
        <div className="space-y-5" id="audit-skeleton">
          <div className="h-32 bg-slate-100 rounded-xl animate-pulse" />
          <div className="h-80 bg-slate-50 border border-slate-100 rounded-xl animate-pulse" />
        </div>
      ) : (
        <>
          {/* Core Summary Cards Grid */}
          <AuditSummaryCard checkpoints={checkpoints} findings={findings} />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left/Main Column: Audit Findings with Search & Filtering */}
            <div className="lg:col-span-2 space-y-6">
              
              <div className="flex items-center justify-between">
                <h2 className="text-base md:text-lg font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
                  <Layers className="h-5 w-5 text-blue-600" /> Senarai Teguran Juruaudit ({filteredFindings.length} Isu)
                </h2>
                <button
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedSeverity("Semua");
                    setSelectedStatus("Semua");
                    setSelectedCategory("Semua");
                  }}
                  className="text-xs text-blue-600 hover:text-blue-800 font-bold flex items-center gap-0.5"
                >
                  <RefreshCw className="h-3 w-3" /> Set Semula Tapis
                </button>
              </div>

              {/* Filtering Controls box */}
              <Card id="audit-filters-box">
                <CardContent className="p-4 sm:p-5 space-y-4">
                  <div className="relative">
                    <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3.5" />
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Cari kata kunci teguran, rujukan, atau saranan pembetulan..."
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm transition-all focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-hidden font-medium"
                      id="audit-search"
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

                  {/* Multi-Selectors Line */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Peringkat Bahaya</label>
                      <select
                        value={selectedSeverity}
                        onChange={(e) => setSelectedSeverity(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-md p-2 font-semibold text-slate-700 cursor-pointer focus:bg-white outline-hidden"
                      >
                        {severityOptions.map((sev) => (
                          <option key={sev} value={sev}>
                            {sev}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Status Tindakan</label>
                      <select
                        value={selectedStatus}
                        onChange={(e) => setSelectedStatus(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-md p-2 font-semibold text-slate-700 cursor-pointer focus:bg-white outline-hidden"
                      >
                        {statusOptions.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase font-bold text-slate-500 mb-1">Kategori Sasaran</label>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-full text-xs bg-slate-50 border border-slate-200 rounded-md p-2 font-semibold text-slate-700 cursor-pointer focus:bg-white outline-hidden"
                      >
                        {categoryOptions.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Finding Output Results */}
              {findings.length === 0 ? (
                <EmptyState
                  title="Tiada Sebarang Teguran Audit"
                  description="Hebat! Sekolah ini tidak mempunyai sebarang rekod teguran bagi tahun semasa. Bermakna sistem pengesahan adalah bersih."
                  icon={<ShieldCheck className="h-10 w-10 text-emerald-500" />}
                />
              ) : filteredFindings.length === 0 ? (
                <EmptyState
                  title="Teguran Yang Dicari Tiada"
                  description="Tiada draf teguran juruaudit ditemui bagi kriteria padanan carian semasa tabulasi."
                  icon={<HelpCircle className="h-10 w-10 text-slate-300" />}
                  action={
                    <Button variant="outline" size="sm" onClick={() => {
                      setSearchTerm("");
                      setSelectedSeverity("Semua");
                      setSelectedStatus("Semua");
                      setSelectedCategory("Semua");
                    }}>
                      Reset Carian
                    </Button>
                  }
                />
              ) : (
                <Card id="findings-table-card">
                  <CardContent className="p-0">
                    <AuditFindingTable findings={filteredFindings} onToggleStatus={handleToggleStatus} />
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right Column: Checkpoint checklists & Schedule info */}
            <div className="space-y-6">
              
              {/* Checklist Section */}
              <Card id="audit-checkpoints-card">
                <CardHeader>
                  <CardTitle className="text-slate-900 flex items-center gap-2 text-sm uppercase font-bold tracking-wider">
                    <CheckSquare className="h-4.5 w-4.5 text-blue-600" /> Sasaran Checklist Standard
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-4">
                  {checkpoints.map((cp) => (
                    <div key={cp.id} className="flex items-start gap-3 p-3 bg-slate-50 hover:bg-slate-100/50 border border-slate-100 rounded-lg transition-colors">
                      <div className="mt-0.5">
                        <CheckCircle2 className={`h-4 w-4 ${cp.color === "success" ? "text-emerald-500" : cp.color === "warning" ? "text-amber-500" : "text-slate-400"}`} />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-xs text-slate-900 leading-snug">{cp.title}</h4>
                        <p className="text-[11px] text-slate-500 leading-snug">{cp.desc}</p>
                        <div className="flex items-center gap-1.5 mt-1">
                          <span className="text-[9px] bg-white border border-slate-200 text-slate-600 font-semibold px-1 rounded-sm">{cp.status}</span>
                          {cp.dateChecked && (
                            <span className="text-[9px] text-slate-400 font-medium">Disemak: {cp.dateChecked}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Informative Callout */}
              <Card className="relative overflow-hidden border-l-4 border-l-amber-500" id="follow-up-card">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-amber-900 text-sm md:text-base font-bold">
                    <AlertTriangle className="h-5 w-5 text-amber-500 shrink-0" /> Tindakan Susulan Berkelompok
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6 pt-0 space-y-3 text-xs md:text-sm text-slate-600 leading-relaxed">
                  <p>
                    Setiausaha bersama penolong bendahari sekolah dikehendaki membentangkan resolusi maklum balas bertulis bagi semua teguran bertaraf <strong>Tinggi</strong> demi memelihara kelancaran kutipan dana kebajikan fasa hadapan.
                  </p>
                  <div className="p-3 bg-amber-50/70 rounded-lg border border-amber-100 text-amber-800">
                    <div className="flex items-center gap-1 font-bold text-xs mb-0.5">
                      <Calendar className="h-3.5 w-3.5" /> Lawatan Audit PPD Gua Musang
                    </div>
                    <span className="text-xs font-semibold">Tugasan Verifikasi Fizikal: 30 Julai 2026</span>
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
