import React from "react";
import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, ChevronRight, FileSpreadsheet, ArrowUpRight, HelpCircle, AlertCircle } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/Card";
import { Badge } from "../../ui/Badge";
import { Button } from "../../ui/Button";

export interface DashboardMeeting {
  id: string;
  title: string;
  dateTime: string;
  venue: string;
  agenda: string[];
  expectedAttendees: number;
}

export interface UpcomingMeetingPanelProps {
  loading?: boolean;
  error?: boolean;
  empty?: boolean;
  schoolId: string;
  meeting?: DashboardMeeting | null;
  onAddMeetingClick?: () => void; // Connects to the main primary CTA
}

export const UpcomingMeetingPanel: React.FC<UpcomingMeetingPanelProps> = ({
  loading = false,
  error = false,
  empty = false,
  schoolId,
  meeting,
  onAddMeetingClick,
}) => {
  if (loading) {
    return (
      <Card id="upcoming-meeting-panel">
        <CardHeader className="pb-3 border-b border-slate-100">
          <div className="h-5 bg-slate-200 rounded-sm w-36 animate-pulse" />
        </CardHeader>
        <CardContent className="p-6 space-y-4">
          <div className="h-6 bg-slate-200 rounded-sm w-3/4 animate-pulse" />
          <div className="space-y-2">
            <div className="h-4 bg-slate-100 rounded-sm w-1/2 animate-pulse" />
            <div className="h-4 bg-slate-100 rounded-sm w-1/3 animate-pulse" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card id="upcoming-meeting-panel">
        <CardContent className="p-8 text-center space-y-2 text-red-700">
          <AlertCircle className="h-8 w-8 text-red-500 mx-auto" />
          <h4 className="text-sm font-bold">Gagal Mencari Maklumat Mesyuarat</h4>
          <p className="text-xs text-slate-500 font-medium">Sambungan data Firebase terputus. Sila muat semula halaman utama.</p>
        </CardContent>
      </Card>
    );
  }

  const activeMeeting = empty ? null : meeting;

  return (
    <Card id="upcoming-meeting-panel" className="flex flex-col justify-between h-full hover:border-slate-300">
      <div>
        <CardHeader className="py-4 border-b border-slate-100 flex flex-row items-center justify-between">
          <CardTitle className="text-slate-900 flex items-center gap-2 text-sm font-bold">
            <Calendar className="h-4.5 w-4.5 text-amber-500" />
            Penjadualan Mesyuarat Terdekat
          </CardTitle>
          <Badge variant={activeMeeting ? "warning" : "secondary"}>
            {activeMeeting ? "Berjadual" : "Tiada Tempahan"}
          </Badge>
        </CardHeader>

        <CardContent className="p-5">
          {!activeMeeting ? (
            <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
              <div className="bg-slate-50 text-slate-400 p-3 rounded-full">
                <Calendar className="h-6 w-6" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-800">Tiada Rekod Mesyuarat Aktif</h4>
                <p className="text-[10px] text-slate-500 max-w-xs leading-normal">
                  Belum ada mesyuarat jawatankuasa dirasmikan di portal. Pilih butang di bawah untuk merancang panggilan mesyuarat murni.
                </p>
              </div>
              {onAddMeetingClick && (
                <Button
                  onClick={onAddMeetingClick}
                  variant="primary"
                  size="xs"
                  className="font-bold text-[10px] uppercase cursor-pointer"
                >
                  Rancang Mesyuarat Pertama
                </Button>
              )}
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900 leading-snug">
                  {activeMeeting.title}
                </h4>
                <div className="mt-2.5 space-y-1.5 text-[11.5px] text-slate-500">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span className="font-semibold text-slate-700">{activeMeeting.dateTime}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>{activeMeeting.venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                    <span>Anggaran Ahli: <strong className="text-slate-800">{activeMeeting.expectedAttendees} orang</strong></span>
                  </div>
                </div>
              </div>

              {/* Agenda sublist */}
              <div className="space-y-1.5 pt-3 border-t border-slate-100">
                <span className="text-[9.5px] font-bold text-slate-400 uppercase tracking-widest block">
                  Syllabus / Agenda utama:
                </span>
                <ul className="space-y-1">
                  {activeMeeting.agenda.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                      <span className="text-blue-500 font-bold shrink-0">{idx + 1}.</span>
                      <span className="line-clamp-1">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </CardContent>
      </div>

      {activeMeeting && (
        <div className="px-5 pb-5 pt-1">
          <Link
            to={`/sekolah/${schoolId}/meetings`}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-slate-50 hover:bg-slate-100 rounded-lg text-xs font-bold text-slate-700 hover:text-slate-950 border border-slate-200 hover:border-slate-300 transition"
          >
            <FileSpreadsheet className="h-3.5 w-3.5 text-slate-500" />
            Urus Sesi & Edarkan Notis
            <ChevronRight className="h-3 w-3" />
          </Link>
        </div>
      )}
    </Card>
  );
};
