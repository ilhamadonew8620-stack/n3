/* =========================================================
   BATTLE: karakter & monster di kiri, soal di kanan.
   G.startBattle({mode, stage, queue, enemies, title})
   mode: 'stage' | 'review' | 'revenge'
   ========================================================= */
(function () {
  const W = window.WORLD, C = window.N3, G = window.G;
  let B = null;

  const TIME = { choice: 45, order: 75, text: 60 };

  G.startBattle = (cfg) => {
    const st = G.stats();
    B = Object.assign({
      queue: [], enemies: [], ei: 0, hp: st.maxHp + (cfg.hpBonus || 0), maxHp: st.maxHp + (cfg.hpBonus || 0),
      atk: Math.round(st.atk * (cfg.atkMult || 1)), crit: st.crit, combo: 0, maxCombo: 0, correct: 0, answered: 0, firstTry: 0, firstTotal: 0,
      skills: { hint: st.skill, fifty: st.skill, time: st.skill }, shield: st.shield, heal: st.heal, timeBonus: st.time,
      reasked: new Set(), gotExp: 0, gotCoins: 0, defeated: [], st, locked: false, reviewIds: new Set(cfg.reviewIds || [])
    }, cfg);
    B.reviewIds = new Set(cfg.reviewIds || []);
    const total = B.queue.length;
    /* HP musuh: total kira-kira 1,35 × jumlah soal × serangan dasar (combo & kritikal mempercepat) */
    const weights = B.enemies.map(e => e.w || 1), sw = weights.reduce((a, b) => a + b, 0);
    B.enemies = B.enemies.map((e, i) => {
      const def = e.unique ? W.uniques[e.key] : W.monsters[e.key];
      const max = Math.max(B.atk, Math.round(B.atk * total * 1.7 * weights[i] / sw));
      return Object.assign({ def, hp: max, max, revives: 0 }, e);
    });
    G.show('battle');
    renderShell();
    spawn(0);
  };

  function renderShell() {
    const el = G.$('#battle');
    el.innerHTML = `
      <div class="arena">
        ${ART.scene(B.stage)}
        <div class="hud hud-enemy"><b id="eName"></b><div class="bar"><i id="eHp"></i></div><small id="eAbility"></small></div>
        <div class="bubble" id="bubble"></div>
        <div class="fighter enemy" id="enemy"></div>
        <div class="fighter hero" id="hero">${ART.sprite('hero', { costume: B.st.costume, weapon: B.st.weapon })}</div>
        <div class="hud hud-hero"><b>${G.esc(G.S.name)} · Lv ${G.S.lv}</b><div class="bar hp"><i id="pHp"></i></div><small id="pHpT"></small></div>
        <div class="combo" id="combo"></div>
        <div id="fx"></div>
      </div>
      <div class="qpanel">
        <div class="qtop">
          <span class="qcount" id="qCount"></span>
          <div class="timer"><i id="tBar"></i></div>
          <button class="chip" id="bFuri" title="Furigana">ふ</button>
          <button class="chip" id="bFlee" title="Keluar">✕</button>
        </div>
        <div class="qbody" id="qBody"></div>
        <div class="tools">
          <button class="skill" data-s="hint"><b>ヒント</b><span>Petunjuk</span><em></em></button>
          <button class="skill" data-s="fifty"><b>50:50</b><span>Buang 2</span><em></em></button>
          <button class="skill" data-s="time"><b>+20s</b><span>Waktu</span><em></em></button>
          <button class="skill item" data-i="onigiri"><b>おにぎり</b><span>HP +40</span><em></em></button>
          <button class="skill item" data-i="ocha"><b>お茶</b><span>Skill +1</span><em></em></button>
        </div>
        <div class="feedback" id="fb" hidden></div>
      </div>`;
    G.$('#bFuri').onclick = () => { G.S.set.furi = !G.S.set.furi; G.applyFuri(); G.save(); };
    G.$('#bFlee').onclick = () => G.modal(`<h3>Keluar dari battle?</h3><p>EXP dan koin yang sudah didapat tetap tersimpan. Jawabanmu juga sudah tercatat.</p>
      <div class="row"><button class="btn" data-close>Lanjut bertarung</button><button class="btn ghost" id="mFlee">Keluar</button></div>`, m => {
      m.querySelector('#mFlee').onclick = () => { G.closeModal(); endBattle(false, true); };
    });
    el.querySelectorAll('.skill[data-s]').forEach(b => b.onclick = () => useSkill(b.dataset.s));
    el.querySelectorAll('.skill[data-i]').forEach(b => b.onclick = () => useItem(b.dataset.i));
    updHud();
  }

  function updHud() {
    const e = B.enemies[B.ei];
    if (e) { G.$('#eName').textContent = e.def.name + (e.def.boss ? ' — BOS' : ''); G.$('#eHp').style.width = Math.max(0, e.hp / e.max * 100) + '%'; }
    G.$('#pHp').style.width = Math.max(0, B.hp / B.maxHp * 100) + '%';
    G.$('#pHpT').textContent = `HP ${Math.max(0, Math.round(B.hp))}/${B.maxHp}` + (B.shield ? ` · Perisai ${B.shield}` : '');
    G.$('#combo').innerHTML = B.combo >= 2 ? `<b>${B.combo}</b> COMBO` : '';
    document.querySelectorAll('.skill[data-s]').forEach(b => {
      const n = B.skills[b.dataset.s]; b.querySelector('em').textContent = n; b.disabled = n <= 0 || B.locked;
    });
    document.querySelectorAll('.skill[data-i]').forEach(b => {
      const n = G.S.items[b.dataset.i] || 0; b.querySelector('em').textContent = n; b.disabled = n <= 0 || B.locked;
    });
  }

  function taunt(e) {
    const t = G.pick(e.def.taunts), bb = G.$('#bubble');
    bb.innerHTML = `<span lang="ja">${G.esc(t[0])}</span><small>${G.esc(t[1])}</small>`;
    bb.classList.remove('show'); void bb.offsetWidth; bb.classList.add('show');
  }

  function spawn(i) {
    B.ei = i;
    const e = B.enemies[i];
    const box = G.$('#enemy');
    box.className = 'fighter enemy appear' + (e.def.boss ? ' boss' : '') + (e.unique ? ' unique' : '');
    box.innerHTML = ART.sprite(e.def.art);
    G.$('#eAbility').textContent = e.unique ? 'Jurus: ' + e.def.ability : e.def.boss ? 'Bos wilayah!' : '';
    if (e.def.boss) G.sfx('boss');
    /* Daruma: masukkan soal yang dulu salah */
    if (e.key === 'daruma') {
      const ids = G.shuffle(Object.keys(G.S.wrong)).slice(0, 2);
      e.need = new Set(ids); e.ok = ids.length === 0;
      ids.slice().reverse().forEach(id => { const q = G.qById(id); if (q) B.queue.unshift(q); });
    }
    if (e.unique) G.toast(`Musuh unik muncul: ${e.def.name}!`);
    updHud(); taunt(e);
    setTimeout(() => box.classList.remove('appear'), 900);
    setTimeout(nextQ, 650);
  }

  /* ---------- SOAL ---------- */
  function nextQ() {
    if (!B) return;
    let q = B.queue.shift();
    if (!q) { /* soal habis: ambil soal yang sudah terbuka */
      const pool = G.openQuestions().filter(x => x.type !== 'text');
      q = pool.length ? G.pick(pool) : null;
      if (!q) { const e = B.enemies[B.ei]; e.hp = 0; return enemyDown(true); }
    }
    B.q = q; B.sel = null; B.order = []; B.removed = new Set(); B.locked = false; B.extraTime = 0;
    const e = B.enemies[B.ei];
    let tmax = (TIME[q.type] || 45) + B.timeBonus;
    if (e.key === 'mager') tmax = Math.round(tmax * .5);
    B.tmax = tmax; B.tleft = tmax;
    G.$('#qCount').textContent = `Sisa soal ${B.queue.length + 1}` + (B.reviewIds.has(q.id) ? ' · ulangan' : '');
    renderQ();
    if (e.key === 'slime' && Math.random() < .65) popups();
    startTimer();
    updHud();
  }

  function renderQ() {
    const q = B.q, box = G.$('#qBody');
    const tag = { choice: 'Isi rumpang', order: q.star != null ? 'Susun kalimat ★' : 'Susun kalimat', text: 'Tata bahasa dalam teks' }[q.type];
    let h = `<div class="qtag">${tag}<span>${G.esc(q.src)}</span></div>`;
    if (q.type === 'choice') {
      h += `<p class="qtext" lang="ja">${G.ruby(q.q)}</p><div class="opts">` +
        q.opts.map((o, i) => `<button class="opt" data-i="${i}" lang="ja"${B.removed.has(i) ? ' disabled style="visibility:hidden"' : ''}><span>${i + 1}</span>${G.ruby(o)}</button>`).join('') + '</div>';
    } else if (q.type === 'text') {
      const p = C.passages[q.passage];
      const txt = G.ruby(p.text).replace(/\[(\d+)\]/g, (m, n) => {
        const nn = +n;
        if (nn === q.blank) return `<mark class="blank cur">${nn}</mark>`;
        const done = B.textDone && B.textDone[q.passage + nn];
        return done ? `<mark class="blank done">${G.ruby(done)}</mark>` : `<mark class="blank">${nn}</mark>`;
      });
      h += `<div class="passage" lang="ja">${txt}</div><p class="qtext small">Pilih untuk kotak <b>${q.blank}</b>:</p><div class="opts">` +
        q.opts.map((o, i) => `<button class="opt" data-i="${i}" lang="ja"${B.removed.has(i) ? ' disabled style="visibility:hidden"' : ''}><span>${i + 1}</span>${G.ruby(o)}</button>`).join('') + '</div>';
    } else {
      const slots = [0, 1, 2, 3].map(i => {
        const t = B.order[i];
        return `<button class="slot${q.star === i ? ' star' : ''}${t != null ? ' full' : ''}" data-s="${i}" lang="ja">${t != null ? G.ruby(q.tiles[t]) : (q.star === i ? '★' : '')}</button>`;
      }).join('');
      h += `<p class="qtext order" lang="ja">${G.ruby(q.pre)} ${slots} ${G.ruby(q.post)}</p>
        <p class="hintline">Tepuk potongan di bawah sesuai urutan. Tepuk kotak untuk membatalkan.</p>
        <div class="tiles">${q.tiles.map((t, i) => `<button class="tile" data-t="${i}" lang="ja" ${B.order.includes(i) ? 'disabled' : ''}><span>${i + 1}</span>${G.ruby(t)}</button>`).join('')}</div>
        <button class="btn big" id="oCheck" ${B.order.filter(x => x != null).length < 4 ? 'disabled' : ''}>Cek jawaban</button>`;
    }
    if (B.hintText) h += `<div class="hintbox">${B.hintText}</div>`;
    box.innerHTML = h;
    box.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(+b.dataset.i));
    box.querySelectorAll('.tile').forEach(b => b.onclick = () => {
      G.sfx('tap'); const i = B.order.findIndex(x => x == null); if (i >= 0) B.order[i] = +b.dataset.t; else if (B.order.length < 4) B.order.push(+b.dataset.t); renderQ();
    });
    box.querySelectorAll('.slot.full').forEach(b => b.onclick = () => { if (B.locked) return; G.sfx('tap'); B.order[+b.dataset.s] = null; renderQ(); });
    const oc = box.querySelector('#oCheck'); if (oc) oc.onclick = () => answer(B.order.slice());
    G.applyFuri();
  }

  function popups() {
    const msgs = ['LINE: Besok bisa ganti shift?', 'Promo konbini: onigiri 100 yen!', 'Grup kantor: 12 pesan baru', 'Video kucing lucu untukmu!', 'Baterai 15%', 'Diskon game -80%!'];
    const box = G.$('#qBody');
    G.shuffle(msgs).slice(0, 2 + Math.floor(Math.random() * 2)).forEach((m, i) => {
      const p = document.createElement('button');
      p.className = 'popup'; p.style.top = (8 + i * 26 + Math.random() * 10) + '%'; p.style.left = (6 + Math.random() * 40) + '%';
      p.innerHTML = `<b>Notifikasi</b>${G.esc(m)}<small>tepuk untuk tutup</small>`;
      p.onclick = (ev) => { ev.stopPropagation(); G.sfx('pop'); p.remove(); };
      box.appendChild(p);
    });
  }

  /* ---------- TIMER ---------- */
  function startTimer() {
    clearInterval(B.tick);
    const bar = G.$('#tBar');
    B.tick = setInterval(() => {
      if (!B || B.locked || G.modalOpen()) return;
      B.tleft -= .1;
      bar.style.width = Math.max(0, B.tleft / B.tmax * 100) + '%';
      bar.classList.toggle('low', B.tleft < 8);
      if (B.tleft <= 0) { clearInterval(B.tick); answer(null, true); }
    }, 100);
  }

  /* ---------- SKILL & ITEM ---------- */
  function useSkill(s) {
    if (!B || B.locked || B.skills[s] <= 0) return;
    const q = B.q;
    if (s === 'hint') {
      const p = C.patterns[q.pat[0]];
      B.hintText = p ? `<b>Petunjuk:</b> ${G.esc(p.name)} — <span lang="ja">${G.ruby(p.sambung)}</span>` : 'Baca kalimatnya pelan-pelan.';
      if (q.type === 'order' && B.order.filter(x => x != null).length === 0) B.order = [q.order[0]];
    } else if (s === 'fifty') {
      if (q.type === 'order') B.order = [q.order[0], q.order[1]];
      else {
        const wrong = q.opts.map((_, i) => i).filter(i => i !== q.ans && !B.removed.has(i));
        if (wrong.length < 2) { G.toast('Soal ini hanya punya 2 pilihan. Pakai Petunjuk saja.'); return; }
        G.shuffle(wrong).slice(0, 2).forEach(i => B.removed.add(i));
      }
    } else if (s === 'time') { B.tleft = Math.min(B.tmax + 20, B.tleft + 20); B.tmax = Math.max(B.tmax, B.tleft); }
    B.skills[s]--; G.sfx('pop'); renderQ(); updHud();
  }
  function useItem(id) {
    if (!B || B.locked || !(G.S.items[id] > 0)) return;
    G.S.items[id]--;
    if (id === 'onigiri') { B.hp = Math.min(B.maxHp, B.hp + 40); float('+40', 'heal', true); }
    if (id === 'ocha') { for (const k in B.skills) B.skills[k]++; G.toast('Semua skill +1'); }
    G.sfx('coin'); G.save(); updHud();
  }

  /* ---------- MENJAWAB ---------- */
  function answer(sel, timeout) {
    if (!B || B.locked) return;
    B.locked = true; clearInterval(B.tick);
    const q = B.q, e = B.enemies[B.ei];
    const ok = !timeout && (q.type === 'order' ? sel.every((v, i) => v === q.order[i]) : sel === q.ans);
    const first = !B.reasked.has(q.id);
    if (first) { B.firstTotal++; if (ok) B.firstTry++; }
    B.answered++;
    G.record(q, ok, { mode: B.mode, review: B.reviewIds.has(q.id) || B.mode === 'review' });
    if (q.type === 'text') { B.textDone = B.textDone || {}; B.textDone[q.passage + q.blank] = q.opts[q.ans]; }

    /* tandai pilihan */
    document.querySelectorAll('.opt').forEach(b => { const i = +b.dataset.i; if (i === q.ans) b.classList.add('right'); else if (i === sel) b.classList.add('wrong'); b.disabled = true; });
    document.querySelectorAll('.tile,.slot,#oCheck').forEach(b => b.disabled = true);
    const pop = document.querySelectorAll('.popup'); pop.forEach(p => p.remove());

    let msg = '';
    if (ok) {
      B.correct++; B.combo++; B.maxCombo = Math.max(B.maxCombo, B.combo);
      G.S.day.combo = Math.max(G.S.day.combo, B.combo); G.S.stats.maxCombo = Math.max(G.S.stats.maxCombo, B.combo);
      if (B.combo >= 10) G.unlockAch('combo10');
      const crit = Math.random() * 100 < B.crit || B.combo % 5 === 0;
      const dmg = Math.round(B.atk * (1 + .1 * Math.min(B.combo - 1, 10)) * (crit ? 2 : 1) * (.9 + Math.random() * .2));
      e.hp -= dmg;
      /* musuh terakhir bertahan sampai semua soal stage terjawab */
      if (B.ei === B.enemies.length - 1 && B.queue.length > 0) e.hp = Math.max(e.hp, Math.max(1, Math.round(e.max * .03 * B.queue.length)));
      if (e.need && e.need.has(q.id)) { e.ok = true; msg = 'Kesalahan lama terbalas! Daruma mulai retak.'; }
      const xp = Math.round((10 + Math.min(B.combo, 10)) * (1 + B.st.exp / 100));
      B.gotExp += xp; B.gotCoins += Math.round(4 * (1 + B.st.coin / 100));
      if (B.heal) B.hp = Math.min(B.maxHp, B.hp + B.heal);
      hit(dmg, crit);
      G.sfx(crit ? 'crit' : 'ok');
    } else {
      B.combo = 0;
      if (first && !B.reasked.has(q.id) && B.mode !== 'review') { B.reasked.add(q.id); B.queue.push(q); }
      if (B.shield > 0) { B.shield--; float('Perisai!', 'heal', true); }
      else {
        const dmg = Math.round(e.def.atk * (e.def.boss ? 1.2 : 1));
        B.hp -= dmg; hurt(dmg);
      }
      taunt(e); G.sfx('ng');
      if (timeout) msg = 'Waktu habis!';
    }
    updHud();
    showFeedback(q, ok, msg);
  }

  function correctText(q) {
    if (q.type === 'order') return `${G.ruby(q.pre)} <u>${q.order.map(i => G.ruby(q.tiles[i])).join(' ')}</u> ${G.ruby(q.post)}` +
      (q.star != null ? `<br><small>★ = ${q.order[q.star] + 1}. ${G.ruby(q.tiles[q.order[q.star]])}</small>` : '');
    return `${q.ans + 1}. ${G.ruby(q.opts[q.ans])}`;
  }

  function showFeedback(q, ok, msg) {
    const fb = G.$('#fb');
    fb.hidden = false;
    fb.className = 'feedback ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `
      <div class="fbhead">${ok ? '正解！ Benar!' : 'ざんねん… Salah'}${msg ? `<small>${G.esc(msg)}</small>` : ''}</div>
      <div class="fbans" lang="ja"><span>Jawaban:</span> ${correctText(q)}</div>
      <p class="fbexp">${G.esc(q.exp)}</p>
      <div class="fbfoot"><small>Sumber: ${G.esc(q.src)}</small>
        <button class="btn ghost small" id="flagBtn">${G.S.flagged[q.id] ? 'Sudah ditandai' : 'Soal ini salah?'}</button>
        <button class="btn big" id="nextBtn">Lanjut</button></div>`;
    G.applyFuri();
    G.$('#flagBtn').onclick = () => G.flagDialog(q, () => { G.$('#flagBtn').textContent = 'Sudah ditandai'; });
    G.$('#nextBtn').onclick = () => { fb.hidden = true; B.hintText = null; afterAnswer(); };
  }

  function afterAnswer() {
    const e = B.enemies[B.ei];
    G.$('#qBody').innerHTML = '<p class="wait">…</p>';
    if (B.hp <= 0) return endBattle(false);
    if (e.hp <= 0) return enemyDown();
    nextQ();
  }

  function enemyDown(fled) {
    const e = B.enemies[B.ei];
    if (e.key === 'daruma' && !e.ok && e.revives < 2 && !fled) {
      e.revives++; e.hp = Math.round(e.max * .5);
      const box = G.$('#enemy'); box.classList.add('revive'); setTimeout(() => box.classList.remove('revive'), 900);
      G.toast('Daruma bangkit lagi! Jawab benar soal lamamu!');
      const id = [...e.need][0]; const q = id && G.qById(id); if (q) B.queue.unshift(q);
      updHud(); taunt(e); return setTimeout(nextQ, 700);
    }
    const box = G.$('#enemy'); box.classList.add('dead');
    if (!fled) {
      B.defeated.push(e.key);
      G.S.mons[e.key] = (G.S.mons[e.key] || 0) + 1; G.S.day.defeat++;
      if (e.unique) { G.S.stats.uniques[e.key] = 1; if (Object.keys(G.S.stats.uniques).length >= 3) G.unlockAch('unique3'); }
      B.gotCoins += e.def.boss ? 150 : 20; B.gotExp += e.def.boss ? 120 : 25;
      G.sfx('coin');
    } else G.toast(`${e.def.name} kabur!`);
    G.save();
    setTimeout(() => {
      if (B.ei + 1 < B.enemies.length) spawn(B.ei + 1); else endBattle(true);
    }, 900);
  }

  /* ---------- EFEK ---------- */
  function float(txt, cls, onHero) {
    const fx = G.$('#fx'); if (!fx) return;
    const d = document.createElement('div'); d.className = 'dmg ' + cls + (onHero ? ' onhero' : ''); d.textContent = txt;
    fx.appendChild(d); setTimeout(() => d.remove(), 1200);
  }
  function hit(dmg, crit) {
    const h = G.$('#hero'), en = G.$('#enemy');
    h.classList.remove('lunge'); void h.offsetWidth; h.classList.add('lunge');
    setTimeout(() => { en.classList.remove('hit'); void en.offsetWidth; en.classList.add('hit'); float((crit ? 'KRITIKAL! ' : '') + dmg, crit ? 'crit' : 'norm'); G.sfx('hit'); }, 220);
    if (crit) { const a = document.querySelector('.arena'); a.classList.remove('flash'); void a.offsetWidth; a.classList.add('flash'); }
  }
  function hurt(dmg) {
    const h = G.$('#hero'), en = G.$('#enemy');
    en.classList.remove('lunge-l'); void en.offsetWidth; en.classList.add('lunge-l');
    setTimeout(() => { h.classList.remove('hit'); void h.offsetWidth; h.classList.add('hit'); float('-' + dmg, 'hurt', true); }, 220);
  }

  /* ---------- AKHIR BATTLE ---------- */
  function endBattle(win, quit) {
    if (!B) return;
    clearInterval(B.tick);
    const b = B; B = null;
    const S = G.S;
    const acc = b.firstTotal ? b.firstTry / b.firstTotal : 0;
    const stars = win ? (acc >= .9 ? 3 : acc >= .7 ? 2 : 1) : 0;
    let extra = [];
    if (win && b.mode === 'stage') {
      const s = b.stage, prev = S.cleared[s.id];
      if (!prev) {
        b.gotCoins += s.boss ? 300 : 80; b.gotExp += s.boss ? 200 : 60;
        S.souv[s.souvenir.id] = G.today(); extra.push(`Oleh-oleh baru: <b>${G.esc(s.souvenir.name)}</b>`);
        if (!s.boss) { G.learnPatterns(s.region.week, s.day); extra.push('Pola hari ini masuk jadwal ulangan (1, 3, 7, 14 hari).'); }
        if (s.boss) { extra.push('Wilayah 1 selesai! Wilayah 2 akan dibuka di tahap berikutnya.'); G.unlockAch('boss_ura'); }
      } else b.gotCoins = Math.round(b.gotCoins * .7);
      S.cleared[s.id] = { stars: Math.max(stars, prev ? prev.stars : 0), times: (prev ? prev.times : 0) + 1, first: prev ? prev.first : G.today() };
      if (stars === 3) G.unlockAch('stars3');
      if (Object.keys(S.souv).length >= 7) G.unlockAch('souvenir7');
    }
    if (win && b.mode === 'revenge') b.gotCoins = Math.round(b.gotCoins * 1.5);
    if (win) G.unlockAch('first_win');
    S.coins += b.gotCoins;
    const ups = G.gainExp(b.gotExp);
    G.save();
    if (ups) G.sfx('lvl'); else if (win) G.sfx('ok');
    G.show('result');
    const el = G.$('#result');
    el.innerHTML = `<div class="resultcard ${win ? 'win' : 'lose'}">
      <h2>${win ? (b.stage && b.stage.boss ? 'BOS KALAH! 勝利！' : '勝利！ Menang!') : quit ? 'Kamu mundur sejenak' : 'Kamu pingsan…'}</h2>
      ${win ? `<div class="stars">${[1, 2, 3].map(i => `<span class="${i <= stars ? 'on' : ''}">★</span>`).join('')}</div>` : `<p>Tidak apa-apa! EXP, koin, dan catatan jawabanmu tetap tersimpan. Soal yang salah masuk Dungeon Balas Dendam.</p>`}
      <div class="rewards">
        <div><small>Benar</small><b>${b.correct}/${b.answered}</b></div>
        <div><small>Combo terbaik</small><b>${b.maxCombo}</b></div>
        <div><small>EXP</small><b>+${b.gotExp}</b></div>
        <div><small>Koin</small><b>+${b.gotCoins}</b></div>
      </div>
      ${ups ? `<p class="lvup">LEVEL UP! Sekarang Lv ${S.lv}</p>` : ''}
      ${b.defeated.length ? `<p>Masuk buku koleksi: ${[...new Set(b.defeated)].map(k => G.esc((W.monsters[k] || W.uniques[k]).name)).join(', ')}</p>` : ''}
      ${extra.map(x => `<p>${x}</p>`).join('')}
      <p class="today">Hari ini: ${S.day.answered} soal dijawab ${S.day.answered >= 10 ? '— target harian tercapai!' : `(target 10, kurang ${10 - S.day.answered})`}</p>
      <div class="row"><button class="btn big" id="rMap">Kembali ke peta</button>${!win && b.retry ? '<button class="btn ghost big" id="rRetry">Coba lagi</button>' : ''}</div>
    </div>`;
    G.$('#rMap').onclick = () => G.go('map');
    const rr = G.$('#rRetry'); if (rr) rr.onclick = () => b.retry();
  }
  G.inBattle = () => !!B;
})();
