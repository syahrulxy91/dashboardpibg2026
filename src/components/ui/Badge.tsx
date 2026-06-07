import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "success" | "danger" | "warning" | "info" | "neutral";
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  className = "",
  variant = "neutral",
  ...props
}) => {
  const baseStyles = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors duration-150";

  const variants = {
    primary: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100",
    secondary: "bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
    danger: "bg-red-50 text-red-700 border-red-200 hover:bg-red-100",
    warning: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100",
    info: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:bg-indigo-100",
    neutral: "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-150",
  };

  return (
    <span
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};
