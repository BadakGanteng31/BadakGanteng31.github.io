/*
  DATA PORTOFOLIO
  - TEKS_EN       : terjemahan bahasa Inggris untuk teks di index.html (atribut data-i18n).
                    Teks bahasa Indonesia tetap ditulis langsung di index.html.
  - DOKUMENTASI   : isi galeri foto pengalaman & sertifikat. Bagian "en" = versi Inggris.
  - PROYEK        : isi jendela "Lihat detail" di bagian Proyek.
*/

const TEKS_EN = {
  "nav.label": "Main navigation",
  "nav.proyek": "Projects",
  "nav.pengalaman": "Experience",
  "nav.prestasi": "Achievements",
  "nav.sertifikasi": "Certifications",
  "nav.keahlian": "Skills",
  "nav.pendidikan": "Education",
  "nav.tentang": "About",
  "nav.kontak": "Contact",
  "ctrl.theme": "Toggle light/dark mode",
  "ctrl.tutup": "Close",
  "ctrl.atas": "Back to top",
  "thumb.peat": "View PEAT-SHIELD details",
  "thumb.tubes": "View Urban Sound Classification details",
  "thumb.energy": "View Jakarta Solar Radiation Forecasting details",
  "energy.t": "Jakarta Solar Radiation Forecasting",
  "energy.meta": "Personal project · I-SMILE Lab recruitment · Environmental / Energy Forecasting",
  "energy.p": "Forecasting daily solar radiation in Jakarta using only data up to yesterday, from NASA POWER 2015–2025. Linear Regression, Random Forest, and XGBoost are compared against three baselines; the best model cuts RMSE by about 3% versus the combined baseline and beats it in every year from 2018 to 2025. Includes a Streamlit demo.",
  "thumb.cnn": "View INT8 CNN Accelerator details",
  "cnn.t": "INT8 CNN Accelerator",
  "cnn.meta": "Digital Systems Applications course project · Telkom University · Team of 4 · in progress",
  "cnn.p": "A SystemVerilog hardware accelerator that recognizes 8×8 handwritten digits with INT8 arithmetic: 3×3 conv, ReLU, max-pool, a fully connected layer, then argmax, taken from RTL to the LibreLane ASIC flow. The INT8 model reaches 85.1% accuracy, and the core passes 203 test vectors bit-exact against the Python model. My role: verification engineer (Python model, INT8 quantization, golden vectors, and testbenches).",
  "tubes.t": "Urban Sound Classification",
  "tubes.meta": "Artificial Intelligence course project · Telkom University · Team of 2",
  "tubes.p": "Recognizing 10 kinds of city sounds from the UrbanSound8K dataset (8,732 clips) with 32 MFCC and spectral features, comparing Gaussian Naïve Bayes and K-NN. Under honest evaluation (fold split) K-NN reaches 0.557 accuracy, but jumps to 0.942 when the data is split randomly, because 95% of test clips come from recordings that also appear in the training set. My role: feature extraction, data splitting, evaluation, Gaussian NB, and error analysis.",
  "tag.leak": "Data leakage",
  "thumb.emas": "View Gold Price Prediction details",
  "thumb.baja": "View Steel Plate Defect Classification details",
  "thumb.agri": "View AgriMonitor details",

  "hero.alt": "Photo of Deftrian Dwi Wicaksana",
  "id.label": "ID card",
  "id.flip": "Open a quick profile",
  "id.kind": "Portfolio Card",
  "id.role": "Computer Engineering · Telkom University",
  "id.scan": "Scan to open",
  "id.hint": "Click the card to say hi",
  "ab.t1": "About",
  "ab.t2": "Me",
  "ab.proyek": "Projects",
  "ab.peng": "Experiences",
  "ab.pres": "Achievements",
  "ab.sert": "Certification",
  "ab.more": "Get in touch →",
  "hero.kicker": "Portfolio / 2026",
  "hero.lead": "A Computer Engineering student at Telkom University who builds data-driven solutions, from machine learning models to IoT systems, while leading teams across student organizations and events.",
  "hero.cv": "Download CV",
  "typer.aria": "Machine Learning, IoT &amp; Arduino, Routing &amp; Switching, Project Lead, Event Organizer",
  "filter.label": "Filter experience",
  "filter.all": "All",
  "filter.org": "Organization",
  "filter.panitia": "Committee",
  "hero.proyek": "See projects",
  "fields.label": "Fields",
  "fields.ml": "Processing data, building models, and evaluating results clearly.",
  "fields.net.t": "Networking &amp; IoT",
  "fields.net": "RCNA-certified routing &amp; switching, plus Arduino-based devices.",
  "fields.lead.t": "Leadership",
  "fields.lead": "Leading events and teams, from planning to execution.",

  "proyek.count": "07 projects",
  "proj.feat": "★ Featured",
  "proj.more": "More projects",
  "skill.tb": "RTL testbenches &amp; verification",
  "proyek.tim": "Team",
  "proyek.detail": "View details",
  "proyek.repo": "GitHub repository →",
  "proyek.peat": "An early-warning system that scores the risk of a VIIRS hotspot being detected within the next 7 days across 109 peatland cells in Riau, with patrol-priority maps and SHAP explanations. Six models were compared; LightGBM was selected with P@10 of 0.324 on the 2025 test set, above the best baseline of 0.285. My role: features, modeling, and SHAP.",
  "proyek.tim3": "Team of 3",
  "tag.geo": "Geospatial",
  "emas.t": "Gold Price Prediction",
  "emas.meta": "Mini Project · I-SMILE Study Group · 3rd Place · Team of 2",
  "emas.p": "Predicting the price of gold from macroeconomic indicators: silver, platinum, oil, the US Dollar Index, the S&amp;P 500, and GDX stock. A Random Forest model was compared against Linear Regression with 5-fold cross-validation, reaching R² 0.993 with an MAE of about $0.98. My role: data analysis, EDA, and preprocessing.",
  "tag.regresi": "Regression",
  "baja.t": "Steel Plate Defect Classification",
  "baja.meta": "Machine Learning Project · Multi-class classification",
  "baja.p": "Classifying seven types of steel plate defects from physical features. The data is imbalanced and full of outliers, so KNN (72.8%) was compared with Random Forest, which handles both better and reached 80.2% accuracy on the test set.",
  "agri.meta": "Web app · Farm monitoring dashboard",
  "agri.p": "A dashboard for logging temperature, humidity, and soil pH. Every new reading is instantly labeled Normal, Needs Attention, or Critical, then shown in a table and a chart. Built with Flask and packaged with Docker.",

  "peng.sub": "Organizations &amp; committees",
  "role.divisi": "Events Division",
  "role.staffHub": "Staff, External Relations &amp; Social Affairs Department (HUBLUSOS)",
  "exp.hmtk.t": "Computer Engineering Student Association (HMTK)",
  "role.ketuaPelaksana": "Project Lead",
  "role.ketuaDivisi": "Head of Events Division",
  "exp.overclock": "First-Year Computer Engineering Cadre Program",
  "exp.compile": "Computer Engineering Student Association, Telkom University",
  "exp.studi.t": "Benchmarking Visit HMTK × HIMAKU",
  "exp.studi": "Computer Engineering Student Association × Accounting Student Association",
  "doc.lihat": "View documentation",

  "pres.ismile": "3rd Place, I-SMILE Machine Learning Mini Project",
  "pres.ismile.meta": "I-SMILE Study Group · Gold Price Prediction",
  "pres.lihat": "See project →",
  "pres.kimia": "Silver Medal, National High School Chemistry Olympiad",
  "pres.bio": "Bronze Medal, National High School Biology Olympiad",

  "sert.sub": "Click a certificate to enlarge it",
  "sert.berlaku": "Valid until",
  "sert.no": "Certificate no.",
  "sert.rcna.tgl": "October 14, 2027",
  "sert.rcna.aria": "View the RCNA Routing &amp; Switching certificate",
  "sert.rcna.alt": "RCNA Routing &amp; Switching certificate issued to Deftrian Dwi Wicaksana",

  "skill.sub": "Used across projects &amp; organizations",
  "skill.ml": "Machine Learning &amp; Data",
  "skill.regkls": "Regression &amp; classification",
  "skill.web": "Web &amp; Software",
  "skill.net": "Hardware, Networking &amp; IoT",
  "skill.org": "Organization",
  "learn.t": "Currently learning",
  "learn.dl.t": "Deep Learning with PyTorch",
  "learn.dl": "Neural networks and CNNs.",
  "learn.cv": "Image classification and object detection with YOLO.",
  "learn.sec": "Cybersecurity fundamentals.",

  "about.p": "I'm a Computer Engineering student who enjoys turning ideas into things that actually run, whether that's a machine learning model, an IoT device, or an event. I think systematically, pay attention to detail, work well both independently and in a team, and adapt quickly to new things. I'm currently diving into deep learning and computer vision as the direction for my final-year thesis.",
  "fact.lokasi": "Location",
  "fact.kampus": "University",
  "fact.prodi": "Program",
  "fact.prodi.v": "Bachelor of Computer Engineering · 2024",
  "fact.minat": "Interests",
  "kontak.t": "Let's talk",
  "kontak.lead": "Have a question, a project idea, or a collaboration in mind? Send a message by email or through any of the channels below.",
  "kontak.email": "Send an email",
  "footer.atas": "Back to top ↑",

  // teks yang dipakai oleh main.js
  "js.kosong": "Documentation hasn't been added yet.",
  "js.fotoKe": "Photo",
  "js.sebelum": "Previous photo",
  "js.berikut": "Next photo",
  "js.grafik": "Charts &amp; screenshots",
  "js.repo": "Open the GitHub repository",
  "js.privat": "Private repository · project in progress",
  "ab.load1": "Loading profile...",
  "ab.load2": "Loading skills...",
  "ab.load3": "Loading experience...",
  "ab.load4": "Ready!"
};

