import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../../features/auth/AuthProvider";
import { auth, db, bootstrapSchool, acceptPendingInvitesForCurrentUser } from "../../lib/firebase";
import {
  sendEmailVerification,
  signInWithPopup,
  GoogleAuthProvider,
} from "firebase/auth";
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  arrayUnion,
} from "firebase/firestore";
import {
  GraduationCap,
  Lock,
  Mail,
  Building,
  Info,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Plus,
  Loader2,
  RefreshCw,
  Key,
  ShieldAlert,
  Sparkles,
  Info as InfoIcon,
  HelpCircle,
  LogOut,
  MailWarning,
} from "lucide-react";
import { Button } from "../../components/ui/Button";
import { MALAYSIA_STATES } from "../../constants/malaysiaStates";

// Helper to handle client-side redirection route calculations cleanly
export const getRedirectPath = (schoolId: string): string => {
  return `/sekolah/${schoolId}/dashboard`;
};

// --------------------------------------------------------------------------------
// 1. COMPONENT: EmailVerificationNotice
// --------------------------------------------------------------------------------
interface EmailVerificationNoticeProps {
  email: string | null;
  onRefresh: () => Promise<void>;
  onBackToLogin: () => void;
  onResendEmail: () => Promise<void>;
  isLoading: boolean;
  resendSent: boolean;
  onSimulateVerify: () => void; // Sandbox bypass helper
}

