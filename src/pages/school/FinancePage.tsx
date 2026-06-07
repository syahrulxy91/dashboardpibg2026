import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { PageHeader } from "../../components/ui/PageHeader";
import { Card, CardHeader, CardTitle, CardContent } from "../../components/ui/Card";
import { StatCard } from "../../components/ui/StatCard";
import { Badge } from "../../components/ui/Badge";
import { Button } from "../../components/ui/Button";
import { EmptyState } from "../../components/ui/EmptyState";
import {
  Coins,
  TrendingUp,
  TrendingDown,
  Plus,
  Download,
  Filter,
  Search,
  AlertCircle,
  CheckCircle2,
  X,
  FileSpreadsheet,
  Info
} from "lucide-react";
import { mockTransactions } from "../../data/mockSchoolDashboard";
import { Transaction } from "../../types/schoolDashboard";

// ==========================================
// Sub-component 1: FinanceSummaryCards
// ==========================================
interface FinanceSummaryCardsProps {
  transactions: Transaction[];
}

export const FinanceSummaryCards: React.FC<FinanceSummaryCardsProps> = ({ transactions }) => {
  const totalIncome = transactions
    .filter((t) => t.type === "masuk")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter((t) => t.type === "keluar")
    .reduce((sum, t) => sum + t.amount, 0);

  const netBalance = totalIncome - totalExpense;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <StatCard
        title="Baki Wang Tunai (Masa Nyata)"
        value={`RM ${netBalance.toLocaleString("ms-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        description="Jumlah sedia ada di akaun bank PIBG"
        icon={<Coins className="h-5 w-5 text-emerald-600" />}
        highlightColor="emerald"
        id="card-balance"
      />
      <StatCard
        title="Jumlah Aliran Masuk (YTD)"
        value={`RM ${totalIncome.toLocaleString("ms-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        description="Sumbangan, yuran & dana terkumpul"
        icon={<TrendingUp className="h-5 w-5 text-blue-600" />}
        highlightColor="blue"
        id="card-income"
      />
      <StatCard
        title="Jumlah Aliran Keluar (YTD)"
        value={`RM ${totalExpense.toLocaleString("ms-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
        description="Sukan, prasarana & urus kebajikan"
        icon={<TrendingDown className="h-5 w-5 text-rose-600" />}
        highlightColor="rose"
        id="card-expense"
      />
    </div>
  );
};

// ==========================================
// Sub-component 2: IncomeTable
// ==========================================
interface TableProps {
  transactions: Transaction[];
  onDelete?: (id: string) => void;
}

export const IncomeTable: React.FC<TableProps> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg">
        <p className="text-sm text-slate-500 font-medium">Tiada rekod aliran masuk ditemui bagi kriteria carian/tapisan ini.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse" id="income-table">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kod Rujukan</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tarikh</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Deskripsi Transaksi</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Perekod</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Jumlah (RM)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {transactions.map((txn) => (
            <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="p-4">
                <div className="font-mono text-xs font-semibold text-slate-500">
                  {txn.id}
                  {txn.referenceNo && <span className="block text-[10px] text-slate-400 font-sans mt-0.5">{txn.referenceNo}</span>}
                </div>
              </td>
              <td className="p-4 text-slate-600 whitespace-nowrap">{txn.date}</td>
              <td className="p-4">
                <div className="font-bold text-slate-800 line-clamp-2 md:line-clamp-none">{txn.desc}</div>
              </td>
              <td className="p-4 whitespace-nowrap">
                <span className="text-xs bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded-sm">
                  {txn.category}
                </span>
              </td>
              <td className="p-4 text-slate-500 text-xs">{txn.recordedBy}</td>
              <td className="p-4 whitespace-nowrap">
                <Badge variant={txn.status === "Lulus" ? "success" : txn.status === "Belum Ditandatangani" ? "warning" : "secondary"}>
                  {txn.status}
                </Badge>
              </td>
              <td className="p-4 text-right font-extrabold text-emerald-600 whitespace-nowrap">
                +{txn.amount.toLocaleString("ms-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ==========================================
// Sub-component 3: ExpenseTable
// ==========================================
export const ExpenseTable: React.FC<TableProps> = ({ transactions, onDelete }) => {
  if (transactions.length === 0) {
    return (
      <div className="p-8 text-center bg-slate-50 border border-dashed border-slate-200 rounded-lg">
        <p className="text-sm text-slate-500 font-medium">Tiada rekod aliran keluar ditemui bagi kriteria carian/tapisan ini.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse" id="expense-table">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kod Rujukan</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Tarikh</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Deskripsi Pembayaran</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Kategori</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Perekod</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
            <th className="p-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Jumlah (RM)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 text-sm">
          {transactions.map((txn) => (
            <tr key={txn.id} className="hover:bg-slate-50/50 transition-colors">
              <td className="p-4">
                <div className="font-mono text-xs font-semibold text-slate-500">
                  {txn.id}
                  {txn.referenceNo && <span className="block text-[10px] text-slate-400 font-sans mt-0.5">{txn.referenceNo}</span>}
                </div>
              </td>
              <td className="p-4 text-slate-600 whitespace-nowrap">{txn.date}</td>
              <td className="p-4">
                <div className="font-bold text-slate-800 line-clamp-2 md:line-clamp-none">{txn.desc}</div>
              </td>
              <td className="p-4 whitespace-nowrap">
                <span className="text-xs bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded-sm">
                  {txn.category}
                </span>
              </td>
              <td className="p-4 text-slate-500 text-xs">{txn.recordedBy}</td>
              <td className="p-4 whitespace-nowrap">
                <Badge variant={txn.status === "Lulus" ? "success" : txn.status === "Belum Ditandatangani" ? "warning" : "secondary"}>
                  {txn.status}
                </Badge>
              </td>
              <td className="p-4 text-right font-extrabold text-rose-600 whitespace-nowrap">
                -{txn.amount.toLocaleString("ms-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// ==========================================
// MAIN PAGE COMPONENT
// ==========================================
export const FinancePage: React.FC = () => {
  const { schoolId = "WBA0021" } = useParams<{ schoolId: string }>();

  // Interactive local states
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [selectedStatus, setSelectedStatus] = useState<string>("Semua");
  const [activeTab, setActiveTab] = useState<"semua" | "masuk" | "keluar">("semua");
  
  // Modal State
  const [showAddModal, setShowAddModal] = useState<boolean>(false);
  const [newTxn, setNewTxn] = useState<Partial<Transaction>>({
    desc: "",
    category: "Sumbangan",
    amount: 0,
    type: "masuk",
    status: "Lulus",
    referenceNo: ""
  });

  // Simulating firestore get queries
  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      const filteredBySchool = mockTransactions.filter((t) => t.schoolId === schoolId);
      setTransactions(filteredBySchool);
      setLoading(false);
    }, 450);

    return () => clearTimeout(timer);
  }, [schoolId]);

  // Handler to submit new transaction
  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTxn.desc || !newTxn.amount || newTxn.amount <= 0) {
      alert("Sila lengkapkan maklumat deskripsi dan jumlah urus niaga.");
      return;
    }

    const timestampId = `TXN-NEW-${Date.now().toString().slice(-4)}`;
    const freshRecord: Transaction = {
      id: timestampId,
      date: new Date().toISOString().split("T")[0],
      desc: newTxn.desc || "",
      category: newTxn.category as any,
      amount: Number(newTxn.amount),
      type: newTxn.type as "masuk" | "keluar",
      schoolId: schoolId,
      recordedBy: "Zailan bin Sidek (Bendahari Lantikan)",
      referenceNo: newTxn.referenceNo || "DEV-TAP-01",
      status: newTxn.status as any
    };

    setTransactions((prev) => [freshRecord, ...prev]);
    setShowAddModal(false);
    // Reset state
    setNewTxn({
      desc: "",
      category: "Sumbangan",
      amount: 0,
      type: "masuk",
      status: "Lulus",
      referenceNo: ""
    });
  };

  // Export action handler
  const handleExport = () => {
    alert("Menjana data ledgari kewangan... Muat turun fail 'Ledger_Kewangan_PIBG.xls' akan bermula sebentar lagi.");
  };

  // Searching & Filtering logic
  const filteredData = transactions.filter((t) => {
    const matchesSearch =
      t.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.recordedBy.toLowerCase().includes(searchTerm.toLowerCase()) ||
      t.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (t.referenceNo && t.referenceNo.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesCategory = selectedCategory === "Semua" || t.category === selectedCategory;
    const matchesStatus = selectedStatus === "Semua" || t.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const incomeItems = filteredData.filter((t) => t.type === "masuk");
  const expenseItems = filteredData.filter((t) => t.type === "keluar");

  // Distinct categories inside state
  const categoriesList = ["Semua", "Sumbangan", "Yuran", "Sukan", "Prasarana", "Sajian", "Kurikulum", "Lain-lain"];
  const statusList = ["Semua", "Lulus", "Belum Ditandatangani", "Draf"];

  return (
    <div className="space-y-8" id="finance-section">
      <PageHeader
        title="Ringkasan Penyata & Urus Niaga Kewangan"
        description="Pantau sejarah rekod penerimaan sumbangan khalayak, aliran perbelanjaan fizikal, dan baki tabung tunai sekolah bagi mengekalkan kriteria penarafan gred audit bersih."
        actions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={handleExport} id="btn-export">
              <Download className="h-4 w-4" /> Eksport Ledger
            </Button>
            <Button size="sm" onClick={() => setShowAddModal(true)} id="btn-add-txn">
              <Plus className="h-4 w-4" /> Tambah Transaksi
            </Button>
          </div>
        }
      />

      {/* Dynamic Loading State */}
      {loading ? (
        <div className="space-y-6" id="loading-skeleton">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="h-32 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
          <div className="h-64 bg-slate-50 border border-slate-100 rounded-xl animate-pulse" />
        </div>
      ) : (
        <>
          {/* Status Banner */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl flex items-start gap-3 text-blue-800" id="status-banner">
            <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-sm text-blue-900">Kedudukan Aliran Kewangan Semasa Berdisiplin</h4>
              <p className="text-xs text-blue-800/90 leading-relaxed mt-0.5">
                Semua draf kemasukan transaksi terkini diisytiharkan dalam keadaan seimbang. Sebanyak <strong>{transactions.length} transaksi</strong> telah diproses bagi sesi persekolahan tahun semasa. Sedia untuk dihantar ke sesi pengesahan audit sukuan.
              </p>
            </div>
          </div>

          {/* Core Finance Summary Cards */}
          <FinanceSummaryCards transactions={transactions} />

          {/* Filtering Controls Card */}
          <Card id="control-panel">
            <CardContent className="p-4 sm:p-6 space-y-4">
              <div className="flex flex-col lg:flex-row gap-4 items-stretch lg:items-center justify-between">
                
                {/* Search Bar */}
                <div className="relative flex-1">
                  <Search className="h-4 w-4 text-slate-400 absolute left-3 top-3.5" />
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Cari rujukan, tujuan transaksi, atau bendahari..."
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm transition-all focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-hidden font-medium"
                    id="search-input"
                  />
                  {searchTerm && (
                    <button
                      onClick={() => setSearchTerm("")}
                      className="absolute right-3 top-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1">
                      <Filter className="h-3 w-3" /> Kategori:
                    </span>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-md p-2 font-semibold text-slate-700 cursor-pointer focus:bg-white focus:outline-hidden"
                    >
                      {categoriesList.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Status:</span>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-md p-2 font-semibold text-slate-700 cursor-pointer focus:bg-white focus:outline-hidden"
                    >
                      {statusList.map((stat) => (
                        <option key={stat} value={stat}>
                          {stat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

              </div>

              {/* View Tab selector */}
              <div className="flex border-b border-slate-200 text-xs">
                <button
                  onClick={() => setActiveTab("semua")}
                  className={`px-4 py-2.5 font-bold border-b-2 cursor-pointer transition-all ${
                    activeTab === "semua"
                      ? "border-blue-600 text-blue-600 bg-blue-50/20"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Semua Ledger ({filteredData.length})
                </button>
                <button
                  onClick={() => setActiveTab("masuk")}
                  className={`px-4 py-2.5 font-bold border-b-2 cursor-pointer transition-all ${
                    activeTab === "masuk"
                      ? "border-emerald-600 text-emerald-600 bg-emerald-50/20"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Aliran Masuk ({incomeItems.length})
                </button>
                <button
                  onClick={() => setActiveTab("keluar")}
                  className={`px-4 py-2.5 font-bold border-b-2 cursor-pointer transition-all ${
                    activeTab === "keluar"
                      ? "border-rose-600 text-rose-600 bg-rose-50/20"
                      : "border-transparent text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Aliran Keluar ({expenseItems.length})
                </button>
              </div>
            </CardContent>
          </Card>

          {/* Data Tables Container */}
          {transactions.length === 0 ? (
            /* True Empty State */
            <EmptyState
              title="Tiada Urus Niaga Direkodkan"
              description="Akaun sekolah ini belum merekod sebarang transaksi kewangan bagi tahun semasa. Sila tambah rekod pertama sekarang."
              icon={<Coins className="h-10 w-10 text-slate-300" />}
              action={
                <Button size="sm" onClick={() => setShowAddModal(true)}>
                  <Plus className="h-4 w-4" /> Daftar Transaksi Pertama
                </Button>
              }
            />
          ) : filteredData.length === 0 ? (
            /* No Results Search State */
            <EmptyState
              title="Hasil Carian Kosong"
              description="Tiada urus niaga kewangan sepadan dengan tapisan, baki, atau carian yang anda tentukan."
              icon={<AlertCircle className="h-10 w-10 text-slate-300" />}
              action={
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedCategory("Semua");
                    setSelectedStatus("Semua");
                  }}
                >
                  Set Semula Papan Tapis
                </Button>
              }
            />
          ) : (
            <div className="space-y-6">
              {/* Conditional tabs views */}
              {(activeTab === "semua" || activeTab === "masuk") && (
                <Card id="section-income">
                  <CardHeader className="sub-header">
                    <CardTitle className="text-emerald-700 flex items-center gap-2 text-base md:text-lg">
                      <TrendingUp className="h-5 w-5" /> Buku Penerimaan Aliran Masuk (Debit)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <IncomeTable transactions={incomeItems} />
                  </CardContent>
                </Card>
              )}

              {(activeTab === "semua" || activeTab === "keluar") && (
                <Card id="section-expense">
                  <CardHeader className="sub-header">
                    <CardTitle className="text-rose-700 flex items-center gap-2 text-base md:text-lg">
                      <TrendingDown className="h-5 w-5" /> Baucar Pembayaran Aliran Keluar (Kredit)
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <ExpenseTable transactions={expenseItems} />
                  </CardContent>
                </Card>
              )}
            </div>
          )}
        </>
      )}

      {/* Interactive Modal to Add Transactions */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs" id="add-txn-modal">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Kunci Masuk Aliran Kewangan</h3>
                <p className="text-xs text-slate-300 mt-0.5">Sistem Pengurusan Kewangan PIBG Gua Musang</p>
              </div>
              <button
                onClick={() => setShowAddModal(false)}
                className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAddTransaction} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Jenis Aliran</label>
                  <select
                    value={newTxn.type}
                    onChange={(e) => setNewTxn({ ...newTxn, type: e.target.value as "masuk" | "keluar" })}
                    className="w-full text-sm rounded-lg border border-slate-200 hover:border-slate-300 p-2.5 font-medium cursor-pointer outline-hidden"
                  >
                    <option value="masuk">Aliran Masuk (+) Debit</option>
                    <option value="keluar">Aliran Keluar (-) Kredit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Kategori Utama</label>
                  <select
                    value={newTxn.category}
                    onChange={(e) => setNewTxn({ ...newTxn, category: e.target.value as any })}
                    className="w-full text-sm rounded-lg border border-slate-200 hover:border-slate-300 p-2.5 font-medium cursor-pointer outline-hidden"
                  >
                    <option value="Sumbangan">Sumbangan</option>
                    <option value="Yuran">Yuran</option>
                    <option value="Sukan">Sukan</option>
                    <option value="Prasarana">Prasarana</option>
                    <option value="Sajian">Sajian</option>
                    <option value="Kurikulum">Kurikulum</option>
                    <option value="Lain-lain">Lain-lain</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Jumlah Nilai Tunai (RM)</label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-sm font-bold text-slate-400">RM</span>
                  <input
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    value={newTxn.amount || ""}
                    onChange={(e) => setNewTxn({ ...newTxn, amount: parseFloat(e.target.value) })}
                    placeholder="0.00"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm transition-all focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 outline-hidden font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Kod Nombor Rujukan (Resit/Cek/Baucar)</label>
                <input
                  type="text"
                  value={newTxn.referenceNo || ""}
                  onChange={(e) => setNewTxn({ ...newTxn, referenceNo: e.target.value })}
                  placeholder="E.g., RES-8021 atau CHQ-10444"
                  className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-sm outline-hidden font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Deskripsi & Tujuan Urus Niaga</label>
                <textarea
                  required
                  rows={3}
                  value={newTxn.desc || ""}
                  onChange={(e) => setNewTxn({ ...newTxn, desc: e.target.value })}
                  placeholder="Tuliskan tujuan penuh perbelanjaan atau kemasukan dana secara terperinci..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:bg-white outline-hidden font-medium"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Status Pengesahan Urusan</label>
                <select
                  value={newTxn.status}
                  onChange={(e) => setNewTxn({ ...newTxn, status: e.target.value as any })}
                  className="w-full text-sm rounded-lg border border-slate-200 hover:border-slate-300 p-2.5 font-medium cursor-pointer outline-hidden"
                >
                  <option value="Lulus">Lulus (Direkod Sah)</option>
                  <option value="Belum Ditandatangani">Belum Ditandatangani (Menunggu Kelulusan)</option>
                  <option value="Draf">Draf Kerja</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <Button variant="outline" type="button" onClick={() => setShowAddModal(false)}>
                  Batal
                </Button>
                <Button type="submit">
                  Simpan Transaksi
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
