// Kasabayı gez: Tinko ok tuşları / WASD ile meydanda yürür, kapıya gelince Enter ile içeri girer.
// Fareyle bir yere tıklayınca oraya yürür; bir tabelaya tıklayınca o binaya yürüyüp girer.
// Yürüyüş yalnız geniş ekranda; telefonda kamera turu (kasaba.js) devam eder.
(function () {
  const C = window.Canli, P = C.oyuncu, IW = C.IW, IH = C.IH;
  const sahne = document.getElementById("sahne"), $ = (id) => document.getElementById(id);
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ---------- meydan: görsel koordinatlarında yürünebilir alan ----------
  const ALAN = [[435, 628], [650, 616], [840, 620], [940, 542], [948, 498], [1028, 498], [1040, 538], [1100, 542], [1330, 542], [1400, 552],
    [1305, 590], [1300, 710], [1330, 740], [1460, 750], [1470, 762], [1460, 810], [1400, 840], [1260, 862], [1160, 855], [980, 842],
    [900, 833], [800, 820], [730, 790], [690, 750], [670, 670], [655, 650], [435, 650]];
  const ENGEL = [[832, 562, 1030, 768], [1088, 728, 1205, 802], [1190, 552, 1260, 602], [745, 780, 765, 840], [1228, 760, 1248, 830],
    [1275, 675, 1330, 750], [998, 590, 1018, 625], [1272, 590, 1292, 625]];
  const PANO_ENGEL = [1086, 652, 1150, 676];
  function alanda(x, y) {
    let c = false;
    for (let i = 0, j = ALAN.length - 1; i < ALAN.length; j = i++) {
      const [xi, yi] = ALAN[i], [xj, yj] = ALAN[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  const kutuda = (x, y, [a, b, c, d], p = 0) => x > a - p && x < c + p && y > b - p && y < d + p;
  const yurunur = (x, y) => alanda(x - 9, y) && alanda(x + 9, y) && !ENGEL.some((e) => kutuda(x, y, e, 9)) && !(panoAcik && kutuda(x, y, PANO_ENGEL, 9));
  const gorur = (a, b) => { const d = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s <= d; s += 6) { const u = s / d || 0; if (!yurunur(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)) return false; } return true; };

  // ---------- kapılar ve uğrak yerleri ----------
  const KAPI = {
    kutuphane: { x: 988, y: 512, ad: "Kütüphane", gir: "Kütüphane'ye gir" }, atolye: { x: 1165, y: 556, ad: "Atölye", gir: "Atölye'ye gir" }, kule: { x: 1300, y: 556, ad: "Odak Kulesi", gir: "Odak Kulesi'ne gir" },
    arcade: { x: 1360, y: 562, ad: "Arcade", gir: "Arcade'e gir" }, sinema: { x: 1420, y: 760, ad: "Sinema", gir: "Sinema'ya gir" }, dukkan: { x: 935, y: 786, ad: "Dükkan", gir: "Dükkan'a gir" }, ofis: { x: 680, y: 636, ad: "Ofis", gir: "Ofis'e gir" },
  };
  const DURAK = [[1060, 575], [1046, 548], [1060, 700], [1230, 700], [760, 700], [790, 795], [1000, 805], [1180, 830], [1290, 790], [1250, 650], [700, 640], [1300, 600]];
  function yol(a, b) {
    // küçük görünürlük grafiği üzerinde en kısa yol
    if (gorur(a, b)) return [b];
    const N = [a, b, ...DURAK, ...Object.values(KAPI).map((k) => [k.x, k.y])].filter((n, i) => i < 2 || yurunur(n[0], n[1]));
    const uz = N.map(() => Infinity), once = N.map(() => -1), bitti = N.map(() => false); uz[0] = 0;
    for (;;) {
      let u = -1; N.forEach((_, i) => { if (!bitti[i] && uz[i] < Infinity && (u < 0 || uz[i] < uz[u])) u = i; });
      if (u < 0 || u === 1) break; bitti[u] = true;
      N.forEach((n, v) => { if (bitti[v] || v === u) return; const d = uz[u] + Math.hypot(n[0] - N[u][0], n[1] - N[u][1]); if (d < uz[v] && gorur(N[u], n)) { uz[v] = d; once[v] = u; } });
    }
    if (once[1] < 0) return null;
    const p = []; for (let i = 1; i > 0; i = once[i]) p.unshift(N[i]);
    return p;
  }

  // ---------- pasaport: hangi binalara girildi (yalnız bu cihazda, localStorage) ----------
  let damga = [];
  try { damga = JSON.parse(localStorage.getItem("tinkoPasaport") || "[]"); } catch (e) {}
  document.querySelectorAll(".tabela").forEach((t) => t.classList.toggle("damgali", damga.includes(t.dataset.b)));
  document.querySelectorAll("#pasaport i").forEach((i) => i.classList.toggle("var", damga.includes(i.dataset.b)));
  const hepsi = Object.keys(KAPI).every((k) => damga.includes(k));
  if ($("pasaportSay")) $("pasaportSay").textContent = Object.keys(KAPI).filter((k) => damga.includes(k)).length + " / 7";

  // ---------- durum ----------
  let gezi = false, panoAcik = false, hedefYol = null, sonrakiGiris = null, yakin = null, takili = 0;
  const cam = { tx: 0, ty: 0, z: 1, hedef: null };
  const tus = {};
  const ipucu = $("ipucu"), hud = $("gezHud");
  const genis = () => innerWidth > 760;

  function basla(konum) {
    if (gezi || !genis()) return;
    gezi = true;
    document.body.classList.add("gezi");
    hud.hidden = false;
    C.bak(0);
    if (konum) { P.x = konum.x; P.y = konum.y; panoAcik = true; C.pano(true); }
    else {
      // Tinko yerinden zıplar, boş kalan yerde harita panosu belirir
      P.zipla = 0.6; hedefYol = [[EV.x, EV.y + 46]];
      setTimeout(() => { panoAcik = true; C.pano(true); }, 280);
    }
    soyle(hepsi ? "Bütün kasabayı gezmişsin. Gece de seni özlemiş." : "Ok tuşlarıyla yürü, kapıya gelince Enter.", 3200);
  }
  function bitir() {
    if (!gezi) return;
    gezi = false; hedefYol = null; sonrakiGiris = null;
    Object.keys(tus).forEach((k) => (tus[k] = false));
    document.body.classList.remove("gezi");
    hud.hidden = true; ipucu.hidden = true; balon.hidden = true;
    P.yuru = false; P.x = EV.x; P.y = EV.y; P.zipla = 0.6; panoAcik = false; C.pano(false);
    if (C.gece.mod === "takip") C.gece.mod = "otur";
    try { sessionStorage.removeItem("tinkoGez"); } catch (e) {}
  }
  const EV = C.EV;

  // ---------- Tinko'nun konuşma balonu (yalnız gezide) ----------
  const balon = $("gezBalon"); let balonSure = 0;
  function soyle(metin, ms) { balon.textContent = metin; balon.hidden = false; balonSure = (ms || 2600) / 1000; }

  // ---------- etkileşim ----------
  function yakindaki() {
    let en = null, ed = 52;
    for (const k in KAPI) { const d = Math.hypot(KAPI[k].x - P.x, (KAPI[k].y - P.y) * 1.4); if (d < ed) { ed = d; en = k; } }
    if (Math.hypot(1118 - P.x, (700 - P.y) * 1.4) < 50 && panoAcik) { en = "pano"; }
    const g = C.gece; if (Math.hypot(g.x - P.x, (g.y - P.y) * 1.4) < 62 && g.mod !== "takip") en = "gece";
    return en;
  }
  function etkiles(k) {
    if (!k) return;
    if (k === "gece") { C.sev(); soyle(["Gece! Gel bakalım.", "Mrr. Gece artık seninle geziyor.", "Gece katıldı."][Math.floor(Math.random() * 3)]); return; }
    if (k === "pano") { $("hizli").hidden = !$("hizli").hidden; return; }
    gir(k);
  }
  function gir(k) {
    const t = document.querySelector(`.tabela[data-b="${k}"]`);
    if (!t) return;
    try { sessionStorage.setItem("tinkoGez", JSON.stringify({ x: P.x, y: P.y + 14 })); } catch (e) {}
    const W = sahne.offsetWidth, H = sahne.offsetHeight, kp = KAPI[k];
    cam.hedef = { z: cam.z * 1.7, px: (kp.x / IW) * W, py: (kp.y / IH) * H };
    document.body.classList.add("giriyor");
    setTimeout(() => { location.href = t.getAttribute("href") + location.search; }, azHareket ? 0 : 620);
  }

  addEventListener("keydown", (e) => {
    if (e.target.closest && e.target.closest("input,textarea")) return;
    const k = e.key.toLowerCase();
    const yonTusu = ["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k);
    if (!gezi) { if (yonTusu && genis() && e.key.startsWith("Arrow")) { e.preventDefault(); basla(); tus[k] = true; } return; }
    if (yonTusu) { e.preventDefault(); tus[k] = true; hedefYol = null; sonrakiGiris = null; }
    else if (k === "enter" || k === "e" || k === " ") { e.preventDefault(); etkiles(yakin); }
    else if (k === "escape") { if (!$("hizli").hidden) $("hizli").hidden = true; else bitir(); }
  });
  addEventListener("keyup", (e) => { tus[e.key.toLowerCase()] = false; });
  addEventListener("blur", () => Object.keys(tus).forEach((k) => (tus[k] = false)));

  // fareyle: zemine tıkla, oraya yürü
  sahne.addEventListener("click", (e) => {
    if (!gezi || e.target.closest(".tabela,.gez-ipucu")) return;
    const b = sahne.getBoundingClientRect();
    const x = ((e.clientX - b.left) / b.width) * IW, y = ((e.clientY - b.top) / b.height) * IH;
    const g = C.gece;
    if (Math.hypot(g.x - x, g.y - 20 - y) < 30) { hedefYol = yol([P.x, P.y], [g.x + 30, g.y]); sonrakiGiris = "gece"; return; }
    // en yakın yürünebilir noktayı bul
    let h = [x, y];
    if (!yurunur(x, y)) { let en = null; for (let d = 6; d < 140 && !en; d += 6) for (let a = 0; a < 6.28 && !en; a += 0.4) { const q = [x + Math.cos(a) * d, y + Math.sin(a) * d]; if (yurunur(q[0], q[1])) en = q; } if (!en) return; h = en; }
    hedefYol = yol([P.x, P.y], h); sonrakiGiris = null;
  });
  // gezideyken tabelaya tıkla: o binaya yürü, sonra gir
  document.querySelectorAll(".tabela").forEach((t) => t.addEventListener("click", (e) => {
    if (!gezi) return;
    e.preventDefault(); e.stopImmediatePropagation();
    const k = KAPI[t.dataset.b]; if (!k) return;
    hedefYol = yol([P.x, P.y], [k.x, k.y]); sonrakiGiris = hedefYol ? t.dataset.b : null;
    if (!hedefYol) gir(t.dataset.b);
  }, true));
  ipucu.addEventListener("click", (e) => { e.stopPropagation(); etkiles(yakin); });
  $("gezCik").addEventListener("click", bitir);
  document.querySelectorAll("[data-gez]").forEach((a) => a.addEventListener("click", (e) => { if (!genis()) return; e.preventDefault(); basla(); }));
  $("hizli").addEventListener("click", (e) => { if (e.target === $("hizli")) $("hizli").hidden = true; });

  // boştayken Tinko fareye bakar
  addEventListener("pointermove", (e) => {
    if (gezi || !genis() || e.target.closest(".tabela")) return;
    const b = sahne.getBoundingClientRect(), tx = b.left + (EV.x / IW) * b.width;
    const d = (e.clientX - tx) / innerWidth;
    C.bak(Math.abs(d) < 0.04 ? 0 : Math.max(-1, Math.min(1, d * 4)));
  });

  // ---------- her kare ----------
  C.her((dt) => {
    // kamera: gezide Tinko'yu izler, çıkınca yerine döner
    const W = sahne.offsetWidth, H = sahne.offsetHeight, L = sahne.offsetLeft, T = sahne.offsetTop, vw = innerWidth, vh = innerHeight;
    let hz = 1, htx = 0, hty = 0;
    if (gezi) {
      hz = Math.max(1.6, Math.min(2.2, vw / 900));
      if (cam.hedef) { hz = cam.hedef.z; htx = vw / 2 - L - cam.hedef.px * hz; hty = vh * 0.55 - T - cam.hedef.py * hz; }
      else {
        const px = (P.x / IW) * W, py = ((P.y - 60) / IH) * H;
        htx = Math.min(-L, Math.max(vw - L - W * hz, vw / 2 - L - px * hz));
        hty = Math.min(-T, Math.max(vh - T - H * hz, vh * 0.52 - T - py * hz));
      }
    }
    const f = Math.min(1, dt * (cam.hedef ? 5 : 3.2));
    cam.z += (hz - cam.z) * f; cam.tx += (htx - cam.tx) * f; cam.ty += (hty - cam.ty) * f;
    const hareketli = gezi || Math.abs(cam.z - 1) > 0.002 || Math.abs(cam.tx) > 0.5 || Math.abs(cam.ty) > 0.5;
    if (hareketli) {
      sahne.style.transition = "none";
      sahne.style.transform = `translate(${cam.tx}px, ${cam.ty}px) scale(${cam.z})`;
      sahne.style.setProperty("--z", cam.z);
      sahne.dataset.kamera = "1";
    } else if (sahne.dataset.kamera) { delete sahne.dataset.kamera; sahne.style.transform = ""; sahne.style.transition = ""; sahne.style.removeProperty("--z"); }

    if (balonSure > 0) { balonSure -= dt; if (balonSure <= 0) balon.hidden = true; }
    const s = C.derinlik(P.y);
    balon.style.left = (P.x / IW) * 100 + "%"; balon.style.top = ((P.y - 160 * s) / IH) * 100 + "%";
    if (!gezi || cam.hedef) { P.yuru = false; return; }

    // hareket
    let vx = (tus.arrowright || tus.d ? 1 : 0) - (tus.arrowleft || tus.a ? 1 : 0);
    let vy = (tus.arrowdown || tus.s ? 1 : 0) - (tus.arrowup || tus.w ? 1 : 0);
    if (!vx && !vy && hedefYol && hedefYol.length) {
      const [hx, hy] = hedefYol[0], dx = hx - P.x, dy = hy - P.y, d = Math.hypot(dx, dy);
      if (d < 5) { hedefYol.shift(); if (!hedefYol.length) { hedefYol = null; if (sonrakiGiris) { const k = sonrakiGiris; sonrakiGiris = null; etkiles(k); } } }
      else { vx = dx / d; vy = dy / d; }
    }
    const n = Math.hypot(vx, vy);
    if (n) {
      const hiz = 165 * s * dt, mx = (vx / n) * hiz, my = (vy / n) * hiz * 0.8;
      const ox = P.x, oy = P.y;
      if (yurunur(P.x + mx, P.y + my)) { P.x += mx; P.y += my; }
      else {
        if (yurunur(P.x + mx, P.y)) P.x += mx; if (yurunur(P.x, P.y + my)) P.y += my;
        // eğimli kenarda takılmasın: kenar boyunca kay
        if (P.x === ox && P.y === oy) { const a = Math.abs(mx) || Math.abs(my); for (const [qx, qy] of [[mx, -a], [mx, a], [-a, my], [a, my]]) { if ((qx || qy) && yurunur(P.x + qx * 0.7, P.y + qy * 0.7) && (qx * mx >= 0 && qy * my >= 0)) { P.x += qx * 0.7; P.y += qy * 0.7; break; } } }
      }
      P.yuru = P.x !== ox || P.y !== oy;
      if (Math.abs(vx) > 0.2) P.yon = Math.sign(vx);
      if (!P.yuru && hedefYol) { takili += dt; if (takili > 0.5) { hedefYol = null; sonrakiGiris = null; takili = 0; } } else takili = 0;
    } else P.yuru = false;

    // yakındaki kapı / pano / Gece
    const y = yakindaki();
    if (y !== yakin) {
      yakin = y;
      document.querySelectorAll(".tabela").forEach((t) => t.classList.toggle("yakin", t.dataset.b === y));
      if (y) {
        const ad = y === "gece" ? "Gece'yi sev" : y === "pano" ? "Kasaba haritası" : KAPI[y].gir;
        ipucu.innerHTML = "<kbd>ENTER</kbd>" + ad;
        ipucu.hidden = false;
      } else ipucu.hidden = true;
    }
    if (yakin) {
      const q = yakin === "gece" ? C.gece : yakin === "pano" ? { x: 1118, y: 540 } : KAPI[yakin];
      ipucu.style.left = (q.x / IW) * 100 + "%"; ipucu.style.top = ((q.y - (yakin === "gece" ? 50 : yakin === "pano" ? 0 : 20)) / IH) * 100 + "%";
    }
  });

  // içeriden kasabaya dönünce kaldığın yerden
  let donus = null;
  try { donus = JSON.parse(sessionStorage.getItem("tinkoGez") || "null"); } catch (e) {}
  if (donus && genis()) { const z = Math.max(1.6, Math.min(2.2, innerWidth / 900)); cam.z = z; basla(donus); }
  addEventListener("pageshow", (e) => { if (e.persisted) { cam.hedef = null; document.body.classList.remove("giriyor"); } });
  addEventListener("resize", () => { if (gezi && !genis()) bitir(); });
})();
