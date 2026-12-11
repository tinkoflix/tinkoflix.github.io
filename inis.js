// Tinko ana sayfası: kasabaya iniş.
// Sayfa aşağı kaydırıldıkça kamera sırayla binaların kapısına yaklaşır, bina renginde piksel piksel
// kapanır ve aynı noktadan o binanın içi açılır. Sonda Kasaba Gazetesi. Tinko konuşmaz; üstüne gelince göz kırpar.
// Kaynak şablon: konsept_inis/inis_sablon.js (ölçüler olcu.json'dan gömülür).
(function () {
  const IW = 1671, IH = 941;
  const SIRA = ["kutuphane", "atolye", "kule", "arcade", "sinema", "dukkan"];
  const AD = { kutuphane: "Kütüphane", atolye: "Atölye", kule: "Odak Kulesi", arcade: "Arcade", sinema: "Sinema", dukkan: "Dükkan", gazete: "Kasaba Gazetesi" };
  const RENK = { kutuphane: "#2f9e8f", atolye: "#5d7896", kule: "#2b4f9c", arcade: "#c04bd6", sinema: "#d9241f", dukkan: "#F21817", gazete: "#fbe7a8" };
  const KAPI = { kutuphane: [953, 440], atolye: [1240, 505], kule: [1420, 400], arcade: [1554, 500], sinema: [1420, 670], dukkan: [869, 690], gazete: [700, 150] };
  const OLCU = {"kutuphane":{"yuzey":[552,211,1054,477],"goz":[[420,567,17,15,"#f8ead5"],[458,563,13,11,"#fde4c2"]],"tinko":[395,515,150,310],"selam":"selam!","isik":[[322,165,120],[735,157,75],[1083,157,75],[1424,157,75]],"toz":[140,230,340,470],"buhar":[186,694],"parilti":[[168,522],[214,538],[150,548]]},"atolye":{"yuzey":[563,188,1048,480],"goz":[[459,550,16,13,"#fdedd7"],[496,548,15,12,"#fee9d0"]],"tinko":[425,500,140,330],"selam":"hmm...","isik":[[125,557,95]],"toz":[70,190,340,430],"parilti":[[118,472],[160,482],[96,490]],"tebtoz":[1005,560]},"kule":{"yuzey":[821,72,690,690],"goz":[[460,609,21,17,"#fdd7a3"],[501,614,15,9,"#fdd7a3"]],"tinko":[425,555,150,200],"selam":"şşt, çalışıyorum","isik":[[600,238,110],[609,595,90]],"parilti":[[128,498],[170,512]],"cark":[[480,360,66,24,16],[597,468,32,12,-8]]},"arcade":{"yuzey":[608,190,982,443],"goz":[[435,565,16,17,"#faecd8"],[472,564,13,10,"#fbeddc"]],"tinko":[400,515,150,330],"selam":"bir el?","isik":[[160,178,105],[470,105,150,"neon"],[1518,105,120,"neon"]],"renkdon":[[40,520,92,98],[172,528,82,84]],"parilti":[[298,545]]},"sinema":{"yuzey":[569,181,997,516],"goz":[[426,568,14,12,"#fbf0e3"],[464,567,14,11,"#fcecd9"]],"tinko":[395,510,190,330],"selam":"mısır?","isik":[[84,261,95]],"huzme":[[232,588],[232,606],[392,642],[392,548]],"parilti":[[244,437]],"cark":[[103,522,46,16,5],[193,583,32,12,5]]},"dukkan":{"yuzey":[586,219,1008,480],"goz":[[426,567,14,12,"#f9e9d4"],[463,565,14,11,"#fde8ca"]],"tinko":[395,515,160,330],"selam":"sürpriz!","isik":[[325,157,115],[748,148,70],[1091,148,70],[1431,148,70]],"toz":[90,200,380,400],"parilti":[[640,612,"#ffe27a"],[596,640,"#ffe27a"],[700,598,"#ffe27a"],[92,524],[196,558]]}};
  const SELAM = { kutuphane: ["selam!", "kartlar panoda"], atolye: ["hmm...", "sence kaç?"], kule: ["şşt, çalışıyorum", "25 dakika, söz"], arcade: ["bir el?", "skor yok, rahat ol"], sinema: ["mısır?", "film başlıyor"], dukkan: ["sürpriz!", "az kaldı"] };
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

function pikselSvg(n,renk,olcek){let h="";const dolu=(x,y)=>x>=0&&y>=0&&x<n&&y<n&&renk(x,y);
  for(let y=-1;y<=n;y++)for(let x=-1;x<=n;x++){const c=dolu(x,y);
    if(c)h+=`<rect x="${x+1}" y="${y+1}" width="1" height="1" fill="${c}"/>`;
    else if(dolu(x-1,y)||dolu(x+1,y)||dolu(x,y-1)||dolu(x,y+1))h+=`<rect x="${x+1}" y="${y+1}" width="1" height="1" fill="#1b1035"/>`;}
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${(n+2)*olcek}" height="${(n+2)*olcek}" viewBox="0 0 ${n+2} ${n+2}" shape-rendering="crispEdges">${h}</svg>`;}
const kalem=(o=3)=>pikselSvg(15,(x,y)=>{const d=x-y,t=x+y;if(Math.abs(d)>2)return 0;
  if(t<=1)return d===0?"#1b1035":0; if(t<=4)return Math.abs(d)<=1?(t<=2?"#3a2a55":"#f2c58c"):0; if(t<=6)return "#f2c58c";
  if(t<=20)return d===-2?"#b80f0f":d===2?"#ff5a52":"#F21817"; if(t<=22)return "#e9e4f5"; if(t<=26)return "#ff9db5"; return 0;},o);
const anahtar=(o=3)=>pikselSvg(16,(x,y)=>{const d=x-y,t=x+y;const cx=11.5,cy=11.5,r=Math.hypot(x-cx,y-cy);
  if(r<=4.2)return r<=1.6?0:(x+y>24?"#c98a1b":"#ffcf4a");
  if(Math.abs(d)<=1&&t>=1&&t<=17)return d===1?"#fff0b0":"#ffcf4a";
  if((t===4||t===5||t===8||t===9)&&d<=-2&&d>=-4)return "#ffcf4a"; return 0;},o);
  const veri = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  document.documentElement.style.setProperty("--imlec", veri(kalem(2)) + " 3 3, auto");
  document.documentElement.style.setProperty("--anahtar", veri(anahtar(2)) + " 3 3, pointer");

  const $ = (id) => document.getElementById(id);
  const iz = $("iz"), sabit = $("sabit"), sahne = $("sahne"), renk = $("renk"), karart = $("karart"), giris = $("giris"), sirada = $("sirada");
  const html = (kok, h) => { kok.insertAdjacentHTML("beforeend", h); return kok.lastElementChild; };

  // ---------- yüzey içerikleri (metinler iç sayfalardakilerle aynı) ----------
  const sira = (n) => `<span class="sira" style="--n:0"><i></i>BİNA 0${n} / 06</span>`;
  const yt = (id) => `href="https://youtu.be/${id}" target="_blank" rel="noopener"`;
  const ICERIK = {
    kutuphane: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(1)}<h2>Kütüphane</h2><p class="tanim">Videolarda anlattıklarımın tek sayfalık hali. İndir, yazdır, arkadaşına at.</p></div><div class="notk">Hepsi ücretsiz.<br>Üye olmak yok.</div></div>
      <div class="kartlar">${[["#001", "Sınav Haftası Kontrol Listesi", "#2f9e8f", "kartlar/sinav_haftasi_kontrol_listesi.pdf", "PDF İNDİR"], ["#002", "Cornell not sayfası", "#5d7896", "kutuphane.html", "KARTA BAK"], ["#003", "Enzim istifa etseydi", "#d9241f", "kutuphane.html", "KARTA BAK"], ["#004", "Buz suya batsaydı", "#2b4f9c", "kutuphane.html", "KARTA BAK"]].map((k, i) => `<a class="pk" href="${k[3]}" style="--n:${i + 2};--kr:${k[2]};--s:${5 + i * 1.3}s;--g:-${i * 1.1}s;--a:${-1.5 + i * .3}deg;--b:${1 + i * .25}deg"><i></i><b>${k[0]}</b><strong>${k[1]}</strong><span>${k[4]}</span></a>`).join("")}<a class="dg r" href="kutuphane.html" style="--n:7;margin-left:auto;align-self:flex-end">Bütün kartlar →</a></div></div>`,
    atolye: () => `<div class="ic gir"><div style="--n:0">${sira(2)}<h2>Atölye</h2><div class="cizgi"></div><p class="tanim">Durumunu seç, işine yarayacak taktiği bul.</p></div>
      <div class="siklar"><a data-s>1.000</a><a data-s class="d">1.200</a><a data-s>960</a><a data-s>1.150</a></div><span class="ipucu2">kafandan dene, bir şık seç ↑</span>
      <div class="soru" style="--n:2"><div><small>önce soru, sonra taktik:</small><div class="buyuk">25 × 48 = ?</div></div><div class="adimlar"><div style="--n:0">25 × 4 × 12</div><div style="--n:1">= 100 × 12</div><div style="--n:2">= <em>1.200</em></div></div></div><a class="tumu" href="atolye.html" style="--n:3">bütün taktikler →</a></div>`,
    kule: () => { let t = ""; for (let i = 0; i < 60; i++) t += `<span class="tik${i % 5 === 0 ? " b" : ""}" style="transform:rotate(${i * 6}deg) translateY(calc(var(--rr) * -1))"></span>`;
      return `${t}<div class="ibre"></div><div class="ic gir"><h2 style="--n:0">Odak Kulesi</h2><div class="sayi" style="--n:1">25<u>:</u>00</div><div class="secim" style="--n:2"><a class="acik" href="odak.html">25 / 5</a><a href="odak.html">40 / 10</a><a href="odak.html">50 / 10</a></div><a class="dg r" href="odak.html" style="--n:3">▶ SAYACI AÇ</a><p class="tanim" style="--n:4">Telefonu başka odaya bırak, süreyi seç.</p></div>`; },
    arcade: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(4)}<h2>Arcade</h2><p class="tanim">Videolardaki taktikleri oynayarak dene. Kayıt yok, süre yok, skor tablosu yok.</p></div><span class="jeton">▶ BİR OYUN SEÇ</span></div>
      <div class="oyunlar"><a class="oy" href="arcade.html" style="--n:2"><div class="mini">${[["7×8", 12, 0], ["25×4", 96, -.8], ["9×6", 190, -1.6]].map((s) => `<span class="s" style="left:${s[1]}px;--g:${s[2]}s">${s[0]}</span>`).join("")}</div><b>Kafadan Hesap</b><span>10 soru. Kâğıt kalem yok.</span><em>▶ OYNA</em></a>
      <a class="oy" href="arcade.html" style="--n:3"><div class="mini">${Array.from({ length: 18 }, (_, i) => `<span class="k" style="left:${10 + (i % 9) * 30}px;top:${14 + Math.floor(i / 9) * 30}px;--kr:${["#ff7de9", "#8ff3ff", "#FBFF0A"][i % 3]};--s:${1.3 + i % 4 * .5}s;--g:-${i * .37}s"></span>`).join("")}</div><b>Dikkat Testi</b><span>Dikkat videosundaki testler.</span><em>▶ OYNA</em></a>
      <a class="oy" href="arcade.html" style="--n:4"><div class="mini">${["A", "B", "C", "D"].map((s, i) => `<span class="s" style="left:${20 + i * 66}px;animation:none;top:20px;${i === 2 ? "color:#7CFF9B" : "opacity:.35;text-decoration:line-through"}">${s}</span>`).join("")}</div><b>Şık Eleme</b><span>Bilmediğin soruda yanlışları ayıkla.</span><em>▶ OYNA</em></a></div></div>`,
    sinema: () => `<div class="geri">3</div><div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(5)}<h2>Sinema</h2></div><p class="tanim" style="text-align:right;margin:0 0 6px">Bütün videolar burada. Bileti seç,<br>YouTube'da açılır.</p></div>
      <div class="film"><a class="afis" ${yt("OXIYhbgGoeQ")} style="--n:2"><span class="oynat"></span><small>VİZYONDA · 100 BİN ÖZEL</small><b>Merhaba, ben Tinko.<br>Sizden biri.</b></a>
      <div class="biletler">${[["Hiç çalışmadığın sınava bir gecede hazırlanma", "98TYRslAlIY"], ["Aşırı hızlı nasıl hesaplama yapılır?", "VEprphPmLoY"], ["Sınav haftası için ihtiyacın olan tek video", "0Is7sng9Lhw"], ["İngilizce öğrenmek aslında çok basit", "u0aeOM28KX0"]].map((v, i) => `<a class="bilet" ${yt(v[1])} style="--n:${i + 3}"><u>0${i + 1}</u><b>${v[0]}</b></a>`).join("")}<a class="dg" href="sinema.html" style="--n:7;align-self:flex-end">Bütün salonlar →</a></div></div></div>`,
    dukkan: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(6)}<h2>Dükkan</h2><p class="tanim">Vitrin hazırlanıyor. Masanda duracak, işine yarayacak birkaç şey geliyor.</p></div><a class="dg" href="dukkan.html" style="align-self:flex-start;margin-top:8px">Vitrine bak →</a></div>
      <div class="urunler">${[["Tinko Ajanda", "Sınav takvimi, haftalık plan, Pomodoro sayfaları.", "#F21817"], ["Sınav Haftası Paketi", "Plan, kontrol listesi ve tekrar kartları bir arada.", "#2b4f9c"], ["Ders kartları", "Kütüphane'deki kartların ders ders hali.", "#2f9e8f"]].map((u, i) => `<a class="ur" href="dukkan.html" style="--n:${i + 2};--kr:${u[2]}"><span class="damga">YAKINDA</span><div class="res" style="--g:-${i * .7}s"></div><b>${u[0]}</b><span>${u[1]}</span></a>`).join("")}</div></div>`,
  };
  const SINIF = { kutuphane: "", atolye: "tahta", kule: "kadran", arcade: "ekran2", sinema: "perde2", dukkan: "" };

  // ---------- katları kur ----------
  const kutu = (k, r, ek = "") => `<div class="c ${k}" style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;${ek}"></div>`;
  const KAT = SIRA.map((b, n) => {
    const o = OLCU[b], kat = html(sabit, `<section class="kat" data-b="${b}" style="--r:${RENK[b]}" aria-label="${AD[b]}"><div class="mk"><div class="mk-ic"></div></div><div class="golge"></div></section>`);
    const mk = kat.firstElementChild, ic = mk.firstElementChild; let h = `<img class="zemin" alt="" data-src="gorsel/ic/${b}.webp">`;
    (o.isik || []).forEach((r, i) => h += kutu("isik" + (r[3] === "neon" ? " neon" : ""), [r[0] - r[2], r[1] - r[2], r[2] * 2, r[2] * 2], `animation-delay:-${i * 1.7}s`));
    if (o.toz) { h += `<div class="c toz" style="left:${o.toz[0]}px;top:${o.toz[1]}px;width:${o.toz[2]}px;height:${o.toz[3]}px">`; for (let i = 0; i < 14; i++) h += `<i style="left:${(i * 61) % 100}%;top:${(i * 37 + 13) % 100}%;--s:${7 + i % 5 * 1.7}s;--g:-${(i * 1.9) % 9}s;--dx:${(i % 2 ? 1 : -1) * (8 + i % 4 * 6)}px"></i>`; h += "</div>"; }
    (o.parilti || []).forEach((r, i) => h += kutu("yildiz", [r[0], r[1], 9, 9], `--g:-${i * .9}s;--yr:${r[2] || "#fff6c8"}`));
    if (o.buhar) h += `<div class="c buhar" style="left:${o.buhar[0]}px;top:${o.buhar[1]}px">${[0, 1, 2].map((i) => `<i style="left:${i * 4 - 4}px;--g:-${i * 1.1}s;--dx:${i % 2 ? 6 : -5}px"></i>`).join("")}</div>`;
    if (o.huzme) h += `<div class="c huzme" style="left:0;top:0;width:${IW}px;height:${IH}px;clip-path:polygon(${o.huzme.map((p) => p[0] + "px " + p[1] + "px").join(",")})"></div>`;
    (o.renkdon || []).forEach((r, i) => h += kutu("renkdon", r, `animation-delay:-${i * 1.3}s;animation-duration:${3 + i}s`));
    (o.cark || []).forEach((r, i) => h += `<img class="c cark" alt="" data-src="gorsel/ic/${b}_cark${i}.webp" style="left:${r[0] - r[2]}px;top:${r[1] - r[2]}px;width:${r[2] * 2}px;height:${r[2] * 2}px;image-rendering:pixelated;animation:don ${Math.abs(r[4])}s steps(${r[3] * 4}) infinite ${r[4] < 0 ? "reverse" : "normal"}">`);
    ["gl", "gr"].forEach((s, i) => h += kutu("goz " + s, o.goz[i], `--ten:${o.goz[i][4]}`));
    const t = o.tinko; h += `<div class="c selam" style="left:${t[0] + t[2] * .5}px;top:${t[1] - 36}px">${SELAM[b][0]}</div><div class="tik-alan" style="left:${t[0]}px;top:${t[1]}px;width:${t[2] * .8}px;height:${t[3]}px"></div>`;
    ic.innerHTML = h;
    const y = o.yuzey, yz = html(ic, `<div class="yuzey ${SINIF[b]}" style="left:${y[0]}px;top:${y[1]}px;width:${y[2]}px;height:${y[3]}px;--r:${RENK[b]};--rr:${y[2] / 2 - 26}px">${ICERIK[b]()}</div>`);
    const ib = yz.querySelector(".ibre"); if (ib) ib.style.setProperty("--ry", -(y[2] / 2 - 8) + "px");
    // Tinko: üstüne gelince tek göz kırpar, tıklayınca balon değişir
    const alan = ic.querySelector(".tik-alan"), balon = ic.querySelector(".selam"); let kac = 0;
    alan.onpointerenter = () => mk.classList.add("uzerinde"); alan.onpointerleave = () => mk.classList.remove("uzerinde");
    alan.onclick = () => { kac++; balon.textContent = SELAM[b][kac % SELAM[b].length]; mk.classList.add("uzerinde"); clearTimeout(alan._z); alan._z = setTimeout(() => mk.classList.remove("uzerinde"), 1600); };
    return { b, kat, mk, ic, yz, yuklu: false };
  });
  // Atölye: şık seçimi
  const tahta = KAT[1].yz;
  tahta.querySelectorAll("[data-s]").forEach((a) => a.onclick = () => { if (a.classList.contains("d")) tahta.classList.add("cozuldu"); else { a.classList.remove("yanlis"); void a.offsetWidth; a.classList.add("yanlis"); } });

  // Gazete
  const gazete = html(sabit, `<section class="kat gazete" data-b="gazete" aria-label="Kasaba Gazetesi"><article class="gz"><header><span>SAYI 1 · ÜCRETSİZ</span><h2>KASABA GAZETESİ</h2><span>ARALIK 2026</span></header>
    <div class="govde"><div><span class="etiket">MANŞET</span><h3>Kasaba 100 bin kişi oldu</h3><p>Kasım'da yüz bininci komşumuz geldi. Hoş geldin, yerin hazır.</p><div class="foto"><small>MEYDAN, AKŞAMÜSTÜ</small></div></div>
    <aside><h4>BU SAYIDA</h4><a class="kucuk" href="https://youtu.be/OXIYhbgGoeQ" target="_blank" rel="noopener" style="--r:#d9241f"><b>VİZYONDA</b><strong>Merhaba, ben Tinko. Sizden biri.</strong></a><a class="kucuk" href="dukkan.html" style="--r:#F21817"><b>DÜKKAN</b><strong>Tinko Ajanda yolda</strong></a><a class="kucuk" href="ofis.html" style="--r:#8a8170"><b>OFİS</b><strong>Markalar için medya kiti</strong></a><p class="not"><b>Okur Köşesi</b> hazırlanıyor: videoların altına yazdıklarınızdan seçtiklerimiz burada yer alacak.</p></aside></div>
    <footer><span>© 2026 Tinko</span><a href="mailto:tinkoflix@gmail.com">tinkoflix@gmail.com</a><a href="https://www.youtube.com/@tinkobey" target="_blank" rel="noopener">YouTube</a><a href="https://www.instagram.com/tinkoflix/" target="_blank" rel="noopener">Instagram</a><span>Çerez yok, takip yok.</span></footer></article></section>`);
  const TUM = [...KAT, { b: "gazete", kat: gazete }], N = TUM.length;

  // yol çubuğu
  const yol = html(document.body, `<nav class="yol" aria-label="Kasaba yolu">${["Kasaba", ...TUM.map((k) => AD[k.b])].map((ad, i) => `<a href="#" data-i="${i}" style="--r:${i ? RENK[TUM[i - 1].b] : "#fff"}"><i></i>${ad}</a>`).join("")}</nav>`);

  // ---------- ölçüler ve kaydırma düzeni ----------
  let vw = 0, vh = 0, tel = false, U = 0, GEC = 0, DUR = 0, BAS = 0, s0 = 1, x0 = 0, y0 = 0, Bk = 48, nx = 0, ny = 0;
  const varis = (j) => BAS + j * (GEC + DUR) + GEC;          // j. katın tam açıldığı kaydırma konumu
  function olc() {
    vw = innerWidth; vh = innerHeight; tel = vw <= 760; U = vh;
    GEC = U * (tel ? .9 : 1.1); DUR = U * .7; BAS = U * .12;
    iz.style.height = varis(N - 1) + U * 1.45 + "px";
    iz.querySelectorAll(".dur").forEach((d) => d.remove());
    html(iz, `<div class="dur" style="top:0"></div>`); for (let j = 0; j < N; j++) html(iz, `<div class="dur" style="top:${varis(j) + DUR * .3}px"></div>`);
    // kasaba: açılış kadrajı
    if (tel) { s0 = vh / IH; x0 = Math.min(0, Math.max(vw - IW * s0, vw / 2 - .7 * IW * s0)); y0 = 0; }
    else { s0 = Math.max(vw / IW, vh / IH) * 1.02; x0 = (vw - IW * s0) * .62; y0 = (vh - IH * s0) * .5; }
    Bk = Math.max(26, Math.round(vw / 40)); nx = Math.ceil(vw / Bk); ny = Math.ceil(vh / Bk);
    // iç mekânlar: Tinko + yüzey ekrana sığacak kadar yakın
    KAT.forEach((k) => {
      const o = OLCU[k.b], y = o.yuzey, t = o.tinko; let s, tx, ty;
      if (tel) {
        if (k.yz.parentNode !== k.kat) k.kat.appendChild(k.yz);
        const bh = vh * .44; s = Math.max((bh - 50) / (t[3] + 70), bh / IH);
        tx = Math.min(0, Math.max(vw - IW * s, 30 - (t[0] - 26) * s)); ty = Math.min(0, Math.max(bh - IH * s, 56 - (t[1] - 44) * s));
      } else {
        if (k.yz.parentNode !== k.ic) k.ic.appendChild(k.yz);
        const F = [t[0] - 24, y[1] - (k.b === "kule" ? 16 : 66), y[0] + y[2] + 30, Math.max(t[1] + t[3], y[1] + y[3]) + 30];
        const A = [58, 62, vw - 14, vh - 40], Fw = F[2] - F[0], Fh = F[3] - F[1];
        s = Math.max(Math.min((A[2] - A[0]) / Fw, (A[3] - A[1]) / Fh), vw / IW, vh / IH);
        tx = Math.min(0, Math.max(vw - IW * s, A[0] + (A[2] - A[0] - Fw * s) / 2 - F[0] * s));
        ty = Math.min(0, Math.max(vh - IH * s, A[1] + (A[3] - A[1] - Fh * s) / 2 - F[1] * s));
      }
      k.mk.style.transform = `translate(${tx}px,${ty}px) scale(${s})`;
    });
    ciz();
  }

  // piksel perde: merkezden büyüyen, kenarı sıralı titreşimli (Bayer) kare bloklar
  const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  function perde(r, cx, cy) {
    let d = "";
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      let q = (r - Math.hypot(x - cx, (y - cy) * 1.05)) / 5; if (q <= 0) continue; if (q > 1) q = 1;
      const es = (BAYER[y % 4][x % 4] + .5) / 16, w = q >= 1 ? Bk + 1 : (q > es ? Math.max(8, Math.round(Bk * Math.min(1, q * 1.25) / 8) * 8) : 0); if (!w) continue;
      const o = (Bk - w) / 2; d += `M${x * Bk + o} ${y * Bk + o}h${w}v${w}h${-w}z`;
    }
    return `path('${d || "M0 0"}')`;
  }
  const kis = (v) => Math.max(0, Math.min(1, v));
  function goster(el, r, Rm, cx, cy, tur) {
    if (r <= 0) { el.style.display = "none"; return false; }
    el.style.display = tur || "block"; el.style.clipPath = r >= Rm * .999 ? "none" : perde(r, cx, cy); return true;
  }
  function yukle(k) { if (!k || k.yuklu || !k.ic) return; k.yuklu = true; k.ic.querySelectorAll("img[data-src]").forEach((i) => { i.src = i.dataset.src; }); }

  let sonJ = -2, sonAcik = -2, sonYol = -1;
  function ciz() {
    const y = scrollY, yerel = y - BAS;
    let j = Math.max(0, Math.min(N - 1, Math.floor(yerel / (GEC + DUR)))), p = kis((yerel - j * (GEC + DUR)) / GEC);
    if (yerel < 0) { j = 0; p = 0; }
    if (azHareket) p = p < .5 ? 0 : 1;
    const k = TUM[j], kapi = KAPI[k.b], cxs = vw / 2, cys = vh * .55, Rm = Math.hypot(nx, ny) / 2 + 7, cx = cxs / Bk - .5, cy = cys / Bk - .5;
    // kasaba kamerası: kapıya doğru dolly
    const e = 1 - Math.pow(1 - kis(p / .6), 3), z = s0 + (s0 * 2.6 - s0) * e;
    const bx = x0 + kapi[0] * s0, by = y0 + kapi[1] * s0, sx = bx + (cxs - bx) * e, sy = by + (cys - by) * e;
    sahne.style.transform = `translate(${sx - kapi[0] * z}px,${sy - kapi[1] * z}px) scale(${z})`;
    sahne.style.setProperty("--z", z / (tel ? .8 : 1)); sahne.style.setProperty("--ortu-a", 1 - e);
    karart.style.opacity = .3 * e;
    // önceki kat çekilir, renk perdesi kapanır, yeni kat açılır
    const rCik = (1 - kis(p / .3)) * Rm, rRenk = kis((p - .22) / .38) * Rm, rIc = kis((p - .56) / .44) * Rm;
    TUM.forEach((t, i) => {
      const tur = t.b === "gazete" ? "flex" : "block";
      if (i === j) goster(t.kat, rIc, Rm, cx, cy, tur);
      else if (i === j - 1 && p < .3) goster(t.kat, rCik, Rm, cx, cy, tur);
      else t.kat.style.display = "none";
    });
    if (goster(renk, rIc >= Rm * .999 ? 0 : rRenk, Rm, cx, cy)) renk.style.background = RENK[k.b];
    // içerik: varınca girer, ayrılınca sıfırlanır
    const acik = p >= .92 ? j : (p < .3 && j > 0 ? j - 1 : -1);
    if (acik !== sonAcik) { TUM.forEach((t, i) => t.kat.classList.toggle("acik", i === acik)); sonAcik = acik;
      
      const sn = TUM[acik + 1]; sirada.style.opacity = sn ? 1 : 0; if (sn) { sirada.style.setProperty("--s", RENK[sn.b]); sirada.lastChild.textContent = (acik < 0 ? "KAYDIR · " : "SIRADA · ") + AD[sn.b].toLocaleUpperCase("tr") + " ↓"; } }
    const yi = yerel < 0 ? 0 : (p >= .5 ? j + 1 : j); if (yi !== sonYol) { sonYol = yi; [...yol.children].forEach((a, i) => { a.classList.toggle("simdi", i === yi); a.classList.toggle("gecti", i < yi); }); }
    if (j !== sonJ) { sonJ = j; yukle(TUM[j]); yukle(TUM[j + 1]); }
    const ga = j === 0 ? 1 - kis(y / (U * .35)) : 0; giris.style.opacity = ga; giris.style.pointerEvents = ga > .5 ? "" : "none";
    yol.style.opacity = y > U * .2 ? 1 : 0;
  }
  let bekle = false;
  addEventListener("scroll", () => { if (bekle) return; bekle = true; requestAnimationFrame(() => { bekle = false; ciz(); }); }, { passive: true });
  addEventListener("resize", olc);

  // ---------- gezinme: tabela, yol çubuğu, düğme ----------
  const git = (i) => scrollTo({ top: i <= 0 ? 0 : varis(i - 1) + DUR * .3, behavior: azHareket ? "auto" : "smooth" });
  yol.onclick = (e) => { const a = e.target.closest("a"); if (!a) return; e.preventDefault(); git(+a.dataset.i); };
  document.querySelectorAll(".tabela").forEach((t) => { const i = SIRA.indexOf(t.dataset.b); if (i >= 0) t.addEventListener("click", (e) => { e.preventDefault(); git(i + 1); }); });
  document.querySelectorAll("[data-in]").forEach((d) => d.addEventListener("click", (e) => { e.preventDefault(); git(1); }));
  document.querySelector(".logo").addEventListener("click", (e) => { e.preventDefault(); git(0); });
  addEventListener("keydown", (e) => { if (e.target.closest("input,textarea")) return; const s = sonAcik + 1;
    if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); git(Math.min(N, s + 1)); }
    if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); git(Math.max(0, s - 1)); } });
  if (location.hash) { const i = SIRA.indexOf(location.hash.slice(1)); if (i >= 0) setTimeout(() => scrollTo(0, varis(i) + DUR * .3), 0); }

  olc();
  window.Inis = { git, varis: (j) => varis(j) + DUR * .3 };
})();
