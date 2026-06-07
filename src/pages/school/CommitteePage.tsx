import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { CommitteeSummaryCard } from "../../components/school/committee/CommitteeSummaryCard";
import { PositionAssignmentTable } from "../../components/school/committee/PositionAssignmentTable";
import { CompositionCheckPanel } from "../../components/school/committee/CompositionCheckPanel";
import { INITIAL_MEMBERS, INITIAL_POSITIONS, COMMITTEE_POSITION_MAP } from "../../data/mockMembers";
import { Member, CommitteePosition, CommitteeSummary } from "../../types/member";
import { 
  Building2, 
  Award, 
  CheckCircle, 
  RotateCcw, 
  BookOpen, 
  X, 
  Plus, 
  Bookmark, 
  Info,
  ShieldCheck,
  UserCheck
} from "lucide-react";

const SCHOOLS_NAMES_MAP: Record<string, string> = {
  WBA0021: "SK Taman Melati",
  WBA0022: "SK Setiawangsa",
  WBA0023: "SK Bukit Damansara",
};

export const CommitteePage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId?: string }>();
  const schoolName = SCHOOLS_NAMES_MAP[schoolId] || "Sekolah Berdaftar KPM";

  // Core Jawatankuasa States
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [positions, setPositions] = useState<CommitteePosition[]>(INITIAL_POSITIONS);
  const [approvalStatus, setApprovalStatus] = useState<CommitteeSummary["parentBodyApprovalStatus"]>("Tiada");

  // Interaction & Simulation State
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
  // COMPLIANCE & RATIO CALCULATOR ENGINE
  // --------------------------------------------------------------------------------
  // Calculate compliance score precisely over 6 criteria
  const calculateComplianceMetrics = () => {
    let passedChecksCount = 0;

    // 1. Is YDP filled by Ibu Bapa?
    const ydp = positions.find((p) => p.id === "ydp");
    const ydpM = ydp ? members.find((m) => m.id === ydp.assignedMemberId) : null;
    const ydpOk = ydpM?.category === "Ibu Bapa";
    if (ydpOk) passedChecksCount++;

    // 2. Is NYDP filled by Ibu Bapa?
    const nydp = positions.find((p) => p.id === "nydp");
    const nydpM = nydp ? members.find((m) => m.id === nydp.assignedMemberId) : null;
    const nydpOk = nydpM?.category === "Ibu Bapa";
    if (nydpOk) passedChecksCount++;

    // 3. Is Setiausaha filled by Guru?
    const su = positions.find((p) => p.id === "su");
    const suM = su ? members.find((m) => m.id === su.assignedMemberId) : null;
    const suOk = suM?.category === "Guru";
    if (suOk) passedChecksCount++;

    // 4. Is Bendahari filled by Guru?
    const ben = positions.find((p) => p.id === "ben");
    const benM = ben ? members.find((m) => m.id === ben.assignedMemberId) : null;
    const benOk = benM?.category === "Guru";
    if (benOk) passedChecksCount++;

    // 5. Ratio check
    const assignedMemberIds = positions.map((p) => p.assignedMemberId).filter(Boolean) as string[];
    const assignedMembersList = members.filter((m) => assignedMemberIds.includes(m.id));
    const parentCount = assignedMembersList.filter((m) => m.category === "Ibu Bapa" || m.category === "Masyarakat" || m.category === "NGO").length;
    const teacherCount = assignedMembersList.filter((m) => m.category === "Guru").length;
    const ratioOk = parentCount > teacherCount;
    if (ratioOk) passedChecksCount++;

    // 6. Auditors
    const aud1 = positions.find((p) => p.id === "aud1");
    const aud2 = positions.find((p) => p.id === "aud2");
    const aud1M = aud1 ? members.find((m) => m.id === aud1.assignedMemberId) : null;
    const aud2M = aud2 ? members.find((m) => m.id === aud2.assignedMemberId) : null;
    const auditorsOk = !!aud1M && !!aud2M && (
      (aud1M.category === "Guru" && aud2M.category === "Ibu Bapa") ||
      (aud1M.category === "Ibu Bapa" && aud2M.category === "Guru")
    );
    if (auditorsOk) passedChecksCount++;

    // Filled vs total seats
    const totalSeats = positions.length;
    const filledSeats = positions.filter((p) => p.assignedMemberId).length;
    const emptySeats = totalSeats - filledSeats;

    const complianceRate = Math.round((passedChecksCount / 6) * 100);
    const isCompliant = passedChecksCount === 6;

    return {
      totalSeats,
      filledSeats,
      emptySeats,
      complianceRate,
      isCompliant,
    };
  };

  const metrics = calculateComplianceMetrics();

  const committeeSummaryPayload: CommitteeSummary = {
    totalSeats: metrics.totalSeats,
    filledSeats: metrics.filledSeats,
    emptySeats: metrics.emptySeats,
    complianceRate: metrics.complianceRate,
    isCompliant: metrics.isCompliant,
    parentBodyApprovalStatus: approvalStatus,
  };

  // --------------------------------------------------------------------------------
  // CORE EVENT HANDLERS
  // --------------------------------------------------------------------------------
  // Swapping / Assigning members to designated roles (Two-way cross-linking)
  const handleAssignMemberToPosition = (positionId: string, memberId: string | "" | null) => {
    // 1. Update Positions Array
    setPositions((prevPositions) =>
      prevPositions.map((pos) => {
        if (pos.id === positionId) {
          return {
            ...pos,
            assignedMemberId: memberId || undefined,
            status: memberId ? "Dipenuhi" : "Kosong",
          };
        }
        // If assigning someone to this role, we must vacate them from any other role they previously held!
        if (memberId && pos.assignedMemberId === memberId && pos.id !== positionId) {
          return {
            ...pos,
            assignedMemberId: undefined,
            status: "Kosong" as const,
          };
        }
        return pos;
      })
    );

    // 2. Update Members Array with new position association
    setMembers((prevMembers) =>
      prevMembers.map((memb) => {
        // If this is the newly assigned member
        if (memberId && memb.id === memberId) {
          return { ...memb, positionId };
        }
        // If this member previously held this position, vacate them
        if (memb.positionId === positionId && memb.id !== memberId) {
          const { positionId: oldPos, ...rest } = memb;
          return { ...rest } as Member;
        }
        return memb;
      })
    );

    // Feedback
    if (memberId) {
      const mbName = members.find((m) => m.id === memberId)?.name || "Ahli";
      const posTitle = positions.find((p) => p.id === positionId)?.title || "Jawatan";
      triggerToast(`Tahniah! '${mbName}' berjaya dilantik sebagai '${posTitle}'.`);
    } else {
      triggerToast("Jawatan berjaya dikosongkan.");
    }
  };

  // Submit request to KPM / District PPD for approval
  const handlePPDSubmit = () => {
    setApprovalStatus("Dipohon");
    triggerToast("Permohonan penubuhan & senarai AJK dihantar terus ke portal JPW/PPD. Sila tunggu maklum balas.");
    
    // Simulate auto approval in 5 seconds
    setTimeout(() => {
      setApprovalStatus("Diluluskan");
      triggerToast("Kelulusan PPD: Jabatan Pendidikan Negeri bersetuju meluluskan komposisi Jawatankuasa Sekolah!");
    }, 6000);
  };

  // Populate suggestion in a blank state
  const handleAutoPopulateAction = () => {
    setPositions(INITIAL_POSITIONS);
    setMembers(INITIAL_MEMBERS);
    setViewState("normal");
    triggerToast("Auto-Rencana: Barisan pemuafakatan PIBG diisi semula secara automatik.");
  };

  const handleResetSimState = () => {
    setPositions(INITIAL_POSITIONS);
    setMembers(INITIAL_MEMBERS);
    setApprovalStatus("Tiada");
    setViewState("normal");
    setSuccessToast(null);
    triggerToast("Simulator berjaya diset semula kepada keadaan asal.");
  };

  return (
    <div className="space-y-6" id="committee-page-main">
      {/* Dynamic Success Notification Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 bg-emerald-600 border border-emerald-500 rounded-2xl shadow-xl flex items-center gap-3 text-white text-xs font-semibold animate-in fade-in slide-in-from-bottom-5 duration-200">
          <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-200" />
          <span>{successToast}</span>
          <button
            type="button"
            onClick={() => setSuccessToast(null)}
            className="p-1 text-emerald-200 hover:text-white rounded-lg transition font-extrabold cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* TOP HEADER & TITLE ACTIONS */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <PageHeader
            title="Carta & Ahli Jawatankuasa"
            description="Pantau, tugaskan, dan audit komposisi ahli jawatankuasa induk (AJK PIBG) bagi memenuhi kuorum perlembagaan demi memperolehi sijil pelantikan Jabatan Pendidikan Negeri (JPN)."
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
        <div className="bg-slate-100 p-2 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-2 self-start shrink-0 select-none animate-in fade-in duration-200">
          <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
            <span className="text-[9px] font-bold text-slate-500 uppercase px-1">Ujian Akses:</span>
            <button
              onClick={() => {
                setSimulatedRole("secretary_pibg");
                triggerToast("Peranan diubah: Setiausaha PIBG (Boleh Lantik AJK)");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                isSecretary ? "bg-indigo-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-600"
              }`}
            >
              Setiausaha PIBG
            </button>
            <button
              onClick={() => {
                setSimulatedRole("principal");
                triggerToast("Peranan diubah: Guru Besar (Pemerhati / Pemeriksa Pematuhan)");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                !isSecretary ? "bg-amber-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-600"
              }`}
            >
              Guru Besar
            </button>
          </div>

          <div className="flex gap-1 items-center">
            <button
              onClick={() => {
                setViewState("normal");
                setPositions(INITIAL_POSITIONS);
                triggerToast("Memaparkan barisan penuh AJK.");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer ${viewState === "normal" ? "bg-slate-700 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Lengkap
            </button>
            <button
              onClick={() => {
                setViewState("empty");
                // Clear all assignments for simulation empty state
                setPositions((prev) => prev.map((p) => ({ ...p, assignedMemberId: undefined, status: "Kosong" })));
                triggerToast("Simulasi Lembaga Kosong (Kekosongan Sampingan) diaktifkan.");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer ${viewState === "empty" ? "bg-slate-700 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Kosong
            </button>
          </div>

          <button
            onClick={handleResetSimState}
            title="Sifar Semula Data"
            className="p-1 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* 3. Empty State recovery or loading state */}
      {viewState === "empty" && positions.every((p) => !p.assignedMemberId) ? (
        <div className="bg-white p-12 text-center rounded-2xl border border-dashed border-slate-350 space-y-4 max-w-xl mx-auto shadow-2xs" id="empty-committee-actions">
          <UserCheck className="h-12 w-12 text-indigo-500 mx-auto animate-bounce" />
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-tight">Barisan Jawatankuasa Masih Kosong</h3>
          <p className="text-xs text-slate-650 max-w-sm mx-auto leading-normal">
            Tiada profil ahli yang disandarkan kepada mana-mana jawatankuasa (YDP PIBG, NYDP, Setiausaha, Bendahari) buat masa sekarang. Peratus kepatuhan konstitusi adalah 0%.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={handleAutoPopulateAction}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-xs cursor-pointer transition active:scale-95"
            >
              <Plus className="h-4 w-4" />
              Lantik Komposisi Cadangan (Auto-Fill)
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* MANDATORY KOMPONEN 1: CommitteeSummaryCard */}
          <CommitteeSummaryCard
            summary={committeeSummaryPayload}
            onApplyApproval={handlePPDSubmit}
            isSecretary={isSecretary}
          />

          {/* Grid Layout splits page in two columns on large screens: Checklist checklist on left/right, and Table on other side */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 pt-2">
            
            {/* MANDATORY KOMPONEN 2: PositionAssignmentTable */}
            <div className="xl:col-span-2 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Award className="h-4.5 w-4.5 text-indigo-550" />
                  Senarai Penjadualan &amp; Penyandangan Kerusi Jawatankuasa KPM
                </h3>
                <span className="text-[10.5px] font-medium text-slate-500 font-sans">Sesi Akademik 2025/2026</span>
              </div>
              
              <PositionAssignmentTable
                positions={positions}
                members={members}
                onAssignMember={handleAssignMemberToPosition}
                isSecretary={isSecretary}
              />
            </div>

            {/* MANDATORY KOMPONEN 3: CompositionCheckPanel */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                Audit Pematuhan Automatik
              </h3>
              <CompositionCheckPanel
                positions={positions}
                members={members}
              />
            </div>

          </div>
        </div>
      )}

      {/* CLOUD FIRESTORE INTEGRATION GUIDE FOR COMMITTEE ASSIGNMENTS */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 mt-6 space-y-4 shadow-3xs text-xs text-slate-650 leading-relaxed">
        <div className="flex items-center gap-2 text-slate-800">
          <BookOpen className="h-5 w-5 text-blue-500 animate-pulse" />
          <h4 className="text-xs font-bold uppercase tracking-wider">Tatacara Pemetaan Penyandangan Jawatankuasa Ke Firestore</h4>
        </div>

        <p className="text-slate-550 leading-normal">
          Bagi memastikan integrasi penyandangan jawatankuasa sentiasa sinkronus demi mengelakkan perselisihan data (data race condition), reka bentuk storan awan Firestore perlulah berasaskan tatatertib dwi-arah berikut:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <h5 className="font-bold text-slate-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              1. Penyelarasan Transaksi (Firestore Transactions)
            </h5>
            <p className="text-[10.5px] text-slate-500 leading-normal">
              Gunakan fungsi SDK <code>runTransaction()</code> semasa menukar lantikan jawatan. Dalam satu transaksi, lakukan operasi ini serentak: <br />
              - Kosongkan jawatan lama pada ahli yang diganti.<br />
              - Tulis <code>assignedMemberId</code> pada jawatan dalam koleksi <code>/committeePositions/&#123;id&#125;</code>.<br />
              - Tulis <code>positionId</code> baharu pada fail koleksi <code>/members/&#123;id&#125;</code>.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <h5 className="font-bold text-slate-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              2. Keselesaan Perolehan Status JPW (Status Sync)
            </h5>
            <p className="text-[10.5px] text-slate-500 leading-normal">
              Kemukakan dokumen perlembagaan jawatankuasa kepada koleksi induk: <br />
              <code>/schools/&#123;schoolId&#125;/pibgConstitutionApproval</code> <br />
              Ini membolehkan pentadbir PPD (Pegawai Perhubungan) menukar status pelantikan dengan lesen menulis (write-access) dari panel penyelarasan agensi luar mereka sendiri.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
