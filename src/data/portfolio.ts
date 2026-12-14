/**
 * ==========================================================================
 *  DATA PORTOFOLIO TERPUSAT
 *  Ubah semua konten situs dari file ini saja.
 *  Ganti nilai bertanda [PLACEHOLDER] dengan data asli Anda.
 * ==========================================================================
 */

export const personal = {
  fullName: "Bima Adhasetra Yodha Pamungkas",
  shortName: "Bima Adhasetra",
  role: "Mahasiswa D4 Teknik Telekomunikasi",
  tagline:
    "DWDM & Optical Transport Support · Pengembang IoT & Sistem Tertanam",
  location: "Semarang, Indonesia",
  email: "bimaadhasetra@gmail.com",
  aboutShort:
    "Mahasiswa Sarjana Terapan (D4) Teknik Telekomunikasi Semester 7 dengan pengalaman industri langsung sebagai DWDM Engineer. Berfokus pada integrasi infrastruktur jaringan optik, sistem tertanam (IoT), dan otomasi perangkat lunak untuk menciptakan solusi teknis yang andal dan efisien.",
  aboutLong: `Berawal dari rasa ingin tahu tentang bagaimana perangkat fisik dan sistem digital saling terhubung, saya mendalami bidang teknik telekomunikasi, infrastruktur jaringan optik, hingga pengembangan sistem tertanam (IoT) dan otomasi alur kerja. Saya senang membangun solusi yang tidak hanya berjalan baik secara teknis, tetapi juga fungsional dan aplikatif.

Di luar dunia rekayasa telekomunikasi dan proyek digital, saya biasanya menghabiskan waktu mendengarkan musik, bermain bola, atau menikmati perjalanan`,
  // [PLACEHOLDER] Ganti dengan URL media sosial asli Anda
  socials: {
    linkedin: "https://www.linkedin.com/in/bima-adhasetra-0607072b8/",
    github: "https://github.com/bimaadhasetra",
    instagram: "https://instagram.com/bimadhasetra",
  },
};

export const aboutFocus = [
  {
    title: "Jaringan Transport Optik & DWDM",
    desc: "Optical Transport & DWDM Networks",
  },
  {
    title: "Jaringan Komputer & Infrastruktur",
    desc: "Computer Networking & Infrastructure",
  },
  {
    title: "IoT & Sistem Tertanam",
    desc: "IoT & Embedded Systems",
  },
  {
    title: "Otomasi Jaringan & Alur Kerja",
    desc: "Network & Workflow Automation",
  },
  {
    title: "Integrasi Perangkat Keras & Lunak",
    desc: "Hardware & Software Integration",
  },
];

export const navLinks = [
  { label: "Tentang", href: "#tentang" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Proyek", href: "#proyek" },
  { label: "Pengalaman", href: "#pengalaman" },
  { label: "Pendidikan", href: "#pendidikan" },
  { label: "Sertifikat", href: "#sertifikat" },
  { label: "Kontak", href: "#kontak" },
];

export interface SkillGroup {
  title: string;
  hint: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Jaringan Optik & Komputer",
    hint: "Optical & Networking",
    items: [
      "DWDM Fundamentals & Optical Transport",
      "Pengujian Optik OTDR & OPM",
      "Fiber Optic Patching & Splicing",
      "Huawei iMaster NCE & OptiX OSN (M12/M24)",
      "Nokia NSP / WS-NOC & 1830 PSS-16II",
      "Cisco Networking & MikroTik",
    ],
  },
  {
    title: "IoT & Sistem Tertanam",
    hint: "IoT & Embedded Systems",
    items: [
      "ESP32 & NodeMCU (ESP8266)",
      "Arduino Uno",
      "MQTT & HTTP",
      "Modbus, UART, I2C, SPI",
    ],
  },
  {
    title: "Alat & Platform",
    hint: "Tools & Platforms",
    items: [
      "Cisco Packet Tracer & PNETLab",
      "Proxmox & Ubuntu Linux",
      "Wireshark",
      "Arduino IDE & PlatformIO",
      "Node-RED",
      "Orange Data Mining & Jupyter Notebook",
      "Git, GitHub & VS Code",
    ],
  },
{
    title: "Soft Skills",
    hint: "",
    items: [
      "Komunikasi Tim & Koordinasi Lapangan",
      "Pemecahan Masalah",
      "Kewirausahaan & Operasional E-Commerce",
      "Pemasaran Digital",
      "Adaptabilitas & Inisiatif Mandiri",
    ],
  },
];

