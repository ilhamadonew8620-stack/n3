/* =========================================================
   MATERI MINGGU 1 — 日本語総まとめ N3 文法, 第1週「がんばらなくちゃ！」
   Sumber: buku hlm. 13–28 + kunci jawaban (れんしゅう di hari berikutnya,
   実戦問題 di 別冊 hlm. 1).
   Semua soal, pilihan, dan kunci jawaban disalin dari buku.
   Penjelasan bahasa Indonesia ditulis berdasarkan catatan buku.

   Cara menulis furigana:  {漢字|かんじ}
   Cara menambah materi minggu lain: salin file ini menjadi week2.js,
   ganti isinya, lalu tambahkan <script src="js/data/week2.js"> di index.html.
   ========================================================= */
(function () {
  const C = window.N3 = window.N3 || { lessons: {}, patterns: {}, questions: [], passages: {} };

  /* ---------- GULUNGAN JURUS (pola tiap hari) ---------- */
  const lessons = [
    {
      day: 1, week: 1, title: 'ぼくにもやらせて', titleId: 'Biarkan aku juga melakukannya', pages: 'hlm. 14–15',
      patterns: [
        { id: 'd1p1', head: '{書|か}かれている', name: 'Pasif untuk fakta',
          arti: 'Bentuk pasif (受身形) dipakai untuk menyampaikan fakta tanpa menyebut siapa pelakunya.',
          sambung: 'Vれる〈{受身形|うけみけい}〉  →  {書|か}く → {書|か}かれる',
          ex: 'この{本|ほん}には、くわしい{説明|せつめい}は{書|か}かれていません。', exId: 'Di buku ini tidak tertulis penjelasan yang rinci.' },
        { id: 'd1p2', head: '{赤|あか}ちゃんに{泣|な}かれた', name: 'Pasif "kena susah"',
          arti: 'Pasif untuk menunjukkan kita jadi susah/terganggu karena perbuatan orang lain atau kejadian.',
          sambung: '(Nに) Vれる   ・ sering: Vれてしまった',
          ex: '{雨|あめ}に{降|ふ}られて、{服|ふく}がぬれてしまった。', exId: 'Kehujanan, bajuku jadi basah.' },
        { id: 'd1p3', head: '{早|はや}く{帰|かえ}らせてください', name: 'Minta izin (kausatif)',
          arti: 'Meminta izin kepada lawan bicara untuk tindakan diri sendiri: "Izinkan saya ~".',
          sambung: 'V(さ)せて ＋ ください / もらえますか / もらえませんか',
          ex: 'ちょっと{気分|きぶん}が{悪|わる}いので、{早|はや}く{帰|かえ}らせてください。', exId: 'Saya agak tidak enak badan, izinkan saya pulang lebih awal.' }
      ]
    },
    {
      day: 2, week: 1, title: 'そこに{置|お}いといて', titleId: 'Taruh saja di situ', pages: 'hlm. 16–17',
      patterns: [
        { id: 'd2p1', head: 'もう{寝|ね}ないと', name: 'Harus ~ (singkat)',
          arti: 'Singkatan dari "Vないといけない / Vなければならない" = harus. Bahasa lisan. Vなくちゃ juga sama.',
          sambung: 'Vないと ・ Vなくちゃ (lisan)',
          ex: '{明日|あした}は{早|はや}く{出|で}かけるから、もう{寝|ね}ないと。', exId: 'Besok berangkat pagi, jadi aku harus tidur sekarang.' },
        { id: 'd2p2', head: '{食|た}べちゃった', name: '~てしまう versi lisan',
          arti: 'Bentuk percakapan dari "Vてしまう" (terlanjur / sudah habis). Vで → Vじゃう.',
          sambung: 'Vて → Vちゃう ・ Vで → Vじゃう  (してしまう→しちゃう, {死|し}んでしまう→{死|し}んじゃう)',
          ex: '「あ、{食|た}べちゃった。いけなかった？」', exId: '"Ah, sudah kumakan. Nggak boleh ya?"' },
        { id: 'd2p3', head: '{書|か}いとく', name: '~ておく versi lisan',
          arti: 'Bentuk percakapan dari "Vておく" (melakukan sesuatu sebagai persiapan / dibiarkan).',
          sambung: 'Vておく→Vとく ・ Vでおく→Vどく ・ Vておかない→Vとかない',
          ex: 'テストで{間違|まちが}ったところを、ノートに{書|か}いとこう。', exId: 'Bagian yang salah di tes akan kucatat di buku.' }
      ]
    },
    {
      day: 3, week: 1, title: '{女|おんな}らしい', titleId: 'Feminin', pages: 'hlm. 18–19',
      patterns: [
        { id: 'd3p1', head: '{女|おんな}みたいだ', name: 'Seperti ~ (lisan)',
          arti: 'Sama dengan "~ようだ" (seperti / sepertinya), tapi lebih lisan.',
          sambung: 'N / V・A・na・N普通形 ＋ みたいだ / みたいに / みたいなN',
          ex: '{彼|かれ}の{話|はな}し{方|かた}は、{女|おんな}みたいだ。', exId: 'Cara bicaranya seperti perempuan.' },
        { id: 'd3p2', head: '{春|はる}らしい', name: 'Benar-benar khas ~',
          arti: 'Benar-benar terasa seperti sifat asli N (ciri khasnya). Contoh: {子|こ}どもらしい, {男|おとこ}らしい.',
          sambung: 'Nらしい',
          ex: '{今日|きょう}は、{春|はる}らしい{暖|あたた}かい{日|ひ}でした。', exId: 'Hari ini hangat, benar-benar khas musim semi.' },
        { id: 'd3p3', head: '{大人|おとな}っぽい', name: 'Kesannya ~',
          arti: 'Punya kesan/kecenderungan seperti N. {子|こ}どもっぽい dan {水|みず}っぽい bernada negatif. ✕ むりっぽい / いいっぽい.',
          sambung: 'Nっぽい (contoh: {黒|くろ}っぽい, {油|あぶら}っぽい)',
          ex: 'あの{小学生|しょうがくせい}は、{大人|おとな}っぽい。', exId: 'Anak SD itu kelihatan dewasa.' }
      ]
    },
    {
      day: 4, week: 1, title: 'できるようになった！', titleId: 'Sekarang sudah bisa!', pages: 'hlm. 20–21',
      patterns: [
        { id: 'd4p1', head: '{忘|わす}れ{物|もの}をしないようにしましょう', name: 'Berusaha / membiasakan',
          arti: 'Menunjukkan kebiasaan atau usaha: "berusaha supaya ~ / membiasakan ~".',
          sambung: 'Vる / Vない ＋ ようにする',
          ex: '{毎食後|まいしょくご}、{歯|は}をみがくようにしています。', exId: 'Saya membiasakan sikat gigi setiap habis makan.' },
        { id: 'd4p2', head: '{聞|き}こえるように{話|はな}す', name: 'Supaya ~ (tujuan keadaan)',
          arti: '"Supaya (menjadi keadaan itu)". Dipakai dengan kata kerja keadaan/kemampuan/bentuk ない. Untuk tujuan tindakan yang disengaja pakai ために (✕ {家|いえ}を{買|か}うように{貯金|ちょきん}).',
          sambung: 'Vる / Vない / Vれる(potensial) ＋ ように',
          ex: '{忘|わす}れないように、{手帳|てちょう}に{書|か}いておこう。', exId: 'Supaya tidak lupa, akan kutulis di buku agenda.' },
        { id: 'd4p3', head: '{使|つか}えるようになった', name: 'Menjadi (bisa) ~',
          arti: 'Perubahan keadaan: "sekarang jadi ~". ようになっている = sudah diatur supaya ~.',
          sambung: 'Vる ＋ ようになる',
          ex: '{直|なお}してもらったから、{使|つか}えるようになったよ。', exId: 'Sudah diperbaiki, jadi sekarang bisa dipakai.' }
      ]
    },
    {
      day: 5, week: 1, title: '{言|い}ったように', titleId: 'Seperti yang sudah dikatakan', pages: 'hlm. 22–23',
      patterns: [
        { id: 'd5p1', head: 'ご{存|ぞん}じのように', name: 'Seperti ~ (pembuka penjelasan)',
          arti: '"Seperti (yang Anda ketahui / tertulis / sudah dikatakan) ~". Sering dipakai sebagai pembuka penjelasan.',
          sambung: 'Nの / V普通形 ＋ ように  (contoh: {図|ず}のように, {前|まえ}にお{話|はな}ししたように)',
          ex: '{皆様|みなさま}ご{存|ぞん}じのように、{試験|しけん}の{内容|ないよう}が{変|か}わります。', exId: 'Seperti yang Anda semua ketahui, isi ujian akan berubah.' },
        { id: 'd5p2', head: '{早|はや}く{来|く}るように。', name: 'Perintah ringan',
          arti: 'Perintah/permintaan ringan: "Usahakan ~ ya." Di akhir kalimat.',
          sambung: 'Vる / Vない ＋ ように。',
          ex: '「{明日|あした}はもっと{早|はや}く{来|く}るように。」', exId: '"Besok datang lebih pagi, ya."' },
        { id: 'd5p3', head: '{合格|ごうかく}しますように。', name: 'Doa / harapan',
          arti: 'Menyatakan harapan/doa: "Semoga ~".',
          sambung: 'Vます / Vません / Vれます ＋ ように。',
          ex: '{母|はは}の{病気|びょうき}が{治|なお}りますように。', exId: 'Semoga penyakit ibu sembuh.' }
      ]
    },
    {
      day: 6, week: 1, title: '{話|はなし}を{聞|き}こうとしない', titleId: 'Tidak mau mendengarkan', pages: 'hlm. 24–25',
      patterns: [
        { id: 'd6p1', head: 'やめようと{思|おも}う', name: 'Berniat ~',
          arti: 'Menyatakan niat atau rencana: "berpikir untuk ~ / berniat ~".',
          sambung: 'Vよう(意向形) ＋ と{思|おも}う',
          ex: '{来年|らいねん}、{国|くに}に{帰|かえ}ろうと{思|おも}っています。', exId: 'Tahun depan saya berniat pulang ke negara asal.' },
        { id: 'd6p2', head: '{電車|でんしゃ}に{乗|の}ろうとしたときに', name: 'Baru mau ~',
          arti: 'Saat baru akan memulai suatu tindakan: "ketika hendak ~".',
          sambung: 'Vよう ＋ とする',
          ex: '{電車|でんしゃ}に{乗|の}ろうとしたときに、ドアが{閉|し}まって{乗|の}れなかった。', exId: 'Saat hendak naik kereta, pintunya tertutup jadi tidak bisa naik.' },
        { id: 'd6p3', head: '{食|た}べようとしない', name: 'Tidak mau ~',
          arti: 'Tidak terlihat ada kemauan untuk melakukan sesuatu: "tidak mau ~".',
          sambung: 'Vよう ＋ としない',
          ex: '{彼|かれ}は、{自分|じぶん}のことは{何|なに}も{言|い}おうとしない。', exId: 'Dia sama sekali tidak mau bercerita tentang dirinya.' }
      ]
    },
    {
      day: 7, week: 1, title: '{実戦問題|じっせんもんだい}', titleId: 'Ujian praktik Minggu 1', pages: 'hlm. 26–28 (kunci: 別冊 hlm. 1)',
      review: true,
      patterns: []
    }
  ];

  /* ---------- SOAL ----------
     type 'choice' : q, opts, ans (index mulai 0)
     type 'order'  : pre, post, tiles, order (urutan index tile yang benar), star (posisi ★, opsional)
     type 'text'   : passage, blank, opts, ans
  */
  const Q = [
    /* ===== HARI 1 — れんしゅう hlm.15, kunci hlm.17 ===== */
    { id: 'w1d1-1', day: 1, src: 'hlm. 15 れんしゅう I-①', type: 'choice', pat: ['d1p1'],
      q: '{英語|えいご}は{世界中|せかいじゅう}で（　　）います。', opts: ['{話|はな}されて', '{話|はな}られて'], ans: 0,
      exp: '話す (grup 1) → pasif 話される. "話られる" bukan bentuk yang benar. Artinya: Bahasa Inggris digunakan di seluruh dunia.' },
    { id: 'w1d1-2', day: 1, src: 'hlm. 15 れんしゅう I-②', type: 'choice', pat: ['d1p1'],
      q: 'この{建物|たてもの}は{三百年前|さんびゃくねんまえ}に（　　）ました。', opts: ['{建|た}たれ', '{建|た}てられ'], ans: 1,
      exp: '建てる (grup 2, "membangun") → pasif 建てられる. Gedung ini dibangun 300 tahun lalu (fakta, tanpa pelaku).' },
    { id: 'w1d1-3', day: 1, src: 'hlm. 15 れんしゅう I-③', type: 'choice', pat: ['d1p2'],
      q: '{急|きゅう}に{社員|しゃいん}に（　　）。', opts: ['{辞|や}まれた', '{辞|や}められた'], ans: 1,
      exp: '辞める (grup 2) → 辞められる. Pasif "kena susah": karyawan tiba-tiba berhenti, dan saya jadi kerepotan.' },
    { id: 'w1d1-4', day: 1, src: 'hlm. 15 れんしゅう I-④', type: 'choice', pat: ['d1p3'],
      q: 'その{話|はなし}はもうちょっと（　　）。', opts: ['{考|かんが}えさせて', '{考|かんが}えらせて'], ans: 0,
      exp: '考える (grup 2) → kausatif 考えさせる → 考えさせて(ください) = "izinkan saya memikirkannya dulu".' },
    { id: 'w1d1-5', day: 1, src: 'hlm. 15 れんしゅう I-⑤', type: 'choice', pat: ['d1p3'],
      q: '{今日|きょう}は{熱|ねつ}があるので（　　）ください。', opts: ['{休|やす}ませて', '{休|やす}まれて'], ans: 0,
      exp: 'Minta izin untuk diri sendiri → V(さ)せてください. 休む → 休ませてください = izinkan saya libur.' },
    { id: 'w1d1-6', day: 1, src: 'hlm. 15 れんしゅう II-⑥', type: 'order', pat: ['d1p1'],
      pre: 'オリンピック', post: '{開|ひら}かれます。', tiles: ['{一度|いちど}', 'に', 'は', '4{年|ねん}'], order: [2, 3, 1, 0],
      exp: 'オリンピックは4年に一度開かれます = Olimpiade diadakan sekali tiap 4 tahun. 開かれる = pasif fakta.' },
    { id: 'w1d1-7', day: 1, src: 'hlm. 15 れんしゅう II-⑦', type: 'order', pat: ['d1p3'],
      pre: '{日本|にほん}の', post: 'もらえませんか。', tiles: ['について', 'させて', '{印象|いんしょう}', 'インタビュー'], order: [2, 0, 3, 1],
      exp: '日本の印象についてインタビューさせてもらえませんか = Bolehkah saya mewawancarai (Anda) tentang kesan terhadap Jepang?' },

    /* ===== HARI 2 — れんしゅう hlm.17, kunci hlm.19 ===== */
    { id: 'w1d2-1', day: 2, src: 'hlm. 17 れんしゅう I-①', type: 'choice', pat: ['d2p2'],
      q: 'あ、バス、（　　）。', opts: ['{行|い}かないと', '{行|い}っちゃった'], ans: 1,
      exp: '行っちゃった = 行ってしまった. "Ah, busnya sudah keburu pergi."' },
    { id: 'w1d2-2', day: 2, src: 'hlm. 17 れんしゅう I-②', type: 'choice', pat: ['d2p3'],
      q: '「パソコン{消|け}す？」「まだ{使|つか}うから（　　）。」', opts: ['{消|け}しちゃって', 'つけといて'], ans: 1,
      exp: 'Masih mau dipakai → biarkan menyala: つけといて = つけておいて.' },
    { id: 'w1d2-3', day: 2, src: 'hlm. 17 れんしゅう I-③', type: 'choice', pat: ['d2p1'],
      q: 'あ、{図書館|としょかん}の{本|ほん}（　　）。', opts: ['{返|かえ}さないと', '{返|かえ}しないと'], ans: 0,
      exp: '返す → bentuk ない: 返さない → 返さないと (harus mengembalikan). "返しない" salah bentuk.' },
    { id: 'w1d2-4', day: 2, src: 'hlm. 17 れんしゅう I-④', type: 'choice', pat: ['d2p3'],
      q: 'これ、{来週|らいしゅう}までに（　　）。', opts: ['{読|よ}んじゃった', '{読|よ}んどいて'], ans: 1,
      exp: 'Permintaan persiapan: 読んでおいて → 読んどいて = tolong baca sebelum minggu depan.' },
    { id: 'w1d2-5', day: 2, src: 'hlm. 17 れんしゅう I-⑤', type: 'choice', pat: ['d2p2', 'd1p2'],
      q: 'あーあ、{雨|あめ}に（　　）。', opts: ['{降|ふ}っちゃった', '{降|ふ}られちゃった'], ans: 1,
      exp: '雨に降られる = kehujanan (pasif "kena susah") + ちゃう → 降られちゃった.' },
    { id: 'w1d2-6', day: 2, src: 'hlm. 17 れんしゅう II-⑥', type: 'order', pat: ['d2p1', 'd2p2'],
      pre: '{起|お}きないと', post: '{寝|ね}ちゃった。', tiles: ['のに', 'と', '{思|おも}った', 'また'], order: [1, 2, 0, 3],
      exp: '起きないと思ったのにまた寝ちゃった = Sudah berpikir "harus bangun", tapi malah tidur lagi.' },
    { id: 'w1d2-7', day: 2, src: 'hlm. 17 れんしゅう II-⑦', type: 'order', pat: ['d2p3'],
      pre: '{朝早|あさはや}く{起|お}きて', post: '{来|き}ちゃった。', tiles: ['お{弁当|べんとう}を', '{作|つく}っといた', '{置|お}いて', '{家|いえ}に'], order: [1, 0, 3, 2],
      exp: '朝早く起きて作っといたお弁当を家に置いて来ちゃった = Bekal yang sudah kubuat pagi-pagi malah tertinggal di rumah.' },

    /* ===== HARI 3 — れんしゅう hlm.19, kunci hlm.21 ===== */
    { id: 'w1d3-1', day: 3, src: 'hlm. 19 れんしゅう I-①', type: 'choice', pat: ['d3p1'],
      q: '{冬|ふゆ}なのに{今日|きょう}は{暖|あたた}かくて（　　）です。', opts: ['{春|はる}らしい', '{春|はる}みたい'], ans: 1,
      exp: 'Sekarang musim dingin, jadi bukan musim semi sungguhan → "seperti" musim semi: 春みたい. らしい dipakai kalau memang benar-benar musim semi.' },
    { id: 'w1d3-2', day: 3, src: 'hlm. 19 れんしゅう I-②', type: 'choice', pat: ['d3p3'],
      q: '{母|はは}はいつも（　　）{服|ふく}を{着|き}ている。', opts: ['{子|こ}どもらしい', '{子|こ}どもっぽい'], ans: 1,
      exp: 'Ibu (orang dewasa) memakai baju yang kesannya kekanak-kanakan → 子どもっぽい (bernada negatif).' },
    { id: 'w1d3-3', day: 3, src: 'hlm. 19 れんしゅう I-③', type: 'choice', pat: ['d3p3'],
      q: '{逃|に}げたのは（　　）{車|くるま}でした。', opts: ['{黒|くろ}っぽい', '{黒|くろ}みたいな'], ans: 0,
      exp: 'Warna kehitam-hitaman → 黒っぽい. っぽい sering dipakai untuk warna.' },
    { id: 'w1d3-4', day: 3, src: 'hlm. 19 れんしゅう I-④', type: 'choice', pat: ['d3p1'],
      q: '{試験|しけん}を{受|う}けたけど、{合格|ごうかく}は（　　）です。', opts: ['{無理|むり}みたい', '{無理|むり}っぽい'], ans: 0,
      exp: '"Sepertinya tidak mungkin" → 無理みたい. Buku menandai むりっぽい sebagai ✕ (ダメ).' },
    { id: 'w1d3-5', day: 3, src: 'hlm. 19 れんしゅう I-⑤', type: 'choice', pat: ['d3p2'],
      q: 'うちの{子|こ}には（　　）{元気|げんき}に{育|そだ}ってほしい。', opts: ['{子|こ}どもみたいに', '{子|こ}どもらしく'], ans: 1,
      exp: 'Anak itu memang anak-anak → ingin ia tumbuh "selayaknya anak-anak": 子どもらしく.' },
    { id: 'w1d3-6', day: 3, src: 'hlm. 19 れんしゅう II-⑥', type: 'order', pat: ['d3p1'],
      pre: '{今|いま}からお{話|はな}しするのは、うそ', post: '{話|はなし}です。', tiles: ['みたい', 'の', '{本当|ほんとう}', 'な'], order: [0, 3, 2, 1],
      exp: 'うそみたいな本当の話 = cerita nyata yang terdengar seperti bohong. みたいな + N.' },
    { id: 'w1d3-7', day: 3, src: 'hlm. 19 れんしゅう II-⑦', type: 'order', pat: ['d3p2'],
      pre: '{明日|あした}は', post: '{天気|てんき}になるでしょう。', tiles: ['らしい', '{秋|あき}', '{晴|は}れて', 'よく'], order: [3, 2, 1, 0],
      exp: '明日はよく晴れて秋らしい天気になるでしょう = Besok akan cerah, cuaca khas musim gugur.' },

    /* ===== HARI 4 — れんしゅう hlm.21, kunci hlm.23 ===== */
    { id: 'w1d4-1', day: 4, src: 'hlm. 21 れんしゅう I-①', type: 'choice', pat: ['d4p2'],
      q: '{風|かぜ}が{入|はい}らない（　　）{窓|まど}を{閉|し}めておきましょう。', opts: ['ために', 'ように'], ans: 1,
      exp: 'Vない + ように = supaya tidak ~ (tujuan berupa keadaan). Bentuk ない tidak cocok dengan ために di sini.' },
    { id: 'w1d4-2', day: 4, src: 'hlm. 21 れんしゅう I-②', type: 'choice', pat: ['d4p1'],
      q: '{健康|けんこう}のために{野菜|やさい}を{食|た}べるように（　　）います。', opts: ['して', 'なって'], ans: 0,
      exp: 'Usaha/kebiasaan sendiri → ようにしている. (ようになっている = perubahan/keadaan yang diatur).' },
    { id: 'w1d4-3', day: 4, src: 'hlm. 21 れんしゅう I-③', type: 'choice', pat: ['d4p2'],
      q: '{大学|だいがく}に{合格|ごうかく}できる（　　）{一生懸命勉強|いっしょうけんめいべんきょう}しています。', opts: ['ように', 'ために'], ans: 0,
      exp: '合格できる (bentuk potensial) + ように = supaya bisa lulus.' },
    { id: 'w1d4-4', day: 4, src: 'hlm. 21 れんしゅう I-④', type: 'choice', pat: ['d4p3'],
      q: '{日本人|にほんじん}みたいに{日本語|にほんご}が（　　）ようになりたい。', opts: ['{話|はな}す', '{話|はな}せる'], ans: 1,
      exp: 'Perubahan kemampuan: 話せるようになる = jadi bisa berbicara. (日本語が → pakai bentuk potensial).' },
    { id: 'w1d4-5', day: 4, src: 'hlm. 21 れんしゅう I-⑤', type: 'choice', pat: ['d4p3'],
      q: 'このインターホンは{留守|るす}にだれが{来|き}たか（　　）ようになっている。', opts: ['わかる', 'わかれる'], ans: 0,
      exp: 'わかる sudah berarti "bisa tahu"; tidak ada bentuk "わかれる" untuk arti ini. ようになっている = dirancang supaya ~.' },
    { id: 'w1d4-6', day: 4, src: 'hlm. 21 れんしゅう II-⑥', type: 'order', pat: ['d4p1', 'd4p2'],
      pre: 'インフルエンザに', post: 'ようにしています。', tiles: ['する', 'ように', 'うがいや{手洗|てあら}いを', 'ならない'], order: [3, 1, 2, 0],
      exp: 'インフルエンザにならないようにうがいや手洗いをするようにしています = Supaya tidak kena flu, saya membiasakan kumur dan cuci tangan.' },
    { id: 'w1d4-7', day: 4, src: 'hlm. 21 れんしゅう II-⑦', type: 'order', pat: ['d4p3'],
      pre: 'たいていの{電気製品|でんきせいひん}は1{年以内|ねんいない}なら', post: 'なっている。', tiles: ['もらえる', 'こわれても', 'ように', 'ただで{直|なお}して'], order: [1, 3, 0, 2],
      exp: '…こわれてもただで直してもらえるようになっている = (sudah diatur) meski rusak bisa diperbaiki gratis.' },

    /* ===== HARI 5 — れんしゅう hlm.23, kunci hlm.25 ===== */
    { id: 'w1d5-1', day: 5, src: 'hlm. 23 れんしゅう I-①', type: 'choice', pat: ['d5p2'],
      q: '{遅|おく}れる{場合|ばあい}は（　　）ように。', opts: ['{連絡|れんらく}する', '{連絡|れんらく}できる'], ans: 0,
      exp: 'Perintah ringan: Vる + ように。 = "Kalau terlambat, hubungi ya." Perintah memakai kata kerja tindakan biasa, bukan potensial.' },
    { id: 'w1d5-2', day: 5, src: 'hlm. 23 れんしゅう I-②', type: 'choice', pat: ['d5p3'],
      q: 'いい{仕事|しごと}が（　　）ように。', opts: ['{見|み}つかる', '{見|み}つかります'], ans: 1,
      exp: 'Doa/harapan: Vます + ように。 → 見つかりますように = Semoga dapat pekerjaan yang bagus.' },
    { id: 'w1d5-3', day: 5, src: 'hlm. 23 れんしゅう I-③', type: 'choice', pat: ['d5p1'],
      q: '{次|つぎ}（　　）{修正|しゅうせい}してください。', opts: ['ように', 'のように'], ans: 1,
      exp: 'Setelah kata benda pakai の: 次のように = seperti berikut.' },
    { id: 'w1d5-4', day: 5, src: 'hlm. 23 れんしゅう I-④', type: 'choice', pat: ['d5p1'],
      q: '{今|いま}、テレビなどでコマーシャルを（　　）ように、これの{新製品|しんせいひん}がもうすぐ{発売|はつばい}されます。', opts: ['する', 'している'], ans: 1,
      exp: '"Seperti yang sekarang sedang diiklankan di TV…" → keadaan yang sedang berlangsung: しているように.' },
    { id: 'w1d5-5', day: 5, src: 'hlm. 23 れんしゅう I-⑤', type: 'choice', pat: ['d4p2'],
      q: '{雪|ゆき}が{降|ふ}っていますから、（　　）ように{注意|ちゅうい}して{出|で}かけてください。', opts: ['{転|ころ}ぶ', '{転|ころ}ばない'], ans: 1,
      exp: 'Supaya TIDAK jatuh → 転ばないように.' },
    { id: 'w1d5-6', day: 5, src: 'hlm. 23 れんしゅう II-⑥', type: 'order', pat: ['d5p3'],
      pre: '{私|わたし}が{作|つく}った{曲|きょく}を', post: '。', tiles: ['{喜|よろこ}んで', '{皆|みな}さんが', 'ように', 'くれます'], order: [1, 0, 3, 2],
      exp: '私が作った曲を皆さんが喜んでくれますように = Semoga semua orang menyukai lagu yang saya buat.' },
    { id: 'w1d5-7', day: 5, src: 'hlm. 23 れんしゅう II-⑦', type: 'order', pat: ['d5p1', 'd5p2'],
      pre: 'いつも', post: 'ように。', tiles: ['{無理|むり}を', 'ように', '{言|い}っている', 'しすぎない'], order: [2, 1, 0, 3],
      exp: 'いつも言っているように無理をしすぎないように = Seperti yang selalu kukatakan, jangan terlalu memaksakan diri ya.' },

    /* ===== HARI 6 — れんしゅう hlm.25, kunci hlm.28 ===== */
    { id: 'w1d6-1', day: 6, src: 'hlm. 25 れんしゅう I-①', type: 'choice', pat: ['d6p2'],
      q: 'おふろに（　　）としたとき、だれか{来|き}ました。', opts: ['{入|はい}よう', '{入|はい}ろう'], ans: 1,
      exp: '入る (grup 1) → bentuk ajakan 入ろう → 入ろうとしたとき = ketika hendak masuk bak mandi.' },
    { id: 'w1d6-2', day: 6, src: 'hlm. 25 れんしゅう I-②', type: 'choice', pat: ['d6p3'],
      q: '{父|ちち}はそれについて{何|なに}も（　　）としない。', opts: ['{話|はな}そう', '{話|はな}しよう'], ans: 0,
      exp: '話す (grup 1) → 話そう → 話そうとしない = tidak mau bicara.' },
    { id: 'w1d6-3', day: 6, src: 'hlm. 25 れんしゅう I-③', type: 'choice', pat: ['d6p2'],
      q: 'このジャムのふたは、いくら{開|あ}け（ ① ）としても（ ② ）。', opts: ['① よう ／ ② {開|あ}かない', '① よう ／ ② {開|あ}こうとしない', '① ろう ／ ② {開|あ}かない', '① ろう ／ ② {開|あ}こうとしない'], ans: 0,
      exp: '開ける (grup 2) → 開けよう. Tutup selai tidak punya kemauan, jadi bukan "開こうとしない" tetapi 開かない (tidak mau terbuka). Kunci buku: a, a.' },
    { id: 'w1d6-4', day: 6, src: 'hlm. 25 れんしゅう I-④', type: 'choice', pat: ['d6p1'],
      q: 'A「{昨日|きのう}は{授業|じゅぎょう}に{来|こ}なかったね。」 B「うん、（　　）と{思|おも}っていたんだけど、{熱|ねつ}が{出|で}て{休|やす}んだんだ。」', opts: ['{来|く}るだろう', '{来|こ}よう'], ans: 1,
      exp: 'Niat sendiri: Vようと思う → 来よう(こよう)と思っていた = tadinya aku berniat datang.' },
    { id: 'w1d6-5', day: 6, src: 'hlm. 25 れんしゅう II-⑤', type: 'order', pat: ['d6p1', 'd2p3'],
      pre: '{買|か}おう', post: 'きちゃった。', tiles: ['{忘|わす}れて', '{書|か}いといた', 'と{思|おも}って', 'メモを'], order: [2, 1, 3, 0],
      exp: '買おうと思って書いといたメモを忘れてきちゃった = Memo belanja yang sudah kutulis malah ketinggalan.' },
    { id: 'w1d6-6', day: 6, src: 'hlm. 25 れんしゅう II-⑥', type: 'order', pat: ['d6p1'],
      pre: '{弟|おとうと}の{好|す}きな', post: '{思|おも}っています。', tiles: ['{誕生日|たんじょうび}に', '{買|か}って', 'CDを', 'やろうと'], order: [2, 0, 1, 3],
      exp: '弟の好きなCDを誕生日に買ってやろうと思っています = Aku berniat membelikan CD kesukaan adikku untuk ulang tahunnya.' },

    /* ===== HARI 7 — 実戦問題 hlm.26–28, kunci 別冊 hlm.1 ===== */
    { id: 'w1d7-01', day: 7, src: 'hlm. 26 実戦 問題1-1', type: 'choice', pat: ['d1p3'],
      q: '30{分|ぷん}だけここに{車|くるま}を（　　）もらえませんか。', opts: ['{止|と}められて', '{止|と}めさせて', '{止|と}まらせて', '{止|と}まられて'], ans: 1,
      exp: '止めさせてもらえませんか = bolehkah saya memarkir (izin untuk diri sendiri). 止める (transitif) → 止めさせる.' },
    { id: 'w1d7-02', day: 7, src: 'hlm. 26 実戦 問題1-2', type: 'choice', pat: ['d6p3'],
      q: 'どうして{悪|わる}いところを（　　）としないんですか。', opts: ['{直|なお}しよう', '{直|なお}ろう', '{直|なお}そう', '{直|なお}られよう'], ans: 2,
      exp: '直す → 直そう → 直そうとしない = tidak ada niat memperbaiki.' },
    { id: 'w1d7-03', day: 7, src: 'hlm. 26 実戦 問題1-3', type: 'choice', pat: ['d2p2'],
      q: 'もっと{話|はな}そうとしたら、{電話|でんわ}が（　　）。', opts: ['{切|き}らせた', '{切|き}っといた', '{切|き}らないと', '{切|き}れちゃった'], ans: 3,
      exp: '切れちゃった = 切れてしまった (teleponnya keburu terputus). 電話が → pakai 切れる (intransitif).' },
    { id: 'w1d7-04', day: 7, src: 'hlm. 26 実戦 問題1-4', type: 'choice', pat: ['d5p1'],
      q: 'このグラフからもわかる（　　）{人口|じんこう}は{減|へ}っています。', opts: ['ために', 'ように', 'らしく', 'みたい'], ans: 1,
      exp: 'わかるように = seperti yang terlihat (dari grafik). Pembuka penjelasan.' },
    { id: 'w1d7-05', day: 7, src: 'hlm. 26 実戦 問題1-5', type: 'choice', pat: ['d4p2'],
      q: '{新|あたら}しい{車|くるま}が（　　）ように{貯金|ちょきん}しています。', opts: ['{買|か}えない', '{買|か}う', '{買|か}わない', '{買|か}える'], ans: 3,
      exp: 'Bentuk potensial + ように: 車が買えるように = supaya bisa membeli mobil baru. ("買うように" ✕ — untuk tujuan tindakan pakai ために).' },
    { id: 'w1d7-06', day: 7, src: 'hlm. 26 実戦 問題1-6', type: 'choice', pat: ['d3p1'],
      q: 'この{写真|しゃしん}（　　）ヘアースタイルにしてください。', opts: ['みたいな', 'みたいに', 'みたいの', 'みたく'], ans: 0,
      exp: 'Sebelum kata benda (ヘアースタイル) → みたいな. この写真みたいな = seperti di foto ini.' },
    { id: 'w1d7-07', day: 7, src: 'hlm. 26 実戦 問題1-7', type: 'choice', pat: ['d2p2'],
      q: 'ちゃんと{世話|せわ}をしないと、{金魚|きんぎょ}は（　　）よ。', opts: ['{死|し}んちゃった', '{死|し}んちゃう', '{死|し}んじゃった', '{死|し}んじゃう'], ans: 3,
      exp: '死んで → じゃう: 死んでしまう → 死んじゃう. Masa depan (kalau tidak dirawat), jadi bukan bentuk lampau.' },
    { id: 'w1d7-08', day: 7, src: 'hlm. 26 実戦 問題1-8', type: 'choice', pat: ['d2p1'],
      q: '{間|ま}に{合|あ}わなくなってしまうよ。{早|はや}く{準備|じゅんび}（　　）！', opts: ['されると', 'しちゃうと', 'しないと', 'しとくと'], ans: 2,
      exp: '準備しないと = 準備しなければならない (harus cepat bersiap).' },
    { id: 'w1d7-09', day: 7, src: 'hlm. 26 実戦 問題1-9', type: 'choice', pat: ['d1p1'],
      q: 'みなさんの{国|くに}でよく（　　）{日本人|にほんじん}はだれですか。', opts: ['{知|し}らされている', '{知|し}らせている', '{知|し}られている', '{知|し}らさせている'], ans: 2,
      exp: 'よく知られている = terkenal (banyak orang mengetahuinya). Pasif fakta dari 知る.' },
    { id: 'w1d7-10', day: 7, src: 'hlm. 27 実戦 問題1-10', type: 'choice', pat: ['d6p2'],
      q: 'シャワーを（　　）としたが、{水|みず}が{出|で}なかった。', opts: ['あばよう', 'あびよう', 'あびろう', 'あばろう'], ans: 1,
      exp: '浴びる (grup 2) → 浴びよう → 浴びようとした = baru mau mandi pancuran.' },
    { id: 'w1d7-11', day: 7, src: 'hlm. 27 実戦 問題1-11', type: 'choice', pat: ['d5p1'],
      q: '{折|お}り{紙|がみ}を{図|ず}（　　）{折|お}ります。', opts: ['っぽく', 'みたいな', 'らしく', 'のように'], ans: 3,
      exp: '図のように = seperti (pada) gambar. Pembuka penjelasan.' },
    { id: 'w1d7-12', day: 7, src: 'hlm. 27 実戦 問題1-12', type: 'choice', pat: ['d4p1'],
      q: '{習|なら}った{日本語|にほんご}はすぐに（　　）しましょう。', opts: ['{使|つか}って', '{使|つか}おう', '{使|つか}わない', '{使|つか}うように'], ans: 3,
      exp: '使うようにしましょう = mari berusaha langsung memakainya.' },
    { id: 'w1d7-13', day: 7, src: 'hlm. 27 実戦 問題1-13', type: 'choice', pat: ['d3p3'],
      q: 'この{牛乳|ぎゅうにゅう}はちょっとうすくて（　　）。', opts: ['{水|みず}っぽい', '{水|みず}っぽくない', '{水|みず}らしい', '{水|みず}らしくない'], ans: 0,
      exp: '水っぽい = encer, terasa berair (negatif).' },
    { id: 'w1d7-14', day: 7, src: 'hlm. 27 実戦 問題1-14', type: 'choice', pat: ['d2p3'],
      q: 'テレビ、{見|み}ないなら（　　）。', opts: ['ついといて', '{消|け}しといて', 'つけといて', '{消|き}えといて'], ans: 1,
      exp: '消しといて = 消しておいて (tolong matikan). 消す transitif.' },
    { id: 'w1d7-15', day: 7, src: 'hlm. 27 実戦 問題1-15', type: 'choice', pat: ['d1p2'],
      q: 'そこに（　　）じゃまだから、{向|む}こうに{行|い}って。', opts: ['いさせると', 'いられると', 'いさせないと', 'いられないと'], ans: 1,
      exp: 'そこにいられると = kalau kamu ada di situ (saya terganggu). Pasif "kena susah".' },
    { id: 'w1d7-16', day: 7, src: 'hlm. 27 実戦 問題2-16', type: 'order', pat: ['d1p1'], star: 2,
      pre: 'ここで', post: 'されています。', tiles: ['{多|おお}くの{国|くに}に', '{車|くるま}は', '{輸出|ゆしゅつ}', '{作|つく}られた'], order: [3, 1, 0, 2],
      exp: 'ここで作られた車は多くの国に輸出されています = Mobil buatan sini diekspor ke banyak negara. ★ = 1.' },
    { id: 'w1d7-17', day: 7, src: 'hlm. 27 実戦 問題2-17', type: 'order', pat: ['d4p3', 'd3p1'], star: 2,
      pre: 'あの{学生|がくせい}は{日本語|にほんご}が', post: 'みたい。', tiles: ['{明|あか}るくなった', 'ように', 'なってから', 'わかる'], order: [3, 1, 2, 0],
      exp: '日本語がわかるようになってから明るくなったみたい = Sejak bisa paham bahasa Jepang, dia sepertinya jadi ceria. ★ = 3.' },
    { id: 'w1d7-18', day: 7, src: 'hlm. 27 実戦 問題2-18', type: 'order', pat: ['d2p1', 'd2p3'], star: 2,
      pre: '{忘|わす}れちゃうと', post: 'なくしちゃった。', tiles: ['のに', 'メモしといた', 'いけないから', 'そのメモを'], order: [2, 1, 0, 3],
      exp: '忘れちゃうといけないからメモしといたのにそのメモをなくしちゃった = Sudah kucatat supaya tidak lupa, tapi catatannya malah hilang. ★ = 1.' },
    { id: 'w1d7-19', day: 7, src: 'hlm. 27 実戦 問題2-19', type: 'order', pat: ['d3p1', 'd3p2'], star: 2,
      pre: 'この{子|こ}は', post: 'らしくない。', tiles: ['{大人|おとな}', '{子|こ}ども', '{話|はな}し{方|かた}をして', 'みたいな'], order: [0, 3, 2, 1],
      exp: 'この子は大人みたいな話し方をして子どもらしくない = Anak ini bicaranya seperti orang dewasa, tidak seperti anak-anak. ★ = 3.' },
    { id: 'w1d7-20', day: 7, src: 'hlm. 27 実戦 問題2-20', type: 'order', pat: ['d6p1', 'd1p2'], star: 2,
      pre: '{安売|やすう}りセールで、{買|か}おうと', post: 'しまいました。', tiles: ['シャツを', '{買|か}われて', '{思|おも}っていた', 'ほかの{人|ひと}に'], order: [2, 0, 3, 1],
      exp: '買おうと思っていたシャツをほかの人に買われてしまいました = Kemeja yang mau kubeli keburu dibeli orang lain. ★ = 4.' },
    { id: 'w1d7-21', day: 7, src: 'hlm. 28 実戦 問題3-21', type: 'text', passage: 'w1', blank: 21, pat: ['d6p2'],
      opts: ['{行|い}くようになりました', '{行|い}こうとしました', '{行|い}かせました', '{行|い}かれました'], ans: 1,
      exp: 'Bagian tengah kosong, jadi ia "mencoba pergi" ke tengah: 行こうとしました (tapi tidak bisa).' },
    { id: 'w1d7-22', day: 7, src: 'hlm. 28 実戦 問題3-22', type: 'text', passage: 'w1', blank: 22, pat: ['d6p3'],
      opts: ['{動|うご}かせた', '{動|うご}かれた', '{動|うご}くようになった', '{動|うご}こうとしない'], ans: 3,
      exp: 'Alasan tidak bisa masuk: orang di dekat pintu tidak mau bergeser → 動こうとしない.' },
    { id: 'w1d7-23', day: 7, src: 'hlm. 28 実戦 問題3-23', type: 'text', passage: 'w1', blank: 23, pat: ['d1p3'],
      opts: ['{入|はい}らないで', '{入|はい}らせて', '{入|はい}らないと', '{入|はい}られて'], ans: 1,
      exp: 'Minta izin dengan sopan: 中に入らせてください = izinkan saya masuk ke dalam.' },
    { id: 'w1d7-24', day: 7, src: 'hlm. 28 実戦 問題3-24', type: 'text', passage: 'w1', blank: 24, pat: ['d6p2'],
      opts: ['{降|お}りた', '{降|お}りろう', '{降|お}りよう', '{降|お}ります'], ans: 2,
      exp: '降りる (grup 2) → 降りよう → 降りようとしても = walaupun mau turun (susah turun).' },
    { id: 'w1d7-25', day: 7, src: 'hlm. 28 実戦 問題3-25', type: 'text', passage: 'w1', blank: 25, pat: ['d4p1'],
      opts: ['{入|はい}る', '{入|い}れる', '{入|はい}らない', '{入|い}れない'], ans: 0,
      exp: 'なるべく中へ入るようにした方がいい = sebaiknya berusaha masuk ke bagian dalam. Vる + ようにする.' }
  ];

  const passages = {
    w1: {
      src: 'hlm. 28 実戦 問題3',
      text: '{今日|きょう}、{電車|でんしゃ}はとても{混|こ}んでいました。でも、よく{見|み}ると、{中|なか}のほうはすいていました。それで、{中|なか}のほうへ[21]が、{行|い}けませんでした。ドアのところに{立|た}っている{人|ひと}たちが[22]からです。「{中|なか}に[23]ください」と{言|い}って、やっと{入|はい}れました。{混|こ}んでいるときは、[24]としてもなかなか{降|お}りられないので、ドアの{近|ちか}くに{立|た}っているのかもしれません。でも、{乗|の}る{人|ひと}のことも{考|かんが}えて、なるべく{中|なか}へ[25]ようにしたほうがいいと{思|おも}いました。'
    }
  };

  lessons.forEach(l => {
    C.lessons[l.week + '-' + l.day] = l;
    l.patterns.forEach(p => { C.patterns[p.id] = Object.assign({ week: l.week, day: l.day }, p); });
  });
  Q.forEach(q => { q.week = 1; C.questions.push(q); });
  Object.assign(C.passages, passages);

  /* Catatan bagian buku yang belum dipakai:
     - Kotak 敬語 hlm. 28: kunci jawabannya ada di hlm. 31 (Minggu 2), akan dipakai di tahap berikutnya. */
})();
