export type MeetingType = "MAT" | "AJK" | "EGM";

export type MeetingStatus = "Draf" | "Panggilan" | "Sedang_Berlangsung" | "Draf_Minit" | "Selesai";

export type MinutesApprovalStatus = "Tiada" | "Draf" | "Menunggu_Tandatangan" | "Disahkan";

export interface AttendanceRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  status: "hadir" | "tidak_hadir" | "bersebab";
  remarks?: string;
}

export interface Proposal {
  id: string;
  proposer: string;
  description: string;
  status: "diterima" | "ditolak" | "perbincangan";
  votesFor?: number;
  votesAgainst?: number;
}

export interface Meeting {
  id: string;
  schoolId: string;
  title: string;
  type: MeetingType;
  date: string;
  time: string;
  venue: string;
  status: MeetingStatus;
  noticeIssued: boolean;
  noticeDate?: string;
  quorumRequired: number;
  quorumPresentCount: number;
  attendance: AttendanceRecord[];
  proposals: Proposal[];
  minutesStatus: MinutesApprovalStatus;
  minutesFileUrl?: string;
  minutesApprovedBy?: string;
  agenda: string[];
}
