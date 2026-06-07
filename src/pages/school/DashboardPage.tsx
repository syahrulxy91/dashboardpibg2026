import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../features/auth/AuthProvider";
import {
  GraduationCap,
  CalendarDays,
  Plus,
  RefreshCw,
  AlertCircle,
  Sparkles,
  Info,
  Layers,
  HelpCircle,
  Database,
  ArrowRight,
  X,
  FileSpreadsheet,
} from "lucide-react";

import { PageHeader } from "../../components/ui/PageHeader";
import { Button } from "../../components/ui/Button";

// Import modular dashboard child panel components
import { SchoolKpiCards, SchoolKpiData } from "../../components/school/dashboard/SchoolKpiCards";
import { ComplianceAlertPanel, ComplianceAlert } from "../../components/school/dashboard/ComplianceAlertPanel";
import { UpcomingMeetingPanel, DashboardMeeting } from "../../components/school/dashboard/UpcomingMeetingPanel";
import { FinanceSummaryPanel, FinanceData } from "../../components/school/dashboard/FinanceSummaryPanel";
import { RequiredDocumentsPanel, ComplianceDoc } from "../../components/school/dashboard/RequiredDocumentsPanel";
import { QuickActionPanel } from "../../components/school/dashboard/QuickActionPanel";

// --------------------------------------------------------------------------------
// TYPED MOCK DATA (Mirroring real production Firestore collections)
// --------------------------------------------------------------------------------

// 1. Initial KPI Metrics
const INITIAL_KPI_DATA: SchoolKpiData = {
  membersCount: 42,
  meetingsCount: 4,
  financeBalance: 14850,
  complianceScore: 85,
  membersTrend: "+3 Ahli Jawatankuasa Baru",
  meetingsTrend: "Sasaran Tahun Ini: 8",
  financeTrend: "+RM 2,450 Sumbangan",
  complianceTrend: "+5% Gred A",
};

// 2. Compliance critical alerts (High, Medium)
const INITIAL_COMPLIANCE_ALERTS: ComplianceAlert[] = [
  {
    id: "alert-001",
    title: "Sahkan Penyata Audit Sesi 2025/2026",
    dueDate: "20 Jun 2026",
    severity: "high",
    description: "Laporan audit berakhir Mac perlu disahkan secara kolektif oleh Juruaudit PIBG yang dilantik sebelum tarikh serahan KPM.",
    actionPath: "/audit",
    actionText: "Tandatangan Audit",
  },
  {
    id: "alert-002",
    title: "Kemaskini Minit Mesyuarat Agung Tahunan",
    dueDate: "28 Jun 2026",
    severity: "medium",
    description: "Sijil kelulusan minit belum diimbas dan dimuat naik ke zon fail. Setiausaha diwajibkan menyiarkan salinan ditandatangani.",
    actionPath: "/documents",
    actionText: "Muat Naik Fail",
  },
];

// 3. Next upcoming scheduled meetings
const INITIAL_MEETING_DATA: DashboardMeeting = {
  id: "meet-9831",
  title: "Mesyuarat Agung Khas PIBG Kali Ke-3/2026",
  dateTime: "Ahad, 14 Jun 2026, Jam 9:00 Pagi",
  venue: "Dewan Seri Melati, Sekolah Kebangsaan",
  agenda: [
    "Pembentangan dan pengesahan Penyata Kewangan Terkumpul",
    "Meluluskan usul kebajikan tabung bantuan persekolahan",
    "Pelantikan jawatankuasa kecil tabung sukan tahunan",
  ],
  expectedAttendees: 48,
};

// 4. Financial totals & transaction archives
const INITIAL_FINANCE_DATA: FinanceData = {
  cashInHand: 2450,
  cashAtBank: 12400,
  annualTarget: 20000,
  recentTx: [
    {
      id: "tx-01",
      description: "Sumbangan Tabung Kasih Ramadan",
      amount: 4500,
      type: "in",
      date: "02 Jun 2026",
    },
    {
      id: "tx-02",
      description: "Pembelian Hamper & Sijil Cemerlang",
      amount: -1200,
      type: "out",
      date: "28 Mei 2026",
    },
    {
      id: "tx-03",
      description: "Yuran Pendaftaran Sumbangan PIBG",
      amount: 2300,
      type: "in",
      date: "14 Mei 2026",
    },
  ],
};

