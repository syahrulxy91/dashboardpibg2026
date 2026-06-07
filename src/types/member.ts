export type MemberCategory = "Guru" | "Ibu Bapa" | "Masyarakat" | "NGO";

export type MemberStatus = "Aktif" | "Tidak Aktif" | "Digantung";

export interface Member {
  id: string; // ID Ahli
  name: string; // Nama Penuh
  category: MemberCategory; // Sektor Kategori
  email: string;
  phone: string;
  status: MemberStatus;
  role: string; // Jawatan Umum (e.g. Guru Penolong, Ibu Bapa Bekerja, Pesara)
  positionId?: string; // Menyambung ke Jawatankuasa jika menduduki jawatan
  joinedDate: string; // Tarikh Menyertai
}

export interface CommitteePosition {
  id: string;
  title: string; // Nama Jawatan (e.g. Yang Di-Pertua (YDP), Setiausaha, etc.)
  assignedMemberId?: string; // ID Ahli yang menjawat (jika ada)
  categoryRequired: MemberCategory; // Kategori yang wajib dipenuhi
  minCount: number; // Bilangan minimum jawatan ini
  status: "Dipenuhi" | "Kosong" | "Tidak_Patuh";
  description: string;
}

export interface CommitteeSummary {
  totalSeats: number;
  filledSeats: number;
  emptySeats: number;
  complianceRate: number; // Peratusan Kepatuhan
  isCompliant: boolean;
  parentBodyApprovalStatus: "Dipohon" | "Diluluskan" | "Tiada"; // Lulus JPW / PPD
}
