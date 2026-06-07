import React from "react";

export interface PageHeaderProps {
  title: string;
  description?: string;
  actions?: React.ReactNode;
  backUrl?: string;
  onBack?: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  description,
  actions,
  backUrl,
  onBack,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-6 mb-6 border-b border-slate-200 gap-4">
      <div className="flex items-start gap-3">
        {(backUrl || onBack) && (
          <button
            onClick={onBack}
            className="mt-1 p-2 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg transition-colors cursor-pointer shadow-2xs"
            aria-label="Kembali"
          >
            <svg
              className="h-4 w-4"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
        )}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight leading-8">{title}</h1>
          {description && <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">{description}</p>}
        </div>
      </div>
      {actions && (
        <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
          {actions}
        </div>
      )}
    </div>
  );
};
