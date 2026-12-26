// Tinko Kasabası: yürüyüşteki ek hayat. İlan panosu, kasabalılar, dokunulan nesneler (çeşme, lamba, vapur), Gece, yedi kayıp sayfa,
// ilk seferin üç adımlı öğreticisi ve mini oyun kapıları. İlk "OYNA"da yüklenir, inis.js'in Inis.gz kancalarına takılır.
// Çerez yok, hesap yok: ilerleme yalnız bu cihazda (localStorage) durur.
(function () {
  "use strict";
  const GZ = window.Inis && window.Inis.gz; if (!GZ || GZ.kasaba) return;
  // inis.js ile aynı yayından mı? (inis_sablon.js: SURUM). Tutmazsa kurulmaz: eski motorla yeni kasaba karışıp kasabayı dondurmasın. Sayfa yenilenince ikisi de yeni gelir.
  if (GZ.surum !== "38") { GZ.kasabasiz = true; try { GZ.bildir("Site güncellendi. Sayfayı yenileyince kasaba tam açılır."); } catch (e) {} return; }
  GZ.kasaba = true;
  const { P, G, dk, ses, nota, hisirti, bildir, html, NESNE, CIZ, UST, GUN, LAMBA, BANK, hImg } = GZ, D = document.documentElement;
  const KOYU = "#2a1838", SARI = "#FBFF0A", KIRMIZI = "#F21817", KREM = "#fff8e8";
  const oku = (ad, v) => { try { const k = JSON.parse(localStorage.getItem("tinko-" + ad)); return k == null ? v : k; } catch (e) { return v; } };
  const yaz = (ad, v) => { try { localStorage.setItem("tinko-" + ad, JSON.stringify(v)); } catch (e) {} };
  const GOR = oku("gor", {}), BU = {}, gor = (ad) => { BU[ad] = 1; if (!GOR[ad]) { GOR[ad] = 1; yaz("gor", GOR); } };   // GOR: şimdiye kadar görülenler (kalıcı) · BU: bu ziyarette yapılanlar
  const sonra = (f, ms) => setTimeout(f, ms);
  const elNot = html(document.body, `<p class="iskele-not gezi-not"></p>`); let elZ = 0;
  const elYaz = (m, sure) => { elNot.textContent = m; elNot.classList.add("acik"); clearTimeout(elZ); elZ = sonra(() => elNot.classList.remove("acik"), sure || 3200); };

  // ---------- ilan panosu: meydanda durur, A ile İletişim açılır ----------
  const PX = 330, PY = 336;
  CIZ.push({ y: PY, ciz: (c) => {
    dk(c, PX - 15, PY, 30, 2, "rgba(30,10,40,.28)");
    dk(c, PX - 14, PY - 24, 5, 25, KOYU); dk(c, PX + 9, PY - 24, 5, 25, KOYU); dk(c, PX - 13, PY - 23, 3, 23, "#6b3d1c"); dk(c, PX + 10, PY - 23, 3, 23, "#6b3d1c");
    dk(c, PX - 17, PY - 30, 34, 21, KOYU); dk(c, PX - 16, PY - 29, 32, 19, "#8a4f22"); dk(c, PX - 14, PY - 27, 28, 15, "#d9a25f"); dk(c, PX - 14, PY - 27, 28, 1, "#b87f3f");
    dk(c, PX - 19, PY - 34, 38, 5, KOYU); dk(c, PX - 18, PY - 33, 36, 3, "#a8622b"); dk(c, PX - 18, PY - 33, 36, 1, "#c9803f");
    dk(c, PX - 12, PY - 25, 7, 9, KREM); dk(c, PX - 11, PY - 22, 5, 1, "#7fa8d8"); dk(c, PX - 11, PY - 20, 5, 1, "#7fa8d8"); dk(c, PX - 11, PY - 18, 3, 1, "#7fa8d8"); dk(c, PX - 9, PY - 25, 1, 1, KIRMIZI);
    dk(c, PX - 3, PY - 26, 6, 6, SARI); dk(c, PX - 1, PY - 26, 1, 1, KOYU); dk(c, PX - 2, PY - 23, 4, 1, "#b9a400");
    dk(c, PX + 5, PY - 25, 8, 6, KIRMIZI); dk(c, PX + 8, PY - 25, 1, 1, KOYU); dk(c, PX + 6, PY - 22, 6, 1, "#fff");
    dk(c, PX - 2, PY - 18, 9, 5, "#4aa8ff"); dk(c, PX + 2, PY - 18, 1, 1, KOYU); dk(c, PX - 1, PY - 16, 6, 1, "#dff0ff");
  } });
  GZ.engel([PX - 15, PY - 5, PX + 15, PY + 1]);
  NESNE.push({ id: "pano", x: PX, y: PY + 8, r: 17, ry: 8, iy: -16, ad: "PANO", isaret: true, alan: [PX - 19, PY - 34, PX + 19, PY + 2], dur: [PX, PY + 8], ne: () => { gor("pano"); GZ.iletAc(true); } });

  // ---------- çeşme: A ile para at ----------
  const PARA = [], HALKA = [], DIP = [[387, 305], [406, 304], [391, 307], [403, 307], [385, 303], [409, 306]]; let dip = 0;
  NESNE.push({ id: "cesme", x: 397, y: 311, r: 31, ry: 21, iy: -6, ad: "PARA AT", alan: [376, 278, 418, 322], dur: [397, 330], ne: () => {
    PARA.push({ t: 0, x: P.x, y: P.y - 14, hx: 391 + Math.floor(Math.random() * 13), hy: 305 }); ses("zipla");
    if (!GOR.cesme) { gor("cesme"); sonra(() => bildir("Dilek tuttun. Kimseye söyleme."), 900); }
  } });
  GUN.push((dt) => {
    for (let i = PARA.length - 1; i >= 0; i--) { const p = PARA[i]; p.t += dt / .62; if (p.t >= 1) { PARA.splice(i, 1); HALKA.push({ t: 0, x: p.hx, y: p.hy }); dip = Math.min(DIP.length, dip + 1); nota(1250, 1900, .09, "sine", .06); nota(500, 240, .12, "triangle", .05, .03); } }
    for (let i = HALKA.length - 1; i >= 0; i--) { HALKA[i].t += dt / .55; if (HALKA[i].t >= 1) HALKA.splice(i, 1); }
  });
  CIZ.push({ y: 311, ciz: (c) => { for (let i = 0; i < dip; i++) { dk(c, DIP[i][0], DIP[i][1], 2, 1, "#ffd84a"); dk(c, DIP[i][0], DIP[i][1], 1, 1, "#fff6b0"); } } });
  UST.push((c) => {
    for (const p of PARA) { const x = Math.round(p.x + (p.hx - p.x) * p.t), y = Math.round(p.y + (p.hy - p.y) * p.t - Math.sin(p.t * Math.PI) * 26); dk(c, x - 1, y - 1, 4, 4, KOYU); dk(c, x, y, 2, 2, "#ffd84a"); dk(c, x, y, 1, 1, "#fff6b0"); }
    for (const h of HALKA) { const r = 2 + Math.round(h.t * 6); c.globalAlpha = 1 - h.t; dk(c, h.x - r, h.y, 2, 1, "#fff"); dk(c, h.x + r - 1, h.y, 2, 1, "#fff"); dk(c, h.x, h.y - Math.ceil(r / 2), 1, 1, "#fff"); dk(c, h.x, h.y + Math.ceil(r / 2), 1, 1, "#fff"); c.globalAlpha = 1; }
  });

  const NOIR = { sec: oku("noir", null), acik: false, t: -1, g: null, soz: null, kart: false, ilk: false, yeni: 0 }; if (NOIR.sec !== 0 && NOIR.sec !== 1) NOIR.sec = null;   // gizli noir görünümü (aşağıda)

  // ---------- lambalar: A ile yak; dokuzu da yanınca yedinci sayfa çıkar ----------
  const TON = [392, 440, 523, 587, 659, 784, 880, 1047, 1175], yanik = LAMBA.map(() => false);
  function lambaYak(i) {
    yanik[i] = true; nota(TON[i], TON[i], .4, "triangle", .07); nota(TON[i] * 2, TON[i] * 2, .22, "sine", .03, .05);
    if (yanik.every(Boolean)) sonra(() => { [523, 659, 784, 1047].forEach((f, k) => nota(f, f, .22, "triangle", .06, k * .11)); bildir("Bütün lambalar yandı."); sayfaGoster(6); }, 550);
  }
  LAMBA.forEach(([x, y], i) => NESNE.push({ id: "lamba" + i, x, y: y - 2, r: 14, ry: 12, iy: -24, ad: "YAK", alan: [x - 7, y - 52, x + 7, y + 3], dur: [x, y > 400 ? y - 11 : y + 8], kosul: () => !yanik[i], ne: () => lambaYak(i) }));
  GUN.push((dt) => { for (let i = 0; i < yanik.length; i++) GZ.lamba[i] += ((yanik[i] ? 1 : 0) - GZ.lamba[i]) * Math.min(1, dt * 5); });

  // ---------- vapur: iskeleden bin, körfezde kısa tur ----------
  const VB = [6, 339, 84, 37], VC = [42, 326, 10, 13], VYOL = [[0, 0, 0], [.7, 0, 0], [3.2, 14, 104], [6.6, 300, 112], [7.5, 300, 112], [10.9, 14, 104], [13.4, 0, 0], [14, 0, 0]], V = { t: -1, ox: 0, oy: 0, soz: false }, VSIL = [[43, 326, 8, 14], [22, 339, 49, 15], [6, 352, 83, 10], [8, 361, 80, 11], [10, 372, 76, 3]];
  const yum = (p) => p * p * (3 - 2 * p);
  function vapurIn(sessiz) { V.t = -1; V.ox = V.oy = 0; P.x = 58; P.y = 317; P.yon = 0; P.yuru = false; GZ.kilit = false; GZ.kilitA = GZ.kilitTik = null; GZ.ozelCiz = null; if (!sessiz) ses("zipla"); }
  function vapurBin() {
    if (V.t >= 0) return; gor("vapur"); V.t = 0; V.soz = false; GZ.kilit = true; GZ.kilitA = GZ.kilitTik = null; GZ.ozelCiz = () => {}; P.yuru = false; ses("zipla"); martiBasla();
    nota(175, 175, .55, "sawtooth", .045, .45); nota(131, 131, .55, "triangle", .06, .45);
  }
  NESNE.push({ id: "vapur", x: 58, y: 317, r: 24, ry: 6, ad: "VAPUR", isaret: true, im: [47, 314], alan: [6, 327, 90, 376], dur: [58, 318], ne: vapurBin });
  GUN.push((dt) => {
    if (V.t < 0) return; V.t += dt; let i = 0; while (i < VYOL.length - 2 && V.t > VYOL[i + 1][0]) i++;
    const a = VYOL[i], b = VYOL[i + 1], p = yum(Math.max(0, Math.min(1, (V.t - a[0]) / (b[0] - a[0])))); V.ox = a[1] + (b[1] - a[1]) * p; V.oy = a[2] + (b[2] - a[2]) * p;
    P.x = VB[0] + V.ox + 62; P.y = VB[1] + V.oy + 26;
    if (!V.soz && V.t > 5.2) { V.soz = true; elYaz("Kasaba buradan da güzelmiş.", 3600); }
    if (V.t >= VYOL[VYOL.length - 1][0]) vapurIn();
  });
  const SU = new Image(); SU.src = "gorsel/iskele_su.webp";   // vapur gidince iskelenin önünde kalan su (konsept_inis/iskele_su.cjs üretir)
  CIZ.push({ y: -1e9, ciz: (c, T) => {
    if (V.t < 0) return; const ox = Math.round(V.ox), yol = ox || Math.round(V.oy), oy = Math.round(V.oy) + (yol ? Math.round(Math.sin(T * 2.4) * .8) : 0);
    if (yol) { if (SU.complete && SU.naturalWidth) c.drawImage(NOIR.acik ? NOIR.g[1] : SU, 0, 322, 98, 58); else { c.drawImage(hImg, 8, 760, 176, 80, 4, 337, 88, 40); c.drawImage(hImg, 24, 652, 24, 26, 41, 326, 12, 13); }
      const hiz = V.t > 3.2 && V.t < 6.6 ? 1 : V.t > 7.5 && V.t < 10.9 ? -1 : 0; if (hiz) for (let k = 0; k < 5; k++) { const q = (T * 1.6 + k / 5) % 1; c.globalAlpha = .6 * (1 - q); dk(c, Math.round(hiz > 0 ? VB[0] + ox - 2 - q * 26 : VB[0] + ox + VB[2] + 2 + q * 26), VB[1] + oy + 31 + (k % 3), 4, 1, "#fff"); } c.globalAlpha = 1; }
    c.save(); c.beginPath(); for (const r of VSIL) c.rect(r[0] + ox, r[1] + oy, r[2], r[3]); c.clip();   // yalnız geminin kendisi: çevresindeki su taşınmaz
    c.drawImage(GZ.harita || hImg, 8, 652, 176, 100, 4 + ox, 326 + oy, 88, 50); c.restore();
    const tx = VB[0] + ox + 74, ty = VB[1] + oy + 19, zp = V.t < .35 ? Math.round(Math.sin(V.t / .35 * Math.PI) * 5) : 0;
    c.save(); c.beginPath(); c.rect(tx - 10, ty - 34, 20, 30); c.clip(); GZ.tinkoCiz(c, tx, ty - zp, V.t > 7.5 && V.t < 13.4 ? 1 : 2, 0); c.restore();
    for (let k = 0; k < 3; k++) { const q = (T * .5 + k / 3) % 1; c.globalAlpha = .5 * (1 - q); const b = 2 + Math.round(q * 3); dk(c, Math.round(VC[0] + ox + 3 + Math.sin(q * 5 + k) * 2 - (yol ? q * 6 : 0)), Math.round(VC[1] + oy - 3 - q * 16), b, b, "#f4e8ee"); } c.globalAlpha = 1;
  } });

  // ---------- Gece: sev, balık ver (kayıp sayfalardan birine götürür) ----------
  const kayPay = () => (GZ.kayta() ? 3 : 0);   // kaykaydayken eldekiler de üç piksel yukarıda
  const KALP = []; let balik = false, balikT = 0, durT = 0, gDurum = null, gYol = null, gMiyav = 0;
  const kalp = (n) => { for (let k = 0; k < n; k++) KALP.push({ t: -k * .22, x: (k - (n - 1) / 2) * 7 }); };
  const mirla = () => { for (let k = 0; k < 6; k++) nota(60, 52, .09, "sawtooth", .035, k * .11); };
  function geceA() {
    if (!balik) { kalp(3); mirla(); gor("gece"); geceSev(); return; }
    balik = false; G.uyanik = true; [0, .09, .18].forEach((g) => nota(900, 380, .05, "square", .04, g)); kalp(2);
    sonra(() => { if (!GZ.gezi()) return; if (bulunan.includes(5) || acik[5]) { mirla(); geceSev(); return; } G.serbest = true; G.takip = false; gYol = GZ.yolBul([G.x, G.y], [SAYFA[5][0] + 13, SAYFA[5][1] + 4]) || []; gDurum = "kos"; ses("miyav"); }, 900);
  }
  const gevrekCiz = (c, x, y, n) => {   // n: kalan parça; atıldıkça küçülür
    if (n === 2) { dk(c, x - 1, y - 1, 4, 6, KOYU); dk(c, x - 1, y + 1, 6, 4, KOYU); dk(c, x, y, 2, 4, "#b9722e"); dk(c, x, y + 2, 4, 2, "#b9722e"); dk(c, x + 1, y + 1, 1, 2, KOYU); dk(c, x, y, 1, 1, "#f3dcae"); dk(c, x + 3, y + 2, 1, 1, "#f3dcae"); return; }
    if (n === 1) { dk(c, x - 1, y - 1, 4, 6, KOYU); dk(c, x, y, 2, 4, "#b9722e"); dk(c, x + 1, y + 1, 1, 2, KOYU); dk(c, x, y, 1, 1, "#f3dcae"); return; }
    dk(c, x - 1, y - 1, 6, 6, KOYU); dk(c, x, y, 4, 4, "#b9722e"); dk(c, x + 1, y + 1, 2, 2, KOYU); dk(c, x, y, 1, 1, "#f3dcae"); dk(c, x + 3, y + 2, 1, 1, "#f3dcae"); };
  const gN = { id: "gece", x: G.x, y: G.y, r: 22, ry: 15, iy: 9, uzak: 14, get ad() { return balik ? "BALIK VER" : "SEV"; }, kosul: () => durT > .35 && !gDurum, ne: geceA };
  NESNE.push(gN);
  // balık kovası: alt rıhtımda, balıkçının yanında
  const KX = 610, KY = 412;
  CIZ.push({ y: KY, ciz: (c) => {
    dk(c, KX - 5, KY, 11, 1, "rgba(30,10,40,.28)");
    dk(c, KX - 5, KY - 8, 10, 9, KOYU); dk(c, KX - 4, KY - 7, 8, 7, "#8793a8"); dk(c, KX - 4, KY - 7, 8, 2, "#4aa8ff"); dk(c, KX - 4, KY - 4, 8, 1, "#6a758a"); dk(c, KX - 6, KY - 9, 12, 2, KOYU); dk(c, KX - 5, KY - 9, 10, 1, "#aeb9cc");
    if (!balik) { dk(c, KX - 2, KY - 12, 3, 4, KOYU); dk(c, KX - 1, KY - 11, 1, 3, "#9fd3ff"); dk(c, KX - 3, KY - 13, 5, 1, KOYU); dk(c, KX - 2, KY - 13, 3, 1, "#9fd3ff"); }
  } });
  GZ.engel([KX - 6, KY - 5, KX + 7, KY + 1]);
  NESNE.push({ id: "kova", x: KX, y: KY - 11, r: 14, ry: 7, iy: -3, ad: "BALIK AL", alan: [KX - 7, KY - 24, KX + 9, KY + 2], dur: [KX, KY - 10], kosul: () => !balik, ne: () => { balik = true; balikT = performance.now(); ses("pop"); if (!GOR.kova) { gor("kova"); bildir("Bir balık aldın. Gece'yi bul."); } } });
  NESNE.push({ id: "kova-birak", x: KX, y: KY - 11, r: 14, ry: 7, iy: -3, ad: "GERİ BIRAK", alan: [KX - 7, KY - 24, KX + 9, KY + 2], dur: [KX, KY - 10], kosul: () => balik && performance.now() - balikT > 1200, ne: () => { balik = false; ses("pop"); } });
  GUN.push((dt, T) => {
    durT = P.yuru ? 0 : durT + dt; gN.x = G.x; gN.y = G.y; gN.alan = [G.x - 9, G.y - 18, G.x + 9, G.y + 2]; gN.dur = [G.x, G.y + 7];
    for (let i = KALP.length - 1; i >= 0; i--) { KALP[i].t += dt / 1.1; if (KALP[i].t >= 1) KALP.splice(i, 1); }
    if (gDurum === "kos") {
      if (!gYol.length) { gDurum = "bekle"; G.yuru = false; gMiyav = 0; sayfaGoster(5); return; }
      const dx = gYol[0][0] - G.x, dy = gYol[0][1] - G.y, u = Math.hypot(dx, dy), v = 104 * dt; if (u <= v + .5) { G.x = gYol[0][0]; G.y = gYol[0][1]; gYol.shift(); } else { G.x += dx / u * v; G.y += dy / u * v; if (Math.abs(dx) > 1) G.yon = dx < 0 ? -1 : 1; } G.yuru = true; G.faz += dt * 12;
    } else if (gDurum === "bekle") {
      G.yon = -1; gMiyav -= dt; if (gMiyav <= 0) { gMiyav = 3; ses("miyav"); }
      if (bulunan.includes(5) || Math.hypot(P.x - G.x, P.y - G.y) < 22) { gDurum = null; G.serbest = false; }
    }
  });
  UST.push((c, T) => {
    for (const k of KALP) { if (k.t < 0) continue; const x = Math.round(G.x + k.x + Math.sin(k.t * 6 + k.x) * 2) - 2, y = Math.round(G.y - (G.hal === "kutu" ? 24 : 20) - k.t * 15); c.globalAlpha = k.t > .6 ? (1 - k.t) / .4 : 1; dk(c, x, y, 2, 1, KIRMIZI); dk(c, x + 3, y, 2, 1, KIRMIZI); dk(c, x, y + 1, 5, 1, KIRMIZI); dk(c, x + 1, y + 2, 3, 1, KIRMIZI); dk(c, x + 2, y + 3, 1, 1, KIRMIZI); dk(c, x, y, 1, 1, "#ff8d8c"); c.globalAlpha = 1; }
    if (gDurum === "bekle" && Math.floor(T * 2) % 2) { dk(c, Math.round(G.x) - 2, Math.round(G.y) - 29, 5, 9, KOYU); dk(c, Math.round(G.x) - 1, Math.round(G.y) - 28, 3, 7, SARI); dk(c, Math.round(G.x), Math.round(G.y) - 27, 1, 3, KOYU); dk(c, Math.round(G.x), Math.round(G.y) - 23, 1, 1, KOYU); }
    const elYon = GZ.bos ? GZ.bos.yon : P.yon;
    if (balik && !GZ.ozelCiz) { const x = Math.round(P.x) + (elYon === 1 ? -12 : 7), y = Math.round(P.y) - 11 - kayPay(); dk(c, x - 1, y - 1, 7, 5, KOYU); dk(c, x, y, 4, 3, "#9fd3ff"); dk(c, x + 4, y, 1, 3, "#6fb0e6"); dk(c, x + 1, y, 1, 1, KOYU); dk(c, x, y + 2, 4, 1, "#dff0ff"); }
    else if (gevrek && !GZ.ozelCiz) { const isir = GZ.bos && GZ.bos.isir, x = isir ? Math.round(P.x) - 1 : Math.round(P.x) + (elYon === 1 ? -11 : 7), y = isir ? Math.round(P.y) - 16 - kayPay() + (Math.floor(isir * 8) % 2) : Math.round(P.y) - 12 - kayPay(); gevrekCiz(c, x, y, gevrek);
      if (isir) { dk(c, x + 4, y + 2, 4, 4, KOYU); dk(c, x + 5, y + 3, 2, 2, "#fff"); dk(c, x + 5, y + 6, 4, 5, KOYU); dk(c, x + 6, y + 6, 2, 4, KIRMIZI); } }   // ısırırken sağ el gevreği ağza götürür
  });

  // ---------- yedi kayıp sayfa: her birinde tek cümlelik bir taktik; hepsi bulununca Dükkan'da gizli duvar kâğıdı açılır ----------
  const SAYFA = [
    [352, 370, "Çalışmaya en kısa işle başla. Masaya oturmanın en zor kısmı ilk beş dakika.", "Meydanda, çeşmenin sol altında."],
    [40, 302, "Okuduğunu kapat, boş kâğıda yaz. Yazamadığın yer, bilmediğin yer.", "İskelenin ucunda."],
    [16, 204, "Yanlış yaptığın soruyu üç gün sonra bir daha çöz. Aynı gün çözmek hafızayı kandırır.", "Ofisin solundaki rıhtımda."],
    [748, 316, "Telefonu başka odaya bırak. Sessize almak yetmiyor, görünce akıl gidiyor.", "Sinemanın sağındaki dar geçitte."],
    [136, 400, "Sınavdan önceki gece yeni konu açma. Bildiklerini bir kez gör ve yat.", "Sol alt köşede, saksının yanında."],
    [660, 248, "Konuyu birine anlatır gibi sesli anlat. Takıldığın cümle, eksiğin.", "Gece biliyor. Ona bir balık götür."],
    [398, 338, "25 dakika çalış, 5 dakika kalk. Mola, çalışmanın parçası.", "Dokuz lambanın hepsi yanınca çıkar."],
  ];
  let bulunan = oku("sayfa", []); if (!Array.isArray(bulunan)) bulunan = []; bulunan = bulunan.filter((i) => i >= 0 && i < 7);
  const acik = [1, 1, 1, 1, 1, 0, 0], cikis = SAYFA.map(() => 0);
  function sayfaGoster(i) { if (acik[i] || bulunan.includes(i)) return; acik[i] = 1; cikis[i] = 1; ses("pop"); }
  SAYFA.forEach(([x, y], i) => CIZ.push({ y, ciz: (c, T) => {
    if (!acik[i] || bulunan.includes(i)) return; const z = Math.round(Math.sin(T * 2.6 + i * 1.3)) + (cikis[i] > 0 ? Math.round(cikis[i] * 9) : 0), Y = y - 3 - z;
    dk(c, x - 3, y, 7, 1, "rgba(30,10,40,.3)"); dk(c, x - 4, Y - 9, 9, 10, KOYU); dk(c, x - 3, Y - 8, 7, 8, KREM); dk(c, x - 3, Y - 8, 1, 8, "#ffb3b0"); dk(c, x - 1, Y - 6, 4, 1, "#7fa8d8"); dk(c, x - 1, Y - 4, 4, 1, "#7fa8d8"); dk(c, x - 1, Y - 2, 3, 1, "#7fa8d8");
    if (((T * .9 + i * .37) % 1) < .22) { dk(c, x + 5, Y - 14, 1, 5, "#fff"); dk(c, x + 3, Y - 12, 5, 1, "#fff"); }
  } }));
  const kart = html(document.body, `<div class="sayfa-kart" hidden><div class="sk-kagit" role="dialog" aria-label="Kayıp sayfa"></div></div>`), kagit = kart.firstChild;
  const chip = html(GZ.hud, `<button class="defter" data-defter aria-label="Defter: bulunan sayfalar"><i></i><b></b></button>`); GZ.hud.insertBefore(chip, GZ.hud.querySelector("[data-gezcik]"));
  const chipYaz = () => { chip.lastChild.textContent = bulunan.length + "/7"; }; chipYaz();
  const noktalar = (yeni) => `<div class="sk-nokta">${SAYFA.map((s, i) => `<i class="${i === yeni ? "yeni" : bulunan.includes(i) ? "var" : ""}"></i>`).join("")}</div>`;
  let onceA = null, kartT = 0;   // kartT: A düğmesine dokunuşun ardından gelen tıklama, yeni açılan kartın zeminine düşüp onu kapatmasın
  function kartAc(icerik) { kartT = performance.now(); if (kart.hidden) onceA = [GZ.kilitA, GZ.kilitTik]; GZ.kilitTik = null; kagit.innerHTML = icerik; kagit.style.animation = "none"; void kagit.offsetWidth; kagit.style.animation = ""; kart.hidden = false; GZ.dur = true; GZ.kilitA = kartKapat; GZ.esc = () => { if (kart.hidden) return false; kartKapat(); return true; }; }
  function kartKapat() {
    if (kart.hidden) return; if (NOIR.kart) { NOIR.kart = false; noirSec(true, true); } kart.hidden = true; GZ.dur = false; GZ.kilitA = onceA ? onceA[0] : null; GZ.kilitTik = onceA ? onceA[1] : null; ses("tik");
    if (bulunan.length === 7 && !GOR.tamam) { gor("tamam"); try { dispatchEvent(new Event("tinko-gizli")); } catch (e) {} ses("dogru");
      kartAc(`<small>DEFTER TAMAM</small><p>Yedi sayfa da sende. Dükkan'da seni bir hediye bekliyor: gizli duvar kâğıdı.</p>${noktalar(-1)}${noirSatir()}<button data-skd>Dükkan'a git</button><button data-sk>Sonra</button>`); }
  }
  function sayfaAl(i) {
    bulunan.push(i); yaz("sayfa", bulunan); chipYaz(); hisirti(1800, 600, .18, .05); ses("sec");
    kartAc(`<small>KAYIP SAYFA ${bulunan.length} / 7</small><p></p>${noktalar(i)}<button data-sk>Deftere koy</button>`); kagit.querySelector("p").textContent = SAYFA[i][2];
  }
  function defterAc() {
    kartAc(`<small>DEFTER · ${bulunan.length} / 7 SAYFA</small><ol>${SAYFA.map((s, i) => bulunan.includes(i) ? "<li></li>" : `<li class="yok"></li>`).join("")}</ol>${odulSatir()}${noirSatir()}${noirVar() ? `<button data-noir>${NOIR.sec ? "Renkli kasaba" : "Noir kasaba"}</button>` : ""}<button data-sk>Kapat</button>`);
    kagit.querySelectorAll("li").forEach((li, i) => (li.textContent = bulunan.includes(i) ? SAYFA[i][2] : SAYFA[i][3]));
  }
  kart.addEventListener("click", (e) => { if (e.target.closest("[data-odul]")) return odulKabul(); if (e.target.closest("[data-noir]")) { const y = !NOIR.sec; kartKapat(); return noirSec(y); } if (e.target.closest("[data-skd]")) { kart.hidden = true; GZ.dur = false; GZ.kilitA = null; return GZ.gir("dukkan"); } if (e.target === kart && performance.now() - kartT < 500) return; if (e.target === kart || e.target.closest("[data-sk]")) kartKapat(); });
  chip.addEventListener("click", () => { if (kart.hidden) defterAc(); });
  GUN.push((dt) => {
    for (let i = 0; i < 7; i++) if (cikis[i] > 0) cikis[i] = Math.max(0, cikis[i] - dt * 2.2);
    if (GZ.kilit) return;
    for (let i = 0; i < 7; i++) if (acik[i] && !bulunan.includes(i) && Math.hypot(P.x - SAYFA[i][0], P.y - SAYFA[i][1]) < 11) return sayfaAl(i);
  });

  // ---------- mini oyunlar: ayrı dosyalar, kapısına gelince yüklenir ----------
  const OYUN = { depo: "oyun_depo.js", parkur: "oyun_parkur.js", balik: "oyun_balik.js" }; let oyunBekle = false;
  function oyunBaslat(ad) {
    GZ.gecis(() => {
      const tuval = html(GZ.sabit, `<canvas class="oyun-tuval"></canvas>`), hud = html(document.body, `<div class="oyun-hud"><b data-ob></b><span data-od></span><button data-oc aria-label="Oyundan çık">✕ ÇIK</button></div>`), tusMap = {};
      let o = null, kapandi = false, kapaniyor = false, deneme = 0;
      const kapat = () => { if (kapandi || kapaniyor) return; if (!GZ.gecis(() => { kapandi = true; try { if (o && o.kapat) o.kapat(); } catch (e) {} tuval.remove(); hud.remove(); removeEventListener("resize", boyut); GZ.oyun = null; GZ.oyunKapat = null; D.classList.remove("oyunda"); document.removeEventListener("fullscreenchange", cikTus); })) { if (deneme++ < 40) sonra(kapat, 120); } else kapaniyor = true; };   // geçiş meşgulse bırakmaz, yeniden dener
      const cikTus = () => { const k = hud.lastChild.querySelector("kbd"); if (k) k.textContent = document.fullscreenElement ? "Q" : "Esc"; };   // tam ekranda Esc önce tam ekrandan çıkar
      if (!GZ.kaba) { hud.lastChild.append(" "); html(hud.lastChild, "<kbd></kbd>"); cikTus(); document.addEventListener("fullscreenchange", cikTus); }
      const gz = { tuval, c: tuval.getContext("2d"), dk, tinkoCiz: GZ.tinkoCiz, kediCiz: GZ.kediCiz, ses, nota, yon: GZ.yon, kollu: GZ.kollu, kaba: GZ.kaba, az: GZ.az, bildir,
        ust: () => Math.round(hud.getBoundingClientRect().bottom) + 6, alt: () => GZ.kollu() ? Math.round(innerHeight - GZ.kolEl.firstChild.getBoundingClientRect().top) + 8 : 14,
        baslik: (m) => { hud.firstChild.textContent = m; hudBak(); },
        dugmeler: (l) => { const k = hud.children[1]; k.innerHTML = ""; for (const t in tusMap) delete tusMap[t]; (l || []).forEach(([a, et, t]) => { const b = html(k, "<button></button>"); b.dataset.oyd = a; b.textContent = et; if (t) { tusMap[t.toLowerCase()] = a; if (!GZ.kaba) { b.append(" "); html(b, "<kbd></kbd>").textContent = t.toUpperCase(); } } }); hudBak(); },
        oku: (a, v) => oku("oyun-" + a, v), yaz: (a, v) => { yaz("oyun-" + a, v); odulBak(a, v); }, bitir: kapat };
      let hudH = 0; const boyut = () => { hudH = hud.offsetHeight; if (o && o.boyut) o.boyut(innerWidth, innerHeight); };
      const hudBak = () => { if (o && hudH && hud.offsetHeight !== hudH) requestAnimationFrame(() => { if (!kapandi && hud.offsetHeight !== hudH) boyut(); }); };   // çubuk satır atlarsa oyun alanı yeniden ölçülür
      try { o = window.TinkoOyun[ad](gz); } catch (e) { tuval.remove(); hud.remove(); bildir("Oyun açılamadı."); return; }
      const dokun = (tip) => (e) => { if (o.dokun) { e.preventDefault(); o.dokun(tip, e.clientX, e.clientY); } };
      tuval.addEventListener("pointerdown", (e) => { try { tuval.setPointerCapture(e.pointerId); } catch (h) {} dokun("bas")(e); }); tuval.addEventListener("pointermove", dokun("kay")); tuval.addEventListener("pointerup", dokun("birak")); tuval.addEventListener("pointercancel", dokun("birak"));
      hud.addEventListener("click", (e) => { const b = e.target.closest("[data-oyd]"); if (b && o.dugme) o.dugme(b.dataset.oyd); else if (e.target.closest("[data-oc]")) kapat(); });
      addEventListener("resize", boyut); D.classList.add("oyunda"); GZ.kolEl.classList.add("var");
      GZ.oyun = { kare: (dt, T) => o.kare(dt, T), a: (bas) => { if (o.a) o.a(bas); }, tus: (k) => { if (k === "q" || k === "backspace") return kapat(); if (tusMap[k] && o.dugme) { GZ.ses("tik"); o.dugme(tusMap[k]); } } }; GZ.oyunKapat = kapat; boyut();
      if (!GOR.cikis) { gor("cikis"); sonra(() => { if (!kapandi) bildir(GZ.kaba ? "Çıkmak için üstteki kırmızı ✕ ÇIK düğmesine dokun." : "Oyundan çıkmak için Esc ya da üstteki ✕ ÇIK."); }, 1300); }
    });
  }
  // oyunu bitiren kasabaya dönünce ödülünü alır: Parkur kaykay, Depo havai fişek. Dükkan'da ayrıca profil resmi açılır (koşulu inis.js ODUL okur)
  const ODUL = { depo: [(v) => v && v.n >= 8], parkur: [(v) => v && Array.isArray(v.bitti) && v.bitti.length >= 3 && v.bitti.every(Boolean)] };
  function odulBak(a, v) { const o = ODUL[a]; if (!o || GOR["odul-" + a] || !o[0](v)) return; gor("odul-" + a); try { dispatchEvent(new Event("tinko-gizli")); } catch (e) {} }
  function oyunAc(ad) {
    if (GZ.oyun || oyunBekle) return; gor(ad);
    if (window.TinkoOyun && window.TinkoOyun[ad]) return oyunBaslat(ad);
    oyunBekle = true; const s = document.createElement("script"); s.src = OYUN[ad];
    s.onload = () => { oyunBekle = false; if (GZ.gezi() && window.TinkoOyun && window.TinkoOyun[ad]) oyunBaslat(ad); }; s.onerror = () => { oyunBekle = false; s.remove(); bildir("Oyun yüklenemedi. Bağlantını kontrol edip tekrar dene."); }; document.head.appendChild(s);
  }
  GZ.oyunAc = oyunAc;
  GZ.soz = () => (SOZ.k ? [SOZ.k.id, SOZ.m] : null); GZ.kus = () => KUS.map((k) => k.d);   // test kancaları
  // Sandık Deposu: kütüphaneyle atölyenin arasındaki sandıklar
  NESNE.push({ id: "depo", x: 411, y: 203, r: 13, ry: 6, iy: -1, ad: "DEPO", isaret: true, alan: [402, 174, 438, 196], dur: [411, 203], ne: () => oyunAc("depo") });
  // İskele Parkuru: iskelenin başındaki bayrak
  const FX = 100, FY = 293;
  CIZ.push({ y: FY, ciz: (c, T) => { const d = Math.floor(T * 3) % 2; dk(c, FX - 1, FY - 25, 4, 26, KOYU); dk(c, FX, FY - 24, 2, 24, "#d8c9a8"); dk(c, FX - 2, FY - 27, 6, 3, KOYU); dk(c, FX - 1, FY - 26, 4, 1, SARI); dk(c, FX + 2, FY - 24, 11, 9, KOYU); dk(c, FX + 2, FY - 23, 10 - d, 7, KIRMIZI); dk(c, FX + 2, FY - 23, 4, 7, "#ff5a55"); dk(c, FX + 6 - d, FY - 20, 3, 1, "#fff"); } });
  NESNE.push({ id: "parkur", x: FX, y: 299, r: 12, ry: 6, iy: -5, ad: "PARKUR", isaret: true, im: [FX + 6, 258], alan: [FX - 4, FY - 28, FX + 14, FY + 2], dur: [FX, 299], ne: () => oyunAc("parkur") });

  // Balık tutma: balıkçının sağında, tabureye yaslanmış boş olta
  const OX = 678, OY = 412;
  CIZ.push({ y: OY, ciz: (c) => {
    dk(c, OX - 7, OY, 15, 1, "rgba(30,10,40,.28)");
    dk(c, OX - 6, OY - 5, 2, 6, KOYU); dk(c, OX + 4, OY - 5, 2, 6, KOYU); dk(c, OX - 7, OY - 8, 14, 4, KOYU); dk(c, OX - 6, OY - 7, 12, 2, "#c8924f"); dk(c, OX - 6, OY - 7, 12, 1, "#e2b272");
    for (let k = 0; k < 12; k++) dk(c, OX + 3 + Math.round(k * .7), OY - 5 - k * 2, 1, 3, k < 3 ? KOYU : "#5a3418");
    dk(c, OX + 3, OY - 11, 4, 4, KOYU); dk(c, OX + 4, OY - 10, 2, 2, "#aeb9cc");
    c.globalAlpha = .65; dk(c, OX + 11, OY - 27, 1, 9, "#fff"); c.globalAlpha = 1; dk(c, OX + 10, OY - 19, 3, 4, KOYU); dk(c, OX + 11, OY - 18, 1, 1, "#fff"); dk(c, OX + 11, OY - 17, 1, 1, KIRMIZI);
  } });
  GZ.engel([OX - 7, OY - 5, OX + 8, OY + 1]);
  NESNE.push({ id: "balik", x: OX, y: OY - 11, r: 12, ry: 7, iy: -3, ad: "OLTA", isaret: true, im: [OX + 3, OY - 43], alan: [OX - 8, OY - 30, OX + 14, OY + 2], dur: [OX, OY - 10], ne: () => oyunAc("balik") });

  // ---------- kasabalılar: her biri bir yerin sahibi (balıkçı kovanın, hamal sandıkların, koşucu bayrağın...). Yanlarında A ile selam verilir, tek cümle söylerler ----------
  const ORT = GZ.ORT || [], GECEYARI = !!window.GECE, K0 = "#1d1416", KISI = [], SOZ = { k: null, m: "", t: 0 };
  // hava: bazı günler yağmur yağar. Tarihe bağlıdır (o gün herkes aynısını görür), ?hava=yagmur|acik ile denenir. 1 Ocak (tanıtım günü) hep açık.
  const havaQ = (/[?&]hava=(yagmur|acik)/.exec(location.search) || [])[1], gunSayi = (m) => { let h = 2166136261; for (let i = 0; i < m.length; i++) { h ^= m.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } h ^= h >>> 13; h = Math.imul(h, 0x5bd1e995) >>> 0; h ^= h >>> 15; return h >>> 0; };
  const YAGMUR = havaQ ? havaQ === "yagmur" : GZ.BUGUN !== "2027-01-01" && gunSayi("t4" + GZ.BUGUN) % 9 < 2; GZ.yagmur = YAGMUR;
  function semsiye(c, X, Y, r1, r2) {   // kasabalının elindeki şemsiye: sap sağ elde, kubbe başın üstünde
    Y += 4; dk(c, X + 13, Y - 3, 3, 17, K0); dk(c, X + 14, Y - 3, 1, 16, "#d8c9a8"); dk(c, X - 4, Y - 7, 24, 5, K0); dk(c, X - 2, Y - 10, 20, 4, K0); dk(c, X + 2, Y - 12, 12, 3, K0); dk(c, X + 7, Y - 14, 2, 3, K0);
    dk(c, X - 3, Y - 6, 22, 3, r1); dk(c, X - 1, Y - 9, 18, 3, r1); dk(c, X + 3, Y - 11, 10, 2, r1); dk(c, X + 2, Y - 9, 3, 6, r2); dk(c, X + 11, Y - 9, 3, 6, r2); dk(c, X + 6, Y - 11, 4, 2, r2); dk(c, X - 3, Y - 4, 22, 1, "rgba(0,0,0,.2)");
  }
  const semsiyeli = (r1, r2, once) => (c, X, Y, yon, T, o, el) => { if (once) once(c, X, Y, yon, T, o, el); semsiye(c, X, Y, r1, r2); };
  function insanCiz(c, x, y, yon, kare, s, el, kirp, otur) {   // Tinko ile aynı ölçü: x, y ayakların ortası; yon 0 aşağı, 1 sol, 2 sağ, 3 yukarı; el 1 sağ el havada, 2 iki el
    const X = Math.round(x) - 8, Y = Math.round(y) - 23, z = kare ? -1 : 0, yan = yon === 1 || yon === 2, sg = yon === 2, hy = Y + z;
    if (otur) { dk(c, X + 4, Y + 17, 8, 4, s.alt); dk(c, X + 3, Y + 20, 5, 2, K0); dk(c, X + 8, Y + 20, 5, 2, K0); }
    else {
      dk(c, X + 3, Y + 22, 10, 2, "rgba(30,10,40,.35)");
      if (yan) { const a = kare === 1 ? 2 : kare === 2 ? -2 : 0; dk(c, X + 5 + a, Y + 17, 3, 5 - (kare === 2 ? 1 : 0), s.alt); dk(c, X + 8 - a, Y + 17, 3, 5 - (kare === 1 ? 1 : 0), s.alt); dk(c, X + 4 + a + (sg ? 1 : 0), Y + 21 - (kare === 2 ? 1 : 0), 4, 2, K0); dk(c, X + 7 - a + (sg ? 1 : 0), Y + 21 - (kare === 1 ? 1 : 0), 4, 2, K0); }
      else { dk(c, X + 4, Y + 17, 4, 5 - (kare === 1 ? 2 : 0), s.alt); dk(c, X + 8, Y + 17, 4, 5 - (kare === 2 ? 2 : 0), s.alt); dk(c, X + 3, Y + 21 - (kare === 1 ? 2 : 0), 5, 2, K0); dk(c, X + 8, Y + 21 - (kare === 2 ? 2 : 0), 5, 2, K0); }
    }
    if (s.canta && yan) { const bx = sg ? X + 1 : X + 12; dk(c, bx, Y + 11 + z, 3, 7, K0); dk(c, bx + (sg ? 1 : 0), Y + 12 + z, 2, 5, s.canta); }
    dk(c, X + 2, Y + 10 + z, 12, 9, K0); dk(c, X + 3, Y + 11 + z, 10, 7, s.ust); dk(c, X + 3, Y + 16 + z, 10, 2, s.ustK);
    if (s.onluk && yon !== 3) dk(c, yan ? (sg ? X + 8 : X + 3) : X + 5, Y + 13 + z, yan ? 5 : 6, 5, s.onluk);
    if (s.canta && yon === 3) { dk(c, X + 4, Y + 11 + z, 8, 7, K0); dk(c, X + 5, Y + 12 + z, 6, 5, s.canta); dk(c, X + 5, Y + 14 + z, 6, 1, K0); }
    if (s.canta && yon === 0) { dk(c, X + 4, Y + 11 + z, 1, 5, s.canta); dk(c, X + 11, Y + 11 + z, 1, 5, s.canta); }
    const yukari = (ax) => { dk(c, ax, hy + 4, 2, 9, K0); dk(c, ax, hy + 6, 2, 6, s.ust); dk(c, ax, hy + 4, 2, 2, s.ten); };
    if (!yan) { const k1 = kare === 1 ? 1 : 0, k2 = kare === 2 ? 1 : 0, kol = (ax, k) => { dk(c, ax, Y + 12 + z + k, 2, 6, K0); dk(c, ax, Y + 13 + z + k, 2, 3, s.ust); dk(c, ax, Y + 16 + z + k, 2, 1, s.ten); };
      if (el === 2) { yukari(X); yukari(X + 14); } else { kol(X + 1, k1); if (el === 1) yukari(X + 14); else kol(X + 13, k2); } }
    else if (el) yukari(sg ? X + 12 : X + 2);
    else { const a = kare === 1 ? 2 : kare === 2 ? -2 : 0; dk(c, X + 6 + a, Y + 12 + z, 4, 6, K0); dk(c, X + 7 + a, Y + 13 + z, 2, 3, s.ust); dk(c, X + 7 + a, Y + 16 + z, 2, 1, s.ten); }
    // baş, saç
    dk(c, X + 3, hy, 10, 12, K0); dk(c, X + 2, hy + 2, 12, 8, K0); dk(c, X + 4, hy + 1, 8, 10, s.ten); dk(c, X + 3, hy + 3, 10, 6, s.ten);
    if (yon === 3) { dk(c, X + 4, hy + 1, 8, 9, s.sac); dk(c, X + 3, hy + 3, 10, 5, s.sac); if (s.uzun) { dk(c, X + 3, hy + 8, 10, 5, K0); dk(c, X + 4, hy + 8, 8, 4, s.sac); } }
    else if (yon === 0) { dk(c, X + 4, hy + 1, 8, 3, s.sac); dk(c, X + 3, hy + 3, 10, 1, s.sac); dk(c, X + 3, hy + 4, 1, 2, s.sac); dk(c, X + 12, hy + 4, 1, 2, s.sac); if (s.uzun) { dk(c, X + 2, hy + 4, 2, 9, K0); dk(c, X + 12, hy + 4, 2, 9, K0); dk(c, X + 3, hy + 4, 1, 8, s.sac); dk(c, X + 12, hy + 4, 1, 8, s.sac); } }
    else { dk(c, X + 4, hy + 1, 8, 3, s.sac); dk(c, sg ? X + 3 : X + 8, hy + 3, 5, 5, s.sac); if (s.uzun) { dk(c, sg ? X + 2 : X + 11, hy + 4, 3, 9, K0); dk(c, sg ? X + 3 : X + 11, hy + 4, 2, 8, s.sac); } }
    if (s.topuz) { dk(c, X + 6, hy - 3, 4, 4, K0); dk(c, X + 7, hy - 2, 2, 2, s.sac); }
    if (s.sapka === "hasir") { dk(c, X + 1, hy + 1, 14, 3, K0); dk(c, X + 2, hy + 2, 12, 1, "#e8c66a"); dk(c, X + 4, hy - 2, 8, 4, K0); dk(c, X + 5, hy - 1, 6, 2, "#f0d684"); dk(c, X + 5, hy + 1, 6, 1, "#a8622b"); }
    else if (s.sapka === "bere") { dk(c, X + 3, hy - 1, 10, 5, K0); dk(c, X + 4, hy, 8, 3, s.sapkaR); dk(c, X + 3, hy + 2, 10, 1, s.sapkaR); dk(c, X + 5, hy, 3, 1, "rgba(255,255,255,.3)"); }
    else if (s.sapka === "kasket") { dk(c, X + 3, hy - 1, 10, 4, K0); dk(c, X + 4, hy, 8, 3, s.sapkaR); if (yon === 0) dk(c, X + 4, hy + 3, 8, 1, K0); else if (yan) dk(c, sg ? X + 11 : X + 1, hy + 2, 4, 2, K0); }
    if (yon === 0) { if (kirp) { dk(c, X + 5, hy + 7, 2, 1, K0); dk(c, X + 9, hy + 7, 2, 1, K0); } else { dk(c, X + 5, hy + 6, 2, 2, K0); dk(c, X + 9, hy + 6, 2, 2, K0); } dk(c, X + 7, hy + 9, 2, 1, s.biyik ? s.sac : "#b86a50"); if (s.biyik) dk(c, X + 6, hy + 8, 4, 1, s.sac); }
    else if (yan) { dk(c, sg ? X + 10 : X + 4, hy + (kirp ? 7 : 6), 2, kirp ? 1 : 2, K0); if (s.biyik) dk(c, sg ? X + 10 : X + 3, hy + 8, 3, 1, s.sac); }
  }
  function ortCiz(c, x, y) { for (const o of ORT) if (y < o[4] && x + 9 > o[0] && x - 9 < o[0] + o[2] && y > o[1] && y - 26 < o[1] + o[3]) c.drawImage(GZ.harita || hImg, o[0] * 2, o[1] * 2, o[2] * 2, o[3] * 2, o[0], o[1], o[2], o[3]); }   // lambanın, saksının arkasından geçen kasabalı da örtülür
  const bakYon = (o) => { const dx = P.x - o.x, dy = P.y - o.y; return Math.abs(dx) > Math.abs(dy) * .9 ? (dx < 0 ? 1 : 2) : dy < 0 ? 3 : 0; };
  function yerYaz(o) { const n = o.n; n.x = o.nx || o.x; n.y = o.ny || o.y; n.alan = o.alan || [o.x - 8, o.y - 24, o.x + 8, o.y + 1]; n.dur = o.dur || [[o.x + 17, o.y + 2], [o.x - 17, o.y + 2], [o.x, o.y + 11], [o.x, o.y - 10]].find((q) => GZ.yurunur(q[0], q[1])) || [o.x, o.y]; }
  // kasabalılar yapılanı fark eder: tutulan balık, atılan susam, indirilen kart, biten oyun, takılan aksesuar. Görev değil, yalnızca tepki: her biri gelişte bir kez, sıradaki cümlenin yerine söylenir
  const DENDI = {}, balikN = () => (oku("oyun-balik", {}).tur || []).length, depoN = () => oku("oyun-depo", {}).n || 0, parkurN = () => (oku("oyun-parkur", {}).bitti || []).filter(Boolean).length, kartN = () => oku("indi", []).length, takili = (a) => !!GZ.AKS[a];
  // tepki: kasabalı yalnız BU ziyarette yapılanı fark eder. Koşulun sayfa açılırkenki değeri saklanır; söz ancak değer o günden sonra arttıysa söylenir
  // (günler önce tutulan balık için "balık tutmuşsun" denmez). Her tepki ziyarette bir kez.
  const ILK = {}, deger = (k) => { try { return +k() || 0; } catch (e) { return 0; } };
  const fark = (...liste) => { sonra(() => { for (const [ad, kosul] of liste) ILK[ad] = deger(kosul); }, 0); return () => { for (const [ad, kosul, m] of liste) if (!DENDI[ad] && ad in ILK && deger(kosul) > ILK[ad]) { DENDI[ad] = 1; for (const [a2, k2] of liste) ILK[a2] = deger(k2); return typeof m === "function" ? m() : m; } return null; }; };   // söylenince listenin kalanı da bugünkü değere çekilir: aynı olay iki ayrı cümle getirmesin
  GZ.tepkiIlk = () => ILK;
  function sozSoyle(o, m) { SOZ.k = o; SOZ.m = m; SOZ.t = 0; SOZ.sure = Math.max(3.6, 1.4 + m.length * .055); o.sus = SOZ.sure; }
  function konus(o) { sozSoyle(o, (o.fark && o.fark()) || o.soz[o.si++ % o.soz.length]); o.selamT = o.sabit ? 0 : 1.3; o.bak = o.otur || o.sabit ? 0 : bakYon(o); ses("pop"); gor("selam"); }
  function kisi(o) {
    if (YAGMUR) { if (o.sozY) o.soz = o.sozY.concat(o.soz); if (o.sem) { o.ek = semsiyeli(o.sem[0], o.sem[1], o.ek); o.semli = 1; } }
    o.f = KISI.length * 1.9; o.si = 0; o.selamT = 0; o.sus = 0; o.faz = 0; o.yuru = false; o.yon = o.yon || 0; if (o.yol) { o.x = o.yol[0][0]; o.y = o.yol[0][1]; o.ni = 0; o.bekle = o.yol[0][2] || 0; o.yon = o.yol[0][3] || 0; o.iz = null; }
    o.n = { id: "k-" + o.id, r: o.nr || 20, ry: 13, iy: o.iy || 0, uzak: 9, ad: "SELAM", kosul: () => SOZ.k !== o, ne: () => konus(o) }; yerYaz(o); NESNE.push(o.n); KISI.push(o);
    CIZ.push({ get y() { return o.cy || o.y; }, ciz: (c, T) => {
      const kirp = ((T + o.f * 1.3) % 4.4) < .13, konusuyor = SOZ.k === o || o.selamT > 0; let yon = konusuyor ? o.bak : o.yon, el = o.selamT > 0 && Math.floor(T * 7) % 2 ? 1 : 0, y = o.y, kare = o.yuru ? 1 + (Math.floor(o.faz) % 2) : 0;
      if (o.jimnastik && !konusuyor && !o.poz && ((T + o.f) % 9) < 6.4 && Math.floor(T * 2.6) % 2 && !GZ.az()) { el = 2; y -= 2; }
      if (!o.yuru && !o.otur && !konusuyor && o.bakin != null && ((T * .23 + o.f) % 1) > .62) yon = o.bakin;
      if (o.poz && !konusuyor && !o.yuru) { if (o.poz.yon != null) yon = o.poz.yon; if (o.poz.el != null) el = o.poz.el; y += o.poz.dy || 0; }   // tur 32: sakin sahnelerin duruşu
      insanCiz(c, o.x, y, yon, kare, o.s, el, kirp, o.otur); if (o.ek) o.ek(c, Math.round(o.x) - 8, Math.round(y) - 23 + (kare ? -1 : 0), yon, T, o, el); if (o.gev && yon !== 3) gevrekCiz(c, Math.round(o.x) + (yon === 1 ? -9 : 4), Math.round(y) - 9); if (!o.otur) ortCiz(c, o.x, o.y);
    } });
  }
  // eşyalar: olta, kitap, sandık, kulaklık
  const SAM = [642, 459];
  function oltaEk(c, X, Y, yon, T, o, el) {
    if (o.av) { const t = o.av, tx = X + 21, ty = Y - 14; for (let k = 0; k < 9; k++) dk(c, X + 13 + Math.round(k * .95), Y + 15 - Math.round(k * 3.3), 1, 3, "#5a3418"); dk(c, X + 12, Y + 14, 3, 3, o.s.ten);
      let fx, fy; if (t < 1.3) { const p = yum(t / 1.3); fx = SAM[0] + (tx + 1 - SAM[0]) * p; fy = SAM[1] + (ty + 12 - SAM[1]) * p; } else if (t < 4.2) { fx = tx + 1 + Math.round(Math.sin(T * 9) * 1.2); fy = ty + 12; } else if (t < 4.9) { const p = (t - 4.2) / .7; fx = tx + 1 + (KX - tx - 1) * p; fy = ty + 12 + (KY - 13 - ty - 12) * p - Math.sin(p * Math.PI) * 10; } else return;
      if (t < 4.2) { c.globalAlpha = .6; for (let k = 0; k < 8; k++) { const p = k / 7; dk(c, Math.round(tx + (fx - tx) * p), Math.round(ty + (fy - 2 - ty) * p), 1, 2, "#fff"); } c.globalAlpha = 1; }
      if (t < .5) { const h = t / .5; c.globalAlpha = .7 * (1 - h); dk(c, SAM[0] - 3 - Math.round(h * 5), SAM[1] + 2, 2, 1, "#fff"); dk(c, SAM[0] + 2 + Math.round(h * 5), SAM[1] + 2, 2, 1, "#fff"); c.globalAlpha = 1; }
      const X2 = Math.round(fx), Y2 = Math.round(fy), kv = Math.floor(T * 8) % 2; dk(c, X2 - 1, Y2 - 4, 3, 1, K0); dk(c, X2 - 2, Y2 - 3, 5, 6, K0); dk(c, X2 - 1, Y2 + 3, 3, 1, K0); dk(c, X2 - 2 + kv, Y2 + 4, 5, 2, K0); dk(c, X2 - 1, Y2 - 3, 3, 6, "#9fc3d6"); dk(c, X2 - 1, Y2 - 3, 1, 6, "#e6f2f7"); dk(c, X2, Y2 + 3, 1, 1, "#9fc3d6"); dk(c, X2 - 1 + kv, Y2 + 4, 3, 1, "#7fa6ba"); dk(c, X2 + 1, Y2 - 2, 1, 1, K0); return; }
    if (yon !== 0 || el) return; const ux = X + 21, uy = Y - 6, cek = ((T * .11 + .3) % 1) > .93 ? 1 : 0;
    for (let k = 0; k < 9; k++) dk(c, X + 13 + k, Y + 15 - Math.round(k * 2.6) - cek, 1, 3, "#5a3418"); dk(c, X + 12, Y + 14, 3, 3, o.s.ten);
    const sy = SAM[1] + (GZ.az() ? 0 : Math.round(Math.sin(T * 1.9) * 1)) - cek * 3; c.globalAlpha = .55; for (let k = 0; k < 14; k++) { const p = k / 13; dk(c, Math.round(ux + (SAM[0] - ux) * p * p), Math.round(uy - cek + (sy - uy + cek) * p), 1, 2, "#fff"); } c.globalAlpha = 1;
    dk(c, SAM[0] - 2, sy - 1, 4, 4, K0); dk(c, SAM[0] - 1, sy, 2, 1, "#fff"); dk(c, SAM[0] - 1, sy + 1, 2, 1, "#F59E0B"); if (!GZ.az()) { const h = (T * .7) % 1; c.globalAlpha = .5 * (1 - h); dk(c, SAM[0] - 3 - Math.round(h * 4), sy + 2, 2, 1, "#fff"); dk(c, SAM[0] + 2 + Math.round(h * 4), sy + 2, 2, 1, "#fff"); c.globalAlpha = 1; }
    if (GECEYARI) { dk(c, X - 6, Y + 16, 5, 7, K0); dk(c, X - 5, Y + 17, 3, 5, "#ffd76a"); dk(c, X - 5, Y + 15, 3, 1, K0); c.globalCompositeOperation = "lighter"; c.globalAlpha = .16; c.fillStyle = "#ffb04a"; c.beginPath(); c.arc(X - 3, Y + 19, 13, 0, 7); c.fill(); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; }
  }
  function kitapEk(c, X, Y, yon, T) { dk(c, X + 3, Y + 13, 10, 5, K0); dk(c, X + 4, Y + 14, 8, 3, KREM); dk(c, X + 8, Y + 13, 1, 5, "#c9bfae"); dk(c, X + 5, Y + 15, 2, 1, "#8a8170"); dk(c, X + 10, Y + 15, 1, 1, "#8a8170"); if (((T * .28) % 1) > .93) dk(c, X + 7, Y + 11, 3, 3, "#fff"); dk(c, X + 2, Y + 15, 2, 2, "#f6d7b8"); dk(c, X + 12, Y + 15, 2, 2, "#f6d7b8"); }
  function sandikEk(c, X, Y, yon, T, o, el) { if (o.mola) { const bx = X - 9, by = Y + 16; dk(c, bx, by + 7, 9, 1, "rgba(30,10,40,.3)"); dk(c, bx, by, 9, 7, K0); dk(c, bx + 1, by + 1, 7, 5, "#c8924f"); dk(c, bx + 1, by + 1, 7, 1, "#e2b272"); dk(c, bx + 2, by + 3, 5, 1, "#8a5a30"); dk(c, bx + 4, by + 1, 1, 5, "#8a5a30"); return; } if (el) return; const bx = yon === 1 ? X - 3 : yon === 2 ? X + 10 : X + 4, by = Y + 12; if (yon === 3) return; dk(c, bx, by, 9, 7, K0); dk(c, bx + 1, by + 1, 7, 5, "#c8924f"); dk(c, bx + 1, by + 1, 7, 1, "#e2b272"); dk(c, bx + 2, by + 3, 5, 1, "#8a5a30"); dk(c, bx + 4, by + 1, 1, 5, "#8a5a30"); }
  function kulaklikEk(c, X, Y, yon, T) { dk(c, X + 2, Y + 4, 2, 4, "#22C55E"); dk(c, X + 12, Y + 4, 2, 4, "#22C55E"); dk(c, X + 4, Y, 8, 1, "#22C55E"); if (!GZ.az()) { const p = (T * .45) % 1, nx = X + 15 + Math.round(p * 5), ny = Y + 1 - Math.round(p * 9); c.globalAlpha = 1 - p; dk(c, nx, ny, 1, 4, KREM); dk(c, nx - 2, ny + 3, 3, 2, KREM); c.globalAlpha = 1; } }
  const TEN = ["#f2c9a0", "#e0a878", "#c98a5c", "#f6d7b8"];
  kisi({ id: "balikci", fark: fark(["fisek", () => !!BU.fisek, "Havai fişeği sen mi attın? Balıklar bile yukarı baktı."], ["b10", () => balikN() >= 10, "On türün onunu da tutmuşsun. Oltayı sana bırakıp ben seyredeyim."], ["b5", () => balikN() >= 5, () => "Defterde " + balikN() + " tür olmuş. Körfez seni sevdi."], ["b1", () => balikN() >= 1, "İlk balığı tutmuşsun. Gerisi sabır."], ["byeni", () => balikN(), "Deftere yeni bir tür yazmışsın. Körfez bugün cömert."], ["kova", () => bulunan.includes(5), "Gece balığını almış. Artık kovanın başından ayrılmaz."]), sozY: ["Yağmurda balık daha iyi vurur. Şapka da yetiyor."], x: 630, y: 413, sabit: 1, nr: 24, dur: [652, 411], s: { ten: TEN[1], sac: "#6a5a52", ust: "#3f6f8f", ustK: "#2f5670", alt: "#4a4032", sapka: "hasir", biyik: 1 }, ek: oltaEk,
    soz: ["Kovadaki balık Gece'nin. Götürsene, seni bir yere götürür.", "Yandaki olta boş. Bir dene, acelesi yok.", "Oltayı atıp bekliyorum. En sevdiğim ders bu.", "Körfez bugün sakin. Acele eden yok."] });
  if (!GECEYARI) {
    kisi({ id: "gevrekci", fark: fark(["marti", () => !!BU.marti, "Vapurdaki martıları da doyurmuşsun. Körfezin haberi olmuş."], ["yem", () => !!BU.yem, "Güvercinler doymuş, sağ ol. Bugün arabanın başından ayrılırlar belki."]), sozY: ["Yağmur yağınca herkes benim şemsiyenin altına geliyor."], x: 487, y: 311, sabit: 1, nx: 484, ny: 334, nr: 24, iy: -28, alan: [476, 272, 518, 327], dur: [467, 334], bakin: 2, s: { ten: TEN[0], sac: "#2a2026", ust: "#f4efe6", ustK: "#d8d0c4", alt: "#3a3550", sapka: "kasket", sapkaR: "#f4efe6", onluk: "#2f8f86", biyik: 1 },
      soz: ["Gevrek benden. Al, susamını güvercinlere at.", "Elinde gevrekle vapura bin. Martılar bilir.", "Gevrek sıcak. Molada uğra.", "Güvercinler en sadık müşterim.", "Boyoz sabah biter. Erken kalkan yer."] });
    kisi({ id: "okuyan", fark: fark(["noir", () => NOIR.yeni, "Işıkları sen mi kıstın? Olsun, lamba yakın. Böyle daha havalı."], ["s7", () => bulunan.length >= 7, "Yedi sayfayı da bulmuşsun. Benim kitaptan önce bitirdin."], ["canta", () => takili("canta"), "Çanta yeni mi? İçinde kart var gibi duruyor."], ["kart", () => kartN(), "Kartlardan birini indirmişsin. Duvara as, işe yarıyor."], ["s1", () => bulunan.length, () => "Kayıp sayfalardan " + bulunan.length + " tanesini bulmuşsun. Gerisi de buralarda."]), sem: ["#FBFF0A", "#d9dc00"], sozY: ["Yağmur sesiyle okumak başka. Sayfa ıslanmasın yeter."], x: 449, y: 399, otur: 1, cy: 404, dur: [431, 410], s: { ten: TEN[3], sac: "#7a3e22", uzun: 1, ust: "#8B5CF6", ustK: "#6d44cf", alt: "#3a4a7a" }, ek: kitapEk,
      soz: ["Şşş. Son sayfadayım.", "Bu bankta sayfalar daha hızlı dönüyor.", "Kütüphanedeki kartları gördün mü? Hepsi bedava."] });
    kisi({ id: "hamal", fark: fark(["d8", () => depoN() >= 8, "Sekiz odayı da toplamışsın. Depo ilk kez bu kadar düzenli."], ["d1", () => depoN(), () => depoN() + " oda toplanmış. Elin alışmış, devam."]), sozY: ["Sandıklar ıslanmadan içeri girmeli."], x: 438, y: 209, yon: 1, bakin: 0, dur: [420, 212], s: { ten: TEN[2], sac: "#1d1416", ust: "#d9a23c", ustK: "#b8842a", alt: "#4a5568", sapka: "bere", sapkaR: "#3f6f8f" }, ek: sandikEk,
      soz: ["Sandıklar karışmış. İçeride bir el lazım.", "İtince gidiyor, çekince gelmiyor. Bütün dert bu.", "Sekiz odayı bitirene Dükkan'da bir hediye saklıyorlar."] });
    kisi({ id: "kosucu", fark: fark(["p3", () => parkurN() >= 3, "Üç bölümü de bitirmişsin. Yarın beraber koşalım."], ["p1", () => parkurN(), "Parkuru koşmuşsun. Düşmek sayılmaz, devam."]), sozY: ["Yağmurda parkur kaygan olur derler. Bence daha eğlenceli."], x: 82, y: 305, jimnastik: 1, s: { ten: TEN[0], sac: "#c98a2c", topuz: 1, ust: "#22C55E", ustK: "#179a48", alt: "#2a2732" },
      soz: ["Çatılardan iskeleye kadar koştum. Sıra sende.", "Bayrağa dokun, parkur başlar.", "Düşersen son bayraktan devam. Kimse saymıyor.", "Üç bölümü bitirene Dükkan'da bir hediye varmış."] });
    kisi({ id: "ogrenci", fark: fark(["kaykay", () => takili("kaykay"), "Kaykay mı o? Ben okula hâlâ koşarak gidiyorum."], ["atki", () => takili("atki"), "Atkı güzelmiş. Dükkan'dan mı?"], ["kart2", () => kartN(), "Kartı sen de indirmişsin. Ben ikincisini çıkarmaya gidiyorum."]), sem: ["#F21817", "#ff8d8c"], sozY: ["Şemsiyeyi unutmadım. Bu sefer."], yol: [[281, 206, 4, 3], [322, 347, 4.5, 3], [227, 365, 3, 3]], s: { ten: TEN[3], sac: "#3a2a22", ust: "#4aa8ff", ustK: "#2f86d8", alt: "#3a3550", canta: "#F59E0B" },
      soz: ["Kütüphaneye not çıkarmaya gidiyorum.", "Panoya baktın mı? İletişim orada.", "Dükkan'daki duvar kâğıtlarını aldın mı?"] });
  }
  kisi({ id: "gezgin", fark: fark(["vapur", () => !!BU.vapur, "Vapura binmişsin. Kasaba denizden bir başka, değil mi?"], ["afis", () => !!BU.afis, "Afişe bakmışsın. Ben akşam seansına gidiyorum."]), sem: ["#22C55E", "#8be0a8"], sozY: ["Böyle havada en iyi yer Sinema."], yol: [[628, 365, 3.5, 3], [487, 336, 4.5, 3], [658, 206, 4, 3]], s: { ten: TEN[2], sac: "#1d1416", uzun: 1, ust: "#f4efe6", ustK: "#d8d0c4", alt: "#6d44cf", sapka: "bere", sapkaR: "#8B5CF6" },
    soz: ["Sinemada bu akşam yeni video varmış.", "Arcade'e bir el atıp geliyorum.", "Gevreği sıcakken almak lazım."] });
  kisi({ id: "arkadas1", fark: fark(["kulak", () => takili("kulaklik"), "Kulaklık! Sonunda beni anlayan biri."]), sem: ["#4aa8ff", "#bfe3f2"], sozY: ["Yağmur yağıyor ama şarkı bitmedi."], x: 689, y: 239, otur: 1, cy: 244, dur: [671, 250], s: { ten: TEN[1], sac: "#2a2026", ust: "#3a3550", ustK: "#2a2540", alt: "#8a8170" }, ek: kulaklikEk,
    soz: ["Kule'de Tinko'yla çalışıyorum. Molam bu.", "Bu şarkı bitince kalkacağım. Söz."] });
  kisi({ id: "arkadas2", fark: fark(["kulak2", () => takili("kulaklik"), "Sen de mi kulaklık taktın? Yalnız kaldım."], ["gece", () => !!BU.gece, "Gece sana kendini sevdirmiş. Bize yüz vermiyor."]), sozY: ["Islandım. O hâlâ 'bu şarkı bitince' diyor."], x: 722, y: 248, yon: 1, bakin: 0, s: { ten: TEN[0], sac: "#b0522a", topuz: 1, ust: "#f2a0b8", ustK: "#d87f9c", alt: "#3a4a7a" },
    soz: ["On dakikadır 'bu şarkı bitince' diyor.", "Akşam Sinema'ya gidelim diyorum, duymuyor."] });
  GUN.push((dt, T) => {
    for (const o of KISI) {
      if (o.selamT > 0) o.selamT -= dt;
      if (!o.yol) continue;
      if (o.sus > 0) { o.sus -= dt; o.yuru = false; }
      else if (o.bekle > 0) { o.bekle -= dt; o.yuru = false; if (o.bekle <= 0) { o.ni = (o.ni + 1) % o.yol.length; o.iz = GZ.yolBul([o.x, o.y], [o.yol[o.ni][0], o.yol[o.ni][1]]) || [[o.yol[o.ni][0], o.yol[o.ni][1]]]; } }
      else if (o.iz && o.iz.length) { const dx = o.iz[0][0] - o.x, dy = o.iz[0][1] - o.y, u = Math.hypot(dx, dy), v = 31 * dt; if (u <= v + .5) { o.x = o.iz[0][0]; o.y = o.iz[0][1]; o.iz.shift(); } else { o.x += dx / u * v; o.y += dy / u * v; o.yon = Math.abs(dx) > Math.abs(dy) * .9 ? (dx < 0 ? 1 : 2) : dy < 0 ? 3 : 0; } o.yuru = true; o.faz += dt * 7; }
      else { const h = o.yol[o.ni]; o.bekle = h[2] || 2; o.yon = h[3] || 0; o.yuru = false; }
      yerYaz(o);
    }
    if (SOZ.k) { SOZ.t += dt; if (SOZ.t > (SOZ.sure || 3.6) || Math.hypot(P.x - SOZ.k.x, P.y - SOZ.k.y) > 70) SOZ.k = null; }
    CIZ.sort((a, b) => a.y - b.y);
  });
  UST.push((c) => {   // konuşma balonu: dünyanın içinde, piksel yazıyla
    const o = SOZ.k; if (!o) return; c.font = "10px Jersey, monospace"; c.textBaseline = "top";
    const kam = GZ.kam(), enCok = Math.min(132, kam[2] - 16), sat = []; let s = "";
    for (const k of SOZ.m.split(" ")) { const d = s ? s + " " + k : k; if (s && c.measureText(d).width > enCok) { sat.push(s); s = k; } else s = d; } sat.push(s);
    const w = Math.ceil(Math.max(...sat.map((q) => c.measureText(q).width))) + 10, h = sat.length * 11 + 4, ox = Math.round(o.x), x = Math.max(kam[0] + 3, Math.min(kam[0] + kam[2] - w - 3, ox - Math.round(w / 2))), y = Math.max(kam[1] + 3, Math.round(o.y) - 30 - h - (o.semli ? 6 : o.s.sapka === "hasir" || o.s.topuz ? 3 : 0));
    dk(c, x - 1, y - 1, w + 2, h + 2, KOYU); dk(c, x, y, w, h, KREM); dk(c, ox - 3, y + h + 1, 6, 1, KOYU); dk(c, ox - 2, y + h + 2, 4, 1, KOYU); dk(c, ox - 1, y + h + 3, 2, 1, KOYU); dk(c, ox - 2, y + h, 4, 1, KREM); dk(c, ox - 1, y + h + 1, 2, 1, KREM);
    c.fillStyle = KOYU; sat.forEach((q, i) => c.fillText(q, x + 5, y + 2 + i * 11));
  });

  // ---------- gevrek arabası: çeşmenin sağında; güvercinler onun önünde ----------
  const AX = 494, AY = 327;
  GZ.engel([AX - 18, AY - 9, AX + 18, AY]);
  CIZ.push({ y: AY, ciz: (c) => {
    dk(c, AX - 19, AY - 1, 38, 2, "rgba(30,10,40,.3)");
    for (const wx of [AX - 15, AX + 8]) { dk(c, wx + 1, AY - 8, 6, 8, K0); dk(c, wx, AY - 7, 8, 6, K0); dk(c, wx + 1, AY - 7, 6, 6, "#4a4458"); dk(c, wx + 3, AY - 5, 2, 2, "#e8c66a"); }
    dk(c, AX - 18, AY - 19, 36, 14, K0); dk(c, AX - 17, AY - 18, 34, 12, "#2f8f86"); dk(c, AX - 17, AY - 18, 34, 1, "#57b5a8"); dk(c, AX - 17, AY - 8, 34, 2, "#1f6f6a"); dk(c, AX - 13, AY - 15, 26, 5, KREM); for (let k = 0; k < 4; k++) { dk(c, AX - 11 + k * 6, AY - 14, 3, 3, "#b9722e"); dk(c, AX - 10 + k * 6, AY - 13, 1, 1, KREM); }
    if (GECEYARI) { dk(c, AX - 18, AY - 27, 36, 9, K0); dk(c, AX - 17, AY - 26, 34, 7, "#6a6578"); dk(c, AX - 17, AY - 26, 34, 1, "#8a8598"); return; }   // gece yarısı: üstü örtülü
    dk(c, AX - 17, AY - 27, 34, 9, K0); dk(c, AX - 16, AY - 26, 32, 7, "#bfe3f2"); dk(c, AX - 16, AY - 26, 32, 1, "#eaf7fc"); dk(c, AX - 16, AY - 21, 32, 2, "#e8c66a");
    for (let k = 0; k < 5; k++) { const gx = AX - 14 + k * 6; dk(c, gx, AY - 25, 4, 4, "#b9722e"); dk(c, gx + 1, AY - 24, 2, 2, "#bfe3f2"); dk(c, gx, AY - 25, 1, 1, "#f3dcae"); dk(c, gx + 3, AY - 23, 1, 1, "#8a4f1c"); }
    dk(c, AX + 15, AY - 50, 2, 24, K0); dk(c, AX - 13, AY - 53, 40, 7, K0); dk(c, AX - 9, AY - 57, 32, 5, K0); dk(c, AX - 3, AY - 60, 20, 4, K0); for (let k = 0; k < 10; k++) { const r2 = k % 2 ? KREM : "#2f8f86", sx = AX - 12 + k * 4 - (k === 9 ? 2 : 0); dk(c, sx, AY - 52, k === 9 ? 2 : 4, 5, r2); if (k > 0 && k < 9) dk(c, sx, AY - 56, 4, 4, r2); if (k > 2 && k < 7) dk(c, sx, AY - 59, 4, 3, r2); } dk(c, AX - 2, AY - 59, 18, 1, "rgba(255,255,255,.35)"); for (let k = 1; k < 10; k += 2) dk(c, AX - 12 + k * 4, AY - 47, 3, 1, K0); dk(c, AX + 5, AY - 63, 4, 4, K0); dk(c, AX + 6, AY - 62, 2, 2, "#e8c66a");
  } });
  // gevrek: arabadan alınır (ücretsiz), susamı üç kez atılır. Güvercinler atılan yere toplanır; Tinko üstlerine yürürse ya da Gece yaklaşırsa kaçarlar.
  // kuş durumu d: 0 yerinde, 1 kaçıyor, 2 uzakta, 3 yerine dönüyor, 4 hedefe uçuyor, 5 yem yiyor
  let gevrek = 0, gevrekT = 0, YEM = null, ATIS = null; const KIR = [];
  const KUS = GECEYARI ? [] : [[468, 339], [480, 346], [508, 343], [520, 337], [494, 350], [0, 0, 1], [0, 0, 1]].map(([x, y, m], i) => ({ hx: x, hy: y, x, y, d: m ? 2 : 0, t: 0, f: i * 1.7, yon: i % 2 ? 1 : -1, vx: 0, misafir: !!m, gel: 0 }));
  function kusCiz(c, k, T) {
    const x = Math.round(k.x), y = Math.round(k.y), s = k.yon, r = (dx, dy, w, h, rk) => dk(c, s > 0 ? x + dx : x - dx - w, y + dy, w, h, rk);
    if (k.d === 0 || k.d === 5 || (k.d === 4 && k.t < 0 && !k.gel)) { const ye = !GZ.az() && (k.d === 5 ? Math.floor(T * 5 + k.f * 2) % 2 : Math.sin(T * 2.3 + k.f * 3) > .45 && Math.floor(T * 6 + k.f) % 2), b = ye ? 2 : 0; dk(c, x - 4, y, 9, 1, "rgba(30,10,40,.3)"); r(-5, -6, 9, 6, K0); r(-6, -5, 2, 3, K0); r(-4, -5, 7, 4, "#b4b2cc"); r(-5, -4, 2, 1, "#8a88a6"); r(-3, -4, 4, 2, "#8a88a6"); r(-2, -2, 4, 1, "#dcdaf0"); r(2, -10 + b, 4, 6, K0); r(3, -9 + b, 2, 4, "#7d7b9a"); r(3, -6 + b, 2, 1, "#22C55E"); r(4, -8 + b, 1, 1, "#fff"); r(6, -8 + b, 2, 2, K0); r(6, -8 + b, 1, 1, "#F59E0B"); r(-2, -1, 1, 1, "#c96a4a"); r(1, -1, 1, 1, "#c96a4a"); }
    else { const a = Math.floor(T * 12 + k.f) % 2; c.globalAlpha = k.d === 1 ? Math.max(0, Math.min(1, 1 - k.t / 1.1)) : k.d === 3 || k.gel ? Math.max(0, Math.min(1, k.t / .5)) : 1; r(-4, -4, 8, 4, K0); r(-3, -3, 6, 2, "#b4b2cc"); r(3, -6, 3, 3, K0); r(3, -5, 2, 1, "#7d7b9a"); r(-6, a ? -8 : -1, 6, 3, K0); r(-5, a ? -7 : -1, 4, 2, "#dcdaf0"); r(0, a ? -8 : -1, 6, 3, K0); r(1, a ? -7 : -1, 4, 2, "#dcdaf0"); c.globalAlpha = 1; }
  }
  KUS.forEach((k) => CIZ.push({ get y() { return k.d === 0 || k.d === 5 ? k.y : 1e8; }, ciz: (c, T) => { if (k.d !== 2) kusCiz(c, k, T); } }));
  CIZ.push({ y: -7e8, ciz: (c) => { if (!YEM || ATIS) return; const g = 10 - YEM.t; for (const q of KIR) if (g < q[2]) dk(c, q[0], q[1], 1, 1, "#f3dcae"); } });
  const evine = (k, i) => {   // yem bitince: kasabanın güvercinleri arabanın önüne döner, misafirler uçup gider
    if (k.d !== 5 && k.d !== 4) return;
    if (k.misafir) { k.d = 1; k.t = -i * .07; k.vx = (i % 2 ? 1 : -1) * 40; k.yon = k.vx < 0 ? -1 : 1; return; }
    const u = Math.hypot(k.hx - k.x, k.hy - k.y); k.sx = k.x; k.sy = k.y; k.tx = k.hx; k.ty = k.hy; k.sure = Math.max(.5, Math.min(1.6, u / 80)); k.yuk = Math.min(26, u * .35); k.son = 0; k.gel = 0; k.d = 4; k.t = -i * .12; if (Math.abs(k.hx - k.x) > 2) k.yon = k.hx < k.x ? -1 : 1;
  };
  function yemAt() {
    const yv = [[0, 1], [-1, 0], [1, 0], [0, -1]][P.yon] || [0, 1]; let hx = P.x, hy = P.y + 2;
    const uz = P.yon === 3 ? 48 : P.yon === 0 ? 30 : 40; for (const u of [uz, uz * .75, uz * .5]) { const x = P.x + yv[0] * u, y = P.y + yv[1] * u; if (GZ.yurunur(x, y)) { hx = x; hy = y; break; } }   // yukarı atış daha uzağa: kuşlar Tinko'nun başının arkasında kalmasın
    gevrek--; YEM = { x: hx, y: hy, t: 10 }; KIR.length = 0; for (let i = 0; i < 9; i++) KIR.push([Math.round(hx + (GZ.sacma(i, 31) % 19) - 9), Math.round(hy + (GZ.sacma(i, 47) % 9) - 4), 2 + i * .85]);
    ATIS = { t: 0, x0: P.x + yv[0] * 7, y0: P.y - 12, x1: hx, y1: hy }; hisirti(2400, 900, .12, .04); gor("yem");
    KUS.forEach((k, i) => {
      const a = i / KUS.length * 6.283 + .6; let tx = hx + Math.cos(a) * (10 + (i % 3) * 3), ty = hy + Math.sin(a) * (5 + (i % 2) * 2) + 1; if (GZ.deniz(tx, ty) || Math.hypot(tx - P.x, ty - P.y) < 15) { tx = hx + (i - 3) * 3; ty = hy + (i % 2); }
      const gizli = k.d === 1 || k.d === 2 || k.d === 3; if (gizli) { k.x = tx - k.yon * 46; k.y = ty - 64; }
      const u = Math.hypot(tx - k.x, ty - k.y); k.sx = k.x; k.sy = k.y; k.tx = tx; k.ty = ty; k.sure = gizli ? 1.2 : Math.max(.45, Math.min(1.7, u / 85)); k.yuk = gizli ? 0 : Math.min(28, u * .4); k.son = 5; k.gel = gizli ? 1 : 0; k.d = 4; k.t = -.4 - i * .13 - (k.misafir ? .8 : 0); if (Math.abs(tx - k.x) > 2) k.yon = tx < k.x ? -1 : 1;
    });
    sonra(() => { if (YEM) hisirti(900, 2600, .25, .035); }, 520);
  }
  NESNE.unshift({ id: "gevrek", x: AX + 13, y: AY + 7, r: 11, ry: 8, iy: -4, ad: "GEVREK AL", alan: [AX - 16, AY - 27, AX + 16, AY - 19], dur: [AX + 13, AY + 7], kosul: () => !gevrek && !GECEYARI, ne: () => {
    gevrek = 3; gevrekT = performance.now(); ses("pop"); const o = KISI.find((q) => q.id === "gevrekci"); if (o) sozSoyle(o, GOR.gevrek ? "Afiyet olsun." : "Benden olsun. Susamını güvercinlere at."); gor("gevrek"); } });
  NESNE.unshift({ id: "gevrek-birak", x: AX + 13, y: AY + 7, r: 11, ry: 8, iy: -4, ad: "GERİ BIRAK", alan: [AX - 16, AY - 27, AX + 16, AY - 19], dur: [AX + 13, AY + 7], kosul: () => gevrek > 0 && performance.now() - gevrekT > 1200, ne: () => {
    gevrek = 0; ses("pop"); const o = KISI.find((q) => q.id === "gevrekci"); if (o) sozSoyle(o, "Canın çekince yine gel."); } });
  NESNE.push({ id: "yem", get x() { return P.x; }, get y() { return P.y; }, r: 4, ry: 4, uzak: 400, sessiz: true, ad: "SUSAM AT", kosul: () => gevrek > 0 && !ATIS && !YEM && durT > .45 && performance.now() - gevrekT > 1200, ne: yemAt });   // yalnız durunca görünür; kuşlar yerken gizlenir
  GZ.yem = () => ({ gevrek, yem: YEM ? [YEM.x, YEM.y] : null, kus: KUS.map((k) => k.d) });
  GUN.push((dt) => {
    let urk = false;
    if (ATIS) { ATIS.t += dt / .32; if (ATIS.t >= 1) ATIS = null; }
    if (YEM) { YEM.t -= dt; if (YEM.t <= 0) { YEM = null; KUS.forEach(evine); } }
    for (const k of KUS) {
      k.t += dt;
      if (k.d === 0) { if (Math.hypot(P.x - k.x, P.y - k.y) < 27 || Math.hypot(G.x - k.x, G.y - k.y) < 20) urk = true; }
      else if (k.d === 5) { if (Math.hypot(P.x - k.x, P.y - k.y) < 12 || Math.hypot(G.x - k.x, G.y - k.y) < 18) urk = true; }
      else if (k.d === 1) { k.x += k.vx * dt; k.y -= (58 + (k.f % 9) * 6) * dt; if (k.t > 1.1) { k.d = 2; k.t = 0; } }
      else if (k.d === 2) { if (k.misafir || Math.hypot(P.x - k.hx, P.y - k.hy) < 62 || Math.hypot(G.x - k.hx, G.y - k.hy) < 40) k.t = 0; else if (k.t > 3.5 + k.f * .5) { k.d = 3; k.t = 0; k.yon = -k.yon; } }
      else if (k.d === 3) { const p = Math.min(1, k.t / 1.3), q = 1 - (1 - p) * (1 - p); k.x = k.hx - k.yon * 46 * (1 - q); k.y = k.hy - 64 * (1 - q); if (p >= 1) { k.d = 0; k.x = k.hx; k.y = k.hy; } }
      else if (k.d === 4) { const p = Math.max(0, Math.min(1, k.t / k.sure)), q = p * p * (3 - 2 * p); k.x = k.sx + (k.tx - k.sx) * q; k.y = k.sy + (k.ty - k.sy) * q - Math.sin(p * Math.PI) * k.yuk;
        if (p >= 1) { k.d = k.son; k.t = 0; k.x = k.tx; k.y = k.ty; k.gel = 0; if (k.son === 5) { if (!YEM) evine(k, 0); else if (Math.abs(YEM.x - k.x) > 1) k.yon = YEM.x < k.x ? -1 : 1; } } }
    }
    if (urk) { YEM = null; KUS.forEach((k, i) => { if (k.d === 0 || k.d === 3 || k.d === 5 || (k.d === 4 && !k.gel)) { k.d = 1; k.t = -i * .05; k.vx = (k.x < P.x ? -1 : 1) * (34 + i * 9); k.yon = k.vx < 0 ? -1 : 1; } else if (k.d === 4) { k.d = 2; k.t = 0; } }); hisirti(900, 2600, .3, .05); }
  });
  UST.push((c) => { if (!ATIS) return; for (let j = 0; j < 5; j++) { const p = Math.max(0, Math.min(1, ATIS.t * 1.25 - j * .06)); dk(c, Math.round(ATIS.x0 + (ATIS.x1 - ATIS.x0) * p + (j - 2) * 2 * p), Math.round(ATIS.y0 + (ATIS.y1 - ATIS.y0) * p - Math.sin(p * Math.PI) * 9 + (j % 2)), 1, 1, "#f3dcae"); } });

  // ---------- afiş panosu: Sinema'nın önünde durur, perdedeki videonun kapağını gösterir (her gece yenilenen vizyon verisi) ----------
  {
    const FX = 602, FY = 381, TY = FY - 45, AW = 40, AH = 22, kucuk = document.createElement("canvas"); kucuk.width = AW * 2; kucuk.height = AH * 2; let afisId = "", afisHazir = false, afisGor = oku("afis", "");
    const afisYukle = () => { const v = GZ.vizyon(); if (!v || v[0] === afisId) return; const id = afisId = v[0]; afisHazir = false; const im = new Image(); im.onload = () => { if (afisId !== id) return; try { const k = kucuk.getContext("2d"); k.imageSmoothingEnabled = true; k.imageSmoothingQuality = "high"; k.drawImage(im, 0, 0, kucuk.width, kucuk.height); afisHazir = true; } catch (e) {} }; im.src = "https://i.ytimg.com/vi/" + id + "/mqdefault.jpg"; };
    let afT = 9; GUN.push((dt) => { if ((afT += dt) > 5) { afT = 0; afisYukle(); } });
    GZ.engel([FX - 19, FY - 4, FX + 19, FY]);
    CIZ.push({ y: FY, ciz: (c, T) => {
      dk(c, FX - 21, FY - 1, 42, 2, "rgba(30,10,40,.3)"); dk(c, FX - 18, FY - 6, 4, 6, K0); dk(c, FX + 14, FY - 6, 4, 6, K0); dk(c, FX - 17, FY - 5, 2, 4, "#8a5a30"); dk(c, FX + 15, FY - 5, 2, 4, "#8a5a30");
      dk(c, FX - 23, TY, 46, 41, K0); dk(c, FX - 22, TY + 1, 44, 39, "#e8a23c"); dk(c, FX - 22, TY + 1, 44, 1, "#ffd27a"); dk(c, FX - 22, TY + 39, 44, 1, "#b8742a");
      dk(c, FX - 21, TY + 2, 42, 10, KREM); c.font = "10px Jersey, monospace"; c.textBaseline = "top"; c.fillStyle = "#c81e1a"; c.fillText("VİZYONDA", Math.round(FX - c.measureText("VİZYONDA").width / 2), TY + 2);
      dk(c, FX - 21, TY + 12, 42, AH + 2, K0);
      if (afisHazir) c.drawImage(kucuk, FX - 20, TY + 13, AW, AH); else { dk(c, FX - 20, TY + 13, AW, AH, "#1b1035"); dk(c, FX - 3, TY + 19, 2, 10, KIRMIZI); dk(c, FX - 1, TY + 21, 2, 6, KIRMIZI); dk(c, FX + 1, TY + 23, 2, 2, KIRMIZI); }
      for (let k = 0; k < 7; k++) dk(c, FX - 19 + k * 6, TY + 37, 2, 2, !GZ.az() && (Math.floor(T * 2.2) + k) % 3 === 0 ? "#fffbe0" : "#ffe27a");
      if (afisId && afisGor !== afisId) { dk(c, FX - 26, TY - 9, 21, 11, K0); dk(c, FX - 25, TY - 8, 19, 9, SARI); c.fillStyle = K0; c.fillText("YENİ", FX - 24, TY - 8); }
    } });
    NESNE.push({ id: "afis", x: FX, y: FY + 6, r: 19, ry: 8, iy: -4, ad: "AFİŞ", alan: [FX - 23, TY, FX + 23, FY], dur: [FX, FY + 6], ne: () => {
      const v = GZ.vizyon(); if (!v) return; afisGor = v[0]; yaz("afis", v[0]); BU.afis = 1;
      kartAc(`<small>SİNEMADA ŞİMDİ</small><img class="sk-afis" alt="" width="320" height="180"><p class="sk-ad"></p><a class="sk-d" target="_blank" rel="noopener">YouTube'da izle</a><button data-sk>Kapat</button>`);
      kagit.querySelector("img").src = "https://i.ytimg.com/vi/" + v[0] + "/mqdefault.jpg"; kagit.querySelector(".sk-ad").textContent = v[1];
      const a = kagit.querySelector("a.sk-d"); a.href = "https://youtu.be/" + v[0]; a.addEventListener("click", () => sonra(kartKapat, 60)); GZ.kilitA = () => { a.click(); kartKapat(); };
    } });
    GZ.afis = () => ({ id: afisId, hazir: afisHazir, yeni: !!afisId && afisGor !== afisId });
  }

  // ---------- askılık: Dükkan'ın önünde; Tinko'nun aksesuarları buradan da seçilir ----------
  {
    const RX = 240, RY = 357, MOR = "#8B5CF6";
    GZ.engel([RX - 5, RY - 3, RX + 6, RY]);
    CIZ.push({ y: RY, ciz: (c) => {
      dk(c, RX - 7, RY - 1, 15, 2, "rgba(30,10,40,.3)"); dk(c, RX - 5, RY - 3, 11, 3, K0); dk(c, RX - 4, RY - 2, 9, 1, "#b9722e"); dk(c, RX - 1, RY - 28, 3, 26, K0); dk(c, RX, RY - 27, 1, 25, "#b9722e");
      dk(c, RX - 9, RY - 25, 19, 3, K0); dk(c, RX - 8, RY - 24, 17, 1, "#d8a05a");
      dk(c, RX - 10, RY - 23, 4, 12, K0); dk(c, RX - 9, RY - 23, 2, 11, SARI); dk(c, RX - 9, RY - 19, 2, 1, "#d6c800"); dk(c, RX - 9, RY - 14, 2, 1, "#d6c800");   // atkı
      dk(c, RX + 3, RY - 23, 8, 11, K0); dk(c, RX + 4, RY - 22, 6, 9, "#3B82F6"); dk(c, RX + 4, RY - 22, 6, 1, "#7fb0ff"); dk(c, RX + 4, RY - 19, 6, 1, K0); dk(c, RX + 5, RY - 17, 4, 2, "#2456b8");   // sırt çantası
      dk(c, RX - 4, RY - 32, 9, 2, K0); dk(c, RX - 3, RY - 31, 7, 1, MOR); dk(c, RX - 6, RY - 31, 3, 5, K0); dk(c, RX - 5, RY - 30, 1, 3, MOR); dk(c, RX + 4, RY - 31, 3, 5, K0); dk(c, RX + 5, RY - 30, 1, 3, MOR);   // kulaklık
    } });
    NESNE.push({ id: "askilik", x: RX, y: RY + 5, r: 12, ry: 7, iy: -8, ad: "GİYDİR", alan: [RX - 10, RY - 33, RX + 12, RY + 1], dur: [RX, RY + 5], ne: () => GZ.aksAc() });
  }

  // ---------- vapurda martılar: elinde gevrekle binersen peşine takılırlar; atılan parçayı havada kaparlar; üç parça atılınca gevrek biter, martılar dağılır ----------
  // martı durumu d: 0 yok, 1 vapurun peşinde, 2 parçaya dalıyor, 3 uzaklaşıyor
  const MARTI = [0, 1, 2, 3].map((i) => ({ x: 0, y: 0, f: i * 1.9, d: 0, t: 0, yon: 1 })), PARCA = []; let mAcik = false, mBek = 0, mKap = 0;
  const vTinko = () => [VB[0] + V.ox + 74, VB[1] + V.oy + 19], vGeri = () => (V.t > 7.5 ? 1 : -1);   // geminin arkası: giderken sol, dönerken sağ
  function martiCiz(c, x, y, k, sg, alfa) {   // yandan uçan martı: gövde, baş, turuncu gaga; kanat bir yukarıda bir aşağıda
    const r = (dx, dy, w, h, rk) => dk(c, sg ? x + dx : x - dx - w, y + dy, w, h, rk), GR = "#8f93b0";
    c.globalAlpha = .2 * alfa; dk(c, x - 4, y + 15, 9, 1, "#0a1030"); c.globalAlpha = alfa;
    r(-7, -1, 4, 4, K0); r(-5, -1, 10, 5, K0); r(3, -2, 5, 5, K0); r(7, 0, 3, 3, K0); if (k) { r(-3, -5, 6, 5, K0); r(-5, -7, 5, 4, K0); } else { r(-3, 3, 6, 4, K0); r(-5, 5, 5, 4, K0); }
    r(-6, 0, 2, 2, GR); r(-4, 0, 8, 3, "#fff"); r(-3, 2, 6, 1, "#d8dce8"); r(4, -1, 3, 3, "#fff"); r(5, 0, 1, 1, K0); r(7, 1, 2, 1, "#F59E0B");
    if (k) { r(-2, -4, 4, 4, "#fff"); r(-4, -6, 3, 2, GR); r(-2, -4, 1, 1, GR); } else { r(-2, 3, 4, 3, "#e9ecf5"); r(-4, 6, 3, 2, GR); }
    c.globalAlpha = 1; }
  function martiBasla() { mAcik = false; mKap = 0; PARCA.length = 0; if (!gevrek) return; GZ.kilitA = GZ.kilitTik = martiAt; }
  function martiAt() {
    if (gevrek <= 0 || mBek > 0 || V.t < 1.6 || V.t > 13) return; mBek = .6; gevrek--; const [tx, ty] = vTinko(), g = vGeri();
    const pr = { t: 0, x0: tx + g * 5, y0: ty - 15, x1: tx + g * (20 + (PARCA.length % 3) * 8), y1: ty - 45, kus: null }; PARCA.push(pr); hisirti(2200, 1200, .08, .03);
    const m = MARTI.filter((q) => q.d === 1).sort((a, b) => Math.hypot(a.x - pr.x1, a.y - pr.y1) - Math.hypot(b.x - pr.x1, b.y - pr.y1))[0]; if (m) { m.d = 2; m.t = 0; m.sx = m.x; m.sy = m.y; m.pr = pr; pr.kus = m; }
  }
  GUN.push((dt, T) => {
    if (mBek > 0) mBek -= dt;
    const yolda = V.t >= 0 && (gevrek > 0 || PARCA.length > 0);   // son parça kapılmadan dağılmazlar
    if (yolda && !mAcik && V.t > 1.2 && V.t < 12.6) { mAcik = true; const [tx, ty] = vTinko(); MARTI.forEach((m, i) => { m.d = 1; m.t = 0; m.x = tx - 150 + i * 70; m.y = ty - 150 - i * 12; }); sonra(() => { if (mAcik) ses("marti"); }, 700); }
    if (mAcik && (!yolda || V.t > 12.9)) { mAcik = false; MARTI.forEach((m, i) => { if (m.d) { m.d = 3; m.t = -i * .1; m.vx = (i % 2 ? 1 : -1) * (30 + i * 8); } }); }
    const [tx, ty] = V.t >= 0 ? vTinko() : [0, 0], g = vGeri();
    MARTI.forEach((m, i) => {
      if (!m.d) return; m.t += dt;
      if (m.d === 1) { const hx = tx + g * (i * 13 - 16) + Math.sin(T * 1.1 + m.f) * 4, hy = ty - 40 - (i % 2) * 11 + Math.sin(T * 1.7 + m.f * 2) * 3, k = Math.min(1, dt * (m.t < 1.4 ? 2.6 : 5.5)); if (Math.abs(hx - m.x) > 1.5) m.yon = hx > m.x ? 1 : -1; else m.yon = -g; m.x += (hx - m.x) * k; m.y += (hy - m.y) * k; }
      else if (m.d === 2) { const p = Math.min(1, m.t / .5), q = p * p * (3 - 2 * p); m.x = m.sx + (m.pr.x1 - m.sx) * q; m.y = m.sy + (m.pr.y1 - 2 - m.sy) * q; m.yon = m.pr.x1 > m.sx ? 1 : -1; }
      else if (m.d === 3 && m.t > 0) { m.x += m.vx * dt; m.y -= 62 * dt; m.yon = m.vx > 0 ? 1 : -1; if (m.t > 1.3) m.d = 0; }
    });
    for (let i = PARCA.length - 1; i >= 0; i--) { const pr = PARCA[i]; pr.t += dt / .52;
      if (pr.kus) { if (pr.t >= 1) { PARCA.splice(i, 1); if (pr.kus.d === 2) { pr.kus.d = 1; pr.kus.t = 0; } mKap++; ses("kap"); gor("marti"); } }
      else if (pr.t >= 2.2) { PARCA.splice(i, 1); hisirti(1400, 500, .12, .03); } }   // kapan olmadıysa denize düşer
  });
  UST.push((c, T) => {
    if (V.t >= 0 && gevrek > 0) { const [tx, ty] = vTinko(), yn = V.t > 7.5 && V.t < 13.4 ? 1 : 2, zp = V.t < .35 ? Math.round(Math.sin(V.t / .35 * Math.PI) * 5) : 0, oy = V.ox || V.oy ? Math.round(Math.sin(T * 2.4) * .8) : 0; gevrekCiz(c, Math.round(tx) + (yn === 1 ? -11 : 7), Math.round(ty) - 12 - zp + oy, gevrek);
      if (mAcik && mKap < 2 && V.t > 2.4 && V.t < 12.6) GZ.ipucuCiz(c, Math.round(tx), Math.round(ty) - 67 - Math.floor(T * 2.5) % 2, (GZ.kollu() ? "A" : GZ.kaba ? "DOKUN" : "E") + " · GEVREK AT"); }
    for (const pr of PARCA) { const p = Math.min(1, pr.t), x = Math.round(pr.x0 + (pr.x1 - pr.x0) * p), y = Math.round(pr.t <= 1 ? pr.y0 + (pr.y1 - pr.y0) * (1 - (1 - p) * (1 - p)) : pr.y1 + (pr.t - 1) * (pr.t - 1) * 46); dk(c, x - 1, y - 1, 4, 4, K0); dk(c, x, y, 2, 2, "#b9722e"); dk(c, x, y, 1, 1, "#f3dcae"); }
    MARTI.forEach((m) => { if (!m.d || (m.d === 3 && m.t < 0)) return; martiCiz(c, Math.round(m.x), Math.round(m.y), !GZ.az() && Math.floor(T * 5 + m.f) % 2, m.yon > 0, m.d === 3 ? Math.max(0, 1 - m.t / 1.3) : Math.min(1, m.t / .6)); });
  });
  GZ.marti = () => ({ acik: mAcik, kus: MARTI.map((m) => m.d), parca: PARCA.length, kap: mKap });

  // ---------- Tinko boşta: kıyıdaysa denize döner, elinde gevrek varsa bir ısırık alır (motor: bosHal) ----------
  GZ.bosSu = () => (P.y > 396 || (P.x < 124 && P.y < 215) ? 0 : P.x < 150 && P.y > 225 ? 1 : -1);
  GZ.bosIsir = () => gevrek > 0 && !ATIS && !balik;



  // ---------- körfez: iki martı ve uzakta bir yelkenli ----------
  CIZ.push({ y: -9e8, ciz: (c, T) => {
    const p = ((T * .0042) % 2), q = p > 1 ? 2 - p : p, bx = Math.round(150 + q * 590), by = 484 + (GZ.az() ? 0 : Math.round(Math.sin(T * 1.3) * 1)), sg = p <= 1 ? 1 : -1;
    dk(c, bx - 8, by + 4, 17, 1, "rgba(255,255,255,.35)"); dk(c, bx - 9, by, 18, 4, K0); dk(c, bx - 8, by, 16, 2, KREM); dk(c, bx - 7, by + 2, 14, 1, "#2f8f86"); dk(c, bx, by - 17, 1, 17, K0);
    for (let k = 0; k < 13; k++) dk(c, sg > 0 ? bx + 1 : bx - 1 - Math.ceil(k * .7), by - 16 + k, Math.ceil(k * .7) + 1, 1, k % 4 === 3 ? "#e4d9c8" : "#fff"); dk(c, bx - sg * 5, by - 3, 2, 3, K0);
  } });
  UST.push((c, T) => {
    for (let i = 0; i < 2; i++) { const a = T * (i ? .21 : .17) + i * 2.4, x = Math.round(i ? 62 + Math.sin(a) * 58 : 430 + Math.sin(a) * 300), y = Math.round(i ? 262 + Math.sin(a * 2) * 22 : 474 + Math.cos(a * 2) * 16), k = !GZ.az() && Math.floor(T * 3 + i) % 2;
      c.globalAlpha = .18; dk(c, x - 3, y + 12, 7, 1, "#0a1030"); c.globalAlpha = 1; dk(c, x - 5, y + (k ? 0 : 2), 4, 1, "#fff"); dk(c, x + 2, y + (k ? 0 : 2), 4, 1, "#fff"); dk(c, x - 2, y + 1, 5, 1, "#fff"); dk(c, x - 1, y + 2, 3, 1, "#d8dce8"); dk(c, (Math.cos(a) > 0 ? x + 3 : x - 3), y + 1, 1, 1, "#F59E0B"); }
  });

  // ---------- yağmurlu gün: damlalar, su birikintileri, hafif uğultu ----------
  if (YAGMUR) {
    const BIR = [[226, 232, 11], [352, 262, 8], [585, 232, 10], [300, 392, 9], [560, 388, 12], [182, 296, 8], [690, 392, 8]], DAMLA = "rgba(220,234,255,.62)"; let ugT = 9;
    CIZ.push({ y: -8e8, ciz: (c, T) => { for (let i = 0; i < BIR.length; i++) { const [x, y, w] = BIR[i]; dk(c, x - w, y, w * 2, 4, "rgba(40,56,128,.46)"); dk(c, x - w + 2, y - 1, w * 2 - 4, 1, "rgba(40,56,128,.46)"); dk(c, x - w + 2, y + 4, w * 2 - 4, 1, "rgba(40,56,128,.46)"); dk(c, x - w + 3, y, Math.round(w * .7), 1, "rgba(255,255,255,.34)"); dk(c, x + 1, y + 2, Math.round(w * .5), 1, "rgba(255,214,150,.3)");
      if (!GZ.az()) { const p = (T * .9 + i * .31) % 1, r = 1 + Math.round(p * (w - 3)), hx = x + ((GZ.sacma(i, Math.floor(T * .9 + i * .31)) % 7) - 3); c.globalAlpha = .5 * (1 - p); dk(c, hx - r, y + 1, 2, 1, "#fff"); dk(c, hx + r - 1, y + 1, 2, 1, "#fff"); c.globalAlpha = 1; } } } });
    UST.unshift((c, T) => {
      const k = GZ.kam(), az = GZ.az(), W = k[2] + 30, H = k[3] + 20, n = Math.round(k[2] * k[3] / (az ? 2400 : 640));
      c.fillStyle = NOIR.acik ? "rgba(12,10,20,.2)" : "rgba(30,36,92,.3)"; c.fillRect(k[0], k[1], k[2], k[3]); c.fillStyle = DAMLA;
      for (let i = 0; i < n; i++) { const q = GZ.sacma(i, 11), q2 = GZ.sacma(i, 23), x = k[0] + Math.round((((q * 13.7 - T * 38) % W) + W) % W) - 15, y = k[1] + Math.round((q2 * 7.3 + T * (250 + (q % 90))) % H) - 10; c.fillRect(x, y, 1, 3); c.fillRect(x - 1, y + 3, 1, 3); }
      if (!az) for (let j = 0; j < 18; j++) { const f = Math.floor(T * 6 + j * .37), x = k[0] + Math.round(GZ.sacma(j, f) / 1000 * k[2]), y = k[1] + Math.round(GZ.sacma(f, j + 40) / 1000 * k[3]); if (GZ.deniz(x, y)) dk(c, x - 2, y, 5, 1, "rgba(255,255,255,.32)"); else { dk(c, x - 1, y, 3, 1, "rgba(230,240,255,.45)"); dk(c, x, y - 1, 1, 1, "rgba(230,240,255,.45)"); } }
    });
    // tur 32: yağmurda izler. Birikintiye basınca su sıçrar; sonraki birkaç adım ıslak iz bırakır, iz üç saniyede silinir
    const IZL = [], SIC = []; let izKalan = 0, izFaz = -1;
    const birikinti = (x, y) => BIR.some(([bx, by, w]) => Math.abs(x - bx) < w + 1 && y > by - 3 && y < by + 7);
    const sicrat = (x, y, n) => { for (let k = 0; k < n; k++) SIC.push({ x, y, vx: (k - (n - 1) / 2) * 9 + (Math.random() - .5) * 5, vy: -24 - Math.random() * 14, t: 0 }); };
    GUN.push((dt) => {
      for (let i = IZL.length - 1; i >= 0; i--) if ((IZL[i].t += dt) > 3) IZL.splice(i, 1);
      for (let i = SIC.length - 1; i >= 0; i--) if ((SIC[i].t += dt) > .44) SIC.splice(i, 1);
      for (const o of KISI) if (o.yol && o.yuru && birikinti(o.x, o.y) && Math.floor(o.faz) !== o.izFaz) { o.izFaz = Math.floor(o.faz); if (o.izFaz % 2) sicrat(o.x, o.y, 3); }
      if (!P.yuru || GZ.az()) return; const f = Math.floor(P.faz); if (f === izFaz) return; izFaz = f; if (!(f % 2)) return;   // her adımda bir kez
      if (birikinti(P.x, P.y)) { izKalan = 7; sicrat(P.x, P.y, 5); }
      else if (GZ.kayta()) izKalan = 0;
      else if (izKalan > 0) { izKalan--; const yan = P.yon === 1 || P.yon === 2, k = (f >> 1) % 2 ? 2 : -2; IZL.push({ x: P.x + (yan ? 0 : k), y: P.y + (yan ? k * .5 - 1 : 0), yan, t: 0, g: (izKalan + 2) / 8 }); }
    });
    CIZ.push({ y: -7.9e8, ciz: (c) => { for (const z of IZL) { c.globalAlpha = .5 * z.g * Math.max(0, 1 - z.t / 3); dk(c, Math.round(z.x) - (z.yan ? 2 : 1), Math.round(z.y) - 1, z.yan ? 4 : 2, z.yan ? 2 : 3, "#141c58"); dk(c, Math.round(z.x) - (z.yan ? 2 : 1), Math.round(z.y) - 1, z.yan ? 2 : 1, 1, "#c4d2ff"); } c.globalAlpha = 1; } });
    CIZ.push({ get y() { return P.y + .4; }, ciz: (c) => { for (const q of SIC) { const x = Math.round(q.x + q.vx * q.t), y = Math.round(q.y - 1 + q.vy * q.t + 120 * q.t * q.t); c.globalAlpha = .9 * (1 - q.t / .44); dk(c, x, y, 2, 2, "#e6f0ff"); const h = q.t / .44; dk(c, Math.round(q.x - 3 - h * 5), Math.round(q.y), 2, 1, "#fff"); dk(c, Math.round(q.x + 2 + h * 5), Math.round(q.y), 2, 1, "#fff"); } c.globalAlpha = 1; } });
    GZ.izler = () => [IZL.length, SIC.length, izKalan];
    GZ.pUst = (c) => semsiye(c, Math.round(P.x) - 8, Math.round(P.y) - 23 + (P.yuru ? -1 : 0), KREM, KIRMIZI);
    GUN.push((dt) => { if ((ugT += dt) < .8) return; ugT = 0; GZ.ugultu(!GZ.oyun); if (!GOR.yagmur) { gor("yagmur"); bildir("Bugün kasabada yağmur var. Şemsiyeler çıkmış."); } });
  }

  // ---------- kırmızı noir: yedi sayfa, Depo'nun sekiz odası ve Parkur'un üç bölümü bitince açılan gizli görünüm. Yerleşim aynı, yalnız renk ve ışık değişir ----------
  // Görseller (noir_yap.cjs) yalnız açan kişiye iner. Seçim cihazda durur: tinko-noir yok = daha açılmadı, 1 = noir, 0 = renkli. Defterden değiştirilir.
  function noirVar() { return NOIR.sec !== null; }
  function noirSatir() { return noirVar() ? "" : `<em class="sk-gizli">Hepsi bitince kasabanın gizli hali açılır: sayfalar ${bulunan.length}/7 · Depo ${Math.min(8, depoN())}/8 · Parkur ${Math.min(3, parkurN())}/3</em>`; }
  function odulSatir() { const k = [!GZ.odul("parkur") && "Parkur'un sonunda kaykay", !GZ.odul("depo") && "Depo'nun sonunda havai fişek"].filter(Boolean); return k.length ? `<em class="sk-gizli">${k.join(", ")} var.</em>` : ""; }
  function noirYukle() {
    if (!NOIR.soz) { NOIR.soz = Promise.all(["noir", "noir_su", "noir_carp", "noir_isik"].map((ad) => new Promise((ok, no) => { const m = new Image(); m.onload = () => ok(m); m.onerror = no; m.src = "gorsel/" + ad + ".webp"; }))).then((g) => (NOIR.g = g)); NOIR.soz.catch(() => { NOIR.soz = null; }); }
    return NOIR.soz;
  }
  function noirKoy(ac) { NOIR.acik = ac; GZ.harita = ac ? NOIR.g[0] : null; D.classList.toggle("noir", ac); }
  function noirSec(ac, ilk) {   // ışıklar söner, kasaba öbür haliyle geri gelir
    NOIR.sec = ac ? 1 : 0; yaz("noir", NOIR.sec); if (ilk) NOIR.yeni = 1;
    const gec = () => { if (NOIR.acik === !!NOIR.sec) return; if (GZ.az() || !GZ.gezi()) { noirKoy(!!NOIR.sec); if (ilk) bildir("Eski haline defterden dönebilirsin."); return; } NOIR.t = 0; NOIR.ilk = ilk; ses("kapat"); nota(110, 55, .5, "triangle", .07); };
    if (!ac) return gec(); noirYukle().then(gec, () => bildir("Noir görünümü yüklenemedi. Bağlantına bakıp defterden tekrar dene."));
  }
  let noirBek = 0;
  GUN.push((dt) => {
    if (NOIR.t >= 0) { NOIR.t += dt; if (NOIR.t > .62 && NOIR.acik !== !!NOIR.sec) { noirKoy(!!NOIR.sec); [196, 294, 392].forEach((f, q) => nota(f, f, .3, "triangle", .05, .25 + q * .12)); }
      if (NOIR.t > 1.7) { NOIR.t = -1; if (NOIR.ilk) { NOIR.ilk = false; bildir("Eski haline defterden dönebilirsin."); } } }
    if (noirVar() || !kart.hidden || ogr || SOZ.k || V.t >= 0 || GZ.kilit || gDurum || FS || odulSira() || !["sayfa", "depo", "parkur"].every(GZ.odul)) { noirBek = 0; return; }
    if (!noirBek) noirYukle().catch(() => {}); if ((noirBek += dt) < 2.4) return; noirBek = 0; ses("dogru");
    kartAc(`<small>HEPSİ TAMAM</small><p>Yedi sayfa, sekiz oda, üç bölüm. Kasabanın bir de gizli hali var, o da artık senin.</p>${noktalar(-1)}<button data-sk>Işıkları kıs</button>`); NOIR.kart = true;
  });
  const nTuval = document.createElement("canvas"), nc = nTuval.getContext("2d");
  UST.unshift((c) => {
    if (!NOIR.acik) return; const k = GZ.kam(), w = k[2], h = k[3]; if (nTuval.width !== w || nTuval.height !== h) { nTuval.width = w; nTuval.height = h; }
    nc.globalCompositeOperation = "source-over"; nc.fillStyle = "#0c0a12"; nc.fillRect(0, 0, w, h); nc.drawImage(NOIR.g[2], -k[0], -k[1]);
    const x = Math.round(P.x) - k[0], y = Math.round(P.y) - 11 - k[1], r = nc.createRadialGradient(x, y, 11, x, y, 40); r.addColorStop(0, "rgba(255,246,230,1)"); r.addColorStop(.28, "rgba(255,240,220,.42)"); r.addColorStop(1, "rgba(255,240,220,0)");   // Tinko kendi ışığını taşır: rengi sönmez, nerede olduğu hep belli
    nc.globalCompositeOperation = "lighter"; nc.fillStyle = r; nc.fillRect(x - 40, y - 40, 80, 80);
    c.globalCompositeOperation = "multiply"; c.drawImage(nTuval, k[0], k[1]); c.globalCompositeOperation = "lighter"; c.drawImage(NOIR.g[3], 0, 0); c.globalCompositeOperation = "source-over"; GZ.tabelalar(c);
  });
  sonra(() => UST.push((c) => { if (NOIR.t < 0) return; const t = NOIR.t, a = t < .5 ? t / .5 : t < .8 ? 1 : Math.max(0, 1 - (t - .8) / .9), k = GZ.kam(); c.globalAlpha = Math.round(a * 12) / 12; dk(c, k[0], k[1], k[2], k[3], "#08060c"); c.globalAlpha = 1; }), 0);   // en son eklenir: ünlemler de kararır
  GZ.noir = () => ({ sec: NOIR.sec, acik: NOIR.acik, t: NOIR.t });
  if (NOIR.sec === 1) noirYukle().then(() => { if (NOIR.sec === 1) noirKoy(true); }, () => {});

  // ---------- havai fişek (Sandık Deposu'nun ödülü): rıhtımdaki sandıktan istediğin zaman ateşlenir ----------
  const FKX = 566, FKY = 414; let fisekVar = false, FS = null, odulKart = null, odulT = 0, odulAra = 0;
  // son patlama: Tinko'nun kendisi (w yüz, k kaş, göz ve ağız, r kapüşon, i ip)
  const YUZ = ["...wwwwww...", "..wwwwwwww..", ".wwwwwwwwww.", ".wkkwwwwkkw.", ".wwkkwwkkww.", ".wwkkwwkkww.", ".wwwwwwwwww.", ".wwwwwwwwkw.", ".wwwkkkkkww.", "..wwwwwwww..", "..rrrrrrrr..", ".rrrirrirrr.", "rrrrirrirrrr", "rrrrrrrrrrrr"].flatMap((s, y) => [...s].map((h, x) => [x, y, h]).filter((q) => q[2] !== "."));
  const FRENK = ["#F21817", "#FBFF0A", "#ffffff", "#8B5CF6", "#F59E0B"], FNOIR = ["#F21817", "#ffffff"];
  function sandikF(c, x, y) {
    dk(c, x - 11, y, 23, 2, "rgba(30,10,40,.28)"); [[-7, 5, KIRMIZI], [-2, 8, SARI], [3, 6, "#fff"]].forEach(([dx, h, r]) => { dk(c, x + dx - 1, y - 11 - h, 5, h + 2, KOYU); dk(c, x + dx, y - 10 - h, 3, h, r); dk(c, x + dx + 1, y - 13 - h, 1, 3, KOYU); });
    dk(c, x - 11, y - 12, 22, 13, KOYU); dk(c, x - 10, y - 11, 20, 11, "#c8924f"); dk(c, x - 10, y - 11, 20, 2, "#e2b272"); dk(c, x - 10, y - 6, 20, 1, "#8a5a30"); dk(c, x - 4, y - 9, 8, 6, KIRMIZI); dk(c, x - 1, y - 8, 2, 3, "#fff"); dk(c, x - 1, y - 4, 2, 1, "#fff");
  }
  CIZ.push({ y: FKY, ciz: (c) => { if (fisekVar) sandikF(c, FKX, FKY); } });
  NESNE.push({ id: "fisek", x: FKX, y: FKY - 12, r: 15, ry: 8, iy: -9, ad: "ATEŞLE", alan: [FKX - 12, FKY - 22, FKX + 12, FKY + 2], dur: [FKX, FKY - 13], kosul: () => fisekVar && !FS, ne: () => fisekAt() });
  function patla(r) {   // tek patlama: üç halka açılır, yer çekimiyle süzülür
    const l = []; [[1, .5, r.r1], [.68, .34, r.r2], [.34, .18, r.r1]].forEach(([u, yo, rk], h) => { const n = Math.round(r.n * yo * 2); for (let i = 0; i < n; i++) { const a = (i + h * .5) / n * 6.283; l.push([Math.cos(a) * u * r.R, Math.sin(a) * u * r.R, rk]); } }); return l;
  }
  function fisekAt() {
    if (FS) return; gor("fisek"); const az = GZ.az(), renk = NOIR.acik ? FNOIR : FRENK, n = az ? 3 : 13; FS = { t: 0, sure: az ? 5.2 : 10, l: [] };
    for (let i = 0; i < n; i++) FS.l.push({ b: i * (az ? 1 : .44), fx: (i * .37 + .16 + Math.random() * .1) % .74 + .13, fy: .2 + ((i * 7) % 5) * .065, R: 40 + (i % 3) * 11, n: 26 + (i % 3) * 5, r1: renk[i % renk.length], r2: renk[(i + 1) % renk.length] });
    if (!az) FS.l.push({ b: 6.5, fx: .5, fy: .31, son: true, r1: "#ffffff", r2: KIRMIZI });   // son patlama Tinko'nun yüzü
    hisirti(3000, 1500, .4, .03);
  }
  GUN.push((dt) => {
    if (!FS) return; FS.t += dt;
    for (const r of FS.l) { const t = FS.t - r.b; if (t < 0) continue;
      if (!r.cik) { r.cik = 1; const k = GZ.kam(); r.x = Math.round(k[0] + k[2] * r.fx); r.y = Math.round(k[1] + k[3] * r.fy); const gor2 = FKX > k[0] && FKX < k[0] + k[2] && FKY < k[1] + k[3] + 10; r.x0 = gor2 ? FKX - 4 + (r.R || 0) % 9 : r.x + (r.fx < .5 ? -14 : 14); r.y0 = gor2 ? FKY - 16 : k[1] + k[3]; nota(520, 1250, .5, "sine", .014); }
      if (!r.pat && t > .72) { r.pat = 1; r.l = r.son ? YUZ.map((q) => [(q[0] - 5.5) * 6, (q[1] - 6.5) * 6, q[2] === "r" ? KIRMIZI : q[2] === "k" ? "#120a1e" : "#fff"]) : patla(r); hisirti(700, 110, .42, .06); nota(92, 44, .32, "triangle", .07); if (r.son) [523, 659, 784, 1047].forEach((f, q) => nota(f, f, .24, "triangle", .05, .1 + q * .1)); } }
    if (FS.t > FS.sure) FS = null;
  });
  UST.push((c) => {
    if (!FS) return; const k = GZ.kam(), t0 = FS.t, kr = Math.min(1, t0 / .5, (FS.sure - t0) / .9); c.globalAlpha = Math.max(0, kr) * (NOIR.acik ? .3 : .74); dk(c, k[0], k[1], k[2], k[3], "#0a0818"); c.globalAlpha = 1;
    for (const r of FS.l) { const t = t0 - r.b; if (t < 0 || !r.cik) continue;
      if (!r.pat) { const p = Math.min(1, t / .72), q = 1 - (1 - p) * (1 - p), x = Math.round(r.x0 + (r.x - r.x0) * p), y = Math.round(r.y0 + (r.y - r.y0) * q); dk(c, x, y, 2, 3, "#fff"); for (let j = 1; j < 5; j++) { c.globalAlpha = .7 - j * .15; dk(c, x + (j % 2), y + j * 4, 1, 3, SARI); } c.globalAlpha = 1; continue; }
      const s = r.son ? 2.7 : 1.7, u = (t - .72) / s; if (u >= 1) continue; const ac = 1 - Math.pow(1 - Math.min(1, u * (r.son ? 2.6 : 1.8)), 3), dus = r.son ? u * u * 8 : u * u * 22, al = u < .6 ? 1 : Math.max(0, 1 - (u - .6) / .4);
      if (u < .3 && !GZ.az()) { c.globalCompositeOperation = "lighter"; const g = 1 - u / .3; c.globalAlpha = .06 * g; dk(c, k[0], k[1], k[2], k[3], r.r1); c.fillStyle = r.r1; for (const [h, q] of [[78, .08], [50, .12], [24, .3]]) { c.globalAlpha = q * g; c.beginPath(); c.arc(r.x, r.y, h, 0, 7); c.fill(); } c.globalCompositeOperation = "source-over"; }
      r.l.forEach(([dx, dy, rk], i) => { const x = r.x + dx * ac, y = r.y + dy * ac + dus, b = r.son ? 5 : u < .3 ? 3 : u < .7 ? 2 : 1; if (al < 1 && (i + Math.floor(t * 14)) % 3 === 0) return; c.globalAlpha = al; dk(c, Math.round(x), Math.round(y), b, b, rk); if (!r.son && u < .8) for (let j = 1; j < 4; j++) { const z = 1 - j * .09; c.globalAlpha = al * (.75 - j * .19); dk(c, Math.round(r.x + dx * ac * z), Math.round(r.y + dy * ac * z + dus * (1 - j * .16)), j < 3 ? 2 : 1, j < 3 ? 2 : 1, rk); } }); c.globalAlpha = 1; }
  });

  // ---------- oyun ödülü: kasabaya dönünce kart çıkar, ödül hemen denenir. Eskiden bitirmiş olanlar da ilk girişte alır ----------
  const HDY = { parkur: ["İSKELE PARKURU TAMAM", "Kaykay artık senin. Kasabada yaya dolaşmak bitti.", "Bin", "Çıkarıp takmak için Dükkan'ın yanındaki askılığa uğra.", () => { GZ.aksTak("kaykay", true); ses("zipla"); }], depo: ["SANDIK DEPOSU TAMAM", "Son sandıktan havai fişek çıktı. Rıhtımda, istediğin zaman ateşle.", "Ateşle", "Sandık rıhtımda, balıkçının yanında duruyor.", () => fisekAt()] };
  function odulSira() { return ["parkur", "depo"].find((a) => !GOR["hdy-" + a] && GZ.odul(a)); }
  function odulKabul() { const a = odulKart; if (!a) return; kartKapat(); sonra(HDY[a][4], 220); }
  function odulAc(a) {
    const h = HDY[a]; odulKart = a; gor("hdy-" + a); [523, 659, 784, 1047].forEach((f, k) => nota(f, f, .24, "triangle", .06, k * .1));
    kartAc(`<small>${h[0]}</small><canvas class="aks-on sk-odul" width="96" height="48"></canvas><p>${h[1]}</p><em>${h[3]} Dükkan'da bir de profil resmi açıldı.</em><button data-odul>${h[2]}</button><button data-sk>Sonra</button>`); GZ.kilitA = odulKabul;
    const cv = kagit.querySelector("canvas"), c = cv.getContext("2d"), t0 = performance.now(); c.imageSmoothingEnabled = false;
    const kare = () => { if (kart.hidden || !cv.isConnected) return; const t = GZ.az() ? .9 : (performance.now() - t0) / 1000;
      if (a === "parkur") { dk(c, 0, 0, 96, 48, "#3a2a5a"); dk(c, 0, 34, 96, 14, "#b87a63"); for (let i = 0; i < 9; i++) { const x = Math.round((((i * 14 - t * 58) % 126) + 126) % 126) - 15; dk(c, x, 38, 1, 4, "#8f5a4c"); dk(c, x + 7, 42, 1, 6, "#8f5a4c"); } dk(c, 0, 41, 96, 1, "#8f5a4c"); for (let i = 0; i < 3; i++) { const x = Math.round((((i * 50 - t * 30) % 150) + 150) % 150) - 20; dk(c, x, 12, 2, 22, KOYU); dk(c, x - 3, 7, 8, 7, KOYU); dk(c, x - 2, 8, 6, 5, "#ffd84a"); }
        const z = Math.round(Math.abs(Math.sin(t * 9)) * 1), x = 46 + Math.round(Math.sin(t * 1.3) * 7); GZ.kaykayCiz(c, x, 41, 2); GZ.tinkoCiz(c, x, 38 - z, 2, Math.floor(t * 9) % 9 === 0 ? 1 : 0); if (!GZ.az()) for (let i = 0; i < 3; i++) { c.globalAlpha = .5; dk(c, x - 20 - ((t * 60 + i * 9) % 22), 26 + i * 5, 7, 1, "#fff"); c.globalAlpha = 1; } }
      else { dk(c, 0, 0, 96, 48, "#171029"); dk(c, 0, 38, 96, 10, "#4a3a5e"); dk(c, 0, 38, 96, 1, KOYU); sandikF(c, 72, 43); GZ.tinkoCiz(c, 48, 45, 3, 0);
        for (let j = 0; j < 3; j++) { const u = ((t * .55 + j / 3) % 1), R = 15 * (1 - Math.pow(1 - Math.min(1, u * 1.7), 3)), al = u < .6 ? 1 : 1 - (u - .6) / .4, x0 = [22, 74, 48][j], y0 = [14, 12, 11][j]; c.globalAlpha = al; for (let i = 0; i < 14; i++) { const w = i / 14 * 6.283; dk(c, Math.round(x0 + Math.cos(w) * R), Math.round(y0 + Math.sin(w) * R * .8 + u * u * 6), 1, 1, [KIRMIZI, SARI, "#fff"][j]); if (i % 2) dk(c, Math.round(x0 + Math.cos(w) * R * .55), Math.round(y0 + Math.sin(w) * R * .45 + u * u * 6), 1, 1, "#fff"); } c.globalAlpha = 1; } }
      requestAnimationFrame(kare); }; kare();
  }
  GUN.push((dt) => {
    if ((odulT += dt) < .5) return; odulT = 0; if (!fisekVar && GZ.odul("depo")) { fisekVar = true; GZ.engel([FKX - 11, FKY - 6, FKX + 12, FKY + 1]); }
    const a = odulSira(); if (!a || !kart.hidden || ogr || SOZ.k || V.t >= 0 || GZ.kilit || gDurum || FS || NOIR.t >= 0) { odulAra = Math.min(odulAra, 1); return; }
    if ((odulAra += .5) < 1.5) return; odulAra = -20; odulAc(a);   // ikisi birden hazırsa ikincisi yirmi saniye sonra
  });
  GZ.odulHal = () => ({ kart: kart.hidden ? null : odulKart, fisekVar, fisek: FS ? +FS.t.toFixed(2) : null, sira: odulSira() || null, balik }); GZ.fisekAt = fisekAt;

  // ---------- tur 32: kasaba kendi hâlinde yaşar ----------
  // Buradaki hiçbir şey bildirim, etiket, ses ya da görev değildir: fark edilirse güzel, edilmezse kaybı yok.
  // Sakin sahneler tek sıradan geçer: aynı anda yalnız biri oynar, iki sahnenin arasında 45–95 sn geçer, yalnız ekranda görünen seçilir, aynısı üst üste gelmez.
  const SAHNE = []; let shT = 24 + Math.random() * 16, shA = null, shSon = null, shBos = 0, shN = 0;
  const gorunur = (x, y, pay) => { const k = GZ.kam(); pay = pay == null ? 12 : pay; return x > k[0] + pay && x < k[0] + k[2] - pay && y > k[1] + pay && y < k[1] + k[3] - pay; };
  const kisiBul = (id) => KISI.find((o) => o.id === id), bostaK = (o) => !!o && SOZ.k !== o && !(o.selamT > 0);
  function sahneBas(s) { shA = s; s.t = 0; s.sure = s.sure0; shN++; s.bas(); }
  function sahneBit() { if (!shA) return; if (shA.bit) shA.bit(); shSon = shA.id; shA = null; shT = 45 + Math.random() * 50; shBos = 0; }
  function sahneAdim(dt) {
    if (shA) { shA.t += dt; if (shA.kare) shA.kare(dt, shA.t); if (shA && shA.t >= shA.sure) sahneBit(); return; }
    if (SOZ.k || GZ.kilit || GZ.az()) return;
    if ((shT -= dt) > 0) return;
    const u = SAHNE.filter((q) => q.id !== shSon && q.uygun()); if (!u.length) { shT = 1; if ((shBos += 1) > 150) shSon = null; return; }
    sahneBas(u[Math.floor(Math.random() * u.length)]);
  }
  GUN.push(sahneAdim);
  GZ.sahne = (id) => { if (id) { const q = SAHNE.find((z) => z.id === id); sahneBit(); if (q) sahneBas(q); } return { ad: shA ? shA.id : null, n: shN, kalan: +shT.toFixed(1), hepsi: SAHNE.map((q) => q.id), uygun: SAHNE.filter((q) => q.uygun()).map((q) => q.id) }; };
  GZ.sahneAdim = sahneAdim;

  // Gece kendi hâlinde (tur 32, tur 36'da büyüdü): kimsenin peşine takılmaz. Çeşmenin kenarına, Dükkan'ın çatısına, karton kutunun içine girer; kıvrılır, yalanır, gerinir.
  // Sevince olduğu yerde yuvarlanır ve orada kalır. Uzun durursan bir kez gelip yanına oturur, sen yürüyünce kendi işine döner. Yalnız elinde balık varken kokusunu alıp peşinden gelir.
  // Hiç aksesuar yok, model aynı (motor: kediCiz, G.hal).
  const KUTU = [302, 349];
  GZ.kutuCiz = (c) => { const [x, y] = KUTU, A = "#d9a866", B = "#b98448", D = "#96652f"; dk(c, x - 10, y, 21, 1, "rgba(30,10,40,.3)"); dk(c, x - 9, y - 11, 18, 12, KOYU); dk(c, x - 8, y - 10, 16, 10, A); dk(c, x - 8, y - 3, 16, 3, B); dk(c, x - 1, y - 10, 2, 10, "#efd3a0"); dk(c, x + 3, y - 6, 3, 1, D); dk(c, x + 3, y - 4, 3, 1, D);
    [[-1, -1], [1, 0]].forEach(([q, e]) => { for (let i = 0; i < 3; i++) { const w = 3, X = q < 0 ? x - 9 - (i + 1) * 2 - 1 : x + 9 + i * 2; dk(c, X, y - 11 + i * 2, w, 4, KOYU); } for (let i = 0; i < 3; i++) { const X = q < 0 ? x - 9 - (i + 1) * 2 + (i < 2 ? 0 : 1) : x + 9 + i * 2; dk(c, X, y - 10 + i * 2, 2, 2, B); } }); };
  CIZ.push({ y: KUTU[1], ciz: (c) => { if (G.hal === "kutu") return; const [x, y] = KUTU; dk(c, x - 9, y - 16, 18, 6, KOYU); dk(c, x - 8, y - 15, 16, 2, "#b98448"); dk(c, x - 8, y - 13, 16, 3, "#4d3018"); GZ.kutuCiz(c); } });
  GZ.engel([KUTU[0] - 8, KUTU[1] - 6, KUTU[0] + 9, KUTU[1] + 1]);
  // cik: basamaklar [x, y] sıçrar, [x, y, 1] yürür. ust: çatı, binanın önünde çizilir. kuru: yağmurda da gidilir
  const GYER = [{ x: 432, y: 374 }, { x: 388, y: 325, cik: [[388, 312]], hal: "arka" }, { x: 464, y: 406, hal: "kiv" }, { x: 592, y: 411, hal: "arka" }, { x: 334, y: 217, kuru: 1 },
    { x: 285, y: 355, cik: [[270, 330], [252, 285], [206, 285, 1]], ust: 1 }, { x: KUTU[0] - 15, y: KUTU[1] + 3, cik: [[KUTU[0], KUTU[1]]], hal: "kutu", kuru: 1 }];
  const GK = { d: "dur", t: 16 + Math.random() * 14, yer: 0, iz: null, hiz: 36, hal: null, hedef: null, f: 0, ft: 0, tepe: null, k: 0, p: 0, a: null, sonra: null, mini: null, miniT: 6, selam: 0, miyav: 0, yanda: false, yanT: 0, sev: 0, kel: null };
  const uyuyor = () => GECEYARI && !G.uyanik, geceUzak = () => Math.hypot(P.x - G.x, P.y - G.y);
  const geceBos = () => !G.takip && !G.serbest && !gDurum && !uyuyor() && (GK.d === "dur" || GK.d === "yuru" || GK.d === "selam") && !GZ.az();
  const kalSure = () => 26 + Math.random() * 26;
  function geceDur(t, hal) { GK.d = "dur"; GK.t = t; GK.hal = hal || null; GK.iz = null; GK.mini = null; GK.kay = null; GK.miniT = 4 + Math.random() * 6; G.hal = GK.hal; G.yuru = false; G.z = 0; }
  function geceIn() { G.z = 0; G.ust = false; if (!GK.tepe) return; G.x = GK.tepe.x; G.y = GK.tepe.y; GK.tepe = null; if (G.hal === "kutu") G.hal = null; }   // anında yere (nadir: balık verilince)
  function geceInis(sonra) { GK.sonra = sonra || null; GK.d = "in"; GK.k = GK.tepe.cik.length - 1; GK.p = 0; GK.a = null; G.hal = null; }
  function geceGit(yer, hiz, hal, hedef) {
    GK.mini = null; GK.yanda = false; if (GK.tepe) { geceInis([yer, hiz, hal, hedef]); return; }
    const h = hedef || [GYER[yer].x, GYER[yer].y]; GK.iz = GZ.yolBul([G.x, G.y], h) || [h]; GK.yer = yer; GK.hedef = hedef || null; GK.hiz = hiz || 36; GK.hal = hal !== undefined ? hal : yer >= 0 ? GYER[yer].hal || null : null; GK.d = "yuru"; G.hal = null; }
  function geceYuru(dt, hiz) { if (!GK.iz || !GK.iz.length) { G.yuru = false; return false; } const dx = GK.iz[0][0] - G.x, dy = GK.iz[0][1] - G.y, u = Math.hypot(dx, dy), v = hiz * dt; if (u <= v + .5) { G.x = GK.iz[0][0]; G.y = GK.iz[0][1]; GK.iz.shift(); } else { G.x += dx / u * v; G.y += dy / u * v; if (Math.abs(dx) > 1) G.yon = dx < 0 ? -1 : 1; } G.yuru = true; G.faz += dt * (hiz > 60 ? 13 : 8); return true; }
  // bir basamak: sıçrar ya da yürür; bitince true
  function geceBasamak(dt, b, yuru) {
    if (!GK.a) { GK.a = [G.x, G.y]; GK.p = 0; } const dx = b[0] - GK.a[0], dy = b[1] - GK.a[1], u = Math.hypot(dx, dy), sure = yuru ? u / 24 : Math.max(.3, u / 130); GK.p = Math.min(1, GK.p + dt / sure);
    G.x = GK.a[0] + dx * GK.p; G.y = GK.a[1] + dy * GK.p; G.z = yuru ? 0 : Math.sin(GK.p * Math.PI) * 7; if (Math.abs(dx) > 1) G.yon = dx < 0 ? -1 : 1; G.yuru = true; G.faz += dt * 8; if (GK.p < 1) return false; G.z = 0; GK.a = null; return true;
  }
  function geceSelam() { if (GK.miyav <= 0) { GK.miyav = 45; ses("miyav"); } }
  function geceBirak() { if (!G.takip || gDurum) return; G.takip = false; geceDur(12 + Math.random() * 10); }
  // sevilince: olduğu yerde yuvarlanır ya da gerinir, sonra orada kalır
  function geceSev() { if (uyuyor() || GZ.az() || G.serbest || gDurum) return; GK.miyav = Math.max(GK.miyav, 12); if (GK.tepe || GK.d === "cik" || GK.d === "in") { if (GK.d === "dur") GK.t = Math.max(GK.t, 18); return; }
    if (GK.d === "pusu" || GK.d === "kelebek") return; geceDur(30 + Math.random() * 18); GK.yer = -1; GK.yanda = false; const u = P.x <= G.x ? 1 : -1; if (Math.abs(P.y - G.y) < 16) { G.yon = u; const nx = P.x + u * 23; if (Math.abs(nx - G.x) < 24 && GZ.yurunur(nx, G.y)) GK.kay = nx; } GK.mini = GK.sev++ % 3 === 1 ? { hal: "gerin", t: 1.3 } : { hal: "devril", t: 3.8 }; }
  const geceAdim = (dt) => {
    if (uyuyor()) return; GK.miyav -= dt; GK.selam -= dt; GK.yanT -= dt;
    // balık kokusu: yakındaysa gelir; balık gidince peşi bırakır
    if (balik && !G.takip && !G.serbest && !gDurum && geceUzak() < 150) { if (GK.tepe) { if (GK.d !== "in") geceInis(); } else if (GK.d !== "cik" && GK.d !== "in") { G.takip = true; geceSelam(); } } else if (!balik && G.takip) geceBirak();
    if (G.takip || G.serbest || gDurum) { geceIn(); if (GK.d !== "dur" || GK.mini || GK.hal) geceDur(20); GK.t = 20 + Math.random() * 14; GK.yer = -1; GK.yanda = false; G.hal = null; return; }
    if (GZ.az()) { G.hal = GK.hal; G.z = 0; return; }
    G.bak = geceUzak() < 46;
    if (GK.d === "dur") {
      GK.t -= dt; if (GK.mini) { G.hal = GK.mini.hal; if (GK.kay != null) { const f = GK.kay - G.x; if (Math.abs(f) < .5) GK.kay = null; else G.x += Math.sign(f) * Math.min(Math.abs(f), 34 * dt); } if ((GK.mini.t -= dt) <= 0) { const son = GK.mini.son; GK.mini = null; G.hal = GK.hal; if (son) son(); } return; }
      G.hal = GK.hal; if (!GK.hal && geceUzak() < 30 && !GK.yanda) geceSelam();
      if (GK.yanda) { if (P.yuru || GZ.bosT() < 1) { GK.yanda = false; GK.hal = null; GK.t = 9 + Math.random() * 8; } else if (!GK.hal && (GK.yanK += dt) > 1.6) GK.hal = "kiv"; GK.t = Math.max(GK.t, 6); return; }
      if (GZ.bosT() > 14 && GK.yanT <= 0 && !GK.tepe && !YEM && Math.hypot(P.x - 494, P.y - 343) > 66 && geceUzak() < 280) { GK.yanT = 90; const h = [[P.x + 17, P.y + 3], [P.x - 17, P.y + 3], [P.x, P.y + 12]].find((q) => GZ.yurunur(q[0], q[1])); if (h) { geceGit(-2, 40, null, h); return; } }
      if (GK.t <= 0 && !shA) { const u = GYER.map((_, i) => i).filter((i) => i !== GK.yer && (!YAGMUR || GYER[i].kuru)); const i = u[Math.floor(Math.random() * u.length)]; if (GK.hal === "kiv") { GK.t = 5; GK.hal = null; GK.mini = { hal: "gerin", t: 1.3, son: () => geceGit(i) }; } else geceGit(i); return; }
      if (!GK.hal && (GK.miniT -= dt) <= 0) { GK.miniT = 9 + Math.random() * 9; GK.mini = { hal: "yala", t: 2.8 }; }
    } else if (GK.d === "selam") {   // yolda Tinko'ya rastladı: durur, bakar, sevilmeyi bekler, yoluna gider
      if ((GK.ft -= dt) <= 0) { GK.selam = 14; geceGit(GK.yer, GK.hiz, GK.hal, GK.hedef); }
    } else if (GK.d === "yuru") {
      if (GK.selam <= 0 && GK.hiz <= 36 && geceUzak() < 28) { GK.d = "selam"; GK.ft = 4.5; G.yuru = false; G.hal = null; G.yon = P.x < G.x ? -1 : 1; geceSelam(); return; }
      if (geceYuru(dt, GK.hiz)) return; const y = GYER[GK.yer];
      if (y && y.cik) { GK.d = "cik"; GK.k = 0; GK.a = null; GK.tepe = y; G.ust = !!y.ust; }
      else { const yan = GK.yer === -2; geceDur(kalSure(), GK.hal); if (yan) { GK.yanda = true; GK.yanK = 0; } if (GK.hal === "arka") G.yon = -1; }
    } else if (GK.d === "cik") { const y = GK.tepe; if (geceBasamak(dt, y.cik[GK.k], y.cik[GK.k][2]) && ++GK.k >= y.cik.length) { geceDur(kalSure() + 8, GK.hal); if (y.ust) G.yon = 1; } }
    else if (GK.d === "in") { const y = GK.tepe, b = GK.k > 0 ? y.cik[GK.k - 1] : [y.x, y.y]; if (geceBasamak(dt, b, y.cik[GK.k][2]) && --GK.k < 0) { GK.tepe = null; G.ust = false; const s = GK.sonra; GK.sonra = null; if (s) geceGit(...s); else geceDur(6); } }
    else if (GK.d === "pusu") {   // güvercinlere pusu: yaklaşır, siner, bekler, atılır; kuşlar havalanır
      if (GK.f === 0) { if (!geceYuru(dt, 46)) { GK.f = 1; GK.ft = 0; G.hal = "sin"; G.yon = -1; } }
      else if (GK.f === 1) { if ((GK.ft += dt) > 2.4) { GK.f = 2; GK.ft = 0; } }
      else if (GK.f === 2) { G.x -= 7 * dt; if ((GK.ft += dt) > 1.7) { GK.f = 3; GK.ft = 0; G.hal = null; } }
      else if (GK.f === 3) { G.x -= 128 * dt; G.yuru = true; G.faz += dt * 14; G.yon = -1; if (G.x < 514) { GK.f = 4; GK.ft = 0; G.yuru = false; } }
      else if ((GK.ft += dt) > 1.5) { geceDur(kalSure()); GK.yer = -1; }
    }
  };
  GUN.push(geceAdim); GZ.geceAdim = geceAdim;
  GZ.gece = (yer) => { if (yer != null && geceBos()) geceGit(yer, 90); return { d: GK.d, yer: GK.yer, hal: G.hal || null, t: +GK.t.toFixed(1), tepe: !!GK.tepe && GK.d === "dur", ust: !!G.ust, yanda: GK.yanda, takip: !!G.takip, x: Math.round(G.x), y: Math.round(G.y), z: +(G.z || 0).toFixed(1), bos: geceBos(), kelebek: !!GK.kel }; };
  // kelebek: Gece siner, iki kez zıplar, tutamaz; hiçbir şey olmamış gibi yalanır
  if (!GECEYARI && !YAGMUR) SAHNE.push({ id: "kelebek", sure0: 11, uygun: () => geceBos() && GK.d === "dur" && !GK.mini && !GK.tepe && !GK.yanda && !GK.hal && gorunur(G.x, G.y, 36) && geceUzak() > 34 && [1, -1].some((s) => GZ.yurunur(G.x + s * 30, G.y)),
    bas: () => { const s = [G.yon, -G.yon].find((q) => GZ.yurunur(G.x + q * 30, G.y)) || 1; GK.d = "kelebek"; GK.mini = null; GK.kel = { s, x0: G.x, y0: G.y, x: G.x + s * 60, y: G.y - 60 }; G.yon = s; },
    kare: (dt, t) => { const q = GK.kel; if (!q || GK.d !== "kelebek") { shA.sure = t; return; }
      const hx = q.x0 + q.s * 26 + Math.sin(t * 2.1) * 5, hy = q.y0 - (t < 4.4 ? 17 : t < 6.2 ? 30 : 30 + (t - 6.2) * 34) + Math.sin(t * 6.3) * 2.5, yk = Math.min(1, dt * (t < 4.4 ? 2.4 : 5)); q.x += (hx + (t > 6.2 ? q.s * (t - 6.2) * 22 : 0) - q.x) * yk; q.y += (hy - q.y) * yk;
      const zip = (a) => { const p = (t - a) / .55; if (p < 0 || p > 1) return false; G.hal = "zipla"; G.z = Math.sin(p * Math.PI) * 11; return true; };
      G.yuru = false; if (t < 1.4) G.hal = null; else if (t < 4.2) { G.hal = "sin"; if (t > 2.6) { const nx = G.x + q.s * 8 * dt; if (GZ.yurunur(nx, G.y)) G.x = nx; } }
      else if (!zip(4.3) && !zip(5.4)) { G.z = 0; G.hal = t < 5.4 ? "sin" : t < 7.6 ? null : "yala"; } },
    bit: () => { GK.kel = null; G.z = 0; if (GK.d === "kelebek") { geceDur(kalSure()); GK.yer = -1; } } });
  const KEL = [["KK.....KK", "KWWK.KWWK", "KWYWKWYWK", ".KWWKWWK.", "..KWKWK..", "...K.K..."], ["...KK", "..KWK", ".KWYK", "KKWWK", ".KWK.", "..K.."]], KRENK = { K: KOYU, W: "#ff9d2e", Y: "#fff3b0" };
  UST.push((c, T) => { const q = GK.kel; if (!q) return; const m = KEL[Math.floor(T * 8) % 2], x = Math.round(q.x) - (m[0].length >> 1), y = Math.round(q.y) - 3; m.forEach((r, j) => [...r].forEach((k, i) => { if (KRENK[k]) dk(c, x + i, y + j, 1, 1, KRENK[k]); })); });
  if (!GECEYARI) SAHNE.push({ id: "pusu", sure0: 26, uygun: () => geceBos() && GK.d === "dur" && !GK.tepe && !GK.mini && !YEM && KUS.filter((k) => !k.misafir && k.d === 0).length >= 3 && gorunur(500, 345, 24) && Math.hypot(P.x - 500, P.y - 345) > 58 && Math.hypot(G.x - 500, G.y - 345) < 240,
    bas: () => { geceIn(); GK.d = "pusu"; GK.f = 0; GK.iz = GZ.yolBul([G.x, G.y], [558, 338]) || [[558, 338]]; G.hal = null; }, kare: (dt, t) => { if (GK.d !== "pusu") shA.sure = t; }, bit: () => { if (GK.d === "pusu") geceDur(30); } });

  // kasabalılar birbiriyle: hamal sandığı bırakıp soluklanır, iki arkadaş gülüşür, gezgin gevrek alır, balıkçı balık çeker (Gece yakındaysa koşup gelir), koşucu vapura el sallar
  { const o = kisiBul("hamal"); if (o) SAHNE.push({ id: "mola", sure0: 5.4, uygun: () => bostaK(o) && gorunur(o.x, o.y - 10), bas: () => { o.mola = 1; }, kare: (dt, t) => { o.poz = { yon: 0, el: t < 1.5 ? 2 : t > 2 && t < 4.4 && Math.floor(t * 2.4) % 2 ? 1 : 0, dy: t < 1.5 ? -1 : 0 }; }, bit: () => { o.poz = null; o.mola = 0; } }); }
  { const a = kisiBul("arkadas1"), b = kisiBul("arkadas2"); if (a && b) SAHNE.push({ id: "gulus", sure0: 2.6, uygun: () => bostaK(a) && bostaK(b) && gorunur(705, 236), bas: () => {}, kare: (dt, t) => { const z = Math.floor(t * 8) % 2; b.poz = { yon: 1, dy: z ? -1 : 0 }; a.poz = { dy: z ? 0 : -1 }; }, bit: () => { a.poz = b.poz = null; } }); }
  { const g = kisiBul("gevrekci"), z = kisiBul("gezgin"); if (g && z) SAHNE.push({ id: "gevrek-al", sure0: 2.8, uygun: () => bostaK(g) && bostaK(z) && z.ni === 1 && !z.yuru && z.bekle > .4 && !(z.sus > 0) && gorunur(487, 322),
    bas: () => { z.bekle = Math.max(z.bekle, 3.4); }, kare: (dt, t) => { g.poz = { yon: 0, el: t > .3 && t < 1.7 ? 1 : 0 }; z.poz = { yon: 3, el: t > .9 && t < 2.1 ? 1 : 0 }; if (t > 1.5) z.gev = 1; }, bit: () => { g.poz = z.poz = null; sonra(() => (z.gev = 0), 11000); } }); }
  { const o = kisiBul("balikci"); if (o) SAHNE.push({ id: "av", sure0: 6.4, uygun: () => bostaK(o) && gorunur(632, 424, 4), bas: () => { o.av = .001; if (geceBos() && !GK.tepe && Math.hypot(G.x - 596, G.y - 411) < 250 && Math.hypot(G.x - 596, G.y - 411) > 24) geceGit(3, 84, null); }, kare: (dt, t) => { o.av = t; }, bit: () => { o.av = 0; } }); }
  { const o = kisiBul("kosucu"); if (o) GUN.push((dt, T) => { const sallar = V.t > 1 && V.t < 3.6 || V.t > 10.6 && V.t < 13; if (sallar) o.poz = { yon: 0, el: Math.floor(T * 5) % 2 ? 1 : 0, vapur: 1 }; else if (o.poz && o.poz.vapur) o.poz = null; }); }

  // deniz: rıhtımın dibine köpük vurur (dalga sesiyle aynı tempo), arada bir balık sıçrar, seyrek olarak bir balıkçı teknesi geçer
  let sicra = null, tekne = null, tekT = 80 + Math.random() * 90;
  SAHNE.push({ id: "sicra", sure0: 1.6, uygun: () => { const k = GZ.kam(); return k[1] + k[3] > 480; },
    bas: () => { const k = GZ.kam(), y0 = Math.max(470, k[1] + 6), y1 = Math.min(502, k[1] + k[3] - 4); let x = 300, y = 470; for (let i = 0; i < 14; i++) { x = Math.max(140, k[0] + 16) + Math.random() * Math.max(10, Math.min(752, k[0] + k[2] - 16) - Math.max(140, k[0] + 16)); y = y0 + Math.random() * Math.max(2, y1 - y0); if (GZ.deniz(x - 8, y) && GZ.deniz(x + 14, y) && GZ.deniz(x, y - 10)) break; } sicra = { x, y, t: 0, yon: Math.random() < .5 ? 1 : -1 }; if (Math.hypot(P.x - x, P.y - y) < 130) nota(620, 280, .07, "sine", .018, .95); },
    kare: (dt, t) => { sicra.t = t; }, bit: () => { sicra = null; } });
  GUN.push((dt) => { if (tekne) { tekne.x += tekne.v * dt; if (tekne.x < -40 || tekne.x > 808) { tekne = null; tekT = 170 + Math.random() * 130; } } else if (!GZ.az() && (tekT -= dt) <= 0) { const sag = Math.random() < .5; tekne = { x: sag ? -30 : 798, v: sag ? 15 : -15 }; } });
  GZ.tekne = (x) => { if (x != null) tekne = { x, v: 15 }; return tekne ? Math.round(tekne.x) : null; };
  CIZ.push({ y: -8.9e8, ciz: (c, T) => {
    const k = GZ.kam(), az = GZ.az();
    if (!az && k[1] + k[3] > 446) { const sw = (Math.sin(T * .88) + 1) / 2; c.globalAlpha = .22 + sw * .5; for (let x = Math.max(128, (k[0] >> 3) << 3); x < Math.min(768, k[0] + k[2]); x += 8) { const q = GZ.sacma(x, 7) % 8; if (q < 6) dk(c, x + (q % 5), 448 + Math.round(sw * 2) + (q % 2), 3 + (q % 4), 1, "#fff"); } c.globalAlpha = 1; }
    if (tekne) { const x = Math.round(tekne.x), y = 499 + (az ? 0 : Math.round(Math.sin(T * 1.7) * 1)), s = tekne.v > 0 ? 1 : -1, r = (dx, dy, w, h, rk) => dk(c, s > 0 ? x + dx : x - dx - w, y + dy, w, h, rk);
      if (!az) for (let i = 0; i < 4; i++) { const q = (T * 1.1 + i / 4) % 1; c.globalAlpha = .5 * (1 - q); r(-16 - Math.round(q * 16), 4 + (i % 2), 4, 1, "#fff"); } c.globalAlpha = 1;
      r(-13, 0, 26, 5, K0); r(-12, 0, 25, 2, "#2f6f8f"); r(-12, 2, 24, 2, KREM); r(11, -1, 3, 2, K0); r(-6, -7, 10, 7, K0); r(-5, -6, 8, 6, KREM); r(-3, -5, 4, 3, "#4aa8ff"); r(-6, -8, 10, 1, "#F21817"); r(5, -12, 1, 12, K0); r(-11, -3, 4, 3, K0); r(-10, -2, 2, 2, "#F59E0B");
      if (!az) for (let i = 0; i < 2; i++) { const q = (T * .6 + i / 2) % 1, b = 2 + Math.round(q * 2); c.globalAlpha = .45 * (1 - q); r(-4 - Math.round(q * 8), -11 - Math.round(q * 9), b, b, "#f4e8ee"); } c.globalAlpha = 1; }
    if (sicra) { const t = sicra.t, x = sicra.x, y = sicra.y, s = sicra.yon, hal = (x0, t0) => { const h = (t - t0) / .55; if (h < 0 || h > 1) return; c.globalAlpha = .7 * (1 - h); dk(c, Math.round(x0 - 3 - h * 5), Math.round(y), 2, 1, "#fff"); dk(c, Math.round(x0 + 2 + h * 5), Math.round(y), 2, 1, "#fff"); dk(c, Math.round(x0 - 1), Math.round(y + 1 + h), 3, 1, "#fff"); c.globalAlpha = 1; };
      hal(x, 0); hal(x + s * 13, .9);
      if (t < .95) { const p = t / .95, fx = Math.round(x + s * p * 13), fy = Math.round(y - Math.sin(p * Math.PI) * 12), dik = p < .3 || p > .7; if (dik) { dk(c, fx - 1, fy - 3, 4, 7, K0); dk(c, fx, fy - 2, 2, 5, "#cfe0ea"); dk(c, fx, fy + (p < .5 ? 2 : -2), 2, 1, "#8fb0c4"); } else { dk(c, fx - 3, fy - 2, 8, 4, K0); dk(c, fx - 2, fy - 1, 5, 2, "#cfe0ea"); dk(c, s > 0 ? fx - 3 : fx + 3, fy - 2, 2, 4, K0); dk(c, s > 0 ? fx + 1 : fx - 1, fy - 1, 1, 1, K0); } } }
  } });

  // binalar: Sinema'nın ampulleri sırayla yanar, Arcade'in dört ekranında küçük oyunlar oynar, Kütüphane'nin penceresinden arada biri geçer
  const AMPUL = [[594, 275.5], [599.5, 275.5], [606.5, 275.5], [612.5, 275.5], [618.5, 275.5], [624.5, 275.5], [630.5, 275.5], [638, 275.5], [645, 275.5], [651.5, 275.5], [657.5, 275.5], [664.5, 275.5], [670, 275.5], [676.5, 275.5], [682.5, 275.5], [687.5, 275.5], [693.5, 275.5], [698.5, 276], [699.5, 280], [699.5, 284.5], [699.5, 292], [699, 298.5],
    [693.5, 299.5], [684.5, 299.5], [676.5, 299.5], [670, 299.5], [663.5, 299.5], [657.5, 299.5], [651, 299.5], [645, 299.5], [638, 299.5], [632, 299.5], [625.5, 299.5], [618.5, 299.5], [612, 299.5], [606, 299.5], [599.5, 299.5], [594, 298], [594, 292], [593.5, 284.5], [594, 280]];
  UST.unshift((c, T) => {   // en altta: konuşma balonu ve yağmur perdesi üstünde kalır
    if (!gorunur(647, 288, -70)) return; const az = GZ.az(), f = Math.floor(T * 2.3);
    for (let i = 0; i < AMPUL.length; i++) { const m = (((i - f) % 4) + 4) % 4, x = AMPUL[i][0], y = AMPUL[i][1]; if (az || m === 1 || m === 3) continue;
      if (m === 0) { dk(c, x - 1, y - 1, 2, 2, "#fff"); c.globalAlpha = .28; dk(c, x - 2, y - 2, 4, 4, "#ffe08a"); c.globalAlpha = 1; } else { c.globalAlpha = .55; dk(c, x - 1.5, y - 1.5, 3, 3, "#f08c14"); c.globalAlpha = 1; } }
  });
  const ucgen = (v, n) => n - Math.abs((v % (2 * n)) - n);
  let golge = null;
  SAHNE.push({ id: "golge", sure0: 4.6, uygun: () => !GECEYARI && (gorunur(261, 165, 4) || gorunur(336, 165, 4)), bas: () => { const sol = gorunur(261, 165, 4) && (!gorunur(336, 165, 4) || Math.random() < .5); golge = { x0: sol ? 252 : 326, w: sol ? 19 : 20, t: 0, s: Math.random() < .5 ? 1 : -1 }; }, kare: (dt, t) => { golge.t = t; }, bit: () => { golge = null; } });
  CIZ.push({ y: -8.8e8, ciz: (c, T) => {
    if (gorunur(672, 160, -60)) { const az = GZ.az(), t = az ? 0 : T; c.globalAlpha = .78;
      { const bx = 625.5 + ucgen(t * 4.6, 7), by = 156 + ucgen(t * 3.3, 6); dk(c, Math.round(bx), Math.round(by), 1, 1, "#6a3a0a"); dk(c, 625, Math.round(Math.max(155.5, Math.min(161, by - 1))), 1, 3, "#6a3a0a"); dk(c, 633.5, Math.round(Math.max(155.5, Math.min(161, 162 - by + 155))), 1, 3, "#6a3a0a"); }   // 1: top ve iki raket
      { const d = Math.floor(t / 2.6), p = (t % 2.6) / 2.6, kol = GZ.sacma(d, 5) % 4; dk(c, 644 + kol * 2, 156.5 + Math.floor(p * 6), 2, 2, "#1f4f9a"); dk(c, 644, 163, 4, 1.5, "#1f4f9a"); dk(c, 649, 162, 3, 2.5, "#1f4f9a"); }   // 2: düşen blok
      { const yol = (n) => { n = ((n % 26) + 26) % 26; return n < 8 ? [694 + n, 156] : n < 13 ? [702, 156 + (n - 8) * 1.4] : n < 21 ? [702 - (n - 13), 163] : [694, 163 - (n - 21) * 1.4]; }, b = Math.floor(t * 5); for (let i = 0; i < 4; i++) { const q = yol(b - i); dk(c, q[0], Math.round(q[1]), 1, 1, "#6a3a0a"); } dk(c, 698, 159.5, 1, 1, "#F21817"); }   // 3: yılan
      { const gx = 712.5 + ucgen(t * 2.2, 6), mp = (t * 1.6) % 1; dk(c, Math.round(gx), 162.5, 3, 1, "#8a1f5e"); dk(c, Math.round(gx) + 1, 161.5, 1, 1, "#8a1f5e"); dk(c, Math.round(gx) + 1, 161 - Math.round(mp * 4), 1, 1, "#fff"); const kay = Math.floor(t * 1.2) % 2; for (let i = 0; i < 3; i++) dk(c, 713 + i * 3 + kay, 157, 2, 1, "#8a1f5e"); }   // 4: gemi ve üç hedef
      c.globalAlpha = 1; }
    if (golge) { const t = golge.t, w = golge.w, p = t < 1.6 ? yum(t / 1.6) * .5 : t < 3 ? .5 : .5 + yum((t - 3) / 1.6) * .5, x = Math.round(golge.x0 + (golge.s > 0 ? -9 + p * (w + 18) : w + 9 - p * (w + 18)));
      c.save(); c.beginPath(); c.rect(golge.x0, 141, w, 37); c.clip(); c.globalAlpha = .46; dk(c, x - 2, 157, 4, 1, "#1d1020"); dk(c, x - 3, 158, 6, 5, "#1d1020"); dk(c, x - 2, 163, 4, 1, "#1d1020"); dk(c, x - 4, 164, 8, 1, "#1d1020"); dk(c, x - 5, 165, 10, 13, "#1d1020"); if (t > 1.8 && t < 2.8) dk(c, x + 4, 155, 2, 10, "#1d1020"); c.restore(); }
  } });

  // ---------- sarı ünlem: henüz denenmemiş şeylerin üstünde ----------
  UST.push((c, T) => {
    const yk = GZ.yakin(), z = Math.floor(T * 2.5) % 2;
    for (const n of NESNE) { if (!n.isaret || GOR[n.id] || yk === n || GZ.kilit) continue; const x = n.im ? n.im[0] : n.x + (n.ix || 0), y = (n.im ? n.im[1] : n.y + (n.iy || 0) - 36) - z; dk(c, x - 3, y, 7, 11, KOYU); dk(c, x - 2, y + 1, 5, 9, SARI); dk(c, x, y + 2, 1, 5, KOYU); dk(c, x, y + 8, 1, 1, KOYU); }
  });

  // ---------- ilk sefer: üç adımlı öğretici (yürü, kapıya gel, içeri gir) ----------
  let ogr = null, ipT = 0;
  function ogrBitir(tamam) { if (!ogr) return; ogr.el.remove(); ogr = null; D.classList.remove("ogreniyor"); yaz("ogren", 1); if (tamam) gor("ogrendi"); }
  function ogrYaz() {
    const kl = GZ.kollu(), kb = GZ.kaba, m = [kl ? "Sol alttaki tuşlarla yürü." : kb ? "Yürümek için bir yere dokun." : "Yürü: <kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> ya da <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>", "Bir binanın kapısına yürü.", kl ? "Kapıdayken <kbd>A</kbd>'ya bas." : kb ? "İçeri girmek için binaya dokun." : "Kapıdayken <kbd>E</kbd>'ye bas."];
    ogr.el.children[0].textContent = (ogr.adim + 1) + " / 3"; ogr.el.children[1].innerHTML = m[ogr.adim];
  }
  function ogrBasla() {
    if (ogr || oku("ogren", 0)) return; ogr = { adim: 0, yol: 0, x: P.x, y: P.y, el: html(document.body, `<div class="ogren" role="status"><b></b><span></span><button data-gec aria-label="Öğreticiyi geç">geç ✕</button></div>`) };
    D.classList.add("ogreniyor"); ogr.el.lastChild.onclick = () => ogrBitir(false); ogrYaz();
  }
  GUN.push((dt) => {
    if (!ogr) { if (GOR.ogrendi && !GOR.ipucu && (ipT += dt) > 1.4) { gor("ipucu"); bildir("Kasabada bakılacak başka şeyler de var. Sarı ünlemleri izle."); } return; }
    if (ogr.adim === 0) { ogr.yol += Math.hypot(P.x - ogr.x, P.y - ogr.y); ogr.x = P.x; ogr.y = P.y; if (ogr.yol > 34) { ogr.adim = 1; ses("sec"); ogrYaz(); } }
    else if (ogr.adim === 1 && GZ.kapi()) { ogr.adim = 2; ses("sec"); ogrYaz(); }
    else if (ogr.adim === 2 && !GZ.kapi()) { ogr.adim = 1; ogrYaz(); }
  });

  // ---------- kasabaya giriş / çıkış ----------
  function basla() { sonra(() => { if (GZ.gezi()) ogrBasla(); }, 950); }
  GZ.olay = (ad, v) => {
    if (ad === "basla") basla();
    else if (ad === "gir") { GZ.ugultu(false); geceBirak(); if (ogr && v !== "ofis") { ogrBitir(true); ses("dogru"); } }
    else if (ad === "bitir") { GZ.ugultu(false); SOZ.k = null; if (V.t >= 0) vapurIn(true); if (gDurum) { gDurum = null; G.serbest = false; } if (!kart.hidden) { kart.hidden = true; GZ.dur = false; GZ.kilitA = null; } if (ogr) { ogr.el.remove(); ogr = null; D.classList.remove("ogreniyor"); } elNot.classList.remove("acik"); }
  };
  if (GZ.gezi()) basla();
})();
