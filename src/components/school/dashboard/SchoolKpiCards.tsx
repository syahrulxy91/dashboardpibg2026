import React from "react";
import { Users, CalendarDays, Coins, CheckCircle2, AlertCircle } from "lucide-react";
import { StatCard } from "../../ui/StatCard";

export interface SchoolKpiData {
  membersCount: number;
  meetingsCount: number;
  financeBalance: number;
  complianceScore: number;
  membersTrend?: string;
  meetingsTrend?: string;
  financeTrend?: string;
  complianceTrend?: string;
}

export interface SchoolKpiCardsProps {
  loading?: boolean;
  error?: boolean;
  empty?: boolean;
  data?: SchoolKpiData;
}

export const SchoolKpiCards: React.FC<SchoolKpiCardsProps> = ({
  loading = false,
  error = false,
  empty = false,
  data,
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-6 bg-white rounded-xl border border-slate-200 shadow-2xs h-32 animate-pulse flex flex-col justify-between"
            id={`kpi-skeleton-${i}`}
          >
            <div className="space-y-2">
              <div className="h-3.5 bg-slate-200 rounded-sm w-24" />
              <div className="h-7 bg-slate-200 rounded-sm w-32" />
            </div>
            <div className="h-3 bg-slate-150 rounded-sm w-full pt-1.5" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 bg-red-50/50 border border-red-200 rounded-xl text-center space-y-2 text-red-800">
        <AlertCircle className="h-8 w-8 text-red-500 mx-auto" />
        <h4 className="text-sm font-bold">Ralat Memuat Naik KPI</h4>
        <p className="text-xs text-red-600">Gagal menghubungkan data rujukan dari storan Firestore. Sila cuba mendaftar semula.</p>
      </div>
    );
  }

  // Fallback defaults or empty state representation
  const activeData: SchoolKpiData = empty || !data
    ? {
        membersCount: 0,
        meetingsCount: 0,
        financeBalance: 0,
        complianceScore: 0,
        membersTrend: "N/A",
        meetingsTrend: "Sesi Baru",
        financeTrend: "Laporan Draf",
        complianceTrend: "Belum Ditentukan",
      }
    : data;

  const formattedBalance = new Intl.NumberFormat("ms-MY", {
    style: "currency",
    currency: "MYR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(activeData.financeBalance);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Jumlah Ahli Jawatankuasa"
        value={activeData.membersCount ? `${activeData.membersCount} Orang` : "Tiada Ahli"}
        description="Termasuk Setiausaha, Guru Besar, PK"
        icon={<Users className="h-5 w-5" />}
        trend={activeData.membersTrend ? { value: activeData.membersTrend, type: "up" } : undefined}
        highlightColor="blue"
      />

      <StatCard
        title="Mesyuarat Sesi Ini"
        value={`${activeData.meetingsCount} Kali`}
        description="Termasuk Minit Edaran & Panggilan"
        icon={<CalendarDays className="h-5 w-5" />}
        trend={activeData.meetingsTrend ? { value: activeData.meetingsTrend, type: "neutral" } : undefined}
        highlightColor="amber"
      />

      <StatCard
        title="Jumlah Dana Dana Bersih"
        value={formattedBalance}
        description="Sumbangan PIBG Sahih Di Tangan"
        icon={<Coins className="h-5 w-5" />}
        trend={activeData.financeTrend ? { value: activeData.financeTrend, type: "up" } : undefined}
        highlightColor="emerald"
      />

      <StatCard
        title="Penilaian Pematuhan"
        value={`${activeData.complianceScore}%`}
        description="Status pemfailan laporan audit"
        icon={<CheckCircle2 className="h-5 w-5" />}
        trend={activeData.complianceTrend ? { value: activeData.complianceTrend, type: "up" } : undefined}
        highlightColor="indigo"
      />
    </div>
  );
};
