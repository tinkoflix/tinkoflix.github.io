// Balık tutma: rıhtımdan tek tuşla oynanan sakin oyun. Kasabadan açılır (kasaba.js yükler, gz sözleşmesiyle çağırır).
// Basılı tut: iğne iner. Bırak: yavaşça yükselir. İğne balığın ağzına değince kendiliğinden takılır. Sayaç, süre, puan, can yok; yalnız "n / 10 tür" defteri.
// Yüzeydeki balıklar yavaş ve kolaydır; derindekiler iğne yanlarında hızlı hareket ederse ürker. Dipteki barbun ve çizme için iğneyi dibe bırakıp beklemek yeter.
// Benzetim sabit adımlıdır ve saf adim() işlevindedir, rastgelelik tohumludur; konsept_inis/balik_bot.cjs aynı işlevle on türün de yakalandığını doğrular.
(function () {
  "use strict";
  const H = 1 / 120, IGNE = { IN: 60, CIK: -20, K: 3.5, UST: -4, CEK: -95 };
  // bant: derinlik dilimi (D'nin oranı) · hiz px/sn · urk: iğne bu hızdan çabuk hareket ederse kaçar (0 = ürkmez) · ilgi: iğneye yönelme hızı · kap: ağız-iğne dikey payı
  const TUR = [
    { ad: "İSTAVRİT", soz: "Körfezin en kalabalık sınıfı. Yoklamada hep var.", bant: [.10, .26], hiz: 16, urk: 0, ilgi: 12, kap: 5, adet: 2, ara: [2, 5], ilkBek: .6, en: 13, boy: 5, kuyruk: 3, sirt: "#3f7f9f", karin: "#d5e0ea", ek: "cizgi", cizgi: "#e8c66a" },
    { ad: "SARDALYA", soz: "Tek gezmez. Grup çalışmasını ciddiye alıyor.", bant: [.07, .2], hiz: 22, urk: 0, ilgi: 8, kap: 4, adet: 3, suru: 3, ara: [7, 11], ilkBek: 3, en: 9, boy: 3, kuyruk: 2, sirt: "#2f5fa8", karin: "#e6eef5" },
    { ad: "İZMARİT", soz: "Küçük ama inatçı. Oltayı bırakmak aklına gelmedi.", bant: [.28, .42], hiz: 18, urk: 46, ilgi: 9, kap: 4, adet: 1, ara: [4, 8], ilkBek: 4, en: 11, boy: 6, kuyruk: 3, sirt: "#8a7a66", karin: "#d8cfc0", ek: "nokta" },
    { ad: "KEFAL", soz: "Rıhtımın dibinden ayrılmaz. Kasabayı senden iyi bilir.", bant: [.36, .54], hiz: 24, urk: 40, ilgi: 7, kap: 4, adet: 1, ara: [6, 11], ilkBek: 6, en: 17, boy: 5, kuyruk: 4, sirt: "#6a758a", karin: "#cfd6de", ek: "serit", cizgi: "#8a94a6" },
    { ad: "KUPES", soz: "Gece'nin favorisi. Kokusunu rıhtımdan aldı.", bant: [.44, .6], hiz: 20, urk: 34, ilgi: 7, kap: 4, adet: 2, ara: [8, 14], ilkBek: 8, en: 12, boy: 6, kuyruk: 3, sirt: "#7a9a6a", karin: "#e6e2c0", ek: "serit", cizgi: "#e8c020" },
    { ad: "ÇİPURA", soz: "Alnındaki sarı çizgi doğuştan. Fosforlu kalem değil.", bant: [.56, .74], hiz: 22, urk: 28, ilgi: 5, kap: 4, adet: 1, ara: [9, 15], ilkBek: 10, en: 13, boy: 9, kuyruk: 3, sirt: "#9aa6b4", karin: "#e8edf2", ek: "alin" },
    { ad: "LEVREK", soz: "Hızlı yüzer, geç yakalanır. Acele edene görünmez.", bant: [.66, .86], hiz: 36, urk: 24, ilgi: 4, kap: 4, adet: 1, ara: [14, 24], ilkBek: 16, en: 19, boy: 6, kuyruk: 4, sirt: "#3f4a5c", karin: "#c9d2dc", ek: "diken" },
    { ad: "BARBUN", soz: "Dipte gezer, bıyığıyla yoklar. Sabırlıya gelir.", bant: [.88, .95], hiz: 12, urk: 15, ilgi: 3, kap: 4, adet: 1, ara: [14, 22], ilkBek: 14, en: 12, boy: 5, kuyruk: 3, sirt: "#e0524a", karin: "#f6b0a0", ek: "biyik", cizgi: "#f0c030" },
    { ad: "ESKİ ÇİZME", soz: "Balık değil. Teki nerede, bilen yok.", esya: "dip", hiz: 5, urk: 0, ilgi: 0, kap: 5, adet: 1, ara: [24, 40], ilkBek: 8, ilk: 3, en: 0, boy: 9 },
    { ad: "ŞİŞEDE NOT", soz: "", esya: "yuzey", mutlak: [4, 6], hiz: 7, urk: 0, ilgi: 0, kap: 5, adet: 1, ara: [30, 50], ilkBek: 10, ilk: 6, en: 0, boy: 6 },
  ];
  const NOT = ["Bunu okuyorsan mola vermişsin. İyi etmişsin.", "Çöpe atmaya kıyamadım. Matematik defterimin son sayfası.", "Körfezin öbür yakasından selam. Burada da ödev var.", "Bu şişeyi bulan kişi bugün erken yatsın."];

  // ---------- benzetim: tek sabit adım. S durum, tut: tuş basılı mı ----------
  function rasgele(S) { let t = (S.tohum = (S.tohum + 0x6D2B79F5) | 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function yeni(W, D, hx, bulunan, tohum) { return { W: W, D: D, hx: hx, y: IGNE.UST, v: 0, mod: "av", balik: [], bek: TUR.map((t) => t.ilkBek), tohum: (tohum || 20261222) | 0, t: 0, bulunan: (bulunan || []).slice(), takili: null, yeni: false, olay: null, urken: null }; }
  const sinir = (S) => Math.max(-40, S.hx - 240);
  function dogur(S, i) {
    const t = TUR[i], x0 = Math.max(-14, S.hx - 205) - rasgele(S) * 12, by = t.esya === "dip" ? S.D - 4 : t.mutlak ? t.mutlak[0] + rasgele(S) * (t.mutlak[1] - t.mutlak[0]) : S.D * (t.bant[0] + rasgele(S) * (t.bant[1] - t.bant[0])), n = t.suru || 1;
    for (let k = 0; k < n; k++) S.balik.push({ tur: i, x: x0 - k * (t.en + 6), by: by + (k ? (rasgele(S) - .5) * 7 : 0), y: by, yon: 1, d: 0, t: 0, yas: 0, faz: rasgele(S) * 6.28, don: S.hx + 8 + rasgele(S) * Math.max(1, S.W - S.hx - 20) });
  }
  function adim(S, tut) {
    const I = IGNE; S.olay = null; S.t += H;
    if (S.mod === "av") {
      const oy = S.y; S.v += ((tut ? I.IN : I.CIK) - S.v) * Math.min(1, I.K * H); S.y += S.v * H;
      if (S.y <= I.UST) { S.y = I.UST; if (S.v < 0) S.v = 0; } else if (S.y >= S.D - 4) { S.y = S.D - 4; S.v = 0; }
      if (oy < 0 && S.y >= 0) S.olay = "su";
    } else if (S.mod === "cek") { S.v = 0; S.y += I.CEK * H; if (S.y <= I.UST) { S.y = I.UST; S.mod = "kart"; S.olay = "cikti"; } }
    for (let i = 0; i < TUR.length; i++) {
      const t = TUR[i]; if (S.bulunan.length < (t.ilk || 0)) continue; let n = S.takili && S.takili.tur === i && t.esya ? 1 : 0; for (const f of S.balik) if (f.tur === i) n++;
      if (n >= (t.suru ? 1 : t.adet)) continue; S.bek[i] -= H; if (S.bek[i] > 0) continue;
      S.bek[i] = (t.ara[0] + rasgele(S) * (t.ara[1] - t.ara[0])) * (S.bulunan.includes(i) ? 1 : .75); dogur(S, i);
    }
    const sn = sinir(S);
    for (let k = S.balik.length - 1; k >= 0; k--) {
      const f = S.balik[k], t = TUR[f.tur]; f.yas += H; f.t += H; f.faz += H * 2.2; f.x += f.yon * t.hiz * (f.d ? 3.2 : 1) * H;
      if (!f.d) {
        if (f.yon > 0 && f.x + t.en / 2 >= f.don) f.yon = -1;
        const mx = f.x + f.yon * t.en / 2, uz = (S.hx - mx) * f.yon;
        if (S.mod === "av" && S.y > 0) {
          if (t.ilgi && uz > 0 && uz < 64 && Math.abs(S.y - f.by) < 18) f.by += Math.sign(S.y - f.by) * Math.min(Math.abs(S.y - f.by), t.ilgi * H);
          if (t.urk && Math.abs(S.v) > t.urk && Math.abs(f.x - S.hx) < 34 && Math.abs(f.y - S.y) < 20) { f.d = 1; f.yon = -1; f.t = 0; S.olay = "urktu"; S.urken = f; }
          else if (Math.abs(mx - S.hx) <= 3.5 && Math.abs(f.y - S.y) <= t.kap) { S.balik.splice(k, 1); S.takili = f; S.yeni = !S.bulunan.includes(f.tur); S.mod = "cek"; S.olay = "takildi"; continue; }
        }
      }
      f.y = f.by + (t.esya === "dip" ? 0 : Math.sin(f.faz) * 1.5);
      if (f.yon < 0 && f.x < sn) S.balik.splice(k, 1);
    }
    return S;
  }
  function devam(S) { if (S.takili && !S.bulunan.includes(S.takili.tur)) S.bulunan.push(S.takili.tur); S.takili = null; S.mod = "av"; S.y = IGNE.UST; S.v = 0; }
  if (typeof module !== "undefined") module.exports = { TUR: TUR, IGNE: IGNE, H: H, yeni: yeni, adim: adim, devam: devam, sinir: sinir };
  if (typeof window === "undefined") return;

  // ---------- çizim: türler. (x, y) gövdenin ortası, yon 1 sağa bakar ----------
  const K0 = "#1d1416", KOYU = "#2a1838", SARI = "#FBFF0A", KIRMIZI = "#F21817", KREM = "#fff8e8", GOLGE = "#3d3558";
  const rs = (n) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  function balikCiz(dk, c, i, x, y, yon, golge) {
    const t = TUR[i], K = golge ? GOLGE : K0, rk = (q) => (golge ? GOLGE : q), r = (dx, dy, ww, hh, q) => dk(c, yon > 0 ? x + dx : x - dx - ww, y + dy, ww, hh, rk(q));
    if (t.esya === "dip") {   // eski çizme
      r(-5, -4, 7, 6, K0); r(-5, 0, 11, 6, K0); r(-4, -3, 5, 6, "#7a4a2a"); r(-4, 1, 9, 3, "#7a4a2a"); r(-4, 4, 9, 1, "#3a2418"); r(-4, -3, 5, 1, "#a8703f"); r(-3, -2, 1, 3, "#a8703f"); r(2, 1, 3, 1, "#a8703f"); r(-1, -1, 1, 1, KREM); r(-1, 1, 1, 1, KREM); r(3, 2, 2, 2, "#3a2418");
      return;
    }
    if (t.esya === "yuzey") {   // şişede not
      r(-7, -3, 11, 6, K0); r(3, -2, 4, 4, K0); r(6, -2, 3, 4, K0); r(-6, -2, 9, 4, "#5fb58a"); r(-6, -2, 9, 1, "#a8e6c4"); r(3, -1, 3, 2, "#5fb58a"); r(6, -1, 2, 2, "#c8924f"); r(-4, -1, 5, 2, KREM); r(-3, 0, 3, 1, "#c9bfae"); r(-6, 1, 9, 1, "#3f8f6a");
      return;
    }
    const L = t.en, B = t.boy, y0 = -Math.floor(B / 2), sp = [], mid = y0 + Math.max(1, Math.round(B * .45));
    for (let j = 0; j < B; j++) { const q = (j + .5) / B * 2 - 1; sp.push(Math.max(2, Math.round(L / 2 * Math.sqrt(Math.max(0, 1 - q * q * .92))))); }
    const sm = Math.max.apply(null, sp), th = Math.max(1, Math.min(t.kuyruk, Math.floor(B / 2) + 1)), tc = y0 + Math.floor(B / 2);
    // kuyruk (çatallı), gövdenin arkasında
    for (let k = 0; k < t.kuyruk; k++) { const hg = Math.min(th, 1 + k), cx = -sm - 1 - k; r(cx, tc - hg - 1, 1, hg * 2 + 2 + (B % 2), K); r(cx, tc - hg, 1, hg * 2 + (B % 2), t.sirt); }
    r(-sm - 1 - t.kuyruk, tc - th, 1, th * 2 + (B % 2), K); if (t.kuyruk > 2) r(-sm - t.kuyruk, tc - (B % 2 ? 0 : 1) + (B % 2 ? 0 : 0), 1, B % 2 ? 1 : 2, K);
    // sırt yüzgeci
    if (t.ek === "diken") { r(-4, y0 - 3, 4, 3, K); r(-3, y0 - 2, 2, 2, t.sirt); r(1, y0 - 2, 4, 2, K); r(2, y0 - 1, 2, 1, t.sirt); }
    else if (B > 3) { r(-3, y0 - 2, 5, 2, K); r(-2, y0 - 1, 3, 1, t.sirt); }
    // gövde: önce dış çizgi, sonra dolgu
    r(-sp[0], y0 - 1, sp[0] * 2, 1, K); r(-sp[B - 1], y0 + B, sp[B - 1] * 2, 1, K);
    for (let j = 0; j < B; j++) r(-sp[j] - 1, y0 + j, sp[j] * 2 + 2, 1, K);
    for (let j = 0; j < B; j++) r(-sp[j], y0 + j, sp[j] * 2, 1, y0 + j < mid ? t.sirt : t.karin);
    if (B > 3) r(-sp[B - 1] + 1, y0 + B - 1, sp[B - 1] * 2 - 2, 1, "rgba(255,255,255,.35)");
    // türe özgü ayrıntı
    if (t.ek === "cizgi") r(-sm + 2, mid, sm * 2 - 5, 1, t.cizgi);
    else if (t.ek === "nokta") { r(-1, mid - 1, 2, 2, "#2a2026"); r(-sm + 2, mid, 3, 1, "#6a5c4c"); }
    else if (t.ek === "serit") { r(-sm + 2, mid - 1, sm * 2 - 6, 1, t.cizgi); r(-sm + 3, mid + 1, sm * 2 - 7, 1, t.cizgi); }
    else if (t.ek === "alin") { r(sm - 5, y0 + 1, 1, 3, "#f0c030"); r(sm - 6, y0 + 5, 2, 1, "#f2a0a0"); r(-sm + 3, mid + 1, sm - 1, 1, "#c8d0da"); }
    else if (t.ek === "biyik") { r(-sm + 2, mid, sm * 2 - 5, 1, t.cizgi); r(sm - 2, y0 + B, 1, 2, K); r(sm - 4, y0 + B, 1, 2, K); }
    else if (t.ek === "diken") r(-sm + 3, mid, sm * 2 - 8, 1, "#8a94a6");
    if (B > 3) r(0, mid + 1, 2, 1, t.sirt);   // göğüs yüzgeci
    // göz
    const gy = y0 + Math.max(0, Math.floor(B * .3)), gs = sp[gy - y0];
    if (B > 3) { r(gs - 3, gy, 2, 2, "#fff"); r(gs - 2, gy, 1, 1, K0); } else r(gs - 2, gy + 1, 1, 1, K0);
  }

  // ---------- oyun ----------
  const GOK = ["#20123c", "#34205a", "#5a2a6c", "#8e3a6c", "#c9565c", "#ea8250", "#f6b866"], GOKG = ["#0e0820", "#150d2c", "#1b1035", "#24163f", "#2f1c50", "#3f2462", "#56306e"], BANT = [.34, .54, .69, .8, .89, .95, 1];
  const SU = ["#3d5fa6", "#31509a", "#274288", "#1e3574", "#172a60", "#11204c"], SUG = ["#1f2f68", "#1a285c", "#152150", "#111b44", "#0e1638", "#0b122e"], SUB = [.1, .26, .46, .66, .86, 1];

  (window.TinkoOyun = window.TinkoOyun || {}).balik = function (gz) {
    const c = gz.c, tuval = gz.tuval, dk = gz.dk, GECE = !!window.GECE, az = () => !!(gz.az && gz.az());
    let w = 320, h = 180, yo = 3, ustP = 30, altP = 10, suY = 90, QX = 256, QW = 64, qy = 78;
    let kayit = gz.oku("balik", null); if (!kayit || !Array.isArray(kayit.tur)) kayit = { tur: [] };
    kayit.tur = kayit.tur.filter((i, k, a) => Number.isInteger(i) && i >= 0 && i < TUR.length && a.indexOf(i) === k); kayit.not = kayit.not | 0;
    let S = null, mod = "av", tut = false, birikim = 0, kartT = 0, kart = null, ipucu = kayit.tur.length === 0, urkT = 0, urkSay = 0, yeT = 0, kovaT = 0, egT = 0, parca = [], ucan = null, kalp = [], sonBekle = false;
    const yazi = (m, x, y, renk, boy) => { c.font = (boy || 10) + "px Jersey, monospace"; c.textBaseline = "top"; c.fillStyle = renk; c.fillText(m, x, y); };
    const en = (m, boy) => { c.font = (boy || 10) + "px Jersey, monospace"; return Math.ceil(c.measureText(m).width); };
    const sar = (m, enCok, boy) => { const sat = []; let s = ""; for (const k of m.split(" ")) { const d = s ? s + " " + k : k; if (s && en(d, boy) > enCok) { sat.push(s); s = k; } else s = d; } sat.push(s); return sat; };
    const tusAd = () => (gz.kollu && gz.kollu() ? "A" : gz.kaba ? "DOKUN" : "BOŞLUK");
    const hud = () => gz.baslik("BALIK · " + kayit.tur.length + " / 10 tür");

    // ---------- arka plan ----------
    function gok(T) {
      const R = GECE ? GOKG : GOK; let y0 = 0;
      for (let i = 0; i < R.length; i++) { const y1 = Math.round(suY * BANT[i]); dk(c, 0, y0, w, y1 - y0, R[i]); if (i) for (let x = (i % 2) * 2; x < w; x += 4) dk(c, x, y0 - 1, 2, 1, R[i]); y0 = y1; }
      const sx = Math.round(Math.min(w * .3, QX - 60));
      if (!GECE) for (let j = 0; j < 9; j++) { const y = Math.round(Math.sqrt(81 - j * j)); dk(c, sx - y, suY - 1 - j, y * 2, 1, j > 5 ? "#ffe9a8" : "#ffd76a"); }
      else { dk(c, sx - 3, suY - 34, 6, 8, "#e8e4f4"); dk(c, sx - 4, suY - 32, 8, 4, "#e8e4f4"); dk(c, sx - 1, suY - 33, 3, 3, "#cfc8e4"); }
      // uzak tepeler, kordon ışıkları
      for (let x = 0; x < w; x += 2) { const a = Math.round(7 + 4 * Math.sin(x * .035 + 1) + 3 * Math.sin(x * .09 + 2)); dk(c, x, suY - a, 2, a, GECE ? "#241a48" : "#6a3a78"); }
      for (let x = 0; x < w; x += 2) { const a = Math.round(4 + 2 * Math.sin(x * .05 + 4) + 1.5 * Math.sin(x * .13)); dk(c, x, suY - a, 2, a, GECE ? "#170f30" : "#3f2458"); }
      for (let x = 5; x < QX - 6; x += 9) { const k = rs(x); if (k < .7) dk(c, x + Math.floor(k * 4), suY - 2 - Math.floor(k * 3), 1, 1, "#ffd76a"); }
      // ufukta vapur
      const vx = Math.round(((T * 2.5) % (QX + 70)) - 30), vy = suY - 1;
      dk(c, vx, vy - 3, 18, 3, KOYU); dk(c, vx + 2, vy - 4, 14, 1, KOYU); dk(c, vx + 5, vy - 7, 8, 3, KOYU); dk(c, vx + 8, vy - 10, 2, 3, KOYU); dk(c, vx + 8, vy - 9, 2, 1, KIRMIZI); for (let k = 0; k < 3; k++) dk(c, vx + 6 + k * 2, vy - 6, 1, 1, "#ffd76a");
      if (!az()) for (let k = 0; k < 3; k++) { const p = (T * .25 + k / 3) % 1; c.globalAlpha = .45 * (1 - p); dk(c, Math.round(vx + 8 - p * 7), Math.round(vy - 12 - p * 7), 2, 2, "#f4e8ee"); } c.globalAlpha = 1;
      return sx;
    }
    function su(T, sx) {
      const R = GECE ? SUG : SU, D = S.D, kay = az() ? 0 : Math.floor(T * 2.5); let y0 = suY;
      for (let i = 0; i < R.length; i++) { const y1 = suY + Math.round(D * SUB[i]); dk(c, 0, y0, QX, y1 - y0, R[i]); if (i) for (let x = (i % 2) * 2; x < QX; x += 4) dk(c, x, y0 - 1, 2, 1, R[i]); y0 = y1; }
      for (let gx = -1; gx * 8 < QX; gx++) dk(c, gx * 8 + ((gx + kay) % 2) * 2, suY, 4, 1, GECE ? "#4a5aa8" : "#9fb8ec");
      // güneşin (ayın) sudaki izi, kordon ışıklarının yansıması
      for (let k = 1; k < 8; k++) { const o = az() ? 0 : (Math.floor(T * 2 + k) % 2) * 2 - 1; c.globalAlpha = .55 - k * .06; dk(c, sx - 5 + o - (k % 3), suY + k * 2 - 1, 10 - k + (k % 2) * 2, 1, GECE ? "#cfc8e4" : "#f6b866"); } c.globalAlpha = 1;
      // dip: kum, taş, yosun
      const dy = suY + D; dk(c, 0, dy, QX, h - dy, GECE ? "#2a2848" : "#4a4468"); dk(c, 0, dy, QX, 1, GECE ? "#3d3a60" : "#6a6288");
      for (let x = 3; x < QX; x += 7) { const k = rs(x * 3); if (k < .5) dk(c, x, dy + 2 + Math.floor(k * 9), 2 + Math.floor(k * 4), 1, GECE ? "#3d3a60" : "#5c5680"); }
      for (let i = 0; i < Math.ceil(QX / 46); i++) { const x = Math.round(12 + i * 46 + rs(i + 5) * 22), b = 3 + Math.floor(rs(i + 9) * 4); if (x > QX - 14) continue; dk(c, x - 1, dy - b, b * 2 + 2, b + 1, K0); dk(c, x, dy - b + 1, b * 2, b, GECE ? "#3a3658" : "#5f5878"); dk(c, x, dy - b + 1, b * 2 - 2, 1, GECE ? "#4d4870" : "#7d7598"); }
      for (let i = 0; i < Math.ceil(QX / 30); i++) { const x = Math.round(6 + i * 30 + rs(i + 2) * 16), n = 4 + Math.floor(rs(i + 7) * 5); if (x > QX - 8 || Math.abs(x - S.hx) < 7) continue; for (let k = 0; k < n; k++) { const o = az() ? 0 : Math.round(Math.sin(T * 1.2 + i * 1.7 + k * .5) * (k / n) * 2.2); dk(c, x + o, dy - 2 - k * 2, 2, 2, k % 2 ? "#3f8f6a" : "#2f6f5a"); } }
      if (!az()) for (let i = 0; i < 10; i++) { const x = Math.round((rs(i + 20) * QX + T * (2 + rs(i) * 3)) % QX), y = suY + 8 + Math.round(rs(i + 40) * (D - 16) + Math.sin(T * .6 + i) * 2); c.globalAlpha = .22; dk(c, x, y, 1, 1, "#cfe0ff"); } c.globalAlpha = 1;
    }
    function rihtim() {
      const x = QX, A = GECE ? ["#5d5670", "#4a445c", "#787090"] : ["#9a8fa6", "#7d7290", "#c9bfd0"];
      dk(c, x, qy, w - x, h - qy, A[0]);
      for (let y = qy + 3, s = 0; y < h; y += 8, s++) { dk(c, x, y, w - x, 1, A[1]); for (let bx = x + (s % 2 ? 6 : 14); bx < w; bx += 16) dk(c, bx, y + 1, 1, 7, A[1]); }
      dk(c, x, suY + 1, w - x, h - suY, GECE ? "rgba(10,16,48,.6)" : "rgba(20,40,96,.5)");
      for (let k = 0; k < 7; k++) { const gx = x + 1 + Math.floor(rs(k + 60) * (w - x - 6)); dk(c, gx, suY + Math.floor(rs(k + 70) * 3), 3 + Math.floor(rs(k) * 3), 2, "#2f6f5a"); dk(c, gx + 1, suY + 2, 2, 2 + Math.floor(rs(k + 3) * 4), "#3f8f6a"); }
      dk(c, x - 2, qy - 3, w - x + 2, 4, K0); dk(c, x - 1, qy - 2, w - x + 1, 2, A[2]); dk(c, x - 1, qy, w - x + 1, 1, A[1]); dk(c, x - 1, qy + 1, 1, h, K0);
    }
    function kovaCiz(x, y) {
      dk(c, x - 5, y - 8, 10, 9, K0); dk(c, x - 4, y - 7, 8, 7, "#8793a8"); dk(c, x - 4, y - 7, 8, 2, "#4aa8ff"); dk(c, x - 4, y - 4, 8, 1, "#6a758a"); dk(c, x - 6, y - 9, 12, 2, K0); dk(c, x - 5, y - 9, 10, 1, "#aeb9cc");
      if (kayit.tur.length) { const z = kovaT > 0 ? 2 : 0; dk(c, x - 2, y - 12 - z, 3, 4, K0); dk(c, x - 1, y - 11 - z, 1, 3, "#9fd3ff"); dk(c, x - 3, y - 13 - z, 5, 1, K0); dk(c, x - 2, y - 13 - z, 3, 1, "#9fd3ff"); }
    }
    const tx = () => QX + (QW < 60 ? 10 : 12), gx = () => QX + (QW < 60 ? 25 : 32), kx = () => QX + (QW < 60 ? 38 : 50);
    function olta(T) {
      const x0 = tx() - 6, y0 = qy - 9, x1 = S.hx, cek = S.mod === "cek" ? 3 : 0, y1 = qy - 30 + cek + (egT > 0 ? 1 : 0), n = x0 - x1, hy = suY + Math.round(S.y);
      for (let k = 0; k <= n; k++) { const p = k / n, y = Math.round(y0 + (y1 - y0) * p + Math.sin(p * 3.14) * (cek ? -2 : -1)); dk(c, x0 - k, y, 1, 2, k > n - 4 ? "#8a5a30" : "#5a3418"); }
      const sal = az() || S.mod !== "av" ? 0 : Math.round(Math.sin(T * 1.7) * .6);
      for (let y = y1 + 1; y < hy; y++) dk(c, x1 + (y < suY ? 0 : (y - suY) % 9 === 4 ? sal : 0), y, 1, 1, y < suY ? "rgba(255,255,255,.7)" : "rgba(255,255,255,.34)");
      if (S.mod === "cek" && S.takili) { const t = TUR[S.takili.tur]; if (t.esya) balikCiz(dk, c, S.takili.tur, x1, hy + 6, 1); else { c.save(); c.translate(x1, hy + 1 + Math.ceil(t.en / 2)); c.rotate(-Math.PI / 2); balikCiz(dk, c, S.takili.tur, 0, 0, 1); c.restore(); c.setTransform(2, 0, 0, 2, 0, 0); } }
      dk(c, x1, hy - 1, 1, 4, "#e6ecf4"); dk(c, x1 - 2, hy + 2, 2, 1, "#e6ecf4"); dk(c, x1 - 2, hy + 1, 1, 1, "#e6ecf4"); if (S.mod !== "cek") dk(c, x1 - 1, hy + 2, 2, 2, "#F59E0B");
    }
    function sahne(T) {
      c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = false;
      const sx = gok(T); su(T, sx);
      const sn = Math.max(-40, S.hx - 240);
      for (const f of S.balik) { const a = Math.min(1, f.yas / .8, Math.max(0, (f.x - sn) / 24)); if (a <= 0) continue; c.globalAlpha = a; balikCiz(dk, c, f.tur, Math.round(f.x), suY + Math.round(f.y), TUR[f.tur].esya ? 1 : f.yon); c.globalAlpha = 1; }
      rihtim(); olta(T);
      if (GECE) { const lx = kx() + 9 > w - 4 ? tx() + 9 : kx() + 9; dk(c, lx - 2, qy - 10, 5, 8, K0); dk(c, lx - 1, qy - 9, 3, 5, "#ffd76a"); dk(c, lx - 1, qy - 12, 3, 2, K0); c.globalCompositeOperation = "lighter"; c.globalAlpha = .1; c.fillStyle = "#ffb04a"; c.beginPath(); c.arc(lx, qy - 6, 9, 0, 7); c.fill(); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; }
      kovaCiz(kx(), qy - 2);
      gz.kediCiz(c, gx(), qy - 2 - (yeT > .25 ? 2 : 0), T, -1, false);
      gz.tinkoCiz(c, tx(), qy - 2, mod === "kart" || mod === "son" ? 0 : 1, 0);
      for (const p of parca) { c.globalAlpha = Math.min(1, p[4] / .25); dk(c, Math.round(p[0]), Math.round(p[1]), p[5], p[5], p[6]); } c.globalAlpha = 1;
      if (ucan) { const p = ucan.t, x = ucan.x0 + (ucan.x1 - ucan.x0) * p, y = ucan.y0 + (ucan.y1 - ucan.y0) * p - Math.sin(p * Math.PI) * 16; balikCiz(dk, c, ucan.tur, Math.round(x), Math.round(y), 1); }
      for (const k of kalp) { if (k.t < 0) continue; const x = Math.round(gx() + k.x + Math.sin(k.t * 6 + k.x) * 2) - 2, y = Math.round(qy - 22 - k.t * 14); c.globalAlpha = k.t > .6 ? (1 - k.t) / .4 : 1; dk(c, x, y, 2, 1, KIRMIZI); dk(c, x + 3, y, 2, 1, KIRMIZI); dk(c, x, y + 1, 5, 1, KIRMIZI); dk(c, x + 1, y + 2, 3, 1, KIRMIZI); dk(c, x + 2, y + 3, 1, 1, KIRMIZI); dk(c, x, y, 1, 1, "#ff8d8c"); c.globalAlpha = 1; }
    }
    function etiket(sat, y, renk) {   // koyu zeminli kısa yazı, su alanının ortasında
      const g = Math.max.apply(null, sat.map((m) => en(m))) + 10, x = Math.max(3, Math.min(QX - g - 3, Math.round(QX / 2 - g / 2)));
      dk(c, x, y, g, sat.length * 11 + 5, "rgba(27,16,53,.78)"); sat.forEach((m, i) => yazi(m, x + 5, y + 2 + i * 11, i ? KREM : renk || SARI));
    }
    function kartCiz() {
      const son = mod === "son", kw = Math.min(w - 10, 158), sat = sar(son ? "Körfezin hepsi defterde. Gece de doydu." : kart.soz, kw - 18), ust = son ? 8 : 34, kh = ust + 20 + sat.length * 11 + 20;
      const x = Math.round((w - kw) / 2), y = Math.round(ustP + Math.max(4, (h - altP - ustP - kh) / 2)) + (kartT < .12 ? Math.round((1 - kartT / .12) * 5) : 0);
      dk(c, x + 3, y + 3, kw, kh, "rgba(10,6,20,.45)"); dk(c, x - 2, y - 2, kw + 4, kh + 4, KOYU); dk(c, x, y, kw, kh, KREM); dk(c, x, y, kw, 3, son ? "#22C55E" : kart.yeni ? SARI : "#c9bfae");
      if (!son) {
        dk(c, x + 8, y + 9, kw - 16, 24, "#dbe9f6"); dk(c, x + 8, y + 32, kw - 16, 1, "#b9cde2");
        c.save(); c.translate(x + Math.round(kw / 2) + 2, y + 21); c.scale(2, 2); balikCiz(dk, c, kart.tur, 0, 0, 1); c.restore(); c.setTransform(2, 0, 0, 2, 0, 0);
        if (kart.yeni) { const g = en("YENİ") + 8; dk(c, x + kw - g - 5, y + 6, g + 2, 13, KOYU); dk(c, x + kw - g - 4, y + 7, g, 11, SARI); yazi("YENİ", x + kw - g, y + 7, KOYU); }
      }
      const ad = son ? "DEFTER TAMAM" : kart.ad; yazi(ad, x + Math.round((kw - en(ad, 16)) / 2), y + ust + 2, KOYU, 16);
      sat.forEach((m, i) => yazi(m, x + Math.round((kw - en(m)) / 2), y + ust + 20 + i * 11, "#4a3d5c"));
      if (kartT > .45) { const m = tusAd() + ": devam"; yazi(m, x + Math.round((kw - en(m)) / 2), y + kh - 14, "#9a8fa6"); }
    }
    function defterCiz() {
      dk(c, 0, 0, w, h, "rgba(14,8,28,.84)");
      const sut = w >= 250 ? 5 : 2, sat = 10 / sut, hw = sut === 5 ? 58 : Math.min(72, Math.floor((w - 12) / 2)), hh = sut === 5 ? 36 : 32, pw = hw * sut + 8, ph = hh * sat + 22;
      const x = Math.round((w - pw) / 2), y = Math.round(ustP + Math.max(3, (h - altP - ustP - ph) / 2));
      dk(c, x - 2, y - 2, pw + 4, ph + 4, KOYU); dk(c, x, y, pw, ph, KREM); dk(c, x, y, pw, 15, KOYU); yazi("DEFTER · " + kayit.tur.length + " / 10 TÜR", x + 6, y + 3, SARI);
      const kp = tusAd() + ": kapat"; if (pw > 150) yazi(kp, x + pw - en(kp) - 6, y + 3, "#c9bfae");
      for (let i = 0; i < 10; i++) {
        const cx = x + 4 + (i % sut) * hw, cy = y + 18 + Math.floor(i / sut) * hh, var_ = kayit.tur.includes(i);
        dk(c, cx + 1, cy, hw - 2, hh - 2, var_ ? "#dbe9f6" : "#ece4d2");
        c.save(); c.translate(cx + Math.round(hw / 2) + 2, cy + Math.round((hh - 12) / 2) - (i === 8 || i === 5 ? 1 : 0)); c.scale(2, 2); balikCiz(dk, c, i, 0, 0, 1, !var_); c.restore(); c.setTransform(2, 0, 0, 2, 0, 0);
        const m = var_ ? TUR[i].ad : "?"; yazi(m, cx + Math.round((hw - en(m)) / 2), cy + hh - 13, var_ ? KOYU : "#9a8fa6");
      }
    }
    function ciz(T) {
      sahne(T);
      if (mod === "av" && ipucu) etiket(gz.kollu && gz.kollu() ? ["A basılı: iğne iner", "bırak: yavaşça çıkar"] : gz.kaba ? ["Basılı tut: iğne iner", "Bırak: yavaşça çıkar"] : ["BOŞLUK basılı: iğne iner", "bırak: yavaşça çıkar"], suY + S.D - 36);
      else if (mod === "av" && urkT > 0) etiket(["ürktü", "derinde yavaş yaklaş"], Math.round(suY + S.D * .12), "#9fd3ff");
      if (mod === "kart" || mod === "son") kartCiz(); else if (mod === "defter") defterCiz();
    }

    // ---------- akış ----------
    function sicrat(x, y, n, renk) { if (az()) n = Math.min(n, 2); for (let k = 0; k < n; k++) parca.push([x + (k - n / 2) * 1.5, y, (k - (n - 1) / 2) * 11, -34 - rs(k + S.t) * 26, .45, 1, renk || "rgba(220,238,255,.9)", 220]); }
    function olay() {
      const o = S.olay; if (!o) return;
      if (o === "su") { gz.nota(520, 170, .09, "sine", .06); sicrat(S.hx, suY, 5); }
      else if (o === "takildi") { gz.nota(880, 1320, .07, "square", .035); gz.nota(1320, 1320, .09, "square", .03, .07); egT = .3; }
      else if (o === "urktu") { if (urkSay < 3) { urkSay++; urkT = 2.4; } if (!az()) for (let k = 0; k < 3; k++) parca.push([S.urken.x, suY + S.urken.y - k * 2, (rs(k + S.t) - .5) * 6, -14 - k * 5, .7, 1, "rgba(207,224,255,.7)", 0]); }
      else if (o === "cikti") {
        const i = S.takili.tur, t = TUR[i]; gz.ses("pop"); sicrat(S.hx, suY, 7);
        kart = { tur: i, ad: t.ad, yeni: S.yeni, soz: i === 9 ? "\u201C" + NOT[kayit.not % NOT.length] + "\u201D" : t.soz }; if (i === 9) kayit.not++;
        if (S.yeni) { kayit.tur.push(i); gz.yaz("balik", kayit); hud(); if (kayit.tur.length === TUR.length && !kayit.son) sonBekle = true; } else if (i === 9) gz.yaz("balik", kayit);
        mod = "kart"; kartT = 0; tut = false; ipucu = false; urkT = 0;
      }
    }
    function kartKapat() {
      if (mod === "son") { mod = "av"; gz.ses("tik"); return; }
      const i = kart.tur, gece = !kart.yeni && !TUR[i].esya; gz.ses("tik");
      ucan = { tur: i, t: 0, x0: S.hx, y0: qy - 26, x1: gece ? gx() - 5 : kx(), y1: gece ? qy - 10 : qy - 12, gece: gece };
      devam(S);
      if (sonBekle) { sonBekle = false; kayit.son = 1; gz.yaz("balik", kayit); mod = "son"; kartT = 0; [523, 659, 784, 1047].forEach((f, k) => gz.nota(f, f, .24, "triangle", .06, k * .12)); gz.ses("miyav"); for (let k = 0; k < 3; k++) kalp.push({ t: -k * .22, x: (k - 1) * 7 }); }
      else mod = "av";
    }
    function kare(dt, T) {
      if (mod !== "defter") {
        birikim = Math.min(.1, birikim + dt);
        while (birikim >= H) { birikim -= H; adim(S, tut && mod === "av"); olay(); }
        if (mod === "kart" || mod === "son") kartT += dt;
        if (urkT > 0) urkT -= dt; if (yeT > 0) yeT -= dt; if (kovaT > 0) kovaT -= dt; if (egT > 0) egT -= dt;
        if (ucan) { ucan.t += dt / .5; if (ucan.t >= 1) { if (ucan.gece) { yeT = .5; [0, .09].forEach((g) => gz.nota(900, 380, .05, "square", .03, g)); kalp.push({ t: 0, x: 0 }); } else { kovaT = .4; gz.nota(300, 200, .06, "sine", .05); } ucan = null; } }
        for (const p of parca) { p[0] += p[2] * dt; p[1] += p[3] * dt; p[3] += p[7] * dt; p[4] -= dt; } if (parca.length) parca = parca.filter((p) => p[4] > 0 && (p[7] || p[1] > suY));
        for (let i = kalp.length - 1; i >= 0; i--) { kalp[i].t += dt / 1.1; if (kalp[i].t >= 1) kalp.splice(i, 1); }
      }
      ciz(T);
    }
    function boyut(vw, vh) {
      const u = gz.ust(), a = gz.alt(), bant = vh - u - a;
      yo = Math.max(2, Math.min(5, Math.floor(bant / 165), Math.floor(vw / 128))); w = Math.ceil(vw / yo); h = Math.ceil(vh / yo);
      tuval.width = w * 2; tuval.height = h * 2; tuval.style.width = w * yo + "px"; tuval.style.height = h * yo + "px";
      ustP = u / yo; altP = a / yo; const alan = h - altP - ustP; let gokH = Math.max(44, Math.min(64, Math.round(alan * .27))), d = Math.floor(alan - gokH - 5);
      if (d > 190) { gokH += d - 190; d = 190; } if (d < 96) d = 96;
      suY = Math.round(ustP + gokH); qy = suY - 12; QW = w < 200 ? 46 : 64; QX = w - QW; const hx = QX - 22;
      if (!S) S = yeni(QX, d, hx, kayit.tur, window.BALIK_TOHUM || (Date.now() & 0xffffff) + 1);
      else { for (const f of S.balik) { f.by = TUR[f.tur].esya === "dip" ? d - 4 : TUR[f.tur].mutlak ? f.by : f.by / S.D * d; f.x += hx - S.hx; f.don += hx - S.hx; } S.W = QX; S.D = d; S.hx = hx; S.y = Math.min(S.y, d - 4); }
    }
    function a(bas) {
      if (!bas) { tut = false; return; }
      if (mod === "defter") { mod = "av"; gz.ses("tik"); return; }
      if (mod === "kart" || mod === "son") { if (kartT > .45) kartKapat(); return; }
      tut = true;
    }
    function dokun(tip) { if (tip === "bas") a(true); else if (tip === "birak") a(false); }
    function dugme(ad) { if (ad !== "defter") return; if (mod === "defter") mod = "av"; else if (mod === "av") { mod = "defter"; tut = false; } }
    const gizlendi = () => { if (document.hidden) tut = false; };
    document.addEventListener("visibilitychange", gizlendi);

    hud(); gz.dugmeler([["defter", "☰ Defter", "L"]]);
    return { kare: kare, boyut: boyut, a: a, dugme: dugme, dokun: dokun, kapat: () => document.removeEventListener("visibilitychange", gizlendi),
      durum: () => ({ n: kayit.tur.length, tur: kayit.tur.slice(), igneY: S.y, v: S.v, mod: mod, sim: S.mod, yo: yo, w: w, h: h, suY: suY, D: S.D, hx: S.hx, balik: S.balik.map((f) => [f.tur, Math.round(f.x), Math.round(f.y), f.yon, f.d]) }),
      _koy: (i, x, y) => { S.balik.push({ tur: i, x: x, by: y, y: y, yon: 1, d: 0, t: 0, yas: 1, faz: 0, don: S.hx + 12 }); }, _S: () => S };
  };
})();
