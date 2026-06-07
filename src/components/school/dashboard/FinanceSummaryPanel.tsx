import React from "react";
import { Link } from "react-router-dom";
import { Coins, TrendingUp, ArrowUpRight, HelpCircle, AlertCircle, Sparkles } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/Card";
import { Badge } from "../../ui/Badge";

export interface FinanceData {
  cashInHand: number;
  cashAtBank: number;
  annualTarget: number;
  recentTx: Array<{
    id: string;
    description: string;
    amount: number;
    type: "in" | "out";
    date: string;
  }>;
}

export interface FinanceSummaryPanelProps {
  loading?: boolean;
  error?: boolean;
  empty?: boolean;
  schoolId: string;
  data?: FinanceData | null;
}

export const FinanceSummaryPanel: React.FC<FinanceSummaryPanelProps> = ({
  loading = false,
  error = false,
  empty = false,
  schoolId,
  data,
}) => {
  if (loading) {
    return (
      <Card id="finance-summary-panel">
        <CardHeader className="pb-3 border-b border-slate-100 animate-pulse">
          <div className="h-5 bg-slate-200 rounded-sm w-36" />
        </CardHeader>
        <CardContent className="p-6 space-y-4 animate-pulse">
          <div className="h-10 bg-slate-100 rounded-lg w-full" />
          <div className="h-14 bg-slate-100 rounded-lg w-full" />
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card id="finance-summary-panel">
        <CardContent className="p-8 text-center space-y-2 text-red-700">
          <AlertCircle className="h-8 w-8 text-red-500 mx-auto" />
          <h4 className="text-sm font-bold">Ralat Pemuatan Penyata</h4>
          <p className="text-xs text-slate-500">Gagal mengumpulkan lejar lejar kewangan PIBG. Sila sahkan perakuan login.</p>
        </CardContent>
      </Card>
    );
  }

  const activeData: FinanceData = empty || !data
    ? {
        cashInHand: 0,
        cashAtBank: 0,
        annualTarget: 10000,
        recentTx: [],
      }
    : data;

  const totalBalance = activeData.cashInHand + activeData.cashAtBank;
  const progressPercent = Math.min(100, Math.round((totalBalance / activeData.annualTarget) * 100));

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat("ms-MY", {
      style: "currency",
      currency: "MYR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <Card id="finance-summary-panel" className="flex flex-col justify-between h-full hover:border-slate-300">
      <div>
        <CardHeader className="py-4 border-b border-slate-100 flex flex-row items-center justify-between">
          <CardTitle className="text-slate-900 flex items-center gap-2 text-sm font-bold">
            <Coins className="h-4.5 w-4.5 text-emerald-500" />
            Aliran Dana & Ringkasan Wang
          </CardTitle>
          <Link
            to={`/sekolah/${schoolId}/finance`}
            className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-650 font-bold px-2 py-1 rounded transition flex items-center gap-0.5"
          >
            Penyata Penuh <ArrowUpRight className="h-3 w-3" />
          </Link>
        </CardHeader>

        <CardContent className="p-5 space-y-5">
          {/* Liquidity breakdown */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-0.5">
              <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wider block">
                Di Tangan (Zon Tunai)
              </span>
              <p className="text-sm font-bold text-slate-800">
                {formatCurrency(activeData.cashInHand)}
              </p>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-150 rounded-xl space-y-0.5">
              <span className="text-[10px] text-slate-450 font-bold uppercase tracking-wider block">
                Baki Bank (Akaun PIBG)
              </span>
              <p className="text-sm font-bold text-slate-800">
                {formatCurrency(activeData.cashAtBank)}
              </p>
            </div>
          </div>

          {/* Dynamic total progress bar with goal target */}
          <div className="space-y-2 bg-emerald-50/20 border border-emerald-100/50 p-4 rounded-xl">
            <div className="flex justify-between text-xs">
              <span className="text-slate-600 font-medium">Baki Terkumpul (Jumlah):</span>
              <span className="font-extrabold text-slate-900">{formatCurrency(totalBalance)}</span>
            </div>
            
            <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex justify-between text-[10px] text-slate-500 font-semibold">
              <span>Sasaran Tabung: {formatCurrency(activeData.annualTarget)}</span>
              <span className="text-emerald-700 bg-emerald-100/50 px-1.5 py-0.5 rounded">
                {progressPercent}% Dicapai
              </span>
            </div>
          </div>

          {/* Recent micro transaction logs */}
          <div className="space-y-2 pt-1">
            <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest block">
              Urusniaga Terkini:
            </span>
            {activeData.recentTx.length === 0 ? (
              <p className="text-[11px] text-slate-500 italic py-2">Tiada rekod transaksi baru direkod.</p>
            ) : (
              <div className="space-y-2">
                {activeData.recentTx.map((tx) => (
                  <div
                    key={tx.id}
                    className="flex justify-between items-center text-[11px] border-b border-slate-100 pb-2 last:border-b-0"
                  >
                    <div className="overflow-hidden pr-2">
                      <p className="font-bold text-slate-850 truncate leading-tight">{tx.description}</p>
                      <p className="text-[9px] text-slate-400 font-medium">{tx.date}</p>
                    </div>
                    <span className={`font-bold shrink-0 ${tx.type === "in" ? "text-emerald-600" : "text-rose-600"}`}>
                      {tx.type === "in" ? "+" : "-"} {formatCurrency(Math.abs(tx.amount))}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </CardContent>
      </div>
    </Card>
  );
};
