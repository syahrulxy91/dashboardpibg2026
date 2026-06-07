import {
  Transaction,
  AuditCheckpoint,
  AuditFinding,
  KabinetFile,
  ComplianceRequirement,
  ComplianceFlag
} from "../types/schoolDashboard";

// 1. Mock Transactions (including income and expenses)
export const mockTransactions: Transaction[] = [
  {
    id: "TXN-2026-001",
    date: "2026-05-01",
    desc: "Sumbangan Persatuan Ibu Bapa (PIBG) Penggal 1",
    category: "Sumbangan",
    amount: 14500.00,
    type: "masuk",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "RES-9821-01",
    status: "Lulus"
  },
  {
    id: "TXN-2026-002",
    date: "2026-05-10",
    desc: "Baucar Bayaran: Pembelian Sukan & Hadiah Kokurikulum JPN",
    category: "Sukan",
    amount: 3250.00,
    type: "keluar",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "VOUCHER-2026-44",
    status: "Lulus"
  },
  {
    id: "TXN-2026-003",
    date: "2026-05-18",
    desc: "Yuran Keahlian Kebajikan PIBG Sesi 2026",
    category: "Yuran",
    amount: 5800.00,
    type: "masuk",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "RES-9821-02",
    status: "Lulus"
  },
  {
    id: "TXN-2026-004",
    date: "2026-05-24",
    desc: "Penyelenggaraan Paip Tandas Sekolah & Tandas Guru",
    category: "Prasarana",
    amount: 1850.00,
    type: "keluar",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "VOUCHER-2026-45",
    status: "Lulus"
  },
  {
    id: "TXN-2026-005",
    date: "2026-06-01",
    desc: "Sumbangan Kebajikan Koperasi Guru & Kakitangan Gua Musang",
    category: "Sumbangan",
    amount: 2200.00,
    type: "masuk",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "RES-9821-03",
    status: "Lulus"
  },
  {
    id: "TXN-2026-006",
    date: "2026-06-03",
    desc: "Sumbangan Prihatin Syarikat Minyak Sawit Tempatan (CSR)",
    category: "Sumbangan",
    amount: 3500.00,
    type: "masuk",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "RES-9821-04",
    status: "Lulus"
  },
  {
    id: "TXN-2026-007",
    date: "2026-06-05",
    desc: "Baucar Bayaran: Makanan Jamuan Mesyuarat Agung PIBG Kelapan",
    category: "Sajian",
    amount: 1200.00,
    type: "keluar",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "VOUCHER-2026-46",
    status: "Lulus"
  },
  {
    id: "TXN-2026-008",
    date: "2026-06-06",
    desc: "Penyediaan LCD Projektor Kelas Tahun 6 Ibnu Sina",
    category: "Prasarana",
    amount: 2450.00,
    type: "keluar",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "VOUCHER-2026-47",
    status: "Belum Ditandatangani"
  },
  {
    id: "TXN-2026-009",
    date: "2026-06-07",
    desc: "Insentif Juara Pertandingan Bahas Ala Parlimen Peringkat Daerah",
    category: "Kurikulum",
    amount: 500.00,
    type: "keluar",
    schoolId: "WBA0021",
    recordedBy: "Zailan bin Sidek (Bendahari)",
    referenceNo: "VOUCHER-2026-48",
    status: "Draf"
  }
];

