export interface BimwinModule {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  instructor: string;
  iconName: string;
  summary: string[];
  keyTakeaways: string[];
}

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // 0-3
  explanation: string;
  category: string;
}

export const BIMWIN_MODULES: BimwinModule[] = [
  {
    id: 'modul-1',
    title: 'Modul 1: Fondasi & Tujuan Pernikahan Sakinah',
    subtitle: 'Memahami makna pernikahan menurut UU No. 1/1974 & Syariat Islam',
    duration: '45 Menit',
    instructor: 'Kepala KUA Kec. Gumukmas',
    iconName: 'HeartHandshake',
    summary: [
      'Pernikahan bukan sekadar ikatan lahir batin antara pria dan wanita, melainkan ibadah terpanjang untuk membentuk keluarga yang sakinah, mawaddah, wa rahmah.',
      'Berdasarkan UU No. 1 Tahun 1974 tentang Perkawinan jo. UU No. 16 Tahun 2019, usia minimal calon pengantin adalah 19 tahun demi kesiapan fisik dan mental.',
      'Hak dan kewajiban suami istri diatur secara seimbang (mu’asyarah bil ma’ruf), di mana suami sebagai pemimpin keluarga yang bertanggung jawab penuh terhadap nafkah dan perlindungan, serta istri sebagai mitra sejajar pengelola rumah tangga.'
    ],
    keyTakeaways: [
      'Pernikahan adalah akad yang sangat kuat (mitsaqan ghalizha).',
      'Pentingnya pencatatan nikah resmi di KUA demi kepastian hukum keluarga dan anak.',
      'Komitmen bersama dalam menegakkan nilai-nilai religius di rumah tangga.'
    ]
  },
  {
    id: 'modul-2',
    title: 'Modul 2: Psikologi Keluarga & Adaptasi Perkawinan',
    subtitle: 'Menyatukan dua karakter berbeda dan manajemen emosi dalam rumah tangga',
    duration: '60 Menit',
    instructor: 'Konselor Keluarga & Psikolog',
    iconName: 'Users',
    summary: [
      'Tahun pertama pernikahan adalah fase penyesuaian (adjustment phase) yang paling krusial karena menyatukan latar belakang keluarga, kebiasaan, dan pola pikir yang berbeda.',
      'Komunikasi asertif (menyampaikan perasaan tanpa menyalahkan) adalah kunci utama menghindari kesalahpahaman.',
      'Pentingnya memahami bahasa cinta (love languages) pasangan masing-masing: kata-kata pujian, waktu berkualitas, hadiah, tindakan melayani, dan sentuhan fisik.'
    ],
    keyTakeaways: [
      'Menghindari sikap defensif saat terjadi perbedaan pendapat.',
      'Saling menghargai privasi dan ruang emosional pasangan.',
      'Melibatkan nilai sabar (shabr) dan syukur dalam dinamika harian.'
    ]
  },
  {
    id: 'modul-3',
    title: 'Modul 3: Kesehatan Reproduksi & Perencanaan Keluarga',
    subtitle: 'Menjaga kesehatan fisik, mental, dan reproduksi menuju keturunan yang sehat',
    duration: '50 Menit',
    instructor: 'Puskesmas / Tenaga Medis Gumukmas',
    iconName: 'Activity',
    summary: [
      'Kesehatan reproduksi pra-nikah meliputi pemeriksaan kesehatan (screening pranikah) seperti cek hemoglobin (Hb), thalasemian, HIV/IMS, dan imunisasi TT bagi calon pengantin wanita.',
      'Perencanaan kehamilan (family planning) yang sehat demi mencegah stunting dan memastikan tumbuh kembang anak yang optimal.',
      'Kesehatan mental ibu hamil dan peran suami dalam mendampingi masa kehamilan hingga pasca persalinan.'
    ],
    keyTakeaways: [
      'Pentingnya deteksi dini kesehatan sebelum menikah.',
      'Kerja sama suami istri dalam pengasuhan anak sejak dalam kandungan.',
      'Pola gizi seimbang untuk pencegahan stunting di Kecamatan Gumukmas.'
    ]
  },
  {
    id: 'modul-4',
    title: 'Modul 4: Manajemen Konflik & Ketahanan Keluarga',
    subtitle: 'Strategi penyelesaian masalah dan pengelolaan keuangan keluarga',
    duration: '50 Menit',
    instructor: 'Penyuluh Agama Islam KUA Gumukmas',
    iconName: 'ShieldCheck',
    summary: [
      'Setiap keluarga pasti menghadapi konflik. Yang membedakan adalah cara menyelesaikannya secara bijak (win-win solution) tanpa melibatkan pihak ketiga yang memperkeruh suasana.',
      'Manajemen keuangan keluarga: menyusun anggaran bulanan, membedakan antara kebutuhan (needs) dan keinginan (wants), serta menyiapkan dana darurat.',
      'Mitigasi masalah sosial dan pencegahan kekerasan dalam rumah tangga (KDRT) melalui pendekatan komunikasi yang dialogis dan spiritual.'
    ],
    keyTakeaways: [
      'Menyelesaikan masalah dengan kepala dingin di tempat yang privat.',
      'Transparansi finansial antara suami dan istri.',
      'Menguatkan ketahanan keluarga melalui nilai spiritual dan sosial kemasyarakatan.'
    ]
  }
];

