// Tinko ana sayfası: kasabaya iniş (tur 10).
// Sayfa kaymaz. Tekerlek / ok tuşu / kaydırma hareketi ya da bir tabela, kamerayı o binanın kapısına götürür;
// ekran bina renginde piksel piksel kapanır ve aynı noktadan içerisi açılır. Geçiş her zaman doğrudan hedefe gider,
// aradaki binalardan geçmez. Bütün içerik (kartlar, sayaç, oyun, videolar) iç mekânın yüzeyinde durur; ayrı sayfa yok.
// Kaynak şablon: konsept_inis/inis_sablon.js (ölçüler olcu.json'dan gömülür).
(function () {
  const IW = 1671, IH = 941;
  const SIRA = ["kutuphane", "atolye", "kule", "arcade", "sinema", "dukkan"];
  const AD = { kutuphane: "Kütüphane", atolye: "Atölye", kule: "Odak Kulesi", arcade: "Arcade", sinema: "Sinema", dukkan: "Dükkan" };
  const RENK = { kutuphane: "#2f9e8f", atolye: "#5d7896", kule: "#2b4f9c", arcade: "#c04bd6", sinema: "#d9241f", dukkan: "#e8641a" };
  const KAPI = { kutuphane: [953, 440], atolye: [1240, 505], kule: [1420, 400], arcade: [1554, 500], sinema: [1420, 670], dukkan: [869, 690] };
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
  const sabit = $("sabit"), sahne = $("sahne"), karart = $("karart"), giris = $("giris"), sirada = $("sirada");
  const html = (kok, h) => { kok.insertAdjacentHTML("beforeend", h); return kok.lastElementChild; };
  const yt = (id, t) => `href="https://youtu.be/${id}${t ? "?t=" + t : ""}" target="_blank" rel="noopener"`;

  // ---------- ses efektleri: kodla üretilir (dosya inmez); üst çubuktaki düğmeyle kapanır ----------
  let sesAcik = true, sc = null, gurultu = null;
  function sesHazir() { if (!sesAcik) return null; try { if (!sc) { sc = new (window.AudioContext || window.webkitAudioContext)(); const n = sc.sampleRate * .6, b = sc.createBuffer(1, n, sc.sampleRate), v = b.getChannelData(0); for (let i = 0; i < n; i++) v[i] = Math.random() * 2 - 1; gurultu = b; } if (sc.state === "suspended") sc.resume(); return sc; } catch (e) { return null; } }
  function nota(f0, f1, sure, tip, guc, gec = 0) { const c = sesHazir(); if (!c) return; const t = c.currentTime + gec, o = c.createOscillator(), g = c.createGain(); o.type = tip; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + sure);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + .012); g.gain.exponentialRampToValueAtTime(.0001, t + sure); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + sure + .02); }
  function hisirti(f0, f1, sure, guc) { const c = sesHazir(); if (!c) return; const t = c.currentTime, s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(); s.buffer = gurultu; fl.type = "bandpass"; fl.Q.value = 1.2; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + sure);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(guc, t + sure * .35); g.gain.exponentialRampToValueAtTime(.0001, t + sure); s.connect(fl); fl.connect(g); g.connect(c.destination); s.start(t); s.stop(t + sure + .02); }
  const SES = {
    tik: () => nota(720, 720, .05, "square", .035),
    sec: () => { nota(520, 520, .05, "square", .035); nota(780, 780, .07, "square", .035, .05); },
    pop: () => nota(420, 940, .1, "sine", .12),
    kapat: () => hisirti(300, 2400, .42, .09),
    ac: () => { hisirti(2400, 500, .4, .06); nota(660, 660, .09, "triangle", .06, .18); nota(990, 990, .16, "triangle", .06, .27); },
    dogru: () => { nota(660, 660, .09, "square", .04); nota(880, 880, .09, "square", .04, .09); nota(1320, 1320, .18, "square", .04, .18); },
    yanlis: () => nota(190, 120, .22, "sawtooth", .05),
    adim: () => nota(150, 90, .05, "triangle", .05),
    zipla: () => nota(300, 760, .16, "square", .04),
  };
  const ses = (ad) => { try { SES[ad](); } catch (e) {} };

  // ---------- veriler ----------
  const DURUM = [["sinav", "Sınav kapıda"], ["unutma", "Çalışıyorum, unutuyorum"], ["ders", "Ders çok, zaman az"], ["hiz", "Soruda yavaşım"], ["erteleme", "Hep erteliyorum"]];
  const TAKTIK = [
    ["sinav", "Sınav haftası planı", "0Is7sng9Lhw"], ["sinav", "Bir gecede sınava hazırlanma", "98TYRslAlIY"], ["sinav", "Sınavdan önceki gece hangi hatayı yapıyorsun?", "BFQ-4fJAURc"], ["sinav", "Sınavda ne çıkacağını önceden bulma", "Qw97M9aJNkc"], ["sinav", "Bilmediğin soruyu doğru yapma", "XRvOS2V-BSA"],
    ["unutma", "Unutmamak için 6 teknik", "nDhBjNZ2BlY"], ["unutma", "Çalıştığın her şeyi hatırlama", "m3xj_hSm-_k"], ["unutma ders", "Sınav öncesi not tutma", "qN6qW3eLD0Q"],
    ["ders", "Birden fazla derse çalışma", "5NUSlLn9fug"], ["ders", "8 farklı ders çalışma taktiği", "bgkFFESt3VQ"], ["ders", "Daha az çalışıp daha iyi not almak", "Wk-SD1L4aaw"],
    ["hiz", "Zihinden yapacağın 5 işlem hilesi", "VEprphPmLoY"], ["hiz", "Zaman kazandıran 6 işlem hilesi", "cAVUGBMpDt4"], ["hiz ders", "Matematik aslında kolay", "-QYNX_4zn8M"],
    ["erteleme", "Ders çalışmayı sürekli erteliyorsan", "dJuN1k9L32Q"], ["erteleme", "Her şeyi son dakikaya bırakıyorsan", "wtXTv0Zu0XA"],
  ];
  const SALON = [
    ["Sınav taktikleri", [["TEK GECE", "Hiç çalışmadığın sınava bir gecede hazırlanma", "98TYRslAlIY"], ["8 TİP", "Sınavdan önceki gece hangi hatayı yapıyorsun?", "BFQ-4fJAURc"], ["5 HİLE", "Aşırı hızlı nasıl hesaplama yapılır?", "VEprphPmLoY"], ["6 TEKNİK", "Öğrendiklerini asla unutmamak için 6 teknik", "nDhBjNZ2BlY"], ["3 AŞAMA", "Sınav haftası için ihtiyacın olan tek video", "0Is7sng9Lhw"], ["6 HİLE", "Sınavda zaman kazandıran 6 işlem hilesi", "cAVUGBMpDt4"], ["8 YÖNTEM", "İngilizce öğrenmek aslında çok basit", "u0aeOM28KX0"], ["2. YAZILI", "Bu videoyu 2. yazılın öncesi izle", "Qe5xXdeekkI"]]],
    ["Özel bölümler", [["100 BİN ÖZEL", "Merhaba, ben Tinko. Sizden biri.", "OXIYhbgGoeQ"], ["KAMERA ARKASI", "Sıfırdan tek başıma kısa film yaptım", "SsajEBpGWec"], ["10 DK", "Eğer öğrenciysen, bu videoyu hemen izle", "rJc2cZ5sxgg"], ["5 DK", "Olsun varsın.", "ywMANdlf9i0"]]],
    ["Kafa toparlama", [["6 DK", "Bu videoya ihtiyacın var.", "01eHJLVFWmY"], ["4 DK", "Eğer 12–19 yaşlarındaysan, lütfen bu videoyu izle", "FVVBYfOetr0"], ["8 DK", "Ders çalışmayı sürekli erteliyorsan", "dJuN1k9L32Q"], ["2 DK", "Hırslı ama sürekli yorgunsan", "RAqjqJRyqus"]]],
    ["Benimle çalış", [["40 / 10 · 2,5 SAAT", "Kar yağarken benimle ders çalış", "Oc3MqZvAu6U"], ["25 / 5 · 2 SAAT", "Benimle 2 saat ders çalış", "NtCbQlHYzVE"], ["40 × 2 · 90 DK", "Telefonu bırak ve benimle çalış", "GXQM2lCl7tg"]]],
  ];

  // ---------- yüzey içerikleri ----------
  const sira = (n) => `<span class="sira"><i></i>BİNA 0${n} / 06</span>`;
  const ICERIK = {
    kutuphane: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(1)}<h2>Kütüphane</h2><p class="tanim">Videolarda anlattıklarımın tek sayfalık hali. İndir, yazdır, arkadaşına at.</p></div><div class="notk">Hepsi ücretsiz.<br>Üye olmak yok.</div></div>
      <div class="kartlar"><div class="pk ana" style="--n:2;--kr:#2f9e8f;--s:5s;--a:-1.2deg;--b:.9deg"><img class="kapak" alt="" draggable="false" data-src="gorsel/kontrol_listesi.jpg"><b>#001</b><strong>Sınav Haftası Kontrol Listesi</strong><div class="dugmeler2"><a href="kartlar/sinav_haftasi_kontrol_listesi.pdf" download>↓ İNDİR</a><a class="ikinci" ${yt("0Is7sng9Lhw")}>▶ VİDEOSU</a></div></div>
      ${[["#002", "Cornell not sayfası", "#5d7896"], ["#003", "Enzim istifa etseydi", "#d9241f"], ["#004", "Buz suya batsaydı", "#2b4f9c"]].map((k, i) => `<div class="pk yolda" style="--n:${i + 3};--kr:${k[2]};--s:${6.3 + i * 1.3}s;--g:-${i * 1.1 + 1}s;--a:${-1.2 + i * .3}deg;--b:${1.25 + i * .25}deg"><i></i><b>${k[0]}</b><strong class="soru-i">?</strong><span>YAKINDA</span></div>`).join("")}</div></div>`,
    atolye: () => `<div class="ic gir"><div class="sol" style="--n:0">${sira(2)}<h2>Atölye</h2><div class="cizgi"></div><small class="sari">önce soru, sonra taktik:</small><div class="buyuk">25 × 48 = ?</div>
      <div class="siklar"><a data-s>1.000</a><a data-s class="d">1.200</a><a data-s>960</a><a data-s>1.150</a></div><div class="adimlar"><span>25 × 4 × 12</span><span>= 100 × 12</span><span>= <em>1.200</em></span></div><span class="ipucu2">kafandan dene, bir şık seç ↑</span></div>
      <div class="sag2" style="--n:2"><small class="sari">durumun ne?</small><div class="durumlar">${DURUM.map((d, i) => `<a data-d="${d[0]}"${i ? "" : ' class="acik"'}>${d[1]}</a>`).join("")}</div><div class="tliste kaydir"></div></div></div>`,
    kule: () => { let t = ""; for (let i = 0; i < 60; i++) t += `<span class="tik${i % 5 === 0 ? " b" : ""}" style="transform:rotate(${i * 6}deg) translateY(calc(var(--rr) * -1))"></span>`;
      return `${t}<div class="ibre"></div><div class="ic gir"><h2 style="--n:0">Odak Kulesi</h2><span class="evre" style="--n:1">ÇALIŞMA</span><div class="sayi" style="--n:1"><span>25</span><u>:</u><span>00</span></div>
      <div class="secim" style="--n:2"><a class="acik" data-c="25" data-m="5">25 / 5</a><a data-c="40" data-m="10">40 / 10</a><a data-c="50" data-m="10">50 / 10</a></div>
      <div class="tuslar" style="--n:3"><a class="dg r" data-basla>▶ BAŞLAT</a><a class="dg" data-sifirla aria-label="Sıfırla">↺</a><a class="dg" data-atla aria-label="Bu evreyi atla">▸▸</a></div>
      <p class="tanim" style="--n:4">Telefonu başka odaya bırak. Süre bitince kısa bir ses çalar, sonra mola başlar.</p></div>`; },
    arcade: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(4)}<h2>Arcade</h2></div><p class="tanim">Videolardaki taktikleri oynayarak dene.<br>Kayıt yok, süre yok, skor tablosu yok.</p></div>
      <div class="salon2"><div class="oyun" style="--n:2"><div class="oust"><span data-h="soru">ZİHİNDEN HESAP</span><span data-h="dogru">★ 0</span></div><div class="ifade" data-h="ifade">Hazır mısın?</div>
      <form autocomplete="off"><input inputmode="numeric" aria-label="Cevabın" placeholder="?" disabled><button type="submit">BAŞLA</button></form><p class="ipucu3" data-h="ipucu">10 soru. Kâğıt kalem yok, kafandan.</p></div>
      <div class="yan" style="--n:3"><div class="oy kapali"><b>DİKKAT TESTİ</b><em>YAKINDA</em><span>Dikkat videosundaki testlerin oynanabilir hali.</span></div><div class="oy kapali"><b>ŞIK ELEME</b><em>YAKINDA</em><span>Bilmediğin soruda yanlış şıkları ayıklama oyunu.</span></div></div></div></div>`,
    sinema: () => `<div class="geri">3</div><div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(5)}<h2>Sinema</h2></div><div class="salonlar">${SALON.map((s, i) => `<a data-sl="${i}"${i ? "" : ' class="acik"'}>${s[0]}</a>`).join("")}</div></div>
      <div class="film"><a class="afis" ${yt("OXIYhbgGoeQ")} style="--n:2"><img alt="" draggable="false" data-src="https://i.ytimg.com/vi/OXIYhbgGoeQ/maxresdefault.jpg"><span class="oynat"></span><small>VİZYONDA · 100 BİN ÖZEL</small><b>Merhaba, ben Tinko.<br>Sizden biri.</b></a>
      <div class="sagfilm" style="--n:3"><div class="biletler kaydir"></div><a class="tumu2" href="https://www.youtube.com/@tinkobey/videos" target="_blank" rel="noopener">Tümü YouTube'da ▸</a></div></div></div>`,
    dukkan: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(6)}<h2>Dükkan</h2><p class="tanim">Vitrin hazırlanıyor. Masanda duracak, işine yarayacak birkaç şey geliyor. Açılınca videoda söyleyeceğim.</p></div><span class="levha2">AÇILIŞ YAKINDA</span></div>
      <div class="urunler">${[["BASILI", "Tinko Ajanda", "Sınav takvimi, haftalık plan, Pomodoro sayfaları.", "#F21817"], ["PDF PAKET", "Sınav Haftası Paketi", "Plan, kontrol listesi ve tekrar kartları bir arada.", "#2b4f9c"], ["KART SETİ", "Ders kartları", "Kütüphane'deki kartların ders ders hali.", "#2f9e8f"]].map((u, i) => `<div class="ur" style="--n:${i + 2};--kr:${u[3]}"><div class="res" style="--g:-${i * .7}s"></div><small>${u[0]}</small><b>${u[1]}</b><span>${u[2]}</span></div>`).join("")}</div></div>`,
  };
  const SINIF = { kutuphane: "", atolye: "tahta", kule: "kadran", arcade: "ekran2", sinema: "perde2", dukkan: "" };

  // ---------- katları kur ----------
  const kutu = (k, r, ek = "") => `<div class="c ${k}" style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px;${ek}"></div>`;
  const KAT = SIRA.map((b) => {
    const o = OLCU[b], kat = html(sabit, `<section class="kat" data-b="${b}" style="--r:${RENK[b]}" aria-label="${AD[b]}"><div class="mk"><div class="mk-ic"></div></div><div class="golge"></div></section>`);
    const mk = kat.firstElementChild, ic = mk.firstElementChild; let h = `<img class="zemin" alt="" draggable="false" data-src="gorsel/ic/${b}.webp">`;
    (o.isik || []).forEach((r, i) => h += kutu("isik" + (r[3] === "neon" ? " neon" : ""), [r[0] - r[2], r[1] - r[2], r[2] * 2, r[2] * 2], `animation-delay:-${i * 1.7}s`));
    if (o.toz) { h += `<div class="c toz" style="left:${o.toz[0]}px;top:${o.toz[1]}px;width:${o.toz[2]}px;height:${o.toz[3]}px">`; for (let i = 0; i < 10; i++) h += `<i style="left:${(i * 61) % 100}%;top:${(i * 37 + 13) % 100}%;--s:${7 + i % 5 * 1.7}s;--g:-${(i * 1.9) % 9}s;--dx:${(i % 2 ? 1 : -1) * (8 + i % 4 * 6)}px"></i>`; h += "</div>"; }
    (o.parilti || []).forEach((r, i) => h += kutu("yildiz", [r[0], r[1], 9, 9], `--g:-${i * .9}s;--yr:${r[2] || "#fff6c8"}`));
    if (o.buhar) h += `<div class="c buhar" style="left:${o.buhar[0]}px;top:${o.buhar[1]}px">${[0, 1, 2].map((i) => `<i style="left:${i * 4 - 4}px;--g:-${i * 1.1}s;--dx:${i % 2 ? 6 : -5}px"></i>`).join("")}</div>`;
    if (o.huzme) h += `<div class="c huzme" style="left:0;top:0;width:${IW}px;height:${IH}px;clip-path:polygon(${o.huzme.map((p) => p[0] + "px " + p[1] + "px").join(",")})"></div>`;
    (o.cark || []).forEach((r, i) => h += `<img class="c cark" alt="" draggable="false" data-src="gorsel/ic/${b}_cark${i}.webp" style="left:${r[0] - r[2]}px;top:${r[1] - r[2]}px;width:${r[2] * 2}px;height:${r[2] * 2}px;image-rendering:pixelated;animation:don ${Math.abs(r[4])}s steps(${r[3] * 4}) infinite ${r[4] < 0 ? "reverse" : "normal"}">`);
    ["gl", "gr"].forEach((s, i) => h += kutu("goz " + s, o.goz[i], `--ten:${o.goz[i][4]}`));
    const t = o.tinko; h += `<div class="c selam" style="left:${t[0] + t[2] * .5}px;top:${t[1] - 36}px">${SELAM[b][0]}</div><div class="tik-alan" style="left:${t[0]}px;top:${t[1]}px;width:${t[2] * .8}px;height:${t[3]}px"></div>`;
    ic.innerHTML = h;
    const y = o.yuzey, yz = html(ic, `<div class="yuzey ${SINIF[b]}" style="left:${y[0]}px;top:${y[1]}px;width:${y[2]}px;height:${y[3]}px;--r:${RENK[b]};--rr:${y[2] / 2 - 26}px">${ICERIK[b]()}</div>`);
    const ib = yz.querySelector(".ibre"); if (ib) ib.style.setProperty("--ry", -(y[2] / 2 - 8) + "px");
    // Tinko: üstüne gelince tek göz kırpar, tıklayınca balon değişir
    const alan = ic.querySelector(".tik-alan"), balon = ic.querySelector(".selam"); let kac = 0;
    alan.onpointerenter = () => mk.classList.add("uzerinde"); alan.onpointerleave = () => mk.classList.remove("uzerinde");
    alan.onclick = () => { ses("pop"); kac++; balon.textContent = SELAM[b][kac % SELAM[b].length]; mk.classList.add("uzerinde"); clearTimeout(alan._z); alan._z = setTimeout(() => mk.classList.remove("uzerinde"), 1600); };
    return { b, kat, mk, ic, yz, yuklu: false };
  });
  const N = KAT.length, kat = (b) => KAT[SIRA.indexOf(b)];

  // ---------- Atölye: soru + durum seçici ----------
  (function () {
    const yz = kat("atolye").yz, liste = yz.querySelector(".tliste");
    yz.querySelectorAll("[data-s]").forEach((a) => a.onclick = () => { if (a.classList.contains("d")) { yz.classList.add("cozuldu"); ses("dogru"); } else { ses("yanlis"); a.classList.remove("yanlis"); void a.offsetWidth; a.classList.add("yanlis"); } });
    const doldur = (d) => { liste.innerHTML = TAKTIK.filter((t) => t[0].split(" ").includes(d)).map((t, i) => `<a ${yt(t[2])} style="--n:${i}"><i>▶</i>${t[1]}</a>`).join(""); liste.scrollTop = 0; };
    yz.querySelectorAll("[data-d]").forEach((a) => a.onclick = () => { yz.querySelectorAll("[data-d]").forEach((x) => x.classList.toggle("acik", x === a)); doldur(a.dataset.d); });
    doldur("sinav");
  })();

  // ---------- Sinema: salonlar ----------
  (function () {
    const yz = kat("sinema").yz, liste = yz.querySelector(".biletler");
    const doldur = (i) => { liste.innerHTML = SALON[i][1].map((v, n) => `<a class="bilet" ${yt(v[2])} style="--n:${n}"><u>${String(n + 1).padStart(2, "0")}</u><b>${v[1]}<small>${v[0]}</small></b></a>`).join(""); liste.scrollTop = 0; };
    yz.querySelectorAll("[data-sl]").forEach((a) => a.onclick = () => { yz.querySelectorAll("[data-sl]").forEach((x) => x.classList.toggle("acik", x === a)); doldur(+a.dataset.sl); });
    doldur(0);
  })();

  // ---------- Odak Kulesi: çalışan sayaç (bu sekmede; hiçbir şey kaydedilmez) ----------
  function bip(n) {
    try { const c = new (window.AudioContext || window.webkitAudioContext)();
      for (let i = 0; i < n; i++) { const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + i * .28; o.type = "square"; o.frequency.value = 880;
        g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.12, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + .2); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + .22); }
    } catch (e) {}
  }
  (function () {
    const yz = kat("kule").yz, [dk, sn] = yz.querySelectorAll(".sayi span"), evreY = yz.querySelector(".evre"), basla = yz.querySelector("[data-basla]"), ibre = yz.querySelector(".ibre"), asil = document.title;
    let calis = 25, mola = 5, evre = "calis", kalan = 1500, toplam = 1500, bitis = 0, zaman = null;
    const iki = (v) => (v < 10 ? "0" : "") + v;
    function yaz() {
      dk.textContent = iki(Math.floor(kalan / 60)); sn.textContent = iki(kalan % 60);
      evreY.textContent = evre === "calis" ? "ÇALIŞMA" : "MOLA"; yz.classList.toggle("molada", evre === "mola"); yz.classList.toggle("calisiyor", !!zaman);
      const ilerledi = zaman || kalan !== toplam; ibre.style.animation = ilerledi ? "none" : ""; ibre.style.transform = ilerledi ? `rotate(${360 * (1 - kalan / toplam)}deg)` : "";
      document.title = zaman ? iki(Math.floor(kalan / 60)) + ":" + iki(kalan % 60) + " · " + (evre === "calis" ? "Çalışma" : "Mola") : asil; window.SAYAC_ACIK = !!zaman;
    }
    const kur = (e) => { evre = e; kalan = toplam = (e === "calis" ? calis : mola) * 60; };
    const dur = () => { clearInterval(zaman); zaman = null; };
    function tik() { kalan = Math.max(0, Math.ceil((bitis - Date.now()) / 1000)); if (kalan === 0) { bip(evre === "calis" ? 3 : 2); kur(evre === "calis" ? "mola" : "calis"); bitis = Date.now() + kalan * 1000; } yaz(); }
    basla.onclick = () => { if (zaman) { dur(); basla.textContent = "▶ DEVAM"; } else { bitis = Date.now() + kalan * 1000; zaman = setInterval(tik, 250); basla.textContent = "❚❚ DURAKLAT"; } yaz(); };
    yz.querySelector("[data-sifirla]").onclick = () => { dur(); basla.textContent = "▶ BAŞLAT"; kur("calis"); yaz(); };
    yz.querySelector("[data-atla]").onclick = () => { kur(evre === "calis" ? "mola" : "calis"); if (zaman) bitis = Date.now() + kalan * 1000; yaz(); };
    yz.querySelectorAll("[data-c]").forEach((a) => a.onclick = () => { yz.querySelectorAll("[data-c]").forEach((x) => x.classList.toggle("acik", x === a)); calis = +a.dataset.c; mola = +a.dataset.m; dur(); basla.textContent = "▶ BAŞLAT"; kur("calis"); yaz(); });
  })();

  // ---------- Arcade: zihinden hesap (süre yok; yanlışta kısa yolu gösterir) ----------
  (function () {
    const yz = kat("arcade").yz, q = (ad) => yz.querySelector(`[data-h=${ad}]`), ifade = q("ifade"), ipucu = q("ipucu"), sY = q("soru"), dY = q("dogru"), form = yz.querySelector("form"), giris2 = form.querySelector("input"), dugme = form.querySelector("button");
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const TUR = [
      () => { const a = r(12, 98) * 2; return [a + " × 5", a * 5, "× 5 = × 10, sonra ikiye böl: " + a + "0 ÷ 2"]; },
      () => { const a = r(12, 81); return [a + " × 11", a * 11, "× 11: rakamları ayır, ortalarına toplamlarını yaz (" + String(a)[0] + "_" + String(a)[1] + ")"]; },
      () => { const a = r(3, 39) * 4; return [a + " × 25", a * 25, "× 25 = × 100, sonra dörde böl: " + a + "00 ÷ 4"]; },
      () => { const a = r(12, 89); return [a + " × 9", a * 9, "× 9 = × 10 eksi kendisi: " + a + "0 − " + a]; },
      () => { const a = r(1, 9) * 10 + 5; return [a + "²", a * a, "5 ile biten kare: " + Math.floor(a / 10) + " × " + (Math.floor(a / 10) + 1) + " yaz, sonuna 25 ekle"]; },
      () => { const a = r(21, 79), b = 100 - r(1, 9); return [a + " × " + b, a * b, "× " + b + " = × 100 eksi " + (100 - b) + " katı: " + a + "00 − " + a * (100 - b)]; },
    ];
    let no = 0, dogru = 0, soru = null, bekle = false;
    function yeni() { no++; soru = TUR[r(0, TUR.length - 1)](); sY.textContent = "SORU " + no + " / 10"; dY.textContent = "★ " + dogru; ifade.textContent = soru[0] + " = ?"; ifade.className = "ifade";
      giris2.value = ""; giris2.disabled = false; giris2.focus({ preventScroll: true }); dugme.textContent = "CEVAPLA"; ipucu.textContent = "Kafandan hesapla, Enter'a bas."; bekle = false; }
    function bitti() { ifade.textContent = dogru + " / 10"; ifade.className = "ifade son";
      ipucu.textContent = dogru >= 8 ? "Hesap makinesi kıskandı." : dogru >= 5 ? "Fena değil. Bir tur daha?" : "Kısa yollar Atölye'deki videolarda: \"Soruda yavaşım\"ı seç.";
      giris2.disabled = true; dugme.textContent = "TEKRAR"; sY.textContent = "ZİHİNDEN HESAP"; no = 0; dogru = 0; soru = null; }
    form.onsubmit = (e) => { e.preventDefault();
      if (!soru) return yeni(); if (bekle) return no >= 10 ? bitti() : yeni();
      const v = parseInt(giris2.value.replace(/\D/g, ""), 10); if (isNaN(v)) return;
      bekle = true; giris2.disabled = true; ifade.textContent = soru[0] + " = " + soru[1];
      if (v === soru[1]) { ses("dogru"); dogru++; ifade.className = "ifade dogru"; ipucu.textContent = "Doğru!"; } else { ses("yanlis"); ifade.className = "ifade yanlis"; ipucu.textContent = "Kısa yol: " + soru[2]; }
      dY.textContent = "★ " + dogru; dugme.textContent = no >= 10 ? "SONUÇ" : "SIRADAKİ ▸"; dugme.focus({ preventScroll: true }); };
  })();

  // ---------- Ofis: markalar için küçük pano (ayrı sayfa değil) ----------
  const ofis = html(document.body, `<div class="ofis" hidden><div class="ofis-kutu" role="dialog" aria-label="Ofis"><button class="kapat" aria-label="Kapat">×</button>
    <span class="sira" style="--r:#8a8170"><i></i>OFİS · MARKALAR İÇİN</span><h2>İş birliği</h2><p class="tanim">Ortaokul ve lise öğrencilerine sınav taktiği, çalışma yöntemi ve biraz motivasyon anlatan bir kanal.</p>
    <div class="rakamlar"><div><b>110 B+</b><span>YouTube abonesi</span></div><div><b>2,9 M</b><span>aylık görüntüleme</span></div><div><b>763 B</b><span>aylık tekil izleyici</span></div><div><b>%93</b><span>Türkiye'den izlenme</span></div></div><p class="kaynak">YouTube Studio, 3–30 Kasım 2026. Kitle: 10–18 yaş.</p>
    <div class="formatlar"><div><small>UZUN VİDEO</small><b>Video içi tanıtım</b><p>Tinko'nun anlattığı 45–90 sn'lik bölüm.</p></div><div><small>SHORTS</small><b>Kısa video</b><p>Ürünü bir öğrenci sahnesine yerleştiren tek fikir.</p></div><div><small>INSTAGRAM</small><b>Gönderi ve hikâye</b><p>@tinkoflix'te karusel ya da hikâye.</p></div></div>
    <div class="ofis-alt"><p>Marka, ürün ve ne düşündüğünü kısaca yaz; kapsam netleşince tek paket teklif gelir.</p><a class="dg r" style="--r:#F21817" href="mailto:tinkoflix@gmail.com?subject=%C4%B0%C5%9F%20birli%C4%9Fi">✉ tinkoflix@gmail.com</a></div>
    <p class="dip">© 2026 Tinko · Çerez yok, takip yok.</p></div></div>`);
  const ofisAc = (ac) => { ofis.hidden = !ac; if (ac) history.replaceState(null, "", "#ofis"); else adresYaz(); };
  ofis.onclick = (e) => { if (e.target === ofis || e.target.closest(".kapat")) ofisAc(false); };

  // yol çubuğu
  const yol = html(document.body, `<nav class="yol" aria-label="Kasaba yolu">${["Kasaba", ...SIRA.map((b) => AD[b])].map((ad, i) => `<a href="#${i ? SIRA[i - 1] : ""}" data-i="${i - 1}" style="--r:${i ? RENK[SIRA[i - 1]] : "#fff"}"><i></i>${ad}</a>`).join("")}</nav>`);

  // ---------- ölçüler ----------
  let vw = 0, vh = 0, tel = false, s0 = 1, x0 = 0, y0 = 0, Bk = 48, nx = 0, ny = 0, konum = -1, mesgul = false;
  const perdeT = html(sabit, `<canvas class="perde-t"></canvas>`), pc = perdeT.getContext("2d");
  // kamera durumu: [ölçek, x, y, yazı örtüsü, karartma]
  let kam = [1, 0, 0, 1, 0];
  function kamKoy(k) { kam = k; sahne.style.transform = `translate(${k[1]}px,${k[2]}px) scale(${k[0]})`; sahne.style.setProperty("--z", k[0] / (tel ? .8 : 1)); sahne.style.setProperty("--ortu-a", k[3]); karart.style.opacity = k[4]; }
  function kamKapi(e, kapi) {   // e=0 açılış kadrajı, e=1 kapının dibi
    const z = s0 + s0 * 1.6 * e, cxs = vw / 2, cys = vh * .55, bx = x0 + kapi[0] * s0, by = y0 + kapi[1] * s0, sx = bx + (cxs - bx) * e, sy = by + (cys - by) * e;
    return [z, sx - kapi[0] * z, sy - kapi[1] * z, Math.max(0, 1 - e * 2.5), .3 * e];
  }
  const kamAra = (a, b, q) => a.map((v, i) => v + (b[i] - v) * q);
  const kamDuran = () => gezi ? geziKam() : kamKapi(0, KAPI.kutuphane);
  function olc() {
    vw = innerWidth; vh = innerHeight; tel = vw <= 760;
    if (tel) { s0 = vh / IH; x0 = Math.min(0, Math.max(vw - IW * s0, vw / 2 - .7 * IW * s0)); y0 = 0; }
    else { s0 = Math.max(vw / IW, vh / IH) * 1.02; x0 = (vw - IW * s0) * .62; y0 = (vh - IH * s0) * .5; }
    Bk = Math.max(24, Math.round(vw / 44)); nx = Math.ceil(vw / Bk); ny = Math.ceil(vh / Bk); perdeT.width = vw; perdeT.height = vh;
    KAT.forEach((k) => {   // iç mekân: Tinko + yüzey ekrana sığacak kadar yakın
      const o = OLCU[k.b], y = o.yuzey, t = o.tinko; let s, tx, ty;
      if (tel) {
        if (k.yz.parentNode !== k.kat) k.kat.appendChild(k.yz);
        const bh = vh * .4; s = Math.max((bh - 50) / (t[3] + 70), bh / IH);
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
    if (!mesgul) kamKoy(kamDuran());
  }

  // ---------- piksel perde (tuval): merkezden büyüyen bloklarla kapanır, merkezden açılan deliklerle açılır ----------
  const BAYER = [[0, 8, 2, 10], [12, 4, 14, 6], [3, 11, 1, 9], [15, 7, 13, 5]];
  const blok = (q, x, y) => q >= 1 ? Bk : (q > (BAYER[y % 4][x % 4] + .5) / 16 ? Math.max(6, Math.round(Bk * Math.min(1, q * 1.25) / 6) * 6) : 0);
  function perdeCiz(kapat, ac, renk) {   // kapat, ac: 0..1
    const Rm = Math.hypot(nx, ny) / 2 + 6, cx = nx / 2 - .5, cy = ny * .55 - .5, rk = kapat * Rm, ra = ac * Rm;
    pc.clearRect(0, 0, vw, vh); pc.fillStyle = renk;
    if (ac <= 0) { for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const w = blok((rk - Math.hypot(x - cx, (y - cy) * 1.05)) / 5, x, y); if (w) { const o = (Bk - w) / 2; pc.fillRect(x * Bk + o, y * Bk + o, w + (w === Bk), w + (w === Bk)); } } return; }
    pc.fillRect(0, 0, vw, vh);
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const w = blok((ra - Math.hypot(x - cx, (y - cy) * 1.05)) / 5, x, y); if (w) { const o = (Bk - w) / 2; pc.clearRect(x * Bk + o, y * Bk + o, w + (w === Bk), w + (w === Bk)); } }
  }
  function yukle(k) { if (!k || k.yuklu) return; k.yuklu = true; k.kat.querySelectorAll("img[data-src]").forEach((i) => { i.src = i.dataset.src; }); }
  const canlan = (sure, adim, bitti) => { const t0 = performance.now(); (function kare(t) { const p = Math.max(0, Math.min(1, (t - t0) / sure)); adim(p); p < 1 ? requestAnimationFrame(kare) : bitti && bitti(); })(t0); };
  const yum = (p) => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, cik = (p) => 1 - Math.pow(1 - p, 3);

  function yerles() {   // konum'a göre sabit görünüm
    KAT.forEach((k, i) => { k.kat.style.display = i === konum ? "block" : "none"; k.kat.classList.toggle("acik", i === konum); });
    sahne.style.visibility = konum < 0 ? "" : "hidden"; if (konum < 0) kamKoy(kamDuran());
    document.documentElement.classList.toggle("icerde", konum >= 0);
    giris.classList.toggle("gizli", konum >= 0 || gezi);
    [...yol.children].forEach((a, i) => { a.classList.toggle("simdi", i === konum + 1); a.classList.toggle("gecti", i < konum + 1); });
    const sn = konum < N - 1 ? SIRA[konum + 1] : null; sirada.style.setProperty("--s", sn ? RENK[sn] : "#fff");
    sirada.lastElementChild.textContent = sn ? (konum < 0 ? "KAYDIR · " : "SIRADA · ") + AD[sn].toLocaleUpperCase("tr") + " ↓" : "KASABAYA DÖN ↑";
    yukle(KAT[konum]); yukle(KAT[konum + 1]); if (konum < 0) setTimeout(() => yukle(KAT[0]), 1200);
  }
  function adresYaz() { history.replaceState(null, "", konum < 0 ? location.pathname + location.search : "#" + SIRA[konum]); }

  // ---------- geçiş: her zaman doğrudan hedefe, tek renkle ----------
  let sonGecis = 0, sonTeker = 0, birikim = 0;
  function git(hedef) {
    hedef = Math.max(-1, Math.min(N - 1, hedef)); if (mesgul || hedef === konum) return; if (!ofis.hidden) ofis.hidden = true;
    const once = konum, renk = RENK[SIRA[hedef < 0 ? once : hedef]], kapi = KAPI[SIRA[hedef < 0 ? once : hedef]];
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (azHareket) { konum = hedef; yerles(); adresYaz(); return; }
    mesgul = true; yukle(KAT[hedef]); perdeT.style.display = "block"; giris.classList.add("gizli"); ses("kapat");
    const bas = kam, kapida = kamKapi(1, kapi);
    canlan(once < 0 ? 760 : 420, (p) => { if (once < 0) kamKoy(kamAra(bas, kapida, yum(p))); perdeCiz(yum(once < 0 ? Math.max(0, (p - .3) / .7) : p), 0, renk); }, () => {
      konum = hedef; if (hedef < 0 && gezi) geziKapiya(SIRA[once]); yerles(); adresYaz(); ses("ac");
      const son = kamDuran(); if (hedef < 0) kamKoy(kapida);
      canlan(hedef < 0 ? 820 : 560, (p) => { if (hedef < 0) kamKoy(kamAra(kapida, son, cik(p))); perdeCiz(1, Math.max(.001, yum(Math.min(1, p / (hedef < 0 ? .7 : 1)))), renk); }, () => { perdeT.style.display = "none"; mesgul = false; sonGecis = performance.now(); });
    });
  }

  // ---------- gezinme ----------
  const KAYAR = ".kaydir,.kat>.yuzey,.ofis-kutu";
  const kayar = (el, dy) => { for (let k = el && el.closest && el.closest(KAYAR); k; k = k.parentElement && k.parentElement.closest(KAYAR)) { if (k.scrollHeight > k.clientHeight + 2 && (dy > 0 ? k.scrollTop + k.clientHeight < k.scrollHeight - 1 : k.scrollTop > 0)) return true; } return false; };
  addEventListener("wheel", (e) => {
    if (!ofis.hidden || e.ctrlKey || kayar(e.target, e.deltaY)) return;
    const t = performance.now(), ara = t - sonTeker; sonTeker = t;
    if (mesgul || t - sonGecis < 350 || (t - sonGecis < 1400 && ara < 90)) { birikim = 0; return; }   // dokunmatik yüzey ataleti yeni geçiş başlatmasın
    if (ara > 250) birikim = 0; birikim += e.deltaY;
    if (Math.abs(birikim) > 36) { const y = birikim > 0 ? 1 : -1; birikim = 0; git(konum + y); }
  }, { passive: true });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!ofis.hidden) ofisAc(false); else if (konum < 0 && gezi) geziBitir(); else git(-1); return; }
    if (e.target.closest("input,textarea") || !ofis.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (geziTus(e, true)) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "ArrowRight") { e.preventDefault(); git(konum + 1); }
    if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "ArrowLeft") { e.preventDefault(); git(konum - 1); }
    if (e.key === "Home") git(-1);
  });
  let dok = null;
  addEventListener("touchstart", (e) => { const t = e.touches[0]; dok = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, el: e.target } : null; }, { passive: true });
  addEventListener("touchend", (e) => { if (!dok || !ofis.hidden) return; const t = e.changedTouches[0], dx = t.clientX - dok.x, dy = t.clientY - dok.y, el = dok.el; dok = null;
    if (Math.abs(dy) < 56 || Math.abs(dy) < Math.abs(dx) * 1.4 || kayar(el, -dy) || (el.closest && el.closest(".kartlar,.urunler,.durumlar,.salonlar,input"))) return; git(konum + (dy < 0 ? 1 : -1)); }, { passive: true });
  addEventListener("resize", olc);

  document.addEventListener("click", (e) => {
    if (e.target.closest("a,button,[data-s],[data-d],[data-sl],[data-c],.dg") && !e.target.closest(".tik-alan")) ses(e.target.closest("[data-d],[data-sl],[data-c]") ? "sec" : "tik");
    const sd = e.target.closest("#sesDugme"); if (sd) { sesAcik = !sesAcik; sd.classList.toggle("kapali", !sesAcik); sd.setAttribute("aria-pressed", sesAcik); if (sesAcik) ses("sec"); return; }
    if (e.target.closest("[data-gez]")) { e.preventDefault(); return tel || azHareket ? git(0) : geziBasla(); }
    if (gezi && konum < 0 && !mesgul && geziTikla(e)) return;
    const a = e.target.closest("[data-git],.tabela,.yol a,.logo,#sirada"); if (!a) return;
    e.preventDefault(); document.documentElement.classList.remove("menu-acik");
    if (a.id === "sirada") return git(konum < N - 1 ? konum + 1 : -1);
    if (a.classList.contains("logo")) { if (konum < 0 && gezi) geziBitir(); return git(-1); }
    if (a.dataset.i !== undefined) return git(+a.dataset.i);
    const ad = a.dataset.git || a.dataset.b; if (ad === "ofis") return ofisAc(true);
    git(ad === "kasaba" ? -1 : SIRA.indexOf(ad));
  });
  const md = document.querySelector(".menu-dugme"); if (md) md.onclick = () => document.documentElement.classList.toggle("menu-acik");

  // ---------- kasabada yürüyüş: "Kasabaya in" deyince Tinko meydana iner; ok tuşları / WASD ya da tıklayarak yürür, kapıda Enter ile girer ----------
  const ALAN = [[435, 628], [650, 616], [840, 620], [940, 542], [948, 498], [1028, 498], [1040, 538], [1100, 542], [1330, 542], [1400, 552], [1305, 590], [1300, 710], [1330, 740], [1460, 750], [1470, 762], [1460, 810], [1400, 840], [1260, 862], [1160, 855], [980, 842], [900, 833], [800, 820], [730, 790], [690, 750], [670, 670], [655, 650], [435, 650]];
  const ENGEL = [[832, 562, 1030, 768], [1088, 728, 1205, 802], [1190, 552, 1260, 602], [745, 780, 765, 840], [1228, 760, 1248, 830], [1275, 675, 1330, 750], [998, 590, 1018, 625], [1272, 590, 1292, 625]];
  const GK = { kutuphane: [988, 512, "Kütüphane'ye gir"], atolye: [1165, 556, "Atölye'ye gir"], kule: [1300, 556, "Odak Kulesi'ne gir"], arcade: [1360, 562, "Arcade'e gir"], sinema: [1420, 760, "Sinema'ya gir"], dukkan: [935, 786, "Dükkan'a gir"], ofis: [680, 636, "Ofis'e bak"] };
  const DURAK = [[1060, 575], [1046, 548], [1060, 700], [1230, 700], [760, 700], [790, 795], [1000, 805], [1180, 830], [1290, 790], [1250, 650], [700, 640], [1300, 600]];
  const EV = [1118, 670], P = { x: EV[0], y: EV[1], yuru: false, faz: 0, yon: 1, zipla: 0 }, tus = {};
  let gezi = false, hedefYol = null, sonraGir = null, yakin = null, takili = 0, geziZ = 0, sonAdim = 0;
  function alanda(x, y) { let c = false; for (let i = 0, j = ALAN.length - 1; i < ALAN.length; j = i++) { const [xi, yi] = ALAN[i], [xj, yj] = ALAN[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; }
  const yurunur = (x, y) => alanda(x - 9, y) && alanda(x + 9, y) && !ENGEL.some((e) => x > e[0] - 9 && x < e[2] + 9 && y > e[1] - 9 && y < e[3] + 9);
  const gorur = (a, b) => { const u = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let s = 0; s <= u; s += 6) { const q = s / u || 0; if (!yurunur(a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q)) return false; } return true; };
  function yolBul(a, b) {   // küçük görünürlük grafiğinde en kısa yol
    if (gorur(a, b)) return [b];
    const D = [a, b, ...DURAK, ...Object.values(GK).map((k) => [k[0], k[1]])].filter((n, i) => i < 2 || yurunur(n[0], n[1])), uz = D.map(() => Infinity), once = D.map(() => -1), bitti = D.map(() => false); uz[0] = 0;
    for (;;) { let u = -1; D.forEach((_, i) => { if (!bitti[i] && uz[i] < Infinity && (u < 0 || uz[i] < uz[u])) u = i; }); if (u < 0 || u === 1) break; bitti[u] = true;
      D.forEach((n, v) => { if (bitti[v] || v === u) return; const q = uz[u] + Math.hypot(n[0] - D[u][0], n[1] - D[u][1]); if (q < uz[v] && gorur(D[u], n)) { uz[v] = q; once[v] = u; } }); }
    if (once[1] < 0) return null; const p = []; for (let i = 1; i > 0; i = once[i]) p.unshift(D[i]); return p;
  }
  const derinlik = (y) => 1 + (y - EV[1]) * .0011;
  const gzT = html(sahne, `<canvas class="gezgin" width="300" height="420"></canvas>`), gc = gzT.getContext("2d"), kapiIp = html(sahne, `<a class="kapi-ipucu" href="#" hidden></a>`), gezHud = html(document.body, `<div class="gez-hud2" hidden><span><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> yürü</span><span><kbd>ENTER</kbd> gir</span><span>tıkla: oraya yürü</span><button data-gezcik>✕ çık</button></div>`);
  const gImg = new Image(); gImg.src = "gorsel/tinko_" + (window.SABAH ? "sabah" : "aksam") + ".png";
  function geziKam() { const z = s0 * Math.max(1.5, Math.min(2.1, vw / 900)) / 1.02, px = P.x * z, py = (P.y - 60) * z; return [z, Math.min(0, Math.max(vw - IW * z, vw / 2 - px)), Math.min(0, Math.max(vh - IH * z, vh * .56 - py)), 0, 0]; }
  function geziCiz(t) {
    const s = derinlik(P.y), adim = P.yuru ? Math.sin(P.faz) : 0, sek = P.yuru ? -Math.abs(adim) * 3.5 : 0, hop = P.zipla > 0 ? -Math.sin((1 - P.zipla / .6) * Math.PI) * 34 : 0, nefes = P.yuru ? 1 : 1 + .014 * (.5 + .5 * Math.sin(t * 2));
    gzT.style.left = P.x - 75 + "px"; gzT.style.top = P.y - 200 + "px"; gc.setTransform(2, 0, 0, 2, 0, 0); gc.clearRect(0, 0, 150, 210); gc.translate(75, 200); gc.scale(s * P.yon, s);
    const g = 1 - Math.min(.5, -hop / 60); gc.fillStyle = "rgba(48,20,34,.32)"; gc.beginPath(); gc.ellipse(0, -1, 25 * g, 6 * g, 0, 0, 7); gc.fill();
    gc.translate(0, hop); gc.rotate(P.yuru ? .05 : 0); const X = -32, Y = -146, B = 108, sol = Math.max(0, adim) * 5, sag = Math.max(0, -adim) * 5, gH = B - 56;
    gc.drawImage(gImg, 0, B, 34, 147 - B, X, Y + B - sol, 34, 147 - B); gc.drawImage(gImg, 34, B, 37, 147 - B, X + 34, Y + B - sag, 37, 147 - B);
    gc.drawImage(gImg, 0, 56, 71, gH, X, Y + B - gH * nefes + sek, 71, gH * nefes); gc.drawImage(gImg, 0, 0, 71, 60, X, Y - (56 * (nefes - 1)) * 1.6 + sek, 71, 60);
  }
  function geziGir(k) { if (!k || mesgul) return; hedefYol = null; sonraGir = null; if (k === "ofis") return ofisAc(true); git(SIRA.indexOf(k)); }
  function geziKapiya(b) { const k = GK[b]; P.x = k[0]; P.y = k[1] + 16; P.yuru = false; hedefYol = null; sonraGir = null; Object.keys(tus).forEach((q) => (tus[q] = false)); }
  function geziBasla() {
    if (gezi || mesgul || konum >= 0) return; gezi = true; document.documentElement.classList.add("yuruyor"); giris.classList.add("gizli"); gezHud.hidden = false;
    P.x = EV[0]; P.y = EV[1]; P.zipla = .6; P.yon = 1; hedefYol = null; sonraGir = null; yakin = null; ses("zipla"); geziZ = performance.now(); requestAnimationFrame(geziKare);
  }
  function geziBitir() {
    if (!gezi) return; gezi = false; document.documentElement.classList.remove("yuruyor"); gezHud.hidden = true; kapiIp.hidden = true; document.querySelectorAll(".tabela.yakin").forEach((t) => t.classList.remove("yakin")); yakin = null;
    if (konum < 0 && !mesgul) { const bas = kam, son = kamKapi(0, KAPI.kutuphane); mesgul = true; canlan(600, (p) => kamKoy(kamAra(bas, son, cik(p))), () => { mesgul = false; giris.classList.remove("gizli"); }); }
  }
  function geziTus(e, bas) {   // true dönerse tuş yürüyüşe aittir
    if (!gezi || konum >= 0) return false; const k = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k)) { e.preventDefault(); tus[k] = bas; if (bas) { hedefYol = null; sonraGir = null; } return true; }
    if (bas && (k === "enter" || k === "e" || k === " ")) { e.preventDefault(); geziGir(yakin); return true; }
    return false;
  }
  addEventListener("keyup", (e) => { if (gezi) tus[e.key.toLowerCase()] = false; }); addEventListener("blur", () => Object.keys(tus).forEach((q) => (tus[q] = false)));
  function geziTikla(e) {   // true: tıklama yürüyüşe gitti
    if (e.target.closest("[data-gezcik]")) { geziBitir(); return true; }
    if (e.target.closest(".kapi-ipucu")) { e.preventDefault(); geziGir(yakin); return true; }
    const tb = e.target.closest(".tabela"); if (tb && GK[tb.dataset.b]) { e.preventDefault(); const k = GK[tb.dataset.b]; hedefYol = yolBul([P.x, P.y], [k[0], k[1]]); sonraGir = tb.dataset.b; if (!hedefYol) geziGir(tb.dataset.b); return true; }
    if (e.target !== sahne && e.target !== gzT && !e.target.closest(".sahne")) return false; if (e.target.closest("a")) return false;
    const x = (e.clientX - kam[1]) / kam[0], y = (e.clientY - kam[2]) / kam[0]; let h = [x, y];
    if (!yurunur(x, y)) { let en = null; for (let u = 6; u < 160 && !en; u += 6) for (let a = 0; a < 6.28 && !en; a += .4) { const q = [x + Math.cos(a) * u, y + Math.sin(a) * u]; if (yurunur(q[0], q[1])) en = q; } if (!en) return true; h = en; }
    hedefYol = yolBul([P.x, P.y], h); sonraGir = null; return true;
  }
  function geziKare(t) {
    if (!gezi) return; const dt = Math.min(.05, (t - geziZ) / 1000); geziZ = t; requestAnimationFrame(geziKare); if (konum >= 0) return;
    if (P.zipla > 0) P.zipla = Math.max(0, P.zipla - dt);
    if (!mesgul) {
      const hk = geziKam(), f = Math.min(1, dt * 3.4); kamKoy(kamAra(kam, hk, f));
      let vx = (tus.arrowright || tus.d ? 1 : 0) - (tus.arrowleft || tus.a ? 1 : 0), vy = (tus.arrowdown || tus.s ? 1 : 0) - (tus.arrowup || tus.w ? 1 : 0);
      if (!vx && !vy && hedefYol && hedefYol.length) { const dx = hedefYol[0][0] - P.x, dy = hedefYol[0][1] - P.y, u = Math.hypot(dx, dy); if (u < 5) { hedefYol.shift(); if (!hedefYol.length) { hedefYol = null; if (sonraGir) { const k = sonraGir; sonraGir = null; geziGir(k); } } } else { vx = dx / u; vy = dy / u; } }
      const n = Math.hypot(vx, vy);
      if (n) { const hiz = 175 * derinlik(P.y) * dt, mx = (vx / n) * hiz, my = (vy / n) * hiz * .8, ox = P.x, oy = P.y;
        if (yurunur(P.x + mx, P.y + my)) { P.x += mx; P.y += my; } else { if (yurunur(P.x + mx, P.y)) P.x += mx; if (yurunur(P.x, P.y + my)) P.y += my;
          if (P.x === ox && P.y === oy) { const a = Math.abs(mx) || Math.abs(my); for (const [qx, qy] of [[mx, -a], [mx, a], [-a, my], [a, my]]) if ((qx || qy) && qx * mx >= 0 && qy * my >= 0 && yurunur(P.x + qx * .7, P.y + qy * .7)) { P.x += qx * .7; P.y += qy * .7; break; } } }
        P.yuru = P.x !== ox || P.y !== oy; if (Math.abs(vx) > .2) P.yon = Math.sign(vx);
        if (!P.yuru && hedefYol) { takili += dt; if (takili > .5) { hedefYol = null; sonraGir = null; takili = 0; } } else takili = 0;
      } else P.yuru = false;
      if (P.yuru) { P.faz += dt * 11; const ad = Math.floor(P.faz / Math.PI); if (ad !== sonAdim) { sonAdim = ad; ses("adim"); } }
      let en = null, ed = 54; for (const k in GK) { const u = Math.hypot(GK[k][0] - P.x, (GK[k][1] - P.y) * 1.4); if (u < ed) { ed = u; en = k; } }
      if (en !== yakin) { yakin = en; document.querySelectorAll(".tabela").forEach((tb) => tb.classList.toggle("yakin", tb.dataset.b === en)); kapiIp.hidden = !en; if (en) { kapiIp.innerHTML = "<kbd>ENTER</kbd>" + GK[en][2]; kapiIp.style.left = GK[en][0] + "px"; kapiIp.style.top = GK[en][1] - 168 + "px"; ses("tik"); } }
    }
    geziCiz(t / 1000);
  }

  // ---------- kalem: basılı tutup çizilir, çizgi biraz durur sonra silinir ----------
  (function () {
    const tv = html(document.body, `<canvas class="cizim"></canvas>`), c = tv.getContext("2d"); let nok = [], ciziyor = false, son = null, dongu = false;
    const G = 4, DUR = 1500, SOL = 700;
    const boyut = () => { tv.width = innerWidth; tv.height = innerHeight; }; boyut(); addEventListener("resize", boyut);
    function ekle(x, y) { x = Math.round(x / G) * G; y = Math.round(y / G) * G; const s = nok[nok.length - 1]; if (s && s[0] === x && s[1] === y) return; nok.push([x, y, performance.now()]); }
    function ciz() {
      const t = performance.now(); nok = nok.filter((p) => t - p[2] < DUR + SOL); c.clearRect(0, 0, tv.width, tv.height);
      for (const ust of [0, 1]) for (const p of nok) { const y = t - p[2]; c.globalAlpha = y < DUR ? 1 : 1 - (y - DUR) / SOL; c.fillStyle = ust ? "#F21817" : "#1b1035"; ust ? c.fillRect(p[0] - 2, p[1] - 2, G + 2, G + 2) : c.fillRect(p[0] - 4, p[1] - 4, G + 6, G + 6); }
      c.globalAlpha = 1; if (nok.length || ciziyor) requestAnimationFrame(ciz); else dongu = false;
    }
    addEventListener("pointerdown", (e) => {
      if (e.pointerType === "touch" || e.button !== 0 || mesgul || e.target.closest("a,button,input,form,.tik-alan,.ofis,.kaydir,.ust,.gez-hud2")) return;
      ciziyor = true; son = [e.clientX, e.clientY]; ekle(e.clientX, e.clientY); e.preventDefault(); if (!dongu) { dongu = true; requestAnimationFrame(ciz); }
    });
    addEventListener("pointermove", (e) => { if (!ciziyor) return; const dx = e.clientX - son[0], dy = e.clientY - son[1], n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / G)); for (let i = 1; i <= n; i++) ekle(son[0] + dx * i / n, son[1] + dy * i / n); son = [e.clientX, e.clientY]; });
    const birak = () => { ciziyor = false; }; addEventListener("pointerup", birak); addEventListener("pointercancel", birak); addEventListener("blur", birak);
  })();

  // ---------- başlangıç ----------
  olc();
  const ilk = location.hash.slice(1); if (ilk === "ofis") ofis.hidden = false; else if (SIRA.includes(ilk)) konum = SIRA.indexOf(ilk);
  yerles();
  addEventListener("hashchange", () => { const h = location.hash.slice(1); if (h === "ofis") ofisAc(true); else if (SIRA.includes(h)) git(SIRA.indexOf(h)); });
  window.Inis = { git, konum: () => konum, mesgul: () => mesgul };
})();