// 2. Mock Audit Checkpoints
export const mockAuditCheckpoints: AuditCheckpoint[] = [
  {
    id: "AUD-CP-001",
    title: "Verifikasi Buku Tunai Jawatankuasa",
    desc: "Semakan baki awalan, buku tunai mengikut tarikh urus niaga, dan padanan resit penerimaan sumbangan fizikal.",
    status: "Lulus Audit",
    color: "success",
    auditor: "Encik Ramlan bin Kasim (Juruaudit 1)",
    schoolId: "WBA0021",
    dateChecked: "2026-05-15"
  },
  {
    id: "AUD-CP-002",
    title: "Pemeriksaan Fizikal Harta & Alatan Biro",
    desc: "Pemeriksaan fizikal inventori stor sukan dan peralatan dewan sekolah yang dibeli menggunakan dana PIBG.",
    status: "Berjaya Semak",
    color: "success",
    auditor: "Puan Rosnah binti Isa (Auditor Ibu Bapa)",
    schoolId: "WBA0021",
    dateChecked: "2026-05-20"
  },
  {
    id: "AUD-CP-003",
    title: "Kecukupan Korum & Rekod Kehadiran Mesyuarat",
    desc: "Memastikan sekurang-kurangnya kuorum minimum tahunan (1/3 kehadiran ahli berdaftar) dipenuhi dalam Mesyuarat Agung PIBG.",
    status: "Peringatan",
    color: "warning",
    auditor: "PPD Sektor Pentadbiran Swasta",
    schoolId: "WBA0021",
    dateChecked: "2026-05-28"
  },
  {
    id: "AUD-CP-004",
    title: "Penyerahan Laporan Suku Pertama ke Portal Pihak Berkuasa",
    desc: "Muat naik fail PDF minit mesyuarat jawatankuasa ke kabinet simpanan Portal PIBG Gua Musang digital pusat.",
    status: "Belum Mula",
    color: "danger",
    auditor: "- Belum Ditentukan -",
    schoolId: "WBA0021"
  }
];

// 3. Mock Audit Findings
export const mockAuditFindings: AuditFinding[] = [
  {
    id: "FND-001",
    reference: "AUD-2026-F1",
    issue: "Terdapat perbelanjaan RM 1,850 bagi pemeliharaan paip dewan tanpa lampiran invois asal pembekal.",
    severity: "Tinggi",
    status: "Dalam Tindakan",
    category: "Buku Tunai",
    recommendation: "Pihak bendahari perlu memohon salinan invois asal (certified true copy) dari Kontraktor Setia Jaya.",
    dueDate: "2026-06-15",
    schoolId: "WBA0021"
  },
  {
    id: "FND-002",
    reference: "AUD-2026-F2",
    issue: "Sumbangan CSR bernilai RM 3,500 tidak diklasifikasikan ke dalam tabung amanah kebajikan khas mengikut pekeliling SPI 4/2023.",
    severity: "Sederhana",
    status: "Selesai",
    category: "Kewangan",
    recommendation: "Lakukan pelarasan jurnal pemindahan baki ke akaun amanah pembangunan fizikal sekolah.",
    dueDate: "2026-06-20",
    schoolId: "WBA0021"
  },
  {
    id: "FND-003",
    reference: "AUD-2026-F3",
    issue: "Draf Notis Mesyuarat Jawatankuasa ke-3 dihantar kurang dari tempoh mandate minimum 14 hari pekeliling.",
    severity: "Rendah",
    status: "Belum Mula",
    category: "Notis",
    recommendation: "Pastikan setiausaha kerja menggunakan jadual automatik template bermandat sistem untuk sesi mesyuarat hadapan.",
    dueDate: "2026-07-01",
    schoolId: "WBA0021"
  }
];

// 4. Mock Kabinet Files
export const mockKabinetFiles: KabinetFile[] = [
  {
    id: "FIL-001",
    name: "Minit_Mesyuarat_Agung_PIBG_WBA0021_2025.pdf",
    size: "1.4 MB",
    type: "PDF",
    folder: "Minit & Agenda Mesyuarat",
    schoolId: "WBA0021",
    uploadedAt: "2026-04-10",
    downloadUrl: "#",
    uploadedBy: "Farhana binti Radzi (Setiausaha)"
  },
  {
    id: "FIL-002",
    name: "Penyata_Bank_Maybank_Mei_2026.pdf",
    size: "820 KB",
    type: "PDF",
    folder: "Penyata Resit Kewangan",
    schoolId: "WBA0021",
    uploadedAt: "2026-06-02",
    downloadUrl: "#",
    uploadedBy: "Zailan bin Sidek (Bendahari)"
  },
  {
    id: "FIL-003",
    name: "Sumbangan_CSR_MinyakSawit_April.xlsx",
    size: "2.1 MB",
    type: "XLSX",
    folder: "Penyata Resit Kewangan",
    schoolId: "WBA0021",
    uploadedAt: "2026-06-04",
    downloadUrl: "#",
    uploadedBy: "Zailan bin Sidek (Bendahari)"
  },
  {
    id: "FIL-004",
    name: "Surat_Lantikan_AJK_Eksekutif_25_26.pdf",
    size: "940 KB",
    type: "PDF",
    folder: "Surat Lantikan Jawatankuasa",
    schoolId: "WBA0021",
    uploadedAt: "2026-02-12",
    downloadUrl: "#",
    uploadedBy: "Sektor Pendidikan Daerah"
  },
  {
    id: "FIL-005",
    name: "Garis_Panduan_Program_Kebajikan_Ramadhan.docx",
    size: "450 KB",
    type: "DOCX",
    folder: "Minit & Agenda Mesyuarat",
    schoolId: "WBA0021",
    uploadedAt: "2026-03-22",
    downloadUrl: "#",
    uploadedBy: "Farhana binti Radzi (Setiausaha)"
  },
  {
    id: "FIL-006",
    name: "Logo_Sekolah_Resolusi_Tinggi_WBA0021.png",
    size: "1.2 MB",
    type: "PNG",
    folder: "Profil & Lencana Sekolah",
    schoolId: "WBA0021",
    uploadedAt: "2026-01-15",
    downloadUrl: "#",
    uploadedBy: "Admin Portal"
  }
];