export const PRETEST_QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Apa tujuan utama dari pelaksanaan Bimbingan Perkawinan (Bimwin) di KUA?',
    options: [
      'Mengisi waktu luang calon pengantin sebelum menikah',
      'Memberikan bekal pengetahuan, pemahaman, dan keterampilan mengelola rumah tangga sakinah',
      'Syarat administratif semata untuk mendapatkan buku nikah',
      'Menguji kecerdasan akademik calon pengantin'
    ],
    correctAnswer: 1,
    explanation: 'Bimbingan perkawinan bertujuan membekali calon pengantin dengan wawasan agama, psikologi, kesehatan reproduksi, dan manajemen konflik agar terwujud keluarga yang sakinah, mawaddah, wa rahmah.',
    category: 'Fondasi Pernikahan'
  },
  {
    id: 2,
    question: 'Berdasarkan UU No. 16 Tahun 2019 (perubahan atas UU No. 1/1974), batas usia minimal pernikahan bagi calon suami dan istri adalah:',
    options: [
      '16 tahun untuk pria dan 16 tahun untuk wanita',
      '18 tahun untuk pria dan 16 tahun untuk wanita',
      '19 tahun untuk pria dan 19 tahun untuk wanita',
      '21 tahun untuk pria dan 19 tahun untuk wanita'
    ],
    correctAnswer: 2,
    explanation: 'UU No. 16 Tahun 2019 menetapkan usia minimal menikah bagi kedua belah pihak (pria maupun wanita) adalah 19 tahun demi kesiapan biologis, psikologis, dan sosial.',
    category: 'Regulasi & Hukum'
  },
  {
    id: 3,
    question: 'Dalam konsep keluarga sakinah, bagaimana kedudukan suami dan istri dalam rumah tangga?',
    options: [
      'Suami berkuasa mutlak dan istri harus menuruti semua perintah tanpa dialog',
      'Istri memegang kendali penuh atas keuangan dan keputusan keluarga',
      'Mitra sejajar yang saling melengkapi, bermusyawarah, dan memiliki hak serta kewajiban seimbang',
      'Tidak ada pemimpin yang jelas dalam mengambil keputusan'
    ],
    correctAnswer: 2,
    explanation: 'Islam dan hukum positif memandang suami istri sebagai mitra sejajar (mu’asyarah bil ma’ruf) di mana suami sebagai pemimpin yang bertanggung jawab dan istri sebagai pendamping yang aktif bermusyawarah.',
    category: 'Fondasi Pernikahan'
  },
  {
    id: 4,
    question: 'Mengapa komunikasi asertif sangat penting dalam tahun-tahun pertama pernikahan?',
    options: [
      'Agar dapat memenangkan setiap perdebatan dengan pasangan',
      'Agar pasangan selalu menuruti apa yang kita inginkan tanpa syarat',
      'Agar dapat menyampaikan perasaan, harapan, dan batasan diri secara jujur tanpa menyakiti pasangan',
      'Agar tidak perlu berbicara ketika sedang marah'
    ],
    correctAnswer: 2,
    explanation: 'Komunikasi asertif memungkinkan seseorang mengekspresikan diri secara jelas dan terbuka dengan tetap menghormati perasaan pasangannya, sehingga mencegah kesalahpahaman berlarut-larut.',
    category: 'Psikologi Keluarga'
  },
  {
    id: 5,
    question: 'Pemeriksaan kesehatan pranikah (prandial/screening) bagi calon pengantin wanita sangat dianjurkan untuk mendeteksi:',
    options: [
      'Bakat seni dan kemampuan memasak',
      'Kadar hemoglobin (Hb) untuk mencegah anemia dan risiko stunting pada anak',
      'Golongan darah untuk menentukan jumlah anak',
      'Tinggi badan ideal untuk berkarir'
    ],
    correctAnswer: 1,
    explanation: 'Pemeriksaan Hb bagi calon pengantin wanita sangat krusial untuk mendeteksi anemia gizi, yang merupakan salah satu faktor risiko utama terjadinya stunting pada anak kelak.',
    category: 'Kesehatan Reproduksi'
  },
  {
    id: 6,
    question: 'Apa langkah pertama yang paling tepat ketika terjadi perbedaan pendapat yang memicu emosi antara suami dan istri?',
    options: [
      'Langsung menceritakan masalah kepada orang tua masing-masing di media sosial',
      'Diam seribu bahasa dan mendiamkan pasangan selama berminggu-minggu',
      'Mengambil jeda (cooling down) sejenak dan membicarakannya kembali dengan kepala dingin',
      'Meminta cerai agar masalah segera selesai'
    ],
    correctAnswer: 2,
    explanation: 'Cooling down atau mengambil jeda saat emosi memuncak membantu meredakan respons amigdala otak, sehingga diskusi lanjutan dapat dilakukan secara rasional dan penuh kasih sayang.',
    category: 'Manajemen Konflik'
  },
  {
    id: 7,
    question: 'Dalam pengelolaan keuangan keluarga yang sehat, hal mana yang harus diutamakan?',
    options: [
      'Menghabiskan seluruh gaji bulan ini untuk liburan mewah',
      'Membuat anggaran bulanan dengan membedakan kebutuhan primer (needs) dan keinginan (wants)',
      'Menyerahkan seluruh uang tanpa pencatatan kepada pihak ketiga',
      'Meminjam uang secara online demi gaya hidup'
    ],
    correctAnswer: 1,
    explanation: 'Perencanaan keuangan yang bijak dimulai dengan menyusun anggaran, memprioritaskan kebutuhan esensial keluarga, menabung, dan menghindari utang konsumtif.',
    category: 'Manajemen Konflik'
  },
  {
    id: 8,
    question: 'Apa makna dari istilah "Mitsaqan Ghalizha" dalam ikatan perkawinan?',
    options: [
      'Perjanjian bisnis biasa yang dapat dibatalkan kapan saja',
      'Janji suci dan kokoh di hadapan Allah SWT yang menyatukan suami dan istri',
      'Kontrak sewa menyewa tempat tinggal',
      'Kesepakatan adat istiadat setempat'
    ],
    correctAnswer: 1,
    explanation: 'Mitsaqan ghalizha berarti janji yang sangat berat dan agung (perjanjian suci di hadapan Allah SWT), sehingga pernikahan harus dijaga dengan penuh tanggung jawab.',
    category: 'Fondasi Pernikahan'
  },
  {
    id: 9,
    question: 'Mengapa pendampingan kehamilan dan pencegahan stunting menjadi perhatian penting dalam Bimwin?',
    options: [
      'Agar anak cepat besar dan bisa bekerja',
      'Agar kualitas sumber daya manusia generasi masa depan di Gumukmas tetap unggul dan sehat',
      'Agar ibu tidak perlu pergi ke posyandu',
      'Hanya sebagai formalitas program pemerintah'
    ],
    correctAnswer: 1,
    explanation: 'Stunting mempengaruhi perkembangan kognitif dan fisik anak. Pencegahan sejak 1000 HPK (Hari Pertama Kehidupan) dimulai dari kesiapan kesehatan calon pengantin.',
    category: 'Kesehatan Reproduksi'
  },
  {
    id: 10,
    question: 'Bagaimana cara terbaik merespons pasangan ketika mereka sedang mengalami hari yang melelahkan atau stres?',
    options: [
      'Memarahi karena rumah belum rapi',
      'Mengabaikannya karena itu urusan pribadi mereka',
      'Menjadi pendengar yang baik, memberikan empati, dan menawarkan bantuan ringan',
      'Membandingkan dengan orang lain yang lebih sukses'
    ],
    correctAnswer: 2,
    explanation: 'Empati dan kehadiran emosional (emotional support) dari pasangan adalah obat penenang terbaik saat menghadapi tekanan hidup di luar rumah.',
    category: 'Psikologi Keluarga'
  }
];

