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
    title: 'Modul 1: Membangun Fondasi Keluarga Sakinah Berdasarkan KHI & Regulasi Kemenag',
    subtitle: 'Kompilasi Hukum Islam (KHI), UU Perkawinan, & PMA No. 20 Tahun 2019',
    duration: '45 Menit',
    instructor: 'Kepala KUA / Penghulu KUA Gumukmas',
    iconName: 'HeartHandshake',
    summary: [
      'Berdasarkan Kompilasi Hukum Islam (KHI) Pasal 2 dan Undang-Undang No. 1 Tahun 1974 jo. UU No. 16 Tahun 2019, pernikahan adalah akad yang sangat kuat (mitsaqan ghalizha) untuk mentaati perintah Allah dan melaksanakannya merupakan ibadah.',
      'PMA No. 20 Tahun 2019 mengatur secara ketat prosedur pencatatan nikah di KUA, termasuk kewajiban mengikuti Bimbingan Perkawinan (Bimwin) bagi calon pengantin demi mewujudkan keluarga sakinah, mawaddah, wa rahmah.',
      'Hak dan kewajiban suami istri diatur berimbang: suami wajib memberikan nafkah lahir batin sesuai kemampuan dan memimpin keluarga, sedangkan istri wajib taat pada suami dalam batas yang ma\'ruf serta memelihara kehormatan rumah tangga.'
    ],
    keyTakeaways: [
      'Pernikahan sah secara agama dan tercatat resmi di KUA Gumukmas.',
      'Memahami tujuan mulia perkawinan menurut KHI dan regulasi Kemenag RI.',
      'Komitmen bersama menegakkan nilai moderasi beragama dalam keluarga.'
    ]
  },
  {
    id: 'modul-2',
    title: 'Modul 2: Psikologi Keluarga & Komunikasi Efektif Suami Istri',
    subtitle: 'Manajemen emosi, adaptasi awal pernikahan, & penyelesaian masalah',
    duration: '60 Menit',
    instructor: 'Penyuluh Agama Islam & Konselor KUA',
    iconName: 'Users',
    summary: [
      'Menyatukan dua karakter berbeda dalam satu atap memerlukan penyesuaian mental dan emosional yang matang, terutama di 5 tahun pertama pernikahan.',
      'Komunikasi asertif (terbuka, jujur, namun tetap santun) dan empati aktif merupakan kunci utama meredam konflik.',
      'Pengelolaan stres harian dan menghindari pelibatan pihak ketiga secara destruktif dalam perselisihan rumah tangga.'
    ],
    keyTakeaways: [
      'Saling menghargai perbedaan latar belakang keluarga.',
      'Menerapkan musyawarah dalam setiap pengambilan keputusan keluarga.',
      'Menghindari kekerasan verbal maupun psikis dalam rumah tangga.'
    ]
  },
  {
    id: 'modul-3',
    title: 'Modul 3: Kesehatan Reproduksi & Pencegahan Stunting (BKKBN & Kemenkes)',
    subtitle: 'Persiapan kehamilan sehat, gizi seimbang, & pencegahan stunting di Jember',
    duration: '50 Menit',
    instructor: 'Tenaga Medis Puskesmas Gumukmas',
    iconName: 'Activity',
    summary: [
      'Kesehatan reproduksi pra-nikah meliputi pemeriksaan skrining kesehatan catin (kadar Hb, imunisasi TT, dan deteksi penyakit menular) demi keturunan yang sehat.',
      'Perencanaan kehamilan (family planning) yang matang serta pemenuhan gizi 1,000 Hari Pertama Kehidupan (HPK) untuk pencegahan stunting.',
      'Peran aktif suami dalam mendampingi kehamilan dan pengasuhan anak secara bersama-sama (shared parenting).'
    ],
    keyTakeaways: [
      'Pentingnya deteksi dini kesehatan sebelum akad nikah.',
      'Pola asuh anak yang suportif dan gizi seimbang.',
      'Kerja sama suami istri dalam merawat kesehatan keluarga.'
    ]
  },
  {
    id: 'modul-4',
    title: 'Modul 4: Manajemen Konflik & Ketahanan Ekonomi Keluarga',
    subtitle: 'Pengelolaan keuangan rumah tangga islami & mitigasi perceraian',
    duration: '50 Menit',
    instructor: 'Penghulu & Ahli Ekonomi Syariah KUA Gumukmas',
    iconName: 'ShieldCheck',
    summary: [
      'Pengelolaan keuangan keluarga berdasarkan prinsip syariah: memisahkan kebutuhan primer, sekunder, dan tersier serta menghindari riba dan utang konsumtif.',
      'Penyelesaian konflik keluarga secara bijaksana melalui pendekatan ishlah (perdamaian) dan mediasi di KUA.',
      'Membangun ketahanan keluarga dari ancaman perceraian dan masalah sosial masyarakat.'
    ],
    keyTakeaways: [
      'Transparansi finansial antara suami dan istri.',
      'Pentingnya regulasi emosi dan doa dalam menghadapi ujian keluarga.',
      'Konsultasi dini ke KUA Gumukmas apabila menghadapi kebuntuan rumah tangga.'
    ]
  }
];

