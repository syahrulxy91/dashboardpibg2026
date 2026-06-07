export interface DocumentItem {
  id: string;
  title: string;
  category: "Pekeliling" | "Undang-Undang" | "Panduan" | "Rujukan";
  description: string;
  publishDate: string;
  fileSize: string;
  downloadUrl: string;
  referenceUrl?: string;
  isPopular?: boolean;
}

export interface FormItem {
  id: string;
  code: string;
  title: string;
  category: "Keahlian" | "Kewangan" | "Mesyuarat" | "Permohonan";
  description: string;
  fileFormat: "PDF" | "DOCX" | "XLSX";
  fileSize: string;
  isPopular?: boolean;
}

export interface ProcessStep {
  step: number;
  title: string;
  subtitle: string;
  description: string;
  badgeText?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "Umum" | "Keahlian" | "Kewangan" | "Pematuhan";
}

// 1. Official Core Documents (including SPI Bil. 5/2001, Akta 550 & KPM links)
export const mockDocuments: DocumentItem[] = [
  {
    id: "doc-01",
    title: "Akta Pendidikan 1996 (Akta 550)",
    category: "Undang-Undang",
    description: "Peruntukan undang-undang utama yang mengawal selia sistem pendidikan kebangsaan di Malaysia termasuk penubuhan dan batasan persatuan sekolah.",
    publishDate: "1996-06-01",
    fileSize: "3.2 MB",
    downloadUrl: "#",
    referenceUrl: "https://www.moe.gov.my",
    isPopular: true,
  },
  {
    id: "doc-02",
    title: "Surat Pekeliling Ikhtisas (SPI) Bil. 5/2001: Batasan Kuasa PIBG",
    category: "Pekeliling",
    description: "Garis panduan rasmi Kementerian Pendidikan Malaysia berkaitan dengan had kuasa, kutipan yuran, dan kawal selia dana tadbir urus oleh PIBG sekolah.",
    publishDate: "2001-03-07",
    fileSize: "840 KB",
    downloadUrl: "#",
    referenceUrl: "https://www.moe.gov.my",
    isPopular: true,
  },
  {
    id: "doc-03",
    title: "SPI Bil. 4/2023: Garis Panduan Sumbangan Wang Awam",
    category: "Pekeliling",
    description: "Ketetapan terkini dan tatacara permohonan kebenaran memungut sumbangan kebajikan daripada ibu bapa murid bagi tujuan menaik taraf prasarana.",
    publishDate: "2023-11-12",
    fileSize: "1.2 MB",
    downloadUrl: "#",
    isPopular: true,
  },
  {
    id: "doc-04",
    title: "Buku Panduan Pengurusan Kewangan & Akaun PIBG Malaysia",
    category: "Panduan",
    description: "Buku panduan lengkap tatacara merekod buku akaun tunai, baucar bayaran, baki bank, pengurusan inventori, dan penyediaan kunci kira-kira untuk audit.",
    publishDate: "2024-02-15",
    fileSize: "4.8 MB",
    downloadUrl: "#",
    isPopular: false,
  },
  {
    id: "doc-05",
    title: "Garis Panduan Kemasukan Laporan ke Portal JPN/PPD",
    category: "Rujukan",
    description: "Manual tatacara penyerahan fail perlembagaan, draf minit mesyuarat jawatankuasa, dan penyata kewangan tahunan luar ke kaunter pentadbiran PPD.",
    publishDate: "2025-01-10",
    fileSize: "2.1 MB",
    downloadUrl: "#",
    isPopular: false,
  }
];

// 2. Popular Public Forms
export const mockForms: FormItem[] = [
  {
    id: "form-01",
    code: "SPS-AJK-01",
    title: "Borang Pendaftaran Profil Ahli Jawatankuasa Baru",
    category: "Keahlian",
    description: "Pendaftaran butiran diri, peranan jawatankuasa kebajikan, dan maklumat waris untuk kelulusan kemasukan sistem digital.",
    fileFormat: "DOCX",
    fileSize: "145 KB",
    isPopular: true,
  },
  {
    id: "form-02",
    code: "SPS-WANG-03",
    title: "Borang Permohonan Kebenaran Kutipan Sumbangan Ibu Bapa",
    category: "Kewangan",
    description: "Borang rasmi sub-kelulusan yang perlu ditandatangani oleh Guru Besar sebelum dihantar ke PPD untuk kebenaran pungutan wang.",
    fileFormat: "PDF",
    fileSize: "320 KB",
    isPopular: true,
  },
  {
    id: "form-03",
    code: "SPS-AUD-02",
    title: "Senarai Semak Dokumentasi Auditing Jawatankuasa",
    category: "Kewangan",
    description: "Senarai semak persediaan fail baucar, cek keluar masuk, pelaporan kebajikan, dan penyata bank bulanan bagi sesi audit dalaman.",
    fileFormat: "XLSX",
    fileSize: "98 KB",
    isPopular: true,
  },
  {
    id: "form-04",
    code: "SPS-MINIT-01",
    title: "Templat Piawai Minit Mesyuarat Agung & Notis Panggilan",
    category: "Mesyuarat",
    description: "Format fail draf minit mesyuarat berserta lampiran draf borang kehadiran mengikut piawaian sistem pendidikan kebangsaan.",
    fileFormat: "DOCX",
    fileSize: "110 KB",
    isPopular: false,
  },
  {
    id: "form-05",
    code: "SPS-USUL-05",
    title: "Borang Penyerahan Usul & Cadangan Ibu Bapa",
    category: "Permohonan",
    description: "Saluran untuk ibu bapa/penjaga menyerahkan usul pembangunan sekolah secara rasmi untuk dibincangkan semasa Mesyuarat Agung tahunan.",
    fileFormat: "PDF",
    fileSize: "215 KB",
    isPopular: false,
  }
];

