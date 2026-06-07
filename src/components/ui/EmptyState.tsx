import React from "react";

export interface EmptyStateProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  description,
  icon,
  action,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center max-w-xl mx-auto">
      {icon ? (
        <div className="text-slate-400 mb-4">{icon}</div>
      ) : (
        <div className="p-3 bg-slate-100 rounded-full text-slate-400 mb-4">
          <svg
            className="h-8 w-8"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
            />
          </svg>
        </div>
      )}
      <h3 className="font-semibold text-lg text-slate-900 mb-1">{title}</h3>
      <p className="text-sm text-slate-500 mb-5 max-w-xs leading-relaxed">{description}</p>
      {action && <div>{action}</div>}
    </div>
  );
};