export const POSTTEST_QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Setelah mengikuti Bimbingan Perkawinan di KUA Gumukmas, apa pemahaman yang paling tepat mengenai hakikat pernikahan?',
    options: [
      'Ikatan sementara untuk bersenang-senang',
      'Ibadah sakral yang membutuhkan komitmen jangka panjang, tanggung jawab, dan kerjasama suami istri',
      'Ajang pembuktian status sosial di masyarakat',
      'Kewajiban administratif tanpa makna spiritual'
    ],
    correctAnswer: 1,
    explanation: 'Pernikahan adalah ibadah dan komitmen suci yang menuntut kesiapan mental, emosional, spiritual, serta kerja sama yang sinergis antara suami dan istri.',
    category: 'Fondasi Pernikahan'
  },
  {
    id: 2,
    question: 'Berapa usia minimal pernikahan yang ditetapkan dalam UU No. 16 Tahun 2019 demi mencegah pernikahan dini?',
    options: [
      '17 tahun untuk keduanya',
      '18 tahun untuk pria dan 17 tahun untuk wanita',
      '19 tahun untuk calon suami dan calon istri',
      '20 tahun untuk calon suami dan 20 tahun untuk wanita'
    ],
    correctAnswer: 2,
    explanation: 'Batas usia minimal pernikahan bagi pria dan wanita adalah 19 tahun sesuai revisi UU Perkawinan untuk menjamin kesiapan fisik dan mental.',
    category: 'Regulasi & Hukum'
  },
  {
    id: 3,
    question: 'Manakah bentuk penerapan prinsip musyawarah dalam keluarga yang paling benar?',
    options: [
      'Suami memutuskan semua hal sendiri tanpa mendengarkan pendapat istri',
      'Istri mengambil keputusan keuangan tanpa komunikasi dengan suami',
      'Mendiskusikan masalah pengasuhan anak, keuangan, dan rencana keluarga bersama-sama secara terbuka',
      'Menyerahkan semua keputusan kepada mertua'
    ],
    correctAnswer: 2,
    explanation: 'Musyawarah (mutual consultation) adalah pilar keluarga sakinah dalam mengambil setiap keputusan penting rumah tangga.',
    category: 'Fondasi Pernikahan'
  },
  {
    id: 4,
    question: 'Apa strategi komunikasi yang efektif saat terjadi perbedaan pendapat dengan pasangan?',
    options: [
      'Berteriak agar pendapat kita didengar duluan',
      'Menggunakan kalimat "Saya" (I-messages) untuk menyampaikan perasaan tanpa menyerang pribadi pasangan',
      'Mendiamkan pasangan sampai mereka meminta maaf lebih dulu',
      'Menghindari percakapan selamanya'
    ],
    correctAnswer: 1,
    explanation: 'Penggunaan I-messages (misal: "Saya merasa sedih ketika...") mencegah pasangan langsung bersikap defensif dibandingkan menggunakan kalimat "Kamu selalu...".',
    category: 'Psikologi Keluarga'
  },
  {
    id: 5,
    question: 'Mengapa imunisasi Tetanus Toxoid (TT) dan pemeriksaan kesehatan sangat penting bagi calon pengantin wanita?',
    options: [
      'Agar kebal terhadap semua jenis penyakit di dunia',
      'Melindungi ibu dan bayi dari risiko infeksi tetanus neonatorum serta memastikan kesehatan reproduksi optimal',
      'Hanya syarat agar dapat kartu berobat gratis',
      'Tidak ada gunanya sama sekali'
    ],
    correctAnswer: 1,
    explanation: 'Imunisasi TT bagi catin wanita sangat penting untuk mencegah infeksi tetanus pada ibu dan bayi saat persalinan kelak.',
    category: 'Kesehatan Reproduksi'
  },
  {
    id: 6,
    question: 'Prinsip utama dalam menyelesaikan konflik rumah tangga agar tidak berujung pada perceraian adalah:',
    options: [
      'Melibatkan sebanyak mungkin pihak keluarga besar untuk memperkeruh suasana',
      'Menyelesaikan masalah secara internal dengan komunikasi yang santun atau mediasi pihak berwenang di KUA',
      'Menyimpan dendam selama bertahun-tahun',
      'Keluar rumah tanpa pamit'
    ],
    correctAnswer: 1,
    explanation: 'Penyelesaian konflik harus dijaga kerahasiaannya di dalam rumah tangga, atau melalui konselor/penghulu KUA jika membutuhkan mediasi profesional.',
    category: 'Manajemen Konflik'
  },
  {
    id: 7,
    question: 'Bagaimana cara menjaga kesehatan finansial keluarga baru?',
    options: [
      'Mengandalkan pinjaman online untuk kebutuhan sehari-hari',
      'Membuat pencatatan pemasukan dan pengeluaran secara transparan serta menabung untuk masa depan',
      'Menyerahkan seluruh uang kepada teman untuk dikelola',
      'Tidak perlu membuat anggaran karena rezeki sudah ada yang mengatur'
    ],
    correctAnswer: 1,
    explanation: 'Transparansi finansial dan pencatatan anggaran adalah pilar penting ketahanan ekonomi keluarga.',
    category: 'Manajemen Konflik'
  },
  {
    id: 8,
    question: 'Apa kewajiban bersama suami dan istri setelah resmi tercatat pernikahannya di KUA?',
    options: [
      'Memutus silaturahmi dengan keluarga besar',
      'Saling tolong-menolong dalam ketaatan, mendidik anak, dan menjaga kehormatan keluarga',
      'Masing-masing sibuk dengan urusan pribadi tanpa peduli pasangan',
      'Tinggal terpisah demi karir'
    ],
    correctAnswer: 1,
    explanation: 'Pernikahan adalah ibadah bersama yang menuntut kerja sama harmonis dalam membina akhlak dan masa depan keluarga.',
    category: 'Fondasi Pernikahan'
  },
  {
    id: 9,
    question: 'Apa peran suami dalam mendukung kesehatan mental dan fisik istri selama masa kehamilan dan menyusui?',
    options: [
      'Membiarkan istri mengurus semuanya sendirian karena itu tugas wanita',
      'Memberikan dukungan emosional, membantu pekerjaan rumah, dan memastikan nutrisi ibu tercukupi',
      'Jarang berada di rumah agar tidak repot',
      'Menyerahkan pengasuhan sepenuhnya kepada tetangga'
    ],
    correctAnswer: 1,
    explanation: 'Dukungan suami (active fatherhood) selama kehamilan dan pengasuhan sangat menentukan kesehatan mental ibu dan tumbuh kembang anak.',
    category: 'Kesehatan Reproduksi'
  },
  {
    id: 10,
    question: 'Setelah lulus Bimbingan Perkawinan KUA Gumukmas, apa komitmen yang harus dipegang oleh calon pengantin?',
    options: [
      'Segera melupakan materi yang telah dipelajari',
      'Menerapkan ilmu keluarga sakinah, menjaga keharmonisan, dan siap menghadapi tantangan pernikahan dengan sabar',
      'Menganggap pernikahan tidak penting',
      'Menunggu masalah datang tanpa persiapan'
    ],
    correctAnswer: 1,
    explanation: 'Sertifikat dan ilmu Bimwin adalah bekal nyata untuk merawat kehidupan rumah tangga agar senantiasa harmonis, sakinah, mawaddah, wa rahmah.',
    category: 'Fondasi Pernikahan'
  }
];
