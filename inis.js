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
  let azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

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
    miyav: () => { nota(720, 1150, .12, "triangle", .06); nota(1150, 820, .2, "triangle", .06, .11); },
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
  // Sinema = Vizyon: perdede bu haftanın videosu, yanında sıradaki video ve geri sayımı. Güncelleme: node konsept_inis/vizyon_guncelle.cjs "Sıradaki ad" "2026-12-30T17:00"
  const VIZYON = {"simdi":["8oU55kHouDU","Matematik Sınavına Nasıl Çalışılır?"],"sirada":["Sınav Rehberi 2: Türkçe","2026-12-23T17:00:00+03:00"],"onceki":[["Qno6w5IH5fM","Yağmur Dinene Kadar Benimle Ders Çalış"],["eKvEsaFwOKY","8 Ders Çalışma Yöntemini Sıraladım: Hangisi En VERİMLİ?"],["Oc3MqZvAu6U","Kar Yağarken Benimle Ders Çalış"]]};
  // sıradaki videolar (içerik takviminden; geçen satır kendiliğinden düşer) ve özel gün notları [ilk gün, son gün, not]
  const PROGRAM = [["Sınav Rehberi 2: Türkçe","2026-12-23T17:00:00+03:00"],["Sınav Rehberi 3: Fen","2026-12-30T17:00:00+03:00"],["Sınav Rehberi 4: İngilizce","2027-01-02T17:00:00+03:00"],["Sınav Rehberi 5: Edebiyat","2027-01-06T17:00:00+03:00"]];
  const GUNLER = [["2026-12-31","2026-12-31","Yılın son günü. Bugün ders yok, vicdan azabı da yok."],["2027-01-01","2027-01-01","İyi yıllar. Plan yarın da yapılır, bugün dinlen."],["2027-01-04","2027-01-15","Yazılı haftaları başladı. Kontrol listesi Kütüphane'de duruyor."],["2027-01-22","2027-01-22","Bugün karne günü. Notun ne olursa olsun tatili hak ettin."],["2027-01-23","2027-02-05","Yarıyıl tatili. Kasaba açık, acele eden yok."],["2027-02-08","2027-02-08","İkinci dönem bugün başlıyor. İlk hafta yalnızca düzenini kur."],["2027-03-05","2027-03-05","LGS'ye 100 gün var. Yüz gün uzun süre; bugün tek konu yeter."],["2027-03-11","2027-03-11","YKS'ye 100 gün var. Bugün bayram; saymaya yarın başlarsın."],["2027-03-09","2027-03-10","İyi bayramlar. Kitaplar üç gün bekler."],["2027-04-23","2027-04-23","23 Nisan kutlu olsun. Kasabada bugün tatil havası var."],["2027-05-16","2027-05-19","İyi bayramlar. Bir gün dinlenmek kimseye sınav kaybettirmedi."],["2027-06-12","2027-06-12","Yarın LGS. Bu akşam yeni konu açma, erken yat."],["2027-06-13","2027-06-13","Bugün LGS. Kolay gelsin; bildiğini yap, yeter."],["2027-06-18","2027-06-18","Yarın TYT. Çantanı bu akşam hazırla, erken yat."],["2027-06-19","2027-06-20","YKS hafta sonu. Kolay gelsin; bildiğini yap, yeter."],["2027-06-25","2027-06-25","Karne günü. Yaz başladı, kasaba yerinde duruyor."]];
  // bugünün tarihi (?gun=YYYY-AA-GG ile denenir): günün notu ve kartların açılışı buna bakar
  const BUGUN = (() => { const t = new Date(); return (/[?&]gun=(\d{4}-\d\d-\d\d)/.exec(location.search) || [])[1] || t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); })();
  // Kütüphane kartları [no, ad, renk, açılış günü, pdf, kapak, video]. Günü gelmeyen kart "?" olarak bekler, günü gelince kendiliğinden açılır. Dosyası hazır olmayan kartın günü boş kalır.
  const KART = [["#001", "Sınav Haftası Kontrol Listesi", "#2f9e8f", "2026-12-10", "kartlar/sinav_haftasi_kontrol_listesi.pdf", "gorsel/kontrol_listesi.jpg", "0Is7sng9Lhw"], ["#002", "Cornell Not Sayfası", "#5d7896", "2027-01-01", "kartlar/cornell_not_sayfasi.pdf", "gorsel/cornell_not_sayfasi.jpg", ""], ["#003", "", "#d9241f", "", "", "", ""], ["#004", "", "#2b4f9c", "", "", "", ""]];

  // ---------- yüzey içerikleri ----------
  const sira = (n) => `<span class="sira"><i></i>BİNA 0${n} / 06</span>`;
  const ICERIK = {
    kutuphane: () => { const acik = KART.filter((k) => k[3] && k[3] <= BUGUN), ana = acik[acik.length - 1], gun = (g) => new Date(g + "T12:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long" }).toLocaleUpperCase("tr");
      return `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(1)}<h2>Kütüphane</h2><p class="tanim">Videolarda anlattıklarımın tek sayfalık hali. İndir, yazdır, arkadaşına at.</p></div><div class="notk">Hepsi ücretsiz.<br>Üye olmak yok.</div></div>
      <div class="kartlar" data-y="${KART.length - acik.length}">${KART.map((k, i) => { const st = `--n:${i + 2};--kr:${k[2]};--s:${5 + i * 1.3}s;--g:-${i * 1.1}s;--a:${-1.2 + i * .3}deg;--b:${.9 + i * .25}deg`;
        return acik.includes(k) ? `<div class="pk acik${k === ana ? " ana" : ""}" style="${st}"><img class="kapak" alt="" draggable="false" data-src="${k[5]}"><b>${k[0]}</b>${(new Date(BUGUN) - new Date(k[3])) / 864e5 < 7 ? '<u class="yeni">YENİ</u>' : ""}<strong>${k[1]}</strong><div class="dugmeler2"><a href="${k[4]}" download>↓ İNDİR</a>${k[6] && k === ana ? `<a class="ikinci" ${yt(k[6])}>▶ VİDEOSU</a>` : ""}</div></div>`
          : `<div class="pk yolda" style="${st}"><i></i><b>${k[0]}</b><strong class="soru-i">?</strong><span>${k[3] ? "AÇILIŞ " + gun(k[3]) : "YAKINDA"}</span></div>`; }).join("")}</div></div>`; },
    atolye: () => `<div class="ic gir"><div class="sol" style="--n:0">${sira(2)}<h2>Atölye</h2><div class="cizgi"></div><h3 class="soru">Bugün derdin ne?</h3><p class="soru-alt">Birini seç, taktiği ve videosu gelsin.</p><div class="durumlar">${DURUM.map((d, i) => `<a data-d="${d[0]}"${i ? "" : ' class="acik"'}>${d[1]}</a>`).join("")}</div></div>
      <div class="sag2" style="--n:2"><small class="etiket">BUGÜN ŞUNU DENE</small><p class="dene"></p><small class="etiket ikinci-b">VİDEOSU</small><div class="tliste vizgara kaydir"></div></div></div>`,
    kule: () => { let t = ""; for (let i = 0; i < 60; i++) t += `<span class="tik${i % 5 === 0 ? " b" : ""}" style="transform:rotate(${i * 6}deg) translateY(calc(var(--rr) * -1))"></span>`;
      return `${t}<div class="ibre"></div><div class="ic gir"><h2 style="--n:0">Odak Kulesi</h2><span class="evre" style="--n:1">ÇALIŞMA</span><div class="sayi" style="--n:1"><span>25</span><u>:</u><span>00</span></div>
      <div class="secim" style="--n:2"><a class="acik" data-c="25" data-m="5">25 / 5</a><a data-c="40" data-m="10">40 / 10</a><a data-c="50" data-m="10">50 / 10</a></div>
      <div class="tuslar" style="--n:3"><a class="dg r" data-basla>▶ BAŞLAT</a><a class="dg" data-sifirla aria-label="Sıfırla">↺</a><a class="dg" data-atla aria-label="Bu evreyi atla">▸▸</a></div>
      <p class="tanim" style="--n:4">Telefonu başka odaya bırak. Süre bitince kısa bir ses çalar, sonra mola başlar.</p></div>`; },
    arcade: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(4)}<h2>Arcade</h2></div><p class="tanim">Videolardaki taktikleri oynayarak dene.<br>Kayıt yok, süre yok, skor tablosu yok.</p></div>
      <div class="salon2"><div class="oyun" style="--n:2"><div class="oust"><span data-h="soru">ZİHİNDEN HESAP</span><span data-h="dogru">★ 0</span></div><div class="ifade" data-h="ifade">Hazır mısın?</div>
      <form autocomplete="off"><input inputmode="numeric" aria-label="Cevabın" placeholder="?" disabled><button type="submit">BAŞLA</button></form><p class="ipucu3" data-h="ipucu">10 soru. Kâğıt kalem yok, kafandan.</p></div>
      <div class="yan" style="--n:3"><div class="oy kapali"><b>DİKKAT TESTİ</b><em>YAKINDA</em><span>Dikkat videosundaki testlerin oynanabilir hali.</span></div><div class="oy kapali"><b>ŞIK ELEME</b><em>YAKINDA</em><span>Bilmediğin soruda yanlış şıkları ayıklama oyunu.</span></div></div></div></div>`,
    sinema: () => `<div class="geri">3</div><div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(5)}<h2>Sinema</h2></div><span class="vz-etiket">BU HAFTA VİZYONDA</span></div>
      <div class="film"><a class="afis" ${yt(VIZYON.simdi[0])} style="--n:2"><img alt="" draggable="false" data-src="https://i.ytimg.com/vi/${VIZYON.simdi[0]}/maxresdefault.jpg"><span class="oynat"></span><small>ŞİMDİ PERDEDE</small><b>${VIZYON.simdi[1]}</b></a>
      <div class="sagfilm" style="--n:3"><div class="vz-sirada"><small>SIRADAKİ FİLM</small><b data-vz="ad"></b><span data-vz="gun"></span><em data-vz="kalan"></em></div>
      <small class="vz-bas">KAÇIRDIYSAN</small><div class="vz-onceki">${VIZYON.onceki.map((v) => `<a ${yt(v[0])}><img alt="" draggable="false" data-src="https://i.ytimg.com/vi/${v[0]}/mqdefault.jpg"><b>${v[1]}</b></a>`).join("")}</div>
      <a class="tumu2" href="https://www.youtube.com/@tinkobey/videos" target="_blank" rel="noopener">Tümü YouTube'da ▸</a></div></div></div>`,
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

  // ---------- Atölye: derdini seç, o derde göre ilk adım ve videolar ----------
  (function () {
    const AK = kat("atolye"), yz = AK.yz, liste = yz.querySelector(".tliste"), dene = yz.querySelector(".dene");
    const DENE = { sinav: "Konuları üçe ayır: biliyorum, yarım, hiç. Yarım olanlardan başla.", unutma: "Kitabı kapat, aklında kalanı boş kâğıda yaz. Yazamadığın yer, çalışacağın yer.", ders: "Güne en fazla üç ders koy. En zorunu kafanın en dinç olduğu saate yaz.", hiz: "Sayıyı parçala: 25 × 48 = 25 × 4 × 12 = 1.200", erteleme: "Telefonu başka odaya bırak, sadece beş dakika diye otur." };
    const doldur = (d) => { dene.textContent = DENE[d]; dene.style.animation = "none"; void dene.offsetWidth; dene.style.animation = ""; liste.innerHTML = TAKTIK.filter((t) => t[0].split(" ").includes(d)).map((t, i) => `<a ${yt(t[2])} style="--n:${i}"><span class="kp"><img alt="" draggable="false" ${AK.yuklu ? "src" : "data-src"}="https://i.ytimg.com/vi/${t[2]}/mqdefault.jpg"><i>▶</i></span><b>${t[1]}</b></a>`).join(""); liste.scrollTop = 0; };
    yz.querySelectorAll("[data-d]").forEach((a) => a.onclick = () => { yz.querySelectorAll("[data-d]").forEach((x) => x.classList.toggle("acik", x === a)); doldur(a.dataset.d); });
    doldur("sinav");
  })();


  // ---------- Sinema: vizyon (sıradaki videonun günü ve kalan süre; dakikada bir yenilenir) ----------
  (function () {
    const yz = kat("sinema").yz, q = (s) => yz.querySelector(s), ad = q('[data-vz="ad"]'), gun = q('[data-vz="gun"]'), kalan = q('[data-vz="kalan"]');
    const yaz = () => {
      const simdi = Date.now(), p = PROGRAM.find((x) => new Date(x[1]) - simdi > -216e5);   // yayından 6 saat sonrasına kadar aynı film, sonra sıradaki
      if (!p) { ad.textContent = "Yeni film yolda"; gun.textContent = "Günü belli olunca burada yazar."; kalan.hidden = true; return; }
      const z = new Date(p[1]), dk = Math.floor((z - simdi) / 60000), g = Math.floor(dk / 1440), s = Math.floor((dk % 1440) / 60);
      ad.textContent = p[0]; kalan.hidden = false;
      gun.textContent = z.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" }) + " · " + String(z.getHours()).padStart(2, "0") + "." + String(z.getMinutes()).padStart(2, "0");
      kalan.textContent = dk <= 0 ? "Yayında, kanalda izle" : dk < 60 ? dk + " dakika sonra" : g ? g + " gün " + s + " saat sonra" : s + " saat " + (dk % 60) + " dk sonra";
    };
    yaz(); setInterval(yaz, 60000);
    // perdedeki video ve "Kaçırdıysan": her gece yenilenen veri/vizyon.json (okunamazsa sayfadaki liste kalır)
    const kimlik = (v) => Array.isArray(v) && /^[\w-]{11}$/.test(v[0]) && typeof v[1] === "string" && v[1].length < 140;
    const sonV = document.querySelector(".giris .ikincil"); if (sonV) sonV.href = "https://youtu.be/" + VIZYON.simdi[0];
    const resim = (im, u) => { if (im.getAttribute("src")) im.src = u; else im.dataset.src = u; };
    if (location.protocol !== "file:" && window.fetch) fetch("veri/vizyon.json?g=" + new Date().toISOString().slice(0, 10)).then((r) => r.ok ? r.json() : null).then((v) => {
      if (!v || !kimlik(v.simdi) || !Array.isArray(v.onceki) || !v.onceki.every(kimlik)) return;
      if (sonV) sonV.href = "https://youtu.be/" + v.simdi[0];
      const a = q(".afis"); a.href = "https://youtu.be/" + v.simdi[0]; a.querySelector("b").textContent = v.simdi[1]; resim(a.querySelector("img"), "https://i.ytimg.com/vi/" + v.simdi[0] + "/maxresdefault.jpg");
      yz.querySelectorAll(".vz-onceki a").forEach((e, i) => { const o = v.onceki[i]; if (!o) return; e.href = "https://youtu.be/" + o[0]; e.querySelector("b").textContent = o[1]; resim(e.querySelector("img"), "https://i.ytimg.com/vi/" + o[0] + "/mqdefault.jpg"); });
    }).catch(() => {});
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
    vw = innerWidth; vh = innerHeight; tel = vw <= 760 || (vw <= 1100 && vh > vw);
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
    hedef = Math.max(-1, Math.min(N - 1, hedef)); if (mesgul || hedef === konum) return; if (!ofis.hidden) ofis.hidden = true; if (!ayar.hidden) ayar.hidden = true;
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
  const panoAcik = () => !ofis.hidden || !ayar.hidden;
  const KAYAR = ".kaydir,.kat>.yuzey,.ofis-kutu";
  const kayar = (el, dy) => { for (let k = el && el.closest && el.closest(KAYAR); k; k = k.parentElement && k.parentElement.closest(KAYAR)) { if (k.scrollHeight > k.clientHeight + 2 && (dy > 0 ? k.scrollTop + k.clientHeight < k.scrollHeight - 1 : k.scrollTop > 0)) return true; } return false; };
  addEventListener("wheel", (e) => {
    if (konum >= 0 || panoAcik() || e.ctrlKey || kayar(e.target, e.deltaY)) return;
    const t = performance.now(), ara = t - sonTeker; sonTeker = t;
    if (mesgul || t - sonGecis < 350 || (t - sonGecis < 1400 && ara < 90)) { birikim = 0; return; }   // dokunmatik yüzey ataleti yeni geçiş başlatmasın
    if (ara > 250) birikim = 0; birikim += e.deltaY;
    if (Math.abs(birikim) > 36) { const y = birikim > 0 ? 1 : -1; birikim = 0; git(konum + y); }
  }, { passive: true });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape") { if (!ofis.hidden) ofisAc(false); else if (konum < 0 && gezi) geziBitir(); else git(-1); return; }
    if (e.target.closest("input,textarea") || panoAcik() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (geziTus(e, true)) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "ArrowRight") { e.preventDefault(); git(konum + 1); }
    if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "ArrowLeft") { e.preventDefault(); git(konum - 1); }
    if (e.key === "Home") git(-1);
  });
  let dok = null;
  addEventListener("touchstart", (e) => { const t = e.touches[0]; dok = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, el: e.target } : null; }, { passive: true });
  addEventListener("touchend", (e) => { if (!dok || panoAcik() || konum >= 0) return; const t = e.changedTouches[0], dx = t.clientX - dok.x, dy = t.clientY - dok.y, el = dok.el; dok = null;
    if (Math.abs(dy) < 56 || Math.abs(dy) < Math.abs(dx) * 1.4 || kayar(el, -dy) || (el.closest && el.closest(".kartlar,.urunler,.durumlar,.salonlar,input"))) return; git(konum + (dy < 0 ? 1 : -1)); }, { passive: true });
  addEventListener("resize", olc);
  $("onceki").onclick = () => git(konum - 1);

  // ---------- Ayarlar: ses ve hareket (yalnız bu cihazda saklanır). Görünüm seçilmez: ekran boyutuna göre kendisi ayarlanır ----------
  const AYAR = { ses: 1, az: azHareket ? 1 : 0 };
  try { const k = JSON.parse(localStorage.getItem("tinko-ayar") || "{}"); if (k.ses === 0 || k.ses === 1) AYAR.ses = k.ses; if (k.az === 0 || k.az === 1) AYAR.az = k.az; } catch (e) {}
  const ayar = html(document.body, `<div class="ofis ayar" hidden><div class="ofis-kutu ayar-kutu" role="dialog" aria-label="Ayarlar"><button class="kapat" aria-label="Kapat">×</button>
    <h2>Ayarlar</h2>
    <div class="ayar-satir"><div><b>Ses</b><span>Tıklama ve geçiş sesleri.</span></div><div class="ayar-sec" data-ayar="ses"><button data-v="1">Açık</button><button data-v="0">Kapalı</button></div></div>
    <div class="ayar-satir"><div><b>Hareket</b><span>Az seçilirse geçişler anında olur; eski cihazlarda daha akıcı çalışır.</span></div><div class="ayar-sec" data-ayar="az"><button data-v="0">Tam</button><button data-v="1">Az</button></div></div>
    <div class="ayar-satir"><div><b>Görünüm</b><span data-cihaz></span></div><div class="ayar-oto">Otomatik</div></div>
    <p class="ayar-alt">Seçimlerin yalnız bu cihazda saklanır.</p></div></div>`);
  function ayarUygula(kaydet) {
    sesAcik = !!AYAR.ses; azHareket = !!AYAR.az; document.documentElement.classList.toggle("az", azHareket);
    const sd = $("sesDugme"); if (sd) { sd.classList.toggle("kapali", !sesAcik); sd.setAttribute("aria-pressed", sesAcik); }
    ayar.querySelectorAll("[data-ayar] button").forEach((b) => { const s = +b.dataset.v === AYAR[b.parentNode.dataset.ayar]; b.classList.toggle("secili", s); b.setAttribute("aria-pressed", s); });
    if (kaydet) try { localStorage.setItem("tinko-ayar", JSON.stringify(AYAR)); } catch (e) {}
  }
  function ayarAc(ac) {
    if (ac) ayar.querySelector("[data-cihaz]").textContent = "Ekranına göre kendisi ayarlanıyor. Şu an: " + (tel ? (vw > 760 ? "tablet" : "telefon") : "bilgisayar") + " düzeni.";
    ayar.hidden = !ac;
  }
  ayar.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ayar] button"); if (b) { AYAR[b.parentNode.dataset.ayar] = +b.dataset.v; ayarUygula(true); return; }
    if (e.target === ayar || e.target.closest(".kapat")) ayarAc(false);
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !ayar.hidden) { ayarAc(false); e.stopImmediatePropagation(); } }, true);
  ayarUygula(false);

  // ---------- Günün notu: özel gün ya da "bugün yeni video" (kasaba ekranında; kapatılınca o gün bir daha çıkmaz) ----------
  (function () {
    const bugun = BUGUN;
    const v = PROGRAM.find((x) => x[1].slice(0, 10) === bugun);
    const metin = v ? "Bugün yeni video var, saat " + v[1].slice(11, 16).replace(":", ".") + ": " + v[0] : (GUNLER.find((x) => bugun >= x[0] && bugun <= x[1]) || [])[2];
    let kapali = null; try { kapali = localStorage.getItem("tinko-not"); } catch (e) {}
    if (!metin || kapali === bugun) return;
    const n = html(document.body, '<button class="gun-not" aria-label="Notu kapat"><span></span><i>×</i></button>'); n.firstChild.textContent = metin;
    n.onclick = () => { n.remove(); try { localStorage.setItem("tinko-not", bugun); } catch (e) {} };
  })();

  document.addEventListener("click", (e) => {
    if (e.target.closest("a,button,[data-s],[data-d],[data-sl],[data-c],.dg") && !e.target.closest(".tik-alan")) ses(e.target.closest("[data-d],[data-sl],[data-c]") ? "sec" : "tik");
    if (e.target.closest("#sesDugme")) { AYAR.ses = sesAcik ? 0 : 1; ayarUygula(true); if (sesAcik) ses("sec"); return; }
    if (e.target.closest("[data-ayarac]")) { e.preventDefault(); document.documentElement.classList.remove("menu-acik"); return ayarAc(true); }
    if (e.target.closest("[data-gez]")) { e.preventDefault(); return geziBasla(); }
    if (gezi && konum < 0 && !mesgul && geziTikla(e)) return;
    const a = e.target.closest("[data-git],.tabela,.yol a,.logo,#sirada"); if (!a) return;
    e.preventDefault(); document.documentElement.classList.remove("menu-acik");
    if (a.id === "sirada") return git(konum < N - 1 ? konum + 1 : -1);
    if (a.classList.contains("logo")) { if (konum < 0 && gezi) geziBitir(); return git(-1); }
    if (a.dataset.i !== undefined) return git(+a.dataset.i);
    const ad = a.dataset.git || a.dataset.b; if (ad === "ofis") return ofisAc(true);
    git(ad === "kasaba" ? -1 : SIRA.indexOf(ad));
  });
  document.querySelectorAll(".menu a[data-git]").forEach((a) => { const t = document.querySelector('.tabela[data-b="' + a.dataset.git + '"]'); if (!t) return; a.onpointerenter = () => t.classList.add("yakin"); a.onpointerleave = () => t.classList.remove("yakin"); });
  // klavye: adresi olmayan düğmeler de Tab ile gezilir, Enter / boşluk ile basılır
  document.querySelectorAll(".yuzey a:not([href]), .ofis a:not([href])").forEach((x) => { x.tabIndex = 0; x.setAttribute("role", "button"); });
  addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("a[role=button]")) { e.preventDefault(); e.target.click(); } });
  const md = document.querySelector(".menu-dugme"); if (md) md.onclick = () => document.documentElement.classList.toggle("menu-acik");

  // ---------- kasabada yürüyüş: "Kasabaya in" deyince kasabanın 2B piksel hali açılır (gorsel/kasaba2b.webp). Ok tuşları / WASD ya da tıklayarak yürünür, kapıya yürüyünce içeri girilir ----------
  const HW = 768, HH = 512, KOYU = "#2a1838", dk = (c, x, y, w, h, r) => { c.fillStyle = r; c.fillRect(x, y, w, h); };
  const KAPI2 = { ofis: [109, 201], kutuphane: [298, 201], atolye: [457, 201], kule: [558, 201], arcade: [673, 201], dukkan: [212, 358], sinema: [647, 358] };   // kapının önünde durulan nokta
  const AD2 = { ofis: "OFİS", kutuphane: "KÜTÜPHANE", atolye: "ATÖLYE", kule: "KULE", arcade: "ARCADE", dukkan: "DÜKKAN" };
  const BINA2 = { ofis: [44, 80, 172, 192], kutuphane: [196, 44, 386, 192], atolye: [393, 69, 520, 192], kule: [524, 22, 593, 192], arcade: [605, 80, 742, 192], dukkan: [158, 262, 278, 352], sinema: [562, 236, 730, 352] };   // tıklanınca kapısına yürünen alan
  const YUR = [[124, 197, 764, 414], [4, 197, 124, 211], [34, 294, 126, 321]];   // yürünen alanlar: meydan, sol üst rıhtım, iskele
  const LAMBA = [[180, 222], [356, 222], [500, 222], [601, 222], [744, 222], [164, 416], [337, 416], [512, 416], [719, 416]], BANK = [[696, 239], [260, 399], [449, 399]], SAKSI = [[146, 244], [316, 260], [470, 260], [544, 369], [146, 385], [743, 406]];
  const ENG = [[158, 296, 282, 352], [562, 280, 730, 352], [376, 300, 418, 322]].concat(LAMBA.map(([x, y]) => [x - 5, y - 6, x + 5, y + 2]), BANK.map(([x, y]) => [x - 20, y - 8, x + 20, y + 4]), SAKSI.map(([x, y]) => [x - 15, y - 10, x + 15, y + 4]));
  // arkasından geçilenler: [x, y, w, h, taban y]. Tinko tabandan yukarıdaysa bu parça onun üstüne yeniden çizilir
  // Tinko arkasından geçince üstüne yeniden çizilen parçalar [x, y, en, boy, taban]: nesnenin gerçek biçimine sıkı oturur, yanındaki zemini örtmez
  const ORT = [[163, 268, 104, 84, 352], [236, 258, 22, 12, 352], [153, 286, 12, 68, 352], [252, 328, 27, 26, 352], [568, 262, 158, 90, 352], [586, 252, 118, 12, 352], [612, 244, 66, 10, 352], [622, 239, 46, 6, 352], [562, 327, 8, 27, 352], [724, 327, 6, 27, 352], [377, 293, 40, 28, 322], [392, 279, 12, 14, 322]]
    .concat(...LAMBA.map(([x, y]) => [[x - 7, y - 50, 14, 21, y + 2], [x - 3, y - 29, 6, 22, y + 2], [x - 5, y - 8, 10, 10, y + 2]]), BANK.map(([x, y]) => [x - 21, y - 17, 42, 22, y + 4]), ...SAKSI.map(([x, y]) => [[x - 11, y - 10, 23, 14, y + 4], [x - 12, y - 22, 25, 13, y + 4]]));
  const icinde = (x, y, r) => x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3];
  const nokta = (x, y) => YUR.some((r) => icinde(x, y, r)) && !ENG.some((r) => icinde(x, y, r));
  const yurunur = (x, y) => nokta(x - 5, y - 2) && nokta(x + 5, y - 2) && nokta(x - 5, y + 2) && nokta(x + 5, y + 2);
  const sacma = (x, y) => { let h = (x * 374761393 + y * 668265263) | 0; h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) % 1000; };
  const deniz = (x, y) => (y > 446 || (x < 112 && y > 234)) && !(x > 24 && x < 126 && y > 284 && y < 330) && !(x < 96 && y > 326 && y < 376);
  const IZ = 8, GW = HW / IZ, GH = HH / IZ, izgara = new Uint8Array(GW * GH); for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const cx = x * IZ + 4, cy = y * IZ + 4; izgara[y * GW + x] = yurunur(cx - 1, cy - 1) && yurunur(cx + 1, cy + 1) && yurunur(cx - 1, cy + 1) && yurunur(cx + 1, cy - 1) ? 1 : 0; }
  const hImg = new Image(); let hazirImg = false; hImg.onload = () => (hazirImg = true);
  function tabelaCiz(c, ad, ox, y, r) { c.font = "10px Jersey, monospace"; const w = Math.ceil(c.measureText(ad).width) + 12, x = Math.round(ox - w / 2); dk(c, x - 1, y - 1, w + 2, 12, KOYU); dk(c, x, y, w, 10, "#fff8e8"); dk(c, x + 2, y + 3, 4, 4, r); c.fillStyle = KOYU; c.textBaseline = "top"; c.fillText(ad, x + 8, y); }
  function tinkoCiz(c, x, y, yon, kare) {   // x, y: ayakların ortası; yon 0 aşağı, 1 sol, 2 sağ, 3 yukarı; kare 0 durur, 1-2 yürür
    const X = Math.round(x) - 8, Y = Math.round(y) - 23, z = kare ? -1 : 0, K = "#1d1416", R = "#F21817", S = "#2a2732";
    dk(c, X + 3, Y + 22, 10, 2, "rgba(30,10,40,.35)");
    if (yon === 1 || yon === 2) { const a = kare === 1 ? 2 : kare === 2 ? -2 : 0; dk(c, X + 5 + a, Y + 17, 3, 5 - (kare === 2 ? 1 : 0), S); dk(c, X + 8 - a, Y + 17, 3, 5 - (kare === 1 ? 1 : 0), S); dk(c, X + 4 + a + (yon === 2 ? 1 : 0), Y + 21 - (kare === 2 ? 1 : 0), 4, 2, K); dk(c, X + 7 - a + (yon === 2 ? 1 : 0), Y + 21 - (kare === 1 ? 1 : 0), 4, 2, K); }
    else { dk(c, X + 4, Y + 17, 4, 5 - (kare === 1 ? 2 : 0), S); dk(c, X + 8, Y + 17, 4, 5 - (kare === 2 ? 2 : 0), S); dk(c, X + 3, Y + 21 - (kare === 1 ? 2 : 0), 5, 2, K); dk(c, X + 8, Y + 21 - (kare === 2 ? 2 : 0), 5, 2, K); dk(c, X + 4, Y + 21 - (kare === 1 ? 2 : 0), 2, 1, "#fff"); dk(c, X + 10, Y + 21 - (kare === 2 ? 2 : 0), 2, 1, "#fff"); }
    dk(c, X + 2, Y + 10 + z, 12, 9, K); dk(c, X + 3, Y + 11 + z, 10, 7, R); dk(c, X + 3, Y + 16 + z, 10, 2, "#c41012");
    if (yon === 0) { dk(c, X + 6, Y + 15 + z, 4, 1, "#c41012"); dk(c, X + 7, Y + 11 + z, 1, 3, "#fff"); dk(c, X + 9, Y + 11 + z, 1, 3, "#fff"); }
    if (yon !== 1 && yon !== 2) { const k1 = kare === 1 ? 1 : 0, k2 = kare === 2 ? 1 : 0; dk(c, X + 1, Y + 12 + z + k1, 2, 6, K); dk(c, X + 13, Y + 12 + z + k2, 2, 6, K); dk(c, X + 1, Y + 13 + z + k1, 2, 3, R); dk(c, X + 13, Y + 13 + z + k2, 2, 3, R); dk(c, X + 1, Y + 16 + z + k1, 2, 1, "#fff"); dk(c, X + 13, Y + 16 + z + k2, 2, 1, "#fff"); }
    else { const a = kare === 1 ? 2 : kare === 2 ? -2 : 0; dk(c, X + 6 + a, Y + 12 + z, 4, 6, K); dk(c, X + 7 + a, Y + 13 + z, 2, 3, R); dk(c, X + 7 + a, Y + 16 + z, 2, 1, "#fff"); }
    if (yon === 3) dk(c, X + 4, Y + 10 + z, 8, 2, "#c41012");
    dk(c, X + 3, Y + z, 10, 12, K); dk(c, X + 2, Y + 2 + z, 12, 8, K); dk(c, X + 4, Y + 1 + z, 8, 10, "#fff"); dk(c, X + 3, Y + 3 + z, 10, 6, "#fff"); dk(c, X + 4, Y + 9 + z, 8, 1, "#e4dfe6");
    if (yon === 0) { dk(c, X + 5, Y + 5 + z, 2, 2, K); dk(c, X + 9, Y + 5 + z, 2, 2, K); dk(c, X + 4, Y + 4 + z, 2, 1, K); dk(c, X + 10, Y + 4 + z, 2, 1, K); dk(c, X + 6, Y + 8 + z, 4, 1, K); dk(c, X + 10, Y + 7 + z, 1, 1, K); }
    else if (yon === 1) { dk(c, X + 4, Y + 5 + z, 2, 2, K); dk(c, X + 3, Y + 4 + z, 3, 1, K); dk(c, X + 4, Y + 8 + z, 3, 1, K); }
    else if (yon === 2) { dk(c, X + 10, Y + 5 + z, 2, 2, K); dk(c, X + 10, Y + 4 + z, 3, 1, K); dk(c, X + 9, Y + 8 + z, 3, 1, K); }
  }

  const BAS = [398, 352], P = { x: BAS[0], y: BAS[1], yuru: false, faz: 0, yon: 0 }, tus = {}, hataGoster = /[?&]hata=1/.test(location.search);
  let gezi = false, hedefYol = null, sonraGir = null, yakin = null, takili = 0, geziZ = 0, sonAdim = 0, olcek = 4, gW = 0, gH = 0, kx = 0, ky = 0;
  const dunya = html(sabit, `<canvas class="dunya"></canvas>`), dc = dunya.getContext("2d"), gezHud = html(document.body, `<div class="gez-hud2" hidden><span class="kl"><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> yürü</span><span>${matchMedia("(pointer:coarse)").matches ? "dokun" : "tıkla"}: oraya yürü</span><span>kapıya yürü: içeri gir</span><button data-gezcik>✕ çık</button></div>`);
  const geziKam = () => kamKapi(0, KAPI.kutuphane);
  // imzalar: Gece (yanına gidince peşine takılır), yaşayan kasaba (duman, ateş böcekleri, lamba), iskelenin ucundaki el yazısı not
  const G = { x: 432, y: 374, takip: false, yuru: false, yon: -1, faz: 0 }, BACA = [[245, 46], [353, 46], [481, 68]], iskeleNot = html(document.body, `<p class="iskele-not">Buraya kadar yürüdüysen, mola hak ettin.</p>`);
  function kediCiz(c, x, y, T) {
    x = Math.round(x); y = Math.round(y); const s = G.yon, K = "#17131c", r = (dx, dy, w, h, rk) => dk(c, s > 0 ? x + dx : x - dx - w, y + dy, w, h, rk || K), kirp = (T % 4.2) < .14;
    dk(c, x - 6, y - 1, 12, 2, "rgba(30,10,40,.3)");
    if (G.yuru) { const a = Math.floor(G.faz) % 2; r(-7, -8, 13, 5); r(4, -12, 6, 6); r(4, -14, 2, 2); r(8, -14, 2, 2); r(-6, -3, 2, a ? 3 : 2); r(-3, -3, 2, a ? 2 : 3); r(2, -3, 2, a ? 3 : 2); r(4, -3, 2, a ? 2 : 3); r(-9, -11, 2, 5); r(-10, -13 - a, 2, 3); if (!kirp) r(7, -10, 2, 1, "#ffd84a"); }
    else { const k = Math.floor(T * 2.4) % 4; r(-4, -8, 8, 8); r(-3, -9, 6, 1); r(-4, -14, 8, 6); r(-4, -16, 2, 2); r(2, -16, 2, 2); r(-8, -3, 5, 2); r(-9, -4 - (k === 1 ? 1 : k === 2 ? 2 : k === 3 ? 1 : 0), 2, 3); if (!kirp) { r(-3, -12, 2, 1, "#ffd84a"); r(1, -12, 2, 1, "#ffd84a"); } }
  }
  function enYakin(x, y) { if (yurunur(x, y)) return [x, y]; for (let u = 4; u < 90; u += 4) for (let a = 0; a < 6.28; a += .35) { const q = [x + Math.cos(a) * u, y + Math.sin(a) * u * .8]; if (yurunur(q[0], q[1])) return q; } return null; }
  function yolBul(a, b) {   // 8 px'lik ızgarada en kısa yol (genişlik öncelikli, 8 yön)
    const h = enYakin(b[0], b[1]); if (!h) return null; const bx = Math.floor(a[0] / IZ), by = Math.floor(a[1] / IZ), hx = Math.floor(h[0] / IZ), hy = Math.floor(h[1] / IZ), once = new Int32Array(GW * GH).fill(-1), sira = [by * GW + bx]; once[sira[0]] = sira[0];
    for (let i = 0; i < sira.length; i++) { const q = sira[i], x = q % GW, y = (q / GW) | 0; if (x === hx && y === hy) { const p = [h]; for (let n = once[q]; n !== once[n]; n = once[n]) p.unshift([(n % GW) * IZ + 4, ((n / GW) | 0) * IZ + 4]); return p; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx2 = x + dx, ny2 = y + dy, n = ny2 * GW + nx2; if (nx2 >= 0 && ny2 >= 0 && nx2 < GW && ny2 < GH && izgara[n] && once[n] < 0 && (!dx || !dy || (izgara[y * GW + nx2] && izgara[ny2 * GW + x]))) { once[n] = q; sira.push(n); } } }
    return null;
  }
  function geziGir(k) { if (!k || mesgul) return; hedefYol = null; sonraGir = null; Object.keys(tus).forEach((q) => (tus[q] = false)); if (k === "ofis") { P.y += 5; P.yon = 0; return ofisAc(true); } git(SIRA.indexOf(k)); }
  function geziKapiya(b) { P.x = KAPI2[b][0]; P.y = KAPI2[b][1] + 5; P.yon = 0; P.yuru = false; hedefYol = null; sonraGir = null; }
  function geziBasla() {
    if (gezi || mesgul || konum >= 0) return; mesgul = true; perdeT.style.display = "block"; ses("kapat"); if (!hImg.src) hImg.src = "gorsel/kasaba2b.webp";
    canlan(420, (p) => perdeCiz(yum(p), 0, "#1b1035"), () => {
      gezi = true; document.documentElement.classList.add("yuruyor"); giris.classList.add("gizli"); gezHud.hidden = false; P.x = BAS[0]; P.y = BAS[1]; P.yon = 0; hedefYol = null; sonraGir = null; yakin = null; ses("ac"); geziZ = performance.now(); requestAnimationFrame(geziKare);
      canlan(560, (p) => perdeCiz(1, Math.max(.001, yum(p)), "#1b1035"), () => { perdeT.style.display = "none"; mesgul = false; });
    });
  }
  function geziBitir() {
    if (!gezi || mesgul) return; mesgul = true; perdeT.style.display = "block"; ses("kapat");
    canlan(420, (p) => perdeCiz(yum(p), 0, "#1b1035"), () => {
      gezi = false; document.documentElement.classList.remove("yuruyor"); gezHud.hidden = true; iskeleNot.classList.remove("acik"); giris.classList.toggle("gizli", konum >= 0); ses("ac");
      canlan(560, (p) => perdeCiz(1, Math.max(.001, yum(p)), "#1b1035"), () => { perdeT.style.display = "none"; mesgul = false; });
    });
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
    if (e.target !== dunya) return false;
    geziHedef(e.clientX / olcek + kx, e.clientY / olcek + ky); return true;
  }
  function geziHedef(wx, wy) {   // dünya noktasına yürü; bina ise kapısına yürüyüp içeri gir
    for (const b in BINA2) if (icinde(wx, wy, BINA2[b])) { hedefYol = yolBul([P.x, P.y], KAPI2[b]); sonraGir = hedefYol ? b : null; return; }
    hedefYol = yolBul([P.x, P.y], [wx, wy]); sonraGir = null;
  }
  function geziKare(t) {
    if (!gezi) return; const dt = Math.min(.05, (t - geziZ) / 1000); geziZ = t; requestAnimationFrame(geziKare); if (konum >= 0) return;
    if (!mesgul && ofis.hidden) {
      let vx = (tus.arrowright || tus.d ? 1 : 0) - (tus.arrowleft || tus.a ? 1 : 0), vy = (tus.arrowdown || tus.s ? 1 : 0) - (tus.arrowup || tus.w ? 1 : 0); const elle = vx || vy;
      if (!elle && hedefYol && hedefYol.length) { const dx = hedefYol[0][0] - P.x, dy = hedefYol[0][1] - P.y, u = Math.hypot(dx, dy); if (u < Math.max(2.5, 84 * dt + .5)) { hedefYol.shift(); if (!hedefYol.length) hedefYol = null; } else { vx = dx / u; vy = dy / u; } }
      const n = Math.hypot(vx, vy);
      if (n) { const hiz = 84 * dt, mx = (vx / n) * hiz, my = (vy / n) * hiz * .85, ox = P.x, oy = P.y;
        if (yurunur(P.x + mx, P.y)) P.x += mx; if (yurunur(P.x, P.y + my)) P.y += my;
        P.yuru = P.x !== ox || P.y !== oy; P.yon = Math.abs(vx) > Math.abs(vy) * .9 ? (vx < 0 ? 1 : 2) : vy < 0 ? 3 : 0;
        if (!P.yuru && hedefYol) { takili += dt; if (takili > .4) { hedefYol = null; takili = 0; } } else takili = 0;
      } else P.yuru = false;
      if (P.yuru) { P.faz += dt * 9; const ad = Math.floor(P.faz); if (ad !== sonAdim) { sonAdim = ad; if (ad % 2) ses("adim"); } }
      if (!G.takip && Math.hypot(P.x - G.x, P.y - G.y) < 26) { G.takip = true; ses("miyav"); }
      if (G.takip) { const hx = P.x + (P.yon === 2 ? -17 : P.yon === 1 ? 17 : 12), hy = P.y + (P.yon === 3 ? 11 : P.yon === 0 ? -9 : 3), dx = hx - G.x, dy = hy - G.y, u = Math.hypot(dx, dy);
        if (u > (G.yuru ? 4 : 14)) { const v = Math.min(u, (u > 70 ? 120 : 76) * dt), nx2 = G.x + (dx / u) * v, ny2 = G.y + (dy / u) * v; if (nokta(nx2, G.y)) G.x = nx2; if (nokta(G.x, ny2)) G.y = ny2; G.yuru = true; if (Math.abs(dx) > 2) G.yon = dx < 0 ? -1 : 1; G.faz += dt * 10; } else G.yuru = false; }
      iskeleNot.classList.toggle("acik", P.x < 66 && P.y > 288 && P.y < 326);
      let en = null; for (const b in KAPI2) if (Math.abs(P.x - KAPI2[b][0]) < 13 && P.y >= KAPI2[b][1] - 5 && P.y < KAPI2[b][1] + 12) en = b;
      if (en !== yakin) { yakin = en; if (en) ses("tik"); }
      if (en && ((elle && vy < 0) || (sonraGir === en && !hedefYol))) geziGir(en); else if (!hedefYol) sonraGir = null;
    }
    // --- çizim
    const yo = +new URLSearchParams(location.search).get("olcek") || Math.max(2, Math.round(Math.min(vh / 270, vw / 330))), w = Math.ceil(vw / yo), h = Math.ceil(vh / yo);
    if (yo !== olcek || w !== gW || h !== gH) { olcek = yo; gW = w; gH = h; dunya.width = w * 2; dunya.height = h * 2; dunya.style.width = w * yo + "px"; dunya.style.height = h * yo + "px"; }
    const c = dc, T = t / 1000; c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = false;
    kx = Math.round(gW >= HW ? (HW - gW) / 2 : Math.max(0, Math.min(HW - gW, P.x - gW / 2))); ky = Math.round(gH >= HH ? (HH - gH) / 2 : Math.max(0, Math.min(HH - gH, P.y - 12 - gH * .52)));
    dk(c, 0, 0, gW, gH, "#14224a"); if (!hazirImg) return;
    c.save(); c.translate(-kx, -ky); c.drawImage(hImg, 0, 0, 768, 512);
    // tabelalar
    for (const b in AD2) tabelaCiz(c, AD2[b], KAPI2[b][0], KAPI2[b][1] - (b === "dukkan" ? 62 : 52), RENK[b] || "#7b6a94");
    c.font = "20px Jersey, monospace"; c.textBaseline = "top"; c.fillStyle = "#c81e1a"; c.fillText("SİNEMA", Math.round(647 - c.measureText("SİNEMA").width / 2), 278);
    // su pırıltısı, çeşme
    const ft = Math.floor(T * 2.5); for (let y = Math.max(224, (ky >> 4) << 4); y < Math.min(HH, ky + gH); y += 16) for (let x = (kx >> 4) << 4; x < Math.min(HW, kx + gW); x += 16) { const s = sacma(x, y), px = x + (s % 12), py = y + ((s >> 4) % 12); if ((s + ft) % 5 === 0 && deniz(px, py) && deniz(px + 6, py)) dk(c, px, py, 3 + (s % 4), 1, (s + ft) % 10 ? "rgba(255,214,150,.55)" : "rgba(255,255,255,.7)"); }
    const fz = Math.floor(T * 7) % 3; dk(c, 396 - fz, 283 + fz, 2, 2, "rgba(255,255,255,.85)"); dk(c, 400 + fz, 284 + fz * 2, 2, 2, "rgba(210,235,255,.85)"); dk(c, 398, 280 + fz, 1, 2, "#fff");
    BACA.forEach(([x, y], i) => { for (let n = 0; n < 3; n++) { const p = (T * .22 + n / 3 + i * .17) % 1, b = 3 + Math.round(p * 4); dk(c, Math.round(x + Math.sin(p * 5 + i) * 3 + p * 7), Math.round(y - p * 30), b, b, `rgba(244,232,238,${(.5 * (1 - p)).toFixed(2)})`); } });
    // Tinko ile Gece: arkada olan önce çizilir; sonra önlerinde kalan parçalar
    if (G.y < P.y) kediCiz(c, G.x, G.y, T);
    tinkoCiz(c, P.x, P.y, P.yon, P.yuru ? 1 + (Math.floor(P.faz) % 2) : 0);
    if (G.y >= P.y) kediCiz(c, G.x, G.y, T);
    for (const o of ORT) if (P.y < o[4] && P.x + 9 > o[0] && P.x - 9 < o[0] + o[2] && P.y > o[1] && P.y - 24 < o[1] + o[3]) c.drawImage(hImg, o[0] * 2, o[1] * 2, o[2] * 2, o[3] * 2, o[0], o[1], o[2], o[3]);
    if (P.y < 352 && P.x > 580 && P.x < 716) { c.fillStyle = "#c81e1a"; c.fillText("SİNEMA", Math.round(647 - c.measureText("SİNEMA").width / 2), 278); }
    c.globalCompositeOperation = "lighter"; LAMBA.forEach(([x, y], i) => { c.globalAlpha = .1 + .05 * Math.sin(T * 2.6 + i * 1.7); c.fillStyle = "#ffb04a"; c.beginPath(); c.arc(x, y - 40, 15, 0, 7); c.fill(); }); c.globalAlpha = 1;
    for (let i = 0; i < 16; i++) { const a = Math.max(0, Math.sin(T * 1.1 + i * 2.3)); if (a < .15) continue; const bx = sacma(i, 7) / 1000 * HW, by = i % 2 ? 150 + sacma(i, 3) / 1000 * 44 : 230 + sacma(i, 5) / 1000 * 170, fx = Math.round(bx + Math.sin(T * .5 + i) * 12), fy = Math.round(by + Math.cos(T * .4 + i * 1.3) * 7); if (deniz(fx, fy)) continue; c.globalAlpha = a * .35; dk(c, fx - 1, fy - 1, 3, 3, "#ffe98a"); c.globalAlpha = a; dk(c, fx, fy, 1, 1, "#fffbd0"); } c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    if (yakin && Math.floor(T * 3) % 2) { const k = KAPI2[yakin]; dk(c, k[0] - 4, k[1] - 40, 8, 5, "#FBFF0A"); dk(c, k[0] - 2, k[1] - 42, 4, 2, "#FBFF0A"); dk(c, k[0] - 1, k[1] - 43, 2, 1, "#FBFF0A"); }
    if (hataGoster) { c.globalAlpha = .35; YUR.forEach((r) => dk(c, r[0], r[1], r[2] - r[0], r[3] - r[1], "#0f0")); ENG.forEach((r) => dk(c, r[0], r[1], r[2] - r[0], r[3] - r[1], "#f00")); ORT.forEach((r) => dk(c, r[0], r[1], r[2], r[3], "#00f")); c.globalAlpha = 1; for (const b in KAPI2) dk(c, KAPI2[b][0] - 2, KAPI2[b][1] - 2, 4, 4, "#ff0"); }
    c.restore();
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
      if (e.pointerType === "touch" || e.button !== 0 || mesgul || e.target.closest("a,button,input,form,.tik-alan,.ofis,.kaydir,.ust,.gez-hud2,.dunya")) return;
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
  window.Inis = { yuru: (x, y) => { if (gezi && !mesgul && konum < 0) geziHedef(x, y); }, tinko: () => [Math.round(P.x), Math.round(P.y), hedefYol ? hedefYol.length : 0, kx, ky, olcek], git, konum: () => konum, mesgul: () => mesgul };
})();
