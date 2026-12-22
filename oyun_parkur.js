// İskele Parkuru: yandan görünüşlü, tek tuşla zıplanan parkur. Kasabadan açılır (kasaba.js yükler, gz sözleşmesiyle çağırır).
// Tinko kendiliğinden koşar; tek tuş zıplatır: kısa basış alçak ve kısa, basılı tutmak yüksek ve uzun zıplatır. Can, süre, puan yok: düşünce son bayrağa dönülür.
// Zorluk (tur 28): her bölüm biraz daha hızlı koşar; asılı ipler (altından ancak kısa basışla geçilir), yüksek engeller (basılı tutmak gerekir) ve Vapur'da dalgayla inip çıkan kayıklar var.
// Fizik sabit adımlıdır ve saf adim() işlevindedir; konsept_inis/parkur_bot.cjs aynı işlevle her seviyenin geçildiğini ve basış pencerelerini doğrular.
(function () {
  "use strict";
  const FIZIK = { H: 1 / 120, VX: 80, G: 900, VJ: -290, KES: -90, VMAX: 520, COYOTE: .08, TAMPON: .1, YARI: 5, BASAMAK: 4, YAPIS: 2, BOY: 21 };

  // ---------- seviye tarifi: d = düz zemin [en, tip], b = boşluk [en], y = yükseklik değişimi [dy], Y = yükseklik [mutlak], e = zeminin üstünde engel [en, boy, tip], k = dalgalı kayık [en, genlik, tepe],
  //            t = asılı ip [en, yükseklik, kayma]: bulunulan yerden başlar, yer kaplamaz; f = bayrak, s = bitiş ----------
  function kur(ad, tema, su, vx, tarif) {
    const seg = [], tavan = [], bayrak = [30]; let x = 0, y = 0, g = 0, bitis = 0, bosluk = true;
    for (const t of tarif) {
      const k = t[0];
      if (k === "b") { x += t[1]; g++; bosluk = true; continue; }
      if (k === "y") { y += t[1]; continue; }
      if (k === "Y") { y = t[1]; continue; }
      if (k === "f") { bayrak.push(x + 24); continue; }
      if (k === "s") { bitis = x - 70; continue; }
      if (k === "t") { const a = x + (t[3] || 0); tavan.push({ x0: a, x1: a + t[1], y: y - t[2] }); continue; }
      const s = k === "d" ? { x0: x, x1: x + t[1], y: y, alt: y, tip: t[2] || "zemin", g: g } : k === "k" ? { x0: x, x1: x + t[1], y: y, alt: y, tip: "kayik", g: g, dal: [t[2], DALGA, (t[3] || 0) * 1.5708 - (x + t[1] / 2) / DALGA * 6.2832] } : { x0: x, x1: x + t[1], y: y - t[2], alt: y, tip: t[3], g: g };
      s.sol = !bosluk; if (!bosluk) seg[seg.length - 1].sag = true; s.sag = false; bosluk = false; seg.push(s); x += t[1];
    }
    seg[0].x0 = -400; seg[seg.length - 1].x1 += 400;
    const grup = []; let enAlt = -1e9;
    for (const s of seg) { const q = grup[s.g] || (grup[s.g] = [s.x0, s.x1]); q[0] = Math.min(q[0], s.x0); q[1] = Math.max(q[1], s.x1); enAlt = Math.max(enAlt, s.alt); }
    return { ad: ad, tema: tema, vx: vx, seg: seg, tavan: tavan, grup: grup, bayrak: bayrak, bitis: bitis, su: su, olum: su === null ? enAlt + 70 : su + 26, uzun: x };
  }
  const DALGA = 190;   // kayığın bir inip çıkması için koşulan yol (px). Saat yerine Tinko'nun x'i kullanılır: her denemede aynı, bayraktan başlayınca da tutarlı
  const IP = 58;   // asılı ipin zeminden yüksekliği: kısa basışın tepesi (en çok ~33 px + Tinko'nun boyu) altından geçer, basılı tutulan zıplama takılır
  const SEVIYE = [
    kur("ÇATILAR", "cati", null, 88, [
      ["d", 150], ["b", 24], ["d", 110], ["e", 8, 10, "baca"], ["d", 100], ["b", 30], ["y", -10], ["d", 110], ["e", 8, 12, "baca"], ["d", 80], ["b", 28], ["y", 10], ["d", 70],
      ["f"], ["d", 110], ["t", 64, IP], ["d", 28], ["e", 8, 10, "baca"], ["d", 78], ["b", 36], ["y", -12], ["d", 50], ["e", 8, 12, "baca"], ["d", 46], ["b", 34], ["d", 72], ["e", 20, 26, "kulube"], ["d", 50], ["b", 40], ["y", 12], ["d", 54], ["t", 62, IP], ["d", 18], ["b", 26], ["d", 90],
      ["f"], ["d", 100], ["e", 8, 12, "baca"], ["d", 46], ["e", 8, 12, "baca"], ["d", 50], ["b", 40], ["y", -14], ["d", 66], ["e", 22, 36, "kulube"], ["d", 44], ["b", 36], ["y", 14], ["d", 40], ["b", 34], ["d", 44], ["t", 60, IP], ["d", 22], ["e", 8, 10, "baca"], ["d", 70], ["b", 44], ["d", 70],
      ["f"], ["d", 90], ["b", 38], ["y", -12], ["d", 46], ["e", 8, 12, "baca"], ["d", 40], ["b", 38], ["d", 62], ["e", 22, 38, "kulube"], ["d", 40], ["t", 58, IP], ["d", 20], ["b", 26], ["d", 72], ["e", 8, 12, "baca"], ["d", 46], ["e", 8, 12, "baca"], ["d", 52], ["b", 46], ["y", 12], ["d", 200], ["s"]]),
    kur("İSKELE", "iskele", 15, 96, [
      ["d", 150], ["b", 28], ["d", 100], ["e", 14, 12, "sandik"], ["d", 90], ["b", 32], ["d", 90], ["e", 8, 9, "baba"], ["d", 80], ["b", 30], ["y", 9], ["d", 40, "sal"], ["y", -9], ["b", 28], ["d", 80],
      ["f"], ["d", 100], ["t", 60, IP], ["d", 24], ["e", 8, 9, "baba"], ["d", 72], ["e", 14, 22, "sandik"], ["d", 50], ["b", 40], ["y", 9], ["d", 32, "sal"], ["b", 30], ["d", 32, "sal"], ["y", -9], ["b", 32], ["d", 64], ["e", 12, 14, "fici"], ["d", 48], ["e", 14, 12, "sandik"], ["d", 50], ["b", 46], ["d", 70],
      ["f"], ["d", 90], ["e", 16, 38, "sandik"], ["d", 46], ["b", 40], ["d", 44], ["t", 62, IP], ["d", 16], ["b", 28], ["d", 60], ["e", 14, 22, "sandik"], ["d", 46], ["e", 8, 9, "baba"], ["d", 46], ["b", 42], ["y", 9], ["d", 28, "sal"], ["b", 30], ["d", 28, "sal"], ["b", 30], ["d", 28, "sal"], ["y", -9], ["b", 34], ["d", 70],
      ["f"], ["d", 90], ["e", 12, 14, "fici"], ["d", 46], ["e", 12, 14, "fici"], ["d", 46], ["b", 42], ["y", -12], ["d", 62], ["e", 16, 38, "sandik"], ["d", 44], ["b", 40], ["y", 12], ["d", 44], ["t", 60, IP], ["d", 22], ["e", 8, 9, "baba"], ["d", 66], ["b", 46], ["d", 58], ["e", 14, 22, "sandik"], ["d", 40], ["b", 42], ["y", 9], ["d", 28, "sal"], ["y", -9], ["b", 36], ["d", 70],
      ["f"], ["d", 80], ["t", 58, IP], ["d", 14], ["b", 28], ["d", 84], ["e", 16, 40, "sandik"], ["d", 40], ["b", 44], ["d", 40], ["e", 8, 9, "baba"], ["d", 36], ["b", 50], ["d", 200], ["s"]]),
    kur("VAPUR", "vapur", 15, 104, [
      ["d", 160], ["b", 36], ["Y", -8], ["d", 110], ["e", 40, 18, "kamara"], ["d", 90], ["b", 34], ["Y", 6], ["d", 90], ["e", 8, 11, "simit"], ["d", 80], ["b", 38], ["Y", 3], ["k", 40, 7, 0], ["b", 32], ["Y", 0], ["d", 90],
      ["f"], ["d", 100], ["t", 64, IP], ["d", 26], ["e", 8, 11, "simit"], ["d", 76], ["e", 12, 20, "baca"], ["d", 62], ["e", 44, 18, "kamara"], ["d", 40], ["b", 44], ["Y", 3], ["k", 40, 7, 1], ["b", 36], ["k", 40, 7, -1], ["b", 38], ["Y", 0], ["d", 54], ["e", 8, 11, "simit"], ["d", 50], ["b", 50], ["d", 70],
      ["f"], ["d", 90], ["e", 52, 18, "kamara"], ["e", 34, 38, "kamara"], ["d", 50], ["b", 46], ["d", 44], ["t", 64, IP], ["d", 16], ["b", 30], ["d", 60], ["e", 12, 20, "baca"], ["d", 44], ["b", 44], ["Y", 3], ["k", 34, 7, 1], ["b", 34], ["k", 34, 7, 0], ["b", 34], ["k", 34, 7, -1], ["b", 38], ["Y", 0], ["d", 70],
      ["f"], ["d", 90], ["e", 8, 11, "simit"], ["d", 52], ["e", 8, 11, "simit"], ["d", 50], ["b", 48], ["Y", -10], ["d", 48], ["e", 34, 40, "kamara"], ["d", 44], ["b", 46], ["Y", 0], ["d", 44], ["t", 60, IP], ["d", 24], ["e", 8, 11, "simit"], ["d", 64], ["b", 46], ["Y", 3], ["k", 36, 7, 1], ["b", 40], ["Y", 0], ["d", 44], ["e", 12, 20, "baca"], ["d", 44], ["b", 52], ["d", 70],
      ["f"], ["d", 80], ["t", 60, IP], ["d", 14], ["b", 30], ["d", 52], ["e", 34, 40, "kamara"], ["d", 40], ["b", 48], ["Y", 3], ["k", 34, 7, -1], ["b", 36], ["k", 34, 7, 1], ["b", 42], ["Y", 0], ["d", 210], ["s"]]),
  ];

  // ---------- fizik: tek sabit adım. d durum, g girdi { bas: bu adımda basıldı, tut: basılı } ----------
  function segY(s, x) { return s.dal ? s.y - Math.round(s.dal[0] * Math.sin(x / s.dal[1] * 6.2832 + s.dal[2])) : s.y; }
  function zeminY(sv, x) { let u = Infinity; for (const s of sv.seg) if (s.x0 <= x + FIZIK.YARI && s.x1 >= x - FIZIK.YARI) { const y = segY(s, x); if (y < u) u = y; } return u; }
  function yeni(sv, b) { const x = sv.bayrak[b]; return { sv: sv, x: x, y: zeminY(sv, x), vy: 0, yerde: true, coyote: 0, tampon: 0, i: 0, ti: 0, b: b, son: null, olay: null, ned: null }; }
  function adim(d, g) {
    const F = FIZIK, S = d.sv.seg, TV = d.sv.tavan; d.olay = null; if (d.son) return d;
    if (g.bas) d.tampon = F.TAMPON;
    if (d.tampon > 0 && (d.yerde || d.coyote > 0)) { d.vy = F.VJ; d.yerde = false; d.coyote = 0; d.tampon = 0; d.olay = "zipla"; }
    if (!g.tut && d.vy < F.KES) d.vy = F.KES;
    const oy = d.y;
    if (!d.yerde) { d.vy = Math.min(F.VMAX, d.vy + F.G * F.H); d.y += d.vy * F.H; d.coyote = Math.max(0, d.coyote - F.H); }
    d.tampon = Math.max(0, d.tampon - F.H); d.x += d.sv.vx * F.H;
    while (d.i < S.length - 1 && S[d.i].x1 < d.x - F.YARI) d.i++;
    let ust = Infinity, us = null; for (let j = d.i; j < S.length && S[j].x0 <= d.x + F.YARI; j++) if (S[j].x1 >= d.x - F.YARI) { const y = segY(S[j], d.x); if (y < ust) { ust = y; us = S[j]; } }
    const carp = () => { d.son = "carpti"; d.olay = "carpti"; d.ned = us && us.alt - us.y >= 24 ? "yuksek" : "engel"; return d; };
    if (d.yerde) {
      if (ust > d.y + F.YAPIS + .01) { d.yerde = false; d.coyote = F.COYOTE; }
      else if (ust < d.y - F.BASAMAK) return carp();
      else d.y = ust;
    } else if (d.y >= ust) {
      if (oy <= ust || d.y - ust <= F.BASAMAK) { d.y = ust; d.vy = 0; d.yerde = true; d.coyote = 0; d.olay = "indi"; }
      else return carp();
    }
    while (d.ti < TV.length && TV[d.ti].x1 < d.x) d.ti++;
    if (d.ti < TV.length && TV[d.ti].x0 <= d.x && d.y - F.BOY < TV[d.ti].y) { d.son = "carpti"; d.olay = "carpti"; d.ned = "ip"; return d; }
    if (d.y > d.sv.olum) { d.son = "dustu"; d.olay = "dustu"; d.ned = "su"; return d; }
    const B = d.sv.bayrak; while (d.b + 1 < B.length && d.x >= B[d.b + 1]) { d.b++; d.olay = "bayrak"; }
    if (d.yerde && d.x >= d.sv.bitis) { d.son = "bitti"; d.olay = "bitti"; }
    return d;
  }
  if (typeof module !== "undefined") module.exports = { SEVIYE: SEVIYE, FIZIK: FIZIK, adim: adim, yeni: yeni, segY: segY };
  if (typeof window === "undefined") return;

  // ---------- oyun ----------
  const rs = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  const KOYU = "#1b1035", SARI = "#FBFF0A", KIRMIZI = "#F21817", KREM = "#fff8e8", ISIK = "#ffd76a";
  const GOK = { cati: ["#1b1035", "#2c1a4e", "#4c2466", "#7d316c", "#b9485f", "#e2724e", "#f4a95c"], iskele: ["#20123c", "#34205a", "#5a2a6c", "#8e3a6c", "#c9565c", "#ea8250", "#f6b866"], vapur: ["#0e0820", "#150d2c", "#1b1035", "#24163f", "#2f1c50", "#3f2462", "#56306e"] };
  const BANT = [.34, .54, .69, .8, .89, .95, 1];

  (window.TinkoOyun = window.TinkoOyun || {}).parkur = function (gz) {
    const c = gz.c, tuval = gz.tuval, dk = gz.dk;
    let w = 320, h = 180, yo = 3, ustP = 30, altP = 150, by = 120, oran = .28;
    let no = 0, sv = SEVIYE[0], d = yeni(sv, 0), mod = "bekle", birikim = 0, tut = false, basK = false, kam = 0, zaman = 0, yanip = 0, faz = 0, sonAdim = 0, miyavZ = -1;
    let perde = 0, perdeYon = 0, perdeIs = null, sec = 0, yonOnce = [0, 0], parca = [], ilkGiris = true, durak = false, ipucu = "";
    let kayit = gz.oku("parkur", null); if (!kayit || !Array.isArray(kayit.bitti)) kayit = { bitti: [0, 0, 0] };
    const hepsi = () => kayit.bitti.every(Boolean), acik = (n) => n === 0 || !!kayit.bitti[n - 1] || !!kayit.bitti[n];
    const yazi = (m, x, y, renk, boy) => { c.font = (boy || 10) + "px Jersey, monospace"; c.textBaseline = "top"; c.fillStyle = renk; c.fillText(m, x, y); };
    const en = (m, boy) => { c.font = (boy || 10) + "px Jersey, monospace"; return Math.ceil(c.measureText(m).width); };

    function hud() {
      gz.baslik(mod === "secim" ? "İSKELE PARKURU" : "İSKELE PARKURU · " + (no + 1) + " / 3 · " + sv.ad);
      gz.dugmeler(mod === "secim" ? [] : [["bastan", "↻ Baştan", "R"], ["secim", "☰ Seviyeler", "L"]]);
    }
    function seviyeAc(n, b) { no = n; sv = SEVIYE[n]; d = yeni(sv, b || 0); mod = "bekle"; birikim = 0; tut = false; basK = false; parca = []; yanip = 0; durak = false; ipucu = ""; ilkGiris = !b; kam = d.x - Math.round(w * oran); hud(); }
    function secimAc() { mod = "secim"; sec = hepsi() ? 3 : Math.max(0, kayit.bitti.indexOf(0)); yonOnce = [1, 1]; hud(); }
    function gecis(is) { if (perdeYon) return; if (gz.az()) { is(); return; } perdeYon = 1; perdeIs = is; }
    function secUygula(i) { if (i === 3) { gz.ses("sec"); return gz.bitir(); } if (!acik(i)) { gz.ses("yanlis"); return; } gz.ses("sec"); gecis(() => seviyeAc(i, 0)); }

    // ---------- arka plan ----------
    function gok(ufuk) {
      const R = GOK[sv.tema]; let y0 = 0;
      for (let i = 0; i < R.length; i++) { const y1 = Math.round(ufuk * BANT[i]); dk(c, 0, y0, w, y1 - y0, R[i]); if (i) for (let x = (i % 2) * 2; x < w; x += 4) dk(c, x, y0 - 1, 2, 1, R[i]); y0 = y1; }
    }
    function yildiz(T, ufuk, n) { for (let i = 0; i < n; i++) { const x = Math.floor(rs(i * 3 + 1) * w), y = Math.floor(rs(i * 3 + 2) * ufuk * .5); if (gz.az() || Math.sin(T * 1.3 + i * 2.1) > -.6) dk(c, x, y, 1, 1, i % 4 ? "rgba(255,248,232,.7)" : "#fff"); } }
    function ay(x, y, r) { for (let j = -r; j <= r; j++) { const g = Math.round(Math.sqrt(r * r - j * j)); dk(c, x - g, y + j, g * 2, 1, KREM); } dk(c, x - 2, y - 2, 2, 2, "#e4d9c8"); dk(c, x + 2, y + 1, 2, 1, "#e4d9c8"); }
    function tepeler(ufuk, par, renk, boy, alt) { const o = kam * par; for (let x = 0; x < w; x += 4) { const wx = x + o, t = boy + Math.sin(wx * .013) * boy * .55 + Math.sin(wx * .031 + 2) * boy * .3; dk(c, x, Math.round(ufuk - t), 4, Math.round(t) + alt, renk); } }
    function uzakKasaba(ufuk, par, renk, cam, adim2, enAz, boyAz, boyCok) {
      const o = Math.floor(kam * par), n0 = Math.floor(o / adim2) - 1, n1 = Math.floor((o + w) / adim2) + 1;
      for (let n = n0; n <= n1; n++) { const bw = enAz + Math.floor(rs(n * 7 + adim2) * 12), bh = boyAz + Math.floor(rs(n * 13 + adim2) * (boyCok - boyAz)), x = n * adim2 - o, y = ufuk - bh; dk(c, x, y, bw, h - y, renk);
        if (rs(n * 5) > .5) dk(c, x + 3, y - 4, 5, 4, renk);
        for (let r = 0; r < 5; r++) for (let q = 0; q < 3; q++) if (rs(n * 31 + r * 7 + q) > .55 && 4 + q * 7 + 3 < bw) dk(c, x + 4 + q * 7, y + 5 + r * 9, 3, 4, cam); }
    }
    function deniz(T, ufuk) {
      dk(c, 0, ufuk, w, 3, sv.tema === "vapur" ? "#2a2f6a" : "#3b4690"); dk(c, 0, ufuk + 3, w, 8, sv.tema === "vapur" ? "#1c2558" : "#2a3880"); dk(c, 0, ufuk + 11, w, 16, sv.tema === "vapur" ? "#152050" : "#1c2c66"); dk(c, 0, ufuk + 27, w, h - ufuk - 27, sv.tema === "vapur" ? "#101a42" : "#14224a");
      piril(T, ufuk + 2, h, .12);
    }
    function piril(T, y0, y1, par) {
      const ft = gz.az() ? 0 : Math.floor(T * 2.5), o = Math.floor(kam * par), isik = sv.tema === "vapur" ? "rgba(214,226,255,.5)" : "rgba(255,214,150,.55)";
      for (let y = y0; y < y1; y += 8) for (let gx = Math.floor(o / 16) - 1; gx * 16 - o < w; gx++) { const s = Math.floor(rs(gx * 17 + y * 3) * 1000); if ((s + ft) % 6 === 0) dk(c, gx * 16 - o + (s % 11), y + (s % 5), 3 + (s % 4), 1, (s + ft) % 12 ? isik : "rgba(255,255,255,.7)"); }
    }
    function uzakKiyi(T, ufuk, par, renk) {
      const o = kam * par; for (let x = 0; x < w; x += 4) { const wx = x + o, t = 5 + Math.sin(wx * .011 + 1) * 3 + Math.sin(wx * .037) * 2; dk(c, x, Math.round(ufuk - t), 4, Math.round(t), renk); }
      const of = Math.floor(o); for (let n = Math.floor(of / 9) - 1; n * 9 - of < w; n++) if (rs(n * 3.7) > .62) dk(c, n * 9 - of, ufuk - 2 - Math.floor(rs(n) * 3), 1, 1, ISIK);
      const fo = Math.floor(kam * par * 1.6), fn = Math.floor((fo + w * .7) / 420), fx = fn * 420 + 200 - fo;   // deniz feneri
      if (sv.tema === "vapur") { dk(c, fx, ufuk - 22, 4, 20, "#3a2a5a"); dk(c, fx - 1, ufuk - 25, 6, 3, "#3a2a5a"); if (gz.az() || Math.sin(T * 2.2) > .2) { dk(c, fx, ufuk - 24, 4, 2, SARI); c.globalAlpha = .18; dk(c, fx - 14, ufuk - 25, 32, 4, SARI); c.globalAlpha = 1; } }
      else { const yo2 = Math.floor(kam * .2), yn = Math.floor((yo2 + w) / 260), yx = yn * 260 + 90 - yo2; dk(c, yx, ufuk - 3, 14, 3, "#2a1838"); for (let k = 0; k < 9; k++) dk(c, yx + 6, ufuk - 13 + k, 1 + Math.floor(k * .7), 1, "rgba(255,248,232,.85)"); dk(c, yx + 5, ufuk - 14, 1, 12, "#2a1838"); }
    }

    // ---------- zemin ve engeller. sx0/sx1 ekran x, sy üst, sa alt (taban) ----------
    const CATI = [["#2f8f86", "#1f6f6a", "#57b5a8"], ["#5a5f9a", "#40457a", "#8287c4"], ["#c0503a", "#963a2a", "#e07a5c"], ["#7a4a8a", "#5a3468", "#a674b6"]], DUVAR = ["#d9a878", "#c99a80", "#d4b090", "#ba9480"];
    function duman(T, x, y, i) { if (gz.az()) return; for (let n = 0; n < 3; n++) { const p = (T * .22 + n / 3 + i * .17) % 1, b = 2 + Math.round(p * 3); dk(c, Math.round(x + Math.sin(p * 5 + i) * 2 + p * 5), Math.round(y - p * 22), b, b, "rgba(244,232,238," + (.5 * (1 - p)).toFixed(2) + ")"); } }
    function catiCiz(s, x0, x1, sy, T) {
      const r = CATI[s.g % 4], ev = sv.grup[s.g], a = x0 - (s.sol ? 0 : 2), b = x1 + (s.sag ? 0 : 2);
      dk(c, x0, sy + 6, x1 - x0, h - sy - 6, DUVAR[s.g % 4]);
      if (!s.sol) dk(c, x0, sy + 6, 2, h - sy, "rgba(27,16,53,.25)"); if (!s.sag) dk(c, x1 - 2, sy + 6, 2, h - sy, "rgba(27,16,53,.25)");
      const k0 = Math.ceil((s.y + 12) / 26);
      for (let wx = ev[0] + 8 + Math.ceil((s.x0 - ev[0] - 8) / 22) * 22; wx + 8 <= s.x1 && wx + 8 <= ev[1] - 4; wx += 22) { if (wx < ev[0] + 8) continue; for (let k = k0; k * 26 + by < h; k++) { const px = Math.round(wx - kam), py = by + k * 26, yan = rs(wx * .7 + k * 3.1) > .32; dk(c, px - 1, py - 1, 10, 13, "#2a1838"); dk(c, px, py, 8, 11, yan ? ISIK : "#4a3558"); if (yan) { dk(c, px, py, 8, 2, "#fff3b0"); dk(c, px + 3, py, 1, 11, "#c98f3a"); } } }
      dk(c, x0, sy + 44, x1 - x0, h, "rgba(27,16,53,.16)"); dk(c, x0, sy + 84, x1 - x0, h, "rgba(27,16,53,.2)");
      dk(c, a, sy, b - a, 7, r[0]); dk(c, a, sy, b - a, 1, r[2]); dk(c, a, sy + 5, b - a, 2, r[1]); dk(c, a, sy + 7, b - a, 1, "rgba(27,16,53,.35)");
      for (let wx = Math.ceil(s.x0 / 6) * 6; wx < s.x1; wx += 6) dk(c, Math.round(wx - kam), sy + 2, 1, 3, r[1]);
    }
    function iskeleCiz(s, x0, x1, sy) {
      for (let wx = Math.ceil((s.x0 + 4) / 40) * 40; wx < s.x1 - 8; wx += 40) { const px = Math.round(wx - kam); dk(c, px, sy + 8, 5, h, "#5c3a1e"); dk(c, px, sy + 8, 1, h, "#7a5230"); }
      if (!s.sol) dk(c, x0 + 2, sy + 8, 5, h, "#5c3a1e"); if (!s.sag) dk(c, x1 - 7, sy + 8, 5, h, "#5c3a1e");
      dk(c, x0, sy, x1 - x0, 2, "#e2ad6c"); dk(c, x0, sy + 2, x1 - x0, 4, "#c58a4e"); dk(c, x0, sy + 6, x1 - x0, 2, "#7a4f2a");
      for (let wx = Math.ceil(s.x0 / 10) * 10; wx < s.x1; wx += 10) dk(c, Math.round(wx - kam), sy, 1, 6, "#8a5a30");
    }
    function sandik(x, y, en2, boy) { dk(c, x, y, en2, boy, "#6b4526"); dk(c, x + 1, y + 1, en2 - 2, boy - 2, "#c8924f"); dk(c, x + 1, y + 1, en2 - 2, 1, "#e2b272"); for (let k = 0; k < Math.min(en2, boy) - 4; k++) dk(c, x + 2 + k, y + 2 + k, 1, 1, "#8a5a30"); dk(c, x + 3, y + boy - 3, en2 - 6, 1, "#8a5a30"); }
    function tekneCiz(s, x0, x1, sy) {
      const gir = (n) => [x0 + (s.sol ? 0 : n), x1 - (s.sag ? 0 : n + (n ? 3 : 0))];
      let q = gir(0); dk(c, q[0], sy + 2, q[1] - q[0], 3, KREM); q = gir(2); dk(c, q[0], sy + 5, q[1] - q[0], 4, KREM); dk(c, q[0], sy + 8, q[1] - q[0], 1, "#d9cfc0");
      q = gir(3); dk(c, q[0], sy + 9, q[1] - q[0], 3, KIRMIZI); q = gir(5); dk(c, q[0], sy + 12, q[1] - q[0], h, "#231532");
      for (let wx = Math.ceil((s.x0 + 12) / 18) * 18; wx < s.x1 - 14; wx += 18) dk(c, Math.round(wx - kam), sy + 4, 3, 3, "#14224a");
      dk(c, x0, sy, x1 - x0, 2, "#d8b27a"); dk(c, x0, sy, x1 - x0, 1, "#eccb96");
      for (let wx = Math.ceil(s.x0 / 12) * 12; wx < s.x1; wx += 12) dk(c, Math.round(wx - kam), sy, 1, 2, "#a8824e");
    }
    function segCiz(s, T, i) {
      const x0 = Math.round(s.x0 - kam), x1 = Math.round(s.x1 - kam); if (x1 < -4 || x0 > w + 4) return;
      const sy = by + segY(s, d.x), sa = by + s.alt, en2 = x1 - x0, boy = sa - sy, tm = sv.tema;
      if (tm === "cati") {
        if (s.tip === "baca") { catiCiz({ x0: s.x0, x1: s.x1, y: s.alt, g: s.g, sol: true, sag: true }, x0, x1, sa, T); dk(c, x0, sy + 2, en2, boy - 2, "#a85c48"); dk(c, x0, sy + 2, 2, boy - 2, "#c47458"); dk(c, x0 + 3, sy + 6, 3, 1, "#7a3e30"); dk(c, x0 + 1, sy + 9, 3, 1, "#7a3e30"); dk(c, x0 - 1, sy, en2 + 2, 3, "#5a2e2a"); dk(c, x0 - 1, sy, en2 + 2, 1, "#7a4238"); duman(T, x0 + 2, sy - 3, i); }
        else if (s.tip === "kulube") { catiCiz({ x0: s.x0, x1: s.x1, y: s.alt, g: s.g, sol: true, sag: true }, x0, x1, sa, T); const r = CATI[(s.g + 2) % 4]; dk(c, x0, sy + 5, en2, boy - 5, "#b98a6a"); dk(c, x0, sy + 5, 2, boy - 5, "#d4a684"); dk(c, x1 - 2, sy + 5, 2, boy - 5, "#96684e"); dk(c, x0 + 2, sa - 2, en2 - 4, 2, "#96684e"); dk(c, x0 + 4, sa - 15, 7, 15, "#2a1838"); dk(c, x0 + 5, sa - 14, 5, 14, "#5a3a2a"); dk(c, x0 + 8, sa - 8, 1, 2, ISIK); if (boy > 30) { dk(c, x0 + en2 - 10, sy + 10, 7, 8, "#2a1838"); dk(c, x0 + en2 - 9, sy + 11, 5, 6, ISIK); dk(c, x0 + en2 - 9, sy + 11, 5, 1, "#fff3b0"); } dk(c, x0 - 2, sy, en2 + 4, 6, r[0]); dk(c, x0 - 2, sy, en2 + 4, 1, r[2]); dk(c, x0 - 2, sy + 4, en2 + 4, 2, r[1]); dk(c, x0 - 2, sy + 6, en2 + 4, 1, "rgba(27,16,53,.35)"); }
        else catiCiz(s, x0, x1, sy, T);
      } else if (tm === "iskele") {
        if (s.tip === "sal") { dk(c, x0, sy, en2, 2, "#b98a52"); dk(c, x0, sy + 2, en2, 5, "#8a5a2e"); for (let k = 3; k < en2 - 2; k += 7) dk(c, x0 + k, sy + 3, 2, 2, "#5c3a1e"); dk(c, x0 + 5, sy, 1, 7, "#e8d8b0"); dk(c, x1 - 6, sy, 1, 7, "#e8d8b0"); return; }
        if (s.tip !== "zemin") iskeleCiz({ x0: s.x0, x1: s.x1, sol: true, sag: true }, x0, x1, sa); else return iskeleCiz(s, x0, x1, sy);
        if (s.tip === "sandik") { if (boy > 30) { const u = Math.round(boy / 3); sandik(x0, sa - u, en2, u); sandik(x0 + 1, sa - 2 * u, en2 - 2, u); sandik(x0 + 2, sy, en2 - 3, boy - 2 * u); } else if (boy > 16) { const u = Math.round(boy / 2); sandik(x0, sa - u, en2, u); sandik(x0 + 1, sy, en2 - 2, boy - u); } else sandik(x0, sy, en2, boy); }
        else if (s.tip === "baba") { dk(c, x0 + 1, sy + 2, en2 - 2, boy - 2, "#2a2732"); dk(c, x0, sy, en2, 3, "#3d3948"); dk(c, x0 + 1, sy, en2 - 3, 1, "#6a6578"); dk(c, x0, sa - 2, en2, 2, "#1d1a24"); }
        else if (s.tip === "fici") { dk(c, x0, sy + 1, en2, boy - 1, "#9a6236"); dk(c, x0 + 1, sy, en2 - 2, boy, "#9a6236"); dk(c, x0 + 2, sy + 1, 2, boy - 2, "#bd8250"); dk(c, x0, sy + 3, en2, 1, "#4a3020"); dk(c, x0, sa - 4, en2, 1, "#4a3020"); dk(c, x0 + 1, sy, en2 - 2, 1, "#c99560"); }
      } else {
        if (s.tip === "kayik") { dk(c, x0, sy, en2, 2, "#e2ad6c"); dk(c, x0 + 1, sy + 2, en2 - 2, 4, "#8a5a2e"); dk(c, x0 + 3, sy + 6, en2 - 6, 3, "#6b4526"); dk(c, x0 + 4, sy + 3, en2 - 8, 1, "#a8743e"); return; }
        if (s.tip !== "zemin") tekneCiz({ x0: s.x0, x1: s.x1, sol: true, sag: true }, x0, x1, sa); else return tekneCiz(s, x0, x1, sy);
        if (s.tip === "kamara") { dk(c, x0, sy + 3, en2, boy - 3, KREM); dk(c, x0, sy + 3, 1, boy - 3, "#d9cfc0"); dk(c, x1 - 1, sy + 3, 1, boy - 3, "#d9cfc0"); dk(c, x0, sa - 2, en2, 2, "#d9cfc0"); for (let k = 5; k + 5 < en2; k += 11) { dk(c, x0 + k - 1, sy + 6, 7, 7, "#231532"); dk(c, x0 + k, sy + 7, 5, 5, ISIK); dk(c, x0 + k, sy + 7, 5, 1, "#fff3b0"); } if (boy > 28) for (let k = 5; k + 5 < en2; k += 11) { dk(c, x0 + k - 1, sy + 20, 7, 7, "#231532"); dk(c, x0 + k, sy + 21, 5, 5, rs(s.x0 + k) > .4 ? ISIK : "#4a3558"); } dk(c, x0 - 1, sy, en2 + 2, 3, KIRMIZI); dk(c, x0 - 1, sy, en2 + 2, 1, "#ff6a5a"); }
        else if (s.tip === "simit") { dk(c, x0 + 3, sy + 8, 2, boy - 8, "#8a8170"); dk(c, x0, sy, en2, 9, KIRMIZI); dk(c, x0 + 3, sy, en2 - 6, 2, "#fff"); dk(c, x0 + 3, sy + 7, en2 - 6, 2, "#fff"); dk(c, x0, sy + 3, 2, 3, "#fff"); dk(c, x1 - 2, sy + 3, 2, 3, "#fff"); dk(c, x0 + 3, sy + 3, en2 - 6, 3, "#231532"); }
        else if (s.tip === "baca") { dk(c, x0, sy + 4, en2, boy - 4, KIRMIZI); dk(c, x0, sy + 4, 2, boy - 4, "#ff6a5a"); dk(c, x0, sy + 9, en2, 2, KREM); dk(c, x0 - 1, sy, en2 + 2, 4, "#231532"); dk(c, x0 - 1, sy, en2 + 2, 1, "#4a3a5e"); duman(T, x0 + 4, sy - 3, i); }
      }
    }
    function ipCiz(t, T) {
      const x0 = Math.round(t.x0 - kam), x1 = Math.round(t.x1 - kam); if (x1 < -12 || x0 > w + 12) return;
      const ya = by + t.y, tm = sv.tema, sal = gz.az() ? 0 : Math.floor(T * 2 + t.x0) % 2, D = "rgba(27,16,53,.6)";
      for (const px of [x0 - 5, x1 + 4]) { const zy = zeminY(sv, px + kam); dk(c, px, ya - 9, 1, (zy === Infinity ? h : by + zy) - ya + 9, D); dk(c, px - 1, ya - 10, 3, 2, D); }
      dk(c, x0 - 5, ya - 7, x1 - x0 + 10, 1, tm === "iskele" ? "#c9a878" : KREM);
      if (tm === "cati") { const R2 = [KREM, KIRMIZI, "#57b5a8", SARI, "#8287c4"]; for (let x = x0, i = 0; x + 6 <= x1; x += 9, i++) { const en2 = 5 + (i % 2), boy = 4 + (i % 2), oy = (i + sal) % 2 ? 0 : 1; dk(c, x, ya - 6, en2, boy + oy, R2[i % 5]); dk(c, x, ya - 6, en2, 1, "rgba(27,16,53,.3)"); dk(c, x + 1, ya - 7, 1, 2, "#5c3a1e"); dk(c, x + en2 - 2, ya - 7, 1, 2, "#5c3a1e"); } }
      else if (tm === "iskele") { for (let x = x0; x < x1; x += 3) dk(c, x + (((x - x0) / 3 + sal) % 2 ? 1 : 0), ya - 6, 1, 5, "rgba(201,168,120,.75)"); dk(c, x0, ya - 4, x1 - x0, 1, "rgba(201,168,120,.6)"); dk(c, x0, ya - 1, x1 - x0, 1, "#c9a878"); for (let x = x0 + 6; x + 4 <= x1; x += 15) { dk(c, x, ya - 3, 4, 4, KIRMIZI); dk(c, x, ya - 3, 4, 1, "#fff"); } }
      else { const R2 = [KIRMIZI, SARI, KREM]; for (let x = x0, i = 0; x + 6 <= x1; x += 8, i++) { const r = R2[(i + sal) % 3]; dk(c, x, ya - 6, 6, 2, r); dk(c, x + 1, ya - 4, 4, 2, r); dk(c, x + 2, ya - 2, 2, 2, r); } }
    }
    function bayrakCiz(x, y, renk, boy, T, dalga) { const px = Math.round(x - kam); if (px < -14 || px > w + 4) return; dk(c, px, y - boy, 1, boy, KREM); dk(c, px - 1, y - 1, 3, 1, "#8a8170"); const z = dalga && !gz.az() ? Math.floor(T * 5) % 2 : 0; dk(c, px + 1, y - boy + z, 5, 5, renk); dk(c, px + 6, y - boy + 1 - z, 3, 4, renk); dk(c, px + 1, y - boy + z, 5, 1, "rgba(255,255,255,.35)"); }

    function ciz(T) {
      c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = false;
      const tm = sv.tema, ufuk = tm === "cati" ? by + 34 : by - 30;
      gok(tm === "cati" ? by + 8 : ufuk); if (tm === "cati") dk(c, 0, by + 8, w, h, "#f4a95c");
      if (tm === "cati") { yildiz(T, ufuk, 14); ay(Math.round(w * .8), Math.round(ustP + 22), 6); tepeler(ufuk - 10, .06, "#3f2260", 30, 80); uzakKasaba(ufuk + 4, .16, "#33204f", "#c9924a", 37, 20, 34, 76); uzakKasaba(ufuk + 30, .36, "#27163c", ISIK, 31, 18, 20, 58); dk(c, 0, ufuk + 60, w, h, "#1d1030"); }
      else { if (tm === "vapur") { yildiz(T, ufuk, 26); ay(Math.round(w * .78), Math.round(ustP + 24), 8); } else yildiz(T, ufuk, 8); deniz(T, ufuk); uzakKiyi(T, ufuk, .07, tm === "vapur" ? "#1d1238" : "#3a2258"); }
      const S = sv.seg; for (let i = 0; i < S.length; i++) segCiz(S[i], T, i);
      for (const t of sv.tavan) ipCiz(t, T);
      // bayraklar, bitiş, Gece
      for (let i = 0; i < sv.bayrak.length; i++) bayrakCiz(sv.bayrak[i] - 9, by + zeminY(sv, sv.bayrak[i]), i <= d.b ? KIRMIZI : "#8a8170", 18, T + i, i <= d.b);
      const fy = by + zeminY(sv, sv.bitis); bayrakCiz(sv.bitis + 12, fy, SARI, 26, T, true);
      if (sv.bitis + 30 - kam > -20 && sv.bitis + 30 - kam < w + 20) gz.kediCiz(c, Math.round(sv.bitis + 30 - kam), fy, T, -1, false);
      // Tinko
      const tx = Math.round(d.x - kam), ty = Math.round(by + d.y), gizli = (mod === "dondu" && Math.floor(zaman * 14) % 2) || (yanip > 0 && Math.floor(yanip * 10) % 2);
      if (!gizli) gz.tinkoCiz(c, tx, ty, mod === "bitti" ? 0 : 2, mod === "kos" && !durak ? (d.yerde ? 1 + (Math.floor(faz) % 2) : 1) : 0);
      for (const p of parca) dk(c, Math.round(p[0] - kam), Math.round(by + p[1]), p[5], p[5], p[6]);
      if (sv.su !== null) { const sy = by + sv.su; dk(c, 0, sy, w, h - sy, tm === "vapur" ? "#101a42" : "#14224a"); const o = Math.floor(kam), kay = gz.az() ? 0 : Math.floor(T * 3); for (let gx = Math.floor(o / 8) - 1; gx * 8 - o < w; gx++) dk(c, gx * 8 - o + ((gx + kay) % 2) * 2, sy, 4, 1, tm === "vapur" ? "#33407e" : "#4a5aa8"); piril(T, sy + 4, h, 1); }
      // ipucu ve yazılar
      const ort = Math.round(w / 2);
      if (mod === "bekle" && !perdeYon) {
        const tus2 = gz.kollu() ? "A" : gz.kaba ? "DOKUN" : "BOŞLUK", ne = durak ? "devam" : "zıpla", t1 = en(tus2), t2 = en(" " + ne), x = ort - Math.round((t1 + t2 + 14) / 2), y = Math.round(ustP + 34);
        if (ilkGiris) { const a = (no + 1) + " · " + sv.ad, e2 = en(a, 20); dk(c, ort - Math.round(e2 / 2) - 6, y - 30, e2 + 12, 22, KOYU); yazi(a, ort - Math.round(e2 / 2), y - 30, KREM, 20); }
        dk(c, x - 1, y - 1, t1 + t2 + 16, 14, KOYU); dk(c, x, y, t1 + 8, 12, SARI); yazi(tus2, x + 4, y, KOYU); yazi(" " + ne, x + t1 + 9, y, "#fff");
        const not = ipucu ? [ipucu] : ilkGiris && no === 0 ? ["kısa bas: alçak zıpla", "basılı tut: yüksek zıpla"] : [];
        not.forEach((m, i) => { const e2 = en(m); dk(c, ort - Math.round(e2 / 2) - 4, y + 17 + i * 13, e2 + 8, 13, KOYU); yazi(m, ort - Math.round(e2 / 2), y + 18 + i * 13, ipucu ? SARI : KREM); });
      }
      if (mod === "bitti") { const a = sv.ad + " TAMAM", e2 = en(a, 20), y = Math.round(ustP + 14); dk(c, ort - Math.round(e2 / 2) - 6, y, e2 + 12, 22, SARI); yazi(a, ort - Math.round(e2 / 2), y, KOYU, 20); }
      if (mod === "secim") secimCiz(T);
      if (perde > 0) { const B = 8; for (let y = 0; y < h; y += B) for (let x = 0; x < w; x += B) if (rs(x * .37 + y * 1.91) < perde * 1.05) dk(c, x, y, B, B, KOYU); }
    }

    // ---------- seviye seçimi ----------
    function kartlar() { const n = 4, sut = w >= 372 ? 4 : 2, kw = 84, kh = 40, ara = 8, sat = Math.ceil(n / sut), tw = sut * kw + (sut - 1) * ara, th = sat * kh + (sat - 1) * ara, x0 = Math.round((w - tw) / 2), ust2 = Math.round(ustP), y0 = Math.round(ust2 + Math.max(34, (h - altP - ust2 - th) / 2)), K = []; for (let i = 0; i < n; i++) K.push([x0 + (i % sut) * (kw + ara), y0 + Math.floor(i / sut) * (kh + ara), kw, kh]); K.sut = sut; return K; }
    function secimCiz(T) {
      dk(c, 0, 0, w, h, "rgba(27,16,53,.62)"); const K = kartlar(), b = hepsi() ? "PARKUR TAMAM" : "SEVİYE SEÇ", e2 = en(b, 20); yazi(b, Math.round((w - e2) / 2), K[0][1] - 28, hepsi() ? SARI : KREM, 20);
      K.forEach((k, i) => { const s = i === sec, ac = i === 3 || acik(i), z = s && !gz.az() ? Math.floor(T * 2.5) % 2 : 0;
        dk(c, k[0] - 2, k[1] - 2 - z, k[2] + 4, k[3] + 4, s ? SARI : "#4a3a6a"); dk(c, k[0], k[1] - z, k[2], k[3], i === 3 ? "#3a1420" : KOYU);
        if (i === 3) { yazi("KASABAYA", k[0] + 8, k[1] + 7 - z, KREM); yazi("DÖN ▸", k[0] + 8, k[1] + 20 - z, s ? SARI : KREM); return; }
        yazi(String(i + 1), k[0] + 7, k[1] + 3 - z, ac ? KIRMIZI : "#6a5a8a", 20); yazi(SEVIYE[i].ad, k[0] + 22, k[1] + 8 - z, ac ? KREM : "#6a5a8a");
        if (kayit.bitti[i]) { const x = k[0] + 8, y = k[1] + 27 - z; dk(c, x, y + 3, 2, 2, "#22C55E"); dk(c, x + 2, y + 5, 2, 2, "#22C55E"); dk(c, x + 4, y + 3, 2, 2, "#22C55E"); dk(c, x + 6, y + 1, 2, 2, "#22C55E"); yazi("tamam", x + 12, y - 1, "#9be3b4"); }
        else yazi(ac ? "hazır" : "kilitli", k[0] + 8, k[1] + 26 - z, ac ? "#c9bfe0" : "#6a5a8a"); });
    }
    function secimKare() {
      const y = gz.yon(), K = kartlar(); let s = sec;
      if (y[0] && !yonOnce[0]) s += y[0]; if (y[1] && !yonOnce[1]) s += y[1] * K.sut;
      yonOnce = [y[0], y[1]]; s = Math.max(0, Math.min(3, s)); if (s !== sec) { sec = s; gz.ses("tik"); }
    }

    // ---------- döngü ----------
    function olay(o) {
      if (o === "zipla") gz.ses("zipla");
      else if (o === "indi") { gz.ses("adim"); if (!gz.az()) for (let k = 0; k < 4; k++) parca.push([d.x + (k - 1.5) * 3, d.y - 1, (k - 1.5) * 9, -12 - rs(k + d.x) * 10, .28, 2, "rgba(255,248,232,.7)"]); }
      else if (o === "bayrak") { gz.ses("sec"); if (!gz.az()) for (let k = 0; k < 5; k++) parca.push([sv.bayrak[d.b] - 6, d.y - 16, (rs(k) - .5) * 40, -30 - rs(k + 3) * 30, .5, 1, SARI]); }
    }
    function kare(dt, T) {
      if (perdeYon) { perde += perdeYon * dt / .22; if (perde >= 1) { perde = 1; perdeYon = -1; const is = perdeIs; perdeIs = null; if (is) is(); } else if (perde <= 0) { perde = 0; perdeYon = 0; } }
      if (mod === "kos") {
        birikim += dt; let n = 0;
        while (birikim >= FIZIK.H && n++ < 12) { birikim -= FIZIK.H; adim(d, { bas: basK, tut: tut }); basK = false; if (d.olay) olay(d.olay); if (d.son) break; }
        if (d.yerde) { faz += dt * 9; const a = Math.floor(faz); if (a !== sonAdim) { sonAdim = a; if (a % 2) gz.ses("adim"); } }
        if (d.son === "bitti") { mod = "bitti"; zaman = 0; miyavZ = .45; kayit.bitti[no] = 1; gz.yaz("parkur", kayit); gz.ses("dogru"); }
        else if (d.son) { mod = "dondu"; zaman = 0; gz.ses("yanlis"); ipucu = d.ned === "ip" ? "ipin altında kısa bas" : d.ned === "yuksek" ? "yüksek engelde basılı tut" : ""; if (sv.su !== null && d.y > sv.su - 6 && !gz.az()) for (let k = 0; k < 8; k++) parca.push([d.x + (k - 3.5) * 2, sv.su, (k - 3.5) * 14, -50 - rs(k) * 40, .5, 2, "rgba(210,235,255,.85)"]); if (d.son === "carpti" && !gz.az()) for (let k = 0; k < 5; k++) parca.push([d.x + 6, d.y - 10, 20 + rs(k) * 30, -40 + k * 18, .3, 2, SARI]); }
      } else if (mod === "dondu") { zaman += dt; if (zaman > .55) { const b = d.b; d = yeni(sv, b); mod = "bekle"; ilkGiris = false; yanip = .6; birikim = 0; tut = false; basK = false; } }
      else if (mod === "bitti") { zaman += dt; if (miyavZ > 0 && zaman > miyavZ) { miyavZ = -1; gz.ses("miyav"); } if (zaman > 1.2 && !perdeYon) { zaman = -99; gecis(() => { if (no < 2) seviyeAc(no + 1, 0); else secimAc(); }); } }
      else if (mod === "secim") secimKare();
      if (yanip > 0) yanip -= dt;
      for (const p of parca) { p[0] += p[2] * dt; p[1] += p[3] * dt; p[3] += 260 * dt; p[4] -= dt; } if (parca.length) parca = parca.filter((p) => p[4] > 0);
      const hedef = d.x - Math.round(w * oran); kam = mod === "kos" || mod === "bitti" ? hedef : kam + (hedef - kam) * Math.min(1, dt * 12);
      ciz(T);
    }
    function boyut(vw, vh) {
      const u = gz.ust(), a = gz.alt(), bant = vh - u - a;
      yo = Math.max(2, Math.min(5, Math.floor(bant / 170), Math.floor(vw / 190))); w = Math.ceil(vw / yo); h = Math.ceil(vh / yo);
      tuval.width = w * 2; tuval.height = h * 2; tuval.style.width = w * yo + "px"; tuval.style.height = h * yo + "px";
      ustP = u / yo; altP = a / yo; by = Math.round(ustP + (h - altP - ustP) * (bant / yo > 230 ? .74 : .7)); oran = w < 260 ? .22 : .28; kam = d.x - Math.round(w * oran);
    }
    function a(bas) {
      if (!bas) { tut = false; return; } if (perdeYon) return;
      if (mod === "bekle") { mod = "kos"; durak = false; ilkGiris = false; tut = false; basK = false; gz.ses("tik"); }
      else if (mod === "kos") { basK = true; tut = true; }
      else if (mod === "secim") secUygula(sec);
      else if (mod === "bitti" && zaman > .5) zaman = 9;
    }
    function dokun(tip, x, y) {
      if (tip === "birak") return a(false); if (tip !== "bas") return;
      if (mod === "secim") { const lx = x / yo, ly = y / yo, K = kartlar(); for (let i = 0; i < K.length; i++) if (lx >= K[i][0] - 3 && lx <= K[i][0] + K[i][2] + 3 && ly >= K[i][1] - 3 && ly <= K[i][1] + K[i][3] + 3) { sec = i; return secUygula(i); } return; }
      a(true);
    }
    function dugme(ad) { if (perdeYon) return; if (ad === "bastan" && mod !== "secim") gecis(() => seviyeAc(no, 0)); else if (ad === "secim") { if (mod === "secim") gecis(() => seviyeAc(Math.min(2, sec), 0)); else secimAc(); } }
    const gizlendi = () => { if (document.hidden && mod === "kos") { mod = "bekle"; durak = true; tut = false; basK = false; } };
    document.addEventListener("visibilitychange", gizlendi);

    if (hepsi()) { seviyeAc(0, 0); secimAc(); } else seviyeAc(Math.max(0, kayit.bitti.indexOf(0)), 0);
    return { kare: kare, boyut: boyut, a: a, dugme: dugme, dokun: dokun, kapat: () => document.removeEventListener("visibilitychange", gizlendi), _d: () => ({ x: d.x, y: d.y, yerde: d.yerde, b: d.b, mod: mod, no: no, son: d.son, sec: sec, yo: yo, w: w, h: h, by: by, kam: kam, durak: durak }) };
  };
})();
