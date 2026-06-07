import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { Button } from "../../components/ui/Button";
import { SearchInput } from "../../components/ui/SearchInput";
import { EmptyState } from "../../components/ui/EmptyState";
import {
  Folder,
  FolderOpen,
  File,
  FileText,
  FileImage,
  UploadCloud,
  Trash2,
  Download,
  Search,
  Filter,
  X,
  PlusCircle,
  FolderSync
} from "lucide-react";
import { mockKabinetFiles } from "../../data/mockSchoolDashboard";
import { KabinetFile } from "../../types/schoolDashboard";

// ==========================================
// Sub-component 1: DocumentGrid
// ==========================================
interface DocumentGridProps {
  files: KabinetFile[];
  onDownload: (file: KabinetFile) => void;
  onDelete: (id: string) => void;
}

export const DocumentGrid: React.FC<DocumentGridProps> = ({ files, onDownload, onDelete }) => {
  if (files.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg">
        <p className="text-sm text-slate-500 font-medium">Tiada sebarang fail digital disenaraikan di bawah tab kategori ini.</p>
      </div>
    );
  }

  // Get File Type Icon
  const getFileIcon = (ext: string) => {
    switch (ext) {
      case "PDF":
        return <FileText className="h-10 w-10 text-rose-500" />;
      case "XLSX":
        return <FolderSync className="h-10 w-10 text-emerald-600" />;
      case "PNG":
        return <FileImage className="h-10 w-10 text-indigo-500" />;
      default:
        return <File className="h-10 w-10 text-slate-400" />;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="document-grid">
      {files.map((file) => (
        <Card key={file.id} hoverable className="relative group overflow-hidden border border-slate-200 hover:border-blue-500/50 hover:shadow-md transition-all duration-200">
          <CardContent className="p-5 flex flex-col justify-between h-full space-y-4">
            
            {/* Folder Header Tag */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] bg-slate-100 text-slate-600 font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                {file.folder}
              </span>
              <span className="text-[10px] font-mono font-bold text-slate-400">{file.size}</span>
            </div>

            {/* Type Icon & Layout */}
            <div className="flex items-start gap-3.5">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100 group-hover:bg-blue-50 group-hover:border-blue-100 transition-colors shrink-0">
                {getFileIcon(file.type)}
              </div>
              <div className="space-y-1">
                <h4 className="font-extrabold text-slate-900 text-sm leading-snug break-all group-hover:text-blue-600 transition-colors line-clamp-2" title={file.name}>
                  {file.name}
                </h4>
                <p className="text-[11px] text-slate-400 font-medium whitespace-nowrap">Diunggah: {file.uploadedAt}</p>
              </div>
            </div>

            {/* Uploader Footer line */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="truncate max-w-[140px] font-medium" title={file.uploadedBy}>
                AJK: {file.uploadedBy.split(" ")[0]}
              </span>

              {/* Action buttons */}
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => onDownload(file)}
                  className="p-1 px-1.5 text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded-md transition-colors cursor-pointer text-[11px] font-bold flex items-center gap-1"
                  title="Muat Turun Fail"
                >
                  <Download className="h-3.5 w-3.5" /> Unduh
                </button>
                <button
                  onClick={() => onDelete(file.id)}
                  className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors cursor-pointer"
                  title="Padam Fail"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

          </CardContent>
        </Card>
      ))}
    </div>
  );
};

// ==========================================
// Sub-component 2: UploadDocumentModal
// ==========================================
interface UploadDocumentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSubmit: (fileData: { name: string; folder: string; type: "PDF" | "DOCX" | "XLSX" | "PNG" }) => void;
}

