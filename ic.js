// İç sayfaların küçük davranışları. Her parça, sayfada ilgili öğe varsa çalışır.
(function () {
  var $ = function (s, k) { return (k || document).querySelector(s); };
  var $$ = function (s, k) { return Array.prototype.slice.call((k || document).querySelectorAll(s)); };

  // Süzgeç: .suzgec düğmeleri data-tur ile .raf içindeki öğeleri süzer
  $$(".suzgec").forEach(function (sz) {
    var raf = $(".raf");
    $$("button:not(:disabled)", sz).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("button", sz).forEach(function (x) { x.classList.toggle("acik", x === b); });
        var t = b.dataset.tur;
        $$("[data-tur]", raf).forEach(function (k) {
          var g = t === "hepsi" || k.dataset.tur.split(" ").indexOf(t) > -1;
          k.hidden = !g;
          if (g) { k.style.animation = "none"; void k.offsetWidth; k.style.animation = ""; }
        });
      });
    });
  });

  // Kısa bip (dosya yok, Web Audio)
  function bip(n) {
    try {
      var c = new (window.AudioContext || window.webkitAudioContext)();
      for (var i = 0; i < n; i++) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = "square"; o.frequency.value = 880;
        g.gain.setValueAtTime(0.0001, c.currentTime + i * 0.28);
        g.gain.exponentialRampToValueAtTime(0.12, c.currentTime + i * 0.28 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + i * 0.28 + 0.2);
        o.connect(g); g.connect(c.destination);
        o.start(c.currentTime + i * 0.28); o.stop(c.currentTime + i * 0.28 + 0.22);
      }
    } catch (e) {}
  }

  // Sayaç çalışırken sekme simgesi dolan bir halka olur (çalışma kırmızı, mola yeşil)
  var ikonTuval = null;
  function sekmeSayac(oran, evre) {
    window.SAYAC_ACIK = oran >= 0;
    if (!window.TinkoIkon) return;
    if (oran < 0) return window.TinkoIkon("gorsel/simge.svg");
    ikonTuval = ikonTuval || document.createElement("canvas"); ikonTuval.width = ikonTuval.height = 32;
    var c = ikonTuval.getContext("2d");
    c.clearRect(0, 0, 32, 32);
    c.fillStyle = "#1b1035"; c.beginPath(); c.arc(16, 16, 15, 0, 7); c.fill();
    c.strokeStyle = "rgba(255,255,255,.25)"; c.lineWidth = 5; c.beginPath(); c.arc(16, 16, 10.5, 0, 7); c.stroke();
    c.strokeStyle = evre === "calis" ? "#F21817" : "#22C55E"; c.beginPath(); c.arc(16, 16, 10.5, -Math.PI / 2, -Math.PI / 2 + oran * Math.PI * 2); c.stroke();
    window.TinkoIkon(ikonTuval.toDataURL("image/png"));
  }

  // Pomodoro
  var pom = $("#pomodoro");
  if (pom) {
    var calis = 25, mola = 5, evre = "calis", kalan = calis * 60, toplam = kalan, bitis = 0, zaman = null, tur = 0;
    var rakam = $("#rakam"), dolum = $("#dolum"), evreY = $("#evre"), basla = $("#basla"), turlar = $("#turlar");
    var asil = document.title;
    function yaz() {
      var d = Math.floor(kalan / 60), s = kalan % 60;
      var m = (d < 10 ? "0" : "") + d + ":" + (s < 10 ? "0" : "") + s;
      rakam.textContent = m;
      dolum.style.width = (100 * (1 - kalan / toplam)) + "%";
      document.title = zaman ? m + " · " + (evre === "calis" ? "Çalışma" : "Mola") : asil;
      sekmeSayac(zaman ? 1 - kalan / toplam : -1, evre);
      evreY.textContent = evre === "calis" ? "ÇALIŞMA" : "MOLA";
      pom.classList.toggle("molada", evre === "mola");
      turlar.innerHTML = new Array(tur + 1).join("<i></i>") || "–";
    }
    function kur(e) { evre = e; kalan = toplam = (e === "calis" ? calis : mola) * 60; yaz(); }
    function dur() { clearInterval(zaman); zaman = null; basla.textContent = "▶ DEVAM"; pom.classList.remove("calisiyor"); yaz(); }
    function tik() {
      kalan = Math.max(0, Math.ceil((bitis - Date.now()) / 1000));
      if (kalan === 0) {
        bip(evre === "calis" ? 3 : 2);
        if (evre === "calis") tur++;
        kur(evre === "calis" ? "mola" : "calis");
        bitis = Date.now() + kalan * 1000;
      }
      yaz();
    }
    basla.addEventListener("click", function () {
      if (zaman) return dur();
      bitis = Date.now() + kalan * 1000;
      zaman = setInterval(tik, 250);
      basla.textContent = "❚❚ DURAKLAT"; pom.classList.add("calisiyor"); yaz();
    });
    $("#sifirla").addEventListener("click", function () { dur(); basla.textContent = "▶ BAŞLAT"; kur("calis"); });
    $("#gec").addEventListener("click", function () {
      var calisiyor = !!zaman; if (evre === "calis") tur++;
      kur(evre === "calis" ? "mola" : "calis");
      if (calisiyor) bitis = Date.now() + kalan * 1000;
    });
    $$(".mod button", pom).forEach(function (b) {
      b.addEventListener("click", function () {
        $$(".mod button", pom).forEach(function (x) { x.classList.toggle("acik", x === b); });
        calis = +b.dataset.calis; mola = +b.dataset.mola;
        if (zaman) dur(); basla.textContent = "▶ BAŞLAT"; kur("calis");
      });
    });
    kur("calis");
  }

  // Arcade: zihinden hesap. Süre yok; yanlışta kısa yolu gösterir.
  var hesap = $("#hesap");
  if (hesap) {
    var r = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
    var TURLER = [
      function () { var a = r(12, 98) * 2; return [a + " × 5", a * 5, "× 5 = × 10, sonra ikiye böl: " + a + "0 ÷ 2"]; },
      function () { var a = r(12, 81); return [a + " × 11", a * 11, "× 11: rakamları ayır, ortalarına toplamlarını yaz (" + String(a)[0] + "_" + String(a)[1] + ")"]; },
      function () { var a = r(3, 39) * 4; return [a + " × 25", a * 25, "× 25 = × 100, sonra dörde böl: " + a + "00 ÷ 4"]; },
      function () { var a = r(12, 89); return [a + " × 9", a * 9, "× 9 = × 10 eksi kendisi: " + a + "0 − " + a]; },
      function () { var a = r(1, 9) * 10 + 5; return [a + "²", a * a, "5 ile biten kare: " + Math.floor(a / 10) + " × " + (Math.floor(a / 10) + 1) + " yaz, sonuna 25 ekle"]; },
      function () { var a = r(21, 79), b = 100 - r(1, 9); return [a + " × " + b, a * b, "× " + b + " = × 100 eksi " + (100 - b) + " katı: " + a + "00 − " + a * (100 - b)]; },
    ];
    var no = 0, dogru = 0, soru = null, bekle = false;
    var ifade = $("#hIfade"), giris = $("#hGiris"), dugme = $("#hDugme"), ipucu = $("#hIpucu"), sY = $("#hSoru"), dY = $("#hDogru");
    function yeni() {
      no++; soru = TURLER[r(0, TURLER.length - 1)]();
      sY.textContent = "SORU " + no + " / 10"; dY.textContent = "★ " + dogru;
      ifade.textContent = soru[0] + " = ?"; ifade.className = "soru";
      giris.value = ""; giris.disabled = false; giris.focus();
      dugme.textContent = "CEVAPLA"; ipucu.textContent = "Kafandan hesapla, Enter'a bas."; bekle = false;
    }
    function bitti() {
      ifade.textContent = dogru + " / 10"; ifade.className = "soru son";
      ipucu.innerHTML = dogru >= 8 ? "Hesap makinesi kıskandı." : dogru >= 5 ? "Fena değil. Bir tur daha?" : "Kısa yolları <a href='atolye.html'>Atölye</a>'deki videolarda anlatıyorum.";
      giris.disabled = true; dugme.textContent = "TEKRAR"; no = 0; dogru = 0; soru = null;
    }
    $("#hForm").addEventListener("submit", function (e) {
      e.preventDefault();
      if (!soru) return yeni();
      if (bekle) return no >= 10 ? bitti() : yeni();
      var v = parseInt(giris.value.replace(/\D/g, ""), 10);
      if (isNaN(v)) return;
      bekle = true; giris.disabled = true;
      if (v === soru[1]) { dogru++; ifade.textContent = soru[0] + " = " + soru[1]; ifade.className = "soru dogru"; ipucu.textContent = "Doğru!"; }
      else { ifade.textContent = soru[0] + " = " + soru[1]; ifade.className = "soru yanlis"; ipucu.textContent = "Kısa yol: " + soru[2]; }
      dY.textContent = "★ " + dogru;
      dugme.textContent = no >= 10 ? "SONUÇ" : "SIRADAKİ ▸"; dugme.focus();
    });
  }
})();

