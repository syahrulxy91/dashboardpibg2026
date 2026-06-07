import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { MemberTable } from "../../components/school/members/MemberTable";
import { MemberForm } from "../../components/school/members/MemberForm";
import { MemberFilterBar } from "../../components/school/members/MemberFilterBar";
import { INITIAL_MEMBERS, COMMITTEE_POSITION_MAP } from "../../data/mockMembers";
import { Member, MemberCategory, MemberStatus } from "../../types/member";
import { 
  Users, 
  UserPlus, 
  FileDown, 
  CheckCircle2, 
  RotateCcw, 
  HelpCircle, 
  ShieldAlert, 
  Info, 
  BookOpen, 
  X
} from "lucide-react";

const SCHOOLS_NAMES_MAP: Record<string, string> = {
  WBA0021: "SK Taman Melati",
  WBA0022: "SK Setiawangsa",
  WBA0023: "SK Bukit Damansara",
};

export const MembersPage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId?: string }>();
  const schoolName = SCHOOLS_NAMES_MAP[schoolId] || "Sekolah Berdaftar KPM";

  // State Management
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<"All" | MemberCategory>("All");
  const [statusFilter, setStatusFilter] = useState<"All" | MemberStatus>("All");

  // Interaction triggers
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  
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

  // Filters Logic
  const filteredMembers = viewState === "empty" ? [] : members.filter((member) => {
    const matchSearch = 
      member.name.toLowerCase().includes(search.toLowerCase()) || 
      member.id.toLowerCase().includes(search.toLowerCase()) || 
      member.phone.toLowerCase().includes(search.toLowerCase()) ||
      member.email.toLowerCase().includes(search.toLowerCase());

    const matchCategory = categoryFilter === "All" || member.category === categoryFilter;
    const matchStatus = statusFilter === "All" || member.status === statusFilter;

    return matchSearch && matchCategory && matchStatus;
  });

  // CRUD Handler - Register or Update
  const handleFormSubmit = (formData: Omit<Member, "id" | "joinedDate">) => {
    if (editingMember) {
      // Update Mode
      setMembers((prev) => 
        prev.map((m) => 
          m.id === editingMember.id 
            ? { ...m, ...formData } 
            : m
        )
      );
      triggerToast(`Profil ahli '${formData.name}' berjaya dikemaskini.`);
      setEditingMember(null);
    } else {
      // Create Mode
      const newId = `AHLI-026-0${members.length + 1}`;
      const newMember: Member = {
        id: newId,
        joinedDate: new Date().toISOString().split("T")[0],
        ...formData,
      };
      setMembers((prev) => [newMember, ...prev]);
      triggerToast(`Ahli baru '${formData.name}' berjaya didaftarkan di dalam rekod.`);
      setShowCreateForm(false);
    }
  };

  // Delete Handler
  const handleDeleteMember = (memberId: string) => {
    const targetMember = members.find((m) => m.id === memberId);
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
    triggerToast(`Keahlian ${targetMember?.name || memberId} telah digugurkan.`);
  };

  // CSV Import Simulation Handler
  const handleCSVImport = () => {
    const importedSample: Member[] = [
      {
        id: `AHLI-026-0${members.length + 1}`,
        name: "Omar bin Mokhtar",
        category: "Ibu Bapa",
        email: "omar.mokhtar@gmail.com",
        phone: "+60 19-887 2341",
        status: "Aktif",
        role: "Juruterbang Awam (Ibu Bapa)",
        joinedDate: new Date().toISOString().split("T")[0],
      },
      {
        id: `AHLI-026-0${members.length + 2}`,
        name: "Cikgu Roselina binti Ahmad",
        category: "Guru",
        email: "roselina.ahmad@melati.edu.my",
        phone: "+60 12-776 2233",
        status: "Aktif",
        role: "Penyelaras Pra-U (Guru)",
        joinedDate: new Date().toISOString().split("T")[0],
      },
    ];

    setMembers((prev) => [...prev, ...importedSample]);
    triggerToast("Dua (2) orang profil ahli berjaya diimport dari fail Excel / CSV.");
  };

  // Export Simulation Handler
  const handleCSVExport = () => {
    const fileHeaders = "ID Ahli,Nama,Kategori Sektor,Emel,Telefon,Jawatan Umum,Status\n";
    const fileRows = filteredMembers
      .map((m) => `"${m.id}","${m.name}","${m.category}","${m.email}","${m.phone}","${m.role}","${m.status}"`)
      .join("\n");
    const blobString = fileHeaders + fileRows;
    
    // Simulate File Download
    triggerToast(`Mengeksport ${filteredMembers.length} rekod berdaftar ke spreadsheet CSV.`);
    console.log("Exported CSV Payload:\n", blobString);
  };

  const handleResetSimState = () => {
    setMembers(INITIAL_MEMBERS);
    setSearch("");
    setCategoryFilter("All");
    setStatusFilter("All");
    setShowCreateForm(false);
    setEditingMember(null);
    setViewState("normal");
    setSuccessToast(null);
    triggerToast("Siri simulator keahlian berjaya disifar semula.");
  };

  return (
    <div className="space-y-6" id="members-page-main">
      {/* Simulation Feedback Alert Card / Toast */}
      {successToast && (
        <div className="fixed bottom-6 right-6 z-50 p-4 bg-emerald-600 border border-emerald-500 rounded-2xl shadow-xl flex items-center gap-3 text-white text-xs font-semibold animate-in fade-in slide-in-from-bottom-5 duration-200">
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-200 animate-bounce" />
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
            title="Daftar Maklumat Ahli Sekolah"
            description="Kelola senarai keahlian menyeluruh merangkumi guru, staf akademik, ibu bapa, wakil komuniti serta ahli parlimen NGO yang bersekutu dengan jawatankuasa sekolah."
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

        {/* Action and Role Shift Controls */}
        <div className="bg-slate-100 p-2 border border-slate-200 rounded-2xl flex flex-wrap items-center gap-2 self-start shrink-0 select-none">
          <div className="flex items-center gap-1 border-r border-slate-200 pr-2">
            <span className="text-[9px] font-bold text-slate-500 uppercase px-1">Ujian Akses:</span>
            <button
              onClick={() => {
                setSimulatedRole("secretary_pibg");
                triggerToast("Peranan diubah: Setiausaha PIBG (Kuasa Suntingan Penuh)");
              }}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
                isSecretary ? "bg-blue-600 text-white shadow-xs" : "bg-white hover:bg-slate-50 text-slate-600"
              }`}
            >
              Setiausaha PIBG
            </button>
            <button
              onClick={() => {
                setSimulatedRole("principal");
                triggerToast("Peranan diubah: Guru Besar (Akses Membaca Sahaja)");
              }}
              className={`px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all cursor-pointer ${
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
                triggerToast("Memaparkan maklumat penuh ahli berdaftar.");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer ${viewState === "normal" ? "bg-slate-700 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Penuh
            </button>
            <button
              onClick={() => {
                setViewState("empty");
                triggerToast("Simulasi senarai kosong dwi-interaktif diaktifkan.");
              }}
              className={`px-2 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer ${viewState === "empty" ? "bg-slate-700 text-white" : "bg-white text-slate-600 hover:bg-slate-50"}`}
            >
              Kosong
            </button>
          </div>

          <button
            onClick={handleResetSimState}
            title="Sifar Semula State"
            className="p-1 text-slate-400 hover:text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* CORE WORKSPACE VIEW */}
      {showCreateForm || editingMember ? (
        <MemberForm
          initialMember={editingMember}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowCreateForm(false);
            setEditingMember(null);
          }}
        />
      ) : (
        <div className="space-y-4">
          {/* Members filters bar with Import & Export controls */}
          <MemberFilterBar
            search={search}
            onSearchChange={setSearch}
            categoryFilter={categoryFilter}
            onCategoryFilterChange={setCategoryFilter}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            onImportClick={isSecretary ? handleCSVImport : () => triggerToast("Ralat: Hanya Setiausaha boleh melakukan import fail.")}
            onExportClick={handleCSVExport}
            onResetFilters={() => {
              setSearch("");
              setCategoryFilter("All");
              setStatusFilter("All");
            }}
            totalCount={members.length}
            filteredCount={filteredMembers.length}
          />

          {/* Quick Action - Register member shortcut */}
          {isSecretary && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowCreateForm(true)}
                className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-500 hover:scale-98 active:scale-95 text-white font-bold py-2 px-3.5 rounded-xl text-xs transition cursor-pointer shadow-3xs"
              >
                <UserPlus className="h-4 w-4 shrink-0" />
                Daftar Profil Ahli Baru
              </button>
            </div>
          )}

          {/* Members Table */}
          {viewState === "loading" ? (
            <div className="p-12 text-center text-slate-500 bg-white border border-slate-200 rounded-xl space-y-3 animate-pulse">
              <RotateCcw className="h-8 w-8 text-slate-300 mx-auto animate-spin" />
              <p className="text-xs font-bold text-slate-400 uppercase font-mono tracking-wider">Menyusun Direktori Keahlian...</p>
            </div>
          ) : (
            <MemberTable
              members={filteredMembers}
              onEditMember={isSecretary ? (m) => setEditingMember(m) : (m) => triggerToast(`Ralat: Akaun pemerhati dilarang menyunting ahli ${m.name}.`)}
              onDeleteMember={isSecretary ? handleDeleteMember : (id) => triggerToast(`Ralat: Kuasa terhad untuk menghapuskan ${id}.`)}
              committeePositionMap={COMMITTEE_POSITION_MAP}
            />
          )}
        </div>
      )}

      {/* CLOUD FIRESTORE SYNCHRONIZATION BLUEPRINT */}
      <div className="p-5 bg-white rounded-xl border border-slate-200 mt-6 space-y-4 shadow-3xs text-xs text-slate-650 leading-relaxed">
        <div className="flex items-center gap-2 text-slate-800">
          <BookOpen className="h-5 w-5 text-blue-500 animate-pulse" />
          <h4 className="text-xs font-bold uppercase tracking-wider">Pelan Penyambungan Koleksi Ahli Ke Fail Cloud Firestore</h4>
        </div>

        <p className="text-slate-550 leading-normal">
          Bagi menggantikan simulator bertipe data mock ini kepada modul kekal, jalankan tatatertib penyimpanan seperti berikut:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <h5 className="font-bold text-slate-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              1. Lokasi Dokumen Keahlian
            </h5>
            <p className="text-[10.5px] text-slate-500 leading-normal">
              Simpan profil ahli sekolah di bawah landasan dokumen: <br />
              <code>/schools/&#123;schoolId&#125;/members/&#123;memberId&#125;</code> <br />
              Corak dwi-kriteria ini memudahkan tapisan mengikut Kod KPM sekolah dan mengasingkan kedaulatan data pelajar.
            </p>
          </div>

          <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
            <h5 className="font-bold text-slate-800 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-blue-500" />
              2. Kriteria Menjemput Kelulusan (Batch Import)
            </h5>
            <p className="text-[10.5px] text-slate-500 leading-normal">
              Gunakan <code>writeBatch()</code> dari Firebase SDK semasa melaksanakan import CSV secara pukal bagi menjimatkan kos penggunaan API kuota Firestore (Read/Write quota saving).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
