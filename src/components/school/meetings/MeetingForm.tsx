import React, { useState } from "react";
import { X, Calendar, MapPin, Users, HelpCircle, FileText, Sparkles, Sliders } from "lucide-react";
import { Meeting, MeetingType, MeetingStatus, MinutesApprovalStatus } from "../../../types/meeting";

export interface MeetingFormProps {
  initialMeeting?: Meeting | null;
  onSubmit: (meetingData: Omit<Meeting, "id" | "schoolId" | "attendance" | "proposals">) => void;
  onCancel: () => void;
  isSubmitting?: boolean;
}

export const MeetingForm: React.FC<MeetingFormProps> = ({
  initialMeeting,
  onSubmit,
  onCancel,
  isSubmitting = false,
}) => {
  const [title, setTitle] = useState(initialMeeting?.title || "");
  const [type, setType] = useState<MeetingType>(initialMeeting?.type || "AJK");
  const [date, setDate] = useState(initialMeeting?.date || "");
  const [time, setTime] = useState(initialMeeting?.time || "");
  const [venue, setVenue] = useState(initialMeeting?.venue || "");
  const [quorumRequired, setQuorumRequired] = useState(initialMeeting?.quorumRequired || 15);
  const [noticeIssued, setNoticeIssued] = useState(initialMeeting?.noticeIssued || false);
  const [status, setStatus] = useState<MeetingStatus>(initialMeeting?.status || "Draf");
  const [minutesStatus, setMinutesStatus] = useState<MinutesApprovalStatus>(initialMeeting?.minutesStatus || "Tiada");
  const [rawAgenda, setRawAgenda] = useState(initialMeeting?.agenda ? initialMeeting.agenda.join("\n") : "");

  const [errorMsg, setErrorMsg] = useState("");

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!title.trim()) {
      setErrorMsg("Tajuk mesyuarat wajib diisi.");
      return;
    }
    if (!date) {
      setErrorMsg("Tarikh mesyuarat wajib ditentukan.");
      return;
    }
    if (!time) {
      setErrorMsg("Masa mesyuarat wajib ditentukan.");
      return;
    }
    if (!venue.trim()) {
      setErrorMsg("Tempat bermesyuarat wajib ditentukan.");
      return;
    }

    const agendaArray = rawAgenda
      .split("\n")
      .map((item) => item.trim())
      .filter((item) => item.length > 0);

    const dataPayload = {
      title: title.trim(),
      type,
      date,
      time,
      venue: venue.trim(),
      quorumRequired: Number(quorumRequired),
      quorumPresentCount: initialMeeting?.quorumPresentCount || 0,
      noticeIssued,
      noticeDate: noticeIssued ? new Date().toLocaleDateString("ms-MY") : undefined,
      status,
      minutesStatus,
      agenda: agendaArray,
    };

    onSubmit(dataPayload);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm" id="meeting-register-form">
      {/* Form header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 bg-blue-50 text-blue-600 flex items-center justify-center rounded-lg">
            <Sliders className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-tight">
              {initialMeeting ? "Kemaskini Rekod Mesyuarat" : "Rencana Sidang Mesyuarat Baru"}
            </h3>
            <p className="text-[10px] text-slate-500 font-medium">Borang Penyediaan Berkuatkuasa Jawatankuasa PIBG</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onCancel}
          className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-650 transition"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Inputs Form */}
      <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-sans">
        
        {/* Title input */}
        <div className="space-y-1">
          <label className="text-[11px] font-bold text-slate-700 block" htmlFor="formTitle">
            Tajuk Rasmi Mesyuarat
          </label>
          <input
            id="formTitle"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Cth: Mesyuarat Agung Jawatankuasa PIBG Kali Ke-3"
            className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition-all font-semibold text-slate-900"
          />
        </div>

        {/* Horizontal grid parameters */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Type Selector (MAT, AJK, EGM) */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="formType">
              Jenis Mesyuarat
            </label>
            <select
              id="formType"
              value={type}
              onChange={(e) => setType(e.target.value as MeetingType)}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-semibold"
            >
              <option value="MAT">MAT (Mesyuarat Agung Tahunan)</option>
              <option value="AJK">AJK (Mesyuarat Jawatankuasa)</option>
              <option value="EGM">EGM (Mesyuarat Agung Khas)</option>
            </select>
          </div>

          {/* Date Picker */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="formDate">
              Tarikh Sidang
            </label>
            <input
              id="formDate"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-505 transition font-semibold"
            />
          </div>

          {/* Time Picker */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="formTime">
              Sesi Waktu
            </label>
            <input
              id="formTime"
              type="text"
              required
              value={time}
              placeholder="Cth: 09:30 AM atau 02:45 PM"
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-semibold"
            />
          </div>

        </div>

        {/* Venue & Quorum controls row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Venue (Tempat) */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="formVenue">
              Lokasi / Tempat Sesi
            </label>
            <input
              id="formVenue"
              type="text"
              required
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              placeholder="Cth: Bilik Gerakan SK Taman Melati / Google Meet"
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-semibold"
            />
          </div>

          {/* Quorum required */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-700 block" htmlFor="formQuorum">
              Korum Minima Diperlukan
            </label>
            <input
              id="formQuorum"
              type="number"
              min={1}
              required
              value={quorumRequired}
              onChange={(e) => setQuorumRequired(Number(e.target.value))}
              className="w-full px-3 py-2 bg-slate-50 hover:bg-slate-100/50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-505 transition font-semibold"
            />
          </div>

        </div>

        {/* Agenda Section */}
        <div className="space-y-1">
          <div className="flex items-center justify-between pb-0.5">
            <label className="text-[11px] font-bold text-slate-700 block">
              Agenda Mesyuarat (Satu agenda sebaris)
            </label>
            <span className="text-[9.5px] text-slate-450 italic">Tekan Enter untuk baris baru</span>
          </div>
          <textarea
            rows={4}
            value={rawAgenda}
            onChange={(e) => setRawAgenda(e.target.value)}
            placeholder="1. Ucapan Alu-aluan Pengerusi PIBG&#10;2. Pengesahan Minit Mesyuarat Lepas&#10;3. Perbincangan Laporan Kewangan Suku Pertama&#10;4. Hal-hal Lain / Cadangan Kebajikan"
            className="w-full px-3 py-2 bg-slate-20/50 hover:bg-slate-50 focus:bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 transition font-medium"
          />
        </div>

        {/* Toggles Status & Notice issued */}
        <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="flex items-center gap-2">
            <input
              id="formNotice"
              type="checkbox"
              checked={noticeIssued}
              onChange={(e) => setNoticeIssued(e.target.checked)}
              className="h-4 w-4 bg-white text-blue-600 rounded-md border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="formNotice" className="text-[11px] font-bold text-slate-700 shrink-0 cursor-pointer">
              Notis Panggilan Dikeluarkan
            </label>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-600 block" htmlFor="formStatus">
              Status Sidang
            </label>
            <select
              id="formStatus"
              value={status}
              onChange={(e) => setStatus(e.target.value as MeetingStatus)}
              className="px-2 py-1 bg-white text-[11px] border border-slate-200 rounded-md font-bold focus:ring-1 focus:ring-blue-500"
            >
              <option value="Draf">Draf Rencana (Draf)</option>
              <option value="Panggilan">Edaran Notis (Panggilan)</option>
              <option value="Sedang_Berlangsung">Sedang Bersidang (Sedang_Berlangsung)</option>
              <option value="Draf_Minit">Menunggu Minit Disunting (Draf_Minit)</option>
              <option value="Selesai">Mesyuarat Selesai (Selesai)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-slate-600 block" htmlFor="formMinit">
              Status Fail Minit
            </label>
            <select
              id="formMinit"
              value={minutesStatus}
              onChange={(e) => setMinutesStatus(e.target.value as MinutesApprovalStatus)}
              className="px-2 py-1 bg-white text-[11px] border border-slate-205 rounded-md font-bold focus:ring-1 focus:ring-blue-500"
            >
              <option value="Tiada">Minit Belum Ada (Tiada)</option>
              <option value="Draf">Draf Sedia Disunting (Draf)</option>
              <option value="Menunggu_Tandatangan">Menunggu Tandatangan GB (Menunggu_Tandatangan)</option>
              <option value="Disahkan">Telah Disahkan (Disahkan)</option>
            </select>
          </div>

        </div>

        {/* Validation Errors representation */}
        {errorMsg && (
          <div className="p-2.5 bg-red-50 border border-red-200 rounded-lg text-[10px] text-red-700 font-bold">
            {errorMsg}
          </div>
        )}

        {/* Submissions Action Row */}
        <div className="flex gap-2.5 pt-2 border-t border-slate-100 justify-end">
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="px-4 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-700 rounded-xl font-bold transition"
          >
            Batal
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold transition"
          >
            {isSubmitting ? "Menyimpan Sesi..." : "Simpan Sesi Mesyuarat"}
          </button>
        </div>

      </form>
    </div>
  );
};