const KATA_KETIK = {
  id: ["Machine Learning", "IoT & Arduino", "Routing & Switching", "Ketua Pelaksana", "Event Organizer"],
  en: ["Machine Learning", "IoT & Arduino", "Routing & Switching", "Project Lead", "Event Organizer"]
};

const TEKS_ID_JS = {
  "js.kosong": "Dokumentasi belum ditambahkan.",
  "js.fotoKe": "Foto",
  "js.sebelum": "Foto sebelumnya",
  "js.berikut": "Foto berikutnya",
  "js.grafik": "Grafik &amp; tampilan",
  "js.repo": "Buka repositori GitHub",
  "js.privat": "Repositori privat · proyek masih berjalan",
  "ab.load1": "Memuat profil...",
  "ab.load2": "Memuat skill...",
  "ab.load3": "Memuat pengalaman...",
  "ab.load4": "Siap!"
};

/*
  DOKUMENTASI PENGALAMAN
  Taruh foto di folder dokumentasi/<nama>/ lalu tulis di daftar "foto".
  Contoh: { src: "dokumentasi/compile/09.webp", caption: "Keterangan", en: "Caption" }
*/
const DOKUMENTASI = {
  hublusos: {
    judul: "Staff Departemen Hubungan Luar dan Sosial",
    acara: "HUBLUSOS · HMTK Telkom University",
    deskripsi: "",
    en: { judul: "Staff, External Relations & Social Affairs Department", acara: "HUBLUSOS · HMTK Telkom University" },
    foto: [
      { src: "dokumentasi/hublusos/01.webp" }
    ],
    link: []
  },
  "sert-rcna": {
    judul: "RCNA Routing & Switching",
    acara: "Sertifikasi · Ruijie Networks",
    deskripsi: "",
    en: { acara: "Certification · Ruijie Networks" },
    foto: [{ src: "sertifikat/rcna-routing-switching.webp", caption: "Ruijie Certified Network Associate, berlaku hingga 14 Oktober 2027", en: "Ruijie Certified Network Associate, valid until October 14, 2027" }],
    link: []
  },
  marimengajar: {
    judul: "Volunteer",
    acara: "Mari Mengajar 2025",
    deskripsi: "",
    foto: [],
    link: []
  },
  farm: {
    judul: "Volunteer",
    acara: "Farm With TEAM 2025",
    deskripsi: "",
    foto: [],
    link: []
  },
  cecso: {
    judul: "Divisi Acara",
    acara: "CONNECTION 2026 · Computer Engineering Community Service Organization",
    deskripsi: "Program pengabdian masyarakat Himpunan Mahasiswa Teknik Komputer Telkom University dengan tagline #JanganMatiTanpaAbdi, berisi permainan edukatif dan kegiatan belajar bersama siswa sekolah dasar. Sebagai anggota Divisi Acara, saya ikut menyiapkan dan menjalankan rangkaian kegiatan.",
    en: {
      judul: "Events Division",
      deskripsi: "A community service program by the Computer Engineering Student Association of Telkom University, carrying the tagline #JanganMatiTanpaAbdi, with educational games and learning sessions for elementary school students. As a member of the Events Division, I helped prepare and run the activities."
    },
    foto: [
      { src: "dokumentasi/connection/01.webp", caption: "Permainan bersama siswa di halaman sekolah", en: "Games with students in the schoolyard" },
      { src: "dokumentasi/connection/02.webp", caption: "Permainan kelompok bersama siswa", en: "Group games with students" },
      { src: "dokumentasi/connection/03.webp", caption: "Panitia mendampingi siswa saat permainan", en: "Committee members guiding students during a game" },
      { src: "dokumentasi/connection/04.webp", caption: "Kegiatan belajar bersama siswa di kelas", en: "Learning session with students in class" },
      { src: "dokumentasi/connection/05.webp", caption: "Keceriaan siswa di kelas", en: "Students having fun in class" },
      { src: "dokumentasi/connection/06.webp", caption: "Foto bersama siswa dan panitia di kelas", en: "Group photo of students and the committee" }
    ],
    link: []
  },
  overclock: {
    judul: "Divisi Acara",
    acara: "OVERCLOCK · Kaderisasi Tingkat 1 Teknik Komputer",
    deskripsi: "",
    en: { judul: "Events Division", acara: "OVERCLOCK · First-Year Computer Engineering Cadre Program" },
    foto: [],
    link: []
  },
  compile: {
    judul: "Ketua Pelaksana",
    acara: "Compile Tech Fest 2026",
    deskripsi: "Program kerja Himpunan Mahasiswa Teknik Komputer Telkom University yang ditujukan bagi siswa SMA/SMK sebagai wadah pengenalan dunia Teknik Komputer dan perkembangan teknologi. Menghadirkan rangkaian kegiatan edukatif berupa talkshow, workshop interaktif, dan pameran laboratorium yang berfokus pada bidang Hardware & Software, Internet of Things (IoT), serta Artificial Intelligence (AI). Dalam kegiatan ini, saya dipercaya sebagai Ketua Pelaksana yang bertanggung jawab atas perencanaan, koordinasi, pengelolaan tim, hingga keseluruhan pelaksanaan acara.",
    en: {
      judul: "Project Lead",
      deskripsi: "A program of the Computer Engineering Student Association of Telkom University that introduces high school and vocational school students to Computer Engineering and emerging technology. It featured a series of educational activities, including talk shows, interactive workshops, and laboratory exhibitions focused on Hardware & Software, the Internet of Things (IoT), and Artificial Intelligence (AI). I was entrusted as Project Lead, responsible for planning, coordination, team management, and the overall execution of the event."
    },
    foto: [
      { src: "dokumentasi/compile/01.webp", caption: "Peserta tiba di lokasi acara", en: "Participants arriving at the venue" },
      { src: "dokumentasi/compile/09.webp", caption: "Saya memberikan sambutan sebagai Ketua Pelaksana", en: "Me giving the opening speech as Project Lead" },
      { src: "dokumentasi/compile/02.webp", caption: "Talkshow tentang Artificial Intelligence", en: "Talk show on Artificial Intelligence" },
      { src: "dokumentasi/compile/03.webp", caption: "Workshop interaktif bersama peserta", en: "Interactive workshop with participants" },
      { src: "dokumentasi/compile/04.webp", caption: "Pameran laboratorium", en: "Laboratory exhibition" },
      { src: "dokumentasi/compile/05.webp", caption: "Pendampingan peserta saat workshop", en: "Guiding participants during the workshop" },
      { src: "dokumentasi/compile/06.webp", caption: "Penyerahan sertifikat kepada pemateri", en: "Presenting a certificate to a speaker" },
      { src: "dokumentasi/compile/08.webp", caption: "Foto bersama seluruh peserta dan panitia", en: "Group photo of all participants and the committee" }
    ],
    link: []
  },
  centurion: {
    judul: "Ketua Divisi Acara",
    acara: "CENTURION 2026 · Computer Engineering Event Organizer and Vigour Competition",
    deskripsi: "Kompetisi olahraga antartim dengan cabang seperti futsal dan basket, menggunakan sistem perolehan medali Grand Olympian serta penilaian supporter. Sebagai Ketua Divisi Acara, saya mengatur jalannya acara, termasuk menjelaskan teknis kompetisi kepada peserta saat technical meeting.",
    en: {
      judul: "Head of Events Division",
      deskripsi: "An inter-team sports competition with events such as futsal and basketball, scored with a Grand Olympian medal system and a supporter assessment. As Head of the Events Division, I ran the event, including briefing participants on the competition rules during the technical meeting."
    },
    foto: [
      { src: "dokumentasi/centurion/01.webp", caption: "Pembukaan technical meeting CENTURION 2026", en: "Opening of the CENTURION 2026 technical meeting" },
      { src: "dokumentasi/centurion/02.webp", caption: "Saya menjelaskan kriteria penilaian supporter saat technical meeting", en: "Me explaining the supporter scoring criteria at the technical meeting" },
      { src: "dokumentasi/centurion/03.webp", caption: "Saya menjelaskan format Grand Olympian saat technical meeting", en: "Me explaining the Grand Olympian format at the technical meeting" },
      { src: "dokumentasi/centurion/04.webp", caption: "Tim futsal sebelum pertandingan", en: "Futsal team before a match" },
      { src: "dokumentasi/centurion/05.webp", caption: "Pertandingan basket", en: "Basketball match" }
    ],
    link: []
  },
  studibanding: {
    judul: "Ketua Divisi Acara",
    acara: "Studi Banding HMTK × Himpunan Mahasiswa Akuntansi",
    deskripsi: "Kegiatan studi banding antara Himpunan Mahasiswa Teknik Komputer dan Himpunan Mahasiswa Akuntansi (PRAMASALA) Telkom University untuk bertukar pengalaman organisasi dan mempererat hubungan antarhimpunan, melalui ice breaking dan brainstorming antardepartemen yang selinier. Sebagai Ketua Divisi Acara, saya menyusun dan memandu jalannya rangkaian acara.",
    en: {
      judul: "Head of Events Division",
      acara: "Benchmarking Visit · HMTK × Accounting Student Association",
      deskripsi: "A benchmarking visit between the Computer Engineering Student Association and the Accounting Student Association (PRAMASALA) of Telkom University to exchange organizational experience and strengthen ties between the two associations, through ice breaking and brainstorming sessions between counterpart departments. As Head of the Events Division, I planned and hosted the program."
    },
    foto: [
      { src: "dokumentasi/studibanding/01.webp", caption: "Saya berbicara di atas panggung bersama perwakilan Himpunan Mahasiswa Akuntansi", en: "Me speaking on stage with a representative of the Accounting Student Association" },
      { src: "dokumentasi/studibanding/02.webp", caption: "Saya bersiap memberi contoh ice breaking bersama perwakilan kedua himpunan", en: "Me getting ready to demonstrate an ice breaker with representatives of both associations" },
      { src: "dokumentasi/studibanding/03.webp", caption: "Brainstorming antardepartemen yang selinier dari kedua himpunan", en: "Brainstorming between counterpart departments of both associations" },
      { src: "dokumentasi/studibanding/04.webp", caption: "Foto bersama Himpunan Mahasiswa Teknik Komputer dan Himpunan Mahasiswa Akuntansi", en: "Group photo of both student associations" }
    ],
    link: []
  }
};

