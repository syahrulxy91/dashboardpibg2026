import React, { useState } from "react";
import { X, Mail, ShieldAlert, CheckCircle2, UserCheck, AlertOctagon } from "lucide-react";
import { Button } from "../../ui/Button";

export interface InviteUserModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInvite: (email: string, role: "principal" | "pk_pentadbiran") => Promise<void>;
  isSubmitting?: boolean;
}

export const InviteUserModal: React.FC<InviteUserModalProps> = ({
  isOpen,
  onClose,
  onInvite,
  isSubmitting = false,
}) => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"principal" | "pk_pentadbiran" | "">("");
  
  // Validation feedback triggers
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [moeWarning, setMoeWarning] = useState<boolean>(false);

  if (!isOpen) return null;

  // Validate email format and check for MOE domain indicators
  const handleEmailChange = (val: string) => {
    setEmail(val);
    setErrorMsg(null);

    // Dynamic warning if they type email that doesn't look like MOE email
    const cleanEmail = val.trim().toLowerCase();
    if (cleanEmail && !cleanEmail.includes("@moe-dl.edu.my") && !cleanEmail.includes("@moe.gov.my") && !cleanEmail.includes(".edu.my")) {
      setMoeWarning(true);
    } else {
      setMoeWarning(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setErrorMsg("Sila masukkan alamat e-mel.");
      return;
    }

    // Generic Email Regex check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(cleanEmail)) {
      setErrorMsg("Format e-mel tidak sah. Sila periksa input semula.");
      return;
    }

    if (!role) {
      setErrorMsg("Sila pilih satu peranan pentadbiran.");
      return;
    }

    // Submit payload to parent page callback
    onInvite(cleanEmail, role).then(() => {
      // Clear inputs upon successful simulation / execution
      setEmail("");
      setRole("");
      setMoeWarning(false);
    }).catch((err) => {
      setErrorMsg(err?.message || "Gagal menghantar jemputan akses.");
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs">
      {/* Click backdrop to close */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative bg-white rounded-2xl max-w-md w-full border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150 p-6 space-y-5">
        
        {/* Header section with MOE badge */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="h-9 w-9 bg-blue-50 text-blue-600 flex items-center justify-center rounded-xl">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Jemput Ahli Pentadbir Sekolah</h3>
              <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider text-blue-600">Prosedur Mandat KPM/MOE</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Informative banner on why MOE email is strictly required */}
        <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl space-y-1 text-xs">
          <h4 className="font-bold text-blue-800 flex items-center gap-1.5 leading-none">
            <UserCheck className="h-3.5 w-3.5 text-blue-600" />
            Keperluan Mandat E-Mel MOE
          </h4>
          <p className="text-[10px] text-slate-600 leading-normal font-medium">
            Jawatankuasa PIBG wajib mendaftarkan <strong>Guru Besar / Pengetua</strong> atau <strong>PK Pentadbiran</strong> menggunakan e-mel berdaftar Kementerian Pendidikan Malaysia (KPM).
          </p>
        </div>

        {/* Core Submission Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email input field */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="inviteEmail">
              Alamat E-Mel Pegawai (MOE/KPM)
            </label>
            <input
              id="inviteEmail"
              type="email"
              required
              disabled={isSubmitting}
              value={email}
              onChange={(e) => handleEmailChange(e.target.value)}
              placeholder="Cth: g-12345678@moe-dl.edu.my"
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold"
            />

            {/* Email Suffix Warning Feedback */}
            {moeWarning && (
              <div className="p-2 bg-amber-50 border border-amber-200 rounded-lg text-[9.5px] text-amber-800 flex items-start gap-1.5 mt-1 leading-normal font-semibold">
                <ShieldAlert className="h-3.5 w-3.5 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  Amaran Keselamatan: E-mel ini bukan dari domain rasmi <strong>@moe-dl.edu.my</strong> atau <strong>@moe.gov.my</strong>. Sila sahkan kelayakan mel.
                </span>
              </div>
            )}
          </div>

          {/* Role selection dropdown (RESTRICTED ONLY to principal and pk_pentadbiran) */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="inviteRole">
              Lantikan Peranan Terhad
            </label>
            <select
              id="inviteRole"
              required
              disabled={isSubmitting}
              value={role}
              onChange={(e) => setRole(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold font-sans"
            >
              <option value="">-- Sila Pilih Peranan Pegawai --</option>
              <option value="principal">Guru Besar / Pengetua (principal)</option>
              <option value="pk_pentadbiran">Penolong Kanan Pentadbiran (pk_pentadbiran)</option>
            </select>
          </div>

          {/* Validation feedback block */}
          {errorMsg && (
            <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-[10px] text-red-700 flex items-center gap-1.5 leading-snug">
              <AlertOctagon className="h-4 w-4 text-red-500 shrink-0" />
              <span className="font-bold">{errorMsg}</span>
            </div>
          )}

          {/* Actions Submissions row */}
          <div className="flex gap-2.5 pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 rounded-xl text-xs font-bold transition cursor-pointer"
            >
              Batal
            </button>
            <Button
              type="submit"
              loading={isSubmitting}
              className="flex-2 font-bold text-xs tracking-wider uppercase h-10 cursor-pointer"
            >
              Hantar Undangan Rasmi
            </Button>
          </div>

        </form>
      </div>
    </div>
  );
};
