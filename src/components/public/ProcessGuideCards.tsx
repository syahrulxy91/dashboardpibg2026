import React from "react";
import { mockProcessSteps } from "../../data/mockData";
import { ArrowRight, Sparkles } from "lucide-react";

export const ProcessGuideCards: React.FC = () => {
  return (
    <div className="relative">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockProcessSteps.map((stp) => (
          <div
            key={stp.step}
            className="bg-white rounded-xl p-6 border border-slate-200 hover:border-slate-300 hover:shadow-2xs transition-all relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              {/* Step indicator */}
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="text-3xl font-extrabold text-blue-100 font-mono">
                  0{stp.step}
                </span>
                {stp.badgeText && (
                  <span className="inline-flex items-center gap-1 text-[9px] font-bold text-slate-500 bg-slate-100 hover:bg-slate-200/50 px-2 py-0.5 rounded-full transition-colors">
                    <Sparkles className="h-2.5 w-2.5 text-blue-500" /> {stp.badgeText}
                  </span>
                )}
              </div>

              {/* Step Titles */}
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                {stp.subtitle}
              </p>
              <h4 className="text-sm font-bold text-slate-900 leading-snug">
                {stp.title}
              </h4>

              {/* Description */}
              <p className="text-xs text-slate-500 mt-3 leading-relaxed">
                {stp.description}
              </p>
            </div>

            {/* Micro decorative element for numbered card step connectors */}
            <div className="pt-4 mt-4 border-t border-slate-50 text-[10px] text-slate-400 font-medium flex items-center gap-1 select-none">
              <span>Prosedur Urus Selia</span>
              <ArrowRight className="h-3 w-3 text-slate-300" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
