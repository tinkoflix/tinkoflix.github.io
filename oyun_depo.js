// Sandık Deposu: kütüphanenin deposunda Tinko kitap sandıklarını sarı işaretlere iter (Sokoban).
// Süre, sayaç, hamle sayısı yok; sınırsız geri al. Kasabadan açılır: kasaba.js bu dosyayı ilk girişte indirir ve gz'yi verir.
// Seviyeler: # duvar, . hedef, $ sandık, * hedefte sandık, @ Tinko, + hedefte Tinko. Hepsi konsept_inis/depo_coz.cjs ile çözülür.
(function () {
  "use strict";
  const SEVIYE = [
    ["########", "#      #", "# @$  .#", "#      #", "########"],
    ["#######", "#.    #", "# ##  #", "#   $ #", "#  @  #", "#######"],
    ["  ####", "###  ###", "#..    #", "# #  #@#", "# $$   #", "###  ###", "  ####"],
    ["########", "#.     #", "#.#  #@#", "#. $ $ #", "#  ##$ #", "#      #", "########"],
    [" #######", "##. #  ##", "#..     #", "#  # #$@#", "#   $ $ #", "##     ##", " #######"],
    ["########", "#@ #...#", "# $$   #", "## #   #", "#   $  #", "#   #  #", "########"],
    ["  ######", "###  ..###", "# $   .. #", "# ## ##  #", "# $    $ #", "#@ # $ ###", "####  ##", "   ####"],
    ["##########", "#.   #   #", "#..@ $   #", "#.##  ## #", "#      $ #", "#  # $ $ #", "##   #  ##", " ########"],
  ];
  const IPUCU = ["Sandığı sarı işarete it.", "Sandık çekilmez: arkasına dolan."];
  const K = 16, D4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const KITAP = ["#F21817", "#FBFF0A", "#2f9e8f", "#8B5CF6", "#fff8e8", "#F59E0B", "#4aa8ff", "#3ddc6f"];
  const sacma = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) % 1000; };

  function seviyeOku(sat) {
    const H = sat.length, W = Math.max.apply(null, sat.map((s) => s.length)), duvar = new Uint8Array(W * H), hedef = new Uint8Array(W * H), kutu = []; let p = [1, 1];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const h = sat[y][x] || " ", i = y * W + x; if (h === "#") duvar[i] = 1; if (h === "." || h === "*" || h === "+") hedef[i] = 1; if (h === "$" || h === "*") kutu.push([x, y]); if (h === "@" || h === "+") p = [x, y]; }
    const ic = new Uint8Array(W * H), s = [p[1] * W + p[0]]; ic[s[0]] = 1;   // iç zemin: Tinko'nun durduğu yerden yayılır; dışarıda kalan boşluk çizilmez
    while (s.length) { const q = s.pop(), x = q % W, y = (q / W) | 0; for (const d of D4) { const nx = x + d[0], ny = y + d[1]; if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue; const n = ny * W + nx; if (!duvar[n] && !ic[n]) { ic[n] = 1; s.push(n); } } }
    return { W, H, duvar, hedef, ic, kutu, p };
  }

  function depo(gz) {
    const tuval = gz.tuval, c = gz.c, dk = gz.dk, arka = document.createElement("canvas");
    let yo = 2, w = 0, h = 0, ox = 0, oy = 0, hazir = false, gx = -1, VW = 0, VH = 0;
    let no = 0, L = null, px = 0, py = 0, yon = 0, kutu = [], gecmis = [], adimNo = 0;
    let an = null, bekleyen = null, tekrar = 0, onceki = [0, 0], secim = [0, 0], bitisZ = 0, kart = false, d0 = null, cozuldu = false;
    let acik = 0; { const k = gz.oku("depo", null); if (k && k.n > 0) acik = Math.max(0, Math.min(SEVIYE.length, Math.floor(k.n))); }   // çözülen seviye sayısı (yalnız bu cihazda)

    const hucre = (x, y) => x < 0 || y < 0 || x >= L.W || y >= L.H ? -1 : y * L.W + x;
    const duvarMi = (x, y) => { const i = hucre(x, y); return i < 0 || !!L.duvar[i] || !L.ic[i]; };
    const kutuNo = (x, y) => { for (let i = 0; i < kutu.length; i++) if (kutu[i][0] === x && kutu[i][1] === y) return i; return -1; };
    const hudYaz = () => {
      gz.baslik((VW && VW < 520 ? "DEPO " : "SANDIK DEPOSU · ") + (no + 1) + " / " + SEVIYE.length);
      const d = [["geri", "↶ Geri al", "z"], ["bastan", "↻ Baştan", "r"]]; if (no > 0) d.push(["onceki", "◂", ""]); if (no < Math.min(acik, SEVIYE.length - 1)) d.push(["sonraki", "▸", ""]); gz.dugmeler(d);
    };
    function seviyeAc(i) {
      no = Math.max(0, Math.min(SEVIYE.length - 1, i)); L = seviyeOku(SEVIYE[no]); px = L.p[0]; py = L.p[1]; yon = 0; kutu = L.kutu.map((k) => [k[0], k[1]]);
      gecmis = []; an = null; bekleyen = null; tekrar = 0; bitisZ = 0; kart = false; cozuldu = false; hudYaz(); if (hazir) yerles();
    }
    function yerles() {   // ölçeği seçer (tam sayı; dar ekranda küçük seviye daha iri görünür), seviyeyi üst çubukla alttaki kol arasına ortalar, değişmeyen katmanı (zemin, duvar, hedef) bir kez çizer
      const yeni = Math.max(1, Math.min(5, Math.floor((VW - 6) / (L.W * K)), Math.floor((VH - gz.ust() - gz.alt() - 8) / (L.H * K + 26))));
      if (yeni !== yo || tuval.width !== Math.ceil(VW / yeni) * 2 || tuval.height !== Math.ceil(VH / yeni) * 2) { yo = yeni; w = Math.ceil(VW / yo); h = Math.ceil(VH / yo); tuval.width = w * 2; tuval.height = h * 2; tuval.style.width = w * yo + "px"; tuval.style.height = h * yo + "px"; }
      const ust = gz.ust() / yo, alan = (h * yo - gz.ust() - gz.alt()) / yo, LW = L.W * K, LH = L.H * K;
      ox = Math.round((w - LW) / 2); oy = Math.round(ust + Math.max(0, (alan - LH - 26) / 2) + 12);   // üstte Gece'ye, altta ipucu satırına yer
      arka.width = tuval.width; arka.height = tuval.height; const a = arka.getContext("2d"); a.setTransform(2, 0, 0, 2, 0, 0); a.imageSmoothingEnabled = false;
      dk(a, 0, 0, w, h, "#1b1035");
      for (let y = ((oy % K) + K) % K - K; y < h; y += K) for (let x = ((ox % 32) + 32) % 32 - 32 + (((Math.round((y - oy) / K) % 2) + 2) % 2 ? 16 : 0); x < w; x += 32) dk(a, x, y, 31, 15, "#1f1340");   // deponun taş zemini (seviyenin dışı)
      const dv = (x, y) => { const i = hucre(x, y); return i >= 0 && !!L.duvar[i]; }, icMi = (x, y) => { const i = hucre(x, y); return i >= 0 && !!L.ic[i]; };
      const komsu = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (icMi(x + dx, y + dy)) return true; return false; };
      const cizilen = (x, y) => dv(x, y) && komsu(x, y);
      for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) {
        const X = ox + x * K, Y = oy + y * K, s = sacma(x + no * 31, y + no * 17);
        if (icMi(x, y)) {   // ahşap zemin: iki sıra tahta, derzler kaydırmalı
          dk(a, X, Y, K, K, "#9a6638"); dk(a, X, Y, K, 1, "#ad7848"); dk(a, X, Y + 8, K, 1, "#ad7848"); dk(a, X, Y + 7, K, 1, "#74471f"); dk(a, X, Y + 15, K, 1, "#74471f");
          dk(a, X + (s % 2 ? 5 : 11), Y + 1, 1, 6, "#74471f"); dk(a, X + (s % 3 ? 3 : 9), Y + 9, 1, 6, "#74471f"); if (s % 4 === 0) dk(a, X + 2 + (s % 9), Y + 4, 2, 1, "#85552b"); if (s % 7 === 0) dk(a, X + 4 + (s % 8), Y + 12, 2, 1, "#85552b");
        } else if (cizilen(x, y)) {
          dk(a, X, Y, K, K, "#33204f"); if (!cizilen(x, y - 1)) dk(a, X, Y, K, 1, "#4f3672");
          if (icMi(x, y + 1)) {   // önü odaya bakan duvar: kitap rafı
            dk(a, X, Y + 4, K, 1, "#241536"); dk(a, X, Y + 5, K, 11, "#3b2318"); dk(a, X, Y + 6, K, 9, "#1d110c");
            for (let bx = X, n = 0; bx < X + K; n++) { const t = sacma(x * 16 + n + no * 7, y * 5 + 3), en = Math.min(2 + (t % 2), X + K - bx), boy = 5 + ((t >> 1) % 4); if ((t >> 6) % 6) { dk(a, bx, Y + 15 - boy, en, boy, KITAP[(t >> 3) % KITAP.length]); dk(a, bx, Y + 16 - boy, en, 1, "rgba(255,255,255,.3)"); if (en > 1) dk(a, bx + en - 1, Y + 15 - boy, 1, boy, "rgba(27,16,53,.28)"); } bx += en; }
            dk(a, X, Y + 15, K, 1, "#5a3a22");
          } else { dk(a, X, Y + 7, K, 1, "#2a1838"); dk(a, X + (s % 2 ? 4 : 10), Y + 1, 1, 6, "#2a1838"); dk(a, X + (s % 3 ? 12 : 6), Y + 8, 1, 8, "#2a1838"); }
          if (!cizilen(x - 1, y) && !icMi(x - 1, y)) dk(a, X, Y, 1, K, "#120a24"); if (!cizilen(x + 1, y) && !icMi(x + 1, y)) dk(a, X + K - 1, Y, 1, K, "#120a24");
          if (!cizilen(x, y - 1) && !icMi(x, y - 1)) dk(a, X, Y - 1, K, 1, "#120a24"); if (!cizilen(x, y + 1) && !icMi(x, y + 1)) dk(a, X, Y + K, K, 2, "#120a24");
        }
      }
      gx = -1; for (let x = L.W - 2; x > 0; x--) if (L.duvar[x] && L.duvar[x - 1] && komsu(x, 0) && komsu(x - 1, 0)) { gx = x; break; }   // Gece üst duvarın üstünde oturur; yanında küçük bir fener
      if (gx >= 0) { const fx = ox + gx * K - 7, fy = oy - 9; dk(a, fx, fy + 1, 5, 8, "#2a1838"); dk(a, fx + 1, fy, 3, 1, "#2a1838"); dk(a, fx + 1, fy + 2, 3, 5, "#FBFF0A"); dk(a, fx + 2, fy + 3, 1, 3, "#fff8e8"); dk(a, fx, fy + 8, 5, 1, "#5a3a22"); }
      for (let y = 0; y < L.H; y++) for (let x = 0; x < L.W; x++) if (icMi(x, y)) {
        const X = ox + x * K, Y = oy + y * K;
        if (dv(x, y - 1)) dk(a, X, Y, K, 3, "rgba(27,16,53,.32)"); if (dv(x - 1, y)) dk(a, X, Y, 2, K, "rgba(27,16,53,.2)");
        if (L.hedef[y * L.W + x]) {   // hedef: sarı köşe işaretleri
          dk(a, X + 3, Y + 3, 10, 10, "rgba(27,16,53,.2)");
          for (const q of [[2, 2, 1, 1], [13, 2, -1, 1], [2, 13, 1, -1], [13, 13, -1, -1]]) { const hx = X + q[0], hy = Y + q[1]; dk(a, q[2] > 0 ? hx : hx - 4, q[3] > 0 ? hy : hy - 1, 5, 2, "#FBFF0A"); dk(a, q[2] > 0 ? hx : hx - 1, q[3] > 0 ? hy : hy - 4, 2, 5, "#FBFF0A"); }
        }
      }
    }
    function sandikCiz(X, Y, hedefte) {
      dk(c, X + 1, Y + 13, 14, 3, "rgba(27,16,53,.32)");
      dk(c, X + 1, Y - 1, 14, 15, "#2a1838");
      dk(c, X + 2, Y, 12, 4, hedefte ? "#f0c27c" : "#e2aa66"); dk(c, X + 2, Y, 12, 1, "#f8dba6"); dk(c, X + 7, Y + 1, 2, 3, "#c4853f");
      dk(c, X + 2, Y + 5, 12, 8, "#c4853f"); dk(c, X + 2, Y + 5, 2, 8, "#a86c2e"); dk(c, X + 12, Y + 5, 2, 8, "#a86c2e"); dk(c, X + 4, Y + 12, 8, 1, "#a86c2e");
      if (hedefte) { dk(c, X + 4, Y + 6, 8, 6, "#22C55E"); dk(c, X + 4, Y + 11, 8, 1, "#15803d"); for (const q of [[5, 8], [6, 9], [7, 8], [8, 7], [9, 6]]) dk(c, X + q[0], Y + q[1], 1, 2, "#fff"); }
      else { dk(c, X + 5, Y + 6, 6, 5, "#F21817"); dk(c, X + 5, Y + 6, 1, 5, "#a80f10"); dk(c, X + 6, Y + 10, 5, 1, "#fff8e8"); dk(c, X + 7, Y + 7, 3, 1, "#ff8a86"); }
    }
    const etiket = (metin, mx, y, zemin, yazi) => { c.font = "10px Jersey, monospace"; c.textBaseline = "top"; const tw = Math.ceil(c.measureText(metin).width) + 10, x = Math.round(mx - tw / 2); dk(c, x - 1, y - 1, tw + 2, 14, "#2a1838"); dk(c, x, y, tw, 12, zemin); c.fillStyle = yazi; c.fillText(metin, x + 5, y + 1); };

    function kaydet() { gecmis.push([px, py, yon, kutu.map((k) => [k[0], k[1]])]); if (gecmis.length > 2000) gecmis.shift(); }
    function adim(dx, dy) {
      if (an || bitisZ > 0 || kart) return; yon = dx < 0 ? 1 : dx > 0 ? 2 : dy < 0 ? 3 : 0;
      const tx = px + dx, ty = py + dy; if (duvarMi(tx, ty)) return; const k = kutuNo(tx, ty); let kf = null;
      if (k >= 0) { const ix = tx + dx, iy = ty + dy; if (duvarMi(ix, iy) || kutuNo(ix, iy) >= 0) return; kaydet(); kf = [tx, ty]; kutu[k][0] = ix; kutu[k][1] = iy; gz.ses("pop"); if (L.hedef[iy * L.W + ix]) { gz.nota(660, 660, .07, "square", .04, .06); gz.nota(990, 990, .11, "square", .04, .13); } }
      else { kaydet(); gz.ses("adim"); }
      an = { t: 0, sure: gz.az() ? 0 : .09, o: [px, py], k, kf }; px = tx; py = ty; adimNo++;
    }
    function bittiMi() {
      if (cozuldu || !kutu.every((k) => L.hedef[k[1] * L.W + k[0]])) return; cozuldu = true; bitisZ = 1.1; gz.ses("dogru");
      if (no + 1 > acik) { acik = no + 1; gz.yaz("depo", { n: acik }); }
    }
    function geriAl() { if (bitisZ > 0 || kart) return; const g = gecmis.pop(); if (!g) return; an = null; bekleyen = null; px = g[0]; py = g[1]; yon = g[2]; kutu = g[3]; }

    const oyun = {
      boyut(vw, vh) {
        const dar = VW ? VW < 520 : null; VW = vw; VH = vh; hazir = true; yerles(); if (dar !== (VW < 520)) hudYaz();   // dar ekranda başlık kısalır
      },
      kare(dt, T) {
        if (!hazir) return;
        // --- girdi: basılı tutulan yön önce bir adım, 0,22 sn sonra 0,13 sn'de bir yineler
        const y = gz.yon(), dx = y[0], dy = y[1]; let s = [0, 0];
        if (dx && dy) s = !onceki[0] ? [dx, 0] : !onceki[1] ? [0, dy] : secim[0] ? [dx, 0] : [0, dy]; else if (dx) s = [dx, 0]; else if (dy) s = [0, dy];
        if (s[0] !== secim[0] || s[1] !== secim[1]) { if (s[0] || s[1]) { bekleyen = s; tekrar = .22; } }
        else if (s[0] || s[1]) { tekrar -= dt; if (tekrar <= 0) { bekleyen = s; tekrar = .13; } }
        onceki = [dx, dy]; secim = s;
        if (an) { an.t += dt; if (an.t >= an.sure) { an = null; bittiMi(); } }
        if (!an && bekleyen) { const b = bekleyen; bekleyen = null; adim(b[0], b[1]); if (an && !an.sure) { an = null; bittiMi(); } }
        if (bitisZ > 0) { bitisZ -= dt; if (bitisZ <= 0) { bitisZ = 0; if (no === SEVIYE.length - 1) { kart = true; hudYaz(); } else seviyeAc(no + 1); } }
        // --- çizim
        c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = false; c.drawImage(arka, 0, 0, w, h);
        const q = an && an.sure ? Math.min(1, an.t / an.sure) : 1, tfx = an ? an.o[0] + (px - an.o[0]) * q : px, tfy = an ? an.o[1] + (py - an.o[1]) * q : py;
        const sira = kutu.map((k, i) => { let kx = k[0], ky = k[1]; if (an && an.k === i) { kx = an.kf[0] + (k[0] - an.kf[0]) * q; ky = an.kf[1] + (k[1] - an.kf[1]) * q; } return [ky, 0, kx, L.hedef[k[1] * L.W + k[0]] && !(an && an.k === i)]; });
        sira.push([tfy, 1, tfx, 0]); sira.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
        // Gece üst duvarın üstünden izler
        if (gx >= 0) { const lx = ox + gx * K - 4, ly = oy - 5, tit = .05 * Math.sin(T * 2.6); c.globalCompositeOperation = "lighter"; c.fillStyle = "#ffb04a"; c.globalAlpha = .17 + tit; c.beginPath(); c.arc(lx + 6, ly - 2, 22, 0, 7); c.fill(); c.globalAlpha = .2 + tit; c.beginPath(); c.arc(lx, ly, 10, 0, 7); c.fill(); c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; gz.kediCiz(c, ox + gx * K + 8, oy + 1, T, tfx < gx ? -1 : 1, false); }
        for (const e of sira) { if (e[1]) gz.tinkoCiz(c, ox + e[2] * K + 8, oy + e[0] * K + 14, yon, an && an.sure ? 1 + (adimNo % 2) : 0); else sandikCiz(Math.round(ox + e[2] * K), Math.round(oy + e[0] * K), !!e[3]); }
        const mx = ox + L.W * K / 2, altY = oy + L.H * K + 5;
        if (cozuldu && !kart) { const z = bitisZ > .98 ? 3 : bitisZ > .9 ? 1 : 0; etiket("DEPO " + (no + 1) + " TAMAM", mx, Math.round(oy + L.H * K / 2 - 7) - z, "#FBFF0A", "#2a1838"); }
        else if (!kart && IPUCU[no] && no >= acik) { c.font = "10px Jersey, monospace"; c.textBaseline = "top"; const tw = c.measureText(IPUCU[no]).width, x = Math.round(mx - tw / 2); c.fillStyle = "#120a24"; c.fillText(IPUCU[no], x + 1, altY + 1); c.fillStyle = "#fff8e8"; c.fillText(IPUCU[no], x, altY); }
        if (kart) {   // sekiz depo da bitti: sade kart, A ile kasabaya dönülür
          dk(c, 0, 0, w, h, "rgba(27,16,53,.72)"); const kw = Math.min(168, w - 16), kh = 66, x = Math.round((w - kw) / 2), yy = Math.round(gz.ust() / yo + ((h * yo - gz.ust() - gz.alt()) / yo - kh) / 2);
          dk(c, x + 4, yy + 5, kw, kh, "rgba(0,0,0,.35)"); dk(c, x - 2, yy - 2, kw + 4, kh + 4, "#2a1838"); dk(c, x, yy, kw, kh, "#fff8e8"); dk(c, x, yy, kw, 3, "#F21817");
          c.textBaseline = "top"; c.fillStyle = "#2a1838"; c.font = "20px Jersey, monospace"; let m = "Depo tamam."; c.fillText(m, Math.round(w / 2 - c.measureText(m).width / 2), yy + 9);
          c.font = "10px Jersey, monospace"; m = "Raflar yerinde."; c.fillStyle = "#5a3a22"; c.fillText(m, Math.round(w / 2 - c.measureText(m).width / 2), yy + 30);
          etiket((gz.kollu() ? "A" : gz.kaba ? "DOKUN" : "E") + " · KASABAYA DÖN", w / 2, yy + 46 - (Math.floor(T * 2.5) % 2), "#FBFF0A", "#2a1838");
        }
      },
      a(bas) { if (bas && kart) gz.bitir(); },
      dugme(ad) {
        if (ad === "geri") geriAl();
        else if (ad === "bastan") { if (kart) return seviyeAc(no); if (bitisZ > 0) return; gecmis = []; an = null; bekleyen = null; px = L.p[0]; py = L.p[1]; yon = 0; kutu = L.kutu.map((k) => [k[0], k[1]]); }
        else if (ad === "onceki") { if (kart) seviyeAc(no); else if (no > 0) seviyeAc(no - 1); }
        else if (ad === "sonraki") { if (no < Math.min(acik, SEVIYE.length - 1)) seviyeAc(no + 1); }
      },
      dokun(tip, x, y) {   // kol kapalıyken: parmağı kaydırdıkça o yöne adım
        if (tip === "bas") { d0 = [x, y, false]; return; } if (!d0) return;
        if (tip === "kay") { const ex = x - d0[0], ey = y - d0[1], esik = Math.max(22, yo * 11); if (Math.abs(ex) >= esik || Math.abs(ey) >= esik) { bekleyen = Math.abs(ex) > Math.abs(ey) ? [Math.sign(ex), 0] : [0, Math.sign(ey)]; d0 = [x, y, true]; } }
        else if (tip === "birak") { const kaydi = d0[2]; d0 = null; if (!kaydi && kart) gz.bitir(); }
      },
      kapat() { an = null; bekleyen = null; d0 = null; hazir = false; },
      durum() { return { no, acik, p: [px, py], kutu: kutu.map((k) => [k[0], k[1]]), geri: gecmis.length, cozuldu, kart, yer: [ox, oy, yo, w, h, L.W, L.H] }; },   // testler için
    };
    seviyeAc(acik < SEVIYE.length ? acik : 0);   // ilk çözülmemiş seviye; hepsi bittiyse baştan gezilir
    return oyun;
  }

  if (typeof window !== "undefined") (window.TinkoOyun = window.TinkoOyun || {}).depo = depo;
  if (typeof module !== "undefined") module.exports = { SEVIYE };
})();
