/* =========================================================
   GAMBAR: semua karakter digambar dengan SVG (tanpa file gambar).
   ART.sprite(nama, opsi) -> string <svg>
   Untuk monster baru: tambahkan fungsi baru di objek S di bawah.
   ========================================================= */
(function () {
  let uid = 0;
  const g = (id, a, b) => `<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></radialGradient>`;
  const shadow = '<ellipse cx="100" cy="188" rx="58" ry="9" fill="#000" opacity=".18"/>';
  const eyes = (x1, x2, y, r = 7, angry) => `
    <circle cx="${x1}" cy="${y}" r="${r}" fill="#fff"/><circle cx="${x2}" cy="${y}" r="${r}" fill="#fff"/>
    <circle cx="${x1 + 1.5}" cy="${y + 1}" r="${r * .55}" fill="#222"/><circle cx="${x2 + 1.5}" cy="${y + 1}" r="${r * .55}" fill="#222"/>
    <circle cx="${x1 + 3}" cy="${y - 1.5}" r="${r * .2}" fill="#fff"/><circle cx="${x2 + 3}" cy="${y - 1.5}" r="${r * .2}" fill="#fff"/>
    ${angry ? `<path d="M${x1 - 9} ${y - 12} L${x1 + 7} ${y - 6} M${x2 + 9} ${y - 12} L${x2 - 7} ${y - 6}" stroke="#3a1a1a" stroke-width="4" stroke-linecap="round"/>` : ''}`;

  const S = {
    peach(o) {
      const a = 'p' + o.u;
      return `<defs>${g(a, '#ffd1c4', '#ff6f7d')}</defs>${shadow}
        <path d="M60 168 l-10 14 M140 168 l10 14" stroke="#c9485a" stroke-width="8" stroke-linecap="round"/>
        <path d="M100 52 C40 52 30 120 46 146 C60 172 140 172 154 146 C170 120 160 52 100 52Z" fill="url(#${a})"/>
        <path d="M100 56 C92 90 94 130 104 166" stroke="#e85a6c" stroke-width="3" fill="none" opacity=".55"/>
        <path d="M100 54 C96 34 104 24 112 18" stroke="#6b4a2b" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M104 40 C122 20 150 26 156 36 C138 46 118 48 104 40Z" fill="#5fbf5a"/><path d="M106 40 C124 34 140 34 152 36" stroke="#3f9a3d" stroke-width="2" fill="none"/>
        ${eyes(78, 120, 106, 8, true)}
        <path d="M84 134 Q100 146 116 134" stroke="#7a1f2b" stroke-width="4" fill="#7a1f2b"/><path d="M98 138 q6 12 12 0" fill="#ff4d6d"/>
        <ellipse cx="66" cy="124" rx="9" ry="5" fill="#ff4d6d" opacity=".45"/><ellipse cx="134" cy="124" rx="9" ry="5" fill="#ff4d6d" opacity=".45"/>
        <path d="M44 118 q-18 -6 -22 -20 M156 118 q18 -6 22 -20" stroke="#ff6f7d" stroke-width="9" stroke-linecap="round" fill="none"/>`;
    },
    oni(o) {
      const a = 'o' + o.u;
      return `<defs>${g(a, '#ff8a6b', '#c62f2f')}</defs>${shadow}
        <path d="M110 150 l34 -58" stroke="#6b4a2b" stroke-width="10" stroke-linecap="round"/><path d="M134 104 l22 -38" stroke="#4a4a4a" stroke-width="20" stroke-linecap="round"/>
        <circle cx="150" cy="74" r="2.5" fill="#ddd"/><circle cx="142" cy="88" r="2.5" fill="#ddd"/>
        <path d="M70 178 v-24 M130 178 v-24" stroke="#c62f2f" stroke-width="14" stroke-linecap="round"/>
        <rect x="56" y="74" width="88" height="88" rx="40" fill="url(#${a})"/>
        <path d="M58 132 h84 v18 q-42 14 -84 0Z" fill="#ffcf33"/><path d="M68 134 l6 14 M88 134 l6 16 M108 134 l6 16 M128 134 l6 14" stroke="#222" stroke-width="5"/>
        <path d="M100 74 l-8 -28 l16 0Z" fill="#fff4d6" stroke="#d8c59a" stroke-width="2"/>
        <path d="M66 70 q-10 -8 -2 -20 q10 6 16 14 M134 70 q10 -8 2 -20 q-10 6 -16 14" fill="#2b2b2b"/>
        ${eyes(84, 116, 100, 8, true)}
        <path d="M84 120 q16 10 32 0" stroke="#5a1010" stroke-width="4" fill="none"/><path d="M88 121 l4 7 l4 -5 M112 121 l-4 7 l-4 -5" fill="#fff"/>
        <path d="M58 104 q-18 6 -20 24" stroke="#c62f2f" stroke-width="12" stroke-linecap="round" fill="none"/>`;
    },
    kappa(o) {
      const a = 'k' + o.u;
      return `<defs>${g(a, '#9be38a', '#2e9a5a')}</defs>${shadow}
        <ellipse cx="100" cy="128" rx="54" ry="52" fill="#5b7a3a"/><path d="M60 110 l80 0 M58 130 l84 0 M64 150 l72 0" stroke="#3e5a26" stroke-width="3"/>
        <path d="M72 178 v-22 M128 178 v-22" stroke="#2e9a5a" stroke-width="13" stroke-linecap="round"/><path d="M62 182 h20 M118 182 h20" stroke="#2e9a5a" stroke-width="8" stroke-linecap="round"/>
        <ellipse cx="100" cy="132" rx="40" ry="44" fill="url(#${a})"/><ellipse cx="100" cy="146" rx="26" ry="26" fill="#e9f6c9"/>
        <ellipse cx="100" cy="84" rx="48" ry="40" fill="url(#${a})"/>
        <path d="M56 70 l10 -10 l8 8 l10 -12 l8 10 l10 -12 l8 12 l10 -10 l8 10 l10 -8 l6 12" fill="#2e7a46"/>
        <ellipse cx="100" cy="56" rx="26" ry="9" fill="#e6f2f5" stroke="#a7c7cf" stroke-width="3"/>
        ${eyes(82, 118, 84, 9)}
        <path d="M86 102 q14 14 28 0 q-14 -4 -28 0Z" fill="#ffc93c" stroke="#d99a1e" stroke-width="2"/>
        <path d="M146 120 q20 -2 24 -22" stroke="#2e9a5a" stroke-width="11" stroke-linecap="round" fill="none"/>
        <rect x="160" y="70" width="14" height="44" rx="7" fill="#5cbf4a" transform="rotate(18 167 92)"/><path d="M162 72 l10 0" stroke="#e8f5c8" stroke-width="2" transform="rotate(18 167 92)"/>`;
    },
    ura(o) {
      const a = 'u' + o.u;
      return `<defs>${g(a, '#b8473b', '#5a1414')}</defs>${shadow}
        <path d="M150 176 l26 -120" stroke="#3a3a3a" stroke-width="22" stroke-linecap="round"/><path d="M160 130 l26 -96" stroke="#2a2a2a" stroke-width="30" stroke-linecap="round"/>
        ${[0, 1, 2, 3].map(i => `<circle cx="${168 + i * 6}" cy="${118 - i * 22}" r="3" fill="#bbb"/>`).join('')}
        <path d="M64 182 v-26 M124 182 v-26" stroke="#5a1414" stroke-width="18" stroke-linecap="round"/>
        <rect x="40" y="70" width="120" height="104" rx="46" fill="url(#${a})"/>
        <path d="M42 140 h116 v20 q-58 18 -116 0Z" fill="#2b2b2b"/><path d="M50 142 l10 16 M80 142 l8 18 M110 142 l8 18 M140 142 l8 14" stroke="#e6b422" stroke-width="5"/>
        <path d="M60 64 q-6 -30 8 -52 q4 22 14 40Z M140 64 q6 -30 -8 -52 q-4 22 -14 40Z" fill="#f3e6c0" stroke="#bfa66a" stroke-width="2"/>
        <path d="M40 74 q10 -30 60 -30 q50 0 60 30 q-10 -12 -20 -8 q-10 -14 -40 -14 q-30 0 -40 14 q-10 -4 -20 8Z" fill="#1b1b1b"/>
        <circle cx="78" cy="98" r="11" fill="#ffd23f"/><circle cx="122" cy="98" r="11" fill="#ffd23f"/><circle cx="80" cy="100" r="5" fill="#200"/><circle cx="124" cy="100" r="5" fill="#200"/>
        <path d="M62 82 l28 8 M138 82 l-28 8" stroke="#1b1b1b" stroke-width="7" stroke-linecap="round"/>
        <path d="M74 124 q26 16 52 0 l-4 10 q-22 10 -44 0Z" fill="#2a0505"/><path d="M80 125 l5 10 l5 -8 M120 125 l-5 10 l-5 -8" fill="#fff"/>
        <path d="M42 108 q-26 10 -26 40" stroke="#7a1d1d" stroke-width="18" stroke-linecap="round" fill="none"/>`;
    },
    mager(o) {
      const a = 'm' + o.u;
      return `<defs>${g(a, '#c7b4ff', '#7a5cd6')}</defs>${shadow}
        <rect x="18" y="128" width="164" height="54" rx="26" fill="#f4f0ff" stroke="#c9c0e8" stroke-width="4"/>
        <path d="M40 140 q60 18 120 0" stroke="#ddd5f5" stroke-width="4" fill="none"/>
        <ellipse cx="100" cy="122" rx="62" ry="42" fill="url(#${a})"/>
        <path d="M74 84 l6 -22 l12 14 l8 -20 l8 20 l12 -14 l6 22Z" fill="#ffd23f" stroke="#d9a400" stroke-width="2"/>
        <path d="M74 114 q10 8 20 0 M106 114 q10 8 20 0" stroke="#2b1b4a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <ellipse cx="100" cy="134" rx="8" ry="6" fill="#4a2b7a"/>
        <text x="146" y="70" font-size="22" font-family="sans-serif" font-weight="700" fill="#7a5cd6">Z</text><text x="162" y="50" font-size="16" font-family="sans-serif" font-weight="700" fill="#9b84e6">z</text>
        <path d="M48 140 q-12 4 -16 -6" stroke="#7a5cd6" stroke-width="10" stroke-linecap="round" fill="none"/>`;
    },
    slime(o) {
      const a = 's' + o.u;
      return `<defs>${g(a, '#9fe7ff', '#2f8fe0')}</defs>${shadow}
        <path d="M30 178 C30 120 60 70 100 70 C140 70 170 120 170 178Z" fill="url(#${a})"/>
        <path d="M54 120 q8 -30 30 -38" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".7" fill="none"/>
        ${eyes(82, 120, 132, 9)}
        <path d="M90 156 q12 8 24 0" stroke="#164a7a" stroke-width="4" fill="none" stroke-linecap="round"/>
        <circle cx="150" cy="82" r="22" fill="#ff3b3b" stroke="#fff" stroke-width="4"/>
        <text x="150" y="90" text-anchor="middle" font-size="18" font-family="sans-serif" font-weight="800" fill="#fff">99+</text>`;
    },
    daruma(o) {
      const a = 'd' + o.u;
      return `<defs>${g(a, '#ff7a6b', '#c41e2a')}</defs>${shadow}
        <path d="M100 36 C46 36 30 90 34 130 C38 172 162 172 166 130 C170 90 154 36 100 36Z" fill="url(#${a})"/>
        <path d="M60 150 q40 24 80 0" stroke="#ffd23f" stroke-width="6" fill="none"/>
        <path d="M62 120 q38 20 76 0" stroke="#ffd23f" stroke-width="4" fill="none"/>
        <ellipse cx="100" cy="92" rx="44" ry="38" fill="#fff6ea"/>
        <circle cx="82" cy="90" r="12" fill="#fff" stroke="#222" stroke-width="3"/><circle cx="82" cy="90" r="7" fill="#111"/>
        <circle cx="118" cy="90" r="12" fill="#fff" stroke="#222" stroke-width="3"/>
        <path d="M66 70 q16 -12 32 0 M102 70 q16 -12 32 0" stroke="#222" stroke-width="6" fill="none" stroke-linecap="round"/>
        <path d="M80 110 q-14 6 -18 16 M120 110 q14 6 18 16" stroke="#222" stroke-width="5" fill="none" stroke-linecap="round"/>
        <path d="M92 114 q8 6 16 0" stroke="#c41e2a" stroke-width="4" fill="none"/>`;
    },
    ghost(o) {
      const a = 'g' + o.u;
      return `<defs>${g(a, '#ffffff', '#b9c4dd')}</defs>${shadow}
        <path d="M50 170 C40 90 60 40 100 40 C140 40 160 90 150 170 l-14 -12 l-12 14 l-12 -14 l-12 14 l-12 -14 l-12 14 l-12 -14Z" fill="url(#${a})"/>
        <path d="M76 90 q8 -6 16 0 M108 90 q8 -6 16 0" stroke="#334" stroke-width="5" fill="none" stroke-linecap="round"/>
        <ellipse cx="100" cy="118" rx="10" ry="13" fill="#334"/>
        <path d="M40 100 q-16 8 -10 26 M160 100 q16 8 10 26" stroke="#c9d2e8" stroke-width="10" fill="none" stroke-linecap="round"/>
        <text x="150" y="58" font-size="28" fill="#e0533d" font-family="sans-serif" font-weight="800">✕</text>`;
    },
    hero(o) {
      const k = o.costume || { main: '#2f6f8f', trim: '#ffd23f' }, w = o.weapon || { col: '#a0743b' };
      return `${shadow}
        <path d="M150 178 L170 52" stroke="${w.col}" stroke-width="8" stroke-linecap="round"/><circle cx="171" cy="48" r="7" fill="${w.col}"/>
        <path d="M80 182 v-30 M118 182 v-30" stroke="#3b2a1e" stroke-width="13" stroke-linecap="round"/>
        <rect x="50" y="96" width="34" height="54" rx="10" fill="#8a5a33"/><path d="M56 104 h22" stroke="#6b4426" stroke-width="3"/>
        <path d="M66 156 C62 120 70 96 100 96 C130 96 138 120 134 156Z" fill="${k.main}"/>
        <path d="M86 98 l14 30 l14 -30" stroke="${k.trim}" stroke-width="6" fill="none"/>
        <rect x="64" y="132" width="72" height="10" rx="4" fill="${k.trim}"/>
        <circle cx="100" cy="76" r="27" fill="#ffd9b8"/>
        <circle cx="90" cy="78" r="4" fill="#222"/><circle cx="111" cy="78" r="4" fill="#222"/>
        <path d="M92 90 q8 6 16 0" stroke="#7a3b2b" stroke-width="3" fill="none" stroke-linecap="round"/>
        <ellipse cx="83" cy="86" rx="5" ry="3" fill="#ff9a8a" opacity=".6"/><ellipse cx="118" cy="86" rx="5" ry="3" fill="#ff9a8a" opacity=".6"/>
        <path d="M44 66 L100 30 L156 66 Q100 58 44 66Z" fill="#e3c26b" stroke="#b8963f" stroke-width="3"/>
        <path d="M70 52 L100 34 L130 52" stroke="#c9a54e" stroke-width="2" fill="none"/>
        <path d="M134 112 q14 10 20 -4" stroke="${k.main}" stroke-width="11" stroke-linecap="round" fill="none"/>`;
    }
  };

  window.ART = {
    sprite(name, opt = {}) {
      const f = S[name] || S.ghost;
      return `<svg viewBox="0 0 200 200" class="sprite" aria-hidden="true">${f(Object.assign({ u: ++uid }, opt))}</svg>`;
    },
    /* latar battle per tempat */
    scene(stage) {
      const u = ++uid, sky = (stage && stage.sky) || ['#7fd3e6', '#fff1d6'], t = (stage && stage.scene) || 'castle';
      const night = t === 'night';
      let mid = '';
      if (t === 'castle') mid = `<g fill="#2b2b38" opacity=".5"><rect x="610" y="150" width="120" height="70"/><path d="M590 150 h160 l-24 -26 h-112Z"/><rect x="630" y="100" width="80" height="26"/><path d="M612 100 h116 l-22 -26 h-72Z"/><rect x="650" y="56" width="40" height="20"/><path d="M636 56 h68 l-34 -26Z"/></g>`;
      if (t === 'canal') mid = `<g>${[0, 1, 2, 3, 4].map(i => `<rect x="${430 + i * 70}" y="140" width="60" height="70" fill="#f7f4ec" stroke="#2b2b38" stroke-width="3"/><path d="M${424 + i * 70} 142 h72 l-10 -20 h-52Z" fill="#2b2b38"/><path d="M${430 + i * 70} 190 h60" stroke="#2b2b38" stroke-width="6" stroke-dasharray="6 6"/>`).join('')}</g><path d="M380 100 q10 40 -6 110 M396 100 q-30 40 -10 100" stroke="#5fa35a" stroke-width="4" fill="none"/>`;
      if (t === 'port') mid = `<g><rect x="560" y="170" width="160" height="40" fill="#5b4a3a"/><path d="M590 170 v-60 l50 50Z" fill="#fff"/><rect x="586" y="110" width="4" height="60" fill="#5b4a3a"/></g><path d="M300 210 C330 120 420 100 470 160 L470 210Z" fill="#4f8a5a"/><path d="M386 118 h30 l-15 -14Z" fill="#9b3a2a"/>`;
      if (t === 'night') mid = `${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 800}" cy="${(i * 53) % 120 + 8}" r="${i % 3 ? 1.5 : 2.6}" fill="#fff" opacity=".9"/>`).join('')}<path d="M540 160 a40 40 0 0 1 80 0Z" fill="#dfe4ff"/><rect x="560" y="160" width="40" height="40" fill="#cfd5f5"/>`;
      if (t === 'beach') mid = `<circle cx="420" cy="60" r="34" fill="#ffe680"/><path d="M0 214 q200 -20 400 0 t400 0 v60 h-800Z" fill="#f3dca0"/>`;
      return `<svg viewBox="0 0 800 300" preserveAspectRatio="xMidYMax slice" class="scene" aria-hidden="true">
        <defs><linearGradient id="sk${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient></defs>
        <rect width="800" height="300" fill="url(#sk${u})"/>
        ${night ? '<circle cx="120" cy="60" r="26" fill="#fff8d6"/>' : '<circle cx="120" cy="70" r="30" fill="#fff" opacity=".7"/>'}
        <path d="M0 200 L120 110 L220 170 L340 90 L470 180 L600 120 L800 190 V300 H0Z" fill="${night ? '#3a3f7a' : '#9cc7b6'}" opacity=".8"/>
        <path d="M0 220 L160 160 L300 210 L460 150 L640 210 L800 170 V300 H0Z" fill="${night ? '#2c2f60' : '#6fae8e'}"/>
        <g transform="translate(${{castle:-260,canal:-120,port:-150,night:-170}[t]||0} 0)">${mid}</g>
        <rect y="210" width="800" height="90" fill="${night ? '#24264d' : t === 'beach' ? '#4fc1e0' : t === 'canal' || t === 'port' ? '#4f9fc9' : '#8fc46a'}"/>
        <path d="M0 236 q100 -10 200 0 t200 0 t200 0 t200 0" stroke="#fff" stroke-width="3" fill="none" opacity=".35"/>
      </svg>`;
    },
    /* gambar kartu rekan */
    card(c, opt = {}) {
      const u = ++uid, R = window.WORLD.rarity[c.rar].color;
      return `<svg viewBox="0 0 120 160" class="cardart" aria-hidden="true">
        <defs><linearGradient id="cg${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c.col}"/><stop offset="1" stop-color="#1d2340"/></linearGradient></defs>
        <rect x="3" y="3" width="114" height="154" rx="12" fill="url(#cg${u})" stroke="${R}" stroke-width="6"/>
        <circle cx="60" cy="66" r="38" fill="#fff" opacity=".16"/>
        ${opt.evo ? `<circle cx="60" cy="66" r="44" fill="none" stroke="#ffd23f" stroke-width="3" stroke-dasharray="4 5"/>` : ''}
        <text x="60" y="84" text-anchor="middle" font-size="50" font-weight="800" fill="#fff" font-family="'Dela Gothic One','M PLUS Rounded 1c',sans-serif">${c.glyph}</text>
        <rect x="10" y="118" width="100" height="30" rx="8" fill="#000" opacity=".35"/>
        <text x="60" y="139" text-anchor="middle" font-size="16" font-weight="800" fill="${R}" font-family="sans-serif">${c.rar}${opt.evo ? '✦' : ''}</text>
      </svg>`;
    },
    chest() {
      return `<svg viewBox="0 0 120 100" class="sprite" aria-hidden="true"><rect x="14" y="40" width="92" height="50" rx="6" fill="#a0612b" stroke="#5a3415" stroke-width="4"/><path d="M14 44 q46 -40 92 0Z" fill="#c07a38" stroke="#5a3415" stroke-width="4"/><rect x="52" y="46" width="16" height="20" rx="3" fill="#ffd23f" stroke="#a07a00" stroke-width="3"/><path d="M14 64 h92" stroke="#5a3415" stroke-width="4"/></svg>`;
    }
  };
})();