// 5. Mandatory core filing documents
const INITIAL_COMPLIANCE_DOCS: ComplianceDoc[] = [
  {
    id: "doc-1",
    name: "Sijil Penubuhan / Perlembagaan PIBG",
    category: "Pendaftaran KPM",
    status: "verified",
    updatedAt: "12 Separuh Pertama",
    fileSize: "1.2 MB PDF",
  },
  {
    id: "doc-2",
    name: "Minit Mesyuarat Agung Tahunan Ke-18",
    category: "Minit AGM",
    status: "pending",
    updatedAt: "Kelmarin",
    fileSize: "2.4 MB PDF",
  },
  {
    id: "doc-3",
    name: "Penyata Penyata Kewangan Terkunci",
    category: "Kewangan Cawangan",
    status: "missing_or_draft",
    fileSize: "Draf Kosong",
  },
];

// Map of registered school metadata to align display nicely
const DEMO_SCHOOL_MAP: Record<string, { name: string; label: string }> = {
  WBA0021: { name: "SK Taman Melati", label: "Wilayah Persekutuan Kuala Lumpur" },
  WBA0022: { name: "SK Setiawangsa", label: "Wilayah Persekutuan Kuala Lumpur" },
  WBA0023: { name: "SK Bukit Damansara", label: "Selangor" },
};

