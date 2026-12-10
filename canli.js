// Kasabanın canlı katmanı: tek canvas, görselin piksel koordinatlarında çizer.
// Martılar, baca dumanı, denizde ışıltı, lamba ışıkları, savrulan çiçekler, Tinko'nun nefesi / bakışı / göz kırpması.
window.Canli = (function () {
  const IW = 1671, IH = 941;
  const cv = document.getElementById("canli");
  const ctx = cv.getContext("2d");
  const az = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const img = new Image();
  img.src = window.KASABA || "gorsel/kasaba_temiz.webp";

  const r = (a, b) => a + Math.random() * (b - a);
  let olcek = 1, cozunurluk = 1;

  function boyut(w, h, ekZoom) {
    const dpr = Math.min(devicePixelRatio || 1, 2) * (ekZoom || 1);
    cozunurluk = Math.min(dpr, Math.sqrt(4.5e6 / (w * h)));
    cv.width = Math.round(w * cozunurluk);
    cv.height = Math.round(h * cozunurluk);
    olcek = (w / IW) * cozunurluk;
  }

  // ---------- martılar ----------
  // 9x4 piksel, 3 kanat karesi; 1 = beyaz, 2 = gri uç
  const KANAT = [
    ["2.......2", ".1.....1.", "..11.11..", "....1...."],
    [".........", "211...112", "...111...", "....1...."],
    [".........", ".........", "2111.1112", "....1...."],
  ];
  const kuslar = [];
  function yeniKus(ilk) {
    const sag = Math.random() < 0.5;
    return {
      x: ilk ? r(0, IW) : (sag ? -40 : IW + 40), y: r(50, 330), yon: sag ? 1 : -1,
      hiz: r(30, 52), faz: r(0, 6), kanat: r(5, 8), suz: 0, boy: r(2.4, 3.4),
    };
  }
  for (let i = 0; i < 6; i++) kuslar.push(yeniKus(true));
  function kusCiz(k, t, dt) {
    k.x += k.yon * k.hiz * dt;
    k.y += Math.sin(t * 0.6 + k.faz) * 6 * dt;
    if (k.suz > 0) k.suz -= dt; else if (Math.random() < dt * 0.25) k.suz = r(1, 2.5);
    const kare = k.suz > 0 ? 1 : [0, 1, 2, 1][Math.floor((t * k.kanat + k.faz) % 4)];
    const p = k.boy, sp = KANAT[kare];
    const x0 = Math.round(k.x - 4.5 * p), y0 = Math.round(k.y);
    for (let j = 0; j < 4; j++) for (let i = 0; i < 9; i++) {
      const c = sp[j][k.yon > 0 ? i : 8 - i];
      if (c === ".") continue;
      ctx.fillStyle = c === "1" ? "#fffaf2" : "#5b5060";
      ctx.fillRect(x0 + i * p, y0 + j * p, p + 0.3, p + 0.3);
    }
    if (k.x < -60 || k.x > IW + 60) Object.assign(k, yeniKus(false));
  }

  // ---------- duman ----------
  const BACA = [{ x: 1296, y: 246, oran: 3.2 }, { x: 868, y: 196, oran: 1.6 }, { x: 1030, y: 198, oran: 1.2 }];
  const duman = [];
  function dumanGuncelle(t, dt) {
    for (const b of BACA) {
      b.birik = (b.birik || 0) + dt * b.oran;
      while (b.birik > 1) { b.birik--; duman.push({ x: b.x + r(-2, 2), y: b.y, vx: r(4, 9), vy: r(-16, -11), yas: 0, omur: r(4, 6), boy: r(4, 6) }); }
    }
    for (let i = duman.length - 1; i >= 0; i--) {
      const d = duman[i];
      d.yas += dt; if (d.yas > d.omur) { duman.splice(i, 1); continue; }
      d.x += (d.vx + Math.sin(t + d.omur * 3) * 3) * dt; d.y += d.vy * dt;
      const u = d.yas / d.omur, s = Math.round((d.boy + u * 12) / 2) * 2;
      ctx.fillStyle = `rgba(238,230,240,${(u < 0.1 ? u * 10 : 1 - u) * 0.78})`;
      ctx.fillRect(Math.round(d.x - s / 2), Math.round(d.y - s / 2), s, s);
    }
  }

  // ---------- deniz ----------
  const DENIZ = [[0, 470], [535, 470], [548, 600], [425, 600], [425, 720], [600, 720], [560, 790], [470, 870], [420, 941], [0, 941]];
  const icinde = (x, y) => { let c = false; for (let i = 0, j = DENIZ.length - 1; i < DENIZ.length; j = i++) { const [xi, yi] = DENIZ[i], [xj, yj] = DENIZ[j]; if (((yi > y) !== (yj > y)) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  const VAPUR = [300, 470, 510, 640];
  const isilti = [];
  function denizGuncelle(t, dt) {
    let n = 0;
    while (isilti.length < 70 && n++ < 6) {
      const gunes = Math.random() < 0.4;
      const x = gunes ? r(40, 200) : r(0, 560), y = gunes ? r(472, 700) : r(480, 935);
      if (!icinde(x, y) || (x > VAPUR[0] && x < VAPUR[2] && y > VAPUR[1] && y < VAPUR[3])) continue;
      isilti.push({ x, y, l: gunes ? r(10, 26) : r(5, 14), yas: 0, omur: r(0.7, 1.8), sicak: gunes || Math.random() < 0.3, kay: r(3, 8) });
    }
    for (let i = isilti.length - 1; i >= 0; i--) {
      const s = isilti[i];
      s.yas += dt; if (s.yas > s.omur) { isilti.splice(i, 1); continue; }
      const u = s.yas / s.omur, a = Math.sin(u * Math.PI);
      ctx.fillStyle = s.sicak ? `rgba(255,214,150,${a * 0.85})` : `rgba(220,236,255,${a * 0.6})`;
      ctx.fillRect(Math.round(s.x + s.kay * u), Math.round(s.y), Math.round(s.l), 2);
    }
    // vapurun arkasında köpük
    const vy = 612 + Math.sin(t * 1.25) * 1.5;
    for (let i = 0; i < 5; i++) {
      const u = ((t * 0.5 + i / 5) % 1);
      ctx.fillStyle = `rgba(255,255,255,${(1 - u) * 0.55})`;
      ctx.fillRect(Math.round(312 - u * 70), Math.round(vy + (i % 2) * 4), Math.round(10 - u * 6), 2);
    }
  }

  // ---------- lambalar ----------
  const LAMBA = [[549, 532], [756, 680], [907, 436], [1015, 436], [1015, 545], [1282, 557], [1238, 668], [1424, 520]];
  function lambaCiz(t) {
    if (window.SABAH) return; // gündüz lambalar sönük
    ctx.globalCompositeOperation = "lighter";
    LAMBA.forEach(([x, y], i) => {
      const a = 0.22 + 0.08 * Math.sin(t * 1.7 + i * 1.3) + (Math.sin(t * 13 + i) > 0.97 ? 0.08 : 0);
      const g = ctx.createRadialGradient(x, y, 2, x, y, 46);
      g.addColorStop(0, `rgba(255,205,120,${a})`); g.addColorStop(1, "rgba(255,170,80,0)");
      ctx.fillStyle = g; ctx.fillRect(x - 46, y - 46, 92, 92);
    });
    ctx.globalCompositeOperation = "source-over";
  }

  // ---------- çiçek yaprakları ----------
  const CICEK = [[860, 580], [1580, 860], [450, 640]];
  const yaprak = [];
  function yaprakGuncelle(t, dt) {
    if (yaprak.length < 9 && Math.random() < dt * 1.2) {
      const [x, y] = CICEK[Math.floor(Math.random() * CICEK.length)];
      yaprak.push({ x: x + r(-25, 25), y: y + r(-15, 10), vx: r(8, 18), vy: r(6, 12), yas: 0, omur: r(3, 5), f: r(0, 6) });
    }
    for (let i = yaprak.length - 1; i >= 0; i--) {
      const p = yaprak[i];
      p.yas += dt; if (p.yas > p.omur) { yaprak.splice(i, 1); continue; }
      p.x += (p.vx + Math.sin(t * 3 + p.f) * 10) * dt; p.y += p.vy * dt;
      ctx.fillStyle = `rgba(255,120,170,${Math.min(1, (p.omur - p.yas))})`;
      const w = Math.sin(t * 6 + p.f) > 0 ? 4 : 2;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), w, 3);
    }
  }

  // ---------- Tinko ----------
  // gövde nefesle hafifçe uzar (hep >= 1, altındaki orijinali örter); kafa bakış yönüne eğilir; ara sıra göz kırpar
  const GOVDE = { x: 1084, y: 576, w: 72, h: 90, taban: 666 };
  const KAFA = { x: 1120, y: 558, rx: 26.5, ry: 24.5 };
  let bakis = 0, hedefBakis = 0, kirp = 0, sonrakiKirp = 2;
  function tinkoCiz(t, dt) {
    const sy = 1 + 0.014 * (0.5 + 0.5 * Math.sin(t * 2));
    const dh = GOVDE.h * (sy - 1);
    ctx.drawImage(img, GOVDE.x, GOVDE.y, GOVDE.w, GOVDE.h, GOVDE.x, GOVDE.taban - GOVDE.h * sy, GOVDE.w, GOVDE.h * sy);
    // bakış: hedefe yumuşak yaklaş, boşta kendi kendine etrafa bakar
    const bos = Math.sin(t * 0.37) * 0.6 + Math.sin(t * 0.9) * 0.25;
    bakis += ((hedefBakis !== 0 ? hedefBakis : bos * 0.06) - bakis) * Math.min(1, dt * 5);
    sonrakiKirp -= dt;
    if (sonrakiKirp < 0) { kirp = 0.14; sonrakiKirp = r(2.5, 5); if (Math.random() < 0.2) sonrakiKirp = 0.25; }
    kirp -= dt;
    ctx.save();
    ctx.translate(KAFA.x, KAFA.y - dh);
    ctx.rotate(bakis);
    ctx.beginPath(); ctx.ellipse(0, 0, KAFA.rx, KAFA.ry, 0, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(img, KAFA.x - 30, KAFA.y - 28, 60, 56, -30, -28, 60, 56);
    if (kirp > 0) {
      ctx.fillStyle = "#f8e7cb";
      ctx.fillRect(1105 - KAFA.x, 555 - KAFA.y, 9, 8); ctx.fillRect(1125 - KAFA.x, 555 - KAFA.y, 9, 8);
      ctx.fillStyle = "#1d1416";
      ctx.fillRect(1105 - KAFA.x, 559 - KAFA.y, 9, 2); ctx.fillRect(1125 - KAFA.x, 559 - KAFA.y, 9, 2);
    }
    ctx.restore();
  }

  let onceki = 0, birikim = 0;
  function kare(ms) {
    const t = ms / 1000, dt = Math.min(0.05, onceki ? t - onceki : 0.033);
    onceki = t; birikim += dt;
    if (!az) requestAnimationFrame(kare);
    if (birikim < 1 / 31 && !az) return; // ~30 fps yeter
    const adim = birikim; birikim = 0;
    ctx.setTransform(olcek, 0, 0, olcek, 0, 0);
    ctx.clearRect(0, 0, IW, IH);
    ctx.imageSmoothingEnabled = false;
    denizGuncelle(t, adim);
    lambaCiz(t);
    dumanGuncelle(t, adim);
    yaprakGuncelle(t, adim);
    ctx.imageSmoothingEnabled = true;
    tinkoCiz(t, adim);
    ctx.imageSmoothingEnabled = false;
    for (const k of kuslar) kusCiz(k, t, adim);
  }
  img.decode().then(() => requestAnimationFrame(kare));

  return {
    boyut,
    bak(yon) { hedefBakis = yon * 0.11; },        // -1 sola, 1 sağa, 0 serbest
    kafa: () => ({ x: KAFA.x / IW, y: (KAFA.y - 30) / IH }),
  };
})();