export interface Project {
  id: string;
  index: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  image?: string; // path dari /public, contoh: "/images/projects/nama.jpg"
}

export const projects: Project[] = [
  {
    id: "irigasi-pintar",
    index: "01",
    title: "Sistem Irigasi Pintar & Pemantauan Lingkungan Otomatis",
    category: "IoT · Sistem Tertanam",
    description:
      "Prototipe pemantauan dan penyiraman otomatis untuk budidaya kangkung yang dilengkapi telemetri kelembapan tanah, suhu, dan kelembapan udara secara real-time, aktuasi pompa dual-relay, tampilan lokal LCD I2C 16x2, serta dasbor web berbasis PHP/MySQL.",
    technologies: [
      "NodeMCU (ESP8266)",
      "DHT22",
      "Sensor Kelembapan Tanah",
      "Dual Relay",
      "I2C LCD",
      "PHP",
      "MySQL",
    ],
    features: [
      "Telemetri kelembapan tanah, suhu, dan kelembapan udara secara real-time",
      "Aktuasi pompa otomatis melalui dual relay",
      "Tampilan lokal LCD I2C 16x2",
      "Dasbor web berbasis PHP/MySQL untuk visualisasi data",
    ],
    image: "/images/projects/irigasi-pintar.jpg", // Letakkan file di public/images/projects/
  },
  {
    id: "irigasi-pintar",
    index: "02",
    title: "Implementasi & Integrasi Centralized Log Management (JagaLog)",
    category: "Infrastruktur Server & Keamanan",
    description:
      "Implementasi server pemantauan log jaringan terpusat berbasis kontainer Linux pada lingkungan virtualisasi Proxmox VE. Terintegrasi dengan perangkat gateway Ruijie dan router MikroTik untuk pengumpulan log aktivitas serta pemantauan keamanan jaringan secara real-time.",
    technologies: [
      "Proxmox VE",
      "Linux Container (LXC)",
      "JagaLog",
      "MikroTik",
      "Ruijie",
    ],
    features: [
      "Deployment server JagaLog terisolasi pada Linux Container (LXC) di Proxmox VE",
      "Integrasi pengiriman syslog otomatis dari perangkat router MikroTik dan gateway Ruijie",
      "Agregasi, penyimpanan, dan pemfilteran log aktivitas jaringan secara terpusat",
     "Pemantauan lalu lintas serta deteksi anomali keamanan jaringan secara real-time",
    ],
    image: "/images/projects/jagalog.jpg", // Letakkan file di public/images/projects/
  },
  {
    id: "prediksi-kecelakaan",
    index: "03",
    title: "Pemodelan Prediktif Tingkat Keparahan Kecelakaan Lalu Lintas",
    category: "Data Mining · Machine Learning",
    description:
      "Analisis data mining dan machine learning terhadap 12.316 data kecelakaan lalu lintas dengan membandingkan model klasifikasi Decision Tree dan Linear Regression untuk mengevaluasi faktor tingkat keparahan serta jumlah korban.",
    technologies: [
      "Orange Data Mining",
      "Decision Tree",
      "Linear Regression",
      "Data Preprocessing",
    ],
    features: [
      "Analisis 12.316 rekaman data kecelakaan lalu lintas",
      "Perbandingan performa model klasifikasi",
      "Evaluasi faktor tingkat keparahan dan jumlah korban",
    ],
    image: "/images/projects/prediksi-kecelakaan.jpg",
  },
  {
    id: "palang-pintu-ektp",
    index: "04",
    title: "Sistem Palang Pintu Berbasis E-KTP",
    category: "IoT · Kendali Akses",
    description:
      "Sistem kendali akses otomatis berbasis E-KTP menggunakan modul RFID yang membaca NIK dari chip KTP elektronik. Palang pintu akan terbuka secara otomatis jika NIK terdeteksi dalam database yang terautentikasi, dilengkapi log akses real-time dan antarmuka manajemen berbasis web.",
    technologies: [
      "ESP32",
      "RFID RC522",
      "E-KTP NFC",
      "Servo Motor",
      "MySQL",
      "PHP",
      "Node.js",
    ],
    features: [
      "Pembacaan chip NFC pada E-KTP menggunakan modul RFID",
      "Verifikasi NIK terhadap database pengguna terautentikasi",
      "Kendali palang pintu otomatis via servo motor",
      "Log akses masuk dan keluar secara real-time",
      "Antarmuka web untuk manajemen pengguna dan riwayat akses",
    ],
    image: "/images/projects/palang-pintu-ektp.jpg",
  },
];

