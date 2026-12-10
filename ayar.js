// Her sayfanın <head> içinde ilk yüklenen ayar: konsept ve sabah / akşam.
(function(){
  // konsept (?k=a|b|c) ve saat: 06.00–17.59 sabah, gerisi akşam (?saat=sabah|aksam ile denenir)
  var q=location.search, k="a", s=(q.match(/saat=(sabah|aksam)/)||[])[1];
  if(!s){var st=new Date().getHours();s=st>=6&&st<18?"sabah":"aksam";}
  var d=document.documentElement; d.dataset.k=k; d.dataset.saat=s;
  window.SABAH=s==="sabah"&&k==="a";
  window.KASABA="gorsel/kasaba_"+k+(window.SABAH?"_sabah":"")+".webp";
})();