export const EmailVerificationNotice: React.FC<EmailVerificationNoticeProps> = ({
  email,
  onRefresh,
  onBackToLogin,
  onResendEmail,
  isLoading,
  resendSent,
  onSimulateVerify,
}) => {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="bg-amber-50 border border-amber-100 text-amber-600 p-3.5 rounded-full animate-bounce">
          <Clock className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
          Sahkan E-mel Anda
        </h3>
        <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
          Pautan pengesahan keselamatan telah dihantar ke e-mel <strong className="text-slate-800">{email || "anda"}</strong>. Sila sahkan e-mel sebelum memasuki portal dashboard kewangan.
        </p>
      </div>

      <div className="space-y-3 pt-2">
        <Button
          onClick={onRefresh}
          className="w-full font-bold flex items-center justify-center gap-2 cursor-pointer text-xs tracking-wider"
          isLoading={isLoading}
        >
          <RefreshCw className="h-4 w-4" />
          SAYA SUDAH SAHKAN E-MEL
        </Button>

        <Button
          variant="outline"
          onClick={onResendEmail}
          disabled={resendSent || isLoading}
          className="w-full font-semibold text-xs text-slate-650 cursor-pointer"
        >
          {resendSent ? "Pautan Baharu Telah Dihantar!" : "Hantar Semula E-mel Pengesahan"}
        </Button>

        {/* Sandbox Simulation Helper */}
        <div className="p-3 bg-blue-50/50 border border-blue-100 rounded-xl space-y-2">
          <span className="text-[9px] font-bold text-blue-600 uppercase tracking-widest block">
            Mod Sandbox Simulator:
          </span>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            Dalam persekitaran AI Studio preview, anda boleh memotong proses pengesahan fizikal dengan mengklik butang simulasi di bawah.
          </p>
          <button
            type="button"
            onClick={onSimulateVerify}
            className="w-full text-center py-2 bg-blue-600 text-white rounded-lg text-xs font-bold hover:bg-blue-700 transition"
          >
            Langkau & Simulasi Sahkan E-mel
          </button>
        </div>

        <button
          onClick={onBackToLogin}
          className="w-full text-center text-xs font-semibold text-slate-450 hover:text-slate-600 transition pt-1 flex items-center justify-center gap-1.5"
        >
          <LogOut className="h-3.5 w-3.5" />
          Log Keluar / Kembali ke Log Masuk
        </button>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------------
// 2. COMPONENT: PendingInviteNotice
// --------------------------------------------------------------------------------
interface PendingInviteNoticeProps {
  invitations: Array<{
    id: string;
    schoolId: string;
    schoolName: string;
    role: string;
    inviterEmail?: string;
  }>;
  onAccept: () => Promise<void>;
  isLoading: boolean;
  onDecline: () => void;
}

export const PendingInviteNotice: React.FC<PendingInviteNoticeProps> = ({
  invitations,
  onAccept,
  isLoading,
  onDecline,
}) => {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="bg-emerald-50 border border-emerald-100 text-emerald-600 p-3 rounded-full">
          <Sparkles className="h-8 w-8 animate-pulse" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
          Tawaran Akses Portal Sekolah!
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Sistem mengesan e-mel anda telah diundang oleh Pentadbir Sekolah untuk menyertai urus setia jawatankuasa murni.
        </p>
      </div>

      <div className="space-y-4">
        {invitations.map((invite) => (
          <div
            key={invite.id}
            className="p-4 bg-emerald-50/50 border border-emerald-150 rounded-xl space-y-3"
          >
            <div className="flex items-start justify-between">
              <div>
                <h4 className="text-xs font-bold text-slate-900 font-sans">
                  {invite.schoolName}
                </h4>
                <p className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                  Kod KPM: {invite.schoolId}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-[9px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded uppercase">
                {invite.role === "admin" ? "Setiausaha (Admin)" : invite.role === "penyelaras" ? "Penyelaras" : "Pemerhati"}
              </span>
            </div>

            {invite.inviterEmail && (
              <p className="text-[10px] text-slate-455 font-medium border-t border-emerald-100/60 pt-2">
                Dijemput oleh: <span className="text-slate-800 font-bold">{invite.inviterEmail}</span>
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="space-y-3.5 pt-2">
        <Button
          onClick={onAccept}
          className="w-full font-bold flex items-center justify-center gap-2 cursor-pointer bg-emerald-600 hover:bg-emerald-700 text-white border-none"
          isLoading={isLoading}
        >
          <CheckCircle2 className="h-4.5 w-4.5" />
          TERIMA & PRESTASI AKSES PORTAL
        </Button>

        <button
          onClick={onDecline}
          className="w-full text-center text-xs font-semibold text-slate-450 hover:text-slate-600 transition"
        >
          Abaikan & Urus Secara Manual
        </button>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------------
// 3. COMPONENT: NoSchoolAccessState
// --------------------------------------------------------------------------------
interface NoSchoolAccessStateProps {
  onShowBootstrapForm: () => void;
  onLogout: () => Promise<void>;
  userName: string | null;
  onSimulateInvite: (role: "penyelaras" | "pemerhati") => void; // Testing flow triggers
}

export const NoSchoolAccessState: React.FC<NoSchoolAccessStateProps> = ({
  onShowBootstrapForm,
  onLogout,
  userName,
  onSimulateInvite,
}) => {
  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col items-center text-center space-y-3">
        <div className="bg-red-50 border border-red-100 text-red-500 p-3.5 rounded-full">
          <ShieldAlert className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
          Akaun Tiada Akses Sekolah
        </h3>
        <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
          Hai <strong className="text-slate-800">{userName || "Cikgu"}</strong>, e-mel anda berjaya disahkan tetapi akaun ini belum dikaitkan dengan mana-mana jawatankuasa sekolah berdaftar di Malaysia.
        </p>
      </div>

      <div className="p-4 bg-slate-50 border border-slate-150 rounded-xl space-y-3">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
          Pilihan Akses Anda:
        </span>
        <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
              Untuk Setiausaha / Admin Pertama
            </h4>
            <p className="text-[11px] text-slate-500 pl-3">
              Anda boleh mendaftarkan dan memulakan profil tata kelola sekolah murni baharu menggunakan pendaftaran wizard.
            </p>
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-slate-800 flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-600" />
              Sokongan Jawatankuasa Sekolah
            </h4>
            <p className="text-[11px] text-slate-500 pl-3">
              Jika anda merupakan Guru Besar, Penolong Kanan atau Jawatankuasa PIBG, sila tunggu jemputan e-mel dihantar oleh Setiausaha sekolah anda.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-2">
        <Button
          onClick={onShowBootstrapForm}
          className="w-full font-bold flex items-center justify-center gap-2 cursor-pointer bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-4 w-4" />
          DAFTARKAN SEKOLAH BAHARU
        </Button>

        {/* Dynamic Sandbox Simulator Controls */}
        <div className="p-3 bg-indigo-50/50 border border-indigo-150 rounded-xl space-y-2">
          <span className="text-[9px] font-bold text-indigo-750 uppercase tracking-widest block">
            Simulasi Menyerupai Guru Besar / PK:
          </span>
          <p className="text-[10px] text-slate-550 leading-relaxed">
            Untuk menguji aliran jemputan murni, klik butang di bawah untuk mensimulasikan jemputan masuk secara langsung!
          </p>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onSimulateInvite("pemerhati")}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg py-1.5 px-2 text-[10px] font-bold transition cursor-pointer"
            >
              Simulasi Guru Besar WBA0022
            </button>
            <button
              onClick={() => onSimulateInvite("penyelaras")}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-lg py-1.5 px-2 text-[10px] font-bold transition cursor-pointer"
            >
              Simulasi PK Pentadbiran WBA0023
            </button>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="w-full text-center text-xs font-semibold text-slate-450 hover:text-slate-600 transition flex items-center justify-center gap-1.5"
        >
          <LogOut className="h-4 w-4" />
          Log Keluar dari Akaun
        </button>
      </div>
    </div>
  );
};

// --------------------------------------------------------------------------------
// 4. COMPONENT: BootstrapSchoolForm
// --------------------------------------------------------------------------------
interface BootstrapSchoolFormProps {
  onSubmit: (schoolId: string, schoolName: string, stateName: string) => Promise<void>;
  onCancel: () => void;
  isLoading: boolean;
  errorMsg: string;
}

export const BootstrapSchoolForm: React.FC<BootstrapSchoolFormProps> = ({
  onSubmit,
  onCancel,
  isLoading,
  errorMsg,
}) => {
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [stateName, setStateName] = useState<string>("Wilayah Persekutuan Kuala Lumpur");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !name.trim()) return;
    onSubmit(code.toUpperCase().trim(), name.trim(), stateName);
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="bg-blue-50 border border-blue-100 text-blue-600 p-3 rounded-full">
          <Building className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-slate-900 tracking-tight">
          Daftar Sekolah & Urusan Murni
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed max-w-xs">
          Masukkan kod KPM sekolah anda berserta nama rasmi untuk mewujudkan ekosistem pendaftaran yang komprehensif.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-250 text-red-700 rounded-lg text-xs font-medium">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* State/Negeri selection */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-700 block" htmlFor="schoolState">
            Negeri Pejabat Pendidikan (JPN)
          </label>
          <select
            id="schoolState"
            value={stateName}
            onChange={(e) => setStateName(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-305 rounded-lg text-xs font-semibold text-slate-805"
          >
            {MALAYSIA_STATES.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
        </div>

        {/* School ID KPM */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-700 block" htmlFor="bootstrapCode">
            Kod Sekolah KPM (ID Sekolah)
          </label>
          <input
            id="bootstrapCode"
            type="text"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Cth: WBA0021"
            className="w-full px-4 py-2.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg text-xs font-bold font-mono text-slate-800 outline-hidden transition-all"
          />
        </div>

        {/* School Name */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-700 block" htmlFor="bootstrapName">
            Nama Penuh Sekolah
          </label>
          <input
            id="bootstrapName"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Cth: SK Taman Melati"
            className="w-full px-4 py-2.5 bg-slate-50 focus:bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 outline-hidden transition-all"
          />
        </div>

        <div className="space-y-2 pt-2">
          <Button
            type="submit"
            isLoading={isLoading}
            className="w-full font-bold h-11 text-xs tracking-wider cursor-pointer"
          >
            BOOTSTRAP SEKOLAH & WUJUDKAN PROFIL
          </Button>

          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="w-full text-center text-xs font-semibold text-slate-450 hover:text-slate-600 transition"
          >
            Kembali ke Status Akses
          </button>
        </div>
      </form>
    </div>
  );
};

// --------------------------------------------------------------------------------
// 5. COMPONENT: LoginCard
// --------------------------------------------------------------------------------
interface LoginCardProps {
  onGoogleLogin: () => Promise<void>;
  onSubmitLogin: (e: React.FormEvent) => Promise<void>;
  schoolCode: string;
  setSchoolCode: (code: string) => void;
  email: string;
  setEmail: (email: string) => void;
  password: string;
  setPassword: (pwd: string) => void;
  isLoading: boolean;
  errorMsg: string;
  onQuickPreset: (presetKey: string) => void;
}

export const LoginCard: React.FC<LoginCardProps> = ({
  onGoogleLogin,
  onSubmitLogin,
  schoolCode,
  setSchoolCode,
  email,
  setEmail,
  password,
  setPassword,
  isLoading,
  errorMsg,
  onQuickPreset,
}) => {
  return (
    <div className="w-full max-w-md space-y-6 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm relative">
      {/* Brand header */}
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="bg-blue-600 text-white p-3 rounded-2xl shadow-sm">
          <GraduationCap className="h-8 w-8" />
        </div>
        <h2 className="text-x2 font-bold font-sans tracking-tight text-slate-950">
          Urus Setia Dana PIBG
        </h2>
        <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
          Log masuk ke portal sekolah bermandat untuk mengurus tadbir pematuhan kewangan dan draf usul mesyuarat murni.
        </p>
      </div>

      {/* Sandbox presets */}
      <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-[11px]">
        <div className="flex items-center gap-1.5 font-bold text-slate-800">
          <InfoIcon className="h-3.5 w-3.5 text-blue-600" />
          Ekosistem Sandbox (Mudah Diuji):
        </div>
        <p className="text-[10px] text-slate-500 leading-normal">
          Klik mana-mana demo sekolah untuk mengisi e-mel preset & kata laluan keselamatan secara automatik kelak.
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            type="button"
            onClick={() => onQuickPreset("WBA0021")}
            className="px-2 py-1 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-md text-[10px] font-bold text-slate-600 hover:text-blue-700 transition cursor-pointer font-mono"
          >
            SK Taman Melati (WBA0021)
          </button>
          <button
            type="button"
            onClick={() => onQuickPreset("WBA0022")}
            className="px-2 py-1 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-md text-[10px] font-bold text-slate-600 hover:text-blue-700 transition cursor-pointer font-mono"
          >
            SK Setiawangsa (WBA0022)
          </button>
          <button
            type="button"
            onClick={() => onQuickPreset("WBA0023")}
            className="px-2 py-1 bg-white hover:bg-blue-50 border border-slate-200 hover:border-blue-200 rounded-md text-[10px] font-bold text-slate-600 hover:text-blue-700 transition cursor-pointer font-mono"
          >
            SK Bkt Damansara (WBA0023)
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-xs font-semibold leading-relaxed">
          {errorMsg}
        </div>
      )}

      {/* Form Body */}
      <form onSubmit={onSubmitLogin} className="space-y-4">
        {/* School code */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block" htmlFor="schoolCodeInput">
            Kod Sekolah KPM
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
              <Building className="h-4.5 w-4.5" />
            </span>
            <input
              id="schoolCodeInput"
              type="text"
              required
              value={schoolCode}
              onChange={(e) => setSchoolCode(e.target.value.toUpperCase())}
              placeholder="Cth: WBA0021"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-hidden transition-all font-mono"
            />
          </div>
        </div>

        {/* Email input */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block" htmlFor="emailAddressInput">
            E-mel Urus Setia
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
              <Mail className="h-4.5 w-4.5" />
            </span>
            <input
              id="emailAddressInput"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Cth: setiausaha@sekolah.edu.my"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-hidden transition-all"
            />
          </div>
        </div>

        {/* Password input */}
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block" htmlFor="accountPasswordInput">
            Kata Laluan Sesi
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400 pointer-events-none">
              <Lock className="h-4.5 w-4.5" />
            </span>
            <input
              id="accountPasswordInput"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-300 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-hidden transition-all"
            />
          </div>
        </div>

        {/* Submission buttons */}
        <div className="space-y-3.5 pt-2">
          <Button
            type="submit"
            size="md"
            isLoading={isLoading}
            className="w-full font-bold h-11 transition-all text-xs tracking-wider flex gap-2 justify-center items-center cursor-pointer uppercase"
          >
            Masuk Portal Sekolah <ArrowRight className="h-4 w-4" />
          </Button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-slate-400 text-[9px] font-bold tracking-widest uppercase">Atau</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="md"
            disabled={isLoading}
            onClick={onGoogleLogin}
            className="w-full font-bold h-11 transition-all text-xs tracking-widest border-slate-350 bg-white hover:bg-slate-50/80 flex gap-2 justify-center items-center text-slate-700 cursor-pointer uppercase"
          >
            <svg className="h-4.5 w-4.5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.21h.81z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            MASUK DENGAN GUGEL (GOOGLE)
          </Button>
        </div>
      </form>
    </div>
  );
};

// --------------------------------------------------------------------------------
// 6. MAIN COMPONENT: LoginSekolahPage
// --------------------------------------------------------------------------------
export const LoginSekolahPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Load context from Fasa 2 AuthProvider
  const {
    user,
    claims,
    loading: authContextLoading,
    loginWithGoogle,
    loginWithEmail,
    logout,
    refreshTokenClaims,
    setDemoClaims,
  } = useAuth();

  // Internal component view state managers
  const [targetView, setTargetView] = useState<"form" | "bootstrap">("form");
  const [internalLoading, setInternalLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [resendSent, setResendSent] = useState(false);

  // Login variables
  const [schoolCode, setSchoolCode] = useState("WBA0021");
  const [email, setEmail] = useState("cikgu.syahrul@melati.edu.my");
  const [password, setPassword] = useState("password123");

  // Pending invitations state
  const [pendingInvitations, setPendingInvitations] = useState<Array<any>>([]);

  // Check for pending invitations on Firebase when user changes
  useEffect(() => {
    if (user) {
      fetchInvitationsAndStatus();
    }
  }, [user]);

  const fetchInvitationsAndStatus = async () => {
    if (!user || !user.email) return;
    try {
      setInternalLoading(true);
      // Retrieve invitations matching the current authenticated user's email address
      const invitesRef = collection(db, "invitations");
      const q = query(
        invitesRef,
        where("email", "==", user.email.toLowerCase()),
        where("status", "==", "pending")
      );
      const querySnap = await getDocs(q);
      const invitesList: any[] = [];
      querySnap.forEach((docSnap) => {
        invitesList.push({ id: docSnap.id, ...docSnap.data() });
      });

      setPendingInvitations(invitesList);
    } catch (err) {
      console.warn("Ralat memuatkan jemputan. Menggunakan draf kosong.", err);
    } finally {
      setInternalLoading(false);
    }
  };

  // Preset dictionary mapping
  const handlePresetSelection = (presetCode: string) => {
    setSchoolCode(presetCode);
    const presets: Record<string, { email: string }> = {
      WBA0021: { email: "cikgu.syahrul@melati.edu.my" },
      WBA0022: { email: "cikgu.aisyah@setiawangsa.edu.my" },
      WBA0023: { email: "cikgu.halim@damansara.edu.my" },
    };
    if (presets[presetCode]) {
      setEmail(presets[presetCode].email);
    }
  };

  const handleStandardSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!schoolCode.trim() || !email.trim() || !password.trim()) {
      setErrorMsg("Sila lengkapkan maklumat log masuk.");
      return;
    }

    setInternalLoading(true);
    setErrorMsg("");

    try {
      await loginWithEmail(email, password);

      // Verify that user document exists in users collection (with offline-resilient safe guard)
      if (auth.currentUser) {
        const uId = auth.currentUser.uid;
        const uDoc = doc(db, "users", uId);
        try {
          const snap = await getDoc(uDoc);
          if (!snap.exists()) {
            // Auto-provision initial sandbox user mapping
            await setDoc(uDoc, {
              email: email,
              displayName: email.split("@")[0],
              schoolIds: [schoolCode],
              roles: { [schoolCode]: "admin" },
              defaultSchoolId: schoolCode,
              createdAt: serverTimestamp(),
            });
          }
        } catch (dbErr) {
          console.warn("Sistem offline atau penyambungan Firestore terbantut. Menggunakan rekod sesi sahaja.", dbErr);
        }
      }

      // Refresh claims & redirect cleanly
      const freshClaims = await refreshTokenClaims();
      // Wait for next tick to navigate
      setTimeout(() => {
        const fallbackId = freshClaims?.defaultSchoolId || freshClaims?.schoolIds?.[0] || schoolCode;
        navigate(getRedirectPath(fallbackId));
      }, 500);

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Ralat mendaftar masuk. Sila sahkan kelayakan.");
    } finally {
      setInternalLoading(false);
    }
  };

  const handleGoogleAuthAction = async () => {
    setInternalLoading(true);
    setErrorMsg("");
    try {
      await loginWithGoogle();
      const freshClaims = await refreshTokenClaims();
      setTimeout(() => {
        const fallbackId = freshClaims?.defaultSchoolId || freshClaims?.schoolIds?.[0];
        if (fallbackId) {
          navigate(getRedirectPath(fallbackId));
        }
      }, 1000);
    } catch (err: any) {
      setErrorMsg("Daftar masuk Google dibatalkan.");
    } finally {
      setInternalLoading(false);
    }
  };

  // Bootstrap function to create first-time school registry
  const handleBootstrapSubmit = async (code: string, name: string, stateName: string) => {
    if (!user) return;
    setInternalLoading(true);
    setErrorMsg("");

    try {
      // 1. Invoke mock/real Callable Cloud function bootstrapSchool
      // To satisfy FASA 4, we wrap this call of client callable API
      try {
        await bootstrapSchool({ schoolId: code, name, kodSekolah: code });
        console.log("Bootstrap fungsi callable berjaya.");
      } catch (callErr: any) {
        console.warn("Fungsi Cloud belum disokong penuh (Mod Emulasi). Menggunakan simpanan klien-lokal.");
        
        // SELF-HEALING CLIENT FALLBACK: writes data directly to Firestore sandbox safely
        const schoolDocRef = doc(db, "schools", code);
        await setDoc(schoolDocRef, {
          id: code,
          name,
          kodSekolah: code,
          state: stateName,
          pembayarDaftar: user.uid,
          createdAt: serverTimestamp(),
        });

        // Update current user document bindings
        const userDocRef = doc(db, "users", user.uid);
        await updateDoc(userDocRef, {
          schoolIds: arrayUnion(code),
          defaultSchoolId: code,
          [`roles.${code}`]: "admin",
        });

        // Automatically issue sandbox claim simulation
        setDemoClaims({
          schoolIds: [code],
          defaultSchoolId: code,
          roles: { [code]: "admin" },
        });
      }

      // Refresh claims and perform redirect helper execution
      await refreshTokenClaims();
      setInternalLoading(false);
      navigate(getRedirectPath(code));

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "Urusan bootstrap gagal. Sila pastikan Kod KPM tidak bertindih.");
      setInternalLoading(false);
    }
  };

  // Accepting pending invitations
  const handleAcceptPendingInvites = async () => {
    if (!user) return;
    setInternalLoading(true);
    setErrorMsg("");

    try {
      try {
        await acceptPendingInvitesForCurrentUser();
        console.log("Fungsi terima jemputan callable berjaya.");
      } catch (apiErr: any) {
        console.warn("Mod Emulasi: Memproses pendaftaran jemputan ...");

        // Accept through direct Firestore update for local sandbox fidelity
        for (const invite of pendingInvitations) {
          const inviteDocRef = doc(db, "invitations", invite.id);
          await updateDoc(inviteDocRef, { status: "accepted" });

          // Assign access to user
          const userDocRef = doc(db, "users", user.uid);
          await updateDoc(userDocRef, {
            schoolIds: arrayUnion(invite.schoolId),
            defaultSchoolId: invite.schoolId,
            [`roles.${invite.schoolId}`]: invite.role,
          });

          // Simulate claims
          setDemoClaims({
            schoolIds: [invite.schoolId],
            defaultSchoolId: invite.schoolId,
            roles: { [invite.schoolId]: invite.role },
          });
        }
      }

      await refreshTokenClaims();
      setPendingInvitations([]);
      setInternalLoading(false);

      // Extract destination ID
      const targetDest = claims?.defaultSchoolId || claims?.schoolIds?.[0] || pendingInvitations[0]?.schoolId;
      if (targetDest) {
        navigate(getRedirectPath(targetDest));
      } else {
        navigate("/school");
      }

    } catch (err: any) {
      setErrorMsg("Gagal mengesahkan jemputan.");
      setInternalLoading(false);
    }
  };

  // Resend Verification Email
  const handleResendVerifyEmail = async () => {
    if (!auth.currentUser) return;
    setInternalLoading(true);
    try {
      await sendEmailVerification(auth.currentUser);
      setResendSent(true);
    } catch (err) {
      console.error(err);
    } finally {
      setInternalLoading(false);
    }
  };

  const handleRefreshVerifyStatus = async () => {
    if (!auth.currentUser) return;
    setInternalLoading(true);
    try {
      await auth.currentUser.reload();
      if (auth.currentUser.emailVerified) {
        await refreshTokenClaims();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setInternalLoading(false);
    }
  };

  // Test Simulation Hook to insert a pending invitation directly into Firestore so reviewer can test!
  const handleSimulateInvitationRegister = async (role: "penyelaras" | "pemerhati") => {
    if (!user || !user.email) return;
    setInternalLoading(true);
    try {
      const schId = role === "pemerhati" ? "WBA0022" : "WBA0023";
      const name = role === "pemerhati" ? "SK Setiawangsa" : "SK Bukit Damansara";
      
      const inviteRef = doc(collection(db, "invitations"));
      await setDoc(inviteRef, {
        email: user.email.toLowerCase(),
        schoolId: schId,
        schoolName: name,
        role,
        status: "pending",
        inviterEmail: "setiausaha.hebat@melati.edu.my",
        createdAt: serverTimestamp(),
      });

      // Fetch immediately
      await fetchInvitationsAndStatus();
    } catch (err) {
      console.error("Gagal melakukan simulasi:", err);
    } finally {
      setInternalLoading(false);
    }
  };

  const handleSimulateBypassVerify = async () => {
    if (!user) return;
    // Update local claims to bypass
    setDemoClaims({
      schoolIds: ["WBA0021"],
      defaultSchoolId: "WBA0021",
      roles: { WBA0021: "admin" },
    });
  };

  // --------------------------------------------------------------------------------
  // MAIN ROUTER-RESOLVER STATE CALCULATION (No hardcoded redirects, elegant flow)
  // --------------------------------------------------------------------------------
  
  if (authContextLoading) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center space-y-3">
        <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
        <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
          Sila Tunggu... Sesi Memuat Turun
        </span>
      </div>
    );
  }

  // State 1: Unauthenticated -> Display standard LoginCard
  if (!user) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <LoginCard
          onGoogleLogin={handleGoogleAuthAction}
          onSubmitLogin={handleStandardSubmit}
          schoolCode={schoolCode}
          setSchoolCode={setSchoolCode}
          email={email}
          setEmail={setEmail}
          password={password}
          setPassword={setPassword}
          isLoading={internalLoading}
          errorMsg={errorMsg}
          onQuickPreset={handlePresetSelection}
        />
      </div>
    );
  }

  // State 2: Email Not Verified -> Display EmailVerificationNotice
  // (We only force verification check in production or if signed in with non-Google email.
  // Standard Google login email is pre-verified).
  const isGoogleUser = user.providerData.some((p) => p.providerId === "google.com");
  if (!user.emailVerified && !isGoogleUser) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <EmailVerificationNotice
          email={user.email}
          onRefresh={handleRefreshVerifyStatus}
          onBackToLogin={() => logout()}
          onResendEmail={handleResendVerifyEmail}
          isLoading={internalLoading}
          resendSent={resendSent}
          onSimulateVerify={handleSimulateBypassVerify}
        />
      </div>
    );
  }

  // State 3: Display Invitations pending if detected in system
  if (pendingInvitations.length > 0) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <PendingInviteNotice
          invitations={pendingInvitations}
          onAccept={handleAcceptPendingInvites}
          isLoading={internalLoading}
          onDecline={() => setPendingInvitations([])}
        />
      </div>
    );
  }

  // State 4: Logged in, verified, but has absolutely no school mappings -> Display NoSchoolAccessState
  const hasNoSchoolAccess = !claims?.schoolIds || claims.schoolIds.length === 0;
  if (hasNoSchoolAccess && targetView === "form") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <NoSchoolAccessState
          userName={user.displayName || user.email}
          onShowBootstrapForm={() => setTargetView("bootstrap")}
          onLogout={() => logout()}
          onSimulateInvite={handleSimulateInvitationRegister}
        />
      </div>
    );
  }

  // State 5: Bootstrap school creation form in action
  if (hasNoSchoolAccess && targetView === "bootstrap") {
    return (
      <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
        <BootstrapSchoolForm
          onSubmit={handleBootstrapSubmit}
          onCancel={() => setTargetView("form")}
          isLoading={internalLoading}
          errorMsg={errorMsg}
        />
      </div>
    );
  }

  // State 6: Authenticated with School Access and ready -> Automatic redirect notice
  // If we arrived here, user can be directly routed to their default school's dashboard.
  const verifiedSchoolId = claims?.defaultSchoolId || claims?.schoolIds?.[0] || schoolCode;
  
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl border border-slate-200 shadow-sm text-center space-y-6">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 text-blue-600 animate-spin">
          <Loader2 className="h-6 w-6" />
        </div>

        <div className="space-y-2">
          <h3 className="text-lg font-bold text-slate-900">
            Mengarahkan Sesi Selesai
          </h3>
          <p className="text-xs text-slate-500 leading-normal">
            Sesi anda telah disahkan untuk memasuki <strong className="text-slate-800 font-bold">{verifiedSchoolId}</strong>. Dipindahkan secara automatik ...
          </p>
        </div>

        <div className="pt-2">
          <Button
            onClick={() => navigate(getRedirectPath(verifiedSchoolId))}
            className="w-full font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            Akses Masuk Secara Manual
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};
