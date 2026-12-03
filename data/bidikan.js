// data/bidikan.js

export const daftarKategori = [
  "Semua",
  "Seminar & Talkshow",
  "Workshop & Kelas",
  "Panggung & Konser",
  "Komunitas & Gathering",
  "Potret & Wisuda",
  "Produk & Booth",
];

export const saranPencarian = [
  "Eye-Level",
  "Low-Angle",
  "Over-the-Shoulder",
  "50mm",
  "Candid",
  "Flatlay",
  "Stage",
];

export const daftarBidikan = [
  {
    id: "panel-talkshow-diagonal",
    judul: "Diagonal Panel & Audiens",
    kategori: "Seminar & Talkshow",
    angle: "Eye-Level Diagonal",
    lensa: "35mm / 50mm",
    framing: "Medium Wide Shot",
    cahaya: "Ambient Ruangan / Stage Wash",
    lokasi: "Sisi kiri atau kanan panggung (sudut 45°)",
    gambar:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Menangkap pembicara yang sedang berdialog dengan latar belakang siluet peserta untuk menunjukkan skala dan antusiasme ruangan.",
    arahanLapangan: [
      "Posisikan kamera sejajar tinggi mata pembicara saat duduk agar proporsi tubuh tetap natural.",
      "Sisakan ruang kosong (lead room) ke arah pandangan pembicara menghadap moderator.",
      "Gunakan shutter speed minimal 1/160s untuk menghindari gerakan tangan yang kabur.",
    ],
  },
  {
    id: "over-the-shoulder-peserta",
    judul: "Over-the-Shoulder Catatan Peserta",
    kategori: "Seminar & Talkshow",
    angle: "High-Angle 30°",
    lensa: "50mm f/1.8",
    framing: "Medium Close-Up",
    cahaya: "Cahaya Layar Proyektor & Lampu Ruangan",
    lokasi: "Tepat di belakang bahu peserta baris tengah",
    gambar:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Sudut pandang orang pertama yang memperlihatkan bahu peserta di latar depan dengan fokus tajam ke arah pemateri atau layar materi.",
    arahanLapangan: [
      "Jadikan bahu atau buku catatan peserta sebagai foreground blur untuk menciptakan kedalaman dimensi.",
      "Pastikan tulisan pada slide presentasi di kejauhan tidak overexposed (terlalu terang).",
      "Ambil secara diam-diam tanpa lampu kilat agar tidak mengganggu konsentrasi peserta.",
    ],
  },
  {
    id: "hands-on-laptop-coding",
    judul: "Close-Up Interaksi Layar & Tangan",
    kategori: "Workshop & Kelas",
    angle: "45° Side Angle",
    lensa: "35mm / 50mm",
    framing: "Tight Medium Shot",
    cahaya: "Side Window Light / Cahaya Monitor",
    lokasi: "Samping meja kerja peserta",
    gambar:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Menonjolkan aktivitas praktik langsung di meja kerja—mulai dari mengetik kode, sketsa UI, hingga diskusi dua orang di depan layar.",
    arahanLapangan: [
      "Arahkan dua peserta agar sedikit mencondongkan badan ke arah layar supaya ekspresi wajah tetap terlihat.",
      "Hindari memotret langsung dari belakang punggung karena tidak memperlihatkan emosi subjek.",
      "Rapikan botol minum atau kabel berlebih di tepi meja sebelum menekan tombol rana.",
    ],
  },
  {
    id: "mentor-bimbing-meja",
    judul: "Interaksi Mentor & Peserta",
    kategori: "Workshop & Kelas",
    angle: "Eye-Level Candid",
    lensa: "35mm",
    framing: "Medium Shot",
    cahaya: "Indoor Diffused Light",
    lokasi: "Lorong antar meja praktik",
    gambar:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Momen pendampingan teknis ketika mentor menunjuk layar peserta, sangat kuat untuk laporan kegiatan dan publikasi media sosial.",
    arahanLapangan: [
      "Tunggu gestur tangan mentor menunjuk sesuatu agar foto terasa dinamis dan bercerita.",
      "Sejajarkan posisi lensa dengan tinggi peserta yang duduk agar hubungan mentor-peserta terasa setara.",
    ],
  },
  {
    id: "hero-low-angle-stage",
    judul: "Heroic Low-Angle Penampil Panggung",
    kategori: "Panggung & Konser",
    angle: "Low-Angle 25°",
    lensa: "24mm / 35mm",
    framing: "Full Body / Three-Quarter",
    cahaya: "Backlight & Spotlight Panggung",
    lokasi: "Tepat di depan bibir panggung (pit area)",
    gambar:
      "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Sudut rendah mendongak ke atas untuk memberikan kesan megah pada penampil dengan sorotan lampu panggung sebagai bingkai alami.",
    arahanLapangan: [
      "Manfaatkan lampu sorot dari belakang subjek untuk menciptakan efek rim light di bahu dan rambut.",
      "Gunakan mode spot metering pada wajah penampil agar tidak gelap akibat sorotan lampu belakang.",
      "Jaga shutter speed di atas 1/320s untuk membekukan gerakan ekspresif di panggung.",
    ],
  },
  {
    id: "silhouette-crowd-lights",
    judul: "Siluet Penonton & Sorot Lampu",
    kategori: "Panggung & Konser",
    angle: "Wide Eye-Level",
    lensa: "16mm - 24mm",
    framing: "Wide Establishing Shot",
    cahaya: "High-Contrast Stage Beam",
    lokasi: "Belakang kerumunan atau balkon venue",
    gambar:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Menangkap atmosfer kemeriahan acara dari sudut lebar dengan siluet tangan penonton dan pendaran cahaya panggung.",
    arahanLapangan: [
      "Turunkan eksposur (EV -0.7 hingga -1.0) agar warna lampu panggung tetap pekat dan dramatis.",
      "Pastikan garis horizontal panggung sejajar menggunakan grid viewfinder.",
    ],
  },
  {
    id: "circle-candid-gathering",
    judul: "Candid Lingkaran Diskusi Santai",
    kategori: "Komunitas & Gathering",
    angle: "Eye-Level Natural",
    lensa: "50mm / 85mm",
    framing: "Medium Group Shot",
    cahaya: "Open Shade / Cahaya Sore",
    lokasi: "Jarak 3–4 meter di luar lingkaran diskusi",
    gambar:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Potret kebersamaan anggota komunitas saat tertawa atau berdiskusi tanpa sadar kamera untuk kesan hangat dan akrab.",
    arahanLapangan: [
      "Gunakan lensa tele menengah (50mm–85mm) agar subjek tidak merasa diawasi dan tetap bersikap alami.",
      "Ambil foto beruntun (burst mode) saat puncak tawa atau reaksi spontan terjadi.",
    ],
  },
  {
    id: "staggered-team-lineup",
    judul: "Formasi Tim Berlapis (Staggered)",
    kategori: "Komunitas & Gathering",
    angle: "Eye-Level Center",
    lensa: "24mm / 35mm",
    framing: "Full Body Group",
    cahaya: "Soft Daylight Merata",
    lokasi: "Area terbuka dengan latar arsitektur bersih",
    gambar:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Solusi foto tim berjumlah 5–12 orang agar tidak terlihat kaku seperti barisan upacara, dengan variasi posisi berdiri dan duduk.",
    arahanLapangan: [
      "Tempatkan 2–3 orang duduk di depan dan sisanya berdiri sedikit miring 30° di belakang.",
      "Minta setiap anggota menaruh tangan di saku, menyilangkan tangan santai, atau memegang properti komunitas.",
      "Gunakan bukaan diafragma f/4 hingga f/5.6 agar wajah barisan depan dan belakang sama-sama tajam.",
    ],
  },
  {
    id: "editorial-three-quarter-portrait",
    judul: "Pose Berjalan 3/4 Editorial",
    kategori: "Potret & Wisuda",
    angle: "Eye-Level Moving",
    lensa: "50mm / 85mm",
    framing: "Three-Quarter Shot (Lutut ke Atas)",
    cahaya: "Golden Hour / Cahaya Samping Lembut",
    lokasi: "Koridor kampus atau trotoar bersih",
    gambar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Arahan pose berjalan pelan sambil menoleh ke samping atau kamera untuk menghilangkan kesan kaku pada potret personal maupun wisuda.",
    arahanLapangan: [
      "Minta subjek melangkah pelan dengan langkah pendek berulang kali sambil tetap rileks.",
      "Arahkan dagu sedikit turun dan bahu menjauh dari telinga agar garis leher terlihat jenjang.",
    ],
  },
  {
    id: "architectural-frame-portrait",
    judul: "Framing Garis Arsitektur Minimalis",
    kategori: "Potret & Wisuda",
    angle: "Straight-On Symmetrical",
    lensa: "35mm / 50mm",
    framing: "Full Body Negative Space",
    cahaya: "Diffused Outdoor / Bayangan Gedung",
    lokasi: "Dinding polos, pilar, atau tangga simetris",
    gambar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Memanfaatkan ruang kosong (negative space) dan garis geometris bangunan sebagai bingkai subjek agar tampil modern dan bersih.",
    arahanLapangan: [
      "Tempatkan subjek di sepertiga bidang (Rule of Thirds) atau tepat di tengah lorong simetris.",
      "Minta subjek bersandar ringan pada pilar atau memegang map/atribut agar tangan tidak menggantung kosong.",
    ],
  },
  {
    id: "flatlay-merch-kit-90",
    judul: "Flatlay 90° Merch & Starter Kit",
    kategori: "Produk & Booth",
    angle: "Top-Down 90° Flatlay",
    lensa: "35mm / 50mm",
    framing: "Overhead Grid Layout",
    cahaya: "Cahaya Jendela Samping (Soft Shadow)",
    lokasi: "Meja permukaan matte (kayu, beton, atau kain polos)",
    gambar:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Sudut tegak lurus dari atas untuk memamerkan paket merchandise acara (lanyard, stiker, totebag, kartu identitas) secara rapi.",
    arahanLapangan: [
      "Susun barang berdasarkan garis grid imajiner dengan jarak antar item yang konsisten.",
      "Pastikan bidang sensor kamera sejajar 100% dengan permukaan meja agar tidak terjadi distorsi miring.",
    ],
  },
  {
    id: "diner-view-45-booth",
    judul: "45° Booth & Karya Pameran",
    kategori: "Produk & Booth",
    angle: "45° Elevated Angle",
    lensa: "35mm",
    framing: "Medium Detail Shot",
    cahaya: "Ambient Booth & Spotlight Produk",
    lokasi: "Depan meja pameran / tenant",
    gambar:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=80",
    ringkasan:
      "Sudut pandang mata pengunjung saat menghampiri meja pameran, ideal untuk mendokumentasikan karya tugas akhir maupun booth sponsor.",
    arahanLapangan: [
      "Fokuskan titik tajam pada produk utama di depan sambil membiarkan latar poster booth sedikit lembut.",
      "Sertakan interaksi tangan kreator yang sedang menjelaskan karya untuk menambah konteks.",
    ],
  },
];