/*
  DETAIL PROYEK
  Setiap proyek punya versi "id" dan "en". Angka diambil dari notebook / kode di repositori.
*/
const PROYEK = {
  peat: {
    repo: "https://github.com/BadakGanteng31/PEAT-SHIELD-K64",
    gambar: [
      { src: "proyek/peat-prioritas.webp", caption: "Contoh peta prioritas patroli: 10 sel dengan skor risiko tertinggi pada 7 Agustus 2025 (dibuat dari versi awal model)", en: "Example patrol-priority map: the 10 highest-risk cells on August 7, 2025 (from the early model version)" },
      { src: "proyek/peat-hotspot.webp", caption: "Jumlah hari ber-hotspot VIIRS per sel, 2019–2025", en: "Number of days with a VIIRS hotspot per cell, 2019–2025" },
      { src: "proyek/peat-shap.webp", caption: "Ringkasan SHAP pada validasi 2024 (model awal XGBoost): riwayat hotspot dan hujan paling berpengaruh", en: "SHAP summary on 2024 validation (early XGBoost model): hotspot history and rainfall matter most" }
    ],
    id: {
      kicker: "Machine Learning Solution Challenge · Cyan Academic Competition",
      judul: "PEAT-SHIELD",
      ringkas: "Sistem peringatan dini yang memberi skor risiko terdeteksinya hotspot VIIRS dalam 7 hari ke depan pada 109 sel gambut Riau (grid 0,25°), lengkap dengan peta prioritas patroli dan penjelasan SHAP.",
      stats: [
        { v: "0,324", l: "P@10 data uji 2025" },
        { v: "0,285", l: "P@10 baseline terbaik" },
        { v: "6", l: "model dibandingkan" },
        { v: "109", l: "sel gambut Riau" }
      ],
      bagian: [
        { h: "Masalah", p: "Kebakaran lahan gambut di Riau terjadi berulang dan sulit dipadamkan begitu meluas. Proyek ini mengurutkan sel grid setiap hari berdasarkan skor risiko, supaya patroli bisa diprioritaskan lebih awal. Skor ini bukan probabilitas, dan hotspot tidak sama dengan kebakaran pasti." },
        { h: "Data", list: ["NASA FIRMS VIIRS S-NPP 2019–2025, difilter ke confidence nominal dan high, lalu diagregasi per sel per hari.", "Cuaca harian Open-Meteo (ERA5-Land) di titik pusat setiap sel: suhu, hujan, kelembapan, angin, dan kelembapan tanah.", "Batas gambut Global Forest Watch dan batas kabupaten geoBoundaries untuk memilih 109 sel gambut."] },
        { h: "Fitur", p: "Akumulasi hujan, kelembapan tanah, hari kering berturut-turut, pola musim, dan 11 fitur riwayat hotspot (laju 30/90/365 hari, hari sejak hotspot terakhir, tetangga, dan regional). Fitur di hari t hanya memakai data sampai hari t." },
        { h: "Validasi", p: "Split waktu: latih 2019–2023, validasi 2024, uji 2025, dengan embargo 7 hari. Metrik utama P@10: dari 10 sel berskor tertinggi tiap hari, berapa yang benar ber-hotspot dalam 7 hari. Model dipilih dari validasi, dan data uji 2025 dibuka sekali." },
        { h: "Hasil", p: "Enam model (Logistic Regression, Random Forest, XGBoost, LightGBM, XGBRanker, LGBMRanker) semuanya di atas baseline. LightGBM terpilih dengan P@10 0,324 (selang 95%: 0,299–0,351). Di musim kebakaran Juli, P@10 mencapai 0,755. Target mentor 0,35 belum tercapai sebagai angka tahunan, karena bulan basah dengan sedikit hotspot menurunkan rata-rata." },
        { h: "Peran saya", p: "Fitur, model, SHAP, dan notebook. Nizham mengurus data mentah dan audit, Yosafat mengurus grid geospasial, panel data, dan peta." }
      ]
    },
    en: {
      kicker: "Machine Learning Solution Challenge · Cyan Academic Competition",
      judul: "PEAT-SHIELD",
      ringkas: "An early-warning system that scores the risk of a VIIRS hotspot being detected within the next 7 days across 109 peatland cells in Riau (0.25° grid), with patrol-priority maps and SHAP explanations.",
      stats: [
        { v: "0.324", l: "P@10 on 2025 test" },
        { v: "0.285", l: "best baseline P@10" },
        { v: "6", l: "models compared" },
        { v: "109", l: "peatland cells" }
      ],
      bagian: [
        { h: "Problem", p: "Peatland fires in Riau recur and are hard to put out once they spread. The project ranks grid cells every day by risk score so patrols can be prioritized earlier. The score is not a probability, and a hotspot is not a confirmed fire." },
        { h: "Data", list: ["NASA FIRMS VIIRS S-NPP 2019–2025, filtered to nominal and high confidence and aggregated per cell per day.", "Daily Open-Meteo weather (ERA5-Land) at each cell's center: temperature, rain, humidity, wind, and soil moisture.", "Global Forest Watch peatland extent and geoBoundaries districts to select 109 peatland cells."] },
        { h: "Features", p: "Rainfall accumulation, soil moisture, consecutive dry days, seasonality, and 11 hotspot-history features (30/90/365-day rates, days since last hotspot, neighbors, and region). Features on day t only use data up to day t." },
        { h: "Validation", p: "Time-based split: train 2019–2023, validation 2024, test 2025, with a 7-day embargo. The main metric is P@10: of the 10 highest-scoring cells each day, how many actually had a hotspot within 7 days. The model was chosen on validation, and the 2025 test set was opened once." },
        { h: "Results", p: "All six models (Logistic Regression, Random Forest, XGBoost, LightGBM, XGBRanker, LGBMRanker) beat the baselines. LightGBM was selected with P@10 of 0.324 (95% CI 0.299–0.351). In the July fire season, P@10 reached 0.755. The mentor's 0.35 target was not reached as a yearly figure, because wet months with few hotspots pull the average down." },
        { h: "My role", p: "Features, modeling, SHAP, and notebooks. Nizham handled raw data and auditing; Yosafat handled the geospatial grid, data panel, and maps." }
      ]
    }
  },
  energy: {
    repo: "https://github.com/BadakGanteng31/Energy-Forecasting",
    gambar: [
      { src: "proyek/energy-prediksi.webp", caption: "Radiasi asli dan prediksi Linear Regression, Agustus–Oktober 2025", en: "Actual radiation vs Linear Regression forecast, August–October 2025" },
      { src: "proyek/energy-rmse.webp", caption: "RMSE di data uji 2024–2025: ketiga model di bawah semua baseline", en: "RMSE on the 2024–2025 test set: all three models beat every baseline" },
      { src: "proyek/energy-per-tahun.webp", caption: "Selisih RMSE terhadap baseline gabungan untuk setiap tahun 2018–2025", en: "RMSE improvement over the combined baseline for each year, 2018–2025" },
      { src: "proyek/energy-fitur.webp", caption: "R² saat kelompok fitur ditambah satu per satu; cuaca hari ini hanya sebagai pembanding", en: "R² as feature groups are added; same-day weather is a comparison only" }
    ],
    id: {
      kicker: "Proyek pribadi · Rekrutasi Lab I-SMILE",
      judul: "Peramalan Radiasi Matahari Jakarta",
      ringkas: "Kalau kita cuma punya data sampai kemarin, seberapa tepat radiasi matahari hari ini bisa ditebak? Proyek ini menjawabnya dengan tiga model machine learning yang diuji jujur terhadap tiga baseline.",
      stats: [
        { v: "0,786", l: "RMSE XGBoost (kWh/m²/hari)" },
        { v: "0,813", l: "RMSE baseline gabungan" },
        { v: "8/8", l: "tahun lebih baik dari baseline" },
        { v: "4.018", l: "hari data, 2015–2025" }
      ],
      bagian: [
        { h: "Data", p: "NASA POWER untuk titik Jakarta, harian 2015–2025 (4.018 hari, tanpa nilai kosong): radiasi matahari, suhu, kelembapan, angin, curah hujan, dan tekanan udara." },
        { h: "Fitur", p: "13 fitur: radiasi beberapa hari sebelumnya, rata-rata 7 dan 30 hari, cuaca kemarin, dan posisi hari dalam setahun. Cuaca hari ini tidak dipakai karena saat meramal memang belum diketahui." },
        { h: "Validasi", p: "Split waktu: latih 2015–2023, uji 2024–2025. Pengaturan Random Forest dan XGBoost dipilih dengan validasi urut waktu yang hanya memakai data latih. Beda skor antarmodel diuji apakah nyata atau kebetulan." },
        { h: "Hasil", list: ["XGBoost dan Linear Regression menurunkan RMSE sekitar 3% dari baseline gabungan (0,786 dan 0,787 vs 0,813), dan 9–11% dari baseline musiman.", "Diuji ulang per tahun 2018–2025, ketiga model selalu lebih baik dari baseline gabungan, rata-rata sekitar 4%.", "Linear Regression tidak terbukti kalah dari model yang lebih rumit.", "R² masih sekitar 0,23; saat cuaca hari ini ikut dimasukkan sebagai percobaan, R² naik ke sekitar 0,4. Artinya yang kurang adalah informasi, bukan modelnya."] },
        { h: "Keterbatasan", p: "Data NASA POWER terlambat beberapa hari; dengan data terlambat, R² turun ke sekitar 0,1. Model paling sering meleset di musim hujan. Langkah berikutnya: menambahkan prakiraan cuaca untuk hari yang diramal." }
      ]
    },
    en: {
      kicker: "Personal project · I-SMILE Lab recruitment",
      judul: "Jakarta Solar Radiation Forecasting",
      ringkas: "If we only have data up to yesterday, how accurately can today's solar radiation be predicted? This project answers that with three machine learning models tested honestly against three baselines.",
      stats: [
        { v: "0.786", l: "XGBoost RMSE (kWh/m²/day)" },
        { v: "0.813", l: "combined baseline RMSE" },
        { v: "8/8", l: "years better than baseline" },
        { v: "4,018", l: "days of data, 2015–2025" }
      ],
      bagian: [
        { h: "Data", p: "NASA POWER for a point in Jakarta, daily 2015–2025 (4,018 days, no missing values): solar radiation, temperature, humidity, wind, rainfall, and air pressure." },
        { h: "Features", p: "13 features: radiation from previous days, 7- and 30-day averages, yesterday's weather, and day of year. Same-day weather is not used, since it is not known yet when forecasting." },
        { h: "Validation", p: "Time-based split: train 2015–2023, test 2024–2025. Random Forest and XGBoost settings are tuned with time-ordered validation on training data only. Score differences between models are tested for significance." },
        { h: "Results", list: ["XGBoost and Linear Regression cut RMSE by about 3% versus the combined baseline (0.786 and 0.787 vs 0.813), and by 9–11% versus the seasonal baseline.", "Re-tested year by year from 2018 to 2025, all three models beat the combined baseline every year, by about 4% on average.", "Linear Regression was not shown to be worse than the more complex models.", "R² is still about 0.23; adding same-day weather as an experiment raises it to about 0.4, so the missing piece is information, not the model."] },
        { h: "Limitations", p: "NASA POWER data arrives a few days late; with delayed data, R² drops to about 0.1. Errors are largest in the rainy season. Next step: add a weather forecast for the target day." }
      ]
    }
  },
  tubes: {
    repo: "https://github.com/BadakGanteng31/TUBES-KECERDASAN-BUATAN",
    gambar: [
      { src: "proyek/tubes-perbandingan.webp", caption: "Akurasi dan F1 macro Gaussian NB dan K-NN pada 4 skenario", en: "Accuracy and macro F1 of Gaussian NB and K-NN across 4 scenarios" },
      { src: "proyek/tubes-kebocoran.webp", caption: "Selisih akurasi split acak dikurangi split per fold: K-NN naik +0,38, Gaussian NB hampir tidak berubah", en: "Random-split minus fold-split accuracy: K-NN gains +0.38, Gaussian NB barely changes" },
      { src: "proyek/tubes-cm.webp", caption: "Confusion matrix K-NN (semua fitur, split per fold)", en: "K-NN confusion matrix (all features, fold split)" }
    ],
    id: {
      kicker: "Tugas Besar Kecerdasan Buatan · Telkom University",
      judul: "Klasifikasi Suara Perkotaan",
      ringkas: "Mengenali 10 jenis suara lingkungan perkotaan (klakson, sirene, bor, anjing menggonggong, dan lainnya) dari klip audio, sambil menunjukkan bagaimana cara membagi data bisa membuat akurasi tampak jauh lebih tinggi dari kenyataan.",
      stats: [
        { v: "0,557", l: "akurasi K-NN, split per fold" },
        { v: "0,942", l: "akurasi K-NN, split acak" },
        { v: "95%", l: "klip uji acak yang rekamannya ada di data latih" },
        { v: "8.732", l: "klip audio, 10 kelas" }
      ],
      bagian: [
        { h: "Data", p: "UrbanSound8K: 8.732 klip berdurasi maksimal 4 detik, 10 kelas, dengan 10 fold bawaan. Klip dari rekaman yang sama selalu berada di fold yang sama." },
        { h: "Fitur", p: "32 angka per klip: rata-rata dan simpangan baku 13 koefisien MFCC, zero crossing rate, RMS, dan spectral centroid (librosa). Standardisasi dihitung hanya dari data latih." },
        { h: "Eksperimen", list: ["2 himpunan fitur: MFCC saja (S1) dan semua fitur (S2), untuk Gaussian Naïve Bayes dan K-NN.", "2 cara membagi data: per fold (latih fold 1–7, validasi fold 10, uji fold 8–9) dan acak sebagai pembanding.", "K-NN disetel pada k, jenis jarak, dan bobot dari data validasi; data uji dipakai sekali di akhir."] },
        { h: "Hasil", p: "Pada split per fold, K-NN (S2) mencapai akurasi 0,557 dan F1 macro 0,559, lebih baik 5–7 poin dari Gaussian NB (0,504). Pada split acak, K-NN melonjak ke 0,942 dengan k = 1, sedangkan Gaussian NB justru sedikit turun. Pengecekan rekaman asal membuktikan penyebabnya: 95% klip uji pada split acak berasal dari rekaman yang juga ada di data latih, dibanding hanya 1% pada split per fold. Pasangan kelas yang paling sering tertukar: drilling dengan jackhammer, dan air conditioner dengan engine idling." },
        { h: "Peran", p: "Saya mengerjakan bagian A: konfigurasi proyek, eksplorasi data, ekstraksi 32 fitur, pembagian data, fungsi evaluasi, Gaussian Naïve Bayes, dan analisis kesalahan. Yosafat Adventio mengerjakan bagian B: K-NN dan penyetelannya, perbandingan model, analisis kebocoran data, dan notebook Colab." }
      ]
    },
    en: {
      kicker: "Artificial Intelligence course project · Telkom University",
      judul: "Urban Sound Classification",
      ringkas: "Recognizing 10 kinds of urban environmental sounds (car horns, sirens, drilling, dog barks, and more) from audio clips, while showing how the way data is split can make accuracy look far higher than it really is.",
      stats: [
        { v: "0.557", l: "K-NN accuracy, fold split" },
        { v: "0.942", l: "K-NN accuracy, random split" },
        { v: "95%", l: "random-split test clips whose recording is in training" },
        { v: "8,732", l: "audio clips, 10 classes" }
      ],
      bagian: [
        { h: "Data", p: "UrbanSound8K: 8,732 clips up to 4 seconds long, 10 classes, with 10 predefined folds. Clips from the same recording always stay in the same fold." },
        { h: "Features", p: "32 numbers per clip: the mean and standard deviation of 13 MFCC coefficients, zero crossing rate, RMS, and spectral centroid (librosa). Standardization is fit on the training data only." },
        { h: "Experiments", list: ["2 feature sets: MFCC only (S1) and all features (S2), for Gaussian Naïve Bayes and K-NN.", "2 ways to split the data: by fold (train folds 1–7, validate fold 10, test folds 8–9) and randomly for comparison.", "K-NN is tuned on k, distance metric, and weighting using validation data; the test set is used once at the end."] },
        { h: "Results", p: "With the fold split, K-NN (S2) reaches 0.557 accuracy and 0.559 macro F1, 5–7 points above Gaussian NB (0.504). With the random split, K-NN jumps to 0.942 with k = 1, while Gaussian NB actually drops slightly. Checking each clip's source recording proves why: 95% of random-split test clips come from recordings that also appear in training, versus only 1% with the fold split. The most confused class pairs were drilling vs jackhammer and air conditioner vs engine idling." },
        { h: "Role", p: "I built part A: project setup, data exploration, extraction of all 32 features, data splitting, the evaluation functions, Gaussian Naïve Bayes, and error analysis. Yosafat Adventio built part B: K-NN and its tuning, the model comparison, the data leakage analysis, and the Colab notebook." }
      ]
    }
  },
  cnn: {
    repo: "https://github.com/BadakGanteng31/TUGAS-BESAR-APSISDIG",
    gambar: [
      { src: "proyek/cnn-gtkwave.webp", caption: "Waveform GTKWave satu inferensi lengkap: muat gambar, conv dan max-pool, FC, lalu argmax", en: "GTKWave waveform of one full inference: image load, conv and max-pool, FC, then argmax" }
    ],
    id: {
      kicker: "Tugas Besar Aplikasi Sistem Digital · Telkom University",
      judul: "Akselerator CNN INT8",
      ringkas: "Akselerator perangkat keras mini yang mengklasifikasikan gambar digit tulisan tangan 8×8 (dataset UCI Optical Recognition of Handwritten Digits) dengan aritmetika INT8, dirancang dari RTL hingga alur ASIC dengan LibreLane.",
      stats: [
        { v: "85,1%", l: "akurasi model INT8 (1 filter)" },
        { v: "203/203", l: "vektor uji bit-exact" },
        { v: "480", l: "siklus per gambar" },
        { v: "4", l: "anggota tim" }
      ],
      bagian: [
        { h: "Arsitektur", p: "Gambar 8×8 → conv 3×3 → ReLU → max-pool 2×2 → FC 9→10 → argmax → digit 0–9. Satu unit MAC INT8 dengan akumulator 24 bit dipakai bergantian untuk conv dan FC, diatur oleh FSM 6 state." },
        { h: "Model & quantization", p: "Model dilatih di Python lalu di-quantize ke INT8. Akurasi pada 450 gambar uji: 84,4% float dan 85,1% INT8 untuk 1 filter, sehingga quantization tidak menurunkan akurasi. Versi 2 filter mencapai sekitar 94%." },
        { h: "Verifikasi", list: ["Golden model Python menghasilkan vektor uji beserta nilai antara setiap tahap.", "Testbench self-checking untuk mac_int8, conv3x3, relu, dan maxpool2x2.", "Testbench top: 203 vektor (200 gambar uji + 3 kasus tepi) lolos dengan 10 skor FC dan digit yang sama persis dengan Python, termasuk uji reset di tengah inferensi."] },
        { h: "Hasil sejauh ini", p: "Latensi 64 siklus muat + 416 siklus komputasi per gambar, atau sekitar 9,6 µs pada clock 50 MHz (hitungan siklus, bukan Fmax terukur). Demo FPGA di DESim berjalan. Alur ASIC dengan LibreLane (Sky130) sedang dikerjakan." },
        { h: "Peran saya", p: "Verification engineer: model Python, quantization INT8, bobot dan golden vector, serta testbench unit. Labiib mengerjakan RTL datapath, Raenaldi RTL kontrol, dan Ardian desain fisik (LibreLane dan FPGA)." }
      ],
      catatan: "Proyek masih berjalan. Hasil FPGA dan ASIC akan ditambahkan setelah selesai diukur."
    },
    en: {
      kicker: "Digital Systems Applications course project · Telkom University",
      judul: "INT8 CNN Accelerator",
      ringkas: "A mini hardware accelerator that classifies 8×8 handwritten digit images (UCI Optical Recognition of Handwritten Digits) with INT8 arithmetic, designed from RTL to the ASIC flow with LibreLane.",
      stats: [
        { v: "85.1%", l: "INT8 model accuracy (1 filter)" },
        { v: "203/203", l: "test vectors bit-exact" },
        { v: "480", l: "cycles per image" },
        { v: "4", l: "team members" }
      ],
      bagian: [
        { h: "Architecture", p: "8×8 image → 3×3 conv → ReLU → 2×2 max-pool → FC 9→10 → argmax → digit 0–9. A single INT8 MAC unit with a 24-bit accumulator is shared between conv and FC, driven by a 6-state FSM." },
        { h: "Model & quantization", p: "The model is trained in Python and quantized to INT8. Accuracy on 450 test images: 84.4% float and 85.1% INT8 with 1 filter, so quantization costs no accuracy. A 2-filter version reaches about 94%." },
        { h: "Verification", list: ["A Python golden model generates test vectors with intermediate values for every stage.", "Self-checking testbenches for mac_int8, conv3x3, relu, and maxpool2x2.", "Top-level testbench: 203 vectors (200 test images + 3 edge cases) pass with all 10 FC scores and the digit bit-exact against Python, including a reset mid-inference."] },
        { h: "Results so far", p: "Latency is 64 load cycles + 416 compute cycles per image, about 9.6 µs at a 50 MHz clock (a cycle count, not a measured Fmax). The FPGA demo runs in DESim. The LibreLane ASIC flow (Sky130) is in progress." },
        { h: "My role", p: "Verification engineer: the Python model, INT8 quantization, weights and golden vectors, and the unit testbenches. Labiib built the datapath RTL, Raenaldi the control RTL, and Ardian the physical design (LibreLane and FPGA)." }
      ],
      catatan: "Project in progress. FPGA and ASIC results will be added once measured."
    }
  },
  emas: {
    repo: "https://github.com/BadakGanteng31/Mini-Project-Machine-Learning",
    gambar: [
      { src: "proyek/emas-prediksi.webp", caption: "Nilai aktual vs prediksi Random Forest pada data uji", en: "Actual vs. predicted values from the Random Forest on the test set" },
      { src: "proyek/emas-fitur.webp", caption: "10 indikator paling berpengaruh terhadap harga emas", en: "Top 10 most influential indicators for the gold price" },
      { src: "proyek/emas-korelasi.webp", caption: "Korelasi indikator makroekonomi terhadap harga emas", en: "Correlation of macroeconomic indicators with the gold price" },
      { src: "proyek/emas-tren.webp", caption: "Harga emas turun saat Indeks Dollar AS menguat (2011–2018)", en: "Gold fell as the US Dollar Index strengthened (2011–2018)" }
    ],
    id: {
      kicker: "Mini Project · Study Group I-SMILE · Juara 3",
      judul: "Prediksi Harga Emas",
      ringkas: "Memprediksi harga penutupan emas dari indikator makroekonomi, sebagai acuan objektif bagi investor pemula agar tidak ikut-ikutan FOMO.",
      stats: [
        { v: "0,993", l: "R² data uji" },
        { v: "$0,98", l: "MAE data uji" },
        { v: "1.718", l: "hari bursa" },
        { v: "74", l: "fitur" }
      ],
      bagian: [
        { h: "Masalah", p: "Banyak orang membeli emas saat harganya sedang di puncak karena anggapan emas pasti selalu naik. Proyek ini menguji apakah indikator makroekonomi bisa memperkirakan harga wajar emas." },
        { h: "Data", p: "1.718 hari bursa (2011–2018) dengan 74 fitur: S&P 500, Dow Jones, perak, platinum, minyak, Indeks Dollar AS, dan saham penambang emas GDX. Tidak ada nilai kosong maupun duplikat." },
        { h: "Pembersihan", list: ["Menghapus kolom harga emas di hari yang sama (Open, High, Low, Close, Volume) untuk mencegah kebocoran target.", "Menghapus kolom tanggal dari fitur.", "Membagi data 80% latih (1.374 baris) dan 20% uji (344 baris)."] },
        { h: "Model", p: "Linear Regression sebagai model standar dibandingkan dengan Random Forest lewat 5-fold cross validation. Random Forest unggul (R² 0,9944 vs 0,9870; MAE 0,91 vs 1,59) dan dipilih sebagai model akhir." },
        { h: "Hasil", p: "Di data uji, Random Forest mencapai R² 0,9934, MAE $0,98, dan RMSE $1,43. Selisih R² latih dan uji di bawah 1%, jadi model tidak overfitting. Batasannya: model tidak bisa menebak lonjakan harga akibat kejadian mendadak seperti krisis geopolitik." },
        { h: "Peran saya", p: "Data Analyst & Preprocessing: merumuskan latar belakang masalah, membuat ringkasan EDA dan tiga visualisasi beserta temuannya, membersihkan data dari kebocoran target, dan menyusun slide bagian 1–5." }
      ]
    },
    en: {
      kicker: "Mini Project · I-SMILE Study Group · 3rd Place",
      judul: "Gold Price Prediction",
      ringkas: "Predicting the closing price of gold from macroeconomic indicators, as an objective reference for beginner investors who might otherwise buy out of FOMO.",
      stats: [
        { v: "0.993", l: "test R²" },
        { v: "$0.98", l: "test MAE" },
        { v: "1,718", l: "trading days" },
        { v: "74", l: "features" }
      ],
      bagian: [
        { h: "Problem", p: "Many people buy gold at its peak because they assume it always goes up. This project tests whether macroeconomic indicators can estimate a fair price for gold." },
        { h: "Data", p: "1,718 trading days (2011–2018) with 74 features: the S&P 500, Dow Jones, silver, platinum, oil, the US Dollar Index, and GDX gold miner stock. No missing values or duplicates." },
        { h: "Cleaning", list: ["Removed same-day gold price columns (Open, High, Low, Close, Volume) to prevent target leakage.", "Removed the date column from the features.", "Split the data into 80% training (1,374 rows) and 20% test (344 rows)."] },
        { h: "Model", p: "Linear Regression as the baseline compared with Random Forest using 5-fold cross-validation. Random Forest won (R² 0.9944 vs 0.9870; MAE 0.91 vs 1.59) and was chosen as the final model." },
        { h: "Results", p: "On the test set, Random Forest reached R² 0.9934, MAE $0.98, and RMSE $1.43. The gap between training and test R² is under 1%, so the model is not overfitting. Limitation: it cannot predict sudden spikes caused by events such as geopolitical crises." },
        { h: "My role", p: "Data Analyst & Preprocessing: framed the problem, wrote the EDA summary and three visualizations with findings, removed target leakage from the data, and prepared slides 1–5." }
      ]
    }
  },

  baja: {
    repo: "https://github.com/BadakGanteng31/PROJECT-STEEL-PLATES-ML",
    gambar: [
      { src: "proyek/baja-distribusi.webp", caption: "Distribusi tujuh kelas cacat: datanya tidak seimbang", en: "Distribution of the seven defect classes: the data is imbalanced" },
      { src: "proyek/baja-outlier.webp", caption: "Sebaran luas area cacat per kelas, banyak outlier", en: "Defect area by class, with many outliers" }
    ],
    id: {
      kicker: "Proyek Machine Learning · Klasifikasi multi-kelas",
      judul: "Klasifikasi Cacat Pelat Baja",
      ringkas: "Menentukan jenis cacat pada pelat baja secara otomatis dari 27 fitur fisik hasil pemindaian.",
      stats: [
        { v: "80,2%", l: "akurasi Random Forest" },
        { v: "72,8%", l: "akurasi KNN" },
        { v: "7", l: "jenis cacat" },
        { v: "1.941", l: "sampel" }
      ],
      bagian: [
        { h: "Data", p: "1.941 sampel pelat baja dengan 27 fitur fisik (posisi, luas area, keliling, luminositas, ketebalan, dan lainnya) dan tujuh jenis cacat: Bumps, Dirtiness, K_Scatch, Other_Faults, Pastry, Stains, dan Z_Scratch." },
        { h: "Temuan EDA", list: ["Kelas tidak seimbang; Other_Faults paling banyak.", "Dimensi fisik pelat saling berkorelasi kuat.", "Fitur luas area punya banyak outlier, terutama di kelas Other_Faults."] },
        { h: "Persiapan", p: "Kolom id dihapus karena tidak punya pola prediktif. Data dibagi 80/20 secara stratified supaya proporsi tiap kelas terjaga, lalu fitur diskalakan dengan StandardScaler karena KNN sensitif terhadap skala." },
        { h: "Hasil", p: "KNN (k = 5) mencapai akurasi 72,75% (macro F1 0,74). Random Forest mencapai 80,21% (macro F1 0,80) karena lebih tahan terhadap outlier dan ketidakseimbangan kelas." }
      ]
    },
    en: {
      kicker: "Machine Learning Project · Multi-class classification",
      judul: "Steel Plate Defect Classification",
      ringkas: "Automatically identifying the type of defect on a steel plate from 27 physical features captured by scanning.",
      stats: [
        { v: "80.2%", l: "Random Forest accuracy" },
        { v: "72.8%", l: "KNN accuracy" },
        { v: "7", l: "defect types" },
        { v: "1,941", l: "samples" }
      ],
      bagian: [
        { h: "Data", p: "1,941 steel plate samples with 27 physical features (position, area, perimeter, luminosity, thickness, and more) and seven defect types: Bumps, Dirtiness, K_Scatch, Other_Faults, Pastry, Stains, and Z_Scratch." },
        { h: "EDA findings", list: ["Classes are imbalanced; Other_Faults dominates.", "Physical plate dimensions are strongly correlated.", "The area feature has many outliers, especially in Other_Faults."] },
        { h: "Preparation", p: "The id column was dropped since it carries no predictive pattern. The data was split 80/20 with stratification to keep class proportions, then scaled with StandardScaler because KNN is sensitive to scale." },
        { h: "Results", p: "KNN (k = 5) reached 72.75% accuracy (macro F1 0.74). Random Forest reached 80.21% (macro F1 0.80) because it handles outliers and class imbalance better." }
      ]
    }
  },

  agri: {
    repo: "https://github.com/BadakGanteng31/agrimonitor",
    gambar: [
      { src: "proyek/agrimonitor-1.webp", caption: "Ringkasan sensor terbaru dan form input data", en: "Latest sensor summary and the data entry form", terang: true },
      { src: "proyek/agrimonitor-2.webp", caption: "Riwayat monitoring dengan status otomatis dan grafik suhu", en: "Monitoring history with automatic status and a temperature chart", terang: true }
    ],
    id: {
      kicker: "Aplikasi web · Dashboard pemantauan lahan",
      judul: "AgriMonitor",
      ringkas: "Dashboard pemantauan pertanian untuk mencatat suhu, kelembapan, dan pH tanah, lalu menandai kondisi yang perlu ditindaklanjuti.",
      stats: [
        { v: "3", l: "parameter sensor" },
        { v: "3", l: "level status" },
        { v: "Flask", l: "backend" },
        { v: "Docker", l: "deployment" }
      ],
      bagian: [
        { h: "Fitur", list: ["Input data suhu, kelembapan, dan pH tanah.", "Ringkasan pembacaan sensor terbaru.", "Tabel riwayat monitoring dan grafik suhu dengan Chart.js.", "Tombol untuk menghapus semua data."] },
        { h: "Aturan status", list: ["Kritis: suhu di atas 35 °C.", "Perlu Perhatian: kelembapan di bawah 30%.", "Normal: selain dua kondisi di atas."] },
        { h: "Teknologi", p: "Backend Python dengan Flask dan template HTML, grafik dengan Chart.js, lalu dikemas dengan Docker dan siap dijalankan dengan Gunicorn." }
      ],
      catatan: "Tampilan di atas diambil dari aplikasi yang dijalankan langsung dengan contoh data."
    },
    en: {
      kicker: "Web app · Farm monitoring dashboard",
      judul: "AgriMonitor",
      ringkas: "A farm monitoring dashboard that logs temperature, humidity, and soil pH, then flags conditions that need action.",
      stats: [
        { v: "3", l: "sensor readings" },
        { v: "3", l: "status levels" },
        { v: "Flask", l: "backend" },
        { v: "Docker", l: "deployment" }
      ],
      bagian: [
        { h: "Features", list: ["Enter temperature, humidity, and soil pH readings.", "Summary of the latest sensor reading.", "Monitoring history table and a temperature chart built with Chart.js.", "A button to clear all data."] },
        { h: "Status rules", list: ["Critical: temperature above 35 °C.", "Needs Attention: humidity below 30%.", "Normal: anything else."] },
        { h: "Tech", p: "A Python backend with Flask and HTML templates, charts with Chart.js, packaged with Docker and ready to run with Gunicorn." }
      ],
      catatan: "The screenshots above were taken from the app running live with sample data."
    }
  }
};