export interface ExperienceItem {
  id: string;
  period: string;
  badge: string;
  company: string;
  parent?: string;
  role: string;
  division?: string;
  location: string;
  description: string[];
  image?: string; // path dari /public, contoh: "/images/experiences/nama.jpg"
}

export const experiences: ExperienceItem[] = [
  {
    id: "bagus2stock",
    period: "2024 — Sekarang",
    badge: "Aktif",
    company: "bagus2stock",
    role: "Founder",
    location: "Semarang, Indonesia",
    description: [
      "Membangun dan mengembangkan bisnis e-commerce di bidang streetwear yang berfokus pada penjualan produk edisi terbatas (limited edition) serta barang koleksi dari berbagai merek lokal dan internasional, seperti Rucas, Chambre, dan Calle.",
      "Bertanggung jawab atas keseluruhan operasional bisnis, mencakup proses pengadaan produk (sourcing), verifikasi keaslian barang (authenticity check), pengelolaan katalog dan fotografi produk, pemasaran digital, serta pelayanan pelanggan.",
      "Menyusun strategi penetapan harga dan pengelolaan inventaris dengan mempertimbangkan tren serta permintaan pasar guna meningkatkan efisiensi perputaran stok dan mempertahankan kepercayaan serta kepuasan pelanggan.",
    ],
    image: "/images/experiences/bagus2stock.jpg", // Letakkan file di public/images/experiences/
  },
  {
    id: "weave",
    period: "Feb 2026 — Sep 2026",
    badge: "Magang Industri",
    company: "PT Integrasi Jaringan Ekosistem (Weave)",
    parent: "Anak Perusahaan PT Solusi Sinergi Digital Tbk",
    role: "DWDM Engineer Support Intern",
    division: "Divisi Network Development",
    location: "Jakarta, Indonesia",
    description: [
      "Memantau dan mengoperasikan jaringan transport optik DWDM menggunakan Huawei iMaster NCE serta Nokia NSP / WS-NOC.",
      "Melaksanakan integrasi layanan 100G/OCh, pembaruan lembar kapasitas optik (OCh capacity sheet), penyusunan laporan span loss mingguan, serta pembuatan desain topologi.",
      "Melakukan pekerjaan lapangan di data center dan site PoP meliputi fiber optic patching, splicing, pengukuran OPM/OTDR, integrasi link DWDM/MPLS, serta pengoperasian perangkat keras Huawei OptiX OSN M12/M24 dan Nokia 1830 PSS-16II.",
    ],
    image: "/images/experiences/weave.jpg", // Letakkan file di public/images/experiences/
  },
];

export interface CertificationItem {
  title: string;
  issuer: string;
  verified: boolean;
  note?: string;
  details?: {
    nim: string;
    name: string;
    dateOfTest: string;
    className: string;
    listening: number;
    reading: number;
    total: number;
  };
}

export const education = {
  institution: "Politeknik Negeri Semarang",
  faculty: "D4 Teknik Telekomunikasi",
  program:
    "Sarjana Terapan (D4) Teknik Telekomunikasi — Semester 7",
  status: "Sedang Berjalan",
  highSchool: {
    institution: "SMA Negeri Colomadu",
    major: "MIPA",
    period: "2019 — 2023",
    status: "Lulus",
  },
  certifications: [
    {
      title: "CCNA: Introduction to Networks",
      issuer: "Cisco Networking Academy",
      verified: true,
    },
    {
      title: "CCNA: Enterprise Networking, Security, and Automation",
      issuer: "Cisco Networking Academy",
      verified: true,
    },
    {
      title: "CCNA: Switching, Routing, and Wireless Essentials",
      issuer: "Cisco Networking Academy",
      verified: true,
    },
    {
      title: "Linux Unhatched",
      issuer: "Cisco Networking Academy",
      verified: true,
    },
    {
      title: "TOEIC International",
      issuer: "Test of English for International Communication",
      verified: true,
      details: {
        nim: "43123104",
        name: "BIMA ADHASETRA YODHA P",
        dateOfTest: "11 August 2026",
        className: "TE 4 B",
        listening: 400,
        reading: 350,
        total: 750,
      },
    },
  ] as CertificationItem[],
};

export const contact = {
  heading: "Mari Terhubung",
  subheading:
    "Terbuka untuk peluang kerja sama, proyek, maupun diskusi seputar jaringan optik, IoT, dan otomasi.",
};
