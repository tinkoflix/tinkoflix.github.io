// Kasabanın canlı katmanı: tek canvas, görselin piksel koordinatlarında çizer.
// Martılar, baca dumanı, denizde ışıltı, lamba ışıkları, savrulan çiçekler, Tinko (nefes, bakış, yürüyüş), harita panosu, Gece.
window.Canli = (function () {
  const IW = 1671, IH = 941;
  const cv = document.getElementById("canli");
  const ctx = cv.getContext("2d");
  const az = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const img = new Image();
  img.src = "gorsel/tinko_" + (window.SABAH ? "sabah" : "aksam") + ".png"; // Tinko ayrı karakter (tinko_ayir.cjs)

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
  // Zemin görselinde Tinko yok (tinko_ayir.cjs); burada ayrı bir karakter olarak çizilir.
  // Dururken nefes alır, bakar, göz kırpar. Yürürken bacakları sırayla kalkar, gövdesi hafifçe sekip yürüdüğü yöne eğilir.
  const EV = { x: 1118, y: 670 };                       // görseldeki yeri (ayak)
  const AYAK = { x: 32, y: 146 }, KAFA = { x: 34, y: 34, rx: 26.5, ry: 24.5 }, BACAK = 108;
  const oyuncu = { x: EV.x, y: EV.y, yuru: false, faz: 0, yon: 0, zipla: 0, gorunur: true };
  let bakis = 0, hedefBakis = 0, kirp = 0, sonrakiKirp = 2, ten = "#f8e7cb";
  img.onload = () => {
    const c = document.createElement("canvas"); c.width = 4; c.height = 4;
    const k = c.getContext("2d"); k.drawImage(img, -34, -22);
    const d = k.getImageData(0, 0, 1, 1).data; ten = `rgb(${d[0]},${d[1]},${d[2]})`;
  };
  const derinlik = (y) => 1 + (y - EV.y) * 0.0011;      // uzaktaki küçük, yakındaki büyük

  function tinkoCiz(t, dt) {
    const P = oyuncu, s = derinlik(P.y);
    if (P.yuru) P.faz += dt * 11;
    if (P.zipla > 0) P.zipla = Math.max(0, P.zipla - dt);
    const adim = P.yuru ? Math.sin(P.faz) : 0;
    const sek = P.yuru ? -Math.abs(adim) * 3.5 : 0;
    const hop = P.zipla > 0 ? -Math.sin((1 - P.zipla / 0.6) * Math.PI) * 34 : 0;
    const nefes = P.yuru ? 1 : 1 + 0.014 * (0.5 + 0.5 * Math.sin(t * 2));
    const bos = Math.sin(t * 0.37) * 0.6 + Math.sin(t * 0.9) * 0.25;
    const hedef = hedefBakis !== 0 ? hedefBakis : P.yuru ? P.yon * 0.12 : bos * 0.06;
    bakis += (hedef - bakis) * Math.min(1, dt * 5);
    sonrakiKirp -= dt;
    if (sonrakiKirp < 0) { kirp = 0.14; sonrakiKirp = r(2.5, 5); if (Math.random() < 0.2) sonrakiKirp = 0.25; }
    kirp -= dt;

    ctx.save();
    ctx.translate(P.x, P.y);
    ctx.scale(s, s);
    // gölge (zıplarken küçülür)
    const g = 1 - Math.min(0.5, -hop / 60);
    ctx.fillStyle = "rgba(48,20,34,.32)";
    ctx.beginPath(); ctx.ellipse(0, -1, 25 * g, 6 * g, 0, 0, Math.PI * 2); ctx.fill();
    ctx.translate(0, hop);
    ctx.rotate(P.yuru ? P.yon * 0.05 : 0);
    const X = -AYAK.x, Y = -AYAK.y;
    // bacaklar: sırayla kalkar
    const sol = Math.max(0, adim) * 5, sag = Math.max(0, -adim) * 5;
    ctx.drawImage(img, 0, BACAK, 34, 147 - BACAK, X, Y + BACAK - sol, 34, 147 - BACAK);
    ctx.drawImage(img, 34, BACAK, 37, 147 - BACAK, X + 34, Y + BACAK - sag, 37, 147 - BACAK);
    // gövde (nefeste yukarı doğru uzar)
    const gH = BACAK - 56;
    ctx.drawImage(img, 0, 56, 71, gH, X, Y + BACAK - gH * nefes + sek, 71, gH * nefes);
    // kafa: bakış yönüne eğilir, göz kırpar
    const kY = Y + KAFA.y - (56 * (nefes - 1)) * 1.6 + sek;
    ctx.save();
    ctx.translate(X + KAFA.x, kY);
    ctx.rotate(bakis);
    ctx.beginPath(); ctx.ellipse(0, 0, KAFA.rx, KAFA.ry, 0, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(img, 0, 0, 71, 60, -KAFA.x, -KAFA.y, 71, 60);
    if (kirp > 0) {
      ctx.fillStyle = ten; ctx.fillRect(-15, -3, 9, 8); ctx.fillRect(5, -3, 9, 8);
      ctx.fillStyle = "#1d1416"; ctx.fillRect(-15, 1, 9, 2); ctx.fillRect(5, 1, 9, 2);
    }
    ctx.restore();
    ctx.restore();
  }

  // ---------- harita tabelası ----------
  // Tinko yerinden ayrılınca boş kalan yerde "Buradasın" panosu belirir (kasabanın hızlı görünümü).
  const PANO = { x: 1118, y: 672 };
  let panoAcik = 0, panoHedef = 0;
  function panoCiz(t, dt) {
    panoAcik += (panoHedef - panoAcik) * Math.min(1, dt * 9);
    if (panoAcik < 0.02) return;
    const u = panoAcik, x = PANO.x, y = PANO.y, R = (a, b, c, d, renk) => { ctx.fillStyle = renk; ctx.fillRect(a, b, c, d); };
    ctx.save();
    ctx.translate(x, y); ctx.scale(1, u); ctx.translate(-x, -y);
    R(x - 32, y - 14, 64, 14, "#7d6a5a"); R(x - 32, y - 14, 64, 3, "#a89280"); R(x - 28, y - 18, 56, 5, "#3f8f4a"); // taş saksı + çimen
    R(x - 22, y - 92, 7, 80, "#5b3a24"); R(x + 15, y - 92, 7, 80, "#5b3a24");                                     // direkler
    R(x - 38, y - 150, 76, 62, "#2a1a14"); R(x - 35, y - 147, 70, 56, "#f3e2bf");                                // çerçeve + kâğıt
    R(x - 35, y - 147, 22, 56, "#4d8fc0"); R(x - 13, y - 147, 4, 56, "#e8d29f");                                 // deniz + kıyı
    R(x - 4, y - 140, 10, 8, "#2f9e8f"); R(x + 12, y - 136, 9, 8, "#5d7896"); R(x + 24, y - 144, 6, 12, "#2b4f9c"); // binalar
    R(x - 6, y - 112, 12, 9, "#F21817"); R(x + 18, y - 112, 12, 10, "#d9241f"); R(x - 24, y - 124, 9, 8, "#8a8170");
    R(x - 42, y - 158, 84, 9, "#5b3a24"); R(x - 42, y - 158, 84, 3, "#8a5a3a");                                  // çatı
    if (Math.sin(t * 6) > -0.3) { R(x + 2, y - 124, 6, 6, "#F21817"); R(x + 3, y - 123, 4, 4, "#fff"); R(x + 4, y - 122, 2, 2, "#F21817"); } // buradasın
    ctx.restore();
  }

  // ---------- Gece ----------
  // Kanalın kedisi: düz siyah, sarı gözlü, aksesuarsız. Bankta uyuklar; sevilince Tinko'nun peşine takılır.
  const KEDI = [
    "..1.....1..", "..11...11..", "..1111111..", ".111111111.", ".1YY111YY1.", ".111111111.",
    "..1111111..", "...11111...", "..1111111..", ".111111111.", ".111111111.", ".111111111.", "..11.1.11.."];
  const gece = { x: 826, y: 806, mod: "otur", yon: 1, kirp: 0, sk: 3, kalp: [], hop: 0 };
  function geceCiz(t, dt) {
    const k = gece, p = 2.6, s = derinlik(k.y);
    if (k.mod === "takip") {
      const hx = oyuncu.x - (oyuncu.yon || 1) * 46, hy = oyuncu.y + 6;
      const dx = hx - k.x, dy = hy - k.y, d = Math.hypot(dx, dy);
      if (d > 6) { const v = Math.min(d, 150 * dt * (d > 120 ? 2 : 1)); k.x += dx / d * v; k.y += dy / d * v; k.hop += dt * 14; if (Math.abs(dx) > 2) k.yon = Math.sign(dx); }
      else k.hop = 0;
    }
    k.sk -= dt; if (k.sk < 0) { k.kirp = 0.16; k.sk = r(2, 6); } k.kirp -= dt;
    const uyku = k.mod === "otur" && Math.sin(t * 0.25) > 0.2;              // arada gözlerini kapatır
    const zip = k.mod === "takip" ? -Math.abs(Math.sin(k.hop)) * 5 : 0;
    ctx.save(); ctx.translate(k.x, k.y); ctx.scale(s * k.yon, s);
    ctx.fillStyle = "rgba(20,10,20,.28)"; ctx.fillRect(-12, -2, 24, 3);
    const x0 = -5.5 * p, y0 = -13 * p + zip;
    for (let j = 0; j < KEDI.length; j++) for (let i = 0; i < 11; i++) {
      let c = KEDI[j][i]; if (c === ".") continue;
      if (c === "Y" && (k.kirp > 0 || uyku)) c = "1";
      ctx.fillStyle = c === "Y" ? "#ffd23a" : (j < 3 && (i === 2 || i === 8) ? "#2a2232" : "#141018");
      ctx.fillRect(x0 + i * p, y0 + j * p, p + 0.2, p + 0.2);
    }
    // kuyruk: sallanır
    const kq = Math.sin(t * (k.mod === "takip" ? 6 : 1.6)) * 2.2;
    ctx.fillStyle = "#141018";
    for (let i = 0; i < 5; i++) ctx.fillRect(x0 + (10 + i * 0.7) * p, y0 + (12 - i) * p + (i > 2 ? kq * (i - 2) * 0.5 : 0), p + 0.2, p + 0.2);
    ctx.restore();
    if (uyku && k.mod === "otur") { ctx.font = "bold 12px monospace"; ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.5 * Math.sin(t * 2)})`; ctx.fillText("z", k.x + 16, k.y - 40 - (t * 6) % 10); }
    for (let i = k.kalp.length - 1; i >= 0; i--) {
      const h = k.kalp[i]; h.y -= dt * 28; h.a -= dt * 0.8;
      if (h.a <= 0) { k.kalp.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(242,24,23,${h.a})`;
      [[1, 0], [3, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [2, 2], [3, 2], [2, 3]].forEach(([a, b]) => ctx.fillRect(h.x + a * 2.5, h.y + b * 2.5, 2.6, 2.6));
    }
  }

  let onceki = 0, birikim = 0, kareSonrasi = null;
  function kare(ms) {
    const t = ms / 1000, dt = Math.min(0.05, onceki ? t - onceki : 0.033);
    onceki = t; birikim += dt;
    if (!az) requestAnimationFrame(kare);
    if (birikim < 1 / 31 && !az) return; // ~30 fps yeter
    const adim = birikim; birikim = 0;
    if (kareSonrasi) kareSonrasi(adim);
    ctx.setTransform(olcek, 0, 0, olcek, 0, 0);
    ctx.clearRect(0, 0, IW, IH);
    ctx.imageSmoothingEnabled = false;
    denizGuncelle(t, adim);
    lambaCiz(t);
    dumanGuncelle(t, adim);
    yaprakGuncelle(t, adim);
    // derinlik sırası: yukarıdaki önce
    const sira = [[PANO.y, () => panoCiz(t, adim)], [gece.y, () => geceCiz(t, adim)]];
    if (oyuncu.gorunur) sira.push([oyuncu.y, () => { ctx.imageSmoothingEnabled = true; tinkoCiz(t, adim); ctx.imageSmoothingEnabled = false; }]);
    sira.sort((a, b) => a[0] - b[0]).forEach((s) => s[1]());
    for (const k of kuslar) kusCiz(k, t, adim);
  }
  img.decode().then(() => requestAnimationFrame(kare)).catch(() => requestAnimationFrame(kare));

  return {
    boyut,
    bak(yon) { hedefBakis = yon * 0.11; },        // -1 sola, 1 sağa, 0 serbest
    kafa: () => ({ x: EV.x / IW, y: (EV.y - 140) / IH }),
    oyuncu, gece, EV, derinlik,
    pano(acik) { panoHedef = acik ? 1 : 0; },
    sev() { gece.mod = "takip"; for (let i = 0; i < 4; i++) gece.kalp.push({ x: gece.x - 8 + i * 5, y: gece.y - 44 - i * 9, a: 1 + i * 0.25 }); },
    her(f) { kareSonrasi = f; },
    IW, IH,
  };
})();
