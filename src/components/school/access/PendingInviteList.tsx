import React from "react";
import { Mail, Clock, Trash2, ArrowUpRight, HelpCircle, AlertCircle, Send } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/Card";
import { Badge } from "../../ui/Badge";

export interface PendingInvite {
  id: string;
  email: string;
  role: "principal" | "pk_pentadbiran" | string;
  invitedAt: string;
}

export interface PendingInviteListProps {
  invites: PendingInvite[];
  onCancelInvite: (invite: PendingInvite) => void;
  isSecretary: boolean;
  loading?: boolean;
}

const ROLE_LABELS_MAP: Record<string, string> = {
  principal: "Guru Besar (MOE)",
  pk_pentadbiran: "PK Pentadbiran (MOE)",
};

export const PendingInviteList: React.FC<PendingInviteListProps> = ({
  invites,
  onCancelInvite,
  isSecretary,
  loading = false,
}) => {
  return (
    <Card id="pending-invite-list" className="hover:border-slate-300">
      <CardHeader className="py-4 border-b border-slate-100 flex flex-row items-center justify-between">
        <CardTitle className="text-slate-900 flex items-center gap-2 text-sm font-bold">
          <Send className="h-4.5 w-4.5 text-blue-500 animate-pulse" />
          Senarai Jemputan Menunggu Pengesahan
        </CardTitle>
        <Badge variant={invites.length > 0 ? "warning" : "neutral"}>
          {invites.length} Tertunggak
        </Badge>
      </CardHeader>

      <CardContent className="p-5">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-10 bg-slate-100 rounded-lg w-full" />
            <div className="h-10 bg-slate-100 rounded-lg w-full" />
          </div>
        ) : invites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-center space-y-3">
            <div className="p-3 bg-slate-50 text-slate-400 rounded-full">
              <Mail className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">Tiada Jemputan Aktif</h4>
              <p className="text-[10px] text-slate-500 max-w-xs leading-normal">
                Semua surat perwakilan undangan telah diterima atau tiada permohonan tertunggak dikesan buat masa sekarang.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {invites.map((invite) => (
              <div
                key={invite.id}
                className="p-3.5 bg-slate-50 hover:bg-slate-100/50 border border-slate-200 rounded-xl flex items-center justify-between gap-3 text-xs transition"
              >
                <div className="overflow-hidden min-w-0 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-slate-800 truncate leading-tight">
                      {invite.email}
                    </span>
                    <span className="text-[9px] font-bold text-blue-600 bg-blue-50 border border-blue-105 px-1.5 py-0.5 rounded leading-none">
                      {ROLE_LABELS_MAP[invite.role] || invite.role}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1 text-[10px] text-slate-450 leading-none">
                    <Clock className="h-3 w-3" />
                    <span>Dihantar pada {invite.invitedAt}</span>
                  </div>
                </div>

                {isSecretary ? (
                  <button
                    type="button"
                    onClick={() => onCancelInvite(invite)}
                    className="p-2 bg-white hover:bg-red-50 hover:text-red-600 border border-slate-200 hover:border-red-200 text-slate-500 rounded-lg transition shrink-0 cursor-pointer"
                    title="Batalkan Undangan"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="p-2 bg-slate-100 border border-slate-200 text-slate-400 rounded-lg shrink-0 cursor-not-allowed opacity-60"
                    title="Hanya Setiausaha PIBG berhak membatalkan undangan"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