export const PRETEST_QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Berdasarkan Kompilasi Hukum Islam (KHI) Pasal 2, perkawinan adalah:',
    options: [
      'Perjanjian biasa antara pria dan wanita untuk hidup bersama',
      'Akad yang sangat kuat (mitsaqan ghalizha) untuk mentaati perintah Allah dan melaksanakannya merupakan ibadah',
      'Kontrak sosial yang dapat diputus sewaktu-waktu tanpa aturan',
      'Ikatan formalitas administrasi kependudukan semata'
    ],
    correctAnswer: 1,
    explanation: 'KHI Pasal 2 menegaskan bahwa perkawinan menurut hukum Islam adalah pernikahan yaitu akad yang sangat kuat atau mitsaqan ghalizha untuk mentaati perintah Allah dan melaksanakannya merupakan ibadah.',
    category: 'Regulasi KHI'
  },
  {
    id: 2,
    question: 'PMA No. 20 Tahun 2019 mengatur tentang apa dalam kaitannya dengan layanan di KUA?',
    options: [
      'Pencatatan pernikahan dan tata cara pelayanan nikah termasuk kewajiban Bimbingan Perkawinan',
      'Aturan perjalanan dinas pegawai negeri',
      'Pengelolaan dana zakat nasional',
      'Standar bangunan gedung balai nikah'
    ],
    correctAnswer: 0,
    explanation: 'PMA No. 20 Tahun 2019 mengatur secara komprehensif tentang pencatatan pernikahan, termasuk kewajiban calon pengantin mengikuti bimbingan perkawinan.',
    category: 'Regulasi Kemenag'
  },
  {
    id: 3,
    question: 'Berapa batasan usia minimal perkawinan bagi calon pengantin menurut UU No. 16 Tahun 2019?',
    options: [
      '16 tahun untuk pria dan wanita',
      '18 tahun untuk pria dan 16 tahun untuk wanita',
      '19 tahun untuk kedua belah pihak (pria dan wanita)',
      '21 tahun untuk pria dan 19 tahun untuk wanita'
    ],
    correctAnswer: 2,
    explanation: 'UU No. 16 Tahun 2019 merevisi batas usia minimal menikah menjadi 19 tahun bagi pria maupun wanita demi kematangan fisik dan mental.',
    category: 'Regulasi & Hukum'
  },
  {
    id: 4,
    question: 'Apa makna konsep "Mu’asyarah bil Ma’ruf" dalam pergaulan suami istri?',
    options: [
      'Bergaul dan memperlakukan pasangan dengan cara yang baik, hormat, dan penuh kasih sayang',
      'Memaksa istri menuruti semua keinginan suami tanpa dialog',
      'Menyerahkan seluruh urusan rumah tangga kepada mertua',
      'Masing-masing hidup mandiri tanpa campur tangan pasangan'
    ],
    correctAnswer: 0,
    explanation: 'Mu’asyarah bil ma’ruf adalah perintah Al-Quran agar suami istri saling memperlakukan dengan baik, adil, dan penuh kelembutan.',
    category: 'Fondasi Pernikahan'
  },
  {
    id: 5,
    question: 'Mengapa skrining kesehatan pranikah (pemeriksaan Hb dan imunisasi TT) sangat dianjurkan oleh Kemenkes dan Kemenag?',
    options: [
      'Hanya untuk syarat administrasi surat rekomendasi',
      'Mendeteksi dini risiko anemia pada calon ibu dan mencegah stunting pada anak kelak',
      'Menentukan tanggal pernikahan yang tepat',
      'Menghitung jumlah mas kawin'
    ],
    correctAnswer: 1,
    explanation: 'Skrining kesehatan pranikah memastikan kesehatan optimal calon pengantin serta mencegah risiko stunting pada keturunan.',
    category: 'Kesehatan Reproduksi'
  },
  {
    id: 6,
    question: 'Apa langkah awal yang tepat saat terjadi perselisihan pendapat dalam rumah tangga?',
    options: [
      'Langsung mengunggah keluhan ke media sosial',
      'Mengambil jeda (cooling down), menghindari kata kasar, dan bermusyawarah dengan kepala dingin',
      'Meninggalkan rumah selama-lamanya tanpa komunikasi',
      'Meminta cerai hari itu juga'
    ],
    correctAnswer: 2,
    explanation: 'Penyelesaian konflik dalam Islam diajarkan melalui musyawarah, kesabaran, dan meredam emosi sesaat.',
    category: 'Manajemen Konflik'
  },
  {
    id: 7,
    question: 'Bagaimana prinsip pengelolaan keuangan keluarga yang sesuai dengan etika Islam?',
    options: [
      'Menghabiskan penghasilan untuk gengsi sosial',
      'Transparan, memprioritaskan kebutuhan (needs) di atas keinginan (wants), serta menghindari riba',
      'Menyembunyikan pendapatan dari pasangan',
      'Meminjam dana online berbunga tinggi'
    ],
    correctAnswer: 1,
    explanation: 'Keuangan keluarga harus dikelola secara transparan, hemat, halal, dan menjauhi utang konsumtif ribawi.',
    category: 'Ketahanan Ekonomi'
  },
  {
    id: 8,
    question: 'Apa fungsi utama dari Surat Tanda Lulus (STL Bimwin) yang diperoleh peserta?',
    options: [
      'Sebagai bukti telah mengikuti bimbingan untuk ditunjukkan kepada Admin KUA dalam penerbitan Sertifikat Resmi',
      'Sebagai tiket undian berhadiah',
      'Sebagai pengganti buku nikah',
      'Sebagai surat izin mengemudi'
    ],
    correctAnswer: 0,
    explanation: 'STL Bimwin adalah bukti kelulusan pretest/posttest perorangan yang dibawa ke Admin KUA Gumukmas untuk diverifikasi dan diterbitkan Sertifikat Bimwin.',
    category: 'Administrasi KUA'
  },
  {
    id: 9,
    question: 'Apa peran seorang suami dalam konsep keluarga sakinah menurut KHI?',
    options: [
      'Pemimpin keluarga yang membimbing, melindungi, dan memberikan nafkah lahir batin',
      'Penonton yang menyerahkan seluruh tanggung jawab kepada istri',
      'Penguasa mutlak yang tidak boleh dikritik',
      'Tamu di dalam rumah sendiri'
    ],
    correctAnswer: 0,
    explanation: 'Suami memiliki tanggung jawab kepemimpinan (qawwamun) dengan membimbing dan menafkahi keluarga dengan penuh tanggung jawab.',
    category: 'Regulasi KHI'
  },
  {
    id: 10,
    question: 'Mengapa pembinaan mental dan spiritual penting dalam kurikulum Bimwin KUA Gumukmas?',
    options: [
      'Agar peserta hafal teks undang-undang',
      'Sebagai landasan moral, sabar, dan takwa dalam merawat keutuhan rumah tangga',
      'Hanya formalitas tahunan',
      'Agar cepat mendapatkan sertifikat'
    ],
    correctAnswer: 1,
    explanation: 'Landasan spiritual yang kuat adalah fondasi utama bagi suami istri dalam menghadapi ujian dan dinamika kehidupan berumah tangga.',
    category: 'Fondasi Pernikahan'
  }
];

