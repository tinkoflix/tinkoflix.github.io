// Ziyaret sayacı (Cloudflare Web Analytics). Çerez yazmaz, isim ya da kişi bilgisi toplamaz; yalnız sayfa, ülke, cihaz ve gelinen yer sayılır.
// Kendi cihazını saydırmamak için bir kez aç: tinko.com.tr/?sayma=hayir   (geri almak için ?sayma=evet)
(function () {
  var KOD = "a291dc12f45d4d3a80ec3d8780b05018", kapali = false, soru = /[?&]sayma=(hayir|evet)/.exec(location.search);
  try {
    if (soru) { if (soru[1] === "hayir") localStorage.setItem("tinko-sayma", "hayir"); else localStorage.removeItem("tinko-sayma"); }
    kapali = localStorage.getItem("tinko-sayma") === "hayir";
  } catch (e) {}
  if (navigator.webdriver || !/(^|\.)tinko\.com\.tr$/.test(location.hostname)) kapali = true;
  function ekle(hata) {
    var s = document.createElement("script"); s.type = "module"; s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: KOD, spa: false })); if (hata) s.onerror = hata; document.head.appendChild(s);
  }
  function yuklenince(f) { if (document.readyState === "complete") setTimeout(f, 0); else addEventListener("load", function () { setTimeout(f, 0); }); }
  // kısa bağlantılar (/v/songece gibi): sayım gidene kadar en çok 1,2 sn bekler, sonra asıl sayfaya geçer. Site içinden gelen hiç beklemez.
  window.Sayac = { git: function (adres) {
    var gitti = false, git = function () { if (!gitti) { gitti = true; location.replace(adres); } }, ic = false;
    try { ic = new URL(document.referrer).hostname === location.hostname; } catch (e) {}
    if (kapali || ic) return git();
    setTimeout(git, 1200);
    try { new PerformanceObserver(function (l) { l.getEntries().forEach(function (k) { if (k.name.indexOf("/cdn-cgi/rum") > 0) git(); }); }).observe({ type: "resource", buffered: true }); } catch (e) {}
    yuklenince(function () { ekle(git); });
  } };
  if (soru) yuklenince(function () {
    var n = document.createElement("div"); n.textContent = soru[1] === "hayir" ? "Bu cihaz artık sayılmıyor." : "Bu cihaz yeniden sayılıyor.";
    n.style.cssText = "position:fixed;left:50%;bottom:90px;transform:translateX(-50%);z-index:9999;background:#fff;color:#1b1035;font:700 17px Nunito,sans-serif;padding:12px 18px;border:3px solid #1b1035"; document.body.appendChild(n); setTimeout(function () { n.remove(); }, 6000);
  });
  if (!kapali && !window.SAYAC_BEKLE) yuklenince(function () { ekle(); });
})();
