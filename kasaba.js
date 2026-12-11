// Tinko Kasabası: sahneyi ekrana oturtur.
// Masaüstü: kasaba sağda, fareyle hafif kayar, tabelaya gelince Tinko o binaya bakar.
// Telefon: kamera binadan binaya gezer (kaydır / oklar), alttaki kart o binayı anlatır.
(function () {
  const IW = 1671, IH = 941;
  const sahne = document.getElementById("sahne");
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Bina verisi: görseldeki yeri (yüzde), Tinko'nun cümlesi, telefon kartı
  const BINA = {
    genel:     { x: 66, y: 50, z: 1.0, ad: "Tinko Kasabası", alt: "Sınav taktikleri, ücretsiz kartlar, küçük oyunlar", soz: "Selam, ben Tinko. Kaydır, kasabayı beraber gezelim.", dugme: "Gezmeye başla" },
    kutuphane: { x: 57, y: 36, z: 1.75, ad: "Kütüphane", alt: "Ücretsiz kartlar · PDF", soz: "Videolarda anlattıklarımın tek sayfalık hali. İndir, yazdır.", dugme: "İçeri gir" },
    dukkan:    { x: 52, y: 68, z: 1.9, ad: "Dükkan", alt: "Yakında", soz: "Tinko Ajanda burada çıkacak. Az kaldı.", dugme: "Haberim olsun" },
    atolye:    { x: 75, y: 40, z: 1.8, ad: "Atölye", alt: "Sınav taktikleri", soz: "Bilmediğin soruyu doğru yapmanın yolları burada.", dugme: "İçeri gir" },
    kule:      { x: 85, y: 30, z: 1.6, ad: "Odak Kulesi", alt: "Odak sayacı · 25:00", soz: "25 dakika beraber çalışalım mı?", dugme: "Sayacı aç" },
    arcade:    { x: 93, y: 48, z: 1.9, ad: "Arcade", alt: "Küçük oyunlar", soz: "Zihinden işlem, hangi öğrencisin... Skor baskısı yok.", dugme: "Oyunlara bak" },
    sinema:    { x: 85, y: 66, z: 1.75, ad: "Sinema", alt: "Videolar", soz: "Bütün videolar konu konu burada.", dugme: "Videolara git" },
    ofis:      { x: 34, y: 54, z: 1.75, ad: "Ofis", alt: "İş birliği", soz: "Markalar için: kanal bilgisi ve iletişim.", dugme: "Ofise gir" },
  };
  const SIRA = ["genel", "kutuphane", "dukkan", "atolye", "kule", "arcade", "sinema", "ofis"];
  const BOS_SOZ = ["Selam, ben Tinko!", "Bir binaya tıkla, içeri gir.", "Bugün ne çalışıyoruz?"];
  const KISA = { kutuphane: "Ücretsiz kartlar burada.", atolye: "Sınav taktikleri burada.", kule: "25 dakika beraber?", arcade: "Küçük oyunlar. Skor yok.", dukkan: "Ajanda yakında burada.", sinema: "Bütün videolar burada.", ofis: "Markalar için." };

  let telefon = false, W = 0, H = 0, sira = 0;

  function yerlestir() {
    const vw = innerWidth, vh = innerHeight;
    telefon = vw <= 760;
    let x, y;
    if (telefon) { H = vh; W = H * IW / IH; x = 0; y = 0; }
    else {
      const s = Math.max(vw / IW, vh / IH) * 1.02;
      W = IW * s; H = IH * s; x = (vw - W) * 0.62; y = (vh - H) * 0.5;
    }
    Object.assign(sahne.style, { width: W + "px", height: H + "px", left: x + "px", top: y + "px" });
    Canli.boyut(W, H, telefon ? 1.9 : 1);
    if (telefon) git(sira, true); else sahne.style.transform = "";
  }

  // ---------- tabelaya gelince Tinko o yöne bakar (konuşmaz) ----------
  const kafa = Canli.kafa();
  document.querySelectorAll(".tabela").forEach((t) => {
    const bx = parseFloat(t.style.getPropertyValue("--x"));
    t.addEventListener("pointerenter", () => { if (!telefon && !document.body.classList.contains("gezi")) Canli.bak(bx < kafa.x * 100 ? -1 : 1); });
    t.addEventListener("pointerleave", () => Canli.bak(0));
  });

  // ---------- binaya giriş: kamera binaya yaklaşır, bulanıklaşır, iç sayfa netleşerek açılır ----------
  document.querySelectorAll('.tabela[href$=".html"]').forEach((t) => {
    t.addEventListener("click", (e) => {
      if (telefon || azHareket) return;
      e.preventDefault();
      const b = BINA[t.dataset.b], z = 2.4;
      const px = (b.x / 100) * W, py = (b.y / 100) * H;
      sahne.style.transformOrigin = px + "px " + py + "px";
      sahne.style.transform = "scale(" + z + ")";
      document.body.classList.add("giriyor");
      setTimeout(() => { location.href = t.getAttribute("href") + location.search; }, 650);
    });
  });
  addEventListener("pageshow", (e) => { if (e.persisted) { document.body.classList.remove("giriyor"); sahne.style.transform = ""; sahne.style.transformOrigin = ""; } });

  // ---------- masaüstü: fareyle hafif kayma ----------
  if (!azHareket) addEventListener("pointermove", (e) => {
    if (telefon || document.body.classList.contains("giriyor") || document.body.classList.contains("gezi") || sahne.dataset.kamera) return;
    sahne.style.transform = `translate(${(e.clientX / innerWidth - 0.5) * -14}px, ${(e.clientY / innerHeight - 0.5) * -8}px)`;
  });

  // ---------- telefon: kamera turu ----------
  const $ = (id) => document.getElementById(id);
  const noktalar = $("noktalar");
  SIRA.forEach((_, i) => { const n = document.createElement("i"); n.onclick = () => git(i); noktalar.appendChild(n); });
  function git(i, aninda) {
    sira = (i + SIRA.length) % SIRA.length;
    const k = SIRA[sira], b = BINA[k], vw = innerWidth, vh = innerHeight;
    const z = b.z, odakY = vh * 0.36;
    let tx = vw / 2 - (b.x / 100) * W * z, ty = odakY - (b.y / 100) * H * z;
    tx = Math.min(0, Math.max(vw - W * z, tx)); ty = Math.min(0, Math.max(vh - H * z, ty));
    sahne.style.transition = aninda ? "none" : "";
    sahne.style.transform = `translate(${tx}px, ${ty}px) scale(${z})`;
    sahne.style.setProperty("--z", z);
    document.querySelectorAll(".tabela").forEach((t) => t.classList.toggle("secili", t.dataset.b === k));
    $("turSira").textContent = `${sira + 1} / ${SIRA.length}`;
    [...noktalar.children].forEach((n, j) => n.classList.toggle("acik", j === sira));
    const kart = $("tur");
    kart.classList.remove("degis"); void kart.offsetWidth; kart.classList.add("degis");
    $("turBaslik").textContent = b.ad; $("turAlt").textContent = b.alt; $("turSoz").textContent = b.soz;
    const d = $("turDugme"); d.textContent = b.dugme; d.href = k === "genel" ? "#" : "#" + k;
    d.onclick = k === "genel" ? (e) => { e.preventDefault(); git(1); } : null;
  }
  $("ileri").onclick = () => git(sira + 1);
  $("geri").onclick = () => git(sira - 1);
  let bx0 = null;
  addEventListener("pointerdown", (e) => { if (telefon && !e.target.closest(".tur")) bx0 = e.clientX; });
  addEventListener("pointerup", (e) => {
    if (bx0 === null) return; const dx = e.clientX - bx0; bx0 = null;
    if (Math.abs(dx) > 40) git(sira + (dx < 0 ? 1 : -1));
  });

  addEventListener("resize", yerlestir);
  yerlestir();

  window.Tur = { git };
})();
