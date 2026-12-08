/* =========================================================
   DATA DUNIA: wilayah, stage, monster, musuh unik, kartu rekan,
   toko, oleh-oleh, misi, achievement.
   Untuk membuka wilayah baru: isi "stages" wilayahnya dan ubah open:true.
   ========================================================= */
(function () {
  const W = window.WORLD = {};

  /* ---------- MONSTER BIASA & BOS ----------
     hits = kira-kira berapa jawaban benar untuk mengalahkannya (diatur ulang di battle)
     art  = nama gambar di js/art.js */
  W.monsters = {
    persik:  { name: 'Persik Nakal', art: 'peach', region: 1, atk: 12,
      taunts: [['もも は あまい よ〜！', 'Persik itu manis lho~!'], ['つかまえて みて！', 'Coba tangkap aku!'], ['べーっだ！', 'Weeek!']] },
    onikecil:{ name: 'Oni Kecil', art: 'oni', region: 1, atk: 14,
      taunts: [['おれ は つよい ぞ！', 'Aku ini kuat tahu!'], ['まめ は きらい！', 'Aku benci kacang setsubun!'], ['かかって こい！', 'Maju sini!']] },
    kappa:   { name: 'Kappa', art: 'kappa', region: 1, atk: 14,
      taunts: [['きゅうり ちょうだい！', 'Minta timunnya dong!'], ['かわ で あそぼう！', 'Ayo main di sungai!'], ['おさら が かわく〜', 'Piring kepalaku kering~']] },
    ura:     { name: 'Ura', art: 'ura', region: 1, atk: 20, boss: true,
      taunts: [['わし が ウラ だ！', 'Akulah Ura!'], ['ここ は とおさん！', 'Kau tak boleh lewat sini!'], ['きびだんご なんか こわく ない！', 'Aku tak takut kibidango!']] },
    kuyami:  { name: 'Hantu Penyesalan', art: 'ghost', region: 0, atk: 10,
      taunts: [['また まちがえる？', 'Mau salah lagi?'], ['おぼえて いる？', 'Masih ingat?'], ['うらめしや〜', 'Huuu… dendam~']] }
  };

  /* ---------- MUSUH UNIK (Tahap 1: 3 musuh) ---------- */
  W.uniques = {
    mager: { name: 'Raja Mager', art: 'mager', atk: 12, ability: 'Bantal raksasa: waktu menjawab jadi setengah!',
      taunts: [['もう ねよう よ〜', 'Udah, tidur aja yuk~'], ['べんきょう は あした で いい よ', 'Belajarnya besok aja~'], ['ふとん が よんで いる…', 'Kasur memanggilmu…']] },
    slime: { name: 'Slime Notifikasi', art: 'slime', atk: 12, ability: 'Pop-up menutupi soal. Tepuk dulu untuk menutupnya!',
      taunts: [['つうち が きた よ！', 'Ada notifikasi masuk!'], ['スマホ を みて！', 'Lihat HP-mu dong!'], ['あと すこし だけ…', 'Sebentar aja kok…']] },
    daruma: { name: 'Daruma Keras Kepala', art: 'daruma', atk: 13, ability: 'Bangkit lagi sampai soal yang dulu kamu salah dijawab benar!',
      taunts: [['なんど でも おきる！', 'Aku bangkit berkali-kali!'], ['ななころび やおき！', 'Jatuh 7 kali, bangun 8 kali!'], ['まえ の まちがい、おぼえて る？', 'Ingat kesalahanmu dulu?']] }
  };

  /* ---------- WILAYAH & STAGE ---------- */
  W.regions = [
    { id: 1, name: 'Okayama', sub: 'Negeri Momotaro', open: true, color: '#ff8a7a', week: 1,
      monsters: ['persik', 'onikecil', 'kappa'], boss: 'ura',
      stages: [
        { id: '1-1', place: 'Okayama', day: 1, scene: 'castle', sky: ['#7fd3e6', '#fff1d6'],
          story: 'Kota Momotaro. Kastil hitam "Kastil Gagak" dan taman Kōrakuen menyambutmu di awal perjalanan. Tapi persik-persik di kebun mendadak hidup dan kabur!',
          souvenir: { id: 'kibidango', name: 'Kibi Dango', desc: 'Kue mochi manis khas Okayama, bekal Momotaro.' } },
        { id: '1-2', place: 'Niwase', day: 2, scene: 'canal', sky: ['#9ad7c9', '#f8f4e3'],
          story: 'Desa tenang dengan kanal-kanal tua dan bekas kastil Niwase. Airnya bening… dan ada yang mengintip dari balik rumput air.',
          souvenir: { id: 'niwase', name: 'Perahu Kertas Kanal', desc: 'Kenang-kenangan dari kanal tua Niwase.' } },
        { id: '1-3', place: 'Kurashiki', day: 3, scene: 'canal', sky: ['#a9c9f5', '#fff3e0'],
          story: 'Kawasan Bikan: gudang dinding putih-hitam berjajar di tepi kanal berpohon dedalu. Kurashiki juga terkenal sebagai kota denim.',
          souvenir: { id: 'denim', name: 'Dompet Denim Kurashiki', desc: 'Denim biru dari kota tekstil Kurashiki.' } },
        { id: '1-4', place: 'Tamashima', day: 4, scene: 'port', sky: ['#8ec5ff', '#fde9d9'],
          story: 'Kota pelabuhan lama dengan rumah saudagar. Di atas bukit berdiri kuil Entsū-ji, tempat biksu Ryōkan dulu berlatih.',
          souvenir: { id: 'entsuji', name: 'Jimat Kuil Bukit', desc: 'Omamori untuk semangat belajar.' } },
        { id: '1-5', place: 'Konko', day: 5, scene: 'night', sky: ['#28306b', '#7d6bb0'],
          story: 'Kota sunyi di Asakuchi. Langitnya jernih — di gunung dekat sini ada observatorium bintang. Saat yang pas untuk membuat permohonan…',
          souvenir: { id: 'hoshi', name: 'Kartu Peta Bintang', desc: 'Peta rasi bintang langit Asakuchi.' } },
        { id: '1-6', place: 'Kasaoka', day: 6, scene: 'beach', sky: ['#7fd6f0', '#fff6d8'],
          story: 'Pantai tempat kepiting tapal kuda (kabutogani), "fosil hidup", bertelur. Perut lapar? Ramen kaldu ayam Kasaoka menunggu.',
          souvenir: { id: 'kabutogani', name: 'Boneka Kabutogani', desc: 'Kepiting tapal kuda, makhluk purba dari laut Kasaoka.' } },
        { id: '1-7', place: 'Fukuyama', day: 7, boss: true, scene: 'castle', sky: ['#ff9f7a', '#ffe3c2'],
          story: 'Kota mawar dengan kastil tepat di depan stasiun. Ura, oni legendaris dari kisah Kibitsuhiko, menghadang gerbang menuju Hiroshima!',
          souvenir: { id: 'mawar', name: 'Mawar Fukuyama', desc: 'Kota ini menanam ribuan mawar. Bukti kamu mengalahkan Ura!' } }
      ] },
    { id: 2, name: 'Hiroshima', sub: 'Lautan Okonomiyaki', open: false, color: '#f2b134', week: 2,
      monsterNames: ['Bakeneko', 'Tanuki Sake', 'Lemon Pemarah'], bossName: 'Raja Okonomiyaki',
      places: ['Matsunaga', 'Onomichi', 'Mihara', 'Hongo', 'Shiraichi', 'Saijo', 'Hiroshima'] },
    { id: 3, name: 'Miyajima', sub: 'Gerbang di Atas Laut', open: false, color: '#e0533d', week: 3,
      monsterNames: ['Rusa Pencuri', 'Momiji Hidup', 'Ular Putih'], bossName: 'Tengu Gunung Misen',
      places: ['Miyajimaguchi', 'Miyajima', 'Otake', 'Iwakuni', 'Yanai', 'Hikari', 'Tokuyama'] },
    { id: 4, name: 'Yamaguchi', sub: 'Selat Fugu', open: false, color: '#6a8cff', week: 4,
      monsterNames: ['Rubah Putih', 'Hantu Lentera', 'Fugu'], bossName: 'Fugu Raksasa',
      places: ['Hofu', 'Yamaguchi', 'Shin-Yamaguchi', 'Ube', 'Onoda', 'Chofu', 'Shimonoseki'] },
    { id: 5, name: 'Kitakyushu', sub: 'Kota Baja', open: false, color: '#8a94a6', week: 5,
      monsterNames: ['Pisang Berandal', 'Robot Besi', 'Hantu Terowongan'], bossName: 'Golem Baja',
      places: ['Mojiko', 'Moji', 'Kokura', 'Tobata', 'Yahata', 'Kurosaki', 'Orio'] },
    { id: 6, name: 'Fukuoka', sub: 'Akhir Perjalanan', open: false, color: '#d94f8a', week: 6,
      monsterNames: ['Hantu Ramen', 'Mentaiko Api', 'Ittan-momen'], bossName: 'Naga Hakata',
      places: ['Akama', 'Togo', 'Fukuma', 'Koga', 'Kashii', 'Hakata', 'Tenjin'] }
  ];

  /* ---------- KARTU REKAN (gacha) ----------
     power: atk (% serangan), crit (% kritikal), hp (+HP), heal (HP per jawaban benar),
            time (+detik), coin (% koin), exp (% EXP), skill (+pakai skill), shield (tahan salah) */
  W.cards = [
    { id: 'c_dango', name: 'Dango Kecil', rar: 'N', glyph: '団', col: '#f7a8b8', power: { exp: 5 }, desc: 'EXP +5%' },
    { id: 'c_inu', name: 'Anjing Desa', rar: 'N', glyph: '犬', col: '#d9a066', power: { hp: 10 }, desc: 'HP +10' },
    { id: 'c_saru', name: 'Monyet Iseng', rar: 'N', glyph: '猿', col: '#c98b5a', power: { crit: 2 }, desc: 'Kritikal +2%' },
    { id: 'c_kiji', name: 'Burung Pegar', rar: 'N', glyph: '雉', col: '#6fbf73', power: { atk: 4 }, desc: 'Serangan +4%' },
    { id: 'c_neko', name: 'Kucing Stasiun', rar: 'N', glyph: '猫', col: '#f2c14e', power: { coin: 5 }, desc: 'Koin +5%' },
    { id: 'c_tanuki', name: 'Tanuki Tidur', rar: 'N', glyph: '狸', col: '#9c7b5b', power: { time: 3 }, desc: 'Waktu +3 detik' },
    { id: 'c_kanal', name: 'Penjaga Kanal', rar: 'R', glyph: '河', col: '#4fb3bf', power: { hp: 25 }, desc: 'HP +25' },
    { id: 'c_denim', name: 'Ninja Denim', rar: 'R', glyph: '忍', col: '#3d5a98', power: { crit: 5 }, desc: 'Kritikal +5%' },
    { id: 'c_biksu', name: 'Biksu Muda', rar: 'R', glyph: '僧', col: '#e07a3f', power: { heal: 3 }, desc: 'Pulih 3 HP tiap jawaban benar' },
    { id: 'c_kani', name: 'Kepiting Purba', rar: 'R', glyph: '蟹', col: '#7a6f9b', power: { shield: 1 }, desc: 'Tahan 1 serangan per battle' },
    { id: 'c_kiji2', name: 'Pegar Pemberani', rar: 'R', glyph: '翼', col: '#3c9d5d', power: { atk: 10 }, desc: 'Serangan +10%' },
    { id: 'c_momo', name: 'Momotaro Pengembara', rar: 'SR', glyph: '桃', col: '#ff7b8a', power: { atk: 15, crit: 5 }, desc: 'Serangan +15%, Kritikal +5%' },
    { id: 'c_bara', name: 'Putri Mawar', rar: 'SR', glyph: '薔', col: '#d94f6a', power: { hp: 40, heal: 4 }, desc: 'HP +40, pulih 4 HP tiap benar' },
    { id: 'c_hoshi', name: 'Astronom Konko', rar: 'SR', glyph: '星', col: '#5a64c8', power: { time: 8, skill: 1 }, desc: 'Waktu +8 detik, skill +1' },
    { id: 'c_kibitsu', name: 'Kibitsuhiko', rar: 'SSR', glyph: '勇', col: '#ffb000', power: { atk: 25, crit: 10 }, desc: 'Serangan +25%, Kritikal +10%' },
    { id: 'c_megami', name: 'Dewi Persik', rar: 'SSR', glyph: '神', col: '#ff5fa2', power: { skill: 1, heal: 5, coin: 20 }, desc: 'Skill +1, pulih 5 HP, koin +20%' }
  ];
  W.rarity = { N: { rate: 60, color: '#9aa4b2', mult: 1 }, R: { rate: 28, color: '#3aa0ff', mult: 1 },
    SR: { rate: 10, color: '#b35cff', mult: 1 }, SSR: { rate: 2, color: '#ffb000', mult: 1 } };
  W.gachaCost = { one: 100, ten: 900 };

  /* ---------- TOKO ---------- */
  W.shop = {
    weapons: [
      { id: 'w_stick', name: 'Tongkat Kayu', price: 0, atk: 0, col: '#a0743b', desc: 'Tongkat pengembara biasa.' },
      { id: 'w_bamboo', name: 'Pedang Bambu', price: 300, atk: 8, col: '#7bb661', desc: 'Serangan +8' },
      { id: 'w_fan', name: 'Kipas Besi', price: 800, atk: 16, col: '#5b6b7f', desc: 'Serangan +16' },
      { id: 'w_moon', name: 'Katana Bulan', price: 2000, atk: 28, col: '#cfe3ff', desc: 'Serangan +28' }
    ],
    costumes: [
      { id: 'k_travel', name: 'Baju Pengembara', price: 0, hp: 0, crit: 0, time: 0, main: '#2f6f8f', trim: '#ffd23f', desc: 'Pakaian awal.' },
      { id: 'k_happi', name: 'Happi Festival', price: 300, hp: 20, crit: 0, time: 0, main: '#e0533d', trim: '#ffffff', desc: 'HP +20' },
      { id: 'k_denim', name: 'Jaket Denim', price: 600, hp: 0, crit: 5, time: 0, main: '#34558b', trim: '#e6c07b', desc: 'Kritikal +5%' },
      { id: 'k_yukata', name: 'Yukata Malam', price: 1500, hp: 40, crit: 0, time: 3, main: '#4b3f8c', trim: '#ff9ec7', desc: 'HP +40, waktu +3 detik' }
    ],
    items: [
      { id: 'onigiri', name: 'Onigiri', price: 50, desc: 'Pulihkan 40 HP saat battle.' },
      { id: 'ocha', name: 'Teh Hijau', price: 80, desc: 'Isi ulang semua skill +1 saat battle.' },
      { id: 'omamori', name: 'Omamori Streak', price: 200, desc: 'Menjaga streak kalau bolos 1 hari (otomatis).' },
      { id: 'ticket', name: 'Tiket Gacha', price: 120, desc: 'Satu tarikan gacha gratis.' }
    ]
  };

  /* ---------- MISI HARIAN ---------- */
  W.missions = [
    { id: 'answer10', name: 'Jawab 10 soal (target harian)', goal: 10, reward: 60 },
    { id: 'correct8', name: 'Jawab benar 8 soal', goal: 8, reward: 40 },
    { id: 'combo5', name: 'Dapatkan combo 5', goal: 5, reward: 40 },
    { id: 'defeat3', name: 'Kalahkan 3 monster', goal: 3, reward: 40 },
    { id: 'scroll1', name: 'Baca 1 gulungan jurus', goal: 1, reward: 20 },
    { id: 'revenge1', name: 'Balas dendam 1 soal di dungeon', goal: 1, reward: 40 }
  ];
  W.missionBonus = 80;

  /* hadiah login 7 hari (berulang) */
  W.loginRewards = [
    { coins: 50 }, { item: 'onigiri', n: 2 }, { coins: 80 }, { item: 'ocha', n: 1 },
    { coins: 120 }, { item: 'omamori', n: 1 }, { item: 'ticket', n: 2 }
  ];

  /* ---------- ACHIEVEMENT ---------- */
  W.achievements = [
    { id: 'first_win', name: 'Langkah Pertama', desc: 'Menang battle pertama', reward: 50 },
    { id: 'lv5', name: 'Pengembara Muda', desc: 'Capai level 5', reward: 100 },
    { id: 'lv10', name: 'Pengembara Tangguh', desc: 'Capai level 10', reward: 200 },
    { id: 'combo10', name: 'Rantai Jurus', desc: 'Combo 10', reward: 100 },
    { id: 'stars3', name: 'Sempurna!', desc: 'Dapat 3 bintang di satu stage', reward: 60 },
    { id: 'boss_ura', name: 'Penakluk Ura', desc: 'Kalahkan bos Ura', reward: 300 },
    { id: 'streak3', name: 'Rajin 3 Hari', desc: 'Streak 3 hari', reward: 80 },
    { id: 'streak7', name: 'Seminggu Penuh', desc: 'Streak 7 hari', reward: 200 },
    { id: 'gacha1', name: 'Rekan Pertama', desc: 'Tarik gacha pertama kali', reward: 30 },
    { id: 'sr1', name: 'Rekan Langka', desc: 'Dapat kartu SR atau SSR', reward: 100 },
    { id: 'evolve1', name: 'Evolusi!', desc: 'Evolusikan satu kartu', reward: 150 },
    { id: 'revenge10', name: 'Dendam Terbalas', desc: 'Balas 10 soal di dungeon', reward: 150 },
    { id: 'unique3', name: 'Pemburu Aneh', desc: 'Kalahkan 3 jenis musuh unik', reward: 150 },
    { id: 'q100', name: 'Seratus Jawaban', desc: 'Jawab 100 soal', reward: 150 },
    { id: 'souvenir7', name: 'Kolektor Okayama', desc: 'Kumpulkan 7 oleh-oleh wilayah 1', reward: 200 }
  ];

  /* event acak di jalan */
  W.events = [
    { id: 'chest', name: 'Peti Harta', text: 'Ada peti tua di pinggir jalan. Kamu membukanya…' },
    { id: 'jizo', name: 'Patung Jizo', text: 'Patung Jizo kecil tersenyum padamu. Kamu berdoa sebentar. Serangan +20% di stage ini!' },
    { id: 'onsen', name: 'Onsen Kaki', text: 'Kamu merendam kaki di onsen umum. Badan segar! HP maksimal +30 di stage ini.' },
    { id: 'merchant', name: 'Pedagang Keliling', text: 'Pedagang keliling menawarkan Onigiri setengah harga (25 koin).' },
    { id: 'cat', name: 'Kucing Liar', text: 'Seekor kucing mengikutimu dan menjatuhkan koin dari mulutnya!' }
  ];
})();
