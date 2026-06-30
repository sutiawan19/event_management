import type {
  Program,
  Applicant,
  Member,
  Certificate,
} from "@/types";

export const mockPrograms: Program[] = [
  {
    id: "1",
    slug: "festival-budaya-2025",
    name: "Festival Budaya UKM 2025",
    shortDescription:
      "Festival tahunan yang merayakan keberagaman budaya kampus dengan pertunjukan seni, pameran, dan workshop.",
    description:
      "Festival Budaya UKM 2025 adalah program kerja tahunan yang menjadi ajang perayaan keberagaman seni dan budaya di lingkungan kampus. Program ini menampilkan berbagai pertunjukan seni tradisional dan modern, pameran karya mahasiswa, serta workshop interaktif yang melibatkan seluruh civitas akademika.",
    benefits: [
      "Pengalaman berorganisasi dalam event berskala besar",
      "Pengembangan skill kepemimpinan dan koordinasi",
      "Sertifikat partisipasi resmi dari UKM",
      "Networking dengan mahasiswa lintas jurusan",
      "Portofolio untuk karir di bidang event & budaya",
    ],
    requirements: [
      "Mahasiswa aktif semester 1–6",
      "Bersedia hadir pada seluruh rangkaian kegiatan",
      "Komitmen penuh selama periode program",
      "Tidak sedang mengikuti program kerja lain yang bentrok",
    ],
    status: "Open",
    participantCount: 128,
    banner: "/images/banner-festival.jpg",
    category: "Seni & Budaya",
    createdAt: "2025-01-10",
    timeline: [
      {
        phase: "Pendaftaran",
        startDate: "2025-01-15",
        endDate: "2025-01-31",
        description: "Periode pengisian formulir pendaftaran online",
      },
      {
        phase: "Seleksi",
        startDate: "2025-02-03",
        endDate: "2025-02-07",
        description: "Wawancara dan tes kompetensi per divisi",
      },
      {
        phase: "Pengumuman",
        startDate: "2025-02-10",
        endDate: "2025-02-10",
        description: "Pengumuman peserta lolos seleksi",
      },
      {
        phase: "Pelaksanaan",
        startDate: "2025-03-01",
        endDate: "2025-03-31",
        description: "Persiapan dan pelaksanaan festival",
      },
    ],
    orgStructure: [
      { role: "Chairman", name: "Andi Pratama", nim: "21001001" },
      { role: "Vice Chairman", name: "Sari Dewi", nim: "21001002" },
      { role: "Secretary", name: "Budi Santoso", nim: "21001003" },
      { role: "Treasurer", name: "Rina Wulandari", nim: "21001004" },
    ],
    divisions: [
      {
        id: "d1",
        name: "Acara",
        responsibilities:
          "Merencanakan dan mengeksekusi seluruh rangkaian acara festival, termasuk rundown, koordinasi artis, dan teknis panggung.",
        quota: 20,
        remainingQuota: 8,
        questions: [
          {
            id: "q1",
            label: "Apa pengalaman berorganisasi yang pernah kamu ikuti?",
            type: "textarea",
            required: true,
          },
          {
            id: "q2",
            label: "Mengapa kamu tertarik bergabung di Divisi Acara?",
            type: "textarea",
            required: true,
          },
          {
            id: "q3",
            label: "Apakah kamu memiliki pengalaman MC atau moderator?",
            type: "text",
            required: false,
          },
        ],
      },
      {
        id: "d2",
        name: "Publikasi & Desain",
        responsibilities:
          "Membuat konten visual untuk promosi festival di media sosial, poster, banner, dan semua kebutuhan grafis event.",
        quota: 15,
        remainingQuota: 3,
        questions: [
          {
            id: "q1",
            label: "Software desain apa yang kamu kuasai?",
            type: "text",
            required: true,
          },
          {
            id: "q2",
            label: "Lampirkan link portofolio desain kamu (jika ada)",
            type: "text",
            required: false,
          },
          {
            id: "q3",
            label:
              "Ceritakan satu project desain yang paling kamu banggakan!",
            type: "textarea",
            required: true,
          },
        ],
      },
      {
        id: "d3",
        name: "Sponsorship & Humas",
        responsibilities:
          "Menjalin kerjasama dengan sponsor eksternal, mengurus perizinan, dan membangun relasi publik untuk keberhasilan festival.",
        quota: 12,
        remainingQuota: 5,
        questions: [
          {
            id: "q1",
            label:
              "Apakah kamu memiliki pengalaman mencari sponsor atau menjalin kerjasama?",
            type: "textarea",
            required: true,
          },
          {
            id: "q2",
            label:
              "Bagaimana strategi kamu untuk mendekati calon sponsor potensial?",
            type: "textarea",
            required: true,
          },
        ],
      },
      {
        id: "d4",
        name: "Perlengkapan & Logistik",
        responsibilities:
          "Mengelola semua kebutuhan perlengkapan, venue setup, transportasi, dan logistik selama persiapan hingga pelaksanaan festival.",
        quota: 18,
        remainingQuota: 12,
        questions: [
          {
            id: "q1",
            label:
              "Seberapa familiar kamu dengan pengelolaan logistik event?",
            type: "textarea",
            required: true,
          },
          {
            id: "q2",
            label: "Apakah kamu memiliki kendaraan pribadi yang bisa digunakan?",
            type: "text",
            required: false,
          },
        ],
      },
    ],
    gallery: [
      { id: "g1", src: "/images/gallery-1.jpg", alt: "Festival 2024 Opening" },
      { id: "g2", src: "/images/gallery-2.jpg", alt: "Penampilan Tari Tradisional" },
      { id: "g3", src: "/images/gallery-3.jpg", alt: "Workshop Batik" },
      { id: "g4", src: "/images/gallery-4.jpg", alt: "Pameran Seni" },
      { id: "g5", src: "/images/gallery-5.jpg", alt: "Closing Ceremony" },
      { id: "g6", src: "/images/gallery-6.jpg", alt: "Dokumentasi Panitia" },
    ],
    faq: [
      {
        id: "f1",
        question: "Apakah pendaftaran dikenakan biaya?",
        answer:
          "Tidak, pendaftaran sepenuhnya gratis. Peserta justru akan mendapat fasilitas berupa seragam panitia dan konsumsi selama kegiatan.",
      },
      {
        id: "f2",
        question: "Berapa lama komitmen yang dibutuhkan?",
        answer:
          "Program berlangsung selama ± 2,5 bulan, dari fase persiapan (Februari) hingga pelaksanaan festival (Maret 2025).",
      },
      {
        id: "f3",
        question: "Apakah bisa mendaftar lebih dari satu divisi?",
        answer:
          "Satu pendaftar hanya bisa memilih satu divisi untuk memastikan kualitas kontribusi yang optimal.",
      },
      {
        id: "f4",
        question: "Kapan pengumuman hasil seleksi diumumkan?",
        answer:
          "Pengumuman akan dilakukan pada 10 Februari 2025 melalui WhatsApp dan email yang didaftarkan.",
      },
    ],
    whatsappGroup: "https://chat.whatsapp.com/mock-link-festival",
  },
  {
    id: "2",
    slug: "kompetisi-inovasi-2025",
    name: "Kompetisi Inovasi Mahasiswa 2025",
    shortDescription:
      "Ajang kompetisi untuk mahasiswa yang ingin mengembangkan ide inovatif dan solusi teknologi untuk masalah nyata.",
    description:
      "Kompetisi Inovasi Mahasiswa 2025 adalah wadah bagi mahasiswa berbakat untuk mewujudkan ide-ide inovatif mereka. Program ini mencakup workshop mentoring, pitching session, dan pameran prototype yang dihadiri oleh investor dan industri.",
    benefits: [
      "Mentoring langsung dari praktisi industri",
      "Dana pengembangan prototype",
      "Kesempatan presentasi di hadapan investor",
      "Sertifikat kompetisi bergengsi",
      "Networking dengan ekosistem startup",
    ],
    requirements: [
      "Mahasiswa aktif semua jurusan",
      "Memiliki ide/konsep inovasi",
      "Bersedia mengikuti semua sesi workshop",
    ],
    status: "Open",
    participantCount: 89,
    banner: "/images/banner-kompetisi.jpg",
    category: "Inovasi & Teknologi",
    createdAt: "2025-01-05",
    timeline: [
      {
        phase: "Pendaftaran",
        startDate: "2025-01-20",
        endDate: "2025-02-10",
        description: "Submit proposal inovasi",
      },
      {
        phase: "Seleksi",
        startDate: "2025-02-12",
        endDate: "2025-02-20",
        description: "Review proposal oleh juri",
      },
      {
        phase: "Pengumuman",
        startDate: "2025-02-22",
        endDate: "2025-02-22",
        description: "Pengumuman tim yang lolos",
      },
      {
        phase: "Pelaksanaan",
        startDate: "2025-03-10",
        endDate: "2025-04-20",
        description: "Workshop, mentoring, dan final pitching",
      },
    ],
    orgStructure: [
      { role: "Chairman", name: "Dimas Kurniawan", nim: "20002001" },
      { role: "Secretary", name: "Putri Handayani", nim: "20002002" },
      { role: "Treasurer", name: "Fajar Nugroho", nim: "20002003" },
    ],
    divisions: [
      {
        id: "d1",
        name: "Koordinasi Peserta",
        responsibilities:
          "Mengelola komunikasi dengan peserta, memastikan kehadiran, dan membantu peserta selama program berlangsung.",
        quota: 10,
        remainingQuota: 6,
        questions: [
          {
            id: "q1",
            label: "Pengalaman apa yang membuatmu cocok untuk koordinasi peserta?",
            type: "textarea",
            required: true,
          },
        ],
      },
      {
        id: "d2",
        name: "Teknis & IT",
        responsibilities:
          "Mengelola platform digital kompetisi, live streaming pitching session, dan dukungan teknis selama event.",
        quota: 8,
        remainingQuota: 2,
        questions: [
          {
            id: "q1",
            label: "Teknologi apa yang kamu kuasai?",
            type: "text",
            required: true,
          },
          {
            id: "q2",
            label: "Pernahkah kamu mengelola live streaming atau event online?",
            type: "textarea",
            required: true,
          },
        ],
      },
    ],
    gallery: [
      { id: "g1", src: "/images/gallery-7.jpg", alt: "Pitching Session 2024" },
      { id: "g2", src: "/images/gallery-8.jpg", alt: "Workshop Inovasi" },
      { id: "g3", src: "/images/gallery-9.jpg", alt: "Pemenang 2024" },
    ],
    faq: [
      {
        id: "f1",
        question: "Apakah harus punya background IT untuk ikut?",
        answer:
          "Tidak! Kompetisi ini terbuka untuk semua jurusan. Inovasi bisa datang dari bidang apapun.",
      },
      {
        id: "f2",
        question: "Bolehkah mendaftar sebagai tim?",
        answer:
          "Untuk panitia, pendaftaran individual. Untuk peserta kompetisi sendiri, bisa dalam tim 2-4 orang.",
      },
    ],
    whatsappGroup: "https://chat.whatsapp.com/mock-link-kompetisi",
  },
  {
    id: "3",
    slug: "pelatihan-kepemimpinan-2025",
    name: "Pelatihan Kepemimpinan Mahasiswa",
    shortDescription:
      "Program intensif pengembangan soft skill kepemimpinan untuk mahasiswa yang ingin menjadi pemimpin masa depan.",
    description:
      "Program pelatihan kepemimpinan dirancang untuk membekali mahasiswa dengan skill kepemimpinan, komunikasi, problem-solving, dan manajemen tim yang dibutuhkan di dunia profesional.",
    benefits: [
      "Pelatihan dari trainer berpengalaman",
      "Simulasi situasi kepemimpinan nyata",
      "Sertifikat kompetensi kepemimpinan",
      "Akses ke alumni network",
    ],
    requirements: [
      "Mahasiswa semester 3 ke atas",
      "IPK minimal 3.00",
      "Pernah aktif di organisasi kampus",
    ],
    status: "Coming Soon",
    participantCount: 45,
    banner: "/images/banner-leadership.jpg",
    category: "Pengembangan Diri",
    createdAt: "2025-01-12",
    timeline: [
      {
        phase: "Pendaftaran",
        startDate: "2025-03-01",
        endDate: "2025-03-15",
        description: "Pendaftaran dibuka",
      },
      {
        phase: "Seleksi",
        startDate: "2025-03-18",
        endDate: "2025-03-22",
        description: "Seleksi berkas dan wawancara",
      },
      {
        phase: "Pengumuman",
        startDate: "2025-03-25",
        endDate: "2025-03-25",
        description: "Pengumuman peserta",
      },
      {
        phase: "Pelaksanaan",
        startDate: "2025-04-05",
        endDate: "2025-05-30",
        description: "Program pelatihan intensif",
      },
    ],
    orgStructure: [
      { role: "Chairman", name: "Maya Saptari", nim: "19003001" },
      { role: "Vice Chairman", name: "Rizki Hermawan", nim: "19003002" },
    ],
    divisions: [
      {
        id: "d1",
        name: "Fasilitator",
        responsibilities:
          "Memfasilitasi sesi diskusi dan simulasi kepemimpinan, memastikan peserta mendapat pengalaman belajar yang optimal.",
        quota: 8,
        remainingQuota: 8,
        questions: [
          {
            id: "q1",
            label: "Apa pendekatan kamu dalam memfasilitasi diskusi kelompok?",
            type: "textarea",
            required: true,
          },
        ],
      },
    ],
    gallery: [],
    faq: [
      {
        id: "f1",
        question: "Kapan program ini dimulai?",
        answer:
          "Program akan dimulai April 2025. Pendaftaran akan dibuka pada 1 Maret 2025.",
      },
    ],
    whatsappGroup: undefined,
  },
];

