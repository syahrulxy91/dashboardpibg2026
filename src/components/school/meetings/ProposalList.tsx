import React, { useState } from "react";
import { Plus, CheckSquare, MessageSquare, Award, ThumbsUp, Trash2, X, AlertOctagon } from "lucide-react";
import { Proposal } from "../../../types/meeting";
import { Badge } from "../../ui/Badge";

export interface ProposalListProps {
  proposals: Proposal[];
  onAddProposal?: (proposer: string, description: string) => void;
  onRemoveProposal?: (id: string) => void;
  isSecretary: boolean;
}

export const ProposalList: React.FC<ProposalListProps> = ({
  proposals,
  onAddProposal,
  onRemoveProposal,
  isSecretary,
}) => {
  const [proposer, setProposer] = useState("");
  const [description, setDescription] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!proposer.trim() || !description.trim()) {
      setErrorMsg("Sila isi nama pembawa usul dan ringkasan usul.");
      return;
    }

    if (onAddProposal) {
      onAddProposal(proposer.trim(), description.trim());
      setProposer("");
      setDescription("");
      setShowAddForm(false);
    }
  };

  const getProposalStatusBadge = (status: Proposal["status"]) => {
    switch (status) {
      case "diterima":
        return <Badge variant="success">Diterima</Badge>;
      case "ditolak":
        return <Badge variant="danger">Ditolak</Badge>;
      case "perbincangan":
      default:
        return <Badge variant="warning">Perbincangan</Badge>;
    }
  };

  return (
    <div className="space-y-4" id="proposal-list-component">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <h4 className="text-xs font-bold text-slate-805 flex items-center gap-1.5">
          <CheckSquare className="h-4 w-4 text-slate-500" />
          Senarai Usul, Cadangan & Resolusi ({proposals.length})
        </h4>
        {isSecretary && !showAddForm && (
          <button
            type="button"
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center gap-1 text-[10px] font-bold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100/70 border border-blue-100 px-2 py-1 rounded-lg transition shrink-0 cursor-pointer"
          >
            <Plus className="h-3 w-3" /> Tambah Usul
          </button>
        )}
      </div>

      {showAddForm && (
        <form onSubmit={handleSubmit} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <h5 className="text-[10.5px] font-bold text-slate-700 uppercase tracking-wide">Pendaftaran Usul Baru</h5>
            <button
              type="button"
              onClick={() => setShowAddForm(false)}
              className="text-slate-400 hover:text-slate-600"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            <div className="space-y-0.5">
              <label className="text-[10px] font-bold text-slate-600 block">Pembawa Usul / Pembentang</label>
              <input
                type="text"
                value={proposer}
                onChange={(e) => setProposer(e.target.value)}
                placeholder="Cth: Puan Hajah Fatimah (Wakili Biro Kebajikan)"
                className="w-full px-2.5 py-1.5 bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 font-semibold"
              />
            </div>

            <div className="space-y-0.5">
              <label className="text-[10px] font-bold text-slate-600 block">Ringkasan Cadangan / Usul</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                placeholder="Perincikan usul penyediaan sumbangan kebajikan bagi pelajar dari keluarga B40..."
                className="w-full px-2.5 py-1.5 bg-white text-xs border border-slate-200 rounded-lg outline-hidden focus:ring-1 focus:ring-blue-500 font-medium"
              />
            </div>

            {errorMsg && (
              <div className="p-1 px-2 bg-red-50 border border-red-200 rounded text-[9.5px] text-red-700 font-semibold flex items-center gap-1">
                <AlertOctagon className="h-3 w-3 text-red-500 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-2.5 py-1 bg-slate-205 text-slate-700 rounded text-[10px] font-bold hover:bg-slate-300 transition"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-3 py-1 bg-blue-600 text-white rounded text-[10px] font-bold hover:bg-blue-500 transition"
              >
                Simpan Usul
              </button>
            </div>
          </div>
        </form>
      )}

      {proposals.length === 0 ? (
        <div className="p-6 bg-slate-50 border border-dashed border-slate-200 rounded-xl text-center text-slate-450 text-[11px] leading-relaxed">
          Tiada usul rasmi direkodkan dalam sesi ini.
        </div>
      ) : (
        <div className="space-y-2.5">
          {proposals.map((prop) => (
            <div
              key={prop.id}
              className="p-3 bg-white border border-slate-200 rounded-xl hover:border-slate-350 transition flex items-start gap-3 text-xs"
            >
              <div className="p-1.5 bg-blue-50 text-blue-600 rounded-lg shrink-0 mt-0.5">
                <MessageSquare className="h-3.5 w-3.5" />
              </div>

              <div className="space-y-1.5 flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className="font-bold text-slate-800 text-[11px] font-sans">
                    Pembawa: <strong className="text-slate-950 underline decoration-blue-100">{prop.proposer}</strong>
                  </span>
                  {getProposalStatusBadge(prop.status)}
                </div>

                <p className="text-slate-600 text-[11px] leading-relaxed font-medium">
                  {prop.description}
                </p>

                {(prop.votesFor !== undefined || prop.votesAgainst !== undefined) && (
                  <div className="flex items-center gap-2 text-[10px] text-slate-455 font-mono select-none">
                    <ThumbsUp className="h-3 w-3 text-slate-400" />
                    <span>Setuju: <strong className="text-slate-700">{prop.votesFor || 0}</strong></span>
                    <span>•</span>
                    <span>Bantah: <strong className="text-slate-700">{prop.votesAgainst || 0}</strong></span>
                  </div>
                )}
              </div>

              {isSecretary && onRemoveProposal && (
                <button
                  type="button"
                  onClick={() => onRemoveProposal(prop.id)}
                  className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg transition shrink-0 hover:bg-red-50"
                  title="Hapus Usul"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
