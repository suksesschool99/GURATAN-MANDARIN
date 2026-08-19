/**
 * PAW PATROL - DATABASE KARAKTER CONTOH LENGKAP (HANZI CHARACTERS)
 * Karakter pilihan yang mudah dipelajari anak dari daftar contoh di PDF
 */

const CHARACTERS_DATA = [
  {
    char: "一",
    pinyin: "yī",
    meaning: "Satu (1)",
    pup: "rubble",
    strokesCount: 1,
    strokeNames: ["横 (Héng)"],
    paths: ["M 40 150 L 260 150"],
    desc: "Karakter paling dasar! Cukup satu goresan mendatar dari kiri ke kanan."
  },
  {
    char: "二",
    pinyin: "èr",
    meaning: "Dua (2)",
    pup: "rubble",
    strokesCount: 2,
    strokeNames: ["横 (Héng Pendek)", "横 (Héng Panjang)"],
    paths: ["M 70 100 L 230 100", "M 40 200 L 260 200"],
    desc: "Dua goresan mendatar, yang atas lebih pendek dan yang bawah lebih panjang."
  },
  {
    char: "三",
    pinyin: "sān",
    meaning: "Tiga (3)",
    pup: "rubble",
    strokesCount: 3,
    strokeNames: ["横 (Héng Atas)", "横 (Héng Tengah)", "横 (Héng Bawah)"],
    paths: ["M 60 80 L 240 80", "M 80 150 L 220 150", "M 40 220 L 260 220"],
    desc: "Tiga garis mendatar: atas sedang, tengah paling pendek, bawah paling panjang."
  },
  {
    char: "十",
    pinyin: "shí",
    meaning: "Sepuluh (10)",
    pup: "marshall",
    strokesCount: 2,
    strokeNames: ["横 (Héng)", "竖 (Shù)"],
    paths: ["M 40 150 L 260 150", "M 150 40 L 150 260"],
    desc: "Goresan mendatar dulu (横), baru goresan tegak memotong di tengah (竖)."
  },
  {
    char: "人",
    pinyin: "rén",
    meaning: "Orang / Manusia",
    pup: "skye",
    strokesCount: 2,
    strokeNames: ["撇 (Piě)", "捺 (Nà)"],
    paths: ["M 150 40 Q 130 150 60 260", "M 130 120 Q 180 200 250 260"],
    desc: "Seperti orang yang sedang melangkah: garis miring kiri (撇) lalu miring kanan (捺)."
  },
  {
    char: "八",
    pinyin: "bā",
    meaning: "Delapan (8)",
    pup: "skye",
    strokesCount: 2,
    strokeNames: ["撇 (Piě)", "捺 (Nà)"],
    paths: ["M 120 70 Q 100 160 50 240", "M 180 70 Q 200 160 250 240"],
    desc: "Mirip karakter 人 tetapi kedua kakinya tidak saling bersentuhan di atas."
  },
  {
    char: "口",
    pinyin: "kǒu",
    meaning: "Mulut / Pintu Masuk",
    pup: "rubble",
    strokesCount: 3,
    strokeNames: ["竖 (Shù)", "横折 (Héng Zhé)", "横 (Héng)"],
    paths: ["M 70 70 L 70 230", "M 70 70 L 230 70 L 230 230", "M 70 230 L 230 230"],
    desc: "Kotak mulut: 1. Garis tegak kiri, 2. Garis siku atas-kanan, 3. Garis penutup bawah."
  },
  {
    char: "日",
    pinyin: "rì",
    meaning: "Matahari / Hari",
    pup: "chase",
    strokesCount: 4,
    strokeNames: ["竖", "横折", "横", "横"],
    paths: ["M 75 50 L 75 250", "M 75 50 L 225 50 L 225 250", "M 75 150 L 225 150", "M 75 250 L 225 250"],
    desc: "Bentuk matahari persegi panjang dengan garis horizon di tengahnya."
  },
  {
    char: "山",
    pinyin: "shān",
    meaning: "Gunung",
    pup: "rubble",
    strokesCount: 3,
    strokeNames: ["竖 (Shù Tengah)", "竖折 (Shù Zhé)", "竖 (Shù Kanan)"],
    paths: ["M 150 40 L 150 250", "M 60 110 L 60 250 L 240 250", "M 240 110 L 240 250"],
    desc: "Tiga puncak gunung! Puncak tengah paling tinggi, dasar dihubungkan dengan 竖折."
  },
  {
    char: "小",
    pinyin: "xiǎo",
    meaning: "Kecil",
    pup: "chase",
    strokesCount: 3,
    strokeNames: ["竖钩 (Shù Gōu)", "点 (Diǎn Kiri)", "捺/点 (Diǎn Kanan)"],
    paths: ["M 150 40 L 150 240 L 100 200", "M 100 120 Q 80 160 50 190", "M 200 120 Q 220 160 250 190"],
    desc: "Tegak berkait di tengah, diapit dua titik sayap kecil di kiri dan kanan."
  },
  {
    char: "心",
    pinyin: "xīn",
    meaning: "Hati / Jantung ❤️",
    pup: "skye",
    strokesCount: 4,
    strokeNames: ["点 (Diǎn Kiri)", "卧钩 (Wò Gōu)", "点 (Diǎn Tengah)", "点 (Diǎn Kanan)"],
    paths: ["M 80 130 Q 60 170 50 200", "M 70 140 Q 110 250 210 240 L 225 180", "M 140 110 Q 150 140 160 170", "M 220 90 Q 235 125 250 160"],
    desc: "Bentuk hati yang manis! Goresan berbaring 卧钩 di tengah dihiasi tiga titik cinta."
  },
  {
    char: "女",
    pinyin: "nǚ",
    meaning: "Perempuan / Wanita",
    pup: "skye",
    strokesCount: 3,
    strokeNames: ["撇点 (Piě Diǎn)", "撇 (Piě)", "横 (Héng)"],
    paths: ["M 160 40 L 80 150 L 230 200", "M 210 80 Q 160 180 50 250", "M 30 150 L 270 150"],
    desc: "Anggun dan lincah seperti Skye! Dimulai dengan 撇点, disilang 撇, lalu garis datar 横."
  },
  {
    char: "车",
    pinyin: "chē",
    meaning: "Mobil / Kendaraan 🚒",
    pup: "marshall",
    strokesCount: 4,
    strokeNames: ["横", "撇折", "横", "竖"],
    paths: ["M 60 70 L 240 70", "M 170 70 L 90 170 L 230 170", "M 40 210 L 260 210", "M 150 40 L 150 270"],
    desc: "Mobil pemadam Marshall! Kerangka roda dengan poros tengah yang kokoh."
  },
  {
    char: "马",
    pinyin: "mǎ",
    meaning: "Kuda 🐎",
    pup: "chase",
    strokesCount: 3,
    strokeNames: ["横折", "竖折折钩", "横"],
    paths: ["M 80 50 L 190 50 L 190 120", "M 100 120 L 100 170 L 220 170 L 190 250 L 140 225", "M 50 260 L 250 260"],
    desc: "Kuda lincah! Memiliki guratan unik 竖折折钩 yang membentuk badan kuda."
  }
];

window.CHARACTERS_DATA = CHARACTERS_DATA;