export const POSTTEST_QUESTIONS: Question[] = [
  {
    id: 1,
    question: 'Berdasarkan Kompilasi Hukum Islam (KHI), pernikahan dicatatkan resmi di KUA bertujuan untuk:',
    options: [
      'Memenuhi formalitas birokrasi semata',
      'Memberikan kepastian hukum, perlindungan hak istri dan anak, serta ketertiban administrasi negara',
      'Menghindari pajak penghasilan',
      'Mendapatkan bantuan sosial'
    ],
    correctAnswer: 1,
    explanation: 'Pencatatan nikah resmi di KUA memberikan kepastian hukum dan perlindungan perdata bagi istri dan anak sesuai KHI dan PMA No. 20 Tahun 2019.',
    category: 'Regulasi KHI'
  },
  {
    id: 2,
    question: 'Apa konsekuensi hukum jika pernikahan dilakukan di bawah tangan (siri) tanpa pencatatan resmi di KUA?',
    options: [
      'Tidak ada masalah sama sekali',
      'Sulit mendapatkan akta kelahiran anak, buku nikah resmi, serta kepastian perlindungan hukum bagi istri',
      'Otomatis tercatat di catatan sipil internasional',
      'Mendapatkan penghargaan dari desa'
    ],
    correctAnswer: 1,
    explanation: 'Pernikahan yang tidak dicatat di KUA menimbulkan kerentanan hukum perdata bagi istri dan anak, sehingga Kemenang mewajibkan pencatatan resmi.',
    category: 'Regulasi Kemenag'
  },
  {
    id: 3,
    question: 'Bagaimana cara terbaik menyelesaikan konflik keluarga menurut ajaran Islam dan bimbingan KUA?',
    options: [
      'Menyebarkan masalah ke media sosial',
      'Melalui musyawarah internal (ishlah), kesabaran, atau mediasi resmi melalui konselor KUA Gumukmas',
      'Memutuskan hubungan silaturahmi selamanya',
      'Mengabaikan masalah hingga membesar'
    ],
    correctAnswer: 1,
    explanation: 'Penyelesaian konflik diutamakan secara kekeluargaan (ishlah) atau konsultasi ke petugas/penghulu KUA.',
    category: 'Manajemen Konflik'
  },
  {
    id: 4,
    question: 'Apa arti penting komunikasi asertif bagi calon pengantin?',
    options: [
      'Menyampaikan isi hati, pendapat, dan kebutuhan secara jujur dan tegas tanpa menyakiti perasaan pasangan',
      'Menang dalam setiap perdebatan rumah tangga',
      'Menuntut pasangan menuruti semua kemauan',
      'Berbicara dengan nada tinggi agar didengar'
    ],
    correctAnswer: 0,
    explanation: 'Komunikasi asertif membangun kedekatan emosional dan mencegah kesalahpahaman dalam membina rumah tangga.',
    category: 'Psikologi Keluarga'
  },
  {
    id: 5,
    question: 'Apa kaitan antara gizi calon pengantin dan pencegahan stunting pada anak?',
    options: [
      'Tidak ada kaitan sama sekali',
      'Kesehatan dan status gizi ibu sejak masa catin, hamil, hingga 1.000 HPK menentukan kualitas tumbuh kembang anak',
      'Gizi hanya penting setelah anak berusia 10 tahun',
      'Stunting sepenuhnya faktor keturunan genetik'
    ],
    correctAnswer: 1,
    explanation: 'Pencegahan stunting dimulai sejak dini pada masa pranikah dengan menjaga kadar hemoglobin dan gizi seimbang.',
    category: 'Kesehatan Reproduksi'
  },
  {
    id: 6,
    question: 'Manakah bentuk pengelolaan keuangan keluarga yang tidak sehat?',
    options: [
      'Membuat pos tabungan bulanan secara konsisten',
      'Berutang untuk membeli barang mewah konsumtif yang di luar kemampuan finansial (gaya hidup)',
      'Mencatat setiap pengeluaran primer secara transparan',
      'Berinvestasi pada instrumen syariah yang aman'
    ],
    correctAnswer: 1,
    explanation: 'Utang konsumtif demi gaya hidup adalah salah satu pemicu utama keretakan ekonomi dan konflik rumah tangga.',
    category: 'Ketahanan Ekonomi'
  },
  {
    id: 7,
    question: 'Apa langkah yang harus dilakukan peserta setelah lulus Ujian Posttest di aplikasi ini?',
    options: [
      'Menghapus aplikasi dan melupakan hasilnya',
      'Mengunduh "Surat Tanda Lulus (STL Bimwin)" dan menunjukkannya kepada Admin KUA Gumukmas untuk validasi sertifikat resmi',
      'Meminta pengembalian biaya pendaftaran',
      'Menunggu panggilan sidang di pengadilan'
    ],
    correctAnswer: 1,
    explanation: 'Peserta mengunduh STL Bimwin perorangan dan membawanya ke Admin KUA Gumukmas untuk mendapatkan Sertifikat Bimwin resmi.',
    category: 'Administrasi KUA'
  },
  {
    id: 8,
    question: 'Berdasarkan KHI, hak dan kewajiban apakah yang melekat pada seorang istri dalam rumah tangga?',
    options: [
      'Wajib menafkahi seluruh kebutuhan keluarga besar',
      'Mendapatkan mahar dan nafkah dari suami, serta taat pada suami dalam batas ma\'ruf dan menjaga martabat keluarga',
      'Memimpin seluruh keputusan finansial tanpa musyawarah',
      'Tidak memiliki hak apa pun'
    ],
    correctAnswer: 1,
    explanation: 'KHI menegaskan hak istri atas mahar dan nafkah, serta kewajiban menjaga kehormatan dan ketaatan yang ma\'ruf kepada suami.',
    category: 'Regulasi KHI'
  },
  {
    id: 9,
    question: 'Bagaimana peran KUA Kecamatan Gumukmas dalam pembinaan keluarga sakinah?',
    options: [
      'Hanya melayani akad nikah pada hari Jumat',
      'Memberikan pelayanan pencatatan nikah, bimbingan pra-nikah (Bimwin), mediasi keluarga, dan konsultasi syariah',
      'Menyelenggarakan acara hiburan rakyat',
      'Mengurus pajak bumi dan bangunan'
    ],
    correctAnswer: 1,
    explanation: 'KUA Gumukmas adalah garda terdepan Kemenag RI dalam pelayanan nikah, bimbingan keluarga sakinah, dan konsultasi keagamaan.',
    category: 'Regulasi Kemenag'
  },
  {
    id: 10,
    question: 'Apa komitmen utama yang harus dipegang oleh alumni Bimbingan Perkawinan KUA Gumukmas?',
    options: [
      'Menjalani pernikahan dengan sabar, mawaddah, wa rahmah, serta aktif menjaga ketahanan keluarga',
      'Mengabaikan nilai-nilai agama dalam kehidupan sehari-hari',
      'Mencari masalah dengan tetangga',
      'Memutuskan komunikasi dengan keluarga besar'
    ],
    correctAnswer: 0,
    explanation: 'Alumni Bimwin diharapkan menjadi teladan dalam membangun keluarga yang sakinah, mawaddah, wa rahmah di tengah masyarakat.',
    category: 'Fondasi Pernikahan'
  }
];
