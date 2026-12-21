// Her sayfanın <head> içinde ilk yüklenen ayar: konsept ve sabah / akşam.
(function(){
  // konsept (?k=a|b|c) ve saat: 06.00–17.59 sabah, gerisi akşam (?saat=sabah|aksam ile denenir)
  var q=location.search, k="a", s=(q.match(/saat=(sabah|aksam|gece)/)||[])[1], gece=s==="gece";
  if(!s){var st=new Date().getHours();s=st>=6&&st<18?"sabah":"aksam";gece=st<6;}
  if(gece)s="aksam";
  var d=document.documentElement; d.dataset.k=k; d.dataset.saat=s; if(gece)d.dataset.gece="1"; window.GECE=gece;
  window.SABAH=s==="sabah"&&k==="a";
  window.KASABA="gorsel/kasaba_"+k+(window.SABAH?"_sabah":"")+".webp";
  // ana sayfa açılışı: kasaba görseli hemen istenir; sahne o hazır olunca açılır (inis.js). Güvenlik: 4 sn sonra her durumda açılır.
  window.KASABA_BOS=k==="a"?"gorsel/kasaba_a"+(window.SABAH?"_sabah":"")+"_bos.webp":window.KASABA;
  if(d.classList.contains("inis")){d.classList.add("acilis");var l=document.createElement("link");l.rel="preload";l.as="image";l.href=window.KASABA_BOS;l.setAttribute("fetchpriority","high");document.head.appendChild(l);setTimeout(function(){d.classList.remove("acilis");},4000);}
})();
// Sekme simgesi: Tinko'nun yüzü. Sekmeden ayrılınca bir süre sonra uyuklar, dönünce uyanır.
// (Odak sayacı çalışırken simgeyi sayaç kullanır: window.SAYAC_ACIK)
(function(){
  function ikon(h){var l=document.querySelector('link[rel="icon"]');if(!l){l=document.createElement("link");l.rel="icon";document.head.appendChild(l);}l.type=/.svg$/.test(h)?"image/svg+xml":"image/png";l.href=h;}
  window.TinkoIkon=ikon; ikon("gorsel/simge.svg");
  var asil, zaman;
  document.addEventListener("visibilitychange",function(){
    if(window.SAYAC_ACIK)return;
    clearTimeout(zaman);
    if(document.hidden){asil=document.title;zaman=setTimeout(function(){ikon("gorsel/simge_uyku.svg");document.title="zZ Tinko uyukluyor";},6000);}
    else{ikon("gorsel/simge.svg");if(asil)document.title=asil;}
  });
})();
