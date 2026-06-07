import React from "react";
import { Link } from "react-router-dom";
import { FolderOpen, FileText, CheckCircle, AlertCircle, Sparkles, HelpCircle, ArrowUpRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "../../ui/Card";
import { Badge } from "../../ui/Badge";

export interface ComplianceDoc {
  id: string;
  name: string;
  category: string;
  status: "verified" | "pending" | "missing_or_draft";
  updatedAt?: string;
  fileSize?: string;
}

export interface RequiredDocumentsPanelProps {
  loading?: boolean;
  error?: boolean;
  empty?: boolean;
  schoolId: string;
  documents?: ComplianceDoc[];
}

export const RequiredDocumentsPanel: React.FC<RequiredDocumentsPanelProps> = ({
  loading = false,
  error = false,
  empty = false,
  schoolId,
  documents = [],
}) => {
  if (loading) {
    return (
      <Card id="required-documents-panel">
        <CardHeader className="pb-3 border-b border-slate-100 animate-pulse">
          <div className="h-5 bg-slate-200 rounded-sm w-36" />
        </CardHeader>
        <CardContent className="p-6 space-y-3.5 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 bg-slate-100 rounded-lg w-full" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card id="required-documents-panel">
        <CardContent className="p-8 text-center space-y-2 text-red-700">
          <AlertCircle className="h-8 w-8 text-red-500 mx-auto" />
          <h4 className="text-sm font-bold">Gagal Mengesan Fail Kuari</h4>
          <p className="text-xs text-slate-500 font-medium">Bilik fail maya atau direktori storan Cloud Firebase gagal dibuka.</p>
        </CardContent>
      </Card>
    );
  }

  const activeDocs = empty ? [] : documents;

  const getStatusBadge = (status: ComplianceDoc["status"]) => {
    switch (status) {
      case "verified":
        return <Badge variant="success">Sah & Lengkap</Badge>;
      case "pending":
        return <Badge variant="warning">Sedang Disemak</Badge>;
      case "missing_or_draft":
        return <Badge variant="danger">Tiada / Draf</Badge>;
      default:
        return <Badge variant="neutral">N/A</Badge>;
    }
  };

  return (
    <Card id="required-documents-panel" className="flex flex-col justify-between h-full hover:border-slate-300">
      <div>
        <CardHeader className="py-4 border-b border-slate-100 flex flex-row items-center justify-between">
          <CardTitle className="text-slate-900 flex items-center gap-2 text-sm font-bold">
            <FolderOpen className="h-4.5 w-4.5 text-indigo-500" />
            Pemfailan Dokumen Wajib Kemas
          </CardTitle>
          <Link
            to={`/sekolah/${schoolId}/documents`}
            className="text-[10px] bg-slate-100 hover:bg-slate-200 text-slate-650 font-bold px-2 py-1 rounded transition flex items-center gap-0.5"
          >
            Bilik Fail <ArrowUpRight className="h-3 w-3" />
          </Link>
        </CardHeader>

        <CardContent className="p-5">
          {activeDocs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-6 text-center space-y-2.5">
              <div className="bg-slate-50 text-slate-400 p-3.5 rounded-full">
                <FolderOpen className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-slate-800">Senarai Fail Kosong</h4>
                <p className="text-[10px] text-slate-500 max-w-xs mx-auto">
                  Belum ada sebarang fail atau pekeliling dimuat naik semula ke portal. Sila sedia lampirkan fail PDF.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {activeDocs.map((doc) => (
                <div
                  key={doc.id}
                  className="p-3 bg-slate-50 hover:bg-indigo-50/10 border border-slate-200 rounded-xl flex items-center justify-between gap-3.5 transition-all text-xs"
                >
                  <div className="flex items-center gap-3 overflow-hidden min-w-0">
                    <div className="h-8.5 w-8.5 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="overflow-hidden min-w-0">
                      <h4 className="font-bold text-slate-800 truncate leading-snug">
                        {doc.name}
                      </h4>
                      <p className="text-[9.5px] text-slate-450 truncate">
                        {doc.category} {doc.fileSize ? `• ${doc.fileSize}` : ""}
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    {getStatusBadge(doc.status)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </div>
    </Card>
  );
};