export const DashboardPage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId?: string }>();
  const { user } = useAuth();

  // Multi-state preview manager (Excellent for design verification of Loading/Empty/Error states)
  const [panelState, setPanelState] = useState<"normal" | "loading" | "empty" | "error">("normal");

  // Dynamic interactive states so users can test adding a meeting live!
  const [kpiData, setKpiData] = useState<SchoolKpiData>(INITIAL_KPI_DATA);
  const [complianceAlerts, setComplianceAlerts] = useState<ComplianceAlert[]>(INITIAL_COMPLIANCE_ALERTS);
  const [upcomingMeeting, setUpcomingMeeting] = useState<DashboardMeeting | null>(INITIAL_MEETING_DATA);
  const [financeData, setFinanceData] = useState<FinanceData | null>(INITIAL_FINANCE_DATA);
  const [complianceDocs, setComplianceDocs] = useState<ComplianceDoc[]>(INITIAL_COMPLIANCE_DOCS);

  // Modal active flags
  const [isMeetingModalOpen, setIsMeetingModalOpen] = useState(false);

  // New meeting form inputs
  const [newTitle, setNewTitle] = useState("");
  const [newDateTime, setNewDateTime] = useState("");
  const [newVenue, setNewVenue] = useState("");
  const [newAgenda, setNewAgenda] = useState("");
  const [newAttendees, setNewAttendees] = useState("30");

  const schoolMeta = DEMO_SCHOOL_MAP[schoolId] || {
    name: "Sekolah Berdaftar KPM",
    label: "Portal Kementerian Pendidikan",
  };

  // Handler for adding a meeting dynamically
  const handleAddNewMeetingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newDateTime.trim()) return;

    // Build the structural meeting payload matching typed parameters
    const createdId = `meet-${Math.floor(Math.random() * 9000) + 1000}`;
    const agendaArray = newAgenda
      ? newAgenda.split("\n").filter((line) => line.trim())
      : ["Perbincangan usul portfolio berkembar", "Urus cadangan kewangan", "Penetapan tarikh sesi seterusnya"];

    const freshMeeting: DashboardMeeting = {
      id: createdId,
      title: newTitle.trim(),
      dateTime: newDateTime.trim(),
      venue: newVenue.trim() || "Bilik Gerakan PIBG Sekolah",
      agenda: agendaArray,
      expectedAttendees: parseInt(newAttendees) || 30,
    };

    // Update state variables physically
    setUpcomingMeeting(freshMeeting);
    setKpiData((prev) => ({
      ...prev,
      meetingsCount: prev.meetingsCount + 1,
      meetingsTrend: `+1 Mesyuarat Baru Rancang`,
    }));

    // Reset meeting draft values and hide modal
    setNewTitle("");
    setNewDateTime("");
    setNewVenue("");
    setNewAgenda("");
    setNewAttendees("30");
    setIsMeetingModalOpen(false);
  };

  // Simulate resetting demo state instantly
  const handleResetDemoState = () => {
    setKpiData(INITIAL_KPI_DATA);
    setComplianceAlerts(INITIAL_COMPLIANCE_ALERTS);
    setUpcomingMeeting(INITIAL_MEETING_DATA);
    setFinanceData(INITIAL_FINANCE_DATA);
    setComplianceDocs(INITIAL_COMPLIANCE_DOCS);
    setPanelState("normal");
  };

  return (
    <div className="space-y-8">
      {/* 1. TOP HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <PageHeader
            title={`Urus Setia ${schoolMeta.name}`}
            description="Hab pematuhan dana, statistik keahlian jawatankuasa, dan status tatatertib pemfailan mesyuarat PIBG."
          />
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-500 mt-1 uppercase tracking-wider">
            <span>Kod Wilayah KPM:</span>
            <span className="font-mono bg-slate-100 text-slate-700 font-bold px-1.5 py-0.5 rounded">
              {schoolId}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">{schoolMeta.label}</span>
          </div>
        </div>

        {/* Dynamic State Simulator Panel - Design verification showcase */}
        <div className="bg-slate-100 p-2 border border-slate-200 rounded-xl flex items-center gap-1.5 self-start shrink-0">
          <span className="text-[9px] font-extrabold text-slate-500 uppercase tracking-wider px-2 block">
            Paparan Sesi:
          </span>
          <div className="flex gap-1">
            <button
              onClick={() => setPanelState("normal")}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                panelState === "normal" ? "bg-blue-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-650"
              }`}
            >
              Aktif
            </button>
            <button
              onClick={() => setPanelState("loading")}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                panelState === "loading" ? "bg-blue-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-650"
              }`}
            >
              Loading
            </button>
            <button
              onClick={() => setPanelState("empty")}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                panelState === "empty" ? "bg-blue-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-650"
              }`}
            >
              Kosong
            </button>
            <button
              onClick={() => setPanelState("error")}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                panelState === "error" ? "bg-blue-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-650"
              }`}
            >
              Ralat
            </button>
          </div>
          <button
            onClick={handleResetDemoState}
            title="Reset Semula Data"
            className="p-1 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer"
          >
            <RefreshCw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* 2. COMPLIANCE HERO WARNING PANEL (CRITICAL STATUS ON TOP) */}
      <ComplianceAlertPanel
        loading={panelState === "loading"}
        error={panelState === "error"}
        empty={panelState === "empty"}
        schoolId={schoolId}
        alerts={complianceAlerts}
      />

      {/* 3. CORE METRICS KPI CARDS */}
      <SchoolKpiCards
        loading={panelState === "loading"}
        error={panelState === "error"}
        empty={panelState === "empty"}
        data={kpiData}
      />

      {/* 4. MAIN BENTO GRID ARCHITECTURE (2 columns split) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column (2/3 width) - Meetings & Financial Health */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Upcoming Meeting details */}
            <UpcomingMeetingPanel
              loading={panelState === "loading"}
              error={panelState === "error"}
              empty={panelState === "empty"}
              schoolId={schoolId}
              meeting={upcomingMeeting}
              onAddMeetingClick={() => setIsMeetingModalOpen(true)}
            />

            {/* Financial Assets Summary */}
            <FinanceSummaryPanel
              loading={panelState === "loading"}
              error={panelState === "error"}
              empty={panelState === "empty"}
              schoolId={schoolId}
              data={financeData}
            />
          </div>

          {/* Core documents status */}
          <RequiredDocumentsPanel
            loading={panelState === "loading"}
            error={panelState === "error"}
            empty={panelState === "empty"}
            schoolId={schoolId}
            documents={complianceDocs}
          />
        </div>

        {/* Right column (1/3 width) - Prominent Action and Technical Support details */}
        <div className="space-y-6">
          
          {/* Quick actions incorporating major primary Add Meeting request */}
          <QuickActionPanel
            schoolId={schoolId}
            onAddMeetingClick={() => setIsMeetingModalOpen(true)}
            loading={panelState === "loading"}
          />

          {/* FIRESTORE EXPLANATORY BLUEPRINT BAR */}
          <div className="p-5 bg-white rounded-xl border border-blue-150 align-top space-y-4 shadow-3xs">
            <div className="flex items-center gap-2 text-blue-750">
              <Database className="h-5 w-5 text-blue-600 shrink-0" />
              <h4 className="text-xs font-bold uppercase tracking-wider">
                Pelan Firestore Semboyan
              </h4>
            </div>

            <p className="text-[11px] text-slate-500 leading-relaxed">
              Semua modul dashboard ini direkayasa untuk berhubung terus ke Firestore menerusi pemetaan dinamik berikut:
            </p>

            <div className="space-y-3.5 divide-y divide-slate-100 text-xs">
              <div className="pt-0 pb-2 space-y-1">
                <span className="font-mono text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-bold block w-fit">
                  schools/{"{schoolId}"}
                </span>
                <p className="text-[10.5px] text-slate-650 leading-normal pl-1">
                  Membaca profil sekolah, skor gred pematuhan, matlamat tabung kewangan di bank, dan perwakilan nama.
                </p>
              </div>

              <div className="pt-2.5 pb-2 space-y-1">
                <span className="font-mono text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-bold block w-fit">
                  meetings
                </span>
                <p className="text-[10.5px] text-slate-650 leading-normal pl-1">
                  Query bersyarat <code>schoolId == schoolId</code> dan <code>dateTime &gt;= hari_ini</code> berserta penyisihan kronologi limit 1.
                </p>
              </div>

              <div className="pt-2.5 pb-2 space-y-1">
                <span className="font-mono text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded font-bold block w-fit">
                  financials/{"{schoolId}"}/ledgers
                </span>
                <p className="text-[10.5px] text-slate-650 leading-normal pl-1">
                  Agregasi lejar mengira jumlah debit / kredit baki bank PIBG terkumpul berserta arkib log transaksi baru.
                </p>
              </div>
            </div>

            <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-lg text-[10.5px] text-slate-550 flex gap-2">
              <Info className="h-4 w-4 shrink-0 text-blue-500 mt-0.5" />
              <span>Gunakan listener masa-nyata (Real-time listener <code>onSnapshot</code>) untuk membolehkan draf usul terkemas sekelip mata!</span>
            </div>
          </div>

        </div>
      </div>

      {/* 5. INTERACTIVE CTA MODAL: TAMBAH MESYUARAT */}
      {isMeetingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
          {/* Modal overlay background click close option */}
          <div className="absolute inset-0" onClick={() => setIsMeetingModalOpen(false)} />

          <div className="relative bg-white rounded-2xl max-w-lg w-full border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 bg-blue-50 text-blue-600 flex items-center justify-center rounded-lg">
                  <CalendarDays className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900">Merancang Panggilan Mesyuarat Baru</h3>
                  <p className="text-[10px] text-slate-500">Isi borang di bawah untuk mewujudkan takwim berjadual.</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMeetingModalOpen(false)}
                className="p-1 px-2.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition font-bold"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddNewMeetingSubmit} className="space-y-4">
              {/* Meeting Title */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 block" htmlFor="meetingTitle">
                  Tajuk Rasmi Mesyuarat / Perhimpunan
                </label>
                <input
                  id="meetingTitle"
                  type="text"
                  required
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Cth: Mesyuarat Jawatankuasa PIBG Kali Ke-3/2026"
                  className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold"
                />
              </div>

              {/* Day / Time */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 block" htmlFor="meetingDateTime">
                  Hari, Tarikh & Jam
                </label>
                <input
                  id="meetingDateTime"
                  type="text"
                  required
                  value={newDateTime}
                  onChange={(e) => setNewDateTime(e.target.value)}
                  placeholder="Cth: Ahad, 14 Jun 2026, Jam 9:30 Pagi"
                  className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Specific Venue */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 block" htmlFor="meetingVenue">
                    Tempat / Dewan
                  </label>
                  <input
                    id="meetingVenue"
                    type="text"
                    value={newVenue}
                    onChange={(e) => setNewVenue(e.target.value)}
                    placeholder="Cth: Dewan Seri Melati"
                    className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold"
                  />
                </div>

                {/* Attendees */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-700 block" htmlFor="meetingAttendees">
                    Anggaran Ahli Dijemput
                  </label>
                  <input
                    id="meetingAttendees"
                    type="number"
                    value={newAttendees}
                    onChange={(e) => setNewAttendees(e.target.value)}
                    placeholder="Cth: 48"
                    className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold font-mono"
                  />
                </div>
              </div>

              {/* Agenda list */}
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-700 block" htmlFor="meetingAgenda">
                  Agenda Utama (Satu baris satu agenda bagi draf takwim)
                </label>
                <textarea
                  id="meetingAgenda"
                  rows={3}
                  value={newAgenda}
                  onChange={(e) => setNewAgenda(e.target.value)}
                  placeholder="Cth:&#10;Melunaskan laporan dana PIBG&#10;Melantik pembantu program karniwal murni&#10;Perbincangan usul disiplin"
                  className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all leading-normal"
                />
              </div>

              {/* Action submits */}
              <div className="flex gap-2.5 pt-2">
                <Button
                  type="submit"
                  className="flex-1 font-bold text-xs tracking-wider uppercase h-10 cursor-pointer"
                >
                  SIMPAN TAKWIM BERJADUAL
                </Button>
                <button
                  type="button"
                  onClick={() => setIsMeetingModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  Batalkan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
