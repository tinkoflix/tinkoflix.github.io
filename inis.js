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
  if (window.GECE) Object.keys(SELAM).forEach((k) => (SELAM[k] = ["geç oldu...", "yarın devam"]));   // tur 25: 00.00–05.59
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
  let ugK = null;   // yağmurlu günün uğultusu: uzun, döngülü gürültü (kasaba.js açıp kapatır; ses kapalıysa çalmaz)
  function ugultu(ac) { try {
    if (!ac || !sesAcik) { if (ugK) { const u = ugK; ugK = null; u[1].gain.setTargetAtTime(.0001, sc.currentTime, .2); setTimeout(() => { try { u[0].stop(); } catch (e) {} }, 1100); } return; }
    if (ugK) return; const c = sesHazir(); if (!c) return; const n = Math.floor(c.sampleRate * 3.1), b = c.createBuffer(1, n, c.sampleRate), v = b.getChannelData(0); for (let i = 0; i < n; i++) v[i] = Math.random() * 2 - 1;
    const k = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); k.buffer = b; k.loop = true; f.type = "bandpass"; f.frequency.value = 2600; f.Q.value = .35; g.gain.value = .0001; g.gain.setTargetAtTime(.022, c.currentTime, .9); k.connect(f); f.connect(g); g.connect(c.destination); k.start(); ugK = [k, g];
  } catch (e) {} }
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
    adimTahta: () => { nota(205, 118, .06, "triangle", .06); hisirti(950, 480, .05, .022); },   // iskelenin tahtası: daha tok, içi boş
    adimIslak: () => { nota(150, 90, .05, "triangle", .04); hisirti(2600, 1200, .07, .028); },   // yağmurlu gün
    kitir: () => { hisirti(4200, 2400, .05, .045); setTimeout(() => hisirti(3600, 2000, .05, .04), 150); },
    marti: () => { nota(1250, 980, .16, "triangle", .026); nota(1320, 900, .22, "triangle", .026, .2); },
    kap: () => nota(900, 1500, .06, "square", .028),
    zipla: () => nota(300, 760, .16, "square", .04),
    miyav: () => { nota(720, 1150, .12, "triangle", .06); nota(1150, 820, .2, "triangle", .06, .11); },
  };
  const ses = (ad) => { try { SES[ad](); } catch (e) {} };

  // ---------- veriler ----------
  const DURUM = [["sinav", "Sınav kapıda"], ["unutma", "Çalışıyorum, unutuyorum"], ["ders", "Ders çok, zaman az"], ["hiz", "Soruda yavaşım"], ["erteleme", "Hep erteliyorum"]];
  const TAKTIK = [
    ["sinav", "Bir gecede sınava hazırlanma", "98TYRslAlIY"], ["sinav", "Sınavdan önceki gece hangi hatayı yapıyorsun?", "BFQ-4fJAURc"], ["sinav", "Matematik sınavına nasıl çalışılır?", "8oU55kHouDU"], ["sinav", "Sınavda panik olursan: 5-4-3-2-1", "9VQzT6_3h1A"], ["sinav hiz", "Türkçe paragraf sorularını çözme", "oDRDZYQ3ldo"],
    ["unutma", "Unutmamak için 6 teknik", "nDhBjNZ2BlY"], ["unutma ders", "8 çalışma yönteminden en verimlisi", "eKvEsaFwOKY"],
    ["ders", "Birden fazla derse çalışma", "5NUSlLn9fug"], ["ders", "8 farklı ders çalışma taktiği", "bgkFFESt3VQ"], ["ders", "Daha az çalışıp daha iyi not almak", "Wk-SD1L4aaw"],
    ["hiz", "Zihinden yapacağın 5 işlem hilesi", "VEprphPmLoY"], ["hiz", "Zaman kazandıran 6 işlem hilesi", "cAVUGBMpDt4"],
    ["erteleme", "Ödevin neden hiç bitmiyor?", "q--n2Uee-nY"], ["erteleme", "Yorgunken asla bunu yapma", "3cjbz1pE2MM"], ["erteleme", "Yağmur dinene kadar birlikte çalışalım", "Qno6w5IH5fM"],
  ];
  // Sinema = Vizyon: perdede bu haftanın videosu, yanında sıradaki video ve geri sayımı. Güncelleme: node konsept_inis/vizyon_guncelle.cjs "Sıradaki ad" "2026-12-30T17:00"
  const VIZYON = {"simdi":["8oU55kHouDU","Matematik Sınavına Nasıl Çalışılır?"],"sirada":["Sınav Rehberi 2: Türkçe","2026-12-23T17:00:00+03:00"],"onceki":[["Qno6w5IH5fM","Yağmur Dinene Kadar Benimle Ders Çalış"],["eKvEsaFwOKY","8 Ders Çalışma Yöntemini Sıraladım: Hangisi En VERİMLİ?"],["Oc3MqZvAu6U","Kar Yağarken Benimle Ders Çalış"]]};
  let VZ = VIZYON.simdi;   // kasabadaki afiş panosu da bunu gösterir (GZ.vizyon)
  // sıradaki videolar (içerik takviminden; geçen satır kendiliğinden düşer) ve özel gün notları [ilk gün, son gün, not]
  // [ad, zaman, "aksam"]: üçüncü alan varsa saat kesin değildir, sitede saat yazmaz.
  const PROGRAM = [["Sınav Rehberi 2: Türkçe","2026-12-24T16:30:00+03:00"],["Sınav Rehberi 3: Fen","2026-12-30T17:00:00+03:00"],["Sınav Rehberi 4: İngilizce","2027-01-02T17:00:00+03:00"],["Sınav Rehberi 5: Edebiyat","2027-01-06T17:00:00+03:00"]];
  // "Yayında" yalnız saate bakmaz: adın son kelimesi (Türkçe, Fen...) kanaldaki son videonun başlığında geçmeli (veri/vizyon.json)
  const yayinda = (p) => VZ[1].toLocaleLowerCase("tr").includes(p[0].split(" ").pop().toLocaleLowerCase("tr")); let notTazele = null;
  const GUNLER = [["2026-12-31","2026-12-31","Yılın son günü. Bugün ders yok, vicdan azabı da yok."],["2027-01-01","2027-01-01","İyi yıllar. Plan yarın da yapılır, bugün dinlen."],["2027-01-04","2027-01-15","Yazılı haftaları başladı. Kontrol listesi Kütüphane'de duruyor."],["2027-01-22","2027-01-22","Bugün karne günü. Notun ne olursa olsun tatili hak ettin."],["2027-01-23","2027-02-05","Yarıyıl tatili. Kasaba açık, acele eden yok."],["2027-02-08","2027-02-08","İkinci dönem bugün başlıyor. İlk hafta yalnızca düzenini kur."],["2027-03-05","2027-03-05","LGS'ye 100 gün var. Yüz gün uzun süre; bugün tek konu yeter."],["2027-03-11","2027-03-11","YKS'ye 100 gün var. Bugün bayram; saymaya yarın başlarsın."],["2027-03-09","2027-03-10","İyi bayramlar. Kitaplar üç gün bekler."],["2027-04-23","2027-04-23","23 Nisan kutlu olsun. Kasabada bugün tatil havası var."],["2027-05-16","2027-05-19","İyi bayramlar. Bir gün dinlenmek kimseye sınav kaybettirmedi."],["2027-06-12","2027-06-12","Yarın LGS. Bu akşam yeni konu açma, erken yat."],["2027-06-13","2027-06-13","Bugün LGS. Kolay gelsin; bildiğini yap, yeter."],["2027-06-18","2027-06-18","Yarın TYT. Çantanı bu akşam hazırla, erken yat."],["2027-06-19","2027-06-20","YKS hafta sonu. Kolay gelsin; bildiğini yap, yeter."],["2027-06-25","2027-06-25","Karne günü. Yaz başladı, kasaba yerinde duruyor."]];
  // bugünün tarihi (?gun=YYYY-AA-GG ile denenir): günün notu ve kartların açılışı buna bakar
  const BUGUN = (() => { const t = new Date(); return (/[?&]gun=(\d{4}-\d\d-\d\d)/.exec(location.search) || [])[1] || t.getFullYear() + "-" + String(t.getMonth() + 1).padStart(2, "0") + "-" + String(t.getDate()).padStart(2, "0"); })();
  // Kütüphane kartları [no, ad, renk, açılış günü, pdf, kapak, video]. Günü gelmeyen kart "?" olarak bekler, günü gelince kendiliğinden açılır. Dosyası hazır olmayan kartın günü boş kalır.
  const KART = [["#001", "Sınav Haftası Kontrol Listesi", "#2f9e8f", "2026-12-10", "kartlar/sinav_haftasi_kontrol_listesi.pdf", "gorsel/kapak_kontrol.jpg", "", "gorsel/kontrol_listesi_sayfa.jpg", ["Yazdır, masanda görünen bir yere as.", "Her gün yalnız bir kutuyu seç ve işaretle.", "Bitmeyen kutuyu ertesi güne taşı."], "kartlar/sinav_haftasi_kontrol_listesi.jpg"], ["#002", "Son Gece Planı", "#2b4f9c", "2026-12-22", "kartlar/son_gece_plani.pdf", "gorsel/kapak_son_gece.jpg", "98TYRslAlIY", "gorsel/son_gece_plani_sayfa.jpg", ["Yarın yazılın varsa akşam bu sayfayı aç.", "Adımları sırayla yap, bitirdikçe kutuyu işaretle.", "Takıldığın adımın anlatımı videoda."], "kartlar/son_gece_plani.jpg"], ["#003", "Aralıklı Tekrar Programı", "#d9241f", "2026-12-22", "kartlar/aralikli_tekrar_programi.pdf", "gorsel/kapak_aralikli.jpg", "eKvEsaFwOKY", "gorsel/aralikli_tekrar_sayfa.jpg", ["O gün çalıştığın konuyu kutuya yaz.", "TEKRAR satırı bugün hangi günlere döneceğini söyler.", "Kitabı kapat, aklında kalanı yaz; sonra kutuyu işaretle."], "kartlar/aralikli_tekrar_programi.jpg"], ["#004", "Cornell Not Sayfası", "#5d7896", "", "kartlar/cornell_not_sayfasi.pdf", "gorsel/cornell_not_sayfasi.jpg", ""]];

  // ---------- yüzey içerikleri ----------
  const sira = (n) => `<span class="sira"><i></i>BİNA 0${n} / 06</span>`;
  let INDI = []; try { INDI = JSON.parse(localStorage.getItem("tinko-indi") || "[]") || []; } catch (e) {}   // indirilen kartlar (yalnız bu cihazda)
  const HEDIYE = [["masa", "Gece masası", 1], ["cati", "Çatı", 1], ["kitap", "Kitap kulesi", 1], ["odak", "Odak modu", 1], ["iskele", "İskele", 1], ["kasaba", "Kasaba gecesi", 2, "sayfa"], ["pp_gece", "Depoda Gece", 2, "depo", 1], ["pp_tinko", "Çatıda Tinko", 2, "parkur", 1]];   // Dükkan: ücretsiz duvar kâğıtları (hediye_kaynak/kanal_dili, ChatGPT afiş dili); 0 = henüz yok, 2 = gizli ödül (4. alan koşul, 5. alan 1 ise kare profil resmi: odul_yap.cjs)
  const sayfaTamam = () => { try { return (JSON.parse(localStorage.getItem("tinko-sayfa") || "[]") || []).length >= 7; } catch (e) { return false; } };
  const oyunKayit = (ad) => { try { return JSON.parse(localStorage.getItem("tinko-oyun-" + ad)) || {}; } catch (e) { return {}; } };
  const ODUL = { sayfa: ["7 KAYIP SAYFA", sayfaTamam], depo: ["SANDIK DEPOSU", () => oyunKayit("depo").n >= 8], parkur: ["İSKELE PARKURU", () => { const b = oyunKayit("parkur").bitti; return Array.isArray(b) && b.length >= 3 && b.every(Boolean); }] };   // gizli hediyeler: koşul sağlanınca rafta açılır
  const hdKart = (h, i) => h[2] === 2 && !ODUL[h[3]][1]() ? `<div class="hd yolda2 gizli${h[4] ? " kare" : ""}" data-gizli="${i}" style="--n:${i + 2}"><span class="hg"><i>?</i></span><b>Gizli</b><small>${ODUL[h[3]][0]}</small></div>` : h[2] ? `<div class="hd${h[2] === 2 ? " odul" : ""}${h[4] ? " kare" : ""}" style="--n:${i + 2}"><a class="hg" data-hg="${h[0]}"${h[4] ? " data-kare" : ""} aria-label="${h[1]}: indir"><img alt="" draggable="false"><i>↓ İNDİR</i></a><b>${h[1]}</b><small></small></div>` : `<div class="hd yolda2" style="--n:${i + 2}"><span class="hg"><i>?</i></span><b>${h[1]}</b><small>YAKINDA</small></div>`;
  const ICERIK = {
    kutuphane: () => { const acik = KART.filter((k) => k[3] && k[3] <= BUGUN), ana = acik[acik.length - 1], gun = (g) => new Date(g + "T12:00:00").toLocaleDateString("tr-TR", { day: "numeric", month: "long" }).toLocaleUpperCase("tr");
      return `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(1)}<h2>Kütüphane</h2><p class="tanim">Videolarda anlattıklarımın tek sayfalık hali. İndir, yazdır, arkadaşına at.</p></div><div class="notk">Hepsi ücretsiz.<br>Üye olmak yok.</div></div>
      <div class="kartlar" data-y="${KART.length - acik.length}">${[...acik].reverse().concat(KART.filter((k) => !acik.includes(k))).map((k, j) => { const i = KART.indexOf(k), st = `--n:${j + 2};--kr:${k[2]};--s:${5 + j * 1.3}s;--g:-${j * 1.1}s;--a:${-1.2 + j * .3}deg;--b:${.9 + j * .25}deg`;   // en yeni kart en solda, bekleyenler sonda
        return acik.includes(k) ? `<div class="pk acik${k === ana ? " ana" : ""}${INDI.includes(k[0]) ? " indi" : ""}" data-onz="${i}" data-no="${k[0]}" style="${st}"><img class="kapak" alt="" draggable="false" data-src="${k[5]}"><a class="buyut" data-onz="${i}" aria-label="${k[1]}: önizle">⤢ ÖNİZLE</a><u class="damga">İNDİRDİN</u><b>${k[0]}</b>${(new Date(BUGUN) - new Date(k[3])) / 864e5 < 7 ? '<u class="yeni">YENİ</u>' : ""}<strong>${k[1]}</strong><div class="dugmeler2"><a href="${k[4]}" download>↓ İNDİR</a>${k[6] && k === ana ? `<a class="ikinci" ${yt(k[6])}>▶ VİDEOSU</a>` : ""}</div></div>`
          : `<div class="pk yolda" style="${st}"><i></i><b>${k[0]}</b><strong class="soru-i">?</strong><span>${k[3] ? "AÇILIŞ " + gun(k[3]) : "YAKINDA"}</span></div>`; }).join("")}</div></div>`; },
    atolye: () => `<div class="ic gir"><div class="sol" style="--n:0">${sira(2)}<h2>Atölye</h2><div class="cizgi"></div><h3 class="soru">Bugün derdin <em>ne?</em></h3><p class="soru-alt">↓ Sana uyanı seç, taktik kartı gelsin.</p><div class="durumlar">${DURUM.map((d, i) => `<a data-d="${d[0]}"${i ? "" : ' class="acik"'}>${d[1]}</a>`).join("")}</div></div>
      <div class="sag2" style="--n:2"><div class="bilgi"><small class="etiket"><i>i</i>BUGÜN ŞUNU DENE</small><div class="satir"><p class="dene"></p><a class="denedim" data-denedim></a></div><p class="iyi"><span>＋ Bununla iyi gider:</span><a data-iyi role="button" tabindex="0"></a><a class="gonder" data-gonder role="button" tabindex="0">↗ Arkadaşına gönder</a></p></div><small class="etiket ikinci-b">VİDEOSU</small><div class="tliste vizgara"></div><div class="sayfala" hidden><a data-sy="-1" aria-label="Önceki videolar">‹</a><span></span><a data-sy="1" aria-label="Sonraki videolar">›</a></div></div></div>`,
    kule: () => { let t = ""; for (let i = 0; i < 60; i++) t += `<span class="tik${i % 5 === 0 ? " b" : ""}" style="transform:rotate(${i * 6}deg) translateY(calc(var(--rr) * -1))"></span>`;
      return `${t}<div class="ibre"></div><div class="ic gir"><h2 style="--n:0">Odak Kulesi</h2><span class="evre" style="--n:1">ÇALIŞMA</span><div class="sayi" style="--n:1"><span>25</span><u>:</u><span>00</span></div>
      <div class="secim" style="--n:2"><a class="acik" data-c="25" data-m="5">25 / 5</a><a data-c="40" data-m="10">40 / 10</a><a data-c="50" data-m="10">50 / 10</a></div>
      <div class="tuslar" style="--n:3"><a class="dg r" data-basla>▶ BAŞLAT</a><a class="dg" data-sifirla aria-label="Sıfırla">↺</a><a class="dg" data-atla aria-label="Bu evreyi atla">▸▸</a></div><div class="turlar" style="--n:4" aria-label="Bugün biten turlar"></div>
      <p class="tanim" style="--n:4">Telefonu başka odaya bırak. Süre bitince kısa bir ses çalar, sonra mola başlar.</p></div>`; },
    arcade: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(4)}<h2>Arcade</h2></div><p class="tanim">Videolardaki taktikleri oynayarak dene.<br>Kayıt yok, süre yok, skor tablosu yok.</p></div>
      <div class="salon2"><div class="oyun" data-oyun="hesap" style="--n:2"><div class="oust"><span data-h="soru">ZİHİNDEN HESAP</span><span data-h="dogru">★ 0</span></div><div class="ifade" data-h="ifade">Hazır mısın?</div>
      <form autocomplete="off"><input inputmode="numeric" aria-label="Cevabın" placeholder="?" disabled><button type="submit">BAŞLA</button></form><p class="ipucu3" data-h="ipucu">10 soru. Kâğıt kalem yok, kafandan.</p><a class="ovideo" data-h="video" hidden ${yt("VEprphPmLoY")}>▶ Bu kısa yolların videosu</a></div>
      <div class="oyun dikkat" data-oyun="dikkat" hidden><div class="oust"><span data-k="no">DİKKAT TESTİ</span><span data-k="dogru">★ 0</span></div><div class="ifade kelime" data-k="kelime">Hazır mısın?</div><div class="renkler" data-k="renkler"></div><p class="ipucu3" data-k="ipucu">Yazıyı okuma, yazının <b>rengini</b> seç. 20 kelime.</p></div>
      <div class="oyun akil" data-oyun="akil" hidden><div class="oust"><span data-a="no">AKLINDA TUT</span><span data-a="en">★ 0</span></div><div class="kareler" data-a="kareler">${[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => `<a data-kr="${i}" role="button" tabindex="0" aria-label="Kare ${i + 1}"></a>`).join("")}</div><div class="renkler" data-a="dugme"></div><p class="ipucu3" data-a="ipucu">Yanan kareleri izle, sonra aynı sırayla dokun.</p><a class="ovideo" data-a="video" hidden ${yt("nDhBjNZ2BlY")}>▶ Unutmamak için 6 teknik</a></div>
      <div class="yan" style="--n:3"><a class="oy sec" data-oyunsec="hesap"><b>ZİHİNDEN HESAP</b><span>Kısa yollarla kafadan işlem.</span></a><a class="oy" data-oyunsec="dikkat"><b>DİKKAT TESTİ</b><span>Yazıyı okuma, rengine bak.</span></a><a class="oy" data-oyunsec="akil"><b>AKLINDA TUT</b><span>Yanan kareleri sırayla hatırla.</span></a></div></div></div>`,
    sinema: () => `<div class="geri">3</div><div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(5)}<h2>Sinema</h2></div><div class="gise"><small>KAÇ DAKİKAN VAR?</small><div><a data-gs="hafta" class="acik">BU HAFTA</a><a data-gs="kisa">1 DK</a><a data-gs="orta">10 DK</a><a data-gs="uzun">1 SAAT</a></div></div></div>
      <div class="film"><a class="afis" ${yt(VIZYON.simdi[0])} style="--n:2"><img alt="" draggable="false" data-src="https://i.ytimg.com/vi/${VIZYON.simdi[0]}/maxresdefault.jpg"><span class="oynat"></span><small>ŞİMDİ PERDEDE</small><b>${VIZYON.simdi[1]}</b></a>
      <div class="sagfilm" style="--n:3"><div class="vz-sirada"><small>SIRADAKİ FİLM</small><b data-vz="ad"></b><span data-vz="gun"></span><em data-vz="kalan"></em></div>
      <small class="vz-bas">KAÇIRDIYSAN</small><div class="vz-onceki">${VIZYON.onceki.map((v) => `<a ${yt(v[0])}><img alt="" draggable="false" data-src="https://i.ytimg.com/vi/${v[0]}/mqdefault.jpg"><b>${v[1]}</b></a>`).join("")}</div>
      <a class="tumu2" href="https://www.youtube.com/@tinkobey/videos" target="_blank" rel="noopener">Tümü YouTube'da ▸</a></div></div></div>`,
    dukkan: () => `<div class="ic gir"><div class="ust2" style="--n:0"><div>${sira(6)}<h2>Dükkan</h2><p class="tanim">Önce hediyeler: duvar kâğıtları ücretsiz. Üçü gizli, kasabada oynayınca açılır. Ajanda ve kart setleri hazırlanıyor, açılınca videoda söyleyeceğim. <a class="gonder" data-gonder role="button" tabindex="0">↗ Arkadaşına gönder</a></p></div><div class="hsec"><a data-hs="tel">TELEFON</a><a data-hs="pc">BİLGİSAYAR · TABLET</a></div></div>
      <div class="raf" data-hs="pc">${HEDIYE.map(hdKart).join("")}<div class="hd kare giy" style="--n:10"><button class="hg" data-aksac aria-label="Tinko'yu giydir"><canvas data-akson="0" width="28" height="28"></canvas></button><b>Tinko'yu giydir</b><small>3 AKSESUAR</small></div></div></div>`,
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
  // Tinko'nun kısa tepkisi: yaptığın şeye göre balonu değişir, göz kırpar
  function soyle(b, metin, sure) { const k = kat(b); if (!k) return; k.ic.querySelector(".selam").textContent = metin; k.mk.classList.add("uzerinde"); clearTimeout(k.sz); k.sz = setTimeout(() => k.mk.classList.remove("uzerinde"), sure || 2200); }

  // tur 25: paylaş. Telefonda sistemin paylaşım menüsü, bilgisayarda bağlantı panoya kopyalanır. Hiçbir yere veri gitmez.
  function bildir(m) { let b = document.querySelector(".bildirim"); if (!b) b = html(document.body, '<div class="bildirim" role="status"></div>'); b.textContent = m; b.classList.add("acik"); clearTimeout(b.z); b.z = setTimeout(() => b.classList.remove("acik"), 2400); }
  function paylas(baslik, metin, yol) { const url = "https://tinko.com.tr/" + yol; ses("sec");
    if (navigator.share && matchMedia("(pointer:coarse)").matches) { navigator.share({ title: baslik, text: metin, url }).catch(() => {}); return; }
    const tamam = () => bildir("Bağlantı kopyalandı. Arkadaşına yapıştır."); try { navigator.clipboard.writeText(metin + " " + url).then(tamam, () => bildir(url)); } catch (e) { bildir(url); } }

  // ---------- Atölye: derdini seç, o derde göre ilk adım ve videolar ----------
  (function () {
    const AK = kat("atolye"), yz = AK.yz, liste = yz.querySelector(".tliste"), dene = yz.querySelector(".dene");
    const DENE = { sinav: "Önce yarım bildiğin konulardan başla.", unutma: "Kitabı kapat, aklında kalanı kâğıda yaz.", ders: "Güne en fazla üç ders koy.", hiz: "Sayıyı parçala: 25 × 48 = 100 × 12", erteleme: "Telefonu başka odaya bırak, 5 dk otur." };
    const IYI = { sinav: ["Kontrol Listesi kartı", 0], unutma: ["Aklında Tut oyunu", 3, "akil"], ders: ["Odak Kulesi, 25 / 5", 2], hiz: ["Zihinden Hesap oyunu", 3, "hesap"], erteleme: ["Odak Kulesi, 25 dakika", 2] }, iyi = yz.querySelector("[data-iyi]");
    iyi.onclick = () => { const h = IYI[dert]; if (h[2]) kat("arcade").yz.querySelector('[data-oyunsec="' + h[2] + '"]').click(); git(h[1]); };
    yz.querySelector("[data-gonder]").onclick = () => paylas("Tinko'dan taktik", "Tinko'dan taktik: " + DENE[dert], "taktikler");
    const sayfala = yz.querySelector(".sayfala"), dnd = yz.querySelector("[data-denedim]"); let sf = 0, dert = "sinav", DND = {};
    try { DND = JSON.parse(localStorage.getItem("tinko-denedim") || "{}") || {}; } catch (e) {}
    // videolar üçer üçer sayfalanır (telefonda hepsi alt alta görünür); "Bunu denedim" yalnız bu cihazda durur
    const sayfaYaz = () => { const a = [...liste.children], n = Math.ceil(a.length / 3); sf = Math.max(0, Math.min(n - 1, sf)); a.forEach((x, i) => x.classList.toggle("sg", Math.floor(i / 3) !== sf)); sayfala.hidden = n < 2; sayfala.children[1].textContent = (sf + 1) + " / " + n; sayfala.children[0].classList.toggle("yok", sf === 0); sayfala.children[2].classList.toggle("yok", sf === n - 1); };
    const dndYaz = () => { dnd.classList.toggle("oldu", !!DND[dert]); dnd.textContent = DND[dert] ? "✓ Denedin" : "Bunu denedim"; yz.querySelectorAll("[data-d]").forEach((x) => x.classList.toggle("oldu", !!DND[x.dataset.d])); };
    sayfala.onclick = (e) => { const a = e.target.closest("[data-sy]"); if (a) { sf += +a.dataset.sy; sayfaYaz(); } };
    dnd.onclick = () => { if (DND[dert]) delete DND[dert]; else { DND[dert] = BUGUN; ses("dogru"); soyle("atolye", "helal!"); } try { localStorage.setItem("tinko-denedim", JSON.stringify(DND)); } catch (e) {} dndYaz(); };
    const doldur = (d) => { dert = d; dene.textContent = DENE[d]; iyi.textContent = IYI[d][0] + " ▸"; dene.style.animation = "none"; void dene.offsetWidth; dene.style.animation = ""; liste.innerHTML = TAKTIK.filter((t) => t[0].split(" ").includes(d)).map((t, i) => `<a ${yt(t[2])} style="--n:${i}"><span class="kp"><img alt="" draggable="false" ${AK.yuklu ? "src" : "data-src"}="https://i.ytimg.com/vi/${t[2]}/mqdefault.jpg"><i>▶</i></span><b>${t[1]}</b></a>`).join(""); liste.scrollTop = 0; sf = 0; sayfaYaz(); dndYaz(); };
    yz.querySelectorAll("[data-d]").forEach((a) => a.onclick = () => { yz.querySelectorAll("[data-d]").forEach((x) => x.classList.toggle("acik", x === a)); doldur(a.dataset.d); });
    doldur("sinav");
  })();


  // ---------- Sinema: vizyon (sıradaki videonun günü ve kalan süre; dakikada bir yenilenir) ----------
  (function () {
    const yz = kat("sinema").yz, q = (s) => yz.querySelector(s), ad = q('[data-vz="ad"]'), gun = q('[data-vz="gun"]'), kalan = q('[data-vz="kalan"]');
    const yaz = () => {
      const simdi = Date.now(), p = PROGRAM.find((x) => new Date(x[1]) - simdi > (yayinda(x) ? -216e5 : -1728e5));   // yayından 6 saat sonrasına kadar aynı film, sonra sıradaki; kanalda görünmediyse 2 gün bekler
      if (!p) { ad.textContent = "Yeni film yolda"; gun.textContent = "Günü belli olunca burada yazar."; kalan.hidden = true; return; }
      const z = new Date(p[1]), dk = Math.floor((z - simdi) / 60000), g = Math.floor(dk / 1440), s = Math.floor((dk % 1440) / 60);
      ad.textContent = p[0]; kalan.hidden = false;
      const tarih = z.toLocaleDateString("tr-TR", { weekday: "long", day: "numeric", month: "long" }), cikti = yayinda(p), bugunMu = z.toDateString() === new Date(simdi).toDateString();
      if (dk <= 0 && !cikti && !bugunMu) { gun.textContent = "Günü belli olunca burada yazar."; kalan.textContent = "Çok yakında"; return; }
      gun.textContent = tarih + (p[2] ? " akşamı" : " · " + String(z.getHours()).padStart(2, "0") + "." + String(z.getMinutes()).padStart(2, "0"));
      kalan.textContent = cikti ? "Yayında, kanalda izle" : p[2] && bugunMu ? "Son rötuşlar yapılıyor" : dk <= 0 ? "Bugün kanalda" : dk < 60 ? dk + " dakika sonra" : g ? g + " gün " + s + " saat sonra" : s + " saat " + (dk % 60) + " dk sonra";
    };
    yaz(); setInterval(yaz, 60000);
    // perdedeki video ve "Kaçırdıysan": her gece yenilenen veri/vizyon.json (okunamazsa sayfadaki liste kalır)
    const kimlik = (v) => Array.isArray(v) && /^[\w-]{11}$/.test(v[0]) && typeof v[1] === "string" && v[1].length < 140;
    const sonV = document.querySelector(".giris .ikincil"); if (sonV) sonV.href = "https://youtu.be/" + VIZYON.simdi[0];
    const resim = (im, u) => { if (im.getAttribute("src")) im.src = u; else im.dataset.src = u; };
    // bilet gişesi: vaktine göre perdeye başka film gelir; aynı bilete yeniden basınca sıradaki film
    const GISE = { kisa: [["3cjbz1pE2MM", "Yorgunken Asla Bunu Yapma"], ["q--n2Uee-nY", "Ödevin Neden Hiç Bitmiyor?"], ["RSR7PhSIpBI", "Bütün İşlerin Bu Kavanoza Sığar"], ["mkIfjpK-jL4", "Ders Çalışmak İçin En Kötü Saat"], ["9VQzT6_3h1A", "Sınavda Panik Olursan 5-4-3-2-1 Yap"]],
      orta: [["eKvEsaFwOKY", "8 Ders Çalışma Yöntemini Sıraladım"], ["cAVUGBMpDt4", "Sınavda Zaman Kazandıran 6 İşlem Hilesi"], ["8oU55kHouDU", "Matematik Sınavına Nasıl Çalışılır?"], ["nDhBjNZ2BlY", "Öğrendiklerini Unutmamak İçin 6 Teknik"], ["5NUSlLn9fug", "Birden Fazla Derse Çalışma Sanatı"]],
      uzun: [["Qno6w5IH5fM", "Yağmur Dinene Kadar Benimle Ders Çalış"], ["Oc3MqZvAu6U", "Kar Yağarken Benimle Ders Çalış"], ["NtCbQlHYzVE", "Benimle 2 Saat Ders Çalış"]] };
    const GAD = { hafta: "ŞİMDİ PERDEDE", kisa: "1 DAKİKALIK SEANS", orta: "10 DAKİKALIK SEANS", uzun: "UZUN SEANS · BİRLİKTE ÇALIŞ" }, GSOZ = { hafta: "film başlıyor", kisa: "kısa ve net", orta: "mısır hazır", uzun: "defterini al" }, gsNo = {}; let hafta = VIZYON.simdi, gs = "hafta";
    const perde = (v, tur) => { const a = q(".afis"), im = a.querySelector("img"); a.href = tur === "kisa" ? "https://www.youtube.com/shorts/" + v[0] : "https://youtu.be/" + v[0]; a.querySelector("b").textContent = v[1]; a.querySelector("small").textContent = GAD[tur]; a.classList.toggle("dikey", tur === "kisa");
      im.onerror = () => { if (!/hqdefault/.test(im.src)) im.src = "https://i.ytimg.com/vi/" + v[0] + "/hqdefault.jpg"; }; resim(im, "https://i.ytimg.com/vi/" + v[0] + (tur === "kisa" ? "/oar2.jpg" : "/maxresdefault.jpg")); a.classList.remove("degis"); void a.offsetWidth; a.classList.add("degis"); };
    q(".gise").onclick = (e) => { const b = e.target.closest("[data-gs]"); if (!b) return; const t = b.dataset.gs; if (t !== "hafta") gsNo[t] = t === gs ? (gsNo[t] + 1) % GISE[t].length : (gsNo[t] || 0); gs = t; yz.querySelectorAll("[data-gs]").forEach((x) => x.classList.toggle("acik", x === b)); perde(t === "hafta" ? hafta : GISE[t][gsNo[t]], t); soyle("sinema", GSOZ[t], 1800); };
    if (location.protocol !== "file:" && window.fetch) fetch("veri/vizyon.json?g=" + new Date().toISOString().slice(0, 10)).then((r) => r.ok ? r.json() : null).then((v) => {
      if (!v || !kimlik(v.simdi) || !Array.isArray(v.onceki) || !v.onceki.every(kimlik)) return;
      if (sonV) sonV.href = "https://youtu.be/" + v.simdi[0];
      hafta = v.simdi; VZ = v.simdi; yaz(); if (notTazele) notTazele(); if (gs === "hafta") perde(hafta, "hafta");
      yz.querySelectorAll(".vz-onceki a").forEach((e, i) => { const o = v.onceki[i]; if (!o) return; e.href = "https://youtu.be/" + o[0]; e.querySelector("b").textContent = o[1]; resim(e.querySelector("img"), "https://i.ytimg.com/vi/" + o[0] + "/mqdefault.jpg"); });
    }).catch(() => {});
  })();

  // ---------- Odak Kulesi: çalışan sayaç (bu sekmede). Sayaç çalışırken odak modu: menü ve yazılar çekilir, fare oynayınca geri gelir. Yalnız bugün biten tur sayısı bu cihazda durur ----------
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
    const turY = yz.querySelector(".turlar"); let tur = 0; try { const k = JSON.parse(localStorage.getItem("tinko-tur") || "{}"); if (k.g === BUGUN) tur = +k.n || 0; } catch (e) {}
    const turYaz = () => { const n = Math.max(4, Math.min(12, tur + 1)); turY.innerHTML = Array.from({ length: n }, (_, i) => "<i" + (i < tur ? ' class="d"' : "") + "></i>").join("") + "<span>" + (tur ? "bugün " + tur + " tur" : "bugünün turları") + "</span>"; }; turYaz();
    let uyanZ = 0; const uyan = () => { const k = document.documentElement; if (!k.classList.contains("odak")) return; k.classList.add("uyan"); clearTimeout(uyanZ); uyanZ = setTimeout(() => k.classList.remove("uyan"), 2600); };
    addEventListener("pointermove", uyan, { passive: true }); addEventListener("pointerdown", uyan, { passive: true }); addEventListener("keydown", uyan);
    function yaz() {
      dk.textContent = iki(Math.floor(kalan / 60)); sn.textContent = iki(kalan % 60);
      evreY.textContent = evre === "calis" ? "ÇALIŞMA" : "MOLA"; yz.classList.toggle("molada", evre === "mola"); yz.classList.toggle("calisiyor", !!zaman);
      const ilerledi = zaman || kalan !== toplam; ibre.style.animation = ilerledi ? "none" : ""; ibre.style.transform = ilerledi ? `rotate(${360 * (1 - kalan / toplam)}deg)` : "";
      document.title = zaman ? iki(Math.floor(kalan / 60)) + ":" + iki(kalan % 60) + " · " + (evre === "calis" ? "Çalışma" : "Mola") : asil; window.SAYAC_ACIK = !!zaman; document.documentElement.classList.toggle("odak", !!zaman);
    }
    const kur = (e) => { evre = e; kalan = toplam = (e === "calis" ? calis : mola) * 60; };
    const dur = () => { clearInterval(zaman); zaman = null; };
    function tik() { kalan = Math.max(0, Math.ceil((bitis - Date.now()) / 1000)); if (kalan === 0) { bip(evre === "calis" ? 3 : 2); if (evre === "calis") { tur++; try { localStorage.setItem("tinko-tur", JSON.stringify({ g: BUGUN, n: tur })); } catch (e) {} turYaz(); } kur(evre === "calis" ? "mola" : "calis"); bitis = Date.now() + kalan * 1000; } yaz(); }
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
    function yeni() { q("video").hidden = true; no++; soru = TUR[r(0, TUR.length - 1)](); sY.textContent = "SORU " + no + " / 10"; dY.textContent = "★ " + dogru; ifade.textContent = soru[0] + " = ?"; ifade.className = "ifade";
      giris2.value = ""; giris2.disabled = false; giris2.focus({ preventScroll: true }); dugme.textContent = "CEVAPLA"; ipucu.textContent = "Kafandan hesapla, Enter'a bas."; bekle = false; }
    function bitti() { q("video").hidden = false; ifade.textContent = dogru + " / 10"; ifade.className = "ifade son";
      ipucu.textContent = dogru >= 8 ? "Hesap makinesi kıskandı." : dogru >= 5 ? "Fena değil. Bir tur daha?" : "Kısa yollar Atölye'deki videolarda: \"Soruda yavaşım\"ı seç.";
      giris2.disabled = true; dugme.textContent = "TEKRAR"; sY.textContent = "ZİHİNDEN HESAP"; no = 0; dogru = 0; soru = null; }
    form.onsubmit = (e) => { e.preventDefault();
      if (!soru) return yeni(); if (bekle) return no >= 10 ? bitti() : yeni();
      const v = parseInt(giris2.value.replace(/\D/g, ""), 10); if (isNaN(v)) return;
      bekle = true; giris2.disabled = true; ifade.textContent = soru[0] + " = " + soru[1];
      if (v === soru[1]) { ses("dogru"); dogru++; ifade.className = "ifade dogru"; ipucu.textContent = "Doğru!"; } else { ses("yanlis"); ifade.className = "ifade yanlis"; ipucu.textContent = "Kısa yol: " + soru[2]; }
      dY.textContent = "★ " + dogru; dugme.textContent = no >= 10 ? "SONUÇ" : "SIRADAKİ ▸"; dugme.focus({ preventScroll: true }); };
  })();

  // ---------- Arcade: Dikkat Testi (renk tuzağı). Kelimeyi değil yazının rengini seçersin; süre göstermez, sonunda ortalama tepkini söyler ----------
  (function () {
    const yz = kat("arcade").yz, q = (a) => yz.querySelector("[data-k=" + a + "]"), kelime = q("kelime"), renkler = q("renkler"), ipucu = q("ipucu"), noY = q("no"), dY = q("dogru");
    const R = [["KIRMIZI", "#ff4b45"], ["MAVİ", "#4aa8ff"], ["YEŞİL", "#3ddc6f"], ["SARI", "#FBFF0A"]];
    let no = 0, dogru = 0, hedef = -1, t0 = 0, sure = 0, son = [-1, -1], kilit = false;
    const dugmeler = (yazi) => { renkler.innerHTML = yazi ? '<a class="tek" data-r="-1">' + yazi + "</a>" : R.map((r, i) => '<a data-r="' + i + '"><kbd>' + (i + 1) + "</kbd>" + r[0] + "</a>").join(""); renkler.querySelectorAll("a").forEach((x) => { x.tabIndex = 0; x.setAttribute("role", "button"); }); };
    function yeni() { no++; let k, r; do { k = Math.floor(Math.random() * 4); r = Math.floor(Math.random() * 4); } while ((k === r && Math.random() < .8) || (k === son[0] && r === son[1])); son = [k, r]; hedef = r; kelime.textContent = R[k][0]; kelime.style.color = R[r][1]; kelime.className = "ifade kelime"; noY.textContent = "KELİME " + no + " / 20"; dY.textContent = "★ " + dogru; kilit = false; t0 = performance.now(); }
    function bitti() { hedef = -1; kelime.textContent = dogru + " / 20"; kelime.style.color = ""; kelime.className = "ifade kelime son"; noY.textContent = "DİKKAT TESTİ";
      ipucu.textContent = "Ortalama " + (sure / 20000).toFixed(1).replace(".", ",") + " sn. " + (dogru >= 18 ? "Yazı seni kandıramadı." : "Yazı gözünü çekti, değil mi? Masadaki telefon da aynısını yapar."); dugmeler("TEKRAR"); soyle("arcade", dogru >= 18 ? "keskin göz!" : "bir el daha?"); }
    function sec(i) { if (i < 0) { dogru = 0; sure = 0; no = 0; dugmeler(""); ipucu.innerHTML = "Yazıyı okuma, yazının <b>rengini</b> seç. Klavyede 1–4."; return yeni(); } if (kilit || hedef < 0) return; kilit = true; sure += performance.now() - t0; const dg = i === hedef; if (dg) dogru++; ses(dg ? "dogru" : "yanlis"); kelime.classList.add(dg ? "iyi" : "kotu"); dY.textContent = "★ " + dogru; setTimeout(() => (no >= 20 ? bitti() : yeni()), dg ? 260 : 620); }
    renkler.onclick = (e) => { const a = e.target.closest("[data-r]"); if (a) sec(+a.dataset.r); };
    addEventListener("keydown", (e) => { if (konum !== SIRA.indexOf("arcade") || kelime.parentNode.hidden || (e.target.closest && e.target.closest("input"))) return; const i = "1234".indexOf(e.key); if (i >= 0 && renkler.children.length === 4) sec(i); });
    yz.querySelectorAll("[data-oyunsec]").forEach((a) => a.onclick = () => { yz.querySelectorAll("[data-oyun]").forEach((o) => (o.hidden = o.dataset.oyun !== a.dataset.oyunsec)); yz.querySelectorAll("[data-oyunsec]").forEach((x) => x.classList.toggle("sec", x === a)); });
    dugmeler("BAŞLA");
  })();

  // ---------- Arcade: Aklında Tut (tur 25). Kareler sırayla yanar, aynı sırayla dokunursun; süre yok. Aynı uzunlukta üst üste iki hata oyunu bitirir ----------
  (function () {
    const yz = kat("arcade").yz, q = (a) => yz.querySelector("[data-a=" + a + "]"), kareler = q("kareler"), dugme = q("dugme"), ipucu = q("ipucu"), noY = q("no"), enY = q("en"), video = q("video"), KR = [...kareler.children];
    const TON = [262, 294, 330, 349, 392, 440, 494, 523, 587]; let dizi = [], sira = 0, dinle = false, en = 0, hata = 0, uz = 3, z = [];
    const sonra = (f, ms) => z.push(setTimeout(f, ms)), dugmeYaz = (y) => { dugme.innerHTML = y ? '<a class="tek" data-ab role="button" tabindex="0">' + y + "</a>" : ""; dugme.hidden = !y; };
    const yak = (i, sinif, ms) => { KR[i].classList.add(sinif); if (sinif === "yan") nota(TON[i], TON[i], .18, "triangle", .05); sonra(() => KR[i].classList.remove(sinif), ms); };
    function goster() { dinle = false; sira = 0; dizi = []; let son = -1; for (let i = 0; i < uz; i++) { let r; do r = Math.floor(Math.random() * 9); while (r === son); dizi.push(son = r); }
      noY.textContent = "SIRA: " + uz + " KARE"; ipucu.textContent = "İzle..."; dizi.forEach((k, i) => sonra(() => yak(k, "yan", 430), 550 + i * 650)); sonra(() => { dinle = true; ipucu.textContent = "Şimdi sen: aynı sırayla dokun."; }, 550 + uz * 650); }
    function bitti() { dinle = false; noY.textContent = "AKLINDA TUT"; video.hidden = false; ipucu.textContent = (en ? "En uzun sıran " + en + " kare. " : "") + "Çoğu kişi 5–6 karede takılır; akılda tutmanın sınırı var, gerisi için yazmak gerek."; dugmeYaz("TEKRAR"); soyle("arcade", en >= 6 ? "fil hafızası!" : "bir el daha?"); }
    function bas(i) { if (!dinle) return; if (i === dizi[sira]) { yak(i, "yan", 230); if (++sira < dizi.length) return; dinle = false; en = Math.max(en, uz); enY.textContent = "★ " + en; ses("dogru"); hata = 0; if (++uz > 9) return sonra(bitti, 600); ipucu.textContent = "Doğru. Bir kare daha uzuyor."; return sonra(goster, 1000); }
      dinle = false; ses("yanlis"); yak(i, "kotu", 600); yak(dizi[sira], "dogruydu", 1100); if (++hata >= 2) return sonra(bitti, 1200); ipucu.textContent = "Olmadı. Aynı uzunlukta yeni bir sıra geliyor."; sonra(goster, 1700); }
    function basla() { z.forEach(clearTimeout); z = []; KR.forEach((k) => (k.className = "")); en = 0; hata = 0; uz = 3; enY.textContent = "★ 0"; video.hidden = true; dugmeYaz(""); goster(); }
    kareler.onclick = (e) => { const a = e.target.closest("[data-kr]"); if (a) bas(+a.dataset.kr); };
    dugme.onclick = (e) => { if (e.target.closest("[data-ab]")) basla(); };
    dugmeYaz("BAŞLA");
  })();

  // ---------- Dükkan: hediye rafı (ücretsiz duvar kâğıtları; telefon / bilgisayar seçilir) ----------
  (function () {
    const D = kat("dukkan"), yz = D.yz, raf = yz.querySelector(".raf");
    const kur = (t) => { raf.dataset.hs = t; yz.querySelectorAll(".hsec a").forEach((a) => a.classList.toggle("acik", a.dataset.hs === t));
      raf.querySelectorAll("[data-hg]").forEach((a) => { const ad = a.dataset.hg, im = a.firstChild, kare = a.hasAttribute("data-kare"), u = kare ? "hediye/k_" + ad + ".jpg" : "hediye/k_" + ad + "_" + t + ".jpg"; a.href = kare ? "hediye/" + ad + ".png" : "hediye/" + ad + "_" + t + ".jpg"; a.setAttribute("download", kare ? "tinko_" + ad + ".png" : "tinko_" + ad + "_" + (t === "tel" ? "telefon" : "bilgisayar") + ".jpg"); if (D.yuklu) im.src = u; else im.dataset.src = u; a.parentNode.querySelector("small").textContent = kare ? "PROFİL RESMİ ↓" : t === "tel" ? "1440 × 2560" : "2560 × 1440"; }); };
    yz.querySelector(".hsec").onclick = (e) => { const a = e.target.closest("[data-hs]"); if (a) kur(a.dataset.hs); };
    raf.addEventListener("click", (e) => { if (e.target.closest("[data-hg]")) soyle("dukkan", "güle güle kullan"); });
    yz.querySelector("[data-gonder]").onclick = () => paylas("Tinko duvar kâğıtları", "Tinko'nun ücretsiz duvar kâğıtları:", "dukkan");
    kur(innerWidth <= 760 ? "tel" : "pc");
    addEventListener("tinko-gizli", () => { raf.querySelectorAll("[data-gizli]").forEach((g) => { const i = +g.dataset.gizli; if (ODUL[HEDIYE[i][3]][1]()) g.outerHTML = hdKart(HEDIYE[i], i); }); kur(raf.dataset.hs); });
  })();

  // ---------- Ofis: markalar için küçük pano (ayrı sayfa değil) ----------
  const ofis = html(document.body, `<div class="ofis" hidden><div class="ofis-kutu" role="dialog" aria-label="Ofis"><button class="kapat" aria-label="Kapat">×</button>
    <span class="sira" style="--r:#8a8170"><i></i>OFİS · MARKALAR İÇİN</span><h2>İş birliği</h2><p class="tanim">Ortaokul ve lise öğrencilerine sınav taktiği, çalışma yöntemi ve biraz motivasyon anlatan bir kanal.</p>
    <div class="rakamlar"><div><b>110 B+</b><span>YouTube abonesi</span></div><div><b>2,9 M</b><span>aylık görüntüleme</span></div><div><b>763 B</b><span>aylık tekil izleyici</span></div><div><b>%93</b><span>Türkiye'den izlenme</span></div></div><p class="kaynak">YouTube Studio, 3–30 Kasım 2026. Kitle: 10–18 yaş.</p>
    <div class="formatlar"><div><small>UZUN VİDEO</small><b>Video içi tanıtım</b><p>Tinko'nun anlattığı 45–90 sn'lik bölüm.</p></div><div><small>SHORTS</small><b>Kısa video</b><p>Ürünü bir öğrenci sahnesine yerleştiren tek fikir.</p></div><div><small>INSTAGRAM</small><b>Gönderi ve hikâye</b><p>@tinkoflix'te karusel ya da hikâye.</p></div></div>
    <div class="adim3"><div><b>1</b><p>Marka, ürün ve aklınızdaki fikri yazın.</p></div><div><b>2</b><p>Kapsamı birlikte netleştiririz, tek paket teklif gelir.</p></div><div><b>3</b><p>Metin onayınızdan geçer, sonra video yayınlanır.</p></div></div>
    <div class="ofis-alt"><p>Ayrıntılı rakamlar ve örnekler için yazmanız yeterli.</p><a class="dg r" style="--r:#F21817" href="mailto:tinkoflix@gmail.com?subject=%C4%B0%C5%9F%20birli%C4%9Fi">✉ tinkoflix@gmail.com</a></div>
    <p class="dip">© 2026 Tinko · Çerez yok. Ziyaretler sayılır, kim olduğun kaydedilmez.</p></div></div>`);
  const ILET = [["youtube", "YouTube", "@tinkobey", "https://www.youtube.com/@tinkobey"], ["instagram", "Instagram", "@tinkoflix", "https://www.instagram.com/tinkoflix/"], ["tiktok", "TikTok", "@tinkobey", "https://www.tiktok.com/@tinkobey"], ["quest", "Tinko Quest", "İNGİLİZCE KANAL", "https://www.youtube.com/@tinkoquest"], ["katil", "Katıl", "KANALA DESTEK", "https://www.youtube.com/@tinkobey/join"], ["posta", "E-posta", "SORU · ÖNERİ", "mailto:tinkoflix@gmail.com?subject=Merhaba%20Tinko"]];
  const ilet = html(document.body, `<div class="ofis ilet" hidden><div class="ofis-kutu ilet-kutu" role="dialog" aria-label="İletişim"><button class="kapat" aria-label="Kapat">×</button><small class="etiket"><i></i>İLAN PANOSU</small><h2>Tinko'yu bul</h2><p class="tanim">Videolar, kısa notlar, soru sormak için. İş birliği ayrı kapıda: <a data-git="ofis" href="#ofis">Ofis</a>.</p><div class="ilet-izgara">${ILET.map((k) => `<a class="ilk" href="${k[3]}"${k[3].startsWith("mailto") ? "" : ' target="_blank" rel="noopener"'}><img alt="" width="16" height="16" src="gorsel/simge/${k[0]}.png"><b>${k[1]}</b><u>${k[2]}</u></a>`).join("")}</div></div></div>`);
  const iletAc = (ac) => { ilet.hidden = !ac; if (ac) history.replaceState(null, "", "#iletisim"); else adresYaz(); };
  ilet.addEventListener("click", (e) => { if (e.target === ilet || e.target.closest(".kapat")) return iletAc(false); if (e.target.closest("[data-git]")) ilet.hidden = true; });
  const ofisAc = (ac) => { ofis.hidden = !ac; if (ac) history.replaceState(null, "", "#ofis"); else adresYaz(); };
  ofis.onclick = (e) => { if (e.target === ofis || e.target.closest(".kapat")) ofisAc(false); };

  // ---------- Kütüphane: kart önizlemesi (indirmeden önce sayfanın kendisi) ----------
  const onz = html(document.body, `<div class="ofis onz" hidden><div class="ofis-kutu onz-kutu" role="dialog" aria-label="Kart önizlemesi"><button class="kapat" aria-label="Kapat">×</button><div class="onz-sayfa"><img alt="" draggable="false"></div>
    <div class="onz-yan"><span class="sira"><i></i><b data-o="no"></b></span><h2 data-o="ad"></h2><small class="etiket2">NASIL KULLANILIR</small><ol class="nasil" data-o="nasil"></ol><a class="dg r" style="--r:#F21817" data-o="indir" download>↓ İNDİR (PDF)</a><a class="dg" data-o="gorsel" download>▣ TELEFONA KAYDET</a><a class="dg ince" data-o="ac" target="_blank" rel="noopener">⎙ AÇ VE YAZDIR</a><div class="ikili"><a class="dg ince" data-o="video" target="_blank" rel="noopener">▶ VİDEOSU</a><a class="dg ince" data-o="gonder" role="button" tabindex="0">↗ GÖNDER</a></div></div></div></div>`);
  const onzAc = (i) => { const k = KART[i]; if (!k || !k[4]) return; const q = (a) => onz.querySelector("[data-o=" + a + "]"); q("no").textContent = "KART " + k[0]; q("ad").textContent = k[1]; onz.querySelector(".sira").style.setProperty("--r", k[2]); onz.querySelector("img").src = k[7] || k[5]; onz.dataset.no = k[0]; q("nasil").innerHTML = (k[8] || ["Yazdırıp masana as ya da telefonunda tut."]).map((x) => "<li>" + x + "</li>").join(""); q("indir").href = q("ac").href = k[4]; q("gorsel").hidden = !k[9]; if (k[9]) { q("gorsel").href = k[9]; q("gorsel").setAttribute("download", "tinko_" + k[9].split("/").pop()); } onz.dataset.ad = k[1]; q("video").hidden = !k[6]; if (k[6]) q("video").href = "https://youtu.be/" + k[6]; onz.hidden = false; };
  const indirdi = (no) => { if (!INDI.includes(no)) { INDI.push(no); try { localStorage.setItem("tinko-indi", JSON.stringify(INDI)); } catch (e) {} } document.querySelectorAll('.pk[data-no="' + no + '"]').forEach((x) => x.classList.add("indi")); soyle("kutuphane", "iyi seçim!"); };
  onz.onclick = (e) => { if (e.target.closest("[data-o=indir],[data-o=gorsel]")) indirdi(onz.dataset.no); if (e.target.closest("[data-o=gonder]")) paylas("Tinko kartı", "Tinko'nun ücretsiz kartı: " + onz.dataset.ad, "kartlar"); if (e.target === onz || e.target.closest(".kapat")) onz.hidden = true; };
  kat("kutuphane").yz.addEventListener("click", (e) => { const dl = e.target.closest("a[download]"); if (dl) return indirdi(dl.closest(".pk").dataset.no); const a = e.target.closest("[data-onz]"); if (a && !e.target.closest(".dugmeler2")) onzAc(+a.dataset.onz); });
  kat("kutuphane").yz.querySelectorAll(".pk").forEach((p) => p.addEventListener("pointerenter", () => soyle("kutuphane", p.classList.contains("yolda") ? "o daha hazırlanıyor" : p.classList.contains("indi") ? "bunu almıştın" : "bunu masana as", 1800)));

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
  // Kare isteği. Tarayıcının verdiği kare saatine güvenilmez: uzak masaüstü, sanal ekran ve bazı uygulama içi tarayıcılarda sayfa saatinden geri kalır, geçiş hiç bitmezdi
  // (OYNA açılmıyor, "Kasabaya dön" binada kalıyordu). Saat hep performance.now(); kare 250 ms gelmezse zamanlayıcı devralır.
  const kareIste = (f, gizliyken) => { let z = 0, r = 0, bitti = false; const g = () => { if (bitti) return; bitti = true; clearTimeout(z); cancelAnimationFrame(r); f(performance.now()); }; r = requestAnimationFrame(g); z = setTimeout(() => { if (gizliyken || !document.hidden) g(); }, 250); };
  // Geçişin içinde hata çıksa bile perde kalkar ve kilit açılır: site ölü düğmeyle kalmaz.
  const canlan = (sure, adim, bitti) => { const t0 = performance.now(); (function kare(t) { const p = Math.max(0, Math.min(1, (t - t0) / sure)); try { adim(p); } catch (e) { hataYaz(e); } if (p < 1) return kareIste(kare, true); try { if (bitti) bitti(); } catch (e) { hataYaz(e); perdeT.style.display = "none"; mesgul = false; } })(t0); };
  const yum = (p) => p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2, cik = (p) => 1 - Math.pow(1 - p, 3);

  function yerles() {   // konum'a göre sabit görünüm
    KAT.forEach((k, i) => { k.kat.style.display = i === konum ? "block" : "none"; k.kat.classList.toggle("acik", i === konum); });
    sahne.style.visibility = konum < 0 ? "" : "hidden"; if (konum < 0) kamKoy(kamDuran());
    document.documentElement.classList.toggle("icerde", konum >= 0);
    giris.classList.toggle("gizli", konum >= 0 || gezi);
    [...yol.children].forEach((a, i) => { a.classList.toggle("simdi", i === konum + 1); a.classList.toggle("gecti", i < konum + 1); });
    const sn = konum < N - 1 ? SIRA[konum + 1] : null; sirada.style.setProperty("--s", sn ? RENK[sn] : "#fff");
    sirada.lastElementChild.textContent = sn ? (konum < 0 ? "KAYDIR · " : "SIRADA · ") + AD[sn].toLocaleUpperCase("tr") + " ↓" : "KASABAYA DÖN ↑";
    yukle(KAT[konum]); if (konum >= 0) yukle(KAT[konum + 1]);
  }
  function adresYaz() { history.replaceState(null, "", konum < 0 ? location.pathname + location.search : "#" + SIRA[konum]); }

  // ---------- geçiş: her zaman doğrudan hedefe, tek renkle ----------
  let sonGecis = 0, sonTeker = 0, birikim = 0;
  function git(hedef) {
    hedef = Math.max(-1, Math.min(N - 1, hedef)); if (mesgul || hedef === konum) return; adim = null; if (!ofis.hidden) ofis.hidden = true; if (!ayar.hidden) ayar.hidden = true; onz.hidden = true;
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
  const panoAcik = () => !ofis.hidden || !ayar.hidden || !onz.hidden || !ilet.hidden;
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
    if (e.key === "Escape") { if (!onz.hidden) onz.hidden = true; else if (!ilet.hidden) iletAc(false); else if (!ofis.hidden) ofisAc(false); else if (GZ.esc && GZ.esc()) return; else if (konum < 0 && gezi) geziCik(); else git(-1); return; }
    if (e.target.closest("input,textarea") || panoAcik() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (geziTus(e, true)) return;
    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "ArrowRight") { e.preventDefault(); git(konum + 1); }
    if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "ArrowLeft") { e.preventDefault(); git(konum - 1); }
    if (e.key === "Home") git(-1);
  });
  let dok = null;
  addEventListener("touchstart", (e) => { const t = e.touches[0]; dok = e.touches.length === 1 ? { x: t.clientX, y: t.clientY, el: e.target } : null; }, { passive: true });
  addEventListener("touchend", (e) => { if (!dok || panoAcik() || konum >= 0) return; const t = e.changedTouches[0], dx = t.clientX - dok.x, dy = t.clientY - dok.y, el = dok.el; dok = null;
    if (Math.abs(dy) < 56 || Math.abs(dy) < Math.abs(dx) * 1.4 || kayar(el, -dy) || (el.closest && el.closest(".kol,.kartlar,.urunler,.durumlar,.salonlar,input"))) return; git(konum + (dy < 0 ? 1 : -1)); }, { passive: true });
  addEventListener("resize", olc);
  $("onceki").onclick = () => git(konum - 1);

  // ---------- Ayarlar: ses ve hareket (yalnız bu cihazda saklanır). Görünüm seçilmez: ekran boyutuna göre kendisi ayarlanır ----------
  const dokunmatik = matchMedia("(pointer:coarse)").matches; let kollu = false;
  const AYAR = { ses: 1, az: azHareket ? 1 : 0, kol: 1 };
  try { const k = JSON.parse(localStorage.getItem("tinko-ayar") || "{}"); if (k.ses === 0 || k.ses === 1) AYAR.ses = k.ses; if (k.az === 0 || k.az === 1) AYAR.az = k.az; if (k.kol === 0 || k.kol === 1) AYAR.kol = k.kol; } catch (e) {}
  const ayar = html(document.body, `<div class="ofis ayar" hidden><div class="ofis-kutu ayar-kutu" role="dialog" aria-label="Ayarlar"><button class="kapat" aria-label="Kapat">×</button>
    <h2>Ayarlar</h2>
    <div class="ayar-satir"><div><b>Ses</b><span>Tıklama ve geçiş sesleri.</span></div><div class="ayar-sec" data-ayar="ses"><button data-v="1">Açık</button><button data-v="0">Kapalı</button></div></div>
    <div class="ayar-satir"><div><b>Hareket</b><span>Az seçilirse geçişler anında olur; eski cihazlarda daha akıcı çalışır.</span></div><div class="ayar-sec" data-ayar="az"><button data-v="0">Tam</button><button data-v="1">Az</button></div></div>
    ${dokunmatik ? '<div class="ayar-satir"><div><b>Oyun kolu</b><span>Kasabada yürürken ekranda yön tuşları ve A düğmesi.</span></div><div class="ayar-sec" data-ayar="kol"><button data-v="1">Açık</button><button data-v="0">Kapalı</button></div></div>' : ""}
    <div class="ayar-satir"><div><b>Görünüm</b><span data-cihaz></span></div><div class="ayar-oto">Otomatik</div></div>
    <p class="ayar-alt">Seçimlerin yalnız bu cihazda saklanır.</p></div></div>`);
  function ayarUygula(kaydet) {
    sesAcik = !!AYAR.ses; if (!sesAcik) ugultu(false); azHareket = !!AYAR.az; document.documentElement.classList.toggle("az", azHareket); kollu = dokunmatik && !!AYAR.kol; document.documentElement.classList.toggle("kollu", kollu);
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
    const vMetin = () => yayinda(v) ? "Yeni video yayında: " + v[0] : v[2] ? v[0] + " yolda, yetişirse bu akşam." : "Bugün yeni video var, saat " + v[1].slice(11, 16).replace(":", ".") + ": " + v[0];
    const metin = v ? vMetin() : (GUNLER.find((x) => bugun >= x[0] && bugun <= x[1]) || [])[2] || (window.GECE ? "Geç oldu. Kasaba yarın da burada; sen yat, yarın devam." : "");
    let kapali = null; try { kapali = localStorage.getItem("tinko-not"); } catch (e) {}
    if (!metin || kapali === bugun) return;
    const n = html(document.body, '<button class="gun-not" aria-label="Notu kapat"><span></span><i>×</i></button>'); n.firstChild.textContent = metin; if (v) notTazele = () => { n.firstChild.textContent = vMetin(); };
    n.onclick = () => { n.remove(); try { localStorage.setItem("tinko-not", bugun); } catch (e) {} };
  })();

  document.addEventListener("click", (e) => {
    if (e.target.closest("a,button,[data-s],[data-d],[data-sl],[data-c],.dg") && !e.target.closest(".tik-alan")) ses(e.target.closest("[data-d],[data-sl],[data-c]") ? "sec" : "tik");
    if (e.target.closest("#sesDugme")) { AYAR.ses = sesAcik ? 0 : 1; ayarUygula(true); if (sesAcik) ses("sec"); return; }
    if (e.target.closest("[data-ayarac]")) { e.preventDefault(); document.documentElement.classList.remove("menu-acik"); return ayarAc(true); }
    if (e.target.closest("[data-iletisim]")) { e.preventDefault(); document.documentElement.classList.remove("menu-acik"); return iletAc(true); }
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
  // tur 25: bina etiketinin altında tek satır ipucu (etiket clip-path kullandığı için ayrı öğe)
  const ipucu = document.createElement("div"); ipucu.className = "bina-ipucu"; ipucu.setAttribute("aria-hidden", "true"); document.body.appendChild(ipucu);
  const ipGoster = (t) => { if (!t || !t.dataset.ne || !matchMedia("(hover:hover)").matches || konum >= 0 || gezi) return; ipucu.textContent = t.dataset.ne; const r = t.getBoundingClientRect(); ipucu.style.top = (r.bottom + 7) + "px"; ipucu.classList.add("acik"); const w = ipucu.offsetWidth; ipucu.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left)) + "px"; };
  const ipGizle = () => ipucu.classList.remove("acik");
  document.querySelectorAll(".tabela[data-ne]").forEach((t) => { t.addEventListener("pointerenter", () => ipGoster(t)); t.addEventListener("pointerleave", ipGizle); t.addEventListener("focus", () => ipGoster(t)); t.addEventListener("blur", ipGizle); t.addEventListener("click", ipGizle); });
  document.querySelectorAll(".menu a[data-git]").forEach((a) => { const t = document.querySelector('.tabela[data-b="' + a.dataset.git + '"]'); if (!t) return; a.onpointerenter = () => { t.classList.add("yakin"); ipGoster(t); }; a.onpointerleave = () => { t.classList.remove("yakin"); ipGizle(); }; a.addEventListener("click", ipGizle); });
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
  const IZ = 8, GW = HW / IZ, GH = HH / IZ, izgara = new Uint8Array(GW * GH), izgaraKur = () => { for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) { const cx = x * IZ + 4, cy = y * IZ + 4; izgara[y * GW + x] = yurunur(cx - 1, cy - 1) && yurunur(cx + 1, cy + 1) && yurunur(cx - 1, cy + 1) && yurunur(cx + 1, cy - 1) ? 1 : 0; } }; izgaraKur();
  // tur 32: kapılar. Tinko yaklaşınca aralanır, içeriden ışık sızar; girerken Tinko içeri bir adım atar. [dikiş x, kanat üstü, kanat altı]
  const KAPI_C = { ofis: [109, 167, 187], kutuphane: [298, 167, 187], atolye: [457, 167, 187], kule: [558, 172, 190], arcade: [673, 167, 187], dukkan: [212, 328, 348], sinema: [647, 322, 348] }, kapiK = {}; let adim = null, iceri = null, iceriT = 0;
  function kapiKare(dt) { const sim = performance.now(); if (iceri && sim > iceriT) iceri = null;
    for (const b in KAPI_C) { const o = kapiK[b] || 0, h = (adim && adim.k === b) || iceri === b ? 2 : Math.max(0, Math.min(1, (44 - Math.hypot(P.x - KAPI2[b][0], (P.y - KAPI2[b][1]) * 1.25)) / 20)); kapiK[b] = Math.abs(h - o) < .01 ? h : o + (h - o) * Math.min(1, dt * (h > o ? 8 : 3.2)); } }
  function kapiCiz(c) {
    for (const b in KAPI_C) { const k = kapiK[b] || 0; if (k < .06) continue; const [sx, y0, y1] = KAPI_C[b], g = Math.max(1, Math.round(k * 3)), h = y1 - y0 + 1;
      dk(c, sx - g - 1, y0, g * 2 + 2, h, "#2a140a"); dk(c, sx - g, y0, g * 2, h, "#e9a045"); dk(c, sx - g, y0 + 2, g * 2, Math.round(h * .36), "#f7c56c"); dk(c, sx - g, y0, g * 2, 2, "#b86a28"); dk(c, sx - g, y1 - 3, g * 2, 4, "#a55a26"); dk(c, sx - g, y1 - 3, g * 2, 1, "#c97a34");
      if (g > 2) { dk(c, sx - g, y0, 1, h, "#b86a28"); dk(c, sx + g - 1, y0, 1, h, "#b86a28"); }   // açık kanatların iç kenarı
      c.globalCompositeOperation = "lighter"; const a = Math.min(1, k); for (let i = 0; i < 4; i++) { c.globalAlpha = a * (.22 - i * .045); dk(c, sx - g - 1 - i * 2, y1 + 2 + i * 3, g * 2 + 2 + i * 4, 3, "#ffb955"); } c.globalAlpha = 1; c.globalCompositeOperation = "source-over"; }
  }
  function kapiAdim(k) { if (adim || mesgul) return; if (azHareket) return geziGir(k); adim = { k, t: 0, x: P.x, y: P.y }; hedefYol = null; sonraGir = null; sonraN = null; Object.keys(tus).forEach((q) => (tus[q] = false)); }
  const hImg = new Image(); let hazirImg = false; hImg.onload = () => { hazirImg = true; };
  // görselin hafif hali AVIF (325 KB); tarayıcı tanımıyorsa <picture> kendiliğinden eski WebP'yi (689 KB) indirir, AVIF bozuk gelirse onerror WebP'ye döner. Üretim: hafif_dene.cjs (kaynak kasaba2b/v1_ham.png)
  const hResim = document.createElement("picture"), hAvif = document.createElement("source"); hAvif.type = "image/avif"; hAvif.srcset = "gorsel/kasaba2b.avif"; hResim.append(hAvif, hImg);
  // kasabanın görseli ile kasaba.js açılış bitince arkadan indirilir. OYNA'ya hazır olmadan basılırsa düğme "YÜKLENİYOR" der, hazır olunca kasaba açılır: boş mavi ekran yok.
  // SURUM: inis.js ile kasaba.js aynı yayından mı? kasaba.js kendi sayısıyla karşılaştırır; tutmazsa kurulmaz (yayından sonra açık kalan sekmede eski motor + yeni kasaba karışmasın)
  const SURUM = "36"; let kasabaZ = 0, imgDeneme = 0, kjDeneme = 0, kasabaHata = false;
  hImg.onerror = () => { if (hAvif.parentNode) { hAvif.remove(); return; } if (++imgDeneme > 4) { kasabaHata = true; return; } setTimeout(() => { hImg.src = "gorsel/kasaba2b.webp?y=" + imgDeneme; }, 900 * imgDeneme); };
  const kasabaAdres = () => "kasaba.js?v=" + SURUM + (kjDeneme ? "&y=" + kjDeneme : ""), kasabaHazir = () => hazirImg && !!(GZ.kasaba || GZ.kasabasiz);
  function kasabaOn() { try { if (navigator.connection && navigator.connection.saveData) return; } catch (e) {} if (!hImg.getAttribute("src")) hImg.src = "gorsel/kasaba2b.webp"; if (!GZ.istendi && !document.querySelector("link[data-kasaba]")) html(document.head, '<link rel="preload" as="script" data-kasaba href="' + kasabaAdres() + '">'); }
  function kasabaIste() {
    if (!hImg.getAttribute("src")) hImg.src = "gorsel/kasaba2b.webp"; if (GZ.istendi) return; GZ.istendi = true;
    asiliBak(); (function yukle2() { const kj = document.createElement("script"); kj.src = kasabaAdres(); kj.onload = () => { if (!GZ.kasaba) GZ.kasabasiz = true; }; kj.onerror = () => { kj.remove(); if (++kjDeneme > 4) { kasabaHata = true; return; } setTimeout(yukle2, 900 * kjDeneme); }; document.head.appendChild(kj); })();
  }
  // Yükleme hata vermeden asılı kalırsa (kopuk bağlantı) 25 sn sonra yanına ikinci istek açılır; ilki de sürer, hangisi önce gelirse o kullanılır.
  let asiliN = 0; function asiliBak() { setTimeout(() => {
    if (kasabaHazir() || kasabaHata || ++asiliN > 4) return; const y = "?t=" + asiliN;
    if (!hazirImg) { const im = new Image(); im.onload = () => { if (!hazirImg) { hAvif.remove(); hImg.src = im.src; } }; im.src = "gorsel/kasaba2b." + (asiliN % 2 && hAvif.parentNode ? "avif" : "webp") + y; }
    if (!GZ.kasaba && !GZ.kasabasiz) { const kj = document.createElement("script"); kj.src = kasabaAdres() + "&t=" + asiliN; document.head.appendChild(kj); }
    asiliBak(); }, 25000); }
  function kasabaBekle() {
    const a = document.querySelector(".dugme.oyna"), yaz = (m) => { if (a) { a.lastChild.nodeValue = m; a.classList.toggle("bekliyor", m === "YÜKLENİYOR"); } };
    if (kasabaHata) { kasabaHata = false; imgDeneme = kjDeneme = 0; if (!hazirImg) hImg.src = "gorsel/kasaba2b.webp?y=" + Date.now() % 1e6; if (!GZ.kasaba && !GZ.kasabasiz) { GZ.istendi = false; kjDeneme = 1 + Date.now() % 1e6; kasabaIste(); } }
    if (kasabaZ) return; yaz("YÜKLENİYOR");
    kasabaZ = setInterval(() => {
      if (kasabaHata) { clearInterval(kasabaZ); kasabaZ = 0; yaz("TEKRAR DENE"); bildir("Kasaba yüklenemedi. Bağlantına bakıp tekrar dene."); return; }
      if (!kasabaHazir() || mesgul) return; clearInterval(kasabaZ); kasabaZ = 0; yaz("OYNA");
      if (konum < 0 && ofis.hidden && ayar.hidden) geziBasla();   // beklerken bir binaya girdiyse kasaba kendiliğinden açılmaz
    }, 120);
  }
  function tabelaCiz(c, ad, ox, y, r) { c.font = "10px Jersey, monospace"; const w = Math.ceil(c.measureText(ad).width) + 12, x = Math.round(ox - w / 2); dk(c, x - 1, y - 1, w + 2, 12, KOYU); dk(c, x, y, w, 10, "#fff8e8"); dk(c, x + 2, y + 3, 4, 4, r); c.fillStyle = KOYU; c.textBaseline = "top"; c.fillText(ad, x + 8, y); }
  function tabelalar(c) { for (const b in AD2) tabelaCiz(c, AD2[b], KAPI2[b][0], KAPI2[b][1] - (b === "dukkan" ? 62 : 52), RENK[b] || "#7b6a94"); c.font = "20px Jersey, monospace"; c.textBaseline = "top"; c.fillStyle = "#c81e1a"; c.fillText("SİNEMA", Math.round(647 - c.measureText("SİNEMA").width / 2), 278); }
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

  // ---------- aksesuarlar: Tinko'nun üstüne çizilir; yüz, renk ve oran aynı kalır. Dükkan'daki karttan ve kasabadaki askılıktan seçilir ----------
  const AKS = (() => { try { const k = JSON.parse(localStorage.getItem("tinko-aks")); return k && typeof k === "object" ? k : {}; } catch (e) { return {}; } })();
  const AKSL = [["atki", "Atkı", null, ""], ["kulaklik", "Kulaklık", () => (oyunKayit("balik").tur || []).length >= 5, "Oltayla 5 tür balık tut"], ["canta", "Sırt çantası", () => INDI.length > 0, "Kütüphane'den bir kart indir"], ["kaykay", "Kaykay", () => ODUL.parkur[1](), "İskele Parkuru'nu bitir"]];
  const aksAcik = (a) => !a[2] || !!a[2]();
  function aksCiz(c, x, y, yon, kare, a) {
    if (!a || !(a.atki || a.kulaklik || a.canta)) return;
    const X = Math.round(x) - 8, Y = Math.round(y) - 23 + (kare ? -1 : 0), K = "#1d1416", yan = yon === 1 || yon === 2, sg = yon === 2, SR = "#FBFF0A", SG = "#d6c800", MV = "#3B82F6", MR = "#8B5CF6";
    const r = (dx, dy, w, h, rk) => dk(c, sg ? X + 16 - dx - w : X + dx, Y + dy, w, h, rk);   // yan görünüş sola bakana göre yazılır, sağa bakarken aynalanır
    if (a.canta) {
      if (yon === 0) { dk(c, X + 4, Y + 11, 1, 5, MV); dk(c, X + 11, Y + 11, 1, 5, MV); }
      else if (yon === 3) { dk(c, X + 4, Y + 11, 8, 8, K); dk(c, X + 5, Y + 12, 6, 6, MV); dk(c, X + 5, Y + 12, 6, 1, "#7fb0ff"); dk(c, X + 5, Y + 14, 6, 1, K); dk(c, X + 6, Y + 15, 4, 2, "#2456b8"); }
      else { r(11, 11, 5, 8, K); r(12, 12, 3, 6, MV); r(12, 12, 3, 1, "#7fb0ff"); r(12, 15, 3, 1, "#2456b8"); }
    }
    if (a.atki) {
      dk(c, X + 3, Y + 11, 10, 2, SR); dk(c, X + 3, Y + 12, 10, 1, SG);
      if (yon === 0) { dk(c, X + 3, Y + 13, 4, 5, K); dk(c, X + 4, Y + 13, 2, 4, SR); dk(c, X + 4, Y + 15, 2, 1, SG); }
      else if (yon === 3) { dk(c, X + 9, Y + 13, 4, 5, K); dk(c, X + 10, Y + 13, 2, 4, SR); dk(c, X + 10, Y + 15, 2, 1, SG); }
      else if (kare) { const f = kare === 2 ? 1 : 0; r(12, 10 + f, 5, 4, K); r(12, 11 + f, 4, 2, SR); r(15, 11 + f, 1, 2, SG); }   // yürürken ucu arkada uçuşur
      else { r(10, 13, 4, 5, K); r(11, 13, 2, 4, SR); r(11, 15, 2, 1, SG); }
    }
    if (a.kulaklik) {
      if (!yan) { dk(c, X + 4, Y - 1, 8, 1, K); dk(c, X + 4, Y, 8, 1, MR); dk(c, X + 3, Y + 1, 1, 1, MR); dk(c, X + 12, Y + 1, 1, 1, MR); dk(c, X + 2, Y + 2, 1, 1, MR); dk(c, X + 13, Y + 2, 1, 1, MR);
        dk(c, X, Y + 3, 3, 6, K); dk(c, X + 1, Y + 4, 2, 4, MR); dk(c, X + 13, Y + 3, 3, 6, K); dk(c, X + 13, Y + 4, 2, 4, MR); dk(c, X + 1, Y + 5, 1, 1, "#c4b0ff"); dk(c, X + 14, Y + 5, 1, 1, "#c4b0ff"); }
      else { r(10, -1, 2, 1, K); r(10, 0, 2, 3, MR); r(9, 3, 4, 6, K); r(10, 4, 2, 4, MR); r(10, 5, 1, 2, "#c4b0ff"); }   // kulaklık başın arka yarısında durur, yüzü kapatmaz
    }
  }
  const tinkoTam = (c, x, y, yon, kare) => { tinkoCiz(c, x, y, yon, kare); aksCiz(c, x, y, yon, kare, AKS); };
  // kaykay (İskele Parkuru'nun ödülü): kasabada binilir, Tinko hızlanır. Tahta önce çizilir, Tinko üç piksel yukarıda durur
  const KAY = 3, kayta = () => !!AKS.kaykay;
  function kaykayCiz(c, x, y, yon) {
    x = Math.round(x); y = Math.round(y); const K = "#1d1416", R = "#F21817", A = "#ff6a64", S = "#FBFF0A";
    if (yon === 1 || yon === 2) { dk(c, x - 10, y, 20, 1, "rgba(30,10,40,.35)"); dk(c, x - 7, y - 2, 4, 3, K); dk(c, x + 3, y - 2, 4, 3, K); dk(c, x - 6, y - 1, 2, 1, S); dk(c, x + 4, y - 1, 2, 1, S); dk(c, x - 12, y - 6, 4, 3, K); dk(c, x + 8, y - 6, 4, 3, K); dk(c, x - 10, y - 5, 20, 3, K); dk(c, x - 11, y - 5, 2, 1, R); dk(c, x + 9, y - 5, 2, 1, R); dk(c, x - 9, y - 4, 18, 1, R); dk(c, x - 9, y - 4, 6, 1, A); }
    else { dk(c, x - 6, y, 12, 1, "rgba(30,10,40,.35)"); dk(c, x - 6, y - 2, 4, 3, K); dk(c, x + 2, y - 2, 4, 3, K); dk(c, x - 5, y - 1, 2, 1, S); dk(c, x + 3, y - 1, 2, 1, S); dk(c, x - 7, y - 5, 14, 3, K); dk(c, x - 6, y - 4, 12, 1, R); dk(c, x - 6, y - 4, 4, 1, A); }   // önden ve arkadan: tahtanın burnu
  }
  let aksEl = null, aksOnce = null, aksT = 0;
  const aksOn = () => document.querySelectorAll("canvas[data-akson]").forEach((cv) => { const c = cv.getContext("2d"); c.clearRect(0, 0, cv.width, cv.height); [...cv.dataset.akson].forEach((yn, i) => { const ky = kayta(); if (ky) kaykayCiz(c, 14 + i * 22, cv.height - 3, +yn); tinkoTam(c, 14 + i * 22, cv.height - (ky ? 3 + KAY - 1 : 2), +yn, 0); }); });
  const aksKapat = () => { if (!aksEl || aksEl.hidden) return; aksEl.hidden = true; if (aksOnce) { GZ.dur = aksOnce[0]; GZ.kilitA = aksOnce[1]; GZ.esc = aksOnce[2]; aksOnce = null; } ses("tik"); };
  const aksDoldur = () => {
    AKSL.forEach((a) => { if (!aksAcik(a)) delete AKS[a[0]]; });
    aksEl.firstChild.innerHTML = `<small>TİNKO'YU GİYDİR</small><canvas class="aks-on" data-akson="023" width="72" height="28"></canvas><div class="aks-sec">${AKSL.map((a) => { const ac = aksAcik(a), t = ac && AKS[a[0]]; return `<button data-aks="${a[0]}"${ac ? "" : " disabled"}${t ? ' class="tak"' : ""} aria-pressed="${!!t}"><b>${a[1]}</b><i>${ac ? (t ? "TAKILI" : "TAK") : a[3]}</i></button>`; }).join("")}</div><em>Yağmurlu günlerde şemsiye kendiliğinden açılır.</em><button data-sk>Tamam</button>`; aksOn(); };
  function aksAc() {
    if (!aksEl) { aksEl = html(document.body, `<div class="sayfa-kart aks-kart" hidden><div class="sk-kagit" role="dialog" aria-label="Tinko'yu giydir"></div></div>`);
      aksEl.addEventListener("click", (e) => { const b = e.target.closest("[data-aks]"); if (b) { if (b.disabled) return; const ad = b.dataset.aks; if (AKS[ad]) delete AKS[ad]; else AKS[ad] = 1; try { localStorage.setItem("tinko-aks", JSON.stringify(AKS)); } catch (er) {} ses("sec"); aksDoldur(); return; } if (e.target === aksEl && performance.now() - aksT < 500) return; if (e.target === aksEl || e.target.closest("[data-sk]")) aksKapat(); }); }
    if (aksEl.hidden) aksOnce = [GZ.dur, GZ.kilitA, GZ.esc]; GZ.dur = true; GZ.kilitA = aksKapat; GZ.esc = () => { if (aksEl.hidden) return false; aksKapat(); return true; };
    aksDoldur(); aksEl.hidden = false; aksT = performance.now();   // A'ya dokunuşun ardından gelen tıklama kartı kapatmasın
  }
  setTimeout(() => { AKSL.forEach((a) => { if (!aksAcik(a)) delete AKS[a[0]]; }); aksOn(); const b = document.querySelector("[data-aksac]"); if (b) b.onclick = aksAc; }, 0);

  const BAS = [398, 352], P = { x: BAS[0], y: BAS[1], yuru: false, faz: 0, yon: 0 }, tus = {}, hataGoster = /[?&]hata=1/.test(location.search);
  const kaba = matchMedia("(pointer:coarse)").matches;
  let gezi = false, hedefYol = null, sonraGir = null, yakin = null, yakinN = null, sonraN = null, takili = 0, geziZ = 0, sonAdim = 0, olcek = 4, gW = 0, gH = 0, kx = 0, ky = 0;
  const dunya = html(sabit, `<canvas class="dunya"></canvas>`), dc = dunya.getContext("2d"), gezHud = html(document.body, `<div class="gez-hud2" hidden><span class="kl"><kbd>←</kbd><kbd>↑</kbd><kbd>↓</kbd><kbd>→</kbd> yürü</span><span>${matchMedia("(pointer:coarse)").matches ? "dokun" : "tıkla"}: oraya yürü</span><span>${matchMedia("(pointer:coarse)").matches ? "binaya dokun" : "kapıda <kbd>E</kbd>"}: içeri gir</span>${document.documentElement.requestFullscreen && !matchMedia("(pointer:coarse)").matches ? "<button data-tamekran><kbd>F</kbd> tam ekran</button>" : ""}<button data-gezcik>✕ çık</button></div>`);
  // oyun kolu: sol altta yön tuşları, sağ altta A. Parmak kaldırılmadan yön değiştirilebilir; kapıya gelince A sarı yanar
  const OLCEK = +new URLSearchParams(location.search).get("olcek") || 0, KARE30 = /[?&]kare=30/.test(location.search), kolV = [0, 0];
  const kol = html(document.body, `<div class="kol" aria-hidden="true"><div class="kol-yon"><i class="ku"></i><i class="ka"></i><i class="kl"></i><i class="kr"></i><i class="ko"></i></div><button class="kol-a" tabindex="-1">A</button></div>`), kolYon = kol.firstChild, kolA = kol.lastChild;
  function kolOku(e) {
    const r = kolYon.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
    if (Math.hypot(dx, dy) < r.width * .11) { kolV[0] = 0; kolV[1] = 0; } else { const a = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * (Math.PI / 4); kolV[0] = Math.round(Math.cos(a)); kolV[1] = Math.round(Math.sin(a)); hedefYol = null; sonraGir = null; }
    kolYon.dataset.y = (kolV[1] < 0 ? "u" : kolV[1] > 0 ? "a" : "") + (kolV[0] < 0 ? "l" : kolV[0] > 0 ? "r" : "");
  }
  const kolBirak = () => { kolV[0] = 0; kolV[1] = 0; kolYon.dataset.y = ""; };
  kolYon.addEventListener("pointerdown", (e) => { e.preventDefault(); try { kolYon.setPointerCapture(e.pointerId); } catch (h) {} kolYon.dataset.p = e.pointerId; kolOku(e); });
  kolYon.addEventListener("pointermove", (e) => { if (kolYon.dataset.p === String(e.pointerId)) kolOku(e); });
  ["pointerup", "pointercancel", "lostpointercapture"].forEach((ad) => kolYon.addEventListener(ad, (e) => { if (kolYon.dataset.p === String(e.pointerId)) { kolYon.dataset.p = ""; kolBirak(); } }));
  kolA.addEventListener("pointerdown", (e) => { e.preventDefault(); kolA.classList.add("basili"); etkilesim(); });
  ["pointerup", "pointercancel", "pointerleave"].forEach((ad) => kolA.addEventListener(ad, () => { if (kolA.classList.contains("basili")) { kolA.classList.remove("basili"); etkilesim(false); } }));
  kol.addEventListener("contextmenu", (e) => e.preventDefault());
  // Tinko boşta: beş saniye durunca etrafına bakar, göz kırpar; kıyıdaysa denize döner, elinde gevrek varsa bir ısırık alır ("az hareket"te yok)
  const BOS = { yon: 0, kirp: false, isir: 0 }; let bosT = 0, bosIsir = -1;
  function bosHal() {
    GZ.bos = null; if (bosT < 5) { bosIsir = -1; return null; } if (azHareket || P.yuru || GZ.kilit || GZ.dur) return null;
    const u = bosT - 5, tur = Math.floor(u / 9), p = u - tur * 9, su = GZ.bosSu ? GZ.bosSu() : -1, taban = su >= 0 && tur > 0 ? su : P.yon, yan = taban === 1 || taban === 2;
    BOS.yon = p < 1.2 ? (yan ? 0 : 1) : p < 1.7 ? taban : p < 2.9 ? (yan ? 3 - taban : 2) : taban;
    BOS.isir = 0; if (p >= 4.6 && p < 6.1 && GZ.bosIsir && GZ.bosIsir()) { BOS.isir = (p - 4.6) / 1.5; BOS.yon = 0; if (bosIsir !== tur) { bosIsir = tur; ses("kitir"); } }
    BOS.kirp = !BOS.isir && ((u + .9) % 3.3 < .14 || (u % 9.9 > 6.2 && u % 9.9 < 6.34)); GZ.bos = BOS; return BOS;
  }
  function kirpCiz(c, yon) {   // gözler bir an kapanır: gözün yeri beyaza döner, altına ince çizgi
    const X = Math.round(P.x) - 8, Y = Math.round(P.y) - 23, K = "#1d1416";
    if (yon === 0) { dk(c, X + 5, Y + 5, 2, 2, "#fff"); dk(c, X + 9, Y + 5, 2, 2, "#fff"); dk(c, X + 5, Y + 6, 2, 1, K); dk(c, X + 9, Y + 6, 2, 1, K); }
    else if (yon === 1 || yon === 2) { const ex = yon === 1 ? X + 4 : X + 10; dk(c, ex, Y + 5, 2, 2, "#fff"); dk(c, ex, Y + 6, 2, 1, K); }
  }
  function etkilesim(bas) {
    bosT = 0;
    if (GZ.oyun) { if (GZ.oyun.a) GZ.oyun.a(bas !== false); return; }
    if (bas === false || !gezi || konum >= 0 || mesgul) return;
    if (GZ.kilitA) return GZ.kilitA();
    if (yakin) kapiAdim(yakin); else if (yakinN) { hedefYol = null; yakinN.ne(yakinN); }
  }
  const geziCik = () => { if (GZ.oyun) { if (GZ.oyunKapat) GZ.oyunKapat(); } else geziBitir(); };
  function ipucuCiz(c, ox, y, ad) { c.font = "10px Jersey, monospace"; const w = Math.ceil(c.measureText(ad).width) + 8, x = Math.max(kx + 2, Math.min(kx + gW - w - 2, Math.round(ox - w / 2))); dk(c, x - 1, y - 1, w + 2, 13, KOYU); dk(c, x, y, w, 11, "#FBFF0A"); dk(c, ox - 2, y + 12, 4, 1, KOYU); dk(c, ox - 1, y + 13, 2, 1, KOYU); c.fillStyle = KOYU; c.textBaseline = "top"; c.fillText(ad, x + 4, y); }
  const tamEkran = () => { try { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(() => {}); } catch (h) {} };
  // bilgisayara takılan oyun kolu: çubuk ya da yön tuşları yürütür, alt düğme (A / çarpı) içeri girer, yanındaki (B / daire) kasabadan çıkar
  let padVar = false, padOnce = [false, false], padV = [0, 0], sonCizim = 0, yavas = 0;
  addEventListener("gamepadconnected", () => { padVar = true; if (gezi) bildir("Oyun kolu bağlandı. Çubukla yürü, alt düğmeyle gir."); });
  function padOku() {
    padV[0] = 0; padV[1] = 0; if (!padVar || !navigator.getGamepads) return; let g = null; for (const q of navigator.getGamepads()) if (q && q.connected) { g = q; break; } if (!g) return;
    const d = (i) => !!(g.buttons[i] && g.buttons[i].pressed), ax = g.axes[0] || 0, ay = g.axes[1] || 0;
    padV[0] = (d(15) ? 1 : 0) - (d(14) ? 1 : 0) || (Math.abs(ax) > .4 ? Math.sign(ax) : 0); padV[1] = (d(13) ? 1 : 0) - (d(12) ? 1 : 0) || (Math.abs(ay) > .4 ? Math.sign(ay) : 0);
    if (padV[0] || padV[1]) { hedefYol = null; sonraGir = null; sonraN = null; }
    const a = d(0), b = d(1); if (a && !padOnce[0]) etkilesim(); if (!a && padOnce[0]) etkilesim(false); if (b && !padOnce[1] && !mesgul) geziCik(); padOnce = [a, b];
  }
  document.addEventListener("visibilitychange", () => { Object.keys(tus).forEach((q) => (tus[q] = false)); kolBirak(); if (document.hidden) ugultu(false); });
  const geziKam = () => kamKapi(0, KAPI.kutuphane);
  // imzalar: Gece (yanına gidince peşine takılır), yaşayan kasaba (duman, ateş böcekleri, lamba), iskelenin ucundaki el yazısı not
  const G = { x: 432, y: 374, takip: false, yuru: false, yon: -1, faz: 0 }, BACA = [[245, 46], [353, 46], [481, 68]], iskeleNot = html(document.body, `<p class="iskele-not">Buraya kadar yürüdüysen, mola hak ettin.</p>`);
  // kancalar: kasaba.js (ilk "OYNA"da yüklenir) nesneleri, sayfaları, Gece'yi ve mini oyunları buraya takar
  const NESNE = [], GZ = { P, G, tus, kolV, padV, NESNE, CIZ: [], UST: [], GUN: [], lamba: LAMBA.map(() => 0), kilit: false, kilitA: null, kilitTik: null, dur: false, surum: SURUM, oyun: null, oyunKapat: null, ozelCiz: null, odak: null, esc: null, olay: () => {},
    HW, HH, LAMBA, BANK, ORT, KAPI2, BAS, BUGUN, dk, ses, nota, hisirti, ugultu, bildir, html, tinkoCiz: tinkoTam, tinkoSade: tinkoCiz, aksCiz, AKS, aksAc: () => aksAc(), kayta, kaykayCiz, aksTak: (ad, t) => { if (t) AKS[ad] = 1; else delete AKS[ad]; try { localStorage.setItem("tinko-aks", JSON.stringify(AKS)); } catch (e) {} aksOn(); }, vizyon: () => VZ, pUst: null, bos: null, bosSu: null, bosIsir: null, bosT: (v) => (v == null ? bosT : (bosT = v)), tabelaCiz, ipucuCiz, yolBul, yurunur, nokta, sacma, deniz, hImg, harita: null, tabelalar, odul: (a) => !!ODUL[a][1](), sabit, hud: gezHud, kolEl: kol, kaba, git,
    kediCiz: (c, x, y, T, yon, yuru) => { const e = [G.yon, G.yuru, G.faz, G.uyanik, G.hal]; G.yon = yon || 1; G.yuru = !!yuru; G.faz = T * 10; G.uyanik = true; G.hal = null; kediCiz(c, x, y, T); G.yon = e[0]; G.yuru = e[1]; G.faz = e[2]; G.uyanik = e[3]; G.hal = e[4]; },
    iletAc: (a) => iletAc(a), gir: (k) => geziGir(k), kapiK, adim: () => (adim ? adim.k : iceri ? "+" + iceri : null), cik: () => geziCik(), kollu: () => kollu, az: () => azHareket, gezi: () => gezi, kapi: () => yakin, yakin: () => yakin || yakinN, kam: () => [kx, ky, gW, gH, olcek], vp: () => [vw, vh],
    engel: (r) => { ENG.push(r); izgaraKur(); },
    yon: () => [Math.sign((tus.arrowright || tus.d ? 1 : 0) - (tus.arrowleft || tus.a ? 1 : 0) + kolV[0] + padV[0]), Math.sign((tus.arrowdown || tus.s ? 1 : 0) - (tus.arrowup || tus.w ? 1 : 0) + kolV[1] + padV[1])],
    gecis: (orta) => { if (mesgul) return false; mesgul = true; perdeT.style.display = "block"; ses("kapat"); canlan(380, (p) => perdeCiz(yum(p), 0, "#1b1035"), () => { orta(); ses("ac"); canlan(480, (p) => perdeCiz(1, Math.max(.001, yum(p)), "#1b1035"), () => { perdeT.style.display = "none"; mesgul = false; }); }); return true; } };
  function kediCiz(c, x, y, T) {
    x = Math.round(x); y = Math.round(y); const s = G.yon, K = "#17131c", r = (dx, dy, w, h, rk) => dk(c, s > 0 ? x + dx : x - dx - w, y + dy, w, h, rk || K), kirp = (T % 4.2) < .14;
    dk(c, x - 6, y - 1, 12, 2, "rgba(30,10,40,.3)");
    if (G.yuru) { const a = Math.floor(G.faz) % 2; r(-7, -8, 13, 5); r(4, -12, 6, 6); r(4, -14, 2, 2); r(8, -14, 2, 2); r(-6, -3, 2, a ? 3 : 2); r(-3, -3, 2, a ? 2 : 3); r(2, -3, 2, a ? 3 : 2); r(4, -3, 2, a ? 2 : 3); r(-9, -11, 2, 5); r(-10, -13 - a, 2, 3); if (!kirp) r(7, -10, 2, 1, "#ffd84a"); }
    else if (G.hal === "sin") { const k = Math.floor(T * 4) % 5 === 0 ? 1 : 0; r(-7, -5, 13, 4); r(4, -8, 6, 5); r(4, -10, 2, 2); r(8, -10, 2, 2); r(-6, -1, 3, 1); r(3, -1, 3, 1); r(-10, -5, 3, 2); r(-12, -6 - k, 2, 2); if (!kirp) r(7, -6, 2, 1, "#ffd84a"); }   // tur 32: sinmiş, kuyruğunun ucu oynar
    else if ((window.GECE && !G.uyanik) || G.hal === "kiv") { const uyur = window.GECE && !G.uyanik, n = Math.floor(T * .8) % 2; r(-6, -5 - n, 12, 5 + n); r(3, -8, 5, 5); r(3, -10, 2, 2); r(6, -10, 2, 2); r(-8, -3, 4, 2); if (uyur) { const zz = Math.floor(T * 1.2) % 3; dk(c, x + 9 + zz, y - 13 - zz * 3, 3, 1, "#fff"); dk(c, x + 10 + zz, y - 12 - zz * 3, 1, 1, "#fff"); dk(c, x + 9 + zz, y - 11 - zz * 3, 3, 1, "#fff"); } }   // tur 25: gece yarısından sonra kıvrılıp uyur
    else if (G.hal === "arka") { const k = Math.floor(T * 1.6) % 4; r(-4, -9, 8, 9); r(-5, -5, 10, 5); r(-3, -15, 6, 7); r(-3, -17, 2, 2); r(1, -17, 2, 2); r(4, -2, 5, 2); r(8, -3 - (k === 1 ? 1 : k === 2 ? 2 : k === 3 ? 1 : 0), 2, 3); }   // tur 32: arkası dönük oturur (suya, denize bakar): baş gövdeden dar, kuyruk yanda
    else { const k = Math.floor(T * 2.4) % 4; r(-4, -8, 8, 8); r(-3, -9, 6, 1); r(-4, -14, 8, 6); r(-4, -16, 2, 2); r(2, -16, 2, 2); r(-8, -3, 5, 2); r(-9, -4 - (k === 1 ? 1 : k === 2 ? 2 : k === 3 ? 1 : 0), 2, 3); if (!kirp && G.hal !== "arka") { r(-3, -12, 2, 1, "#ffd84a"); r(1, -12, 2, 1, "#ffd84a"); } }
  }
  function enYakin(x, y) { if (yurunur(x, y)) return [x, y]; for (let u = 4; u < 90; u += 4) for (let a = 0; a < 6.28; a += .35) { const q = [x + Math.cos(a) * u, y + Math.sin(a) * u * .8]; if (yurunur(q[0], q[1])) return q; } return null; }
  function yolBul(a, b) {   // 8 px'lik ızgarada en kısa yol (genişlik öncelikli, 8 yön)
    const h = enYakin(b[0], b[1]); if (!h) return null; const bx = Math.floor(a[0] / IZ), by = Math.floor(a[1] / IZ), hx = Math.floor(h[0] / IZ), hy = Math.floor(h[1] / IZ), once = new Int32Array(GW * GH).fill(-1), sira = [by * GW + bx]; once[sira[0]] = sira[0];
    for (let i = 0; i < sira.length; i++) { const q = sira[i], x = q % GW, y = (q / GW) | 0; if (x === hx && y === hy) { const p = [h]; for (let n = once[q]; n !== once[n]; n = once[n]) p.unshift([(n % GW) * IZ + 4, ((n / GW) | 0) * IZ + 4]); return p; }
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const nx2 = x + dx, ny2 = y + dy, n = ny2 * GW + nx2; if (nx2 >= 0 && ny2 >= 0 && nx2 < GW && ny2 < GH && izgara[n] && once[n] < 0 && (!dx || !dy || (izgara[y * GW + nx2] && izgara[ny2 * GW + x]))) { once[n] = q; sira.push(n); } } }
    return null;
  }
  // kasaba.js'ten gelen bir hata kareyi yarıda kesip ekranı boş bırakmasın: hata bir kez konsola düşer, çizim sürer
  const hataBir = {}, hataYaz = (e) => { const m = String(e && e.message); if (!hataBir[m]) { hataBir[m] = 1; setTimeout(() => { throw e; }); } }, olay = (ad, v) => { try { GZ.olay(ad, v); } catch (e) { hataYaz(e); } };
  function geziGir(k) { if (!k || mesgul) return; olay("gir", k); hedefYol = null; sonraGir = null; sonraN = null; Object.keys(tus).forEach((q) => (tus[q] = false)); if (k === "ofis") { P.y += 5; P.yon = 0; return ofisAc(true); } git(SIRA.indexOf(k)); }
  function geziKapiya(b) { iceri = null; adim = null; P.x = KAPI2[b][0]; P.y = KAPI2[b][1] + 5; P.yon = 0; P.yuru = false; hedefYol = null; sonraGir = null; }
  let oynaZ = 0;
  function geziBasla() {
    if (mesgul && !gezi) { clearTimeout(oynaZ); oynaZ = setTimeout(geziBasla, 120); return; }   // sayfa geçişi sürerken basılan OYNA boşa gitmez, geçiş bitince açılır
    if (gezi || mesgul || konum >= 0) return; kasabaIste(); if (!kasabaHazir()) return kasabaBekle(); mesgul = true; adim = null; iceri = null; perdeT.style.display = "block"; ses("kapat");
    canlan(420, (p) => perdeCiz(yum(p), 0, "#1b1035"), () => {
      gezi = true; document.documentElement.classList.add("yuruyor"); giris.classList.add("gizli"); gezHud.hidden = false; olay("basla"); P.x = BAS[0]; P.y = BAS[1]; P.yon = 0; hedefYol = null; sonraGir = null; yakin = null; ses("ac"); geziZ = performance.now(); kareIste(geziKare);
      canlan(560, (p) => perdeCiz(1, Math.max(.001, yum(p)), "#1b1035"), () => { perdeT.style.display = "none"; mesgul = false; });
    });
  }
  function geziBitir() {
    if (!gezi || mesgul) return; mesgul = true; perdeT.style.display = "block"; ses("kapat");
    canlan(420, (p) => perdeCiz(yum(p), 0, "#1b1035"), () => {
      gezi = false; adim = null; iceri = null; olay("bitir");   // kapıdan içeri adım yarıda kaldıysa (E, hemen ardından Esc) bir sonraki girişe taşınmasın
      document.documentElement.classList.remove("yuruyor"); gezHud.hidden = true; kolBirak(); if (document.fullscreenElement) tamEkran(); iskeleNot.classList.remove("acik"); giris.classList.toggle("gizli", konum >= 0); ses("ac");
      canlan(560, (p) => perdeCiz(1, Math.max(.001, yum(p)), "#1b1035"), () => { perdeT.style.display = "none"; mesgul = false; });
    });
  }
  function geziTus(e, bas) {   // true dönerse tuş yürüyüşe aittir
    if (!gezi || konum >= 0) return false; const k = e.key.toLowerCase();
    if (["arrowup", "arrowdown", "arrowleft", "arrowright", "w", "a", "s", "d"].includes(k)) { e.preventDefault(); tus[k] = bas; if (bas) { hedefYol = null; sonraGir = null; sonraN = null; } return true; }
    if (bas && (k === "enter" || k === "e" || k === " ")) { e.preventDefault(); if (!e.repeat) etkilesim(); return true; }
    if (bas && k === "f" && !e.repeat) { tamEkran(); return true; }
    if (GZ.oyun) { if (bas && !e.repeat && GZ.oyun.tus) GZ.oyun.tus(k); return true; }
    return false;
  }
  addEventListener("keyup", (e) => { if (!gezi) return; const k = e.key.toLowerCase(); tus[k] = false; if (k === "enter" || k === "e" || k === " ") etkilesim(false); }); addEventListener("blur", () => Object.keys(tus).forEach((q) => (tus[q] = false)));
  function geziTikla(e) {   // true: tıklama yürüyüşe gitti
    if (e.target.closest("[data-gezcik]")) { geziCik(); return true; }
    if (e.target.closest("[data-tamekran]")) { tamEkran(); return true; }
    if (e.target.closest(".kol")) return true;
    if (GZ.oyun) return !!e.target.closest(".oyun-tuval,.oyun-hud");
    if (e.target !== dunya) return false;
    if (GZ.dur) return true;
    geziHedef(e.clientX / olcek + kx, e.clientY / olcek + ky); return true;
  }
  function geziHedef(wx, wy) {   // dünya noktasına yürü; bina ise kapısına yürüyüp içeri gir; nesne ise yanına yürüyüp kullan
    if (GZ.kilit) { if (GZ.kilitTik) GZ.kilitTik(); return; }
    sonraN = null; for (const n of NESNE) if (n.alan && icinde(wx, wy, n.alan) && (!n.kosul || n.kosul())) { if (yakinN === n) { hedefYol = null; n.ne(n); return; } hedefYol = yolBul([P.x, P.y], n.dur || [n.x, n.y]); sonraN = hedefYol ? n : null; sonraGir = null; return; }
    for (const b in BINA2) if (icinde(wx, wy, BINA2[b])) { hedefYol = yolBul([P.x, P.y], KAPI2[b]); sonraGir = hedefYol ? b : null; return; }
    hedefYol = yolBul([P.x, P.y], [wx, wy]); sonraGir = null;
  }
  function geziKare(t) {
    if (!gezi) return; const dt = Math.max(0, Math.min(.05, (t - geziZ) / 1000)); geziZ = t; kareIste(geziKare); if (konum >= 0) return;
    if (GZ.oyun) { if (!mesgul) padOku(); GZ.oyun.kare(dt, t / 1000); return; }
    if (!mesgul && !panoAcik() && !GZ.dur) {
      padOku(); if (GZ.kilit || adim) hedefYol = null;
      const yHiz = kayta() ? 134 : 84; let vx = (tus.arrowright || tus.d ? 1 : 0) - (tus.arrowleft || tus.a ? 1 : 0) + kolV[0] + padV[0], vy = (tus.arrowdown || tus.s ? 1 : 0) - (tus.arrowup || tus.w ? 1 : 0) + kolV[1] + padV[1]; const elle = vx || vy; if (GZ.kilit || adim) { vx = 0; vy = 0; }
      if (!elle && hedefYol && hedefYol.length) { const dx = hedefYol[0][0] - P.x, dy = hedefYol[0][1] - P.y, u = Math.hypot(dx, dy); if (u < Math.max(2.5, yHiz * dt + .5)) { hedefYol.shift(); if (!hedefYol.length) hedefYol = null; } else { vx = dx / u; vy = dy / u; } }
      const n = Math.hypot(vx, vy);
      if (n) { const hiz = yHiz * dt, mx = (vx / n) * hiz, my = (vy / n) * hiz * .85, ox = P.x, oy = P.y;
        if (yurunur(P.x + mx, P.y)) P.x += mx; if (yurunur(P.x, P.y + my)) P.y += my;
        P.yuru = P.x !== ox || P.y !== oy; P.yon = Math.abs(vx) > Math.abs(vy) * .9 ? (vx < 0 ? 1 : 2) : vy < 0 ? 3 : 0;
        if (!P.yuru && hedefYol) { takili += dt; if (takili > .4) { hedefYol = null; takili = 0; } } else takili = 0;
      } else P.yuru = false;
      if (adim) { adim.t += dt; const p = Math.min(1, adim.t / .34), K = KAPI2[adim.k]; P.x = adim.x + (K[0] - adim.x) * Math.min(1, p * 1.7); P.y = adim.y + (K[1] - 9 - adim.y) * p; P.yon = 3; P.yuru = true;
        if (p >= 1) { const k = adim.k; adim = null; iceri = k; iceriT = performance.now() + 950; P.x = K[0]; P.y = K[1]; P.yuru = false; geziGir(k); } }
      kapiKare(dt);
      if (P.yuru) { P.faz += dt * 9; const ad = Math.floor(P.faz); if (ad !== sonAdim) { sonAdim = ad; if (ad % 2) if (kayta() && !adim) hisirti(P.x < 127 && P.y > 290 && P.y < 324 ? 260 : 420, 340, .2, .016); else ses(P.x < 127 && P.y > 290 && P.y < 324 ? "adimTahta" : GZ.yagmur ? "adimIslak" : "adim"); } }
      bosT = P.yuru || GZ.kilit ? 0 : bosT + dt;
      if ((!window.GECE || G.uyanik) && !G.takip && !G.serbest && Math.hypot(P.x - G.x, P.y - G.y) < 26) { G.takip = true; ses("miyav"); }
      if (G.takip && !G.serbest) { const hx = P.x + (P.yon === 2 ? -17 : P.yon === 1 ? 17 : 12), hy = P.y + (P.yon === 3 ? 11 : P.yon === 0 ? -9 : 3), dx = hx - G.x, dy = hy - G.y, u = Math.hypot(dx, dy);
        if (u > (G.yuru ? 4 : 14)) { const v = Math.min(u, (kayta() ? (u > 40 ? 156 : 100) : u > 70 ? 120 : 76) * dt), nx2 = G.x + (dx / u) * v, ny2 = G.y + (dy / u) * v; if (nokta(nx2, G.y)) G.x = nx2; if (nokta(G.x, ny2)) G.y = ny2; G.yuru = true; if (Math.abs(dx) > 2) G.yon = dx < 0 ? -1 : 1; G.faz += dt * 10; } else G.yuru = false; }
      iskeleNot.classList.toggle("acik", P.x < 66 && P.y > 288 && P.y < 326);
      let en = null; for (const b in KAPI2) if (Math.abs(P.x - KAPI2[b][0]) < 13 && P.y >= KAPI2[b][1] - 5 && P.y < KAPI2[b][1] + 12) en = b;
      if (en !== yakin) { yakin = en; if (en) ses("tik"); }
      let enN = null; if (!en && !GZ.kilit) { let eu = 1e9; for (const n of NESNE) { const dx = Math.abs(P.x - n.x), dy = Math.abs(P.y - n.y); const uz = dx + dy + (n.uzak || 0); if (dx < (n.r || 14) && dy < (n.ry || 12) && uz < eu && (!n.kosul || n.kosul())) { eu = uz; enN = n; } } }
      if (enN !== yakinN) { yakinN = enN; if (enN && !enN.sessiz) ses("tik"); }
      kol.classList.toggle("var", !!(en || enN || GZ.kilitA));
      if (en && sonraGir === en && !hedefYol && !adim) kapiAdim(en); else if (!hedefYol) sonraGir = null;
      if (sonraN && !hedefYol) { const sn = sonraN; sonraN = null; if (enN === sn) sn.ne(sn); }
      for (const f of GZ.GUN) { try { f(dt, t / 1000); } catch (e) { hataYaz(e); } }
    }
    // --- çizim
    yavas = dt > .024 ? Math.min(240, yavas + 2) : Math.max(0, yavas - 1);
    if ((KARE30 || azHareket || yavas > 120) && t - sonCizim < 31) return; sonCizim = t;
    const yo = OLCEK || Math.max(2, Math.round(Math.min(vh / 270, vw / 330))), w = Math.ceil(vw / yo), h = Math.ceil(vh / yo);
    if (yo !== olcek || w !== gW || h !== gH) { olcek = yo; gW = w; gH = h; dunya.width = w * 2; dunya.height = h * 2; dunya.style.width = w * yo + "px"; dunya.style.height = h * yo + "px"; }
    const c = dc, T = t / 1000; c.setTransform(2, 0, 0, 2, 0, 0); c.imageSmoothingEnabled = false;
    const od = GZ.odak ? GZ.odak() : P; kx = Math.round(gW >= HW ? (HW - gW) / 2 : Math.max(0, Math.min(HW - gW, od.x - gW / 2))); ky = Math.round(gH >= HH ? (HH - gH) / 2 : Math.max(0, Math.min(HH - gH, od.y - 12 - gH * .52)));
    dk(c, 0, 0, gW, gH, "#14224a"); if (!hazirImg) return;
    c.save(); c.translate(-kx, -ky); c.drawImage(GZ.harita || hImg, 0, 0, 768, 512);   // GZ.harita: gizli noir görünümü (kasaba.js)
    // tabelalar
    GZ.tabelalar(c);
    kapiCiz(c);
    // su pırıltısı, çeşme
    const ft = Math.floor(T * 2.5); for (let y = Math.max(224, (ky >> 4) << 4); y < Math.min(HH, ky + gH); y += 16) for (let x = (kx >> 4) << 4; x < Math.min(HW, kx + gW); x += 16) { const s = sacma(x, y), px = x + (s % 12), py = y + ((s >> 4) % 12); if ((s + ft) % 5 === 0 && deniz(px, py) && deniz(px + 6, py)) dk(c, px, py, 3 + (s % 4), 1, (s + ft) % 10 ? "rgba(255,214,150,.55)" : "rgba(255,255,255,.7)"); }
    const fz = Math.floor(T * 7) % 3; dk(c, 396 - fz, 283 + fz, 2, 2, "rgba(255,255,255,.85)"); dk(c, 400 + fz, 284 + fz * 2, 2, 2, "rgba(210,235,255,.85)"); dk(c, 398, 280 + fz, 1, 2, "#fff");
    BACA.forEach(([x, y], i) => { for (let n = 0; n < 3; n++) { const p = (T * .22 + n / 3 + i * .17) % 1, b = 3 + Math.round(p * 4); dk(c, Math.round(x + Math.sin(p * 5 + i) * 3 + p * 7), Math.round(y - p * 30), b, b, `rgba(244,232,238,${(.5 * (1 - p)).toFixed(2)})`); } });
    // Tinko ile Gece: arkada olan önce çizilir; sonra önlerinde kalan parçalar
    for (const o of GZ.CIZ) if (o.y <= P.y) { try { o.ciz(c, T); } catch (e) { hataYaz(e); } }
    if (G.y < P.y) kediCiz(c, G.x, G.y, T);
    if (GZ.ozelCiz) GZ.ozelCiz(c, T); else if (!iceri) { const bh = bosHal(); if (adim) c.globalAlpha = Math.max(0, 1 - Math.max(0, adim.t / .34 - .35) / .65); const ky = kayta() && !adim, yn = bh ? bh.yon : P.yon; if (ky) { kaykayCiz(c, P.x, P.y, yn); c.save(); c.translate(0, -KAY); } tinkoTam(c, P.x, P.y, yn, !P.yuru ? 0 : ky ? (Math.floor(P.faz) % 9 === 0 ? 1 : 0) : 1 + (Math.floor(P.faz) % 2)); if (bh && bh.kirp) kirpCiz(c, bh.yon); if (GZ.pUst) GZ.pUst(c, T); if (ky) c.restore(); c.globalAlpha = 1; }
    if (G.y >= P.y) kediCiz(c, G.x, G.y, T);
    for (const o of ORT) if (P.y < o[4] && P.x + 9 > o[0] && P.x - 9 < o[0] + o[2] && P.y > o[1] && P.y - 24 < o[1] + o[3]) c.drawImage(GZ.harita || hImg, o[0] * 2, o[1] * 2, o[2] * 2, o[3] * 2, o[0], o[1], o[2], o[3]);
    if (P.y < 352 && P.x > 580 && P.x < 716) { c.font = "20px Jersey, monospace"; c.textBaseline = "top"; c.fillStyle = "#c81e1a"; c.fillText("SİNEMA", Math.round(647 - c.measureText("SİNEMA").width / 2), 278); }
    for (const o of GZ.CIZ) if (o.y > P.y) { try { o.ciz(c, T); } catch (e) { hataYaz(e); } }
    c.globalCompositeOperation = "lighter"; LAMBA.forEach(([x, y], i) => { const ly = GZ.lamba[i]; c.globalAlpha = (.1 + .05 * Math.sin(T * 2.6 + i * 1.7)) * (1 + ly * 1.5); c.fillStyle = "#ffb04a"; c.beginPath(); c.arc(x, y - 40, 15 + ly * 8, 0, 7); c.fill(); }); c.globalAlpha = 1;
    for (let i = 0; i < 16; i++) { const a = Math.max(0, Math.sin(T * 1.1 + i * 2.3)); if (a < .15) continue; const bx = sacma(i, 7) / 1000 * HW, by = i % 2 ? 150 + sacma(i, 3) / 1000 * 44 : 230 + sacma(i, 5) / 1000 * 170, fx = Math.round(bx + Math.sin(T * .5 + i) * 12), fy = Math.round(by + Math.cos(T * .4 + i * 1.3) * 7); if (deniz(fx, fy)) continue; c.globalAlpha = a * .35; dk(c, fx - 1, fy - 1, 3, 3, "#ffe98a"); c.globalAlpha = a; dk(c, fx, fy, 1, 1, "#fffbd0"); } c.globalAlpha = 1; c.globalCompositeOperation = "source-over";
    for (const f of GZ.UST) { try { f(c, T); } catch (e) { hataYaz(e); } }
    if (!adim && !iceri) { const ipn = yakin ? KAPI2[yakin] : yakinN && !GZ.kilit ? [yakinN.x + (yakinN.ix || 0), yakinN.y + (yakinN.iy || 0)] : null; if (ipn) ipucuCiz(c, ipn[0], ipn[1] - 39 - Math.floor(T * 2.5) % 2, (kollu ? "A" : kaba ? "DOKUN" : "E") + (!yakin && yakinN.ad ? " · " + yakinN.ad : "")); }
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
      if (e.pointerType === "touch" || e.button !== 0 || mesgul || e.target.closest("a,button,input,form,.tik-alan,.ofis,.kaydir,.ust,.gez-hud2,.kol,.dunya")) return;
      ciziyor = true; son = [e.clientX, e.clientY]; ekle(e.clientX, e.clientY); e.preventDefault(); if (!dongu) { dongu = true; requestAnimationFrame(ciz); }
    });
    addEventListener("pointermove", (e) => { if (!ciziyor) return; const dx = e.clientX - son[0], dy = e.clientY - son[1], n = Math.max(1, Math.ceil(Math.hypot(dx, dy) / G)); for (let i = 1; i <= n; i++) ekle(son[0] + dx * i / n, son[1] + dy * i / n); son = [e.clientX, e.clientY]; });
    const birak = () => { ciziyor = false; }; addEventListener("pointerup", birak); addEventListener("pointercancel", birak); addEventListener("blur", birak);
  })();

  // ---------- başlangıç ----------
  olc();
  // video köprüsü: #kart-002 Kütüphane'yi ve o kartın önizlemesini açar (kısa adresler: v/<konu>.html, kopru_yap.cjs üretir)
  const kartHash = (h) => { const m = /^kart-(\d{1,3})$/.exec(h); return m ? KART.findIndex((k) => k[0] === "#" + m[1].padStart(3, "0") && k[4] && k[3] && k[3] <= BUGUN) : -2; };
  const ilk = location.hash.slice(1), ilkK = kartHash(ilk); if (ilk === "ofis") ofis.hidden = false; else if (ilk === "iletisim") ilet.hidden = false; else if (SIRA.includes(ilk)) konum = SIRA.indexOf(ilk); else if (ilkK > -2) konum = SIRA.indexOf("kutuphane");
  yerles(); if (ilkK >= 0) onzAc(ilkK);
  addEventListener("hashchange", () => { const h = location.hash.slice(1), ki = kartHash(h); if (h === "ofis") ofisAc(true); else if (h === "iletisim") iletAc(true); else if (SIRA.includes(h)) git(SIRA.indexOf(h)); else if (ki > -2) { git(SIRA.indexOf("kutuphane")); if (ki >= 0) onzAc(ki); } });
  // ---------- açılış: kasaba görseli ve başlık fontu hazır olunca sahne bulanıktan nete açılır; iç mekânlar ondan sonra, sırayla indirilir ----------
  (function () {
    const d = document.documentElement, sonra = () => {   // önce kasaba, sonra bina içleri: hepsi birden inince yavaş ağda kasaba en sona kalıyordu. Kullanıcı bir binaya girerse o bina beklemez (yerles)
      kasabaOn(); const bas = performance.now(); let i = 0;
      (function sira2() { if (hImg.getAttribute("src") && !hazirImg && !kasabaHata && performance.now() - bas < 45000) return setTimeout(sira2, 250); if (i < N) { yukle(KAT[i++]); setTimeout(sira2, 900); } })(); };
    document.querySelectorAll(".tabela[data-b],.menu a[data-git]").forEach((a) => a.addEventListener("pointerenter", () => yukle(kat(a.dataset.b || a.dataset.git)), { passive: true }));
    if (!d.classList.contains("acilis")) return setTimeout(sonra, 1500);
    let bitti = false; const ac = () => { if (bitti) return; bitti = true; d.classList.remove("acilis"); if (!azHareket) { d.classList.add("acildi"); setTimeout(() => d.classList.remove("acildi"), 1500); } setTimeout(sonra, 1600); };
    const g = new Image(); g.src = konum >= 0 ? "gorsel/ic/" + SIRA[konum] + ".webp" : (window.KASABA_BOS || "gorsel/kasaba_a_bos.webp");
    const bekle = [g.decode ? g.decode().catch(() => {}) : new Promise((r) => { g.onload = g.onerror = r; })];
    if (document.fonts && document.fonts.load) bekle.push(Promise.all([document.fonts.load("66px Pixelify"), document.fonts.load("16px Jersey"), document.fonts.load("600 15px Familjen")]).catch(() => {}));
    Promise.all(bekle).then(() => requestAnimationFrame(ac)); setTimeout(ac, 2200);
  })();
  window.Inis = { kol: (x, y) => { kolV[0] = x; kolV[1] = y; if (x || y) { hedefYol = null; sonraGir = null; } }, yakin: () => yakin, yuru: (x, y) => { if (gezi && !mesgul && konum < 0) geziHedef(x, y); }, tinko: () => [Math.round(P.x), Math.round(P.y), hedefYol ? hedefYol.length : 0, kx, ky, olcek], git, konum: () => konum, mesgul: () => mesgul, gz: GZ };
})();