// 5. Mock Compliance Requirements
export const mockComplianceRequirements: ComplianceRequirement[] = [
  {
    id: "REQ-001",
    target: "Mesyuarat Agung PIBG Diadakan Tahunan",
    quota: "Paling kurang sekali setahun (Sebelum 31 Mac)",
    state: "Dijalankan secara sah pada 12 Mac 2026",
    status: "Patuh",
    color: "success",
    schoolId: "WBA0021"
  },
  {
    id: "REQ-002",
    target: "Mesyuarat Jawatankuasa Kerja Kebajikan",
    quota: "Minima 3 kali setahun mengikut perlembagaan",
    state: "Ditemui 2 kali berkuorum selesai (Kekurangan 1 kali)",
    status: "Dalam Proses",
    color: "warning",
    schoolId: "WBA0021"
  },
  {
    id: "REQ-003",
    target: "Laporan Verifikasi Juruaudit Dilampirkan",
    quota: "Sertakan PDF audit bertandatangan ke draf",
    state: "Buku tunai & resit diluluskan juruaudit dalaman",
    status: "Patuh",
    color: "success",
    schoolId: "WBA0021"
  },
  {
    id: "REQ-004",
    target: "Muat Naik Fail Notis Panggilan Kebajikan",
    quota: "Notis diedarkan di papan maya 14 hari awal",
    state: "Tiada rekod notis diunggah bagi Sidang Jawatankuasa ke-3",
    status: "Tindakan Pentadbir",
    color: "danger",
    schoolId: "WBA0021"
  }
];

// 6. Mock Compliance Flags (Isu/Teguran)
export const mockComplianceFlags: ComplianceFlag[] = [
  {
    id: "FLG-001",
    code: "REG-ISU-41",
    description: "Kegagalan melampirkan resit rujukan sah bagi baucar bayaran no. VOUCHER-2026-45 di kabinet digital.",
    severity: "Amaran",
    status: "Tindakan",
    section: "Kewangan",
    schoolId: "WBA0021"
  },
  {
    id: "FLG-002",
    code: "REG-ISU-18",
    description: "Tempoh pemberitahuan agenda mesyuarat ajk ke-3 dikesan kurang dari mandatory 14 hari hebahan am.",
    severity: "Rendah",
    status: "Disemak",
    section: "Mesyuarat",
    schoolId: "WBA0021"
  },
  {
    id: "FLG-003",
    code: "REG-ISU-05",
    description: "Belum mengemaskini maklumat pengesahan profil peribadi AJK terkini bagi setahun berkuasa.",
    severity: "Amaran",
    status: "Selesai",
    section: "Tadbir Urus",
    resolvedAt: "2026-06-01",
    schoolId: "WBA0021"
  },
  {
    id: "FLG-004",
    code: "REG-ISU-99",
    description: "Dana persekutuan kebajikan tidak dikreditkan sepenuhnya ke dalam ledger sumbangan amanah khusus mengikut Garis Panduan KPM.",
    severity: "Bahaya",
    status: "Tindakan",
    section: "Kebajikan",
    schoolId: "WBA0021"
  }
];
