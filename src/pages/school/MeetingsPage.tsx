import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { SearchInput } from "../../components/ui/SearchInput";
import {
  Calendar,
  Plus,
  Users,
  Clock,
  FileText,
  MapPin,
  CheckCircle2,
  X,
  SlidersHorizontal,
  Bookmark,
  RotateCcw,
  BookOpen,
  CloudLightning,
  AlertCircle,
  TrendingUp,
  Inbox,
  ShieldCheck,
  Send
} from "lucide-react";

// Types
import { Meeting, MeetingType, MeetingStatus, MinutesApprovalStatus, AttendanceRecord, Proposal } from "../../types/meeting";

// Sub Components
import { MeetingTable } from "../../components/school/meetings/MeetingTable";
import { MeetingForm } from "../../components/school/meetings/MeetingForm";
import { AttendanceTable } from "../../components/school/meetings/AttendanceTable";
import { ProposalList } from "../../components/school/meetings/ProposalList";
import { MinutesStatusCard } from "../../components/school/meetings/MinutesStatusCard";

// --------------------------------------------------------------------------------
// TYPED MOCK INITIAL DATA
// --------------------------------------------------------------------------------
const MOCK_ATTENDANCE: AttendanceRecord[] = [
  { id: "att-01", name: "Puan Rosnah binti Abdul Wahab", email: "rosnah.wahab@moe-dl.edu.my", role: "Setiausaha PIBG", status: "hadir" },
  { id: "att-02", name: "Tuan Haji Zainal bin Abidin", email: "zainal.abidin@moe-dl.edu.my", role: "Guru Besar (YDP)", status: "hadir" },
  { id: "att-03", name: "Cikgu Syahrul bin Azman", email: "syahrulxy91@gmail.com", role: "Admin Portal / Guru ICT", status: "hadir" },
  { id: "att-04", name: "Puan Fazilah binti Mohammad", email: "fazilah.m@moe-dl.edu.my", role: "PK Pentadbiran", status: "hadir" },
  { id: "att-05", name: "En. Azhar bin Salleh", email: "azhar.salleh@gmail.com", role: "Bendahari PIBG", status: "hadir" },
  { id: "att-06", name: "Puan Kamariah binti Yusof", email: "kamariah.y@moe-dl.edu.my", role: "Biro Sukan & Kebudayaan", status: "tidak_hadir" },
  { id: "att-07", name: "Dr. Mohd Redzuan bin Kassim", email: "redzuan.k@um.edu.my", role: "Wakil Ibu Bapa", status: "bersebab", remarks: "Kecemasan tugasan universiti" },
];

const MOCK_PROPOSALS: Proposal[] = [
  { id: "prop-01", proposer: "En. Azhar bin Salleh (Bendahari)", description: "Usul meluluskan baki peruntukan tunai berjumlah RM 5,502.00 untuk program baik pulih kerosakan tandas zon B.", status: "diterima", votesFor: 12, votesAgainst: 0 },
  { id: "prop-02", proposer: "Puan Rosnah binti Abdul Wahab", description: "Cadangan menjemput wakil PDRM bagi ceramah salah laku buli siber peringkat sekolah rendah.", status: "perbincangan" },
];