export const mockApplicants: Applicant[] = [
  {
    id: "a1",
    registrationCode: "FBU2025-A1B2",
    fullName: "Ahmad Fauzi",
    nim: "22010001",
    whatsapp: "081234567890",
    programId: "1",
    programName: "Festival Budaya UKM 2025",
    divisionId: "d1",
    divisionName: "Acara",
    status: "Pending",
    answers: {
      q1: "Saya pernah menjadi anggota OSIS selama 2 tahun dan ketua kelas.",
      q2: "Saya memiliki passion di bidang event management dan ingin mengasah kemampuan tersebut.",
      q3: "Ya, pernah menjadi MC di acara perpisahan sekolah.",
    },
    appliedAt: "2025-01-20T08:30:00Z",
  },
  {
    id: "a2",
    registrationCode: "FBU2025-C3D4",
    fullName: "Bunga Citra",
    nim: "22010002",
    whatsapp: "081234567891",
    programId: "1",
    programName: "Festival Budaya UKM 2025",
    divisionId: "d2",
    divisionName: "Publikasi & Desain",
    status: "Accepted",
    answers: {
      q1: "Adobe Photoshop, Illustrator, Figma, Canva",
      q2: "behance.net/bungacitra",
      q3: "Saya pernah membuat identitas visual untuk startup lokal yang sekarang sudah memiliki 10K followers.",
    },
    appliedAt: "2025-01-19T14:15:00Z",
  },
  {
    id: "a3",
    registrationCode: "FBU2025-E5F6",
    fullName: "Cahyo Purnomo",
    nim: "22010003",
    whatsapp: "081234567892",
    programId: "1",
    programName: "Festival Budaya UKM 2025",
    divisionId: "d1",
    divisionName: "Acara",
    status: "Rejected",
    answers: {
      q1: "Belum pernah ikut organisasi.",
      q2: "Pengen coba-coba aja.",
      q3: "Tidak.",
    },
    appliedAt: "2025-01-21T10:00:00Z",
  },
  {
    id: "a4",
    registrationCode: "KIM2025-G7H8",
    fullName: "Dewi Rahmawati",
    nim: "21010004",
    whatsapp: "081234567893",
    programId: "2",
    programName: "Kompetisi Inovasi Mahasiswa 2025",
    divisionId: "d2",
    divisionName: "Teknis & IT",
    status: "Accepted",
    answers: {
      q1: "JavaScript, Python, React, Node.js",
      q2: "Ya, pernah mengelola live streaming untuk webinar jurusan dengan 300+ peserta.",
    },
    appliedAt: "2025-01-22T09:45:00Z",
    isCoordinator: true,
  },
];

