import React, { useState } from "react";
import { X, User, Briefcase, Mail, Phone, Users, ShieldCheck, Tag } from "lucide-react";
import { Member, MemberCategory, MemberStatus } from "../../../types/member";

interface MemberFormProps {
  initialMember?: Member | null;
  onSubmit: (memberData: Omit<Member, "id" | "joinedDate">) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export const MemberForm: React.FC<MemberFormProps> = ({
  initialMember,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const [name, setName] = useState(initialMember?.name || "");
  const [category, setCategory] = useState<MemberCategory>(initialMember?.category || "Ibu Bapa");
  const [email, setEmail] = useState(initialMember?.email || "");
  const [phone, setPhone] = useState(initialMember?.phone || "");
  const [role, setRole] = useState(initialMember?.role || "");
  const [status, setStatus] = useState<MemberStatus>(initialMember?.status || "Aktif");

  const [validationError, setValidationError] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    // Simple validation
    if (!name.trim()) {
      setValidationError("Nama penuh wajib diisi.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setValidationError("Emel tidak sah atau tidak lengkap.");
      return;
    }
    if (!phone.trim()) {
      setValidationError("Sila masukkan nombor telefon yang sah.");
      return;
    }
    if (!role.trim()) {
      setValidationError("Sila nyatakan jawatan umum / peranan ahli.");
      return;
    }

    const payload = {
      name: name.trim(),
      category,
      email: email.trim(),
      phone: phone.trim(),
      role: role.trim(),
      status,
      positionId: initialMember?.positionId, // Preserve assignment state
    };

    onSubmit(payload);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm" id="member-register-form">
      {/* Form Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-blue-50 text-blue-600 flex items-center justify-center rounded-lg">
            <User className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-tight">
              {initialMember ? "Kemaskini Profil Ahli" : "Pendaftaran Profil Ahli Baru"}
            </h3>
            <p className="text-[10px] text-slate-500 font-medium">Urus Kelayakan Keahlian Pemuafakatan Komuniti</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-650 transition cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Form Submission */}
      <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-sans">
        {/* Full Name */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-700 block" htmlFor="memberName">
            Nama Penuh Rasmi (Sama Seperti Kad Pengenalan)
          </label>
          <input
            id="memberName"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Cth: Dr. Ahmad Fauzi bin Razak"
            className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold text-slate-900"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Sector Category Selection */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="memberCategory">
              Kategori Sektor Wakilan
            </label>
            <select
              id="memberCategory"
              value={category}
              onChange={(e) => setCategory(e.target.value as MemberCategory)}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-semibold"
            >
              <option value="Ibu Bapa">Ibu Bapa / Penjaga</option>
              <option value="Guru">Pendidik / Staf Sekolah (Guru)</option>
              <option value="Masyarakat">Masyarakat Awam</option>
              <option value="NGO">Badan NGO / Agensi Luar</option>
            </select>
          </div>

          {/* General Role */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="memberRole">
              Jawatan Umum / Pekerjaan
            </label>
            <input
              id="memberRole"
              type="text"
              required
              value={role}
              onChange={(e) => setRole(e.target.value)}
              placeholder="Cth: Jurutera Perisian / Guru Penolong Kanan"
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-semibold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Email Address */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="memberEmail">
              Alamat Emel Keahlian
            </label>
            <input
              id="memberEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Cth: ahmadfauzi@gmail.com"
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-semibold text-slate-900"
            />
          </div>

          {/* Phone Number */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="memberPhone">
              Nombor Telefon Hubungan
            </label>
            <input
              id="memberPhone"
              type="text"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Cth: +60 12-345 6789"
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-semibold"
            />
          </div>
        </div>

        {/* Status Selection */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
            <div>
              <p className="text-[11px] font-bold text-slate-750">Tahap Kebenaran Fail Rekod</p>
              <p className="text-[9.5px] text-slate-500">Kredibiliti ahli dikawal di bawah Perlembagaan PIBG KPM.</p>
            </div>
          </div>
          
          <div className="space-y-1 col-span-1">
            <label className="text-[10px] font-bold text-slate-600 block" htmlFor="memberStatus">
              Bersetuju / Status Keahlian
            </label>
            <select
              id="memberStatus"
              value={status}
              onChange={(e) => setStatus(e.target.value as MemberStatus)}
              className="w-full px-2 py-1.5 bg-white text-[11px] border border-slate-200 rounded-md font-bold focus:ring-1 focus:ring-blue-500 cursor-pointer"
            >
              <option value="Aktif">Aktif Berdaftar (Aktif)</option>
              <option value="Tidak Aktif">Tidak Aktif Penyertaan (Tidak Aktif)</option>
              <option value="Digantung">Digantung Hak Suara (Digantung)</option>
            </select>
          </div>
        </div>

        {/* Validation Errors check representation */}
        {validationError && (
          <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-[10px] text-red-700 font-bold">
            {validationError}
          </div>
        )}

        {/* Action Buttons Row */}
        <div className="flex gap-2.5 pt-2 border-t border-slate-100 justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 rounded-xl font-bold transition cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition cursor-pointer"
          >
            {isSubmitting ? "Menyimpan Maklumat..." : "Simpan Profil Ahli"}
          </button>
        </div>
      </form>
    </div>
  );
};
