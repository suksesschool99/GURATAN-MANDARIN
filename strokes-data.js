/**
 * PAW PATROL - DATABASE 32 GURATAN HANZI
 * Sumber: GURATAN GORESAN.pdf
 */

const PUP_PROFILES = {
  chase: {
    name: "Chase",
    title: "Kapten Polisi",
    color: "#1E5AA8",
    badgeBg: "linear-gradient(135deg, #1E5AA8, #0B346E)",
    accent: "#FCD34D",
    catchphrase: "Chase siap beraksi! Perhatikan setiap sudut goresan dengan teliti!",
    icon: "paw-chase"
  },
  marshall: {
    name: "Marshall",
    title: "Pemadam Cepat",
    color: "#E53935",
    badgeBg: "linear-gradient(135deg, #E53935, #B71C1C)",
    accent: "#FFFFFF",
    catchphrase: "Aku siap memadamkan kesalahan menulis! Tarik garis dengan semangat berapi-api!",
    icon: "paw-marshall"
  },
  skye: {
    name: "Skye",
    title: "Penerbang Angkasa",
    color: "#EC4899",
    badgeBg: "linear-gradient(135deg, #EC4899, #BE185D)",
    accent: "#FDF2F8",
    catchphrase: "Ayo terbang tinggi! Buat lengkungan goresan yang indah dan anggun!",
    icon: "paw-skye"
  },
  rubble: {
    name: "Rubble",
    title: "Pembangun Kuat",
    color: "#F59E0B",
    badgeBg: "linear-gradient(135deg, #F59E0B, #B45309)",
    accent: "#FEF3C7",
    catchphrase: "Rubble on the double! Fondasi tulisan yang bagus dimulai dari garis lurus yang kokoh!",
    icon: "paw-rubble"
  },
  rocky: {
    name: "Rocky",
    title: "Ahli Daur Ulang & Trik",
    color: "#10B981",
    badgeBg: "linear-gradient(135deg, #10B981, #047857)",
    accent: "#D1FAE5",
    catchphrase: "Jangan buang kesempatan berlatih! Tekukan dan patahan garis ini mudah jika dipelajari!",
    icon: "paw-rocky"
  },
  zuma: {
    name: "Zuma",
    title: "Penyelamat Air",
    color: "#F97316",
    badgeBg: "linear-gradient(135deg, #F97316, #C2410C)",
    accent: "#FFEDD5",
    catchphrase: "Meluncur di atas ombak! Goresan ini mengalir lancar seperti air!",
    icon: "paw-zuma"
  }
};

