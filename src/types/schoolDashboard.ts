/**
 * Type definitions for School Dashboard elements (Finance, Audit, Documents, Compliance)
 * modeled after typical Firestore schemas.
 */

// 1. Finance Types
export interface Transaction {
  id: string;
  date: string;
  desc: string;
  category: "Sumbangan" | "Sukan" | "Yuran" | "Kebajikan" | "Prasarana" | "Sajian" | "Kurikulum" | "Lain-lain";
  amount: number;
  type: "masuk" | "keluar";
  schoolId: string;
  recordedBy: string;
  referenceNo?: string;
  status: "Lulus" | "Belum Ditandatangani" | "Draf";
}

// 2. Audit Types
export interface AuditCheckpoint {
  id: string;
  title: string;
  desc: string;
  status: "Lulus Audit" | "Berjaya Semak" | "Peringatan" | "Belum Mula";
  color: "success" | "warning" | "danger" | "info";
  auditor: string;
  schoolId: string;
  dateChecked?: string;
}

export interface AuditFinding {
  id: string;
  reference: string;
  issue: string;
  severity: "Tinggi" | "Sederhana" | "Rendah";
  status: "Belum Mula" | "Dalam Tindakan" | "Selesai";
  category: "Kewangan" | "Buku Tunai" | "Kuorum" | "Notis" | "Urus Setia";
  recommendation: string;
  dueDate: string;
  schoolId: string;
}

// 3. Document / Kabinet Types
export interface KabinetFolder {
  name: string;
  color: string;
  iconType: "finance" | "minutes" | "profile" | "letters";
}

export interface KabinetFile {
  id: string;
  name: string;
  size: string;
  type: "PDF" | "DOCX" | "XLSX" | "ZIP" | "PNG";
  folder: string;
  schoolId: string;
  uploadedAt: string;
  downloadUrl: string;
  uploadedBy: string;
}

// 4. Compliance Types
export interface ComplianceRequirement {
  id: string;
  target: string;
  quota: string;
  state: string;
  status: "Patuh" | "Dalam Proses" | "Tindakan Pentadbir";
  color: "success" | "warning" | "danger";
  schoolId: string;
}

export interface ComplianceFlag {
  id: string;
  code: string;
  description: string;
  severity: "Bahaya" | "Amaran" | "Rendah";
  status: "Tindakan" | "Disemak" | "Selesai";
  section: "Mesyuarat" | "Kewangan" | "Kebajikan" | "Tadbir Urus";
  resolvedAt?: string;
  schoolId: string;
}
