import React from "react";
import { CheckCircle2, AlertCircle, HelpCircle, ShieldCheck, Scale, Info } from "lucide-react";
import { CommitteePosition, Member } from "../../../types/member";

interface CompositionCheckPanelProps {
  positions: CommitteePosition[];
  members: Member[];
}

export const CompositionCheckPanel: React.FC<CompositionCheckPanelProps> = ({
  positions,
  members,
}) => {
  // 1. Check if YDP is filled and is an Ibu Bapa representative
  const ydpPos = positions.find((p) => p.title.includes("Yang Di-Pertua") || p.id === "ydp");
  const ydpMember = ydpPos ? members.find((m) => m.id === ydpPos.assignedMemberId) : null;
  const isYdpCompliant = ydpMember ? ydpMember.category === "Ibu Bapa" : false;

  // 2. Check if NYDP is filled and is an Ibu Bapa representative
  const nydpPos = positions.find((p) => p.title.includes("Naib") || p.id === "nydp");
  const nydpMember = nydpPos ? members.find((m) => m.id === nydpPos.assignedMemberId) : null;
  const isNydpCompliant = nydpMember ? nydpMember.category === "Ibu Bapa" : false;

  // 3. Check if Setiausaha is filled and is a Guru representative
  const suPos = positions.find((p) => p.title.includes("Setiausaha") || p.id === "su");
  const suMember = suPos ? members.find((m) => m.id === suPos.assignedMemberId) : null;
  const isSuCompliant = suMember ? suMember.category === "Guru" : false;

  // 4. Check if Bendahari is filled and is a Guru representative
  const benPos = positions.find((p) => p.title.includes("Bendahari") || p.id === "ben");
  const benMember = benPos ? members.find((m) => m.id === benPos.assignedMemberId) : null;
  const isBenCompliant = benMember ? benMember.category === "Guru" : false;

  // 5. Ratio check: Number of Parents (Ibu Bapa / NYDP / YDP / Masyarakat AJK) vs Teachers (Guru AJK + Setiausaha + Bendahari)
  // Let's count assigned board members by category
  const assignedMemberIds = positions.map((p) => p.assignedMemberId).filter(Boolean) as string[];
  const assignedMembers = members.filter((m) => assignedMemberIds.includes(m.id));

  const parentCount = assignedMembers.filter((m) => m.category === "Ibu Bapa" || m.category === "Masyarakat" || m.category === "NGO").length;
  const teacherCount = assignedMembers.filter((m) => m.category === "Guru").length;

  const isRatioCompliant = parentCount > teacherCount;

  // 6. Auditor check: We need at least 2 auditors (1 Parent, 1 Teacher)
  const audit1Pos = positions.find((p) => p.id === "aud1");
  const audit2Pos = positions.find((p) => p.id === "aud2");
  const audit1Member = audit1Pos ? members.find((m) => m.id === audit1Pos.assignedMemberId) : null;
  const audit2Member = audit2Pos ? members.find((m) => m.id === audit2Pos.assignedMemberId) : null;

  const hasAuditors = !!audit1Member && !!audit2Member;
  const isAuditorsCompliant = hasAuditors 
    ? (audit1Member.category === "Guru" && audit2Member.category === "Ibu Bapa") || (audit1Member.category === "Ibu Bapa" && audit2Member.category === "Guru")
    : false;

  const totalPositionsCount = positions.length;
  const filledPositionsCount = positions.filter((p) => p.assignedMemberId).length;

  return (
    <div className="bg-slate-50 rounded-2xl border border-slate-200 p-5 space-y-4" id="committee-constitution-check">
      {/* Block Header */}
      <div className="flex items-center gap-2">
        <Scale className="h-5 w-5 text-indigo-600 animate-pulse" />
        <div>
          <h4 className="text-xs font-bold text-slate-900 uppercase tracking-tight">Kriteria Konstitusi (Pematuhan Akta 550)</h4>
          <span className="text-[10px] text-slate-500 font-medium font-sans">Semakan Automatik Terhadap Ketetapan Kementerian Pendidikan Malaysia</span>
        </div>
      </div>

      {/* Checklist Rows Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-2">
        
        {/* 1. YDP Check */}
        <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
          {isYdpCompliant ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5">
            <h5 className="font-bold text-slate-800 text-[11px] leading-tight">1. Jawatan Yang Di-Pertua (YDP)</h5>
            <p className="text-[10.5px] text-slate-550 leading-relaxed">
              YDP wajib disandang oleh wakil <strong>Ibu Bapa</strong> atau penjaga yang berdaftar.
            </p>
            {ydpMember ? (
              <span className="text-[9.5px] text-slate-400 block font-semibold">
                Siri Penyandang: {ydpMember.name} ({ydpMember.category})
              </span>
            ) : (
              <span className="text-[9.5px] text-rose-600 block font-semibold italic">Jawata kosong</span>
            )}
          </div>
        </div>

        {/* 2. Setiausaha Check */}
        <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
          {isSuCompliant ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5">
            <h5 className="font-bold text-slate-800 text-[11px] leading-tight">2. Jawatan Setiausaha Kehormat</h5>
            <p className="text-[10.5px] text-slate-550 leading-relaxed">
              Setiausaha merupakan kakitangan sekolah yang wajib terdiri daripada <strong>Guru</strong>.
            </p>
            {suMember ? (
              <span className="text-[9.5px] text-slate-400 block font-semibold">
                Siri Penyandang: {suMember.name} ({suMember.category})
              </span>
            ) : (
              <span className="text-[9.5px] text-rose-600 block font-semibold italic">Jawata kosong</span>
            )}
          </div>
        </div>

        {/* 3. Bendahari Check */}
        <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
          {isBenCompliant ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5">
            <h5 className="font-bold text-slate-800 text-[11px] leading-tight">3. Jawatan Bendahari Kehormat</h5>
            <p className="text-[10.5px] text-slate-550 leading-relaxed">
              Bendahari bertanggungjawab mengolah buku yuran/derma & wajib bertaraf <strong>Guru</strong>.
            </p>
            {benMember ? (
              <span className="text-[9.5px] text-slate-400 block font-semibold">
                Siri Penyandang: {benMember.name} ({benMember.category})
              </span>
            ) : (
              <span className="text-[9.5px] text-rose-600 block font-semibold italic">Jawata kosong</span>
            )}
          </div>
        </div>

        {/* 4. Ratio Ibu Bapa vs Guru Check */}
        <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
          {isRatioCompliant ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5">
            <h5 className="font-bold text-slate-800 text-[11px] leading-tight">4. Imbangan Kuasa (Ratio Komposisi)</h5>
            <p className="text-[10.5px] text-slate-550 leading-relaxed">
              Jumlah wakil <strong>Ibu Bapa (Awam)</strong> mestilah melebihi jumlah wakil <strong>Guru</strong>.
            </p>
            <span className="text-[9.5px] text-indigo-700 block font-bold">
              Imbangan semasa: {parentCount} Awam vs {teacherCount} Pendidik ({isRatioCompliant ? "Lulus" : "Kurang Awam"})
            </span>
          </div>
        </div>

        {/* 5. Auditors check */}
        <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
          {isAuditorsCompliant ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 text-amber-50.0 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5">
            <h5 className="font-bold text-slate-800 text-[11px] leading-tight">5. Dua Orang Pemeriksa Audit</h5>
            <p className="text-[10.5px] text-slate-550 leading-relaxed">
              Mesti ada 2 Orang Pemeriksa Audit yang berasingan sektor (1 Guru &amp; 1 Ibu Bapa).
            </p>
            <span className="text-[9.5px] text-slate-400 block font-medium">
              Auditor 1: {audit1Member ? `${audit1Member.name} (${audit1Member.category})` : "Kosong"} <br />
              Auditor 2: {audit2Member ? `${audit2Member.name} (${audit2Member.category})` : "Kosong"}
            </span>
          </div>
        </div>

        {/* 6. Legal Compliance Status */}
        <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-start gap-2.5">
          {filledPositionsCount === totalPositionsCount ? (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
          )}
          <div className="space-y-0.5">
            <h5 className="font-bold text-slate-800 text-[11px] leading-tight">6. Pemenuhan Kerusi Mandat</h5>
            <p className="text-[10.5px] text-slate-550 leading-relaxed">
              Semua kerusi bersidang mandat AJK KPM hendaklah diisi sepenuhnya demi kesahan undi usul.
            </p>
            <span className="text-[9.5px] text-indigo-700 block font-bold">
              Ketetapan: {filledPositionsCount} diisi daripada {totalPositionsCount} kerusi.
            </span>
          </div>
        </div>

      </div>

      {/* Bottom informational guidelines banner */}
      <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex gap-2 items-start text-[10.5px] text-slate-650 leading-normal">
        <Info className="h-4.5 w-4.5 text-indigo-650 shrink-0 mt-0.5" />
        <p>
          <strong>Akta Pendidikan 1996 [Akta 550], Peraturan PIBG:</strong> Sebarang ketidakpatuhan syarat pengerusi jawatankuasa ini boleh menyebabkan minit, tuntutan atau pendaftaran usul tidak diluluskan di peringkat Unit Perhubungan JPW. Sila pastikan penyandangan jawatan sentiasa dikemaskini.
        </p>
      </div>

    </div>
  );
};