export const UploadDocumentModal: React.FC<UploadDocumentModalProps> = ({ isOpen, onClose, onUploadSubmit }) => {
  const [name, setName] = useState<string>("");
  const [folder, setFolder] = useState<string>("Minit & Agenda Mesyuarat");
  const [type, setType] = useState<"PDF" | "DOCX" | "XLSX" | "PNG">("PDF");
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [simulatedFileChosen, setSimulatedFileChosen] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name) {
      alert("Sila masukkan nama penuh spesifikasi fail digital.");
      return;
    }

    // Standardize file name ending is preferred
    let finalName = name;
    const extension = `.${type.toLowerCase()}`;
    if (!finalName.toLowerCase().endsWith(extension)) {
      finalName = finalName + extension;
    }

    onUploadSubmit({ name: finalName, folder, type });
    // Reset state
    setName("");
    setFolder("Minit & Agenda Mesyuarat");
    setType("PDF");
    setSimulatedFileChosen(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      setSimulatedFileChosen(file.name);
      
      // Auto-extract details for nicer simulation
      const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      setName(baseName);
      
      // Attempt to guess type
      const ext = file.name.split('.').pop()?.toUpperCase();
      if (["PDF", "DOCX", "XLSX", "PNG"].includes(ext || "")) {
        setType(ext as any);
      }
    }
  };

  const handleFileSelectDummy = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      setSimulatedFileChosen(file.name);
      
      const baseName = file.name.substring(0, file.name.lastIndexOf('.')) || file.name;
      setName(baseName);
      
      const ext = file.name.split('.').pop()?.toUpperCase();
      if (["PDF", "DOCX", "XLSX", "PNG"].includes(ext || "")) {
        setType(ext as any);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="upload-modal">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Modal Header */}
        <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold">Muat Naik Dokumen Kabinet</h3>
            <p className="text-xs text-slate-300 mt-0.5">Sandaran fail rasmi PIBG Gua Musang Digital</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Drag & Drop Area */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all ${
              isDragging ? "border-blue-500 bg-blue-50/40" : "border-slate-200 hover:border-blue-400 bg-slate-50"
            }`}
          >
            <input
              type="file"
              id="file-element"
              className="hidden"
              onChange={handleFileSelectDummy}
              accept=".pdf,.docx,.xlsx,.png"
            />
            <label htmlFor="file-element" className="cursor-pointer space-y-2 block">
              <UploadCloud className="h-10 w-10 text-blue-500 mx-auto" />
              <div>
                <p className="text-sm font-bold text-slate-800">
                  {simulatedFileChosen ? `Fail Terpilih: ${simulatedFileChosen}` : "Heret & Lepaskan fail di sini atau Klik untuk pilih"}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">Menerima fail jenis PDF, DOCX, XLSX, atau PNG (Maks: 10MB)</p>
              </div>
            </label>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Nama Penuh Dokumen</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="E.g., Penyata_Bank_Jun_2026 atau Minit_Khas_AJK_GuaMusang"
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white outline-hidden font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Kategori Direktori</label>
                <select
                  value={folder}
                  onChange={(e) => setFolder(e.target.value)}
                  className="w-full text-sm rounded-lg border border-slate-200 hover:border-slate-300 p-2.5 font-semibold text-slate-700 cursor-pointer outline-hidden"
                >
                  <option value="Minit & Agenda Mesyuarat">Minit & Agenda Mesyuarat</option>
                  <option value="Penyata Resit Kewangan">Penyata Resit Kewangan</option>
                  <option value="Surat Lantikan Jawatankuasa">Surat Lantikan Jawatankuasa</option>
                  <option value="Profil & Lencana Sekolah">Profil & Lencana Sekolah</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Format Format Fail</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="w-full text-sm rounded-lg border border-slate-200 hover:border-slate-300 p-2.5 font-semibold text-slate-700 cursor-pointer outline-hidden"
                >
                  <option value="PDF">PDF Document</option>
                  <option value="DOCX">Microsoft Word (DOCX)</option>
                  <option value="XLSX">Excel Spreadsheet (XLSX)</option>
                  <option value="PNG">Imej PNG</option>
                </select>
              </div>
            </div>
          </div>

          {/* Warning notice */}
          <div className="p-3 bg-blue-50/70 border border-blue-100 rounded-lg flex gap-2 text-blue-800 text-xs">
            <FolderSync className="h-4 w-4 text-blue-500 shrink-0 mt-0.5" />
            <p>
              Fail yang dimuat naik akan disandarkan secara selamat ke storan objek dan boleh diakses terus oleh Juruaudit PPD ketika lawatan berjadual.
            </p>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
            <Button variant="outline" type="button" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit">
              Mulakan Muat Naik
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

// ==========================================
// MAIN DOCUMENTS COMPONENT
// ==========================================
export const DocumentsPage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId: string }>();

  // Interactive local list
  const [files, setFiles] = useState<KabinetFile[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedFolder, setSelectedFolder] = useState<string>("Semua");
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Load from database mock
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const filteredFiles = mockKabinetFiles.filter((f) => f.schoolId === schoolId);
      setFiles(filteredFiles);
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [schoolId]);

  // Handle local delete
  const handleDeleteFile = (id: string) => {
    const isConfirmed = window.confirm("Adakah anda pasti mahu memadam fail digital penyata ini daripada arkib kabinet?");
    if (!isConfirmed) return;
    
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  // Handle local upload
  const handleUploadSubmit = (fileData: { name: string; folder: string; type: "PDF" | "DOCX" | "XLSX" | "PNG" }) => {
    const simulatedFilesize = (Math.random() * 2 + 0.1).toFixed(1) + " MB";
    const freshFile: KabinetFile = {
      id: `FIL-NEW-${Date.now().toString().slice(-4)}`,
      name: fileData.name,
      size: simulatedFilesize,
      type: fileData.type,
      folder: fileData.folder,
      schoolId: schoolId,
      uploadedAt: new Date().toISOString().split("T")[0],
      downloadUrl: "#",
      uploadedBy: "Farhana binti Radzi (Setiausaha Kerja)"
    };

    setFiles((prev) => [freshFile, ...prev]);
    setIsModalOpen(false);
  };

  // Handle double clicking download
  const handleDownloadFile = (file: KabinetFile) => {
    alert(`Memulakan muat turun selamat bagi file: "${file.name}" (${file.size})`);
  };

  // Searching and category tab logic
  const filteredFiles = files.filter((f) => {
    const matchesSearch =
      f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      f.uploadedBy.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesFolder = selectedFolder === "Semua" || f.folder === selectedFolder;

    return matchesSearch && matchesFolder;
  });

  // Calculate stats dynamically for school
  const foldersData = [
    { name: "Semua", count: `${files.length} fail`, color: "bg-blue-50 text-blue-600 border-blue-200" },
    { name: "Penyata Resit Kewangan", count: `${files.filter((f) => f.folder === "Penyata Resit Kewangan").length} fail`, color: "bg-emerald-50 text-emerald-600 border-emerald-200" },
    { name: "Minit & Agenda Mesyuarat", count: `${files.filter((f) => f.folder === "Minit & Agenda Mesyuarat").length} fail`, color: "bg-amber-50 text-amber-600 border-amber-200" },
    { name: "Surat Lantikan Jawatankuasa", count: `${files.filter((f) => f.folder === "Surat Lantikan Jawatankuasa").length} fail`, color: "bg-purple-50 text-purple-650 border-purple-200" },
    { name: "Profil & Lencana Sekolah", count: `${files.filter((f) => f.folder === "Profil & Lencana Sekolah").length} fail`, color: "bg-indigo-50 text-indigo-600 border-indigo-200" }
  ];

  return (
    <div className="space-y-8" id="documents-section">
      <PageHeader
        title="Kabinet Fail & Dokumen Digital"
        description="Kemudahan penyimpanan fail sandaran awan bagi rekod mesyuarat jawatankuasa, baucar bayaran bank, penyata tahunan, dan bukti program kebajikan."
        actions={
          <Button size="sm" onClick={() => setIsModalOpen(true)} id="btn-upload">
            <UploadCloud className="h-4.5 w-4.5" /> Muat Naik Fail Baru
          </Button>
        }
      />

      {/* Dynamic State Loading */}
      {loading ? (
        <div className="space-y-6" id="documents-skeleton">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="h-24 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="h-64 bg-slate-50 border border-slate-100 rounded-xl animate-pulse" />
        </div>
      ) : (
        <>
          {/* Quick Folders Category Buttons */}
          <div className="space-y-3">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider">Direktori Kabinet Utama</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {foldersData.map((fold, idx) => (
                <Card
                  key={idx}
                  hoverable
                  onClick={() => setSelectedFolder(fold.name)}
                  className={`cursor-pointer transition-all border ${
                    selectedFolder === fold.name ? "border-blue-600 ring-1 ring-blue-600" : "border-slate-200"
                  }`}
                >
                  <CardContent className="p-4 flex items-center gap-3">
                    <div className={`p-2.5 rounded-lg border shrink-0 ${fold.color}`}>
                      <Folder className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-bold text-slate-900 text-xs truncate leading-snug">{fold.name}</h3>
                      <p className="text-[10px] text-slate-400 mt-0.5">{fold.count}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Filtering row */}
          <div className="space-y-4 pt-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <FolderOpen className="h-4 w-4" /> Fail Disimpan Semasa ({filteredFiles.length} item)
              </h2>
              <div className="relative w-full sm:max-w-xs">
                <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Cari fail mengikut nama..."
                  className="w-full pl-9 pr-8 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm transition-all focus:bg-white focus:outline-hidden"
                  id="search-docs"
                />
                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Document outputs */}
            {files.length === 0 ? (
              <EmptyState
                title="Fail Kabinet Kosong"
                description="Tiada sebarang file digital pernah dimuatnaik bagi rekod sekolah ini. Muat naik sekarang."
                icon={<UploadCloud className="h-10 w-10 text-slate-300" />}
                action={
                  <Button size="sm" onClick={() => setIsModalOpen(true)}>
                    Mula Muat Naik Fail Pertama
                  </Button>
                }
              />
            ) : filteredFiles.length === 0 ? (
              <EmptyState
                title="Carian Fail Tiada Keputusan"
                description="Tiada rekod fail digital yang hampir serupa dengan ejaan carian yang anda taipkan."
                icon={<Search className="h-10 w-10 text-slate-300" />}
                action={
                  <Button variant="outline" size="sm" onClick={() => { setSearchTerm(""); setSelectedFolder("Semua"); }}>
                    Padam Penapis Carian
                  </Button>
                }
              />
            ) : (
              <DocumentGrid
                files={filteredFiles}
                onDownload={handleDownloadFile}
                onDelete={handleDeleteFile}
              />
            )}
          </div>
        </>
      )}

      {/* Interactive Uploader Modal Popup */}
      <UploadDocumentModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onUploadSubmit={handleUploadSubmit}
      />
    </div>
  );
};
