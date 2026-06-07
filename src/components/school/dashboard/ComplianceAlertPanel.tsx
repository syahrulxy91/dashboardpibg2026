import React from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, CheckCircle, ShieldCheck, ArrowRight, Loader2, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/Card";
import { Badge } from "../../ui/Badge";

export interface ComplianceAlert {
  id: string;
  title: string;
  dueDate: string;
  severity: "high" | "medium" | "low";
  description: string;
  actionPath: string;
  actionText: string;
}

export interface ComplianceAlertPanelProps {
  loading?: boolean;
  error?: boolean;
  empty?: boolean;
  schoolId: string;
  alerts?: ComplianceAlert[];
}

export const ComplianceAlertPanel: React.FC<ComplianceAlertPanelProps> = ({
  loading = false,
  error = false,
  empty = false,
  schoolId,
  alerts = [],
}) => {
  if (loading) {
    return (
      <Card id="compliance-alert-panel">
        <CardHeader className="pb-3 border-b border-slate-100">
          <div className="h-5 bg-slate-200 rounded-sm w-44 animate-pulse" />
        </CardHeader>
        <CardContent className="p-6 space-y-3">
          {[1, 2].map((i) => (
            <div key={i} className="h-20 bg-slate-100 rounded-xl animate-pulse" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card id="compliance-alert-panel">
        <CardContent className="p-8 text-center space-y-2 text-red-700">
          <AlertCircle className="h-8 w-8 text-red-500 mx-auto" />
          <h4 className="text-sm font-bold">Gagal Membaca Data Pematuhan</h4>
          <p className="text-xs text-slate-500">Gagal mengimbas pangkalan data audit atau status fail di Firebase.</p>
        </CardContent>
      </Card>
    );
  }

  const activeAlerts = empty ? [] : alerts;

  return (
    <Card id="compliance-alert-panel" className="border-rose-100 bg-rose-50/5 overflow-hidden">
      <CardHeader className="bg-slate-50/50 flex flex-row items-center justify-between py-4 border-b border-slate-100">
        <CardTitle className="text-slate-900 flex items-center gap-2 text-sm font-bold">
          <AlertTriangle className="h-4.5 w-4.5 text-rose-500" /> 
          Tatatertib & Pematuhan Segera
        </CardTitle>
        <Badge variant={activeAlerts.length > 0 ? "danger" : "success"}>
          {activeAlerts.length > 0 ? `${activeAlerts.length} Perlu Tindakan` : "Gred A / Cemerlang"}
        </Badge>
      </CardHeader>
      <CardContent className="p-5 space-y-4">
        {activeAlerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-6 text-center space-y-2.5">
            <div className="h-10 w-10 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">Sekolah Anda Patuh Sepenuhnya!</h4>
              <p className="text-[10px] text-slate-500 max-w-xs mx-auto mt-0.5">
                Tiada isu keselamatan dikesan. Semua audit tahunan, mesyuarat jawatankuasa, dan dokumen wajib telah difailkan dengan lengkap.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {activeAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3.5 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3.5 transition-all hover:bg-white ${
                  alert.severity === "high"
                    ? "bg-rose-50/30 border-rose-100/70"
                    : alert.severity === "medium"
                    ? "bg-amber-50/30 border-amber-100/70"
                    : "bg-slate-50/50 border-slate-200/50"
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`inline-flex h-2 w-2 rounded-full ${
                      alert.severity === "high" ? "bg-rose-600 animate-pulse" : alert.severity === "medium" ? "bg-amber-500" : "bg-slate-400"
                    }`} />
                    <h4 className="text-xs font-bold text-slate-900 leading-tight">
                      {alert.title}
                    </h4>
                    <span className="text-[9px] font-semibold text-slate-400 bg-slate-100 border border-slate-200 px-1.5 py-0.5 rounded leading-none">
                      Tarikh Akhir: {alert.dueDate}
                    </span>
                  </div>
                  <p className="text-[10.5px] text-slate-500 leading-relaxed">
                    {alert.description}
                  </p>
                </div>
                
                <Link
                  to={`/sekolah/${schoolId}${alert.actionPath}`}
                  className="shrink-0 group inline-flex items-center gap-1 text-[11px] font-bold text-blue-600 hover:text-blue-700 transition"
                >
                  {alert.actionText}
                  <ArrowRight className="h-3. w-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