const INITIAL_MEETINGS: Meeting[] = [
  {
    id: "MSY-2026-001",
    schoolId: "WBA0021",
    title: "Mesyuarat Agung Tahunan PIBG Kali Ke-24",
    type: "MAT",
    date: "2026-03-12",
    time: "09:00 AM",
    venue: "Dewan Bestari, SK Taman Melati",
    status: "Selesai",
    noticeIssued: true,
    noticeDate: "2026-02-28",
    quorumRequired: 5,
    quorumPresentCount: 6,
    attendance: [...MOCK_ATTENDANCE],
    proposals: [
      { id: "prop-m-01", proposer: "En. Rahman bin Bakar", description: "Menaik taraf kemudahan ICT bilik guru dan sumbangan basikal pelajar miskin.", status: "diterima", votesFor: 12, votesAgainst: 1 },
      { id: "prop-m-02", proposer: "Puan Marina binti Omar", description: "Agihan insurans kecederaan pelajar semasa karnival tahunan.", status: "diterima", votesFor: 10, votesAgainst: 0 }
    ],
    minutesStatus: "Disahkan",
    minutesFileUrl: "#",
    minutesApprovedBy: "Guru Besar",
    agenda: [
      "Perutusan Yang Dipertua PIBG",
      "Pembentangan dan Pengesahan Minit Mesyuarat Agung Ke-23",
      "Pembentangan Laporan Lanjutan Penggal Akademik",
      "Pembentangan Laporan Kewangan Berakhir Disember 2025",
      "Pemilihan Jawatankuasa Baru Sesi 2026/2027",
      "Membahaskan usul-usul bertulis daripada komuniti"
    ]
  },
  {
    id: "MSY-2026-002",
    schoolId: "WBA0021",
    title: "Mesyuarat AJK Eksekutif Kali Pertama/2026",
    type: "AJK",
    date: "2026-04-20",
    time: "02:30 PM",
    venue: "Bilik Gerakan, SK Taman Melati",
    status: "Selesai",
    noticeIssued: true,
    noticeDate: "2026-04-10",
    quorumRequired: 6,
    quorumPresentCount: 6,
    attendance: [...MOCK_ATTENDANCE],
    proposals: [...MOCK_PROPOSALS],
    minutesStatus: "Menunggu_Tandatangan",
    minutesFileUrl: "#",
    agenda: [
      "Ucapan alu-aluan Jawatankuasa PIBG",
      "Penetapan takwim program biro sukan dan agihan bantuan awal penggal sekolah",
      "Ulasan keselamatan saliran parit kantin sekolah"
    ]
  },
  {
    id: "MSY-2026-003",
    schoolId: "WBA0021",
    title: "Mesyuarat Jawatankuasa Penyelarasan Gred & Pematuhan KPM",
    type: "AJK",
    date: "2026-05-18",
    time: "10:30 AM",
    venue: "Perpustakaan Digital SKTM",
    status: "Draf_Minit",
    noticeIssued: true,
    noticeDate: "2026-05-08",
    quorumRequired: 5,
    quorumPresentCount: 5,
    attendance: [...MOCK_ATTENDANCE.slice(0, 5)],
    proposals: [],
    minutesStatus: "Draf",
    agenda: [
      "Analisis gred pencapaian audit dalaman PIBG",
      "Penyusunan pelan digital fail siri sokongan pentadbiran"
    ]
  },
  {
    id: "MSY-2026-004",
    schoolId: "WBA0021",
    title: "Mesyuarat Agung Khas PIBG (Usul Kecemasan Prasarana)",
    type: "EGM",
    date: "2026-06-28",
    time: "09:30 AM",
    venue: "Foyer Blok Utama SKTM",
    status: "Panggilan",
    noticeIssued: true,
    noticeDate: "2026-06-03",
    quorumRequired: 6,
    quorumPresentCount: 0,
    attendance: [...MOCK_ATTENDANCE],
    proposals: [],
    minutesStatus: "Tiada",
    agenda: [
      "Perbentangan status baik pulih kerosakan dewan persidangan",
      "Pengundian usul tabung kecemasan gotong-royong sekolah"
    ]
  }
];

const SCHOOLS_NAMES_MAP: Record<string, string> = {
  WBA0021: "SK Taman Melati",
  WBA0022: "SK Setiawangsa",
  WBA0023: "SK Bukit Damansara",
};

