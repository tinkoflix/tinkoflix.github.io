// Tinko Kasabası: yürüyüşteki ek hayat. İlan panosu, dokunulan nesneler (bank, çeşme, lamba, vapur), Gece, yedi kayıp sayfa,
// ilk seferin üç adımlı öğreticisi ve mini oyun kapıları. İlk "OYNA"da yüklenir, inis.js'in Inis.gz kancalarına takılır.
// Çerez yok, hesap yok: ilerleme yalnız bu cihazda (localStorage) durur.
(function () {
  "use strict";
  const GZ = window.Inis && window.Inis.gz; if (!GZ || GZ.kasaba) return; GZ.kasaba = true;
  const { P, G, dk, ses, nota, hisirti, bildir, html, NESNE, CIZ, UST, GUN, LAMBA, BANK, hImg } = GZ, D = document.documentElement;
  const KOYU = "#2a1838", SARI = "#FBFF0A", KIRMIZI = "#F21817", KREM = "#fff8e8";
  const oku = (ad, v) => { try { const k = JSON.parse(localStorage.getItem("tinko-" + ad)); return k == null ? v : k; } catch (e) { return v; } };
  const yaz = (ad, v) => { try { localStorage.setItem("tinko-" + ad, JSON.stringify(v)); } catch (e) {} };
  const GOR = oku("gor", {}), gor = (ad) => { if (!GOR[ad]) { GOR[ad] = 1; yaz("gor", GOR); } };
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

  // ---------- banklar: A ile otur, yürüyünce kalk ----------
  let otur = null, oturT = 0;
  function tinkoOtur(c, x, y) {   // oturan Tinko: gövde üç piksel aşağıda, bacaklar kısa
    const X = Math.round(x) - 8, Y = Math.round(y) - 23;
    c.save(); c.beginPath(); c.rect(X - 1, Y + 2, 18, 19); c.clip(); GZ.tinkoCiz(c, x, y + 3, 0, 0); c.restore();
    dk(c, X + 3, Y + 21, 5, 2, "#1d1416"); dk(c, X + 8, Y + 21, 5, 2, "#1d1416"); dk(c, X + 4, Y + 21, 2, 1, "#fff"); dk(c, X + 10, Y + 21, 2, 1, "#fff");
  }
  function kalk() { if (!otur) return; P.x = otur.x; P.y = otur.y; otur = null; GZ.kilit = false; GZ.kilitA = GZ.kilitTik = null; GZ.ozelCiz = null; }
  function bankOtur(i) {
    const b = BANK[i]; otur = { x: P.x, y: P.y }; oturT = 0; P.x = b[0]; P.y = b[1] + 4; P.yon = 0; P.yuru = false;
    GZ.kilit = true; GZ.kilitA = GZ.kilitTik = kalk; GZ.ozelCiz = (c) => tinkoOtur(c, b[0], b[1] + 3); ses("pop");
    if (!GOR.bank) { gor("bank"); bildir("Biraz otur. Kalkmak için yürü."); }
  }
  BANK.forEach(([x, y], i) => NESNE.push({ id: "bank" + i, x, y, r: 22, ry: 15, iy: 6, ad: "OTUR", alan: [x - 21, y - 17, x + 21, y + 5], dur: [x, y + 9], ne: () => bankOtur(i) }));
  GUN.push((dt) => { if (!otur) return; oturT += dt; const y = GZ.yon(); if (oturT > .25 && (y[0] || y[1])) kalk(); });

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
  function vapurIn(sessiz) { V.t = -1; V.ox = V.oy = 0; P.x = 58; P.y = 317; P.yon = 0; P.yuru = false; GZ.kilit = false; GZ.ozelCiz = null; if (!sessiz) ses("zipla"); }
  function vapurBin() {
    if (V.t >= 0) return; gor("vapur"); V.t = 0; V.soz = false; GZ.kilit = true; GZ.kilitA = GZ.kilitTik = null; GZ.ozelCiz = () => {}; P.yuru = false; ses("zipla");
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
    if (yol) { if (SU.complete && SU.naturalWidth) c.drawImage(SU, 0, 322, 98, 58); else { c.drawImage(hImg, 8, 760, 176, 80, 4, 337, 88, 40); c.drawImage(hImg, 24, 652, 24, 26, 41, 326, 12, 13); }
      const hiz = V.t > 3.2 && V.t < 6.6 ? 1 : V.t > 7.5 && V.t < 10.9 ? -1 : 0; if (hiz) for (let k = 0; k < 5; k++) { const q = (T * 1.6 + k / 5) % 1; c.globalAlpha = .6 * (1 - q); dk(c, Math.round(hiz > 0 ? VB[0] + ox - 2 - q * 26 : VB[0] + ox + VB[2] + 2 + q * 26), VB[1] + oy + 31 + (k % 3), 4, 1, "#fff"); } c.globalAlpha = 1; }
    c.save(); c.beginPath(); for (const r of VSIL) c.rect(r[0] + ox, r[1] + oy, r[2], r[3]); c.clip();   // yalnız geminin kendisi: çevresindeki su taşınmaz
    c.drawImage(hImg, 8, 652, 176, 100, 4 + ox, 326 + oy, 88, 50); c.restore();
    const tx = VB[0] + ox + 74, ty = VB[1] + oy + 19, zp = V.t < .35 ? Math.round(Math.sin(V.t / .35 * Math.PI) * 5) : 0;
    c.save(); c.beginPath(); c.rect(tx - 10, ty - 34, 20, 30); c.clip(); GZ.tinkoCiz(c, tx, ty - zp, V.t > 7.5 && V.t < 13.4 ? 1 : 2, 0); c.restore();
    for (let k = 0; k < 3; k++) { const q = (T * .5 + k / 3) % 1; c.globalAlpha = .5 * (1 - q); const b = 2 + Math.round(q * 3); dk(c, Math.round(VC[0] + ox + 3 + Math.sin(q * 5 + k) * 2 - (yol ? q * 6 : 0)), Math.round(VC[1] + oy - 3 - q * 16), b, b, "#f4e8ee"); } c.globalAlpha = 1;
  } });

  // ---------- Gece: sev, balık ver (kayıp sayfalardan birine götürür) ----------
  const KALP = []; let balik = false, durT = 0, gDurum = null, gYol = null, gMiyav = 0;
  const kalp = (n) => { for (let k = 0; k < n; k++) KALP.push({ t: -k * .22, x: (k - (n - 1) / 2) * 7 }); };
  const mirla = () => { for (let k = 0; k < 6; k++) nota(60, 52, .09, "sawtooth", .035, k * .11); };
  function geceA() {
    if (!balik) { kalp(3); mirla(); gor("gece"); return; }
    balik = false; G.uyanik = true; [0, .09, .18].forEach((g) => nota(900, 380, .05, "square", .04, g)); kalp(2);
    sonra(() => { if (!GZ.gezi()) return; if (bulunan.includes(5) || acik[5]) return mirla(); G.serbest = true; G.takip = false; gYol = GZ.yolBul([G.x, G.y], [SAYFA[5][0] + 13, SAYFA[5][1] + 4]) || []; gDurum = "kos"; ses("miyav"); }, 900);
  }
  const gN = { id: "gece", x: G.x, y: G.y, r: 22, ry: 15, iy: 9, uzak: 14, get ad() { return balik ? "BALIK VER" : "SEV"; }, kosul: () => durT > .35 && !gDurum, ne: geceA };
  NESNE.push(gN);
  // balık kovası: alt rıhtımda, oltanın yanında
  const KX = 610, KY = 412;
  CIZ.push({ y: KY, ciz: (c) => {
    dk(c, KX - 5, KY, 11, 1, "rgba(30,10,40,.28)"); dk(c, KX + 5, KY - 22, 1, 22, "#5a3418"); dk(c, KX + 6, KY - 23, 1, 3, "#5a3418"); dk(c, KX + 7, KY - 22, 1, 9, "rgba(255,255,255,.55)");
    dk(c, KX - 5, KY - 8, 10, 9, KOYU); dk(c, KX - 4, KY - 7, 8, 7, "#8793a8"); dk(c, KX - 4, KY - 7, 8, 2, "#4aa8ff"); dk(c, KX - 4, KY - 4, 8, 1, "#6a758a"); dk(c, KX - 6, KY - 9, 12, 2, KOYU); dk(c, KX - 5, KY - 9, 10, 1, "#aeb9cc");
    if (!balik) { dk(c, KX - 2, KY - 12, 3, 4, KOYU); dk(c, KX - 1, KY - 11, 1, 3, "#9fd3ff"); dk(c, KX - 3, KY - 13, 5, 1, KOYU); dk(c, KX - 2, KY - 13, 3, 1, "#9fd3ff"); }
  } });
  GZ.engel([KX - 6, KY - 5, KX + 7, KY + 1]);
  NESNE.push({ id: "kova", x: KX, y: KY - 11, r: 14, ry: 7, iy: -3, ad: "BALIK AL", alan: [KX - 7, KY - 24, KX + 9, KY + 2], dur: [KX, KY - 10], kosul: () => !balik, ne: () => { balik = true; ses("pop"); if (!GOR.kova) { gor("kova"); bildir("Bir balık aldın. Gece'yi bul."); } } });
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
    for (const k of KALP) { if (k.t < 0) continue; const x = Math.round(G.x + k.x + Math.sin(k.t * 6 + k.x) * 2) - 2, y = Math.round(G.y - 20 - k.t * 15); c.globalAlpha = k.t > .6 ? (1 - k.t) / .4 : 1; dk(c, x, y, 2, 1, KIRMIZI); dk(c, x + 3, y, 2, 1, KIRMIZI); dk(c, x, y + 1, 5, 1, KIRMIZI); dk(c, x + 1, y + 2, 3, 1, KIRMIZI); dk(c, x + 2, y + 3, 1, 1, KIRMIZI); dk(c, x, y, 1, 1, "#ff8d8c"); c.globalAlpha = 1; }
    if (gDurum === "bekle" && Math.floor(T * 2) % 2) { dk(c, Math.round(G.x) - 2, Math.round(G.y) - 29, 5, 9, KOYU); dk(c, Math.round(G.x) - 1, Math.round(G.y) - 28, 3, 7, SARI); dk(c, Math.round(G.x), Math.round(G.y) - 27, 1, 3, KOYU); dk(c, Math.round(G.x), Math.round(G.y) - 23, 1, 1, KOYU); }
    if (balik && !GZ.ozelCiz) { const x = Math.round(P.x) + (P.yon === 1 ? -12 : 7), y = Math.round(P.y) - 11; dk(c, x - 1, y - 1, 7, 5, KOYU); dk(c, x, y, 4, 3, "#9fd3ff"); dk(c, x + 4, y, 1, 3, "#6fb0e6"); dk(c, x + 1, y, 1, 1, KOYU); dk(c, x, y + 2, 4, 1, "#dff0ff"); }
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
  let onceA = null;
  function kartAc(icerik) { if (kart.hidden) onceA = [GZ.kilitA, GZ.kilitTik]; GZ.kilitTik = null; kagit.innerHTML = icerik; kagit.style.animation = "none"; void kagit.offsetWidth; kagit.style.animation = ""; kart.hidden = false; GZ.dur = true; GZ.kilitA = kartKapat; GZ.esc = () => { if (kart.hidden) return false; kartKapat(); return true; }; }
  function kartKapat() {
    if (kart.hidden) return; kart.hidden = true; GZ.dur = false; GZ.kilitA = onceA ? onceA[0] : null; GZ.kilitTik = onceA ? onceA[1] : null; ses("tik");
    if (bulunan.length === 7 && !GOR.tamam) { gor("tamam"); try { dispatchEvent(new Event("tinko-gizli")); } catch (e) {} ses("dogru");
      kartAc(`<small>DEFTER TAMAM</small><p>Yedi sayfa da sende. Dükkan'da seni bir hediye bekliyor: gizli duvar kâğıdı.</p>${noktalar(-1)}<button data-skd>Dükkan'a git</button><button data-sk>Sonra</button>`); }
  }
  function sayfaAl(i) {
    bulunan.push(i); yaz("sayfa", bulunan); chipYaz(); hisirti(1800, 600, .18, .05); ses("sec");
    kartAc(`<small>KAYIP SAYFA ${bulunan.length} / 7</small><p></p>${noktalar(i)}<button data-sk>Deftere koy</button>`); kagit.querySelector("p").textContent = SAYFA[i][2];
  }
  function defterAc() {
    kartAc(`<small>DEFTER · ${bulunan.length} / 7 SAYFA</small><ol>${SAYFA.map((s, i) => bulunan.includes(i) ? "<li></li>" : `<li class="yok"></li>`).join("")}</ol><button data-sk>Kapat</button>`);
    kagit.querySelectorAll("li").forEach((li, i) => (li.textContent = bulunan.includes(i) ? SAYFA[i][2] : SAYFA[i][3]));
  }
  kart.addEventListener("click", (e) => { if (e.target.closest("[data-skd]")) { kart.hidden = true; GZ.dur = false; GZ.kilitA = null; return GZ.gir("dukkan"); } if (e.target === kart || e.target.closest("[data-sk]")) kartKapat(); });
  chip.addEventListener("click", () => { if (kart.hidden) defterAc(); });
  GUN.push((dt) => {
    for (let i = 0; i < 7; i++) if (cikis[i] > 0) cikis[i] = Math.max(0, cikis[i] - dt * 2.2);
    if (GZ.kilit) return;
    for (let i = 0; i < 7; i++) if (acik[i] && !bulunan.includes(i) && Math.hypot(P.x - SAYFA[i][0], P.y - SAYFA[i][1]) < 11) return sayfaAl(i);
  });

  // ---------- mini oyunlar: ayrı dosyalar, kapısına gelince yüklenir ----------
  const OYUN = { depo: "oyun_depo.js", parkur: "oyun_parkur.js" }; let oyunBekle = false;
  function oyunBaslat(ad) {
    GZ.gecis(() => {
      const tuval = html(GZ.sabit, `<canvas class="oyun-tuval"></canvas>`), hud = html(document.body, `<div class="oyun-hud"><b data-ob></b><span data-od></span><button data-oc>✕ çık</button></div>`), tusMap = {};
      let o = null, kapandi = false;
      const kapat = () => { if (!kapandi) GZ.gecis(() => { kapandi = true; try { if (o && o.kapat) o.kapat(); } catch (e) {} tuval.remove(); hud.remove(); removeEventListener("resize", boyut); GZ.oyun = null; GZ.oyunKapat = null; D.classList.remove("oyunda"); }); };
      const gz = { tuval, c: tuval.getContext("2d"), dk, tinkoCiz: GZ.tinkoCiz, kediCiz: GZ.kediCiz, ses, nota, yon: GZ.yon, kollu: GZ.kollu, kaba: GZ.kaba, az: GZ.az, bildir,
        ust: () => Math.round(hud.getBoundingClientRect().bottom) + 6, alt: () => GZ.kollu() ? Math.round(innerHeight - GZ.kolEl.firstChild.getBoundingClientRect().top) + 8 : 14,
        baslik: (m) => { hud.firstChild.textContent = m; hudBak(); },
        dugmeler: (l) => { const k = hud.children[1]; k.innerHTML = ""; for (const t in tusMap) delete tusMap[t]; (l || []).forEach(([a, et, t]) => { const b = html(k, "<button></button>"); b.dataset.oyd = a; b.textContent = et; if (t) { tusMap[t.toLowerCase()] = a; if (!GZ.kaba) { b.append(" "); html(b, "<kbd></kbd>").textContent = t.toUpperCase(); } } }); hudBak(); },
        oku: (a, v) => oku("oyun-" + a, v), yaz: (a, v) => yaz("oyun-" + a, v), bitir: kapat };
      let hudH = 0; const boyut = () => { hudH = hud.offsetHeight; if (o && o.boyut) o.boyut(innerWidth, innerHeight); };
      const hudBak = () => { if (o && hudH && hud.offsetHeight !== hudH) requestAnimationFrame(() => { if (!kapandi && hud.offsetHeight !== hudH) boyut(); }); };   // çubuk satır atlarsa oyun alanı yeniden ölçülür
      try { o = window.TinkoOyun[ad](gz); } catch (e) { tuval.remove(); hud.remove(); bildir("Oyun açılamadı."); return; }
      const dokun = (tip) => (e) => { if (o.dokun) { e.preventDefault(); o.dokun(tip, e.clientX, e.clientY); } };
      tuval.addEventListener("pointerdown", (e) => { try { tuval.setPointerCapture(e.pointerId); } catch (h) {} dokun("bas")(e); }); tuval.addEventListener("pointermove", dokun("kay")); tuval.addEventListener("pointerup", dokun("birak")); tuval.addEventListener("pointercancel", dokun("birak"));
      hud.addEventListener("click", (e) => { const b = e.target.closest("[data-oyd]"); if (b && o.dugme) o.dugme(b.dataset.oyd); else if (e.target.closest("[data-oc]")) kapat(); });
      addEventListener("resize", boyut); D.classList.add("oyunda"); GZ.kolEl.classList.add("var");
      GZ.oyun = { kare: (dt, T) => o.kare(dt, T), a: (bas) => { if (o.a) o.a(bas); }, tus: (k) => { if (tusMap[k] && o.dugme) { GZ.ses("tik"); o.dugme(tusMap[k]); } } }; GZ.oyunKapat = kapat; boyut();
    });
  }
  function oyunAc(ad) {
    if (GZ.oyun || oyunBekle) return; gor(ad);
    if (window.TinkoOyun && window.TinkoOyun[ad]) return oyunBaslat(ad);
    oyunBekle = true; const s = document.createElement("script"); s.src = OYUN[ad];
    s.onload = () => { oyunBekle = false; if (GZ.gezi() && window.TinkoOyun && window.TinkoOyun[ad]) oyunBaslat(ad); }; s.onerror = () => { oyunBekle = false; s.remove(); bildir("Oyun yüklenemedi. Bağlantını kontrol edip tekrar dene."); }; document.head.appendChild(s);
  }
  GZ.oyunAc = oyunAc;
  // Sandık Deposu: kütüphaneyle atölyenin arasındaki sandıklar
  NESNE.push({ id: "depo", x: 411, y: 203, r: 13, ry: 6, iy: -1, ad: "DEPO", isaret: true, alan: [402, 174, 438, 196], dur: [411, 203], ne: () => oyunAc("depo") });
  // İskele Parkuru: iskelenin başındaki bayrak
  const FX = 100, FY = 293;
  CIZ.push({ y: FY, ciz: (c, T) => { const d = Math.floor(T * 3) % 2; dk(c, FX - 1, FY - 25, 4, 26, KOYU); dk(c, FX, FY - 24, 2, 24, "#d8c9a8"); dk(c, FX - 2, FY - 27, 6, 3, KOYU); dk(c, FX - 1, FY - 26, 4, 1, SARI); dk(c, FX + 2, FY - 24, 11, 9, KOYU); dk(c, FX + 2, FY - 23, 10 - d, 7, KIRMIZI); dk(c, FX + 2, FY - 23, 4, 7, "#ff5a55"); dk(c, FX + 6 - d, FY - 20, 3, 1, "#fff"); } });
  NESNE.push({ id: "parkur", x: FX, y: 299, r: 12, ry: 6, iy: -5, ad: "PARKUR", isaret: true, im: [FX + 6, 258], alan: [FX - 4, FY - 28, FX + 14, FY + 2], dur: [FX, 299], ne: () => oyunAc("parkur") });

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
    else if (ad === "gir") { kalk(); if (ogr && v !== "ofis") { ogrBitir(true); ses("dogru"); } }
    else if (ad === "bitir") { kalk(); if (V.t >= 0) vapurIn(true); if (gDurum) { gDurum = null; G.serbest = false; } if (!kart.hidden) { kart.hidden = true; GZ.dur = false; GZ.kilitA = null; } if (ogr) { ogr.el.remove(); ogr = null; D.classList.remove("ogreniyor"); } elNot.classList.remove("acik"); }
  };
  if (GZ.gezi()) basla();
})();