// ---------- Pasaport: girilen bina bu cihazda damgalanır (kasabada tabelada ✓). Sunucuya bir şey gitmez. ----------
(function () {
  var m = document.body.className.match(/sayfa-(\w+)/); if (!m) return;
  var b = m[1] === "odak" ? "kule" : m[1];
  try { var d = JSON.parse(localStorage.getItem("tinkoPasaport") || "[]"); if (d.indexOf(b) < 0) { d.push(b); localStorage.setItem("tinkoPasaport", JSON.stringify(d)); } } catch (e) {}
})();

// ---------- Sen hangisisin? Öğrenci tipleri seçici (Sinema) ----------
(function () {
  var izgara = document.getElementById("tipIzgara"); if (!izgara) return;
  var sonuc = document.getElementById("tipSonuc");
  var RENK = ["#9ca3af", "#3b82f6", "#ec4899", "#8B5CF6", "#FBFF0A", "#1e3a8a", "#F59E0B", "#F21817"];
  var SEZON = [
    { video: "BFQ-4fJAURc", ad: "Sınavdan önceki gece", tipler: [
      ["Takvimle arası bozuk", 15, "Sınav tarihini sınıf grubundan öğrenir.", "Sorun tembellik değil; tarihler aklında değil, grubun bir köşesinde duruyor. Tarihi duyduğun an takvime yaz, bir hafta öncesine de hatırlatıcı kur."],
      ["Hazırlığa hazırlanan", 122, "Kalemleri üç kere dizdi. Kitap hâlâ kapalı.", "Masa toplamak, çalışıyormuş gibi hissettiren en tatlı kaçış. Zamanlayıcıyı beş dakikaya kur ve sadece başla. Başladıktan sonra devam etmek çok daha kolay."],
      ["Grubun muhabiri", 191, "Herkese konuları duyurdu, kendine sıra gelmedi.", "Bir konuyu anlatmak en iyi çalışma yöntemlerinden biri; sen konuların nerede olduğunu anlattın. Telefonu başka odaya bırak, önce kendin çalış, sonra gruba bir konu anlat."],
      ["Yöntem koleksiyoncusu", 255, "Her akşam yeni bir çalışma yöntemi keşfeder.", "Yöntem aramak da çalışıyormuş gibi hissettirir. Birini seç ve bir hafta ona sadık kal; işe yarayıp yaramadığına ondan sonra karar ver."],
      ["Kitabı boyama kitabına çeviren", 344, "Sayfada fosforlanmamış satır kalmadı.", "Boyamak gözünü sayfaya alıştırır, o yüzden her şey tanıdık gelir. Ama sınavda sayfa yok. Bölümü bitirince kitabı kapat, cevabı sesli söyle. Söyleyemediğin yer, tekrar edeceğin yer."],
      ["Gece vardiyacısı", 417, "En verimli saatleri gece üçte.", "Öğrendiklerini kalıcı yapan şey uyku. Sessizliği seviyorsan akşam erken başla, sınavdan önceki gece de erken yat."],
      ["Felaket senaristi", 485, "Her sınavdan \"kesin kaldım\" diye çıkar, 98 alır.", "Sorun bilgin değil, kaygın. Sınavdan önce birkaç dakika endişelerini bir kâğıda yaz ve kâğıdı katla. Kaygı kâğıtta kalınca aklında soruya yer açılır."],
      ["\"Hiç çalışmadım\" diyen", 555, "Hiç çalışmadı. (Üç haftadır her akşam kırk dakika.)", "Şans değil: üç hafta, her akşam kırk dakika, sınav gecesi saat on birde yatak. Bu kanalda anlattığım yol tam olarak bu."]
    ] },
    { video: "Qe5xXdeekkI", ad: "Sonuç gelince", tipler: [
      ["Sonuç nöbetçisi", 161, "Not sistemini dakikada on kere yeniler.", "Sayıyı öğrenmek bir saniye sürer, ondan ders çıkarmak on dakika. Sayfayı yenilerken gösterdiğin sabrın küçük bir kısmını kâğıdına ver: on dakika, sadece yanlışların."],
      ["Evin basın sözcüsü", 241, "Notu evde açıklamak için doğru anı kollar.", "En iyi an, takımın kazandığı an değil, cebinde bir plan olduğu an. Notu tek başına söyleme, yanına planını koy."],
      ["Sınıfın analisti", 320, "Herkesin notunu bilir, kendi yanlışlarını bilmez.", "Başkasının notu senin tek bir yanlışını bile düzeltmez. Kendinle yarış: kâğıdının köşesine bu sınavdaki yanlış sayını ve bir sonrakinde hedeflediğini yaz."],
      ["Yarım puan avcısı", 392, "Kâğıt elinde, hocanın kapısında.", "Hocaya gitmek çok iyi bir fikir, sadece soruyu değiştir: \"Puanımı artırır mısınız?\" yerine \"Ben nerede koptum?\" diye sor."],
      ["Bir kere 95 alan", 462, "O doksan beş hâlâ duvarda asılı.", "Not geçmişi anlatır, bir sonraki sınav sıfırdan başlar. Yüksek notta da kâğıdına bak: şansla doğru yaptığın soruları yanlış say ve onları çalış."],
      ["Pazartesi başlayan", 528, "Yeni hayatına her pazartesi başlar.", "Motivasyon bir kibrit gibi: hızlı yanar, çabuk söner. Beş saat değil, her gün yirmi dakika; aynı saatte, aynı masada."],
      ["Hepsi dikkatsizlikti", 599, "\"Aslında biliyordum\" der, geçer.", "Emin olmanın tek yolu var: çözümü kapat ve soruyu baştan çöz. Çözebiliyorsan dikkatsizlikti, çözemiyorsan konu henüz eksik."],
      ["Notuna bakmayan", 664, "Puanı eliyle kapatır, yanlışlara bakar.", "Puan sana nasıl hissedeceğini söyler, yanlışlar ne yapacağını. Her yanlışın yanına bir harf yaz (B bilmiyordum, D dikkatsizlik, S süre) ve soruları bir hata defterine geçir."]
    ] }
  ];
  // tipin yüzü: sekme simgesindeki Tinko, kendi kapüşon renginde (videolardaki gibi)
  var YUZ = ["....KKKKKKKK....", "..KKRRRRRRRRKK..", ".KRRKKKKKKKKRRK.", ".KRKWWWWWWWWKRK.", "KRKWWWWWWWWWWKRK", "KRKWKKKWWKKKWKRK", "KRKWWKKWWWKKWKRK", "KRKWWWWWWWWWWKRK", "KRKWWWWWWWWKWKRK", "KRKWKWWWWWKWWKRK", "KRKWWKKKKKWWWKRK", ".KRKWWWWWWWWKRK.", ".KRRKKKKKKKKRRK.", "KRRRRRRKKRRRRRRK", "KRRRRRRRRRRRRRRK", "KRRRRRRRRRRRRRRK"];
  function yuz(renk) {
    var r = "";
    YUZ.forEach(function (s, y) { for (var x = 0; x < 16; x++) { var c = s[x]; if (c === ".") continue; r += '<rect x="' + x + '" y="' + y + '" width="1.05" height="1.05" fill="' + (c === "K" ? "#0a0a0a" : c === "W" ? "#fff" : renk) + '"/>'; } });
    return '<svg viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">' + r + "</svg>";
  }
  var sezon = 0;
  function dakika(t) { return Math.floor(t / 60) + ":" + ("0" + (t % 60)).slice(-2); }
  function ciz() {
    var S = SEZON[sezon];
    izgara.innerHTML = S.tipler.map(function (t, i) {
      return '<button class="tip" style="--t:' + RENK[i] + '" data-i="' + i + '"><span class="tip-no">SEVİYE ' + (i + 1) + (i === 7 ? ' · <b>KANALIN YOLU</b>' : "") + "</span>" + yuz(RENK[i]) + "<h3>" + t[0] + "</h3><p>" + t[2] + "</p></button>";
    }).join("");
    sonuc.hidden = true;
  }
  function ac(i, kaydir) {
    var S = SEZON[sezon], t = S.tipler[i], link = "https://youtu.be/" + S.video + "?t=" + t[1];
    Array.prototype.forEach.call(izgara.children, function (b, j) { b.classList.toggle("secili", j === i); b.classList.toggle("soluk", j !== i); });
    sonuc.style.setProperty("--t", RENK[i]);
    sonuc.innerHTML = '<div class="tip-sonuc-yuz">' + yuz(RENK[i]) + "</div><div><small>" + S.ad.toUpperCase() + " · SEVİYE " + (i + 1) + "</small><h3>" + t[0] + "</h3>" +
      '<p class="tinko-der"><b>Tanıdık geldiyse:</b> ' + t[3] + "</p>" +
      '<div class="tip-dugmeler"><a class="indir" href="' + link + '">▶ VİDEODA BU BÖLÜM · ' + dakika(t[1]) + '</a><button class="paylas">ARKADAŞINA GÖNDER</button><button class="kapat">BAŞKA BİRİ</button></div></div>';
    sonuc.hidden = false;
    sonuc.classList.remove("degis"); void sonuc.offsetWidth; sonuc.classList.add("degis");
    history.replaceState(null, "", "#tip-" + (sezon + 1) + "-" + (i + 1));
    sonuc.querySelector(".kapat").onclick = function () { sonuc.hidden = true; Array.prototype.forEach.call(izgara.children, function (b) { b.classList.remove("secili", "soluk"); }); history.replaceState(null, "", location.pathname + location.search); };
    sonuc.querySelector(".paylas").onclick = function () {
      var u = location.href, yazi = "Bence sen tam bu tipsin: " + t[0];
      if (navigator.share) navigator.share({ title: t[0], text: yazi, url: u }).catch(function () {});
      else if (navigator.clipboard) navigator.clipboard.writeText(yazi + " " + u).then(function () { var b = sonuc.querySelector(".paylas"); b.textContent = "LİNK KOPYALANDI ✓"; });
    };
    if (kaydir) sonuc.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  izgara.addEventListener("click", function (e) { var b = e.target.closest(".tip"); if (b) ac(+b.dataset.i, true); });
  Array.prototype.forEach.call(document.querySelectorAll(".tip-sekme button"), function (b) {
    b.addEventListener("click", function () {
      sezon = +b.dataset.s;
      Array.prototype.forEach.call(document.querySelectorAll(".tip-sekme button"), function (x) { x.classList.toggle("acik", x === b); });
      ciz();
    });
  });
  ciz();
  var h = location.hash.match(/^#tip-([12])-([1-8])$/);
  if (h) { document.querySelectorAll(".tip-sekme button")[+h[1] - 1].click(); ac(+h[2] - 1, false); setTimeout(function () { document.getElementById("hangisisin").scrollIntoView(); }, 50); }
})();

// ---------- Önce dene (Atölye): tek soru; yanlışta da doğruda da kısa yol ----------
(function () {
  var k = document.getElementById("onceDene"); if (!k) return;
  var c = k.querySelector(".od-cevap");
  Array.prototype.forEach.call(k.querySelectorAll(".od-siklar button"), function (b, _, hepsi) {
    b.addEventListener("click", function () {
      var dogru = b.hasAttribute("data-d");
      Array.prototype.forEach.call(k.querySelectorAll(".od-siklar button"), function (x) { x.disabled = true; if (x.hasAttribute("data-d")) x.classList.add("dogru"); });
      if (!dogru) b.classList.add("yanlis");
      c.innerHTML = '<img src="gorsel/avatar.svg" alt=""><p><b>' + (dogru ? "Doğru. Şimdi bir de saniyede yap:" : "Yanlış yapmak ilk adım, şimdi akılda kalacak:") + "</b> 25 × 4 = 100. O yüzden 48'i dörde böl, 25'i dörtle çarp: 25 × 48 = 100 × 12 = 1.200. " +
        '<a href="arcade.html">Arcade\'de 10 soru daha</a> · <a href="https://youtu.be/cAVUGBMpDt4">işlem hileleri videosu</a></p>';
      c.hidden = false;
    });
  });
})();
