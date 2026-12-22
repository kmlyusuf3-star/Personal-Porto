import { t, translations, type PortfolioLocale } from "./translations";

export type ProjectFilter = "all" | "web-app" | "pwa" | "landing-page" | "android";

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
  portrait?: boolean;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectFilter, "all" | "landing-page">;
  categoryKey: string;
  cardCopyKey: string;
  artCopyKey?: string;
  coverImage?: string;
  coverAlt: string;
  demoUrl?: string;
  description: string;
  detailKey?: string;
  paragraphs: string[];
  features: string[];
  stack: string[];
  gallery: ProjectImage[];
}

export interface LocalizedProject extends PortfolioProject {
  localizedCategory: string;
  localizedDescription: string;
  localizedParagraphs: string[];
  localizedFeatures: string[];
  localizedGallery: ProjectImage[];
}

export const skillGroups = [
  {
    id: "frontend",
    titleKey: "skillFrontendTitle",
    descriptionKey: "skillFrontendCopy",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React.js", "Next.js", "Vite", "Tailwind CSS", "shadcn/ui", "Context API", "Axios", "Zod", "React Hook Form", "Framer Motion", "Motion", "GSAP", "Lucide React", "Bootstrap", "PWA"],
  },
  {
    id: "backend",
    titleKey: "skillBackendTitle",
    descriptionKey: "skillBackendCopy",
    skills: ["Node.js", "Express.js", "PHP", "REST API", "JWT", "bcryptjs", "Midtrans Snap"],
  },
  {
    id: "data",
    titleKey: "skillDataTitle",
    descriptionKey: "skillDataCopy",
    skills: ["MySQL", "PostgreSQL", "Prisma ORM", "Supabase", "Room"],
  },
  {
    id: "workflow",
    titleKey: "skillWorkflowTitle",
    descriptionKey: "skillWorkflowCopy",
    skills: ["Git", "GitHub", "Figma"],
  },
  {
    id: "mobile",
    titleKey: "skillMobileTitle",
    descriptionKey: "skillMobileCopy",
    skills: ["Kotlin", "Jetpack Compose", "Material 3", "Kotlin Coroutines", "Flow", "DataStore", "Android Keystore", "AES-GCM", "KSP", "Gradle"],
  },
] as const;