const STROKES_DATA = [
  // --- KOLOM 1 ---
  {
    id: "heng",
    index: 1,
    name: "横",
    pinyin: "Héng",
    indoName: "Garis Mendatar",
    category: "basic",
    pup: "rubble",
    desc: "Tarik garis lurus dari kiri ke kanan dengan tegas dan sedikit naik di ujung kanan.",
    tips: "Mulai dari kiri (sedikit ditekan), geser ke kanan rata, lalu tutup di ujung kanan.",
    path: "M 50 150 L 250 150",
    startPoint: { x: 50, y: 150 },
    endPoint: { x: 250, y: 150 },
    waypoints: [{x: 50, y: 150}, {x: 100, y: 150}, {x: 150, y: 150}, {x: 200, y: 150}, {x: 250, y: 150}],
    examples: [
      { char: "一", pinyin: "yī", meaning: "Satu" },
      { char: "天", pinyin: "tiān", meaning: "Langit / Hari" },
      { char: "日", pinyin: "rì", meaning: "Matahari" }
    ]
  },
  {
    id: "shu",
    index: 2,
    name: "竖",
    pinyin: "Shù",
    indoName: "Garis Tegak Lurus",
    category: "basic",
    pup: "rubble",
    desc: "Tarik garis tegak lurus dari atas ke bawah dengan kokoh seperti tiang menara.",
    tips: "Mulai dari atas dengan titik mantap, tarik lurus ke bawah vertikal tanpa berbelok.",
    path: "M 150 50 L 150 250",
    startPoint: { x: 150, y: 50 },
    endPoint: { x: 150, y: 250 },
    waypoints: [{x: 150, y: 50}, {x: 150, y: 100}, {x: 150, y: 150}, {x: 150, y: 200}, {x: 150, y: 250}],
    examples: [
      { char: "下", pinyin: "xià", meaning: "Bawah" },
      { char: "旧", pinyin: "jiù", meaning: "Lama / Kuno" },
      { char: "正", pinyin: "zhèng", meaning: "Lurus / Benar" }
    ]
  },
  {
    id: "pie",
    index: 3,
    name: "撇",
    pinyin: "Piě",
    indoName: "Garis Miring Kiri (Melengkung)",
    category: "basic",
    pup: "skye",
    desc: "Tarik garis dari atas kanan melengkung meluncur ke arah kiri bawah, meruncing di ujung.",
    tips: "Mulai dari tebal di atas kanan, meluncur ringan dan lancip ke kiri bawah seperti sayap Skye!",
    path: "M 220 60 Q 170 170 70 240",
    startPoint: { x: 220, y: 60 },
    endPoint: { x: 70, y: 240 },
    waypoints: [{x: 220, y: 60}, {x: 185, y: 110}, {x: 150, y: 160}, {x: 110, y: 205}, {x: 70, y: 240}],
    examples: [
      { char: "八", pinyin: "bā", meaning: "Delapan" },
      { char: "反", pinyin: "fǎn", meaning: "Kebalikan" },
      { char: "师", pinyin: "shī", meaning: "Guru / Ahli" }
    ]
  },
  {
    id: "dian",
    index: 4,
    name: "点",
    pinyin: "Diǎn",
    indoName: "Titik Tebal",
    category: "basic",
    pup: "marshall",
    desc: "Titik kecil berbentuk tetesan air, ditekan dari atas kiri ke kanan bawah.",
    tips: "Sentuh ringan lalu tekan agak berat ke arah kanan bawah, seperti tetesan air pemadam!",
    path: "M 120 110 Q 150 140 175 180",
    startPoint: { x: 120, y: 110 },
    endPoint: { x: 175, y: 180 },
    waypoints: [{x: 120, y: 110}, {x: 135, y: 130}, {x: 150, y: 150}, {x: 175, y: 180}],
    examples: [
      { char: "小", pinyin: "xiǎo", meaning: "Kecil" },
      { char: "点", pinyin: "diǎn", meaning: "Titik" },
      { char: "欢", pinyin: "huān", meaning: "Gembira" }
    ]
  },
  {
    id: "na",
    index: 5,
    name: "捺",
    pinyin: "Nà",
    indoName: "Garis Miring Kanan",
    category: "basic",
    pup: "skye",
    desc: "Tarik garis dari atas kiri meluncur ke kanan bawah, melebar lalu meruncing di ekor.",
    tips: "Mulai ringan dari kiri atas, semakin tebal ke kanan bawah, lalu angkat kuas mendatar ke kanan.",
    path: "M 75 80 Q 150 170 245 235",
    startPoint: { x: 75, y: 80 },
    endPoint: { x: 245, y: 235 },
    waypoints: [{x: 75, y: 80}, {x: 115, y: 125}, {x: 160, y: 175}, {x: 205, y: 210}, {x: 245, y: 235}],
    examples: [
      { char: "人", pinyin: "rén", meaning: "Orang" },
      { char: "八", pinyin: "bā", meaning: "Delapan" },
      { char: "之", pinyin: "zhī", meaning: "Dari / Menuju" },
      { char: "远", pinyin: "yuǎn", meaning: "Jauh" }
    ]
  },
  {
    id: "ti",
    index: 6,
    name: "提",
    pinyin: "Tí",
    indoName: "Garis Mencongkel Naik",
    category: "basic",
    pup: "marshall",
    desc: "Tarik garis dari kiri bawah menyapu cepat ke arah kanan atas.",
    tips: "Mulai tebal di kiri bawah, lalu sapu cepat meruncing ke kanan atas seperti semprotan air!",
    path: "M 80 220 L 220 100",
    startPoint: { x: 80, y: 220 },
    endPoint: { x: 220, y: 100 },
    waypoints: [{x: 80, y: 220}, {x: 115, y: 190}, {x: 150, y: 160}, {x: 185, y: 130}, {x: 220, y: 100}],
    examples: [
      { char: "习", pinyin: "xí", meaning: "Berlatih" },
      { char: "把", pinyin: "bǎ", meaning: "Memegang" },
      { char: "河", pinyin: "hé", meaning: "Sungai" }
    ]
  },
  {
    id: "hengpie",
    index: 7,
    name: "横撇",
    pinyin: "Héng Piě",
    indoName: "Garis Mendatar lalu Miring Kiri",
    category: "turning",
    pup: "rocky",
    desc: "Tarik mendatar ke kanan (横), lalu tanpa putus belok melengkung ke kiri bawah (撇).",
    tips: "Buat garis datar dulu, berhenti sejenak di sudut tekukan, lalu luncurkan ke kiri bawah!",
    path: "M 70 100 L 210 100 Q 150 180 80 240",
    startPoint: { x: 70, y: 100 },
    endPoint: { x: 80, y: 240 },
    waypoints: [{x: 70, y: 100}, {x: 140, y: 100}, {x: 210, y: 100}, {x: 170, y: 150}, {x: 130, y: 200}, {x: 80, y: 240}],
    examples: [
      { char: "又", pinyin: "yòu", meaning: "Lagi / Pula" },
      { char: "水", pinyin: "shuǐ", meaning: "Air" },
      { char: "多", pinyin: "duō", meaning: "Banyak" },
      { char: "之", pinyin: "zhī", meaning: "Dari" }
    ]
  },
  {
    id: "henggou",
    index: 8,
    name: "横钩",
    pinyin: "Héng Gōu",
    indoName: "Garis Mendatar Berkait",
    category: "hook",
    pup: "chase",
    desc: "Tarik mendatar ke kanan, tekan di sudut lalu buat kaitan tajam ke kiri bawah.",
    tips: "Garis lurus mendatar, di ujung kanan buat kait pendek tajam ke arah jam 7.",
    path: "M 60 110 L 230 110 L 195 155",
    startPoint: { x: 60, y: 110 },
    endPoint: { x: 195, y: 155 },
    waypoints: [{x: 60, y: 110}, {x: 145, y: 110}, {x: 230, y: 110}, {x: 215, y: 130}, {x: 195, y: 155}],
    examples: [
      { char: "了", pinyin: "le", meaning: "Sudah (partikel)" },
      { char: "买", pinyin: "mǎi", meaning: "Membeli" },
      { char: "宝", pinyin: "bǎo", meaning: "Harta / Permata" }
    ]
  },
  {
    id: "hengzhe",
    index: 9,
    name: "横折",
    pinyin: "Héng Zhé",
    indoName: "Garis Mendatar Tekuk Bawah",
    category: "turning",
    pup: "rubble",
    desc: "Tarik mendatar ke kanan, jeda di sudut, lalu tarik lurus ke bawah membentuk siku 90 derajat.",
    tips: "Bentuk sudut siku yang tegas dan rapi, seperti sudut balok bangunan Rubble!",
    path: "M 70 80 L 220 80 L 220 230",
    startPoint: { x: 70, y: 80 },
    endPoint: { x: 220, y: 230 },
    waypoints: [{x: 70, y: 80}, {x: 145, y: 80}, {x: 220, y: 80}, {x: 220, y: 155}, {x: 220, y: 230}],
    examples: [
      { char: "口", pinyin: "kǒu", meaning: "Mulut" },
      { char: "五", pinyin: "wǔ", meaning: "Lima" },
      { char: "骨", pinyin: "gǔ", meaning: "Tulang 🦴" }
    ]
  },
  {
    id: "shuti",
    index: 10,
    name: "竖提",
    pinyin: "Shù Tí",
    indoName: "Garis Tegak Mencongkel Naik",
    category: "turning",
    pup: "marshall",
    desc: "Tarik garis tegak ke bawah, lalu dari bawah langsung mencongkel tajam ke kanan atas.",
    tips: "Tarik lurus ke bawah, berhenti di bawah, lalu lecutkan ke kanan atas!",
    path: "M 110 60 L 110 230 L 210 160",
    startPoint: { x: 110, y: 60 },
    endPoint: { x: 210, y: 160 },
    waypoints: [{x: 110, y: 60}, {x: 110, y: 145}, {x: 110, y: 230}, {x: 160, y: 195}, {x: 210, y: 160}],
    examples: [
      { char: "以", pinyin: "yǐ", meaning: "Dengan / Untuk" },
      { char: "长", pinyin: "cháng", meaning: "Panjang" },
      { char: "收", pinyin: "shōu", meaning: "Menerima / Panen" }
    ]
  },
  {
    id: "shuwan",
    index: 11,
    name: "竖弯",
    pinyin: "Shù Wān",
    indoName: "Garis Tegak Melengkung Kanan",
    category: "turning",
    pup: "zuma",
    desc: "Tarik tegak ke bawah, lalu membelok mulus melengkung ke arah kanan.",
    tips: "Lengkungkan sudutnya dengan halus tanpa kait tajam, seperti seluncuran air Zuma!",
    path: "M 100 70 L 100 190 Q 100 230 140 230 L 220 230",
    startPoint: { x: 100, y: 70 },
    endPoint: { x: 220, y: 230 },
    waypoints: [{x: 100, y: 70}, {x: 100, y: 150}, {x: 100, y: 190}, {x: 120, y: 230}, {x: 170, y: 230}, {x: 220, y: 230}],
    examples: [
      { char: "四", pinyin: "sì", meaning: "Empat" },
      { char: "西", pinyin: "xī", meaning: "Barat" },
      { char: "酉", pinyin: "yǒu", meaning: "Ayam (Zodiak)" }
    ]
  },
  {
    id: "shugou",
    index: 12,
    name: "竖钩",
    pinyin: "Shù Gōu",
    indoName: "Garis Tegak Berkait Kiri",
    category: "hook",
    pup: "chase",
    desc: "Tarik garis tegak lurus ke bawah, lalu di bagian bawah buat kaitan tajam mengarah ke kiri atas.",
    tips: "Tarik lurus ke bawah, tekan kuat di ujung bawah, lalu lecutkan kait ke kiri atas (45 derajat)!",
    path: "M 160 50 L 160 240 L 110 190",
    startPoint: { x: 160, y: 50 },
    endPoint: { x: 110, y: 190 },
    waypoints: [{x: 160, y: 50}, {x: 160, y: 145}, {x: 160, y: 240}, {x: 135, y: 215}, {x: 110, y: 190}],
    examples: [
      { char: "小", pinyin: "xiǎo", meaning: "Kecil" },
      { char: "了", pinyin: "le", meaning: "Sudah" },
      { char: "把", pinyin: "bǎ", meaning: "Genggam" }
    ]
  },
  {
    id: "shuzhe",
    index: 13,
    name: "竖折",
    pinyin: "Shù Zhé",
    indoName: "Garis Tegak Tekuk Kanan",
    category: "turning",
    pup: "rubble",
    desc: "Tarik garis tegak ke bawah, lalu belok siku ke arah kanan secara mendatar.",
    tips: "Turun ke bawah, berhenti di sudut siku, lalu jalan mendatar ke kanan.",
    path: "M 90 60 L 90 220 L 220 220",
    startPoint: { x: 90, y: 60 },
    endPoint: { x: 220, y: 220 },
    waypoints: [{x: 90, y: 60}, {x: 90, y: 140}, {x: 90, y: 220}, {x: 155, y: 220}, {x: 220, y: 220}],
    examples: [
      { char: "山", pinyin: "shān", meaning: "Gunung ⛰️" },
      { char: "发", pinyin: "fā", meaning: "Tumbuh / Kirim" },
      { char: "牙", pinyin: "yá", meaning: "Gigi 🦷" }
    ]
  },
  {
    id: "xiegou",
    index: 14,
    name: "斜钩",
    pinyin: "Xié Gōu",
    indoName: "Garis Miring Melengkung Berkait",
    category: "hook",
    pup: "chase",
    desc: "Tarik garis melengkung dari atas kiri ke kanan bawah, lalu lecutkan kait tajam ke atas.",
    tips: "Lengkungan melandai ke kanan bawah seperti pedang penyelamat Chase, kait mengarah lurus ke atas!",
    path: "M 90 60 Q 150 160 220 240 L 225 185",
    startPoint: { x: 90, y: 60 },
    endPoint: { x: 225, y: 185 },
    waypoints: [{x: 90, y: 60}, {x: 125, y: 110}, {x: 170, y: 175}, {x: 220, y: 240}, {x: 225, y: 185}],
    examples: [
      { char: "我", pinyin: "wǒ", meaning: "Saya / Aku" },
      { char: "成", pinyin: "chéng", meaning: "Menjadi / Sukses" },
      { char: "戏", pinyin: "xì", meaning: "Drama / Main" }
    ]
  },
  {
    id: "wangou",
    index: 15,
    name: "弯钩",
    pinyin: "Wān Gōu",
    indoName: "Garis Busur Melengkung Berkait",
    category: "hook",
    pup: "zuma",
    desc: "Tarik melengkung sedikit cembung ke kanan dari atas ke bawah, lalu buat kait ke kiri atas.",
    tips: "Garis sedikit melengkung lembut seperti punggung anak anjing, kait ke atas kiri.",
    path: "M 145 50 Q 185 145 150 240 L 115 205",
    startPoint: { x: 145, y: 50 },
    endPoint: { x: 115, y: 205 },
    waypoints: [{x: 145, y: 50}, {x: 165, y: 100}, {x: 170, y: 150}, {x: 150, y: 240}, {x: 115, y: 205}],
    examples: [
      { char: "狗", pinyin: "gǒu", meaning: "Anjing 🐶" },
      { char: "家", pinyin: "jiā", meaning: "Rumah / Keluarga 🏠" },
      { char: "象", pinyin: "xiàng", meaning: "Gajah 🐘" }
    ]
  },
  {
    id: "wogou",
    index: 16,
    name: "卧钩",
    pinyin: "Wò Gōu",
    indoName: "Garis Berbaring Berkait (Bentuk Hati)",
    category: "hook",
    pup: "skye",
    desc: "Tarik melengkung landai seperti dasar mangkuk dari kiri ke kanan, lalu lecutkan kait ke kiri atas.",
    tips: "Mulai dari kiri atas, landai ke bawah, meluncur ke kanan lalu kait mengarah ke titik tengah atas!",
    path: "M 70 120 Q 90 220 190 220 L 210 160",
    startPoint: { x: 70, y: 120 },
    endPoint: { x: 210, y: 160 },
    waypoints: [{x: 70, y: 120}, {x: 95, y: 175}, {x: 140, y: 220}, {x: 190, y: 220}, {x: 210, y: 160}],
    examples: [
      { char: "心", pinyin: "xīn", meaning: "Hati ❤️" },
      { char: "必", pinyin: "bì", meaning: "Pasti / Harus" },
      { char: "您", pinyin: "nín", meaning: "Anda (Sopan)" }
    ]
  },

  // --- KOLOM 2 ---
  {
    id: "piedian",
    index: 17,
    name: "撇点",
    pinyin: "Piě Diǎn",
    indoName: "Garis Miring Kiri lalu Titik Panjang",
    category: "turning",
    pup: "skye",
    desc: "Tarik meluncur ke kiri bawah (撇), lalu langsung belok miring ke kanan bawah (点).",
    tips: "Sangat umum pada huruf 女 (perempuan). Bentuk sudut runcing di bagian kiri!",
    path: "M 190 60 L 100 170 L 220 220",
    startPoint: { x: 190, y: 60 },
    endPoint: { x: 220, y: 220 },
    waypoints: [{x: 190, y: 60}, {x: 145, y: 115}, {x: 100, y: 170}, {x: 160, y: 195}, {x: 220, y: 220}],
    examples: [
      { char: "女", pinyin: "nǚ", meaning: "Perempuan / Wanita" },
      { char: "巡", pinyin: "xún", meaning: "Patroli (Paw Patrol! 🚔)" },
      { char: "巢", pinyin: "cháo", meaning: "Sarang Burung" }
    ]
  },
  {
    id: "piezhe",
    index: 18,
    name: "撇折",
    pinyin: "Piě Zhé",
    indoName: "Garis Miring Kiri lalu Mencongkel Naik",
    category: "turning",
    pup: "rocky",
    desc: "Tarik miring ke kiri bawah (撇), lalu belok mencongkel naik ke arah kanan atas (提).",
    tips: "Miring ke kiri bawah, tekuk tajam, lalu naikkan ke kanan atas.",
    path: "M 180 60 L 90 180 L 220 150",
    startPoint: { x: 180, y: 60 },
    endPoint: { x: 220, y: 150 },
    waypoints: [{x: 180, y: 60}, {x: 135, y: 120}, {x: 90, y: 180}, {x: 155, y: 165}, {x: 220, y: 150}],
    examples: [
      { char: "车", pinyin: "chē", meaning: "Mobil / Kendaraan 🚒" },
      { char: "去", pinyin: "qù", meaning: "Pergi" },
      { char: "红", pinyin: "hóng", meaning: "Merah (Marshall)" }
    ]
  },
  {
    id: "hengxiegou",
    index: 19,
    name: "横斜钩",
    pinyin: "Héng Xié Gōu",
    indoName: "Garis Datar lalu Miring Melengkung Kait",
    category: "complex",
    pup: "skye",
    desc: "Tarik mendatar ke kanan pendek, lalu miring melengkung ke kanan bawah, dan kait ke atas.",
    tips: "Khas pada huruf 飞 (terbang). Bayangkan Skye lepas landas ke udara!",
    path: "M 70 80 L 160 80 Q 210 160 230 220 L 235 170",
    startPoint: { x: 70, y: 80 },
    endPoint: { x: 235, y: 170 },
    waypoints: [{x: 70, y: 80}, {x: 160, y: 80}, {x: 195, y: 130}, {x: 230, y: 220}, {x: 235, y: 170}],
    examples: [
      { char: "飞", pinyin: "fēi", meaning: "Terbang ✈️" },
      { char: "气", pinyin: "qì", meaning: "Udara / Gas" },
      { char: "风", pinyin: "fēng", meaning: "Angin 💨" }
    ]
  },
  {
    id: "hengzheti",
    index: 20,
    name: "横折提",
    pinyin: "Héng Zhé Tí",
    indoName: "Garis Datar Tekuk Bawah lalu Congkel Naik",
    category: "complex",
    pup: "chase",
    desc: "Mendatar ke kanan, tekuk tegak ke bawah, lalu dari bawah langsung congkel naik ke kanan atas.",
    tips: "Bagian penting dari radikal bahasa 讠(bicara).",
    path: "M 80 80 L 170 80 L 140 210 L 230 150",
    startPoint: { x: 80, y: 80 },
    endPoint: { x: 230, y: 150 },
    waypoints: [{x: 80, y: 80}, {x: 170, y: 80}, {x: 155, y: 145}, {x: 140, y: 210}, {x: 185, y: 180}, {x: 230, y: 150}],
    examples: [
      { char: "认", pinyin: "rèn", meaning: "Mengenal / Tahu" },
      { char: "鸠", pinyin: "jiū", meaning: "Burung Merpati 🕊️" },
      { char: "颓", pinyin: "tuí", meaning: "Runtuh / Lemah" }
    ]
  },
  {
    id: "hengzhewan",
    index: 21,
    name: "横折弯",
    pinyin: "Héng Zhé Wān",
    indoName: "Garis Datar Tekuk lalu Melengkung Datar",
    category: "turning",
    pup: "zuma",
    desc: "Mendatar ke kanan, turun pendek ke bawah, lalu melengkung mendatar ke kanan.",
    tips: "Tiga segmen lembut: kanan -> bawah -> kanan melengkung.",
    path: "M 60 90 L 150 90 L 150 170 Q 150 210 190 210 L 240 210",
    startPoint: { x: 60, y: 90 },
    endPoint: { x: 240, y: 210 },
    waypoints: [{x: 60, y: 90}, {x: 150, y: 90}, {x: 150, y: 170}, {x: 170, y: 210}, {x: 240, y: 210}],
    examples: [
      { char: "设", pinyin: "shè", meaning: "Merancang / Menata" },
      { char: "朵", pinyin: "duǒ", meaning: "Kuntum Bunga 🌸" },
      { char: "船", pinyin: "chuán", meaning: "Kapal / Perahu ⛵" }
    ]
  },
  {
    id: "hengzhegou",
    index: 22,
    name: "横折钩",
    pinyin: "Héng Zhé Gōu",
    indoName: "Garis Datar Tekuk Bawah Berkait",
    category: "hook",
    pup: "chase",
    desc: "Tarik mendatar ke kanan, belok ke bawah, lalu di bagian bawah buat kait ke kiri atas.",
    tips: "Sangat sering digunakan! Huruf 月 (Bulan) dan 门 (Pintu) memakai guratan ini.",
    path: "M 70 70 L 210 70 L 210 230 L 160 190",
    startPoint: { x: 70, y: 70 },
    endPoint: { x: 160, y: 190 },
    waypoints: [{x: 70, y: 70}, {x: 210, y: 70}, {x: 210, y: 150}, {x: 210, y: 230}, {x: 160, y: 190}],
    examples: [
      { char: "月", pinyin: "yuè", meaning: "Bulan 🌙" },
      { char: "习", pinyin: "xí", meaning: "Belajar" },
      { char: "也", pinyin: "yě", meaning: "Juga" }
    ]
  },
  {
    id: "hengzhezhe",
    index: 23,
    name: "横折折",
    pinyin: "Héng Zhé Zhé",
    indoName: "Garis Datar Tekuk Dua Kali",
    category: "complex",
    pup: "rocky",
    desc: "Mendatar ke kanan, tekuk ke bawah, lalu tekuk mendatar ke kanan lagi.",
    tips: "Bentuk seperti tangga bertingkat, khas pada huruf 凹 (cekung).",
    path: "M 60 80 L 150 80 L 150 170 L 240 170",
    startPoint: { x: 60, y: 80 },
    endPoint: { x: 240, y: 170 },
    waypoints: [{x: 60, y: 80}, {x: 150, y: 80}, {x: 150, y: 170}, {x: 240, y: 170}],
    examples: [
      { char: "凹", pinyin: "āo", meaning: "Cekung / Berlubang" }
    ]
  },
  {
    id: "shuwangou",
    index: 24,
    name: "竖弯钩",
    pinyin: "Shù Wān Gōu",
    indoName: "Garis Tegak Melengkung Kait Atas",
    category: "hook",
    pup: "zuma",
    desc: "Tarik ke bawah, melengkung mendatar ke kanan seperti mangkuk, lalu lecutkan kait tegak ke atas.",
    tips: "Garis lembut melengkung di bawah, lalu kait tajam menghadap ke langit!",
    path: "M 100 60 L 100 190 Q 100 230 150 230 L 200 230 L 200 175",
    startPoint: { x: 100, y: 60 },
    endPoint: { x: 200, y: 175 },
    waypoints: [{x: 100, y: 60}, {x: 100, y: 190}, {x: 150, y: 230}, {x: 200, y: 230}, {x: 200, y: 175}],
    examples: [
      { char: "儿", pinyin: "ér", meaning: "Anak / Putra" },
      { char: "电", pinyin: "diàn", meaning: "Listrik ⚡" },
      { char: "巴", pinyin: "bā", meaning: "Menempel / Harap" }
    ]
  },
  {
    id: "shuzhepie",
    index: 25,
    name: "竖折撇",
    pinyin: "Shù Zhé Piě",
    indoName: "Garis Tegak Tekuk Datar lalu Meluncur Kiri",
    category: "complex",
    pup: "rocky",
    desc: "Tarik ke bawah pendek, tekuk mendatar ke kanan, lalu belok meluncur melengkung ke kiri bawah.",
    tips: "Turun -> ke kanan -> meluncur ke kiri bawah!",
    path: "M 130 60 L 130 140 L 210 140 Q 160 200 80 240",
    startPoint: { x: 130, y: 60 },
    endPoint: { x: 80, y: 240 },
    waypoints: [{x: 130, y: 60}, {x: 130, y: 140}, {x: 210, y: 140}, {x: 160, y: 190}, {x: 80, y: 240}],
    examples: [
      { char: "专", pinyin: "zhuān", meaning: "Spesial / Ahli" }
    ]
  },
  {
    id: "shuzhezhe",
    index: 26,
    name: "竖折折",
    pinyin: "Shù Zhé Zhé",
    indoName: "Garis Tegak Tekuk Dua Kali",
    category: "complex",
    pup: "rubble",
    desc: "Tarik ke bawah, tekuk mendatar ke kanan, lalu tekuk tegak lurus ke bawah lagi.",
    tips: "Bentuk pola zig-zag persegi seperti tangga konstruksi Rubble!",
    path: "M 100 60 L 100 150 L 190 150 L 190 240",
    startPoint: { x: 100, y: 60 },
    endPoint: { x: 190, y: 240 },
    waypoints: [{x: 100, y: 60}, {x: 100, y: 150}, {x: 190, y: 150}, {x: 190, y: 240}],
    examples: [
      { char: "鼎", pinyin: "dǐng", meaning: "Kuali Kuno Tiga Kaki 🏺" }
    ]
  },
  {
    id: "hengpiewangou",
    index: 27,
    name: "横撇弯钩",
    pinyin: "Héng Piě Wān Gōu",
    indoName: "Garis Datar Miring Busur Berkait",
    category: "complex",
    pup: "chase",
    desc: "Mendatar ke kanan, belok miring ke kiri bawah, lalu melengkung cembung ke kanan dan berkait.",
    tips: "Radikal telinga kiri 阝(阝pada 阳, 那).",
    path: "M 90 70 L 180 70 L 110 130 Q 190 180 140 235 L 100 205",
    startPoint: { x: 90, y: 70 },
    endPoint: { x: 100, y: 205 },
    waypoints: [{x: 90, y: 70}, {x: 180, y: 70}, {x: 110, y: 130}, {x: 180, y: 180}, {x: 140, y: 235}, {x: 100, y: 205}],
    examples: [
      { char: "阳", pinyin: "yáng", meaning: "Matahari / Terang ☀️" },
      { char: "那", pinyin: "nà", meaning: "Itu / Di Sana" }
    ]
  },
  {
    id: "hengzhewangou",
    index: 28,
    name: "横折弯钩",
    pinyin: "Héng Zhé Wān Gōu",
    indoName: "Garis Datar Tekuk Melengkung Berkait",
    category: "complex",
    pup: "skye",
    desc: "Mendatar ke kanan, tekuk ke bawah, melengkung mendatar ke kanan bawah lalu berkait ke atas.",
    tips: "Garis utama pada angka 九 (sembilan) dan huruf 乙.",
    path: "M 70 80 L 160 80 L 140 160 Q 140 230 200 230 L 220 230 L 220 180",
    startPoint: { x: 70, y: 80 },
    endPoint: { x: 220, y: 180 },
    waypoints: [{x: 70, y: 80}, {x: 160, y: 80}, {x: 140, y: 160}, {x: 160, y: 230}, {x: 220, y: 230}, {x: 220, y: 180}],
    examples: [
      { char: "九", pinyin: "jiǔ", meaning: "Sembilan 9️⃣" },
      { char: "乙", pinyin: "yǐ", meaning: "Kedua (Bintang)" },
      { char: "吃", pinyin: "chī", meaning: "Makan 🍖" }
    ]
  },
  {
    id: "hengzhezhepie",
    index: 29,
    name: "横折折撇",
    pinyin: "Héng Zhé Zhé Piě",
    indoName: "Garis Datar Tekuk Dua Kali lalu Meluncur Kiri",
    category: "complex",
    pup: "rocky",
    desc: "Mendatar ke kanan, tekuk ke bawah, tekuk mendatar pendek, lalu meluncur ke kiri bawah (撇).",
    tips: "Huruf 及 dan radikal jalan 辶 pada 建 & 边.",
    path: "M 80 80 L 170 80 L 140 140 L 210 140 Q 150 200 70 240",
    startPoint: { x: 80, y: 80 },
    endPoint: { x: 70, y: 240 },
    waypoints: [{x: 80, y: 80}, {x: 170, y: 80}, {x: 140, y: 140}, {x: 210, y: 140}, {x: 140, y: 190}, {x: 70, y: 240}],
    examples: [
      { char: "及", pinyin: "jí", meaning: "Serta / Mencapai" },
      { char: "建", pinyin: "jiàn", meaning: "Membangun 🏗️" },
      { char: "边", pinyin: "biān", meaning: "Sisi / Tepi" }
    ]
  },
  {
    id: "hengzhezhezhe",
    index: 30,
    name: "横折折折",
    pinyin: "Héng Zhé Zhé Zhé",
    indoName: "Garis Datar Tekuk Tiga Kali",
    category: "complex",
    pup: "rubble",
    desc: "Mendatar ke kanan, turun ke bawah, mendatar lagi ke kanan, lalu turun ke bawah lagi.",
    tips: "Seperti tangga tiga lekukan, khas pada huruf 凸 (cembung).",
    path: "M 60 70 L 130 70 L 130 140 L 200 140 L 200 230",
    startPoint: { x: 60, y: 70 },
    endPoint: { x: 200, y: 230 },
    waypoints: [{x: 60, y: 70}, {x: 130, y: 70}, {x: 130, y: 140}, {x: 200, y: 140}, {x: 200, y: 230}],
    examples: [
      { char: "凸", pinyin: "tū", meaning: "Cembung / Menonjol" }
    ]
  },
  {
    id: "shuzhezhegou",
    index: 31,
    name: "竖折折钩",
    pinyin: "Shù Zhé Zhé Gōu",
    indoName: "Garis Tegak Tekuk Dua Kali Berkait",
    category: "complex",
    pup: "chase",
    desc: "Tarik ke bawah, belok mendatar ke kanan, belok miring ke kiri bawah, lalu buat kait ke kiri atas.",
    tips: "Guratan utama pada huruf 马 (Kuda 🐴), 写 (Menulis), dan 号 (Nomor).",
    path: "M 100 50 L 100 120 L 190 120 L 160 230 L 100 200",
    startPoint: { x: 100, y: 50 },
    endPoint: { x: 100, y: 200 },
    waypoints: [{x: 100, y: 50}, {x: 100, y: 120}, {x: 190, y: 120}, {x: 160, y: 230}, {x: 100, y: 200}],
    examples: [
      { char: "马", pinyin: "mǎ", meaning: "Kuda 🐎" },
      { char: "写", pinyin: "xiě", meaning: "Menulis ✍️" },
      { char: "号", pinyin: "hào", meaning: "Nomor / Tanda" }
    ]
  },
  {
    id: "hengzhezhezhezhegou",
    index: 32,
    name: "横折折折钩",
    pinyin: "Héng Zhé Zhé Zhé Gōu",
    indoName: "Garis Datar Tekuk Tiga Kali Berkait",
    category: "complex",
    pup: "marshall",
    desc: "Mendatar ke kanan, turun, mendatar pendek, turun miring, lalu lecutkan kait tajam ke kiri atas.",
    tips: "Guratan terpanjang dan paling menantang! Ada pada huruf 奶 (Susu / Nenek) dan 扬.",
    path: "M 70 70 L 160 70 L 130 120 L 190 120 L 160 230 L 110 195",
    startPoint: { x: 70, y: 70 },
    endPoint: { x: 110, y: 195 },
    waypoints: [{x: 70, y: 70}, {x: 160, y: 70}, {x: 130, y: 120}, {x: 190, y: 120}, {x: 160, y: 230}, {x: 110, y: 195}],
    examples: [
      { char: "奶", pinyin: "nǎi", meaning: "Susu / Nenek 🥛" },
      { char: "扬", pinyin: "yáng", meaning: "Mengangkat / Berkibar" }
    ]
  }
];

// Badge Achievement levels
const BADGES = [
  { id: "cadet", title: "Kadet Menulis Paw", icon: "⭐", minStars: 5, desc: "Kumpulkan 5 bintang latihan!" },
  { id: "chase_police", title: "Lencana Detektif Chase", icon: "🛡️", minStars: 15, desc: "Kuasai guratan kait yang tajam!" },
  { id: "skye_wings", title: "Sayap Emas Skye", icon: "🦅", minStars: 30, desc: "Kuasai guratan melengkung yang halus!" },
  { id: "rubble_wrench", title: "Kunci Emas Rubble", icon: "🔧", minStars: 50, desc: "Fondasi guratan lurusmu sangat kokoh!" },
  { id: "marshall_flame", title: "Lencana Keberanian Marshall", icon: "🔥", minStars: 70, desc: "Semangatmu tak pernah padam!" },
  { id: "paw_master", title: "Master Guratan Ryder", icon: "👑", minStars: 96, desc: "Luar biasa! 32 Guratan Bintang Tiga Sempurna!" }
];

window.STROKES_DATA = STROKES_DATA;
window.PUP_PROFILES = PUP_PROFILES;
window.BADGES = BADGES;