export const MeetingsPage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId?: string }>();
  const schoolName = SCHOOLS_NAMES_MAP[schoolId] || "Sekolah Berdaftar KPM";

  // --------------------------------------------------------------------------------
  // CORE COMPONENT STATES
  // --------------------------------------------------------------------------------
  const [meetings, setMeetings] = useState<Meeting[]>(INITIAL_MEETINGS);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState<"All" | MeetingType>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | MeetingStatus>("All");
  
  // Interactive triggers
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [meetingToEdit, setMeetingToEdit] = useState<Meeting | null>(null);
  const [showCreateForm, setShowCreateForm] = useState<boolean>(false);
  
  // Simulation Controls & Feeds
  const [simulatedRole, setSimulatedRole] = useState<"secretary_pibg" | "principal">("secretary_pibg");
  const [viewState, setViewState] = useState<"normal" | "empty" | "loading">("normal");
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const isSecretary = simulatedRole === "secretary_pibg";

  const triggerToast = (msg: string) => {
    setSuccessToast(msg);
    setTimeout(() => {
      setSuccessToast(null);
    }, 4500);
  };

  // --------------------------------------------------------------------------------
  // FILTERS LOGIC
  // --------------------------------------------------------------------------------
  const filteredMeetings = viewState === "empty" ? [] : meetings.filter((m) => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) || 
                        m.venue.toLowerCase().includes(search.toLowerCase()) ||
                        m.id.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "All" || m.type === typeFilter;
    const matchStatus = statusFilter === "All" || m.status === statusFilter;
    return matchSearch && matchType && matchStatus;
  });

  // --------------------------------------------------------------------------------
  // HANDLERS: ADD / EDIT MEETINGS (Emulating Firestore Document structure)
  // --------------------------------------------------------------------------------
  const handleCreateOrUpdateMeeting = (formData: Omit<Meeting, "id" | "schoolId" | "attendance" | "proposals">) => {
    if (meetingToEdit) {
      // Edit mode
      setMeetings((prev) =>
        prev.map((meet) =>
          meet.id === meetingToEdit.id
            ? {
                ...meet,
                ...formData,
                // keep children records from earlier state
                attendance: meet.attendance,
                proposals: meet.proposals,
              }
            : meet
        )
      );
      triggerToast(`Maklumat mesyuarat '${formData.title}' diolah dengan jayanya.`);
      setMeetingToEdit(null);
    } else {
      // Add mode
      const newId = `MSY-2026-00${meetings.length + 1}`;
      const newMeeting: Meeting = {
        id: newId,
        schoolId,
        attendance: [...MOCK_ATTENDANCE],
        proposals: [],
        ...formData,
      };
      setMeetings((prev) => [newMeeting, ...prev]);
      triggerToast(`Mesyuarat baru '${formData.title}' didaftarkan dalam takwim.`);
      setShowCreateForm(false);
    }
  };

  // --------------------------------------------------------------------------------
  // HANDLERS: DEEP DETAIL MANAGER (Inline editing of attendees & proposals)
  // --------------------------------------------------------------------------------
  const handleUpdateAttendee = (attendeeId: string, status: AttendanceRecord["status"], remarks?: string) => {
    if (!selectedMeeting) return;

    const updatedAttendance = selectedMeeting.attendance.map((att) =>
      att.id === attendeeId ? { ...att, status, remarks: remarks || "" } : att
    );

    const updatedMeeting = { ...selectedMeeting, attendance: updatedAttendance };

    // Sync to state list
    setMeetings((prev) => prev.map((m) => (m.id === selectedMeeting.id ? updatedMeeting : m)));
    setSelectedMeeting(updatedMeeting);
    triggerToast(`Status kehadiran telah ditukar kepada ${status}.`);
  };

  const handleAddProposal = (proposer: string, description: string) => {
    if (!selectedMeeting) return;

    const newPropId = `prop-x-${Date.now()}`;
    const newProposal: Proposal = {
      id: newPropId,
      proposer,
      description,
      status: "perbincangan",
    };

    const updatedProposals = [...selectedMeeting.proposals, newProposal];
    const updatedMeeting = { ...selectedMeeting, proposals: updatedProposals };

    setMeetings((prev) => prev.map((m) => (m.id === selectedMeeting.id ? updatedMeeting : m)));
    setSelectedMeeting(updatedMeeting);
    triggerToast("Usul baru berjaya ditambah untuk perbahasan jawatankuasa.");
  };

  const handleRemoveProposal = (propId: string) => {
    if (!selectedMeeting) return;

    const updatedProposals = selectedMeeting.proposals.filter((p) => p.id !== propId);
    const updatedMeeting = { ...selectedMeeting, proposals: updatedProposals };

    setMeetings((prev) => prev.map((m) => (m.id === selectedMeeting.id ? updatedMeeting : m)));
    setSelectedMeeting(updatedMeeting);
    triggerToast("Cadangan usul dibuang daripada senarai draf.");
  };

  const handleUploadMinutesAction = () => {
    if (!selectedMeeting) return;

    // Simulate advancing minutes step
    let nextMinStatus: MinutesApprovalStatus = "Menunggu_Tandatangan";
    if (selectedMeeting.minutesStatus === "Tiada") {
      nextMinStatus = "Draf";
    }

    const updatedMeeting: Meeting = {
      ...selectedMeeting,
      minutesStatus: nextMinStatus,
      minutesFileUrl: "#",
    };

    setMeetings((prev) => prev.map((m) => (m.id === selectedMeeting.id ? updatedMeeting : m)));
    setSelectedMeeting(updatedMeeting);
    triggerToast(
      nextMinStatus === "Draf"
        ? "Minit dimuat naik. Sila semak draf usul sebelum edaran rasmi."
        : "Minit dihantar dengan selamat ke peti perakuan Guru Besar."
    );
  };

  const handleApproveMinutesAction = () => {
    if (!selectedMeeting) return;

    const updatedMeeting: Meeting = {
      ...selectedMeeting,
      minutesStatus: "Disahkan",
      minutesApprovedBy: "Guru Besar (Zainal Abidin)",
    };

    setMeetings((prev) => prev.map((m) => (m.id === selectedMeeting.id ? updatedMeeting : m)));
    setSelectedMeeting(updatedMeeting);
    triggerToast("Dokumen minit mesyuarat dilulus, ditandatangan & diperakui secara rasmi.");
  };

  const handleResetSimState = () => {
    setMeetings(INITIAL_MEETINGS);
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setSelectedMeeting(null);
    setMeetingToEdit(null);
    setShowCreateForm(false);
    setViewState("normal");
    setSuccessToast(null);
  };

  return (
    <div className="space-y-6" id="meetings-page-main">
      
      {/* Self dismissable Success Notification Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 bg-emerald-600 border border-emerald-500 rounded-2xl shadow-xl flex items-center gap-3 text-white text-xs font-semibold animate-in fade-in slide-in-from-bottom-5 duration-200">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-200" />
          <span>{successToast}</span>
          <button
            type="button"
            onClick={() => setSuccessToast(null)}
            className="p-1 text-emerald-200 hover:text-white rounded-lg transition font-extrabold"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* TOP HEADER & TITLE ACTIONS */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <PageHeader
            title="Kelola & Semak Minit Mesyuarat"
            description="Urus jadual mesyuarat, panggil ahli, kemaskini status kehadiran korum, muat naik minit rasmi, dan simpan ketetapan usul biro pengurus PIBG."
          />
          <div className="flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-500 mt-1 uppercase tracking-wider">
            <span>Sekolah Semasa:</span>
            <span className="font-mono bg-slate-100 text-slate-700 font-bold px-1.5 py-0.5 rounded leading-none">
              {schoolId}
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-slate-600">{schoolName}</span>
          </div>
        </div>

        {/* Dynamic simulation controls panel */}
        <div className="bg-slate-100 p-2 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-2 self-start shrink-0 select-none">
          {/* Simulated role state switches */}
          <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
            <span className="text-[9px] font-bold text-slate-500 uppercase px-1">Ujian Peranan:</span>
            <button
              onClick={() => {
                setSimulatedRole("secretary_pibg");
                triggerToast("Peranan diubah: Setiausaha PIBG (Urus Takwim / Minit)");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                isSecretary ? "bg-blue-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-600"
              }`}
            >
              Setiausaha PIBG
            </button>
            <button
              onClick={() => {
                setSimulatedRole("principal");
                triggerToast("Peranan diubah: Guru Besar (Pemerhati / Pengesahan Minit)");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                !isSecretary ? "bg-amber-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-600"
              }`}
            >
              Guru Besar (GB)
            </button>
          </div>

          {/* Table view simulated presets */}
          <div className="flex gap-1 items-center">
            <button
              onClick={() => {
                setViewState("normal");
                triggerToast("Memaparkan senarai mesyuarat KPM.");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer ${viewState === "normal" ? "bg-slate-700 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Penuh
            </button>
            <button
              onClick={() => {
                setViewState("empty");
                triggerToast("Simulasi paparan kosong diaktifkan.");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer ${viewState === "empty" ? "bg-slate-700 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Kosong
            </button>
            <button
              onClick={() => {
                setViewState("loading");
                setTimeout(() => setViewState("normal"), 1500);
                triggerToast("Memuat turun draf mesyuarat dari Firestore...");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer ${viewState === "loading" ? "bg-slate-700 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Pulse
            </button>
          </div>

          <button
            onClick={handleResetSimState}
            title="Sifar Semula Data Ujian"
            className="p-1 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* CORE CONTENT BLOCK: Form OR List */}
      {showCreateForm || meetingToEdit ? (
        <MeetingForm
          initialMeeting={meetingToEdit}
          onSubmit={handleCreateOrUpdateMeeting}
          onCancel={() => {
            setShowCreateForm(false);
            setMeetingToEdit(null);
          }}
        />
      ) : (
        <div className="space-y-4">
          
          {/* SEARCH, CHIP FILTERS & ADD BUTTON HEADER */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-4 shadow-3xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
              <div className="flex-1 max-w-md">
                <SearchInput
                  value={search}
                  onChange={setSearch}
                  placeholder="Cari sidang mengikut nama, lokasi, atau Kod-ID..."
                  className="bg-slate-5"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Secretary-only creation widget */}
                {isSecretary ? (
                  <button
                    onClick={() => setShowCreateForm(true)}
                    className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold py-2 px-3.5 rounded-xl text-xs transition cursor-pointer shadow-3xs"
                  >
                    <Plus className="h-4 w-4" /> Rencana Mesyuarat Baru
                  </button>
                ) : (
                  <button
                    disabled
                    className="inline-flex items-center gap-1 bg-slate-100 text-slate-400 border border-slate-220 font-bold py-2 px-3.5 rounded-xl text-xs cursor-not-allowed opacity-60"
                    title="Akaun anda tidak mempunyai akses setiausaha untuk menambah takwim."
                  >
                    <Plus className="h-4 w-4" /> Rencana Mesyuarat Baru
                  </button>
                )}
              </div>
            </div>

            {/* QUICK FILTERS CHIPS */}
            <div className="flex flex-wrap items-center gap-6 pt-3 border-t border-slate-100 text-xs">
              
              {/* Filter Type */}
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-500 font-mono">Jenis Sidang:</span>
                <div className="flex gap-1 flex-wrap">
                  {(["All", "MAT", "AJK", "EGM"] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setTypeFilter(t)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition cursor-pointer ${
                        typeFilter === t
                          ? "bg-blue-50 text-blue-600 border border-blue-200"
                          : "bg-slate-50 hover:bg-slate-100 text-slate-650"
                      }`}
                    >
                      {t === "All" ? "Semua" : t}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-bold text-slate-500 font-mono">Status:</span>
                <div className="flex gap-1 flex-wrap">
                  {(["All", "Draf", "Panggilan", "Sedang_Berlangsung", "Draf_Minit", "Selesai"] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setStatusFilter(st)}
                      className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition cursor-pointer ${
                        statusFilter === st
                          ? "bg-slate-800 text-white"
                          : "bg-slate-50 hover:bg-slate-100 text-slate-650"
                      }`}
                    >
                      {st === "All" ? "Semua" : st === "Sedang_Berlangsung" ? "Berlangsung" : st.replace("_", " ")}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* MAIN RESULTS TABLE STATE SWITCH */}
          {viewState === "loading" ? (
            <div className="p-12 text-center text-slate-500 bg-white border border-slate-200 rounded-xl space-y-4 animate-pulse">
              <SlidersHorizontal className="h-8 w-8 text-slate-300 mx-auto animate-spin" />
              <p className="text-xs font-bold text-slate-450 uppercase font-mono">Menyelaras Rekod Mesyuarat KPM...</p>
            </div>
          ) : (
            <MeetingTable
              meetings={filteredMeetings}
              onViewDetails={(meet) => setSelectedMeeting(meet)}
              onEditMeeting={isSecretary ? (meet) => setMeetingToEdit(meet) : undefined}
              isSecretary={isSecretary}
            />
          )}

        </div>
      )}

      {/* -------------------------------------------------------------------------------- */}
      {/* DETAILED WORKSPACE DRAWER / MODAL DIALOG */}
      {/* -------------------------------------------------------------------------------- */}
      {selectedMeeting && (
        <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          {/* Backdrop Click */}
          <div className="absolute inset-0" onClick={() => setSelectedMeeting(null)} />

          <div className="relative bg-white h-full max-w-3xl w-full border-l border-slate-200 shadow-2xl rounded-l-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-250">
            
            {/* Drawer Header */}
            <div className="p-5 border-b border-slate-150 bg-slate-50/55 flex items-center justify-between shadow-2xs shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <Badge variant="blue">{selectedMeeting.type}</Badge>
                  <span className="font-mono text-[10px] text-slate-400 font-bold uppercase">Sesi-ID: {selectedMeeting.id}</span>
                </div>
                <h3 className="font-extrabold text-slate-950 text-sm md:text-base leading-tight">
                  {selectedMeeting.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMeeting(null)}
                className="p-1.5 hover:bg-slate-200 rounded-lg text-slate-450 hover:text-slate-800 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Workspace panel */}
            <div className="flex-1 overflow-y-auto p-5 space-y-6">
              
              {/* Parameters Summary Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2.5 text-xs text-slate-800 font-semibold">
                  <Calendar className="h-4.5 w-4.5 text-slate-400 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-450 block font-normal">Tarikh Sidang</span>
                    {selectedMeeting.date}
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2.5 text-xs text-slate-800 font-semibold">
                  <Clock className="h-4.5 w-4.5 text-slate-400 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-450 block font-normal">Sesi Masa</span>
                    {selectedMeeting.time}
                  </div>
                </div>

                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center gap-2.5 text-xs text-slate-800 font-semibold">
                  <MapPin className="h-4.5 w-4.5 text-slate-400 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-450 block font-normal">Lokasi / Tempat</span>
                    <span className="truncate block max-w-[130px]" title={selectedMeeting.venue}>
                      {selectedMeeting.venue}
                    </span>
                  </div>
                </div>
              </div>

              {/* Notice deployment detail */}
              <div className="p-3 bg-blue-50/70 border border-blue-105 rounded-xl text-xs text-blue-850 flex gap-2.5 items-start">
                <Send className="h-4.5 w-4.5 text-blue-600 shrink-0 mt-0.5" />
                <div className="space-y-0.5">
                  <h5 className="font-bold">Notis Panggilan Ahli PIBG</h5>
                  <p className="text-[10.5px] text-slate-650 leading-normal">
                    {selectedMeeting.noticeIssued
                      ? `Surat jemputan rasmi keahlian telah dipancarkan secara emel pada ${selectedMeeting.noticeDate || selectedMeeting.date}.`
                      : "Panggilan di bawah status draf. Setiausaha perlu mengesahkan surat panggilan ahli sebelum sidang bermula."}
                  </p>
                </div>
              </div>

              {/* Core Checklist agenda */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">Silibus Agenda Utama</h4>
                {selectedMeeting.agenda && selectedMeeting.agenda.length > 0 ? (
                  <ul className="divide-y divide-slate-100 bg-slate-50 rounded-xl border border-slate-200 p-3 text-xs text-slate-650 space-y-2 font-medium">
                    {selectedMeeting.agenda.map((ag, i) => (
                      <li key={i} className="flex items-start gap-2.5 pt-1.5 first:pt-0 pb-1.5 last:pb-0">
                        <span className="h-4.5 w-4.5 bg-blue-50 text-blue-600 font-mono font-bold text-[10px] rounded-full flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span>{ag}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-[11px] text-slate-400 italic">Tiada agenda khusus disenaraikan untuk sesi ini.</p>
                )}
              </div>

              {/* MANDATORY PART 1: Minutes Status Card */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">Tandatangan & Pengesahan Minit</h4>
                <MinutesStatusCard
                  meeting={selectedMeeting}
                  isSecretary={isSecretary}
                  onUploadMinutes={handleUploadMinutesAction}
                  onApproveMinutes={handleApproveMinutesAction}
                />
              </div>

              {/* MANDATORY PART 2: Attendance Table */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">Kehadiran Ahli Jawatankuasa</h4>
                <AttendanceTable
                  attendance={selectedMeeting.attendance}
                  isSecretary={isSecretary}
                  onUpdateStatus={handleUpdateAttendee}
                />
              </div>

              {/* MANDATORY PART 3: Proposal Listing */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">Log Ketetapan Usul & Resolusi</h4>
                <ProposalList
                  proposals={selectedMeeting.proposals}
                  isSecretary={isSecretary}
                  onAddProposal={handleAddProposal}
                  onRemoveProposal={handleRemoveProposal}
                />
              </div>

            </div>

            {/* Drawer Actions Footer */}
            <div className="p-4 border-t border-slate-150 bg-slate-50 flex items-center justify-end shrink-0">
              <button
                type="button"
                onClick={() => setSelectedMeeting(null)}
                className="py-2 px-5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-xl transition"
              >
                Selesai / Simpan
              </button>
            </div>

          </div>
        </div>
      )}

      {/* CONNECT TO FIRESTORE GUIDELINES DOCUMENT (FASA 7 REQUIREMENT) */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 mt-6 space-y-4 shadow-3xs text-xs text-slate-650 leading-relaxed">
        <div className="flex items-center gap-2 text-slate-800">
          <BookOpen className="h-5 w-5 text-blue-500 animate-pulse" />
          <h4 className="text-xs font-bold uppercase tracking-wider">Langkah Sambungan Setiausaha Ke Pengkalan Data Firestore</h4>
        </div>
        
        <p className="text-slate-550 leading-normal">
          Bagi memindahkan simulator di atas ke storan awan Firestore sebenar, gunakan corak rekabentuk sinkronisasi berikut:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <h5 className="font-bold text-slate-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              1. Struktur Siri Dokumen (Schema)
            </h5>
            <p className="text-[10.5px] text-slate-500 leading-normal">
              Simpan setiap rekod mesyuarat sebagai satu dokumen di bawah koleksi sekutu: <br />
              <code>/schools/&#123;schoolId&#125;/meetings/&#123;meetingId&#125;</code> <br />
              Ini mengelakkan isu percampuran data kelayakan antara sekolah yang berlainan kod KPM.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <h5 className="font-bold text-slate-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              2. Kriteria Hak Akses (Security Rules)
            </h5>
            <p className="text-[10.5px] text-slate-500 leading-normal">
              Gunakan fail kawalan <code>firestore.rules</code> bagi menyemat peraturan ini: <br />
              <code className="block bg-slate-100 p-1 rounded font-mono text-[9px] mt-1 text-red-700">
                allow write: if get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == &apos;secretary_pibg&apos;;
              </code>
            </p>
          </div>

        </div>
      </div>

    </div>
  );
};