export const projects: PortfolioProject[] = [
  {
    id: "serasi",
    title: "SERASI",
    category: "web-app",
    categoryKey: "categorySerasi",
    cardCopyKey: "cardSerasi",
    artCopyKey: "serasiArtCaption",
    coverImage: "/assets/img/serasi-preview.png",
    coverAlt: "Pratinjau aplikasi Serasi untuk mengambil foto OOTD dan memilih gambar dari galeri.",
    demoUrl: "https://examp.url.com",
    description: "Serasi membantu pengguna menemukan paduan warna hijab dan outfit dari foto OOTD, lengkap dengan skor harmoni, rekomendasi, dan lemari digital.",
    paragraphs: [
      "Serasi adalah aplikasi web fashion-tech yang membantu pengguna menemukan paduan warna hijab dan outfit. Pengguna dapat mengambil foto OOTD dengan kamera atau memilih gambar dari galeri.",
      "Aplikasi mengekstrak warna utama dari foto menggunakan HTML Canvas dan algoritme warna buatan proyek, lalu menampilkan skor harmoni serta rekomendasi warna hijab dan bahan yang cocok.",
      "Hasil analisis dapat disimpan di Lemari OOTD agar mudah dilihat kembali. Serasi juga menyediakan login Google, kuota analisis gratis, fitur Premium, dan alur pembayaran melalui Midtrans Snap.",
    ],
    features: [
      "Ambil foto OOTD langsung dengan kamera atau pilih gambar dari galeri.",
      "Ekstrak warna utama dan palet dari foto OOTD.",
      "Tampilkan skor harmoni warna dan rekomendasi padu padan.",
      "Rekomendasi warna hijab serta bahan yang cocok.",
      "Simpan dan lihat kembali hasil analisis di Lemari OOTD.",
      "Login Google dan kuota analisis gratis.",
      "Fitur Premium dengan alur pembayaran Midtrans Snap.",
    ],
    stack: ["React 19", "TypeScript", "Vite", "Tailwind CSS 4", "Node.js", "Express.js", "Supabase", "Midtrans Snap", "HTML Canvas", "Custom color algorithm", "Lucide React", "Fraunces", "Playfair Display", "Plus Jakarta Sans"],
    gallery: [{ src: "/assets/img/serasi-preview.png", alt: "Pratinjau aplikasi Serasi untuk mengambil foto OOTD dan memilih gambar dari galeri.", caption: "Analisis warna OOTD · tampilan aplikasi", portrait: true }],
  },
  {
    id: "jajanbuah",
    title: "PWA JajanBuah",
    category: "pwa",
    categoryKey: "categoryJajan",
    cardCopyKey: "cardJajan",
    artCopyKey: "jajanArtCaption",
    coverImage: "/assets/img/jajanbuah-dashboard.png",
    coverAlt: "Dashboard JajanBuah dengan ringkasan operasional dan alur fulfillment Kanban.",
    demoUrl: "https://examp.url.com",
    description: "JajanBuah menyatukan pemesanan buah segar, pengelolaan produk, penimbangan, alokasi packer, pembayaran, dan pemantauan gudang dalam satu platform.",
    paragraphs: [
      "JajanBuah adalah aplikasi web untuk mengelola operasional pemesanan dan pemenuhan pesanan buah segar. Sistem ini menyatukan proses pesanan pelanggan, katalog dan harga, penimbangan di gudang, pembagian pekerjaan kepada packer, verifikasi pembayaran, hingga pemantauan status pesanan.",
      "Pesanan bergerak melalui workflow Kanban. Pelanggan dapat membuat pesanan dari portal online, sementara tim gudang mencatat berat aktual produk dan memperbarui progres pemrosesan. Admin dapat membagikan tautan pesanan dan label QR, mengirim informasi tagihan melalui WhatsApp, serta meninjau bukti pembayaran.",
      "Setiap peran memiliki tampilan kerja tersendiri: Super Admin, Admin Order, Packer, dan Monitor TV gudang. Antarmuka responsif dan mendukung pemasangan sebagai PWA pada perangkat yang kompatibel.",
    ],
    features: [
      "Manajemen pesanan dengan alur status Kanban.",
      "Portal pelanggan untuk membuat pesanan dan mengunggah bukti pembayaran.",
      "Workspace packer untuk mencatat berat aktual dan progres penimbangan.",
      "Manajemen produk, stok, harga, riwayat harga, dan bundel buah.",
      "Akses dan tampilan kerja berdasarkan peran pengguna.",
      "Tautan pesanan dan label QR untuk berbagi informasi.",
      "Informasi tagihan dan konfirmasi pesanan melalui WhatsApp.",
      "Monitor TV gudang, notifikasi, dan log aktivitas.",
      "Laporan omzet dan volume penjualan, serta ekspor data.",
    ],
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind CSS 4", "Node.js", "Express.js", "REST API", "SQLite · node:sqlite", "Web App Manifest", "Lucide React", "qrcode", "esbuild", "tsx"],
    gallery: [
      { src: "/assets/img/jajanbuah-dashboard.png", alt: "Dashboard JajanBuah dengan ringkasan operasional dan alur fulfillment Kanban.", caption: "Dashboard & Kanban fulfillment" },
      { src: "/assets/img/jajanbuah-orders.png", alt: "Halaman manajemen order JajanBuah dengan tabel pesanan dan kontrol status.", caption: "Manajemen pesanan" },
      { src: "/assets/img/jajanbuah-catalog.png", alt: "Katalog produk JajanBuah untuk buah tunggal dan paket bundling.", caption: "Katalog produk & bundling" },
      { src: "/assets/img/jajanbuah-packer-mobile.png", alt: "Workspace packer JajanBuah pada layar ponsel.", caption: "Workspace packer · mobile", portrait: true },
    ],
  },
  {
    id: "personalPortfolio",
    title: "Personal Portfolio",
    category: "web-app",
    categoryKey: "categoryWeb",
    cardCopyKey: "cardPortfolio",
    coverImage: "/assets/img/personal-webporto.png",
    coverAlt: "Tampilan website portofolio",
    demoUrl: "https://examp.url.com",
    description: "Website portofolio untuk memperkenalkan profil, keahlian, dan proyek dalam satu tempat.",
    detailKey: "detailPortfolio",
    paragraphs: ["Dirancang responsif dengan navigasi yang ringkas dan informasi yang mudah dipindai."],
    features: [],
    stack: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    gallery: [{ src: "/assets/img/personal-webporto.png", alt: "Tampilan website portofolio", caption: "Personal portfolio" }],
  },
  {
    id: "kopiria",
    title: "Kopiria",
    category: "web-app",
    categoryKey: "categoryKopiria",
    cardCopyKey: "cardKopiria",
    artCopyKey: "kopiriaArtCaption",
    coverImage: "/assets/img/kopiria-dashboard.jpg",
    coverAlt: "Dashboard Kopiria dengan ringkasan penjualan dan pesanan aktif.",
    description: "Kopiria adalah aplikasi kasir kafe untuk mengelola pesanan, pembayaran tunai dan QRIS, transaksi, laporan, serta pengaturan operasional.",
    paragraphs: [
      "Kopiria POS adalah aplikasi kasir untuk operasional kafe dengan dashboard penjualan, daftar pesanan aktif, manajemen menu, dan riwayat transaksi.",
      "Kasir dapat membuat pesanan untuk pembayaran tunai atau QRIS melalui Midtrans Snap. Riwayat transaksi mendukung pencarian, filter status dan tanggal, detail pesanan, serta cetak ulang struk.",
      "Aplikasi menyediakan laporan harian, mingguan, bulanan, dan rentang tanggal, serta pengaturan printer, pajak, biaya layanan, pembayaran, kata sandi, identitas kafe, dan footer struk.",
    ],
    features: [
      "Dashboard penjualan dan pemantauan pesanan aktif.",
      "Pembuatan pesanan dengan pembayaran tunai atau QRIS Midtrans Snap.",
      "Riwayat transaksi dengan pencarian, filter, detail, dan cetak ulang struk.",
      "Laporan penjualan berdasarkan hari, minggu, bulan, atau rentang tanggal.",
      "Pengaturan printer, pajak, biaya layanan, metode pembayaran, dan identitas kafe.",
    ],
    stack: ["React", "Vite", "TypeScript", "Tailwind CSS", "shadcn/ui", "Context API", "Axios", "Zod", "Node.js", "Express", "JWT", "bcryptjs", "Prisma ORM", "PostgreSQL", "REST API", "Midtrans Snap"],
    gallery: [{ src: "/assets/img/kopiria-dashboard.jpg", alt: "Dashboard Kopiria dengan ringkasan penjualan dan pesanan aktif.", caption: "Dashboard kasir Kopiria" }],
  },
  {
    id: "waArchive",
    title: "WA Notification Archive",
    category: "android",
    categoryKey: "categoryWaArchive",
    cardCopyKey: "cardWaArchive",
    artCopyKey: "waArtCaption",
    coverAlt: "Ilustrasi abstrak arsip lokal WA Notification Archive.",
    description: "Aplikasi Android yang mengarsipkan teks pesan WhatsApp yang tampil di notifikasi agar dapat dibaca kembali di perangkat.",
    paragraphs: [
      "WA Notification Archive menyimpan teks yang benar-benar diterima Android melalui notifikasi WhatsApp. Arsip tetap dapat dibaca setelah notifikasi dihapus dari panel perangkat atau pesan sumber tidak lagi tersedia.",
      "Arsip disimpan secara lokal di database Room. Nama pengirim, isi pesan, dan nama grup dienkripsi dengan AES-GCM menggunakan kunci Android Keystore; aplikasi tidak meminta izin internet dan tidak mengirim pesan ke server.",
      "Pengguna dapat mencari dan menyaring arsip, mengimpor atau mengekspornya sebagai JSON, serta mengelola pengaturan dan akses notifikasi dari aplikasi. Pesan yang tidak pernah tampil pada notifikasi tidak dapat dipulihkan.",
    ],
    features: [
      "Mencatat notifikasi WhatsApp dan WhatsApp Business yang didukung Android.",
      "Pencarian dan filter arsip berdasarkan sumber serta waktu.",
      "Enkripsi lokal dengan Android Keystore dan AES-GCM.",
      "Impor dan ekspor arsip dalam format JSON.",
      "Penyimpanan hanya di perangkat tanpa koneksi internet aplikasi.",
    ],
    stack: ["Kotlin", "Jetpack Compose", "Material 3", "Room", "Kotlin Coroutines", "Flow", "DataStore", "Android Keystore", "AES-GCM", "KSP", "Gradle"],
    gallery: [],
  },
  {
    id: "digitalInvitation",
    title: "Undangan Digital",
    category: "web-app",
    categoryKey: "categoryInvitation",
    cardCopyKey: "cardInvitation",
    artCopyKey: "invitationArtCaption",
    coverImage: "/assets/img/undangan-digital-home.png",
    coverAlt: "Halaman pembuka undangan pernikahan Mia dan Farid.",
    description: "Undangan pernikahan responsif dengan tautan nama tamu personal, informasi acara, galeri, RSVP, dan ucapan.",
    paragraphs: [
      "Undangan Digital adalah pengalaman undangan pernikahan mobile-first yang menampilkan nama tamu dari tautan khusus, lengkap dengan detail waktu dan lokasi acara, peta, kalender, serta galeri foto.",
      "Halaman undangan dilengkapi pembuka animatif, musik dan video, RSVP, serta kolom ucapan. RSVP dan ucapan divalidasi di browser dan server, lalu disimpan melalui Supabase; daftar ucapan terbaru dapat diperbarui secara realtime.",
      "Konten pasangan, acara, lokasi, dan aset dapat diubah melalui konfigurasi proyek sehingga templat dapat disesuaikan untuk acara lain.",
    ],
    features: [
      "Tautan undangan dengan nama penerima yang dipersonalisasi.",
      "Detail acara, lokasi peta, dan kalender.",
      "Galeri foto, musik, dan video.",
      "Form RSVP dan ucapan dengan validasi klien serta server.",
      "Penyimpanan RSVP dan ucapan melalui Supabase.",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS 4", "Supabase", "React Hook Form", "Zod", "Framer Motion", "GSAP", "Lucide React"],
    gallery: [{ src: "/assets/img/undangan-digital-home.png", alt: "Halaman pembuka undangan pernikahan Mia dan Farid.", caption: "Halaman pembuka undangan" }],
  },
  {
    id: "botemsMotor",
    title: "Botems Motor",
    category: "web-app",
    categoryKey: "categoryBotems",
    cardCopyKey: "cardBotems",
    artCopyKey: "botemsArtCaption",
    coverImage: "/assets/img/botems-motor-home.png",
    coverAlt: "Halaman utama website layanan Botems Motor.",
    description: "Website bengkel motor untuk menampilkan layanan, menghitung paket upgrade, mengecek work order, dan membuat booking servis.",
    paragraphs: [
      "Botems Motor menghadirkan katalog layanan bengkel, kalkulator upgrade motor, tracker work order, portofolio, dan formulir booking yang menghasilkan kode e-ticket.",
      "Backend REST API menyediakan penyimpanan booking dan work order menggunakan PostgreSQL. Frontend juga memuat contoh work order untuk memperlihatkan tahap pengerjaan servis secara jelas.",
      "Pelanggan dapat mengisi data motor, tanggal, layanan, dan catatan booking. Staf bengkel dapat menggunakan kode tiket untuk mencari booking dan mengelola informasi work order melalui API.",
    ],
    features: [
      "Katalog servis dan paket upgrade motor.",
      "Kalkulator estimasi paket dan pilihan perawatan.",
      "Tracker status work order berdasarkan kode servis.",
      "Form booking dengan kode e-ticket.",
      "REST API untuk booking dan work order dengan penyimpanan PostgreSQL.",
    ],
    stack: ["React 19", "TypeScript", "Vite 8", "Tailwind CSS 4", "Motion", "Node.js", "Express", "Prisma ORM 7", "PostgreSQL", "REST API"],
    gallery: [{ src: "/assets/img/botems-motor-home.png", alt: "Halaman utama website layanan Botems Motor.", caption: "Halaman utama Botems Motor" }],
  },
];

export function localizeProject(project: PortfolioProject, locale: PortfolioLocale): LocalizedProject {
  const localized = translations.projectDetails[locale]?.[project.id];
  const paragraphs = localized?.paragraphs ?? (project.detailKey ? [t(locale, project.detailKey)] : project.paragraphs);
  const gallery = project.gallery.map((image, index) => ({
    ...image,
    alt: localized?.galleryAlts?.[index] ?? image.alt,
    caption: localized?.galleryCaptions?.[index] ?? image.caption,
  }));

  return {
    ...project,
    localizedCategory: localized?.category ?? t(locale, project.categoryKey),
    localizedDescription: localized?.description ?? t(locale, project.cardCopyKey),
    localizedParagraphs: paragraphs,
    localizedFeatures: localized?.features ?? project.features,
    localizedGallery: gallery,
  };
}

export function projectCoverAlt(project: PortfolioProject, locale: PortfolioLocale): string {
  const firstGalleryAlt = translations.projectDetails[locale]?.[project.id]?.galleryAlts?.[0];
  return firstGalleryAlt ?? t(locale, project.cardCopyKey);
}
