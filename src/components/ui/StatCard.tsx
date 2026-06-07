import React from "react";

export interface StatCardProps {
  title: string;
  value: string | number;
  description?: string;
  icon?: React.ReactNode;
  trend?: {
    value: string | number;
    type: "up" | "down" | "neutral";
  };
  highlightColor?: "blue" | "emerald" | "amber" | "indigo" | "rose" | "slate";
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  description,
  icon,
  trend,
  highlightColor = "blue",
}) => {
  const bgColors = {
    blue: "bg-blue-50/50 border-blue-100",
    emerald: "bg-emerald-50/50 border-emerald-100",
    amber: "bg-amber-50/50 border-amber-100",
    indigo: "bg-indigo-50/50 border-indigo-100",
    rose: "bg-rose-50/50 border-rose-100",
    slate: "bg-slate-50 border-slate-100",
  };

  const iconColors = {
    blue: "bg-blue-100 text-blue-600",
    emerald: "bg-emerald-100 text-emerald-600",
    amber: "bg-amber-100 text-amber-600",
    indigo: "bg-indigo-100 text-indigo-600",
    rose: "bg-rose-100 text-rose-600",
    slate: "bg-slate-100 text-slate-600",
  };

  return (
    <div className={`p-6 bg-white rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs transition-shadow duration-300 relative overflow-hidden ${bgColors[highlightColor]}`}>
      {/* Visual top border bar */}
      <div className={`absolute top-0 left-0 right-0 h-1 bg-current ${
        highlightColor === "blue" ? "text-blue-500" :
        highlightColor === "emerald" ? "text-emerald-500" :
        highlightColor === "amber" ? "text-amber-500" :
        highlightColor === "indigo" ? "text-indigo-500" :
        highlightColor === "rose" ? "text-rose-500" : "text-slate-400"
      }`} />

      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{title}</p>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
        </div>
        {icon && (
          <div className={`p-2.5 rounded-lg ${iconColors[highlightColor]}`}>
            {icon}
          </div>
        )}
      </div>

      {(description || trend) && (
        <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-100/80 pt-3">
          {description && (
            <span className="text-xs text-slate-500 line-clamp-1">{description}</span>
          )}
          {trend && (
            <span className={`inline-flex items-center text-xs font-semibold px-1.5 py-0.5 rounded-md ${
              trend.type === "up" ? "bg-emerald-50 text-emerald-700" :
              trend.type === "down" ? "bg-rose-50 text-rose-700" : "bg-slate-50 text-slate-600"
            }`}>
              {trend.type === "up" && "▲"}
              {trend.type === "down" && "▼"}
              {trend.type === "neutral" && "—"}
              <span className="ml-1">{trend.value}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};