// 3. Process Guide Steps
export const mockProcessSteps: ProcessStep[] = [
  {
    step: 1,
    title: "Semakan Pekeliling & Akta",
    subtitle: "Rujukan Garis Panduan KPM",
    description: "Ibu bapa dan pentadbir membelek SPI Bil. 5/2001 serta Akta Pendidikan 550 untuk memahami had bidang kuasa, undang-undang, serta peranan organisasi.",
    badgeText: "Langkah Mula"
  },
  {
    step: 2,
    title: "Persediaan Mesyuarat Agung",
    subtitle: "Edaran Notis & Pengisian Usul",
    description: "Surat panggilan mesyuarat dikeluarkan 14 hari sebelum tarikh bersidang. Usul-usul kebajikan disalurkan menggunakan Borang Cadangan Standard.",
    badgeText: "Tindakan AJK"
  },
  {
    step: 3,
    title: "Penyerahan Pelaporan Kewangan",
    subtitle: "Verifikasi Audit Dalaman",
    description: "Dua orang Pemeriksa Audit yang dilantik dalam syura menyemak draf buku akaun baki bank dan mengepal fail penyata ledger bagi tahun kewangan penuh.",
    badgeText: "Integriti Audit"
  },
  {
    step: 4,
    title: "Pemuatnaikan Fail & Pematuhan",
    subtitle: "Pendaftaran Portal PIBG Gua Musang",
    description: "Penyelaras Sekolah memuat naik keputusan minit, menyusun kabinet fail digital, serta mengunci masuk data bagi memelihara status gred pematuhan.",
    badgeText: "Penarafan Akhir"
  }
];

// 4. Concise Public FAQs
export const mockFaqs: FaqItem[] = [
  {
    id: "faq-01",
    question: "Adakah PIBG dibenarkan memungut sebarang kutipan wang tanpa kelulusan?",
    answer: "Tidak dibenarkan sama sekali. Merujuk SPI Bil. 5/2001 dan SPI Bil. 4/2023, setiap cadangan sumbangan mesti diputuskan dalam Mesyuarat Agung, diluluskan oleh Guru Besar/Pengetua, dan mendapat surat kebenaran bertulis rasmi daripada Jabatan Pendidikan Negeri (JPN) sebelum pelaksanaan kutipan.",
    category: "Kewangan",
  },
  {
    id: "faq-02",
    question: "Apakah denda atau akibat kegagalan mengekalkan status pematuhan berjadual?",
    answer: "Kegagalan mengemukakan minit mesyuarat agung berkuorum dan penyata kewangan teraudit boleh menyebabkan pendaftaran persatuan digantung oleh pendaftar jabatan. Gred pematuhan sekolah juga akan terjejas di portal pemantauan PPD.",
    category: "Pematuhan",
  },
  {
    id: "faq-03",
    question: "Berapakah kuorum minimum (quorum) yang diperlukan untuk menjalankan sidang mesyuarat agung sah?",
    answer: "Mengikut perlembagaan standard PIBG, kuorum Mesyuarat Agung PIBG adalah sah sekiranya dihadiri oleh sekuang-kurangnya satu pertiga (1/3) daripada jumlah bilangan ahli berdaftar atau sekurang-kurangnya bersandarkan ketetapan angka minimum jabatan.",
    category: "Umum",
  },
  {
    id: "faq-04",
    question: "Bagaimanakah ibu bapa boleh menyemak baki semasa dana PIBG?",
    answer: "Lembaga Bendahari Kehormat berkewajipan mempamerkan kunci kira-kira di papan kenyataan rasmi atau mengemas kini kemasukan ledger bulanan di Portal PIBG Gua Musang sekolah agar telus dan mudah disemak oleh seluruh ahli berdaftar.",
    category: "Kewangan",
  }
];
