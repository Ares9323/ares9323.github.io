// Vaporwave header: sky, striped sun, low-poly mountain layers, moving grid.
// Everything is drawn on one canvas; no images.
(() => {
  const canvas = document.getElementById('scene');
  const ctx = canvas.getContext('2d');
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- helpers ----------
  const rng = (seed) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (e0, e1, x) => {
    const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
    return t * t * (3 - 2 * t);
  };

  let W = 0, H = 0, HZ = 0, dpr = 1;

  // ---------- theme (data in themes.js) ----------
  const THEME_LABEL = { main: 'Main', blender: 'Blender', unreal: 'Unreal', dnd: 'D&D', bar: 'Bar', apps: 'Apps' };
  // The layout fixes the theme per category with <html data-theme="...">; the switcher is the
  // free-preview mode, used only when no theme is forced.
  const FORCED = window.VAPOR_THEMES[document.documentElement.dataset.theme] ? document.documentElement.dataset.theme : null;
  const themeName = FORCED || (() => {
    let n = new URLSearchParams(location.search).get('theme');
    try {
      if (window.VAPOR_THEMES[n]) localStorage.setItem('vapor-theme', n);
      else n = localStorage.getItem('vapor-theme');
    } catch (e) { /* storage blocked */ }
    return window.VAPOR_THEMES[n] ? n : 'main';
  })();
  const T = window.VAPOR_THEMES[themeName];
  document.documentElement.dataset.theme = themeName;
  for (const k in T.css) document.documentElement.style.setProperty(k, T.css[k]);
  const subEl = document.querySelector('.hero-sub');
  if (subEl && !subEl.textContent.trim()) subEl.textContent = T.sub;
  const sw = document.createElement('nav');
  sw.className = 'theme-switch';
  sw.setAttribute('aria-label', 'Theme');
  for (const n in THEME_LABEL) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = THEME_LABEL[n];
    if (n === themeName) b.setAttribute('aria-pressed', 'true');
    b.addEventListener('click', () => {
      try { localStorage.setItem('vapor-theme', n); } catch (e) { /* ignore */ }
      const u = new URL(location.href);
      u.searchParams.delete('theme');
      location.href = u.toString();
    });
    sw.appendChild(b);
  }
  if (!FORCED) document.body.appendChild(sw);

  // ---------- static scene data ----------
  const r = rng(7);
  const stars = Array.from({ length: 150 }, () => ({
    x: r(), y: r() * 0.55, s: 0.3 + r() * 1.3, p: r() * 6.28, f: 0.4 + r() * 1.6,
  }));
  // zodiac wheel: the 13 constellations (zodiac.js) turn around the sun, the one the Sun is in today sits on top.
  // Astronomical boundaries (day of year, non leap): each constellation starts on its day.
  const ZODIAC_ORDER = ['capricornus', 'aquarius', 'pisces', 'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpius', 'ophiuchus', 'sagittarius'];
  const ZODIAC_START = [20, 47, 70, 108, 133, 172, 201, 222, 259, 303, 327, 333, 352];
  const WHEEL = ZODIAC_ORDER.map((n, i) => {
    const z = window.ZODIAC[n];
    return { lines: z.l, stars: z.s.map(([x, y, s], j) => ({ x, y, s: 1.1 + s * 0.4, p: (i * 7 + j) * 2.399 % 6.28 })) };
  });
  // fractional slot index: whole number = that constellation centred on top, in between = turning to the next
  function zodiacPos(date) {
    const day = (date - new Date(date.getFullYear(), 0, 1)) / 864e5 + 1;
    const n = ZODIAC_START.length;
    const mid = ZODIAC_START.map((d, i) => { const e = ZODIAC_START[(i + 1) % n] + (i === n - 1 ? 365 : 0); return (d + e) / 2; });
    const dd = day < mid[0] ? day + 365 : day;
    let i = n - 1;
    while (i > 0 && mid[i] > dd) i--;
    const next = i === n - 1 ? mid[0] + 365 : mid[i + 1];
    return i + (dd - mid[i]) / (next - mid[i]);
  }
  const zodiacF = zodiacPos(new Date());
  const streaks = Array.from({ length: 28 }, () => ({
    x: r(), y: 0.04 + r() * 0.55, w: 0.08 + r() * 0.4, h: 1 + r() * 2.5, a: 0.04 + r() * 0.1, v: 0.002 + r() * 0.006,
  }));
  // moons: new colours and places on every reload, one or two per side, never in the middle.
  // mx: x on phones (the sun is bigger there); stack: how high it stops when scrolled, so two
  // moons on the same side don't overlap
  const moonPals = T.moons.slice().sort(() => Math.random() - 0.5);
  const planets = [];
  for (const side of [-1, 1]) {
    const n = Math.random() < 0.5 ? 1 : 2;
    for (let j = 0; j < n; j++) {
      const rnd = Math.random;
      const u = n === 1 ? rnd() : (j + rnd()) / 2;                 // two moons: one in each half of the zone
      const x = 0.06 + u * 0.24, mx = 0.07 + u * 0.08;             // distance from the nearer edge
      planets.push({
        x: side < 0 ? x : 1 - x,
        mx: side < 0 ? mx : 1 - mx,
        y: n === 1 ? 0.18 + rnd() * 0.25 : j === 0 ? 0.14 + rnd() * 0.1 : 0.34 + rnd() * 0.1,
        r: 0.035 + rnd() * 0.025,
        stack: n === 2 && j === 0 ? 1 : 0,
        cols: moonPals[planets.length],
      });
    }
  }

  // ground perspective, shared by the grid, the side banks and the moving mountains:
  // a ground point at depth z sits at y = HZ + g*C/z, lateral X (in grid cells) at x = W/2 + X*cell*C/z
  const C = 4;          // depth of the bottom edge of the screen
  const SPEED = 0.45;   // cells per second towards the viewer (grid, banks and mountains alike)
  const Z_FAR = 36, Z_NEAR = 1.2;
  const fr = rng(99);

  // ---------- neon sprites on the banks ----------
  // Codex-made neon figures (props/*.png, black background). They are drawn with 'lighter' so the
  // black vanishes and the glow stays. Images face right and are cropped with the feet at the bottom.
  // h = height in grid cells.
  // Sprites of the theme (themes.js). A tint recolours the figure (luminance kept) to one colour.
  function loadProp(def) {
    const img = new Image();
    const prop = { h: def.h, src: null, kind: def.k };
    img.onload = () => {
      prop.src = img;
      if (!def.tint) return;
      try {
        const c = document.createElement('canvas');
        c.width = img.naturalWidth; c.height = img.naturalHeight;
        const x = c.getContext('2d');
        x.filter = 'grayscale(1) contrast(1.3) brightness(1.7)';
        x.drawImage(img, 0, 0);
        x.filter = 'none';
        x.globalCompositeOperation = 'multiply';
        x.fillStyle = def.tint;
        x.fillRect(0, 0, c.width, c.height);
        prop.src = c;
      } catch (e) { /* keep the original colours */ }
    };
    img.src = '/assets/vapor/props/' + def.cat + '/' + def.k + '.png';
    return prop;
  }
  const PROP_LIST = T.props.map(loadProp);
  // props stand at regular intervals on both banks (the two sides offset by one slot), same gap from the
  // road. Kinds cycle through the list; the step per lap is coprime with its length so every slot visits all.
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const PROP_STEP = (() => { let k = 4; while (gcd(k, PROP_LIST.length) !== 1) k++; return k; })();
  const PROP_N = 16;
  const PROP_DX = 1.5;   // gap between the road edge and the figure's feet, in cells
  const propSeed = Math.floor(Math.random() * 1000);   // different start on every page load
  const propFlow = Array.from({ length: PROP_N }, (_, i) => ({
    idx: i, side: i % 2 ? 1 : -1, z0: ((i + 0.5) / PROP_N) * (Z_FAR - Z_NEAR), cycle: null, k: propSeed + i * 3, prop: null, dx: PROP_DX,
  }));
  function repick(m) {
    if (m.prop) m.k += PROP_STEP;
    // never the same figure as the slots next to it (two ahead and two behind, both banks)
    const near = [-2, -1, 1, 2].map((o) => propFlow[(m.idx + o + PROP_N) % PROP_N]).filter((n) => n !== m && n.prop);
    for (let tries = 0; tries < PROP_LIST.length; tries++) {
      const cand = PROP_LIST[m.k % PROP_LIST.length];
      if (!near.some((n) => n.prop.kind === cand.kind)) break;
      m.k++;
    }
    m.prop = PROP_LIST[m.k % PROP_LIST.length];
  }
  propFlow.forEach(repick);


  const centrePal = T.pyr;

  // ---------- drawing ----------

  // a pyramid seen slightly from the side: two faces meeting at the front corner,
  // the face turned towards the sun (screen centre) is the lit one
  function drawPyramid(cx, base, h, w, k, pal) {
    const A = [cx + k * w * 0.3, base - h];
    const L = [cx - w, base], R = [cx + w, base], F = [cx + k * w, base];
    const litRight = k < 0;
    const faces = [[L, F], [F, R]];
    for (let i = 0; i < 2; i++) {
      const [a, b] = faces[i];
      const cols = (i === 1) === litRight ? pal.lit : pal.dark;
      const g = ctx.createLinearGradient(0, base - h, 0, base);
      g.addColorStop(0, cols[0]);
      g.addColorStop(1, cols[1]);
      ctx.beginPath();
      ctx.moveTo(A[0], A[1]); ctx.lineTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(L[0], L[1]); ctx.lineTo(A[0], A[1]); ctx.lineTo(R[0], R[1]);
    ctx.moveTo(A[0], A[1]); ctx.lineTo(F[0], F[1]);
    // stone courses
    for (let j = 1; j < 5; j++) {
      const f = j / 5;
      const y = base - h + h * f;
      ctx.moveTo(lerp(A[0], L[0], f), y);
      ctx.lineTo(lerp(A[0], F[0], f), y);
      ctx.lineTo(lerp(A[0], R[0], f), y);
    }
    ctx.strokeStyle = pal.line;
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // one neon sprite: (x, base) = feet, hpx = height in px; faces the road
  function drawNeon(x, base, hpx, prop, side) {
    const img = prop.src;
    if (!img) return;
    const w = hpx * (img.width / img.height);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.translate(x, base);
    if (side > 0) ctx.scale(-1, 1);          // left bank faces right, right bank faces left
    ctx.drawImage(img, -w / 2, -hpx, w, hpx);
    ctx.restore();
  }


  // the emblem (logos.js) printed on the sun in the dark sky colour, as a negative
  const logoPaths = {};
  function cutLogo(name, rad) {
    const L = window.VAPOR_LOGOS && window.VAPOR_LOGOS[name];
    if (!L) return;
    const parts = logoPaths[name] || (logoPaths[name] = L.parts.map((p) => ({ path: new Path2D(p.d), m: p.m })));
    const [bx, by, bw, bh] = L.box;
    const sc = (rad * 2 * 0.8) / Math.max(bw, bh);
    octx.save();
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    octx.translate(rad - (bx + bw / 2) * sc, rad - (by + bh / 2) * sc);
    octx.scale(sc, sc);
    octx.globalCompositeOperation = 'source-over';
    octx.globalAlpha = 0.85;
    octx.fillStyle = T.sky[2];
    for (const p of parts) {
      octx.save();
      if (p.m) octx.transform(p.m[0], 0, 0, p.m[0], p.m[1], p.m[2]);
      octx.fill(p.path);
      octx.restore();
    }
    octx.restore();
  }

  // striped orb (sun and planets) rendered on an offscreen canvas so the gaps are transparent
  const off = document.createElement('canvas');
  const octx = off.getContext('2d');
  function drawOrb(x, y, rad, cols, from, n, phase, logo) {
    const s = Math.ceil(rad * 2 * dpr) + 2;
    if (off.width < s || off.height < s) { off.width = off.height = s; }
    octx.setTransform(1, 0, 0, 1, 0, 0);
    octx.clearRect(0, 0, off.width, off.height); // full clear: drawImage can sample past the source rect
    octx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const g = octx.createLinearGradient(0, 0, 0, rad * 2);
    g.addColorStop(0, cols[0]);
    g.addColorStop(0.55, cols[1]);
    g.addColorStop(1, cols[2]);
    octx.fillStyle = g;
    octx.beginPath();
    octx.arc(rad, rad, rad, 0, Math.PI * 2);
    octx.fill();
    octx.globalCompositeOperation = 'destination-out';
    for (let i = -1; i < n; i++) {
      const u = from + ((i + phase) / n) * (1 - from);
      if (u < from) continue;
      const k = (u - from) / (1 - from);
      octx.fillRect(0, u * rad * 2, rad * 2, lerp(0.6, rad * 0.075, k));
    }
    if (logo) cutLogo(logo, rad);
    octx.globalCompositeOperation = 'source-over';
    ctx.drawImage(off, 0, 0, s, s, x - rad, y - rad, s / dpr, s / dpr);
  }

  function drawSky(t, sy) {
    const g = ctx.createLinearGradient(0, 0, 0, HZ);
    g.addColorStop(0, T.sky[0]);
    g.addColorStop(0.45, T.sky[1]);
    g.addColorStop(0.8, T.sky[2]);
    g.addColorStop(1, T.sky[3]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, HZ + 2);

    const syS = sy * 0.5;
    for (const s of stars) {
      ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * s.f + s.p));
      ctx.fillStyle = T.star;
      ctx.fillRect(s.x * W, s.y * HZ + syS, s.s, s.s);
    }
    ctx.globalAlpha = 1;
    // zodiac wheel around the sun: the current constellation sits on top, in the box it always had
    const sr = sunRad();
    const sunTop = HZ - sr * 1.5;
    const S = Math.max(0, Math.min(HZ * 0.4, sunTop - HZ * 0.1));
    const slotY = HZ * 0.04 + S / 2;
    const wR = Math.max(1, HZ - sr * 0.5 - slotY);
    const wx = W / 2;
    const cy = Math.min(HZ - sr * 0.5 + sy * 0.4, HZ - sr * 0.2);
    const n = WHEEL.length;
    for (let i = 0; i < n; i++) {
      let d = ((i - zodiacF + n / 2) % n + n) % n - n / 2;
      if (Math.abs(d) > 4.6) continue; // past the side (3.25) they keep sinking until the horizon hides them
      const ang = d * Math.PI * 2 / n;
      const near = Math.max(0, 1 - Math.abs(d));
      const size = S * (0.4 + 0.6 * near);
      ctx.save();
      ctx.translate(wx + Math.sin(ang) * wR, cy - Math.cos(ang) * wR);
      ctx.rotate(ang);
      ctx.globalAlpha = 0.45 + 0.55 * near;
      const z = WHEEL[i];
      ctx.beginPath();
      for (const l of z.lines) {
        ctx.moveTo(l[0] * size, l[1] * size);
        for (let k = 2; k < l.length; k += 2) ctx.lineTo(l[k] * size, l[k + 1] * size);
      }
      ctx.strokeStyle = `rgba(${T.zLine},.28)`;
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = `rgba(${T.zLine2},.7)`;
      ctx.lineWidth = 1;
      ctx.stroke();
      for (const st of z.stars) {
        const x = st.x * size, y = st.y * size;
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + st.p);
        const R = st.s * (3.2 + pulse * 1.6);
        const rg = ctx.createRadialGradient(x, y, 0, x, y, R);
        rg.addColorStop(0, `rgba(${T.zStar},${0.75 + pulse * 0.25})`);
        rg.addColorStop(0.25, `rgba(${T.zGlow},${0.25 + pulse * 0.35})`);
        rg.addColorStop(1, `rgba(${T.zGlow0},0)`);
        ctx.fillStyle = rg;
        ctx.fillRect(x - R, y - R, R * 2, R * 2);
      }
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    const unit = Math.min(W, H);
    planets.forEach((p, i) => {
      // they follow the page down, so they stay in view while scrolling, but never go under the horizon
      const rad = p.r * unit;
      const x = (W < 700 ? p.mx : p.x) * W;
      // over the name only if they share its columns; otherwise they can come down near the horizon
      const overName = Math.abs(x - W / 2) < titleW / 2 + rad;
      const floor = overName ? HZ - titleH * 1.1 : HZ - rad * 0.4;
      const low = Math.max(p.y * HZ, floor - rad * (1 + p.stack * 2.4));
      const y = Math.min(p.y * HZ + sy * 0.95, low);
      drawOrb(x, y, rad, p.cols, 0.5, 5, (t * 0.12 + i * 0.37) % 1);
    });
  }

  const sunRad = () => Math.min(W < 700 ? W * 0.3 : W * 0.17, HZ * 0.42); // bigger on phones

  let sunImg = null;
  function drawSun(t, sy) {
    const rad = sunRad();
    const x = W / 2;
    const y = Math.min(HZ - rad * 0.5 + sy * 0.4, HZ - rad * 0.2); // never sinks below the horizon
    const glow = ctx.createRadialGradient(x, y, rad * 0.8, x, y, rad * 1.7);
    glow.addColorStop(0, `rgba(${T.sunGlow},.45)`);
    glow.addColorStop(1, `rgba(${T.sunGlow},0)`);
    ctx.fillStyle = glow;
    ctx.fillRect(x - rad * 1.7, y - rad * 1.7, rad * 3.4, rad * 3.4);
    if (T.sunImg) {
      if (!sunImg) { sunImg = new Image(); sunImg.src = T.sunImg.src; }
      if (sunImg.complete && sunImg.naturalWidth) {
        const h = rad * T.sunImg.scale / 1.2, w = h * sunImg.naturalWidth / sunImg.naturalHeight;
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.9 + 0.1 * Math.sin(t * 1.3);
        ctx.drawImage(sunImg, x - w / 2, y - h / 2, w, h);
        ctx.restore();
      }
    } else drawOrb(x, y, rad, T.sun, 0.42, 9, (t * 0.12) % 1, T.logo);
    return { rad, y };
  }

  function drawStreaks(t, sy) {
    for (const s of streaks) {
      const x = ((s.x + t * s.v) % 1.4 - 0.2) * W;
      ctx.fillStyle = `rgba(${T.streak},${s.a})`;
      ctx.fillRect(x, s.y * HZ + sy * 0.5, s.w * W, s.h);
    }
  }

  function drawGround(t) {
    const g = H - HZ;
    const fill = ctx.createLinearGradient(0, HZ, 0, H);
    fill.addColorStop(0, T.ground[0]);
    fill.addColorStop(1, T.ground[1]);
    ctx.fillStyle = fill;
    ctx.fillRect(0, HZ, W, g);
    const pool = ctx.createRadialGradient(W / 2, H, 0, W / 2, H, g * 1.3);
    pool.addColorStop(0, `rgba(${T.pool},.45)`);
    pool.addColorStop(1, `rgba(${T.pool},0)`);
    ctx.fillStyle = pool;
    ctx.fillRect(0, HZ, W, g);

    // grid in simple perspective: y = HZ + g*C/z
    const frac = (t * SPEED) % 1;
    const cell = cellWidth();
    ctx.beginPath();
    for (let k = 0; k < 60; k++) {
      const z = C + k - frac;
      const y = HZ + (g * C) / z;
      if (y > H + 4) continue;
      if ((g * C) / (z * (z + 1)) < 3.5) break; // lines closer than ~3px just make moiré
      ctx.moveTo(0, y); ctx.lineTo(W, y);
    }
    const n = Math.ceil(W / 2 / cell) * 5;
    for (let i = -n; i <= n; i++) {
      ctx.moveTo(W / 2, HZ);
      ctx.lineTo(W / 2 + (i + 0.5) * cell, H);
    }
    const fade = ctx.createLinearGradient(0, HZ, 0, H);
    fade.addColorStop(0, `rgba(${T.grid},0)`);
    fade.addColorStop(0.1, `rgba(${T.grid},.12)`);
    fade.addColorStop(0.4, `rgba(${T.grid},.7)`);
    fade.addColorStop(1, `rgba(${T.grid},1)`);
    ctx.strokeStyle = fade;
    ctx.globalAlpha = 0.25;
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.lineWidth = 1.3;
    ctx.stroke();
    farLines(g, frac, 0, `rgba(${T.grid},.55)`);

    // teal banks on both sides of the road, with their own moving lines
    const edge = ROAD * cell;
    const bank = ctx.createLinearGradient(0, HZ, 0, H);
    bank.addColorStop(0, T.bank[0]);
    bank.addColorStop(0.35, T.bank[1]);
    bank.addColorStop(1, T.bank[2]);
    ctx.fillStyle = bank;
    for (const sd of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(W / 2, HZ);
      ctx.lineTo(W / 2 + sd * edge, H);
      ctx.lineTo(W / 2 + sd * W, H);
      ctx.lineTo(W / 2 + sd * W, HZ);
      ctx.closePath();
      ctx.fill();
    }
    ctx.beginPath();
    for (let k = 0; k < 60; k++) {
      const z = C + k - frac;
      const y = HZ + (g * C) / z;
      if (y > H + 4) continue;
      if ((g * C) / (z * (z + 1)) < 3.5) break;
      const xe = (edge * C) / z;
      ctx.moveTo(0, y); ctx.lineTo(W / 2 - xe, y);
      ctx.moveTo(W / 2 + xe, y); ctx.lineTo(W, y);
    }
    for (let i = 1; i < 300; i++) {
      const x = (ROAD + i * 1.5) * cell;
      if (x > W * 12) break;
      ctx.moveTo(W / 2, HZ); ctx.lineTo(W / 2 - x, H);
      ctx.moveTo(W / 2, HZ); ctx.lineTo(W / 2 + x, H);
    }
    const bl = ctx.createLinearGradient(0, HZ, 0, H);
    bl.addColorStop(0, `rgba(${T.bankLine},0)`);
    bl.addColorStop(0.12, `rgba(${T.bankLine},.22)`);
    ctx.strokeStyle = bl;
    ctx.lineWidth = 1;
    ctx.stroke();
    farLines(g, frac, edge, `rgba(${T.bankLine},.22)`);
    // bright road edges
    ctx.beginPath();
    ctx.moveTo(W / 2, HZ); ctx.lineTo(W / 2 - edge, H);
    ctx.moveTo(W / 2, HZ); ctx.lineTo(W / 2 + edge, H);
    // the edges fade in from the vanishing point, so no bright tip sits on the horizon
    const hi = T.edgeHi.replace('#', '');
    const hiRGB = [0, 2, 4].map((i) => parseInt(hi.slice(i, i + 2), 16)).join(',');
    const eg = ctx.createLinearGradient(0, HZ, 0, H);
    eg.addColorStop(0, `rgba(${T.edge},0)`);
    eg.addColorStop(0.1, `rgba(${T.edge},.3)`);
    ctx.strokeStyle = eg;
    ctx.lineWidth = 6;
    ctx.stroke();
    const eg2 = ctx.createLinearGradient(0, HZ, 0, H);
    eg2.addColorStop(0, `rgba(${hiRGB},0)`);
    eg2.addColorStop(0.12, `rgba(${hiRGB},1)`);
    ctx.strokeStyle = eg2;
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // horizon glow
    const hz = ctx.createLinearGradient(0, HZ - 6, 0, HZ + 6);
    hz.addColorStop(0, `rgba(${T.horizon},0)`);
    hz.addColorStop(0.5, `rgba(${T.horizonHi},.9)`);
    hz.addColorStop(1, `rgba(${T.horizon},0)`);
    ctx.fillStyle = hz;
    ctx.fillRect(0, HZ - 6, W, 12);
  }

  // the horizontal lines too dense for the main pass (under ~3.5px apart), drawn thinner and
  // fading out towards the horizon instead of stopping abruptly. With `edge` > 0 they skip the road.
  function farLines(g, frac, edge, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    for (let k = 0; k < 400; k++) {
      const z = C + k - frac;
      const gap = (g * C) / (z * (z + 1));
      if (gap >= 3.5) continue;
      if (gap < 1.1) break;
      const y = HZ + (g * C) / z;
      ctx.globalAlpha = smooth(1.1, 3.5, gap);
      ctx.beginPath();
      if (edge > 0) {
        const xe = (edge * C) / z;
        ctx.moveTo(0, y); ctx.lineTo(W / 2 - xe, y);
        ctx.moveTo(W / 2 + xe, y); ctx.lineTo(W, y);
      } else {
        ctx.moveTo(0, y); ctx.lineTo(W, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  const cellWidth = () => ((H - HZ) / (C + 1)) * 1.7; // grid cell width at the bottom edge

  // neon figures on the teal banks: they move with the ground, from the horizon towards the viewer
  function drawFlow(t) {
    const g = H - HZ;
    const cell = cellWidth();
    const span = Z_FAR - Z_NEAR;
    for (const m of propFlow) {
      const d = m.z0 + t * SPEED;
      const cycle = Math.floor(d / span);
      if (m.cycle !== null && cycle !== m.cycle) repick(m);
      m.cycle = cycle;
      m.z = Z_FAR - (d - cycle * span);
    }
    const order = propFlow.slice().sort((a, b) => b.z - a.z); // far to near
    for (const m of order) {
      const s = (cell * C) / m.z;               // screen px per cell at this depth
      const base = HZ + (g * C) / m.z;
      ctx.globalAlpha = smooth(Z_FAR, Z_FAR * 0.75, m.z);
      drawNeon(W / 2 + m.side * (ROAD + m.dx) * s, base, m.prop.h * s * 1.45, m.prop, m.side);
    }
    ctx.globalAlpha = 1;
  }

  const title = document.querySelector('.hero-title');
  const sub = document.querySelector('.hero-sub');
  const hero = document.querySelector('.hero');
  const below = [...document.querySelectorAll('.content, .footer')];
  let titleH = 0, titleW = 0, dockTop = 0;
  const DOCK_PAD = 22;   // desktop: padding above and below the name
  let DOCK_SCALE = 0.62;   // docked, the name and the subtitle shrink to this fraction of their size
  let padTop = DOCK_PAD, padBot = DOCK_PAD;   // equal pads keep the name and subtitle centred in the docked strip

  function render(t) {
    // the sky above the horizon stays docked at the top of the viewport; scrolling only fades the road
    // the sky scrolls away first; the strip with the sun, the name and the horizon then stays docked and the road fades
    const p = smooth(dockTop, dockTop + H * 0.4, window.scrollY);
    const pT = smooth(0, Math.max(1, dockTop), window.scrollY);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, W, HZ + 2);
    ctx.clip();
    const sy = window.scrollY;
    drawSky(t, sy);
    const sun = drawSun(t, sy);
    drawStreaks(t, sy);
    // the pyramid in front of the sun (the ground drawn next hides the part below HZ)
    const ph = sun.rad * 0.9;
    if (T.pyramid) drawPyramid(W / 2, HZ + ph * 0.45, ph, sun.rad * 0.65, 0, centrePal);
    ctx.restore();
    drawGround(t);
    drawFlow(t);
    if (p > 0) {
      // the road dissolves slowly: erase it by the scroll progress, keeping the horizon glow
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = `rgba(0,0,0,${p})`;
      ctx.fillRect(0, HZ + 1, W, H - HZ);
      ctx.globalCompositeOperation = 'source-over';
    }
    hero.style.setProperty('--road', (1 - p).toFixed(3));
    // the page content never shows under the road: both are cut at one line, which rises from the hero's bottom to the horizon
    const hr = hero.getBoundingClientRect();
    const line = lerp(hr.top + H, hr.top + HZ + 1, p);
    hero.style.clipPath = `inset(0 0 ${Math.max(0, hr.top + H - line).toFixed(1)}px 0)`;
    for (const el of below) el.style.clipPath = `inset(${Math.max(0, line - el.getBoundingClientRect().top).toFixed(1)}px 0 0 0)`;

    if (title) title.style.setProperty('--glow', smooth(0, H * 0.25, window.scrollY).toFixed(3));
    // at rest the name sits on the sun; docked, name and subtitle sit centred in the strip above the horizon
    const onSun = sun.y - sun.rad * 0.2;
    const subH = sub ? sub.offsetHeight : 0;
    const sc = lerp(1, DOCK_SCALE, pT);
    const dockY = dockTop + padTop + titleH * DOCK_SCALE * 0.5;
    const ty = lerp(onSun, Math.min(onSun, dockY), pT);
    if (title) title.style.transform = `translate(-50%, -50%) translateY(${ty}px) scale(${sc.toFixed(3)})`;
    if (sub) {
      sub.style.setProperty('--show', '1');
      sub.style.transform = `translate(-50%, -50%) translateY(${ty + (titleH * 0.5 + subH * 0.5 + 6) * sc}px) scale(${sc.toFixed(3)})`;
    }
  }

  // ---------- sizing and loop ----------
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth;
    H = canvas.clientHeight;
    HZ = Math.round(H * 0.6);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    titleH = title ? title.offsetHeight : 0;
    titleW = title ? title.offsetWidth : 0;
    const subH0 = sub ? sub.offsetHeight : 0;
    const phone = W < 700;
    padTop = padBot = phone ? 16 : DOCK_PAD;
    // desktop: the fixed menu bar covers the top of the strip, so the name docks below it
    const bar = document.querySelector('.sitenav');
    if (bar && getComputedStyle(bar).position === 'fixed') padTop += bar.offsetHeight;
    // docked strip: pad, name, subtitle, pad, ending on the horizon
    dockTop = Math.max(0, Math.round(HZ - (padTop + padBot + (titleH + 6 + subH0) * DOCK_SCALE)));
    // enough page height to finish the whole dock + fade even when the content is short
    document.body.style.minHeight = (window.innerHeight + dockTop + Math.round(H * 0.4) + 2) + 'px';
    hero.style.top = -dockTop + 'px';  // sticky: the part above dockTop scrolls off, the rest stays
    // anchors (/#curriculum) land below the docked strip instead of under it
    document.documentElement.style.scrollPaddingTop = (HZ - dockTop + 16) + 'px';
    // road edges on a grid line, about a third of the width at the bottom (at least 1.5 cells)
    ROAD = Math.max(1, Math.round((W * 0.32) / cellWidth() - 0.5)) + 1.5; // +1: one extra square per side
  }

  let visible = true;
  let raf = 0;
  const t0 = performance.now();
  const frame = (now) => {
    render((now - t0) / 1000);
    raf = visible && !reduceMotion ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };

  new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); }).observe(canvas);
  window.addEventListener('resize', () => { resize(); kick(); });
  // with reduced motion, still redraw for the scroll parallax
  if (reduceMotion) window.addEventListener('scroll', kick, { passive: true });

  resize();
  kick();
  // the web font changes the title height once it arrives
  if (document.fonts) document.fonts.ready.then(() => { resize(); kick(); landOnHash(); });
  // a link with an anchor (/#curriculum) lands again once the strip has its final size
  function landOnHash() {
    const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) el.scrollIntoView();
  }
})();
