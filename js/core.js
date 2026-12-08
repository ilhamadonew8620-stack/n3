/* =========================================================
   INTI GAME: alat bantu, suara, simpan/muat, SRS, level, misi.
   ========================================================= */
(function () {
  const W = window.WORLD, C = window.N3;
  const G = window.G = {};

  /* ---------- alat bantu ---------- */
  G.$ = s => document.querySelector(s);
  G.esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* {漢字|かんじ} -> <ruby> */
  G.ruby = s => G.esc(s).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '<ruby>$1<rt>$2</rt></ruby>');
  G.plain = s => String(s).replace(/\{([^|{}]+)\|([^{}]+)\}/g, '$1');
  G.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  G.pick = a => a[Math.floor(Math.random() * a.length)];
  const pad = n => String(n).padStart(2, '0');
  G.dstr = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  G.today = () => G.dstr(new Date());
  G.addDays = (s, n) => { const [y, m, d] = s.split('-').map(Number); return G.dstr(new Date(y, m - 1, d + n)); };
  G.diffDays = (a, b) => { const p = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d).getTime(); }; return Math.round((p(b) - p(a)) / 864e5); };
  G.qById = id => C.questions.find(q => q.id === id);
  G.cardById = id => W.cards.find(c => c.id === id);
  G.allStages = () => W.regions.filter(r => r.stages).flatMap(r => r.stages.map(s => Object.assign({ region: r }, s)));
  G.stageById = id => G.allStages().find(s => s.id === id);

  /* ---------- SUARA (dibuat langsung, tanpa file) ---------- */
  let AC = null;
  G.sfx = (type) => {
    if (!G.S || !G.S.set.sound) return;
    try {
      AC = AC || new (window.AudioContext || window.webkitAudioContext)();
      if (AC.state === 'suspended') AC.resume();
      const seq = {
        ok: [[660, .08], [880, .12]], ng: [[220, .15], [160, .2]], hit: [[300, .05], [180, .08]],
        crit: [[520, .05], [780, .05], [1040, .14]], lvl: [[523, .1], [659, .1], [784, .1], [1046, .25]],
        coin: [[988, .06], [1318, .14]], tap: [[600, .04]], gacha: [[400, .08], [500, .08], [600, .08], [800, .2]],
        ssr: [[523, .1], [784, .1], [1046, .1], [1318, .1], [1568, .3]], boss: [[110, .25], [98, .35]], pop: [[900, .03], [500, .04]]
      }[type] || [[600, .05]];
      let t = AC.currentTime;
      seq.forEach(([f, d]) => {
        const o = AC.createOscillator(), gn = AC.createGain();
        o.type = type === 'ng' || type === 'boss' ? 'sawtooth' : type === 'hit' ? 'square' : 'triangle';
        o.frequency.setValueAtTime(f, t); gn.gain.setValueAtTime(.0001, t);
        gn.gain.exponentialRampToValueAtTime(.18, t + .01); gn.gain.exponentialRampToValueAtTime(.0001, t + d);
        o.connect(gn).connect(AC.destination); o.start(t); o.stop(t + d + .02); t += d * .9;
      });
    } catch (e) { }
  };

  /* ---------- SIMPAN / MUAT ---------- */
  const KEY = 'n3rpg.save.v1';
  G.fresh = () => ({
    v: 1, savedAt: 0, created: G.today(), name: 'Pengembara', lv: 1, exp: 0, coins: 150,
    items: { onigiri: 2, ocha: 1, ticket: 1, omamori: 0 }, weapon: 'w_stick', costume: 'k_travel', owned: { w_stick: 1, k_travel: 1 },
    cleared: {}, pat: {}, qs: {}, wrong: {}, flagged: {}, cards: {}, party: [], mons: {}, souv: {}, ach: {},
    day: { date: G.today(), answered: 0, correct: 0, combo: 0, defeat: 0, scroll: 0, revenge: 0, claimed: {}, bonus: false },
    streak: { n: 0, best: 0, last: null }, login: { last: null, idx: 0 },
    stats: { answered: 0, correct: 0, maxCombo: 0, uniques: {}, revenged: 0, gacha: 0 },
    set: { furi: true, sound: true }, seenIntro: false
  });
  const merge = (base, s) => { for (const k in base) if (s[k] === undefined) s[k] = base[k]; else if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) merge(base[k], s[k]); return s; };
  G.load = () => {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(KEY)); } catch (e) { }
    G.S = s && s.v ? merge(G.fresh(), s) : G.fresh();
  };
  let cloudRef = null, cloudBusy = false, cloudDirty = false, cloudTimer = null;
  G.save = () => {
    G.S.savedAt = Date.now();
    try { localStorage.setItem(KEY, JSON.stringify(G.S)); } catch (e) { }
    if (cloudRef) { cloudDirty = true; clearTimeout(cloudTimer); cloudTimer = setTimeout(cloudPush, 3000); }
  };
  async function cloudPush() {
    if (!cloudRef || cloudBusy || !cloudDirty) return;
    cloudBusy = true; cloudDirty = false;
    try { await cloudRef.set({ json: JSON.stringify(G.S), savedAt: G.S.savedAt }); G.cloudOk = true; }
    catch (e) { G.cloudOk = false; }
    cloudBusy = false;
    if (cloudDirty) cloudTimer = setTimeout(cloudPush, 3000);
  }
  /* sinkron cloud (hanya saat dibuka sebagai artifact Claude) */
  G.initCloud = async (onLoaded) => {
    try {
      if (!window.claude || !window.claude.use) return;
      const db = await window.claude.use('db'), user = await window.claude.use('user');
      if (!db || !user) return;
      const id = await user.id();
      if (!id) return;
      const ref = db.collection('data/users/' + id).doc('save');
      const snap = await Promise.race([ref.get(), new Promise((_, rej) => setTimeout(() => rej('timeout'), 10000))]);
      if (snap.exists) {
        const d = snap.data();
        if (d && d.savedAt > (G.S.savedAt || 0) && !(snap.metadata && snap.metadata.fromCache)) {
          const s = JSON.parse(d.json);
          G.S = merge(G.fresh(), s);
          try { localStorage.setItem(KEY, JSON.stringify(G.S)); } catch (e) { }
          onLoaded && onLoaded();
        }
      }
      cloudRef = ref; G.cloudOk = true; cloudDirty = true; cloudPush();
    } catch (e) { }
  };
  G.exportCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(G.S))));
  G.importCode = (txt) => {
    txt = String(txt).trim();
    let obj;
    try { obj = JSON.parse(txt); } catch (e) { obj = JSON.parse(decodeURIComponent(escape(atob(txt)))); }
    if (!obj || !obj.v) throw new Error('bukan data game');
    G.S = merge(G.fresh(), obj); G.save();
  };

  /* ---------- HARI BARU, LOGIN, STREAK ---------- */
  G.rollDay = () => {
    const S = G.S, t = G.today();
    if (S.day.date !== t) S.day = { date: t, answered: 0, correct: 0, combo: 0, defeat: 0, scroll: 0, revenge: 0, claimed: {}, bonus: false };
    /* streak: tampilkan 0 kalau sudah terputus lebih dari jatah libur */
    return S.login.last !== t;
  };
  G.claimLogin = () => {
    const S = G.S, t = G.today();
    if (S.login.last === t) return null;
    const r = W.loginRewards[S.login.idx % W.loginRewards.length];
    S.login.idx++; S.login.last = t;
    if (r.coins) S.coins += r.coins;
    if (r.item) S.items[r.item] = (S.items[r.item] || 0) + r.n;
    G.save();
    return r;
  };
  G.streakState = () => {
    const S = G.S; if (!S.streak.last) return { n: 0, safe: true };
    const gap = G.diffDays(S.streak.last, G.today());
    if (gap <= 2) return { n: S.streak.n, safe: true, gap };
    if (gap === 3 && S.items.omamori > 0) return { n: S.streak.n, safe: true, gap, omamori: true };
    return { n: 0, safe: false, gap };
  };
  function targetMet() {
    const S = G.S, t = G.today();
    if (S.streak.last === t) return;
    const gap = S.streak.last ? G.diffDays(S.streak.last, t) : 99;
    if (gap === 1 || gap === 2) S.streak.n++;            /* libur 1 hari = aman */
    else if (gap === 3 && S.items.omamori > 0) { S.items.omamori--; S.streak.n++; G.toast('Omamori menjaga streak-mu!'); }
    else S.streak.n = 1;
    S.streak.last = t; S.streak.best = Math.max(S.streak.best, S.streak.n);
    G.toast(`Target harian tercapai! Streak ${S.streak.n} hari`);
    G.sfx('lvl');
    if (S.streak.n >= 3) G.unlockAch('streak3');
    if (S.streak.n >= 7) G.unlockAch('streak7');
  }

  /* ---------- STATISTIK PEMAIN ---------- */
  G.expNeed = lv => 60 + lv * 40;
  G.partyPower = () => {
    const p = { atk: 0, crit: 0, hp: 0, heal: 0, time: 0, coin: 0, exp: 0, skill: 0, shield: 0 };
    G.S.party.forEach(id => {
      const c = G.cardById(id), o = G.S.cards[id]; if (!c || !o) return;
      const m = (1 + .15 * (o.lv - 1)) * (o.evo ? 1.5 : 1);
      for (const k in c.power) p[k] += (k === 'skill' || k === 'shield') ? c.power[k] + (o.evo ? 1 : 0) : Math.round(c.power[k] * m);
    });
    return p;
  };
  G.stats = () => {
    const S = G.S, p = G.partyPower();
    const w = W.shop.weapons.find(x => x.id === S.weapon) || W.shop.weapons[0];
    const k = W.shop.costumes.find(x => x.id === S.costume) || W.shop.costumes[0];
    return {
      maxHp: 100 + (S.lv - 1) * 8 + k.hp + p.hp, atk: Math.round((22 + (S.lv - 1) * 3 + w.atk) * (1 + p.atk / 100)),
      crit: 8 + k.crit + p.crit, time: k.time + p.time, heal: p.heal, shield: p.shield, skill: 2 + p.skill,
      coin: p.coin, exp: p.exp, weapon: w, costume: k
    };
  };
  G.gainExp = n => {
    const S = G.S; let ups = 0;
    S.exp += n;
    while (S.exp >= G.expNeed(S.lv)) { S.exp -= G.expNeed(S.lv); S.lv++; ups++; }
    if (S.lv >= 5) G.unlockAch('lv5');
    if (S.lv >= 10) G.unlockAch('lv10');
    return ups;
  };

  /* ---------- PENGULANGAN BERJARAK (1, 3, 7, 14 hari) ---------- */
  G.SRS = [1, 3, 7, 14];
  G.learnPatterns = (week, day) => {
    const l = C.lessons[week + '-' + day]; if (!l) return;
    const t = G.today();
    l.patterns.forEach(p => { if (!G.S.pat[p.id]) G.S.pat[p.id] = { learned: t, step: 0, due: G.addDays(t, 1) }; });
  };
  G.duePatterns = () => {
    const t = G.today();
    return Object.keys(G.S.pat).filter(id => { const p = G.S.pat[id]; return p.due && p.due <= t; });
  };
  G.stageCleared = id => !!G.S.cleared[id];
  /* soal yang sudah "terbuka" (stage-nya sudah dimainkan/selesai) */
  G.openQuestions = () => C.questions.filter(q => {
    const st = G.allStages().find(s => s.region.week === q.week && s.day === q.day);
    return st && G.stageCleared(st.id);
  });
  G.questionsForPatterns = (pids, n, exclude = []) => {
    const pool = G.openQuestions().filter(q => q.pat.some(p => pids.includes(p)) && !exclude.includes(q.id));
    /* utamakan yang jarang benar */
    const score = q => { const r = G.S.qs[q.id]; return r ? (r.ok - r.ng * 2) + Math.random() * 1.5 : -1 + Math.random(); };
    const picked = [], used = new Set();
    for (const pid of G.shuffle(pids)) {
      const c = pool.filter(q => q.pat.includes(pid) && !used.has(q.id)).sort((a, b) => score(a) - score(b))[0];
      if (c && picked.length < n) { picked.push(c); used.add(c.id); }
    }
    pool.filter(q => !used.has(q.id)).sort((a, b) => score(a) - score(b)).forEach(q => { if (picked.length < n) { picked.push(q); used.add(q.id); } });
    return picked;
  };

  /* ---------- CATAT JAWABAN ---------- */
  G.record = (q, ok, ctx = {}) => {
    const S = G.S, t = G.today();
    const r = S.qs[q.id] = S.qs[q.id] || { seen: 0, ok: 0, ng: 0, streak: 0 };
    r.seen++; ok ? (r.ok++, r.streak++) : (r.ng++, r.streak = 0, r.lastNg = t);
    S.day.answered++; S.stats.answered++;
    if (ok) { S.day.correct++; S.stats.correct++; }
    if (S.stats.answered >= 100) G.unlockAch('q100');
    /* daftar dendam */
    if (!ok) { const w = S.wrong[q.id] = S.wrong[q.id] || { n: 0, av: 0 }; w.n++; w.av = 0; }
    else if (S.wrong[q.id]) {
      const w = S.wrong[q.id]; w.av++;
      if (ctx.mode === 'revenge') { S.day.revenge++; }
      if (w.av >= 2) { delete S.wrong[q.id]; S.stats.revenged++; if (S.stats.revenged >= 10) G.unlockAch('revenge10'); }
    }
    /* SRS pola */
    if (ctx.review) q.pat.forEach(pid => {
      const p = S.pat[pid]; if (!p || !p.due || p.due > t) return;
      if (ok) { p.step++; p.due = p.step >= G.SRS.length ? null : G.addDays(p.learned, G.SRS[p.step]); if (p.due && p.due <= t) p.due = G.addDays(t, 1); }
      else p.due = G.addDays(t, 1);
    });
    if (S.day.answered === 10) targetMet();
    G.save();
  };

  /* ---------- ACHIEVEMENT & MISI ---------- */
  G.unlockAch = id => {
    const S = G.S; if (S.ach[id]) return;
    const a = W.achievements.find(x => x.id === id); if (!a) return;
    S.ach[id] = G.today(); S.coins += a.reward;
    G.toast(`Achievement: ${a.name} (+${a.reward} koin)`); G.sfx('coin'); G.save();
  };
  G.missionProgress = m => {
    const d = G.S.day;
    return { answer10: d.answered, correct8: d.correct, combo5: d.combo, defeat3: d.defeat, scroll1: d.scroll, revenge1: d.revenge }[m.id] || 0;
  };
  G.missionsClaimable = () => W.missions.filter(m => !G.S.day.claimed[m.id] && G.missionProgress(m) >= m.goal).length +
    ((!G.S.day.bonus && W.missions.every(m => G.S.day.claimed[m.id])) ? 1 : 0);

  /* ---------- KARTU / GACHA ---------- */
  G.rollRarity = (minR) => {
    const order = ['N', 'R', 'SR', 'SSR'];
    let x = Math.random() * 100, r = 'N';
    for (const k of ['SSR', 'SR', 'R', 'N']) { if (x < W.rarity[k].rate) { r = k; break; } x -= W.rarity[k].rate; }
    if (minR && order.indexOf(r) < order.indexOf(minR)) r = minR;
    return r;
  };
  G.pull = (n) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      const r = G.rollRarity(n === 10 && i === 9 && !out.some(c => c.rar !== 'N') ? 'R' : null);
      const c = G.pick(W.cards.filter(x => x.rar === r));
      const own = G.S.cards[c.id];
      const isNew = !own;
      if (own) own.n++; else G.S.cards[c.id] = { n: 0, lv: 1, evo: 0 };
      if (isNew && G.S.party.length < 3) G.S.party.push(c.id);
      out.push(Object.assign({ isNew }, c));
      if (r === 'SR' || r === 'SSR') G.unlockAch('sr1');
    }
    G.S.stats.gacha += n; G.unlockAch('gacha1'); G.save();
    return out;
  };

  /* ---------- PESAN SINGKAT ---------- */
  G.toast = (msg) => {
    const box = G.$('#toasts'); if (!box) return;
    const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
    box.appendChild(el); setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3200);
  };
})();