export const mockMembers: Member[] = [
  {
    id: "m1",
    name: "Dewi Rahmawati",
    nim: "21010004",
    programsJoined: 5,
    certificatesEarned: 5,
    achievements: ["Senior Committee", "Coordinator"],
  },
  {
    id: "m2",
    name: "Bunga Citra",
    nim: "22010002",
    programsJoined: 4,
    certificatesEarned: 4,
    achievements: ["Active Committee", "Coordinator"],
  },
  {
    id: "m3",
    name: "Andi Pratama",
    nim: "21001001",
    programsJoined: 6,
    certificatesEarned: 6,
    achievements: ["Senior Committee", "Chairman"],
  },
  {
    id: "m4",
    name: "Rizki Hermawan",
    nim: "19003002",
    programsJoined: 3,
    certificatesEarned: 3,
    achievements: ["Beginner Committee", "Active Committee"],
  },
  {
    id: "m5",
    name: "Maya Saptari",
    nim: "19003001",
    programsJoined: 7,
    certificatesEarned: 7,
    achievements: ["Senior Committee", "Coordinator", "Chairman"],
  },
];

export const mockCertificates: Certificate[] = [
  {
    id: "cert1",
    applicantId: "a2",
    participantName: "Bunga Citra",
    programName: "Festival Budaya UKM 2025",
    divisionName: "Publikasi & Desain",
    issuedAt: "2025-04-01",
    verifyCode: "VERIFY-FBU-2025-BC",
  },
  {
    id: "cert2",
    applicantId: "a4",
    participantName: "Dewi Rahmawati",
    programName: "Kompetisi Inovasi Mahasiswa 2025",
    divisionName: "Teknis & IT",
    issuedAt: "2025-05-01",
    verifyCode: "VERIFY-KIM-2025-DR",
  },
];

export const mockStats = {
  totalPrograms: 12,
  activePrograms: 3,
  totalParticipants: 847,
  certificatesIssued: 634,
};

export const mockFavoriteDivisions = [
  { name: "Acara", count: 234 },
  { name: "Publikasi & Desain", count: 198 },
  { name: "Sponsorship", count: 156 },
  { name: "Teknis & IT", count: 134 },
  { name: "Perlengkapan", count: 125 },
];

export const mockPopularPrograms = mockPrograms.slice(0, 3);
