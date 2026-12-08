/* =========================================================
   LAYAR: navigasi, peta, gulungan jurus, ulangan, dungeon,
   gacha, rekan, toko, koleksi, misi, pengaturan.
   ========================================================= */
(function () {
  const W = window.WORLD, C = window.N3, G = window.G;
  let curRegion = 1;

  /* ---------- dasar ---------- */
  G.applyFuri = () => document.body.classList.toggle('nofuri', !G.S.set.furi);
  G.show = (id) => {
    document.querySelectorAll('.screen').forEach(s => s.hidden = s.id !== id);
    document.body.dataset.screen = id;
    document.querySelectorAll('.nav button').forEach(b => b.classList.toggle('on', b.dataset.go === id));
    topbar();
  };
  G.go = (id) => {
    if (G.inBattle()) return;
    G.sfx('tap');
    const f = SCREENS[id]; G.show(id); if (f) f(G.$('#' + id));
    G.$('#' + id).scrollTop = 0;
  };
  G.modalOpen = () => !G.$('#modal').hidden;
  G.modal = (html, after) => {
    const m = G.$('#modal'); m.hidden = false;
    m.innerHTML = `<div class="mbox" role="dialog" aria-modal="true">${html}</div>`;
    m.querySelectorAll('[data-close]').forEach(b => b.onclick = G.closeModal);
    G.applyFuri(); after && after(m);
  };
  G.closeModal = () => { const m = G.$('#modal'); m.hidden = true; m.innerHTML = ''; };

  function topbar() {
    const S = G.S, st = G.streakState(), el = G.$('#top');
    const need = G.expNeed(S.lv);
    el.innerHTML = `
      <div class="me"><div class="ava">${ART.sprite('hero', { costume: G.stats().costume, weapon: G.stats().weapon })}</div>
        <div><b>${G.esc(S.name)}</b><span>Lv ${S.lv}</span><div class="bar xp"><i style="width:${S.exp / need * 100}%"></i></div></div></div>
      <div class="pill" title="Target harian"><small>Hari ini</small><b>${Math.min(S.day.answered, 10)}/10</b><div class="bar day"><i style="width:${Math.min(1, S.day.answered / 10) * 100}%"></i></div></div>
      <div class="pill" title="Streak"><small>Streak</small><b>${st.n} hari</b></div>
      <div class="pill coin" title="Koin"><small>Koin</small><b>${S.coins}</b></div>
      ${G.cloudOk ? '<div class="pill sync" title="Progres tersimpan di akun Claude"><small>Cloud</small><b>✓</b></div>' : ''}`;
    const mc = G.missionsClaimable(); const badge = document.querySelector('.nav [data-go=missions] i');
    if (badge) badge.textContent = mc ? mc : '';
  }
  G.topbar = topbar;

  /* ---------- PETA ---------- */
  function stageUnlocked(r, i) { return i === 0 ? (r.id === 1) : G.stageCleared(r.stages[i - 1].id); }
  const NODE = [[8, 70], [22, 42], [36, 66], [50, 36], [64, 62], [78, 34], [91, 58]];

  function map(el) {
    const S = G.S, r = W.regions.find(x => x.id === curRegion);
    const due = G.duePatterns().length, wrong = Object.keys(S.wrong).length;
    let body;
    if (r.stages) {
      const path = NODE.map(([x, y], i) => `${i ? 'L' : 'M'}${x * 10} ${y * 4}`).join(' ');
      body = `<div class="route">
        <svg viewBox="0 0 1000 400" preserveAspectRatio="none" class="routebg" aria-hidden="true">
          <path d="M0 300 C200 240 300 340 500 280 S800 220 1000 300 V400 H0Z" fill="#bfe3c8"/>
          <path d="M0 340 C250 300 420 380 640 330 S900 300 1000 340 V400 H0Z" fill="#7cc4d6"/>
          <path d="${path}" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${path}" stroke="#d8b46a" stroke-width="5" stroke-dasharray="2 16" fill="none" stroke-linecap="round"/>
        </svg>
        ${r.stages.map((s, i) => {
          const open = stageUnlocked(r, i), c = S.cleared[s.id];
          return `<button class="node${s.boss ? ' boss' : ''}${c ? ' done' : ''}${open && !c ? ' next' : ''}" style="left:${NODE[i][0]}%;top:${NODE[i][1]}%" data-st="${s.id}" ${open ? '' : 'disabled'}>
            <span class="dot">${s.boss ? '鬼' : s.day}</span><b>${G.esc(s.place)}</b>
            <small>${c ? '★'.repeat(c.stars) + '☆'.repeat(3 - c.stars) : open ? (s.boss ? 'BOS' : 'Hari ' + s.day) : 'terkunci'}</small></button>`;
        }).join('')}
      </div>`;
    } else {
      body = `<div class="route locked">
        <div class="lockmsg"><b>Wilayah ${r.id}: ${G.esc(r.name)} — terkunci</b>
        <p>Akan dibuka di tahap berikutnya (materi Minggu ${r.week} buku).</p>
        <p class="places">${r.places.map((p, i) => `<span>${i === 6 ? 'BOS ' : ''}${G.esc(p)}</span>`).join('')}</p>
        <p class="mons">Monster: ${r.monsterNames.map(G.esc).join(', ')} · Bos: ${G.esc(r.bossName)}</p></div></div>`;
    }
    el.innerHTML = `
      <div class="regions">${W.regions.map(x => `<button class="rtab${x.id === curRegion ? ' on' : ''}${x.open ? '' : ' lock'}" data-r="${x.id}" style="--rc:${x.color}">
        <small>Wilayah ${x.id}</small><b>${G.esc(x.name)}</b></button>`).join('')}</div>
      <div class="maphead"><h2>${G.esc(r.name)} <span>${G.esc(r.sub)}</span></h2>
        <p>Perjalanan dari Okayama ke Fukuoka · 42 stage · 1 stage = 1 hari di buku</p></div>
      ${body}
      <div class="todaycards">
        <button class="tcard" data-go2="review"><b>Kuil Ulangan</b><span>${due ? due + ' pola waktunya diulang hari ini' : 'Tidak ada pola yang jatuh tempo'}</span></button>
        <button class="tcard red" data-go2="revenge"><b>Dungeon Balas Dendam</b><span>${wrong ? wrong + ' soal menunggu dibalas' : 'Belum ada soal yang salah'}</span></button>
        <button class="tcard gold" data-go2="missions"><b>Misi Harian</b><span>${G.missionsClaimable() ? 'Ada hadiah yang bisa diambil!' : 'Jawab 10 soal untuk jaga streak'}</span></button>
      </div>`;
    el.querySelectorAll('.rtab').forEach(b => b.onclick = () => { curRegion = +b.dataset.r; G.sfx('tap'); map(el); });
    el.querySelectorAll('.node').forEach(b => b.onclick = () => stageInfo(G.stageById(b.dataset.st)));
    el.querySelectorAll('[data-go2]').forEach(b => b.onclick = () => G.go(b.dataset.go2));
  }

  function stageInfo(s) {
    G.sfx('tap');
    const r = s.region, c = G.S.cleared[s.id];
    const mons = s.boss ? [...r.monsters, r.boss] : r.monsters;
    G.modal(`<div class="stinfo">
      <div class="stpic">${ART.scene(s)}<div class="stmon">${ART.sprite(W.monsters[s.boss ? r.boss : G.pick(r.monsters)].art)}</div></div>
      <div><small>Wilayah ${r.id} · ${s.boss ? 'Stage BOS' : 'Hari ' + s.day} · Buku Minggu ${r.week} hari ${s.day}</small>
      <h3>${G.esc(s.place)}</h3><p>${G.esc(s.story)}</p>
      <p><b>Monster:</b> ${mons.map(k => G.esc(W.monsters[k].name)).join(', ')}</p>
      <p><b>Oleh-oleh:</b> ${G.S.souv[s.souvenir.id] ? G.esc(s.souvenir.name) + ' (sudah didapat)' : 'menang untuk mendapatkannya'}</p>
      ${c ? `<p><b>Rekor:</b> ${'★'.repeat(c.stars)} · dimainkan ${c.times}×</p>` : ''}
      <div class="row"><button class="btn big" id="goScroll">Buka gulungan jurus</button><button class="btn ghost" data-close>Nanti</button></div></div></div>`,
      m => m.querySelector('#goScroll').onclick = () => { G.closeModal(); scroll(s); });
  }

  /* ---------- GULUNGAN JURUS ---------- */
  function scroll(s) {
    const l = C.lessons[s.region.week + '-' + s.day];
    G.show('scroll');
    const el = G.$('#scroll');
    let pats = l.patterns, summary = false;
    if (l.review) { summary = true; pats = Object.values(C.patterns).filter(p => p.week === s.region.week); }
    el.innerHTML = `<div class="scrollwrap">
      <div class="rod"></div>
      <div class="paper">
        <small>巻物 · Gulungan Jurus · ${G.esc(l.pages)}</small>
        <h2 lang="ja">${G.ruby(l.title)}</h2><p class="sub">${G.esc(l.titleId)}${summary ? ' — ringkasan semua jurus minggu ini' : ' · bacalah ± 2 menit'}</p>
        <div class="${summary ? 'pats mini' : 'pats'}">${pats.map((p, i) => summary ? `
          <div class="pat"><b lang="ja">${G.ruby(p.head)}</b><span>${G.esc(p.name)}</span><code lang="ja">${G.ruby(p.sambung)}</code></div>` : `
          <div class="pat"><div class="phead"><em>${i + 1}</em><b lang="ja">${G.ruby(p.head)}</b><span>${G.esc(p.name)}</span></div>
            <p><b>Arti:</b> ${G.ruby(p.arti)}</p>
            <p><b>Cara sambung:</b> <code lang="ja">${G.ruby(p.sambung)}</code></p>
            <p class="ex" lang="ja">${G.ruby(p.ex)}</p><p class="exid">${G.esc(p.exId)}</p></div>`).join('')}</div>
        <div class="row"><button class="btn ghost" id="sFuri">Furigana: ${G.S.set.furi ? 'ON' : 'OFF'}</button>
          <button class="btn big" id="sGo">Siap bertarung!</button></div>
      </div><div class="rod"></div></div>`;
    G.applyFuri();
    G.S.day.scroll++; G.save();
    el.querySelector('#sFuri').onclick = () => { G.S.set.furi = !G.S.set.furi; G.save(); scroll(s); };
    el.querySelector('#sGo').onclick = () => roadEvent(s);
  }

  /* ---------- EVENT ACAK DI JALAN ---------- */
  function roadEvent(s) {
    const buff = {};
    if (Math.random() > .3) return startStage(s, buff);
    const ev = G.pick(W.events);
    let extra = '';
    if (ev.id === 'chest') { const r = Math.random(); if (r < .6) { const n = 30 + Math.floor(Math.random() * 60); G.S.coins += n; extra = `Isinya ${n} koin!`; } else { const it = G.pick(['onigiri', 'ocha', 'ticket']); G.S.items[it] = (G.S.items[it] || 0) + 1; extra = `Isinya: ${W.shop.items.find(x => x.id === it).name}!`; } }
    if (ev.id === 'jizo') buff.atkMult = 1.2;
    if (ev.id === 'onsen') buff.hpBonus = 30;
    if (ev.id === 'cat') { const n = 15 + Math.floor(Math.random() * 20); G.S.coins += n; extra = `+${n} koin.`; }
    G.save(); G.sfx('coin');
    G.modal(`<div class="event">${ev.id === 'chest' ? ART.chest() : ''}<small>Event di jalan</small><h3>${G.esc(ev.name)}</h3><p>${G.esc(ev.text)} ${G.esc(extra)}</p>
      <div class="row">${ev.id === 'merchant' ? '<button class="btn ghost" id="buyO">Beli Onigiri (25)</button>' : ''}<button class="btn big" id="evGo">Lanjut ke battle</button></div></div>`, m => {
      const bo = m.querySelector('#buyO');
      if (bo) bo.onclick = () => { if (G.S.coins >= 25) { G.S.coins -= 25; G.S.items.onigiri++; G.save(); G.toast('Onigiri +1'); topbar(); } else G.toast('Koin tidak cukup'); };
      m.querySelector('#evGo').onclick = () => { G.closeModal(); startStage(s, buff); };
    });
  }

  function startStage(s, buff) {
    const r = s.region;
    const dayQs = C.questions.filter(q => q.week === r.week && q.day === s.day);
    let queue, enemies, reviewIds = [];
    if (s.boss) {
      const m1 = G.shuffle(dayQs.filter(q => q.type === 'choice')), m2 = G.shuffle(dayQs.filter(q => q.type === 'order')), m3 = dayQs.filter(q => q.type === 'text');
      queue = [...m1, ...m2, ...m3];
      enemies = [{ key: r.monsters[0], w: 2 }, { key: r.monsters[1], w: 2.5 }, { key: r.monsters[2], w: 2.5 }, { key: r.boss, w: 7 }];
    } else {
      queue = G.shuffle(dayQs);
      const due = G.duePatterns().filter(pid => C.patterns[pid] && !(C.patterns[pid].week === r.week && C.patterns[pid].day === s.day));
      const rev = G.questionsForPatterns(due, 3, dayQs.map(q => q.id));
      reviewIds = rev.map(q => q.id);
      queue = queue.concat(rev);
      const a = G.shuffle(r.monsters);
      enemies = [{ key: a[0], w: 1 }, { key: a[1], w: 1.4 }];
      const uniq = ['mager', 'slime'].concat(Object.keys(G.S.wrong).length ? ['daruma'] : []);
      if (Math.random() < .35) enemies[1] = { key: G.pick(uniq), unique: true, w: 1.4 };
    }
    const cfg = Object.assign({ mode: 'stage', stage: s, queue, enemies, reviewIds, retry: () => startStage(s, {}) }, buff);
    G.startBattle(cfg);
  }

  /* ---------- KUIL ULANGAN (pengulangan berjarak) ---------- */
  function review(el) {
    const due = G.duePatterns(), learned = Object.keys(G.S.pat);
    const fmt = id => { const p = C.patterns[id], s = G.S.pat[id]; return `<li><b lang="ja">${G.ruby(p.head)}</b> <span>${G.esc(p.name)}</span><small>${s.due ? (s.due <= G.today() ? 'hari ini' : 'jadwal ' + s.due) : 'dikuasai'} · tahap ${Math.min(s.step, 4)}/4</small></li>`; };
    el.innerHTML = `<div class="panel">
      <h2>Kuil Ulangan</h2>
      <p>Pola yang sudah kamu pelajari muncul lagi setelah <b>1, 3, 7, dan 14 hari</b>. Jawab benar untuk naik tahap.</p>
      ${due.length ? `<h3>Waktunya diulang (${due.length})</h3><ul class="plist">${due.map(fmt).join('')}</ul>
        <button class="btn big" id="rvGo">Mulai ulangan (maks. 10 soal)</button>` :
        `<p class="empty">${learned.length ? 'Tidak ada pola yang jatuh tempo hari ini. Hebat!' : 'Belum ada pola. Selesaikan stage pertama dulu.'}</p>
        ${learned.length ? '<button class="btn" id="rvFree">Latihan bebas (10 soal acak)</button>' : ''}`}
      ${learned.length ? `<h3>Semua pola (${learned.length})</h3><ul class="plist">${learned.map(fmt).join('')}</ul>` : ''}
    </div>`;
    G.applyFuri();
    const go = (pids) => {
      const qs = G.questionsForPatterns(pids, 10);
      if (!qs.length) return G.toast('Belum ada soal yang terbuka.');
      G.startBattle({ mode: 'review', stage: G.pick(G.allStages().filter(s => G.stageCleared(s.id))) || G.allStages()[0], queue: qs, reviewIds: qs.map(q => q.id),
        enemies: [{ key: G.pick(['persik', 'onikecil', 'kappa']), w: 1 }] });
    };
    const a = el.querySelector('#rvGo'); if (a) a.onclick = () => go(due);
    const b = el.querySelector('#rvFree'); if (b) b.onclick = () => go(learned);
  }

  /* ---------- DUNGEON BALAS DENDAM ---------- */
  function revenge(el) {
    const ids = Object.keys(G.S.wrong).filter(G.qById);
    el.innerHTML = `<div class="panel dungeon">
      <div class="dghost">${ART.sprite('ghost')}</div>
      <h2>Dungeon Balas Dendam</h2>
      <p>Soal yang pernah kamu jawab salah berkumpul di sini sebagai Hantu Penyesalan. Jawab benar <b>2 kali</b> untuk membalas dendam dan menghapusnya dari daftar. Koin ×1,5!</p>
      ${ids.length ? `<p><b>${ids.length}</b> soal menunggu.</p><button class="btn big red" id="dgGo">Masuk dungeon (maks. 10 soal)</button>
        <ul class="wlist">${ids.slice(0, 30).map(id => { const q = G.qById(id), w = G.S.wrong[id]; return `<li lang="ja">${G.ruby(q.type === 'order' ? q.pre + ' ＿＿ ' + q.post : q.type === 'text' ? '(teks) kotak ' + q.blank : q.q)}<small>salah ${w.n}× · dibalas ${w.av}/2 · ${G.esc(q.src)}</small></li>`; }).join('')}</ul>` :
        '<p class="empty">Dungeon kosong. Belum ada soal yang salah — atau semuanya sudah kamu balas!</p>'}
    </div>`;
    G.applyFuri();
    const b = el.querySelector('#dgGo');
    if (b) b.onclick = () => {
      const qs = G.shuffle(ids).slice(0, 10).map(G.qById);
      G.startBattle({ mode: 'revenge', stage: { scene: 'night', sky: ['#1d1b3a', '#4a3f7a'] }, queue: qs, enemies: [{ key: 'kuyami', w: 1 }] });
    };
  }

  /* ---------- GACHA ---------- */
  function gacha(el) {
    const S = G.S;
    el.innerHTML = `<div class="panel gacha">
      <div class="shrine"><div class="torii"></div><div class="bell">籤</div></div>
      <h2>Kuil Gacha Rekan</h2>
      <p>Koin hanya didapat dari bermain — tidak ada uang asli. Kartu dobel bisa digabung untuk naik level dan berevolusi.</p>
      <div class="row">
        <button class="btn big" id="g1">Tarik 1× <small>${W.gachaCost.one} koin</small></button>
        <button class="btn big gold" id="g10">Tarik 10× <small>${W.gachaCost.ten} koin · min. 1 R</small></button>
        <button class="btn" id="gT" ${S.items.ticket > 0 ? '' : 'disabled'}>Pakai tiket (${S.items.ticket || 0})</button>
      </div>
      <p class="rates">Peluang: ${Object.entries(W.rarity).map(([k, v]) => `<b style="color:${v.color}">${k}</b> ${v.rate}%`).join(' · ')}</p>
      <div id="gOut" class="gout"></div></div>`;
    const run = (n, cost, ticket) => {
      if (ticket) { if (!(S.items.ticket > 0)) return; S.items.ticket--; }
      else { if (S.coins < cost) return G.toast('Koin belum cukup. Ayo kalahkan monster!'); S.coins -= cost; }
      const res = G.pull(n); topbar();
      const best = res.some(c => c.rar === 'SSR') ? 'ssr' : 'gacha'; G.sfx(best);
      const out = el.querySelector('#gOut');
      out.innerHTML = res.map((c, i) => `<div class="gcard r${c.rar}" style="animation-delay:${i * .12}s">${ART.card(c)}<b>${G.esc(c.name)}</b><small>${c.isNew ? 'BARU!' : 'Dobel (+1 bahan gabung)'}</small></div>`).join('');
      el.querySelector('#gT').disabled = !(S.items.ticket > 0); el.querySelector('#gT').textContent = `Pakai tiket (${S.items.ticket || 0})`;
    };
    el.querySelector('#g1').onclick = () => run(1, W.gachaCost.one);
    el.querySelector('#g10').onclick = () => run(10, W.gachaCost.ten);
    el.querySelector('#gT').onclick = () => run(1, 0, true);
  }

  /* ---------- REKAN (kartu) ---------- */
  function cards(el) {
    const S = G.S, p = G.partyPower();
    el.innerHTML = `<div class="panel">
      <h2>Rekan Seperjalanan</h2>
      <p>Pasang sampai 3 kartu. Kekuatan tim: ${Object.entries(p).filter(([, v]) => v).map(([k, v]) => `${{ atk: 'Serangan', crit: 'Kritikal', hp: 'HP', heal: 'Pulih', time: 'Waktu', coin: 'Koin', exp: 'EXP', skill: 'Skill', shield: 'Perisai' }[k]} +${v}${['atk', 'crit', 'coin', 'exp'].includes(k) ? '%' : k === 'time' ? 's' : ''}`).join(', ') || 'belum ada'}</p>
      <div class="party">${[0, 1, 2].map(i => { const id = S.party[i], c = id && G.cardById(id); return `<div class="pslot">${c ? ART.card(c, { evo: S.cards[id].evo }) + `<b>${G.esc(c.name)}</b>` : '<span>Kosong</span>'}</div>`; }).join('')}</div>
      <div class="cgrid">${W.cards.map(c => { const o = S.cards[c.id]; return o ?
        `<button class="ccard${S.party.includes(c.id) ? ' inparty' : ''}" data-c="${c.id}">${ART.card(c, { evo: o.evo })}<b>${G.esc(c.name)}</b><small>Lv ${o.lv}${o.evo ? ' ✦' : ''} · bahan ${o.n}</small></button>` :
        `<div class="ccard unknown"><div class="cq">?</div><small>${c.rar}</small></div>`; }).join('')}</div></div>`;
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => cardDetail(b.dataset.c, () => cards(el)));
  }
  function cardDetail(id, refresh) {
    const S = G.S, c = G.cardById(id), o = S.cards[id];
    const inP = S.party.includes(id), m = ((1 + .15 * (o.lv - 1)) * (o.evo ? 1.5 : 1)).toFixed(2);
    G.modal(`<div class="cdetail">${ART.card(c, { evo: o.evo })}<div>
      <small>${c.rar}${o.evo ? ' ✦ Evolusi' : ''}</small><h3>${G.esc(c.name)}${o.evo ? ' ✦' : ''}</h3>
      <p>${G.esc(c.desc)} · kekuatan ×${m}</p><p>Level ${o.lv}/5 · bahan dobel: ${o.n}</p>
      <div class="col">
        <button class="btn" id="cdP">${inP ? 'Lepas dari tim' : 'Pasang di tim'}</button>
        <button class="btn" id="cdM" ${o.n > 0 && o.lv < 5 ? '' : 'disabled'}>Gabung dobel → Level ${Math.min(5, o.lv + 1)}</button>
        <button class="btn gold" id="cdE" ${o.lv >= 5 && o.n > 0 && !o.evo && S.coins >= 500 ? '' : 'disabled'}>Evolusi (Lv 5 + 1 dobel + 500 koin)</button>
        <button class="btn ghost" data-close>Tutup</button></div></div></div>`, m => {
      m.querySelector('#cdP').onclick = () => {
        if (inP) S.party = S.party.filter(x => x !== id); else { if (S.party.length >= 3) return G.toast('Tim penuh (maks. 3). Lepas satu dulu.'); S.party.push(id); }
        G.save(); G.closeModal(); refresh(); topbar();
      };
      m.querySelector('#cdM').onclick = () => { o.n--; o.lv++; G.sfx('lvl'); G.save(); G.closeModal(); refresh(); G.toast(`${c.name} naik ke Lv ${o.lv}!`); };
      m.querySelector('#cdE').onclick = () => { o.n--; o.evo = 1; S.coins -= 500; G.unlockAch('evolve1'); G.sfx('ssr'); G.save(); G.closeModal(); refresh(); G.toast(`${c.name} berevolusi!`); };
    });
  }

  /* ---------- TOKO ---------- */
  let shopTab = 'weapons';
  function shop(el) {
    const S = G.S, list = W.shop[shopTab];
    el.innerHTML = `<div class="panel">
      <h2>Toko Pengembara</h2>
      <div class="tabs">${[['weapons', 'Senjata'], ['costumes', 'Kostum'], ['items', 'Item']].map(([k, n]) => `<button class="${k === shopTab ? 'on' : ''}" data-t="${k}">${n}</button>`).join('')}</div>
      <div class="shopgrid">${list.map(x => {
        const owned = S.owned[x.id], eq = S.weapon === x.id || S.costume === x.id;
        let pic = '';
        if (shopTab === 'weapons') pic = ART.sprite('hero', { costume: G.stats().costume, weapon: x });
        else if (shopTab === 'costumes') pic = ART.sprite('hero', { costume: x, weapon: G.stats().weapon });
        else pic = `<div class="itemglyph">${{ onigiri: '飯', ocha: '茶', omamori: '守', ticket: '券' }[x.id]}</div>`;
        const btn = shopTab === 'items' ? `<button class="btn" data-buy="${x.id}">Beli · ${x.price}</button><small>Punya: ${S.items[x.id] || 0}</small>`
          : eq ? '<button class="btn" disabled>Dipakai</button>' : owned ? `<button class="btn" data-eq="${x.id}">Pakai</button>` : `<button class="btn" data-buy="${x.id}">Beli · ${x.price}</button>`;
        return `<div class="sitem">${pic}<b>${G.esc(x.name)}</b><p>${G.esc(x.desc)}</p>${btn}</div>`;
      }).join('')}</div></div>`;
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { shopTab = b.dataset.t; shop(el); });
    el.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
      const x = list.find(i => i.id === b.dataset.buy);
      if (S.coins < x.price) return G.toast('Koin belum cukup');
      S.coins -= x.price; G.sfx('coin');
      if (shopTab === 'items') S.items[x.id] = (S.items[x.id] || 0) + 1;
      else { S.owned[x.id] = 1; if (shopTab === 'weapons') S.weapon = x.id; else S.costume = x.id; }
      G.save(); shop(el); topbar(); G.toast(`${x.name} dibeli!`);
    });
    el.querySelectorAll('[data-eq]').forEach(b => b.onclick = () => {
      if (shopTab === 'weapons') S.weapon = b.dataset.eq; else S.costume = b.dataset.eq; G.save(); shop(el); topbar();
    });
  }

  /* ---------- KOLEKSI ---------- */
  let colTab = 'mons';
  function collection(el) {
    const S = G.S;
    let body = '';
    if (colTab === 'mons') {
      const entries = [];
      W.regions.forEach(r => {
        if (r.stages) [...r.monsters, r.boss].forEach(k => entries.push({ k, def: W.monsters[k], r: r.id }));
        else [...r.monsterNames, r.bossName].forEach(n => entries.push({ name: n, r: r.id }));
      });
      Object.keys(W.uniques).forEach(k => entries.push({ k, def: W.uniques[k], r: 'unik' }));
      entries.push({ k: 'kuyami', def: W.monsters.kuyami, r: 'dungeon' });
      body = `<div class="mgrid">${entries.map(e => {
        const n = e.k && S.mons[e.k];
        if (!n) return `<div class="mcard unknown"><div class="sil">${e.def ? ART.sprite(e.def.art) : '<div class="cq">?</div>'}</div><b>???</b><small>Wilayah ${e.r}</small></div>`;
        const t = e.def.taunts[0];
        return `<div class="mcard">${ART.sprite(e.def.art)}<b>${G.esc(e.def.name)}</b><small>Dikalahkan ${n}×</small><p lang="ja">${G.esc(t[0])}</p><p class="tr">${G.esc(t[1])}</p>${e.def.ability ? `<p class="ab">${G.esc(e.def.ability)}</p>` : ''}</div>`;
      }).join('')}</div>`;
    } else if (colTab === 'souv') {
      body = `<div class="sgrid">${G.allStages().map(s => S.souv[s.souvenir.id] ?
        `<div class="souv"><div class="sglyph">${G.esc(s.place.slice(0, 2))}</div><b>${G.esc(s.souvenir.name)}</b><small>${G.esc(s.place)}</small><p>${G.esc(s.souvenir.desc)}</p></div>` :
        `<div class="souv unknown"><div class="sglyph">?</div><b>???</b><small>${G.esc(s.place)}</small></div>`).join('')}
        ${W.regions.filter(r => !r.stages).flatMap(r => r.places).map(p => `<div class="souv unknown"><div class="sglyph">?</div><b>???</b><small>${G.esc(p)}</small></div>`).join('')}</div>`;
    } else {
      body = `<ul class="alist">${W.achievements.map(a => `<li class="${S.ach[a.id] ? 'got' : ''}"><b>${G.esc(a.name)}</b><span>${G.esc(a.desc)}</span><small>${S.ach[a.id] ? 'Didapat ' + S.ach[a.id] : '+' + a.reward + ' koin'}</small></li>`).join('')}</ul>`;
    }
    el.innerHTML = `<div class="panel"><h2>Buku Koleksi</h2>
      <div class="tabs">${[['mons', 'Monster'], ['souv', 'Oleh-oleh'], ['ach', 'Achievement']].map(([k, n]) => `<button class="${k === colTab ? 'on' : ''}" data-t="${k}">${n}</button>`).join('')}</div>${body}</div>`;
    el.querySelectorAll('.tabs button').forEach(b => b.onclick = () => { colTab = b.dataset.t; collection(el); });
  }

  /* ---------- MISI & LOGIN ---------- */
  function missions(el) {
    const S = G.S, st = G.streakState();
    const all = W.missions.every(m => S.day.claimed[m.id]);
    el.innerHTML = `<div class="panel">
      <h2>Misi Harian</h2>
      <div class="streakbox"><div><small>Streak sekarang</small><b>${st.n} hari</b></div><div><small>Terbaik</small><b>${S.streak.best} hari</b></div>
        <p>Cukup <b>10 soal sehari</b> untuk menjaga streak. Bolos 1 hari tetap aman, dan progresmu (level, kartu, stage) tidak pernah hilang. Omamori menjaga streak kalau bolos 2 hari. Omamori: ${S.items.omamori || 0}</p></div>
      <ul class="mlist">${W.missions.map(m => { const p = Math.min(m.goal, G.missionProgress(m)), done = p >= m.goal, cl = S.day.claimed[m.id];
        return `<li><div><b>${G.esc(m.name)}</b><div class="bar"><i style="width:${p / m.goal * 100}%"></i></div><small>${p}/${m.goal}</small></div>
        <button class="btn${done && !cl ? ' gold' : ''}" data-m="${m.id}" ${done && !cl ? '' : 'disabled'}>${cl ? 'Diambil' : '+' + m.reward}</button></li>`; }).join('')}
        <li><div><b>Bonus semua misi selesai</b></div><button class="btn${all && !S.day.bonus ? ' gold' : ''}" id="mB" ${all && !S.day.bonus ? '' : 'disabled'}>${S.day.bonus ? 'Diambil' : '+' + W.missionBonus}</button></li></ul>
      <h3>Hadiah login 7 hari</h3>
      <div class="login">${W.loginRewards.map((r, i) => { const cyc = (S.login.idx - 1) % 7, got = i <= cyc && S.login.idx > 0;
        return `<div class="lday${got ? ' got' : ''}"><small>Hari ${i + 1}</small><b>${r.coins ? r.coins + ' koin' : W.shop.items.find(x => x.id === r.item).name + ' ×' + r.n}</b></div>`; }).join('')}</div>
    </div>`;
    el.querySelectorAll('[data-m]').forEach(b => b.onclick = () => {
      const m = W.missions.find(x => x.id === b.dataset.m); S.day.claimed[m.id] = true; S.coins += m.reward; G.sfx('coin'); G.save(); missions(el); topbar();
    });
    el.querySelector('#mB').onclick = () => { S.day.bonus = true; S.coins += W.missionBonus; G.sfx('coin'); G.save(); missions(el); topbar(); };
  }

  /* ---------- PENGATURAN, CADANGAN, SOAL DITANDAI ---------- */
  function settings(el) {
    const S = G.S, fl = Object.keys(S.flagged);
    el.innerHTML = `<div class="panel">
      <h2>Pengaturan</h2>
      <label class="field">Nama pengembara <input id="stName" maxlength="16" value="${G.esc(S.name)}"></label>
      <div class="row"><button class="btn" id="stFuri">Furigana: ${S.set.furi ? 'ON' : 'OFF'}</button><button class="btn" id="stSnd">Suara: ${S.set.sound ? 'ON' : 'OFF'}</button></div>
      <h3>Cadangan progres</h3>
      <p>Progres tersimpan otomatis di perangkat ini${G.cloudOk ? ' dan di akun Claude-mu' : ''}. Untuk jaga-jaga, simpan kode cadangan.</p>
      <div class="row"><button class="btn" id="stExp">Ekspor (salin kode)</button><button class="btn" id="stDl">Unduh file cadangan</button><button class="btn" id="stImp">Impor</button></div>
      <h3>Soal yang kamu tandai (${fl.length})</h3>
      ${fl.length ? `<ul class="wlist">${fl.map(id => { const q = G.qById(id), f = S.flagged[id]; return `<li><b>${G.esc(q ? q.src : id)}</b> <small>${G.esc(f.date)}</small><p>${G.esc(f.note || '(tanpa catatan)')}</p><button class="btn ghost small" data-unf="${id}">Hapus tanda</button></li>`; }).join('')}</ul>
        <button class="btn" id="stFl">Salin daftar untuk dikirim ke Claude</button>` : '<p class="empty">Belum ada. Tombol "Soal ini salah?" muncul setelah kamu menjawab.</p>'}
      <h3>Tentang materi</h3>
      <p>Soal dan kunci jawaban diambil dari buku <i>Nihongo Sō-Matome N3 Bunpō</i> (Minggu 1, hlm. 13–28; kunci 別冊 hlm. 1). Penjelasan bahasa Indonesia ditulis berdasarkan catatan buku. Tahap 1 berisi Minggu 1 saja; minggu lain menyusul.</p>
      <h3>Zona bahaya</h3><button class="btn ghost red" id="stReset">Mulai dari awal</button>
    </div>`;
    el.querySelector('#stName').onchange = e => { S.name = e.target.value.trim() || 'Pengembara'; G.save(); topbar(); };
    el.querySelector('#stFuri').onclick = () => { S.set.furi = !S.set.furi; G.applyFuri(); G.save(); settings(el); };
    el.querySelector('#stSnd').onclick = () => { S.set.sound = !S.set.sound; G.save(); settings(el); };
    el.querySelector('#stExp').onclick = () => {
      const code = G.exportCode();
      G.modal(`<h3>Kode cadangan</h3><p>Salin dan simpan di catatan/LINE/email untukmu sendiri.</p><textarea readonly class="code">${G.esc(code)}</textarea>
        <div class="row"><button class="btn" id="cp">Salin</button><button class="btn ghost" data-close>Tutup</button></div>`, m => {
        m.querySelector('#cp').onclick = async () => { try { await navigator.clipboard.writeText(code); G.toast('Tersalin!'); } catch (e) { m.querySelector('textarea').select(); G.toast('Tekan lama lalu Salin'); } };
      });
    };
    el.querySelector('#stDl').onclick = async () => {
      const data = JSON.stringify(G.S), name = 'cadangan-n3-rpg-' + G.today() + '.json';
      try {
        const dl = window.claude && window.claude.use ? await window.claude.use('downloads') : null;
        if (dl) { await dl.save({ filename: name, data }); return; }
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type: 'application/json' })); a.download = name; a.click();
      } catch (e) { G.toast('Unduhan tidak bisa di sini. Pakai Ekspor (salin kode).'); }
    };
    el.querySelector('#stImp').onclick = () => G.modal(`<h3>Impor cadangan</h3><p>Tempel kode cadangan, atau pilih file cadangan. Progres sekarang akan diganti.</p>
      <textarea class="code" id="imT" placeholder="Tempel kode di sini"></textarea><input type="file" id="imF" accept=".json,.txt">
      <div class="row"><button class="btn" id="imGo">Impor</button><button class="btn ghost" data-close>Batal</button></div>`, m => {
      m.querySelector('#imF').onchange = async e => { const f = e.target.files[0]; if (f) m.querySelector('#imT').value = await f.text(); };
      m.querySelector('#imGo').onclick = () => {
        try { G.importCode(m.querySelector('#imT').value); G.closeModal(); G.toast('Progres berhasil dimuat!'); G.go('map'); }
        catch (e) { G.toast('Kode tidak valid'); }
      };
    });
    el.querySelectorAll('[data-unf]').forEach(b => b.onclick = () => { delete S.flagged[b.dataset.unf]; G.save(); settings(el); });
    const fb = el.querySelector('#stFl');
    if (fb) fb.onclick = async () => {
      const txt = fl.map(id => { const q = G.qById(id); return `- ${q ? q.src : id} (${id}): ${S.flagged[id].note || 'tanpa catatan'}`; }).join('\n');
      try { await navigator.clipboard.writeText('Soal yang aku tandai:\n' + txt); G.toast('Tersalin!'); } catch (e) { G.modal(`<textarea class="code">${G.esc(txt)}</textarea><button class="btn" data-close>Tutup</button>`); }
    };
    el.querySelector('#stReset').onclick = () => G.modal(`<h3>Mulai dari awal?</h3><p>Semua progres di perangkat ini akan dihapus. Simpan kode cadangan dulu kalau ragu.</p>
      <div class="row"><button class="btn ghost" data-close>Batal</button><button class="btn red" id="rsGo">Hapus semua</button></div>`, m => {
      m.querySelector('#rsGo').onclick = () => { G.S = G.fresh(); G.save(); G.closeModal(); G.go('map'); };
    });
  }

  G.flagDialog = (q, done) => {
    G.modal(`<h3>Soal ini salah?</h3><p>Tandai soal <b>${G.esc(q.src)}</b> untuk diperiksa ulang. Tulis apa yang aneh (boleh kosong).</p>
      <textarea class="code" id="flN" placeholder="Contoh: kuncinya beda dengan buku / ada typo"></textarea>
      <div class="row"><button class="btn" id="flGo">Tandai</button><button class="btn ghost" data-close>Batal</button></div>`, m => {
      m.querySelector('#flGo').onclick = () => { G.S.flagged[q.id] = { date: G.today(), note: m.querySelector('#flN').value.trim() }; G.save(); G.closeModal(); G.toast('Ditandai. Lihat daftarnya di Pengaturan.'); done && done(); };
    });
  };

  const SCREENS = { map, review, revenge, gacha, cards, shop, collection, missions, settings };

  /* ---------- MULAI ---------- */
  G.boot = () => {
    G.load();
    G.rollDay();
    G.applyFuri();
    document.querySelectorAll('.nav button').forEach(b => b.onclick = () => G.go(b.dataset.go));
    G.go('map');
    const r = G.claimLogin();
    const intro = !G.S.seenIntro;
    if (intro) {
      G.S.seenIntro = true; G.save();
      G.modal(`<div class="intro">${ART.sprite('hero', { costume: G.stats().costume, weapon: G.stats().weapon })}<div>
        <h3>Selamat datang, pengembara!</h3>
        <p>Kamu akan berjalan kaki dari <b>Okayama</b> sampai <b>Fukuoka</b>. Monster dan bos di jalan hanya bisa dikalahkan dengan tata bahasa N3.</p>
        <p>Setiap stage = 1 hari di buku. Baca <b>gulungan jurus</b> (± 2 menit), lalu bertarung. Cukup <b>10 soal sehari</b> untuk menjaga streak.</p>
        ${r ? `<p class="gift">Hadiah login hari ini: <b>${r.coins ? r.coins + ' koin' : W.shop.items.find(x => x.id === r.item).name + ' ×' + r.n}</b></p>` : ''}
        <button class="btn big" data-close>Ayo berangkat!</button></div></div>`);
    } else if (r) {
      G.sfx('coin');
      G.modal(`<div class="intro"><div><h3>Hadiah login hari ke-${((G.S.login.idx - 1) % 7) + 1}</h3>
        <p class="gift"><b>${r.coins ? r.coins + ' koin' : W.shop.items.find(x => x.id === r.item).name + ' ×' + r.n}</b></p>
        <p>Streak: ${G.streakState().n} hari. ${G.duePatterns().length ? `Ada ${G.duePatterns().length} pola yang waktunya diulang di Kuil Ulangan.` : 'Lanjutkan perjalananmu!'}</p>
        <button class="btn big" data-close>Siap!</button></div></div>`);
    }
    topbar();
    G.initCloud(() => { G.rollDay(); G.applyFuri(); if (!G.inBattle()) G.go(document.body.dataset.screen && SCREENS[document.body.dataset.screen] ? document.body.dataset.screen : 'map'); G.toast('Progres dimuat dari akun Claude'); })
      .then(() => topbar());
    /* hari berganti saat tab tetap terbuka */
    setInterval(() => { if (G.S.day.date !== G.today()) { G.rollDay(); G.claimLogin(); topbar(); } }, 60000);
  };
})();
