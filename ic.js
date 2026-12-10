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
