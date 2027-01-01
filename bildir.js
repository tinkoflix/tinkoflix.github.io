// Hata ve öneri penceresi. Tek dosya; site ve oyun aynısını kullanır (kopya: bildir_kopyala.cjs).
// Giden: tür, yazılan metin, sayfa yolu, tarayıcı adı, ekran ölçüsü. Ad, e-posta, çerez, kimlik yok. Kural değişirse pencerenin notu ve gizlilik.html de değişir.
(function () {
  "use strict";
  // Mesaj ucu. Boş metinse simge hiç çıkmaz. Yerel denemede window.TINKO_BILDIR_UC ile verilir.
  const UC = window.TINKO_BILDIR_UC ?? "https://tinko-bildir.pages.dev/gonder";
  const OYUN = !!window.TQ, EN_COK = 600, EN_AZ = 5, GUNLUK = 5;
  const YAZI = {
    tr: { ac: "Hata ya da öneri bildir", b: "Bize yaz", hata: "Hata", oneri: "Öneri", yHata: "Ne yaparken oldu? Ekranda ne gördün?", yOneri: "Ne olsa daha güzel olur?", not: "Adını, okulunu, telefonunu yazma.", giden: "Mesajla birlikte yalnız şunlar gider: bulunduğun yer ({s}), tarayıcın ({t}) ve ekran ölçün ({e}).", gonder: "GÖNDER", gidiyor: "GİDİYOR…", kisa: "Biraz daha ayrıntı yazar mısın?", tamam: "Ulaştı, teşekkürler.", tamam2: "Bunları okuyup düzeltiyoruz. Cevap yazamıyoruz, çünkü kim olduğunu bilmiyoruz.", kapat: "KAPAT", sorun: "Gönderilemedi. Yazdığın burada duruyor, biraz sonra tekrar dene.", dolu: "Bugünlük bu kadar mesaj alabiliyoruz. Yarın yine yazabilirsin.", x: "Kapat" },
    en: { ac: "Report a bug or an idea", b: "Write to us", hata: "Bug", oneri: "Idea", yHata: "What were you doing? What did you see?", yOneri: "What would make it better?", not: "Please leave out your name, school and phone.", giden: "Only these go with your message: where you are ({s}), your browser ({t}) and screen size ({e}).", gonder: "SEND", gidiyor: "SENDING…", kisa: "Could you add a little more detail?", tamam: "Got it, thank you.", tamam2: "We read these and fix things. We can't reply, because we don't know who you are.", kapat: "CLOSE", sorun: "It didn't go through. Your text is still here, try again in a bit.", dolu: "That's all the messages we can take today. You can write again tomorrow.", x: "Close" },
  };
  const dil = () => (OYUN && TQ.dil && TQ.dil() === "en" ? "en" : "tr"), y = (k) => YAZI[dil()][k];

  // uğur böceği, 11×11 piksel
  const B = ["..w.....w..", "...w...w...", "...wwwww...", "...wkwkw...", "..rrrkrrr..", "wrrrrkrrrrw", ".rkkrkrkkr.", "wrkkrkrkkrw", ".rrrrkrrrr.", "wrrkrkrkrrw", "..rrrkrrr.."], R = { w: "#ffffff", r: "#F21817", k: "#1b1035" };
  const SIMGE = '<svg viewBox="0 0 11 11" shape-rendering="crispEdges" aria-hidden="true">' + B.map((s, j) => [...s].map((c, i) => (R[c] ? `<path fill="${R[c]}" d="M${i} ${j}h1v1h-1z"/>` : "")).join("")).join("") + "</svg>";

  // tarayıcının yalnız adı ve sürümü; ham kimlik satırı gitmez
  const tarayici = () => {
    const u = navigator.userAgent, e = [["Edg(?:A|iOS)?", "Edge"], ["OPR", "Opera"], ["SamsungBrowser", "Samsung"], ["(?:Firefox|FxiOS)", "Firefox"], ["(?:Chrome|CriOS)", "Chrome"], ["Version", "Safari"]];
    let a = "Tarayıcı"; for (const [k, ad] of e) { const m = u.match(new RegExp(k + "/(\\d+)")); if (m) { a = ad + " " + m[1]; break; } }
    return a + " · " + (/iPhone|iPad/.test(u) ? "iOS" : /Android/.test(u) ? "Android" : /Windows/.test(u) ? "Windows" : /Mac OS/.test(u) ? "Mac" : /Linux|CrOS/.test(u) ? "Linux" : "başka");
  };
  const sayfa = () => (OYUN ? "oyun" + (TQ.oyun && TQ.oyun.M ? "/" + TQ.oyun.M.ekran : "") : (location.pathname.replace(/^.*\/(?=[^/]*$)/, "/").replace(/\.html$/, "").replace(/^\/(index)?$/, document.documentElement.classList.contains("yuruyor") ? "kasaba" : "ana sayfa") + location.hash)).slice(0, 80);
  const ekran = () => innerWidth + "×" + innerHeight;

  const CSS = `
.bld{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(20,12,36,.74);cursor:auto;font-family:Nunito,"Jersey10",system-ui,sans-serif}
.bld[hidden],.bld [hidden]{display:none!important}
.bld *{box-sizing:border-box}
.bld-k{position:relative;width:min(470px,100%);max-height:calc(100vh - 28px);max-height:calc(100dvh - 28px);overflow:auto;background:#fbe2b6;color:#1b1035;border:4px solid #1b1035;box-shadow:10px 10px 0 rgba(0,0,0,.45);padding:22px 24px 22px;outline:0;text-align:left;line-height:1.4;-webkit-font-smoothing:auto}
.bld .bld-k:focus{outline:0!important}
.bld-k h2{font:400 42px/.9 Jersey,"Jersey10",monospace;margin:0 50px 16px 0;color:#1b1035}
.bld-x{position:absolute;right:6px;top:6px;width:48px;height:48px;border:0;background:none;color:#1b1035;font:400 42px/1 Jersey,"Jersey10",monospace;cursor:pointer}
.bld-x:hover{color:#F21817}
.bld-t{display:grid;grid-template-columns:1fr 1fr;gap:10px;border:0;padding:0;margin:0 0 12px}
.bld-t button,.bld-g{min-height:48px;border:3px solid #1b1035;background:#fffdf6;color:#1b1035;font:400 25px/1 Jersey,"Jersey10",monospace;letter-spacing:.05em;cursor:pointer;padding:4px 12px}
.bld-t button[aria-pressed=true]{background:#1b1035;color:#fff}
.bld textarea{display:block;width:100%;height:124px;resize:none;border:3px solid #1b1035;border-radius:0;background:#fffdf6;color:#1b1035;padding:11px 12px;font:600 17px/1.4 Nunito,system-ui,sans-serif;user-select:text;-webkit-user-select:text}
.bld textarea::placeholder{color:#1b1035;opacity:.58}
.bld button:focus-visible,.bld textarea:focus-visible{outline:3px solid #F21817;outline-offset:2px}
.bld p{margin:10px 0 0;font:600 15px/1.4 Nunito,system-ui,sans-serif;color:#1b1035}
.bld p b{font-weight:800}
.bld-h{color:#b00e0d!important;font-weight:800!important}
.bld-g{display:block;width:100%;margin-top:16px;background:#F21817;color:#fff;font-size:28px;min-height:54px;box-shadow:0 5px 0 #1b1035}
.bld-g:hover{background:#ff3a32}.bld-g:active{translate:0 3px;box-shadow:0 2px 0 #1b1035}.bld-g[aria-disabled]{opacity:.65;cursor:default}
.bld-tuzak{position:absolute;left:-5000px;width:1px;height:1px;overflow:hidden}
.bug-dug{display:grid;place-items:center;border:0;background:none;cursor:pointer;padding:0}
.ust .bug-dug.sosyal svg{width:22px;height:22px;fill:none}.bug-dug:hover svg{translate:0 -2px}
.bug-dug.tel{display:none}
@media (max-width:760px),(max-width:1100px) and (orientation:portrait){.bug-dug.tel{display:grid;margin-left:auto;width:42px;height:42px;background:rgba(14,10,30,.72);clip-path:var(--kose)}.bug-dug.tel svg{width:25px;height:25px}}
@media (max-height:520px){.bld-k{padding:14px 18px}.bld-k h2{font-size:32px;margin-bottom:10px}.bld textarea{height:84px}}`;

  let P = null, tur = "hata", acilis = 0, once = null, mesgul = false;
  const q = (s) => P.querySelector(s);
  const hak = (yaz) => { const g = new Date().toISOString().slice(0, 10); let n = 0; try { const k = JSON.parse(localStorage.getItem("tinko-bildir") || "{}"); n = k.g === g ? k.n : 0; if (yaz) localStorage.setItem("tinko-bildir", JSON.stringify({ g, n: n + 1 })); } catch (e) {} return GUNLUK - n; };
  const uyar = (t) => { const h = q(".bld-h"); h.textContent = t || ""; h.hidden = !t; };
  const turSec = (t) => { tur = t; P.querySelectorAll("[data-tur]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.tur === t)); q("textarea").placeholder = y(t === "hata" ? "yHata" : "yOneri"); };

  function kur() {
    P = document.createElement("div"); P.className = "bld"; P.hidden = true;
    P.innerHTML = `<div class="bld-k" role="dialog" aria-modal="true" aria-labelledby="bld-b" tabindex="-1"><button class="bld-x" type="button">×</button><h2 id="bld-b"></h2><form novalidate><div class="bld-t"><button type="button" data-tur="hata"></button><button type="button" data-tur="oneri"></button></div><textarea maxlength="${EN_COK}" aria-labelledby="bld-b" enterkeyhint="enter"></textarea><label class="bld-tuzak" aria-hidden="true">Web<input name="web" tabindex="-1" autocomplete="off"></label><p><b data-not></b> <span data-giden></span></p><p class="bld-h" role="alert" hidden></p><button class="bld-g" type="submit"></button></form><div class="bld-son" hidden><p data-tamam2></p><button class="bld-g" type="button" data-bitir></button></div></div>`;
    document.body.appendChild(P);
    // arkadaki oyun bu penceredeki tıklama ve tuşları görmez (keyup geçer: basılı kalmış yön tuşu bırakılabilsin)
    P.addEventListener("click", (e) => {
      e.stopPropagation(); if (performance.now() - acilis < 450) { e.preventDefault(); return; }
      const t = e.target.closest("[data-tur]"); if (t) { turSec(t.dataset.tur); uyar(""); return q("textarea").focus(); }
      if (e.target === P || e.target.closest(".bld-x,[data-bitir]")) kapat();
    });
    P.addEventListener("keydown", (e) => {
      e.stopPropagation(); if (e.key === "Escape") { e.preventDefault(); return kapat(); }
      if (e.key !== "Tab") return;
      const L = [...P.querySelectorAll("button,textarea")].filter((x) => x.offsetParent && !x.disabled), i = L.indexOf(document.activeElement);
      if (e.shiftKey ? i <= 0 : i === L.length - 1) { e.preventDefault(); L[e.shiftKey ? L.length - 1 : 0].focus(); }
    });
    for (const a of ["pointerdown", "touchstart", "touchend", "wheel"]) P.addEventListener(a, (e) => e.stopPropagation(), { passive: true });
    q("textarea").addEventListener("input", () => uyar(""));
    q("form").addEventListener("submit", gonder);
  }
  function ac() {
    if (!P) kur(); once = document.activeElement; acilis = performance.now();
    q(".bld-x").setAttribute("aria-label", y("x")); q("[data-tur=hata]").textContent = y("hata"); q("[data-tur=oneri]").textContent = y("oneri");
    q("h2").textContent = y("b"); q("[data-not]").textContent = y("not"); q("[data-giden]").textContent = y("giden").replace("{s}", sayfa()).replace("{t}", tarayici()).replace("{e}", ekran());
    q("form .bld-g").textContent = y("gonder"); q("[data-tamam2]").textContent = y("tamam2"); q("[data-bitir]").textContent = y("kapat");
    q("form").hidden = false; q(".bld-son").hidden = true; turSec(tur); uyar(""); P.hidden = false;
    // telefonda klavye kendiliğinden açılmasın, önce pencere görünsün
    (matchMedia("(pointer:coarse)").matches ? q(".bld-k") : q("textarea")).focus({ preventScroll: true });
  }
  function kapat() { P.hidden = true; const o = once && once.isConnected ? once : null; if (document.activeElement && P.contains(document.activeElement)) document.activeElement.blur(); if (o && o.matches && o.matches(":focus-visible")) o.focus(); }
  async function gonder(e) {
    e.preventDefault(); if (mesgul) return;
    const a = q("textarea"), metin = a.value.trim(); if (metin.length < EN_AZ) { uyar(y("kisa")); return a.focus(); }
    if (hak() <= 0) return uyar(y("dolu"));
    const d = q("form .bld-g"); mesgul = true; d.setAttribute("aria-disabled", "true"); d.textContent = y("gidiyor"); uyar("");
    const k = new AbortController(), z = setTimeout(() => k.abort(), 12000); let durum = 0;
    try { durum = (await fetch(UC, { method: "POST", mode: "cors", credentials: "omit", referrerPolicy: "no-referrer", signal: k.signal, headers: { "Content-Type": "text/plain;charset=UTF-8" }, body: JSON.stringify({ tur, metin, sayfa: sayfa(), tarayici: tarayici(), ekran: ekran(), sure: Math.round((performance.now() - acilis) / 1000), web: q("[name=web]").value }) })).status; } catch (h) {}
    clearTimeout(z); mesgul = false; d.removeAttribute("aria-disabled"); d.textContent = y("gonder");
    if (durum === 200) { hak(true); a.value = ""; q("h2").textContent = y("tamam"); q("form").hidden = true; q(".bld-son").hidden = false; if (!P.hidden) q("[data-bitir]").focus(); return; }
    uyar(y(durum === 429 ? "dolu" : "sorun")); if (!P.hidden && !P.contains(document.activeElement)) q(".bld-k").focus();
  }

  const dugme = (sinif) => (UC ? `<button type="button" class="bug-dug ${sinif || ""}" data-bildir aria-label="${y("ac")}" title="${y("ac")}">${SIMGE}</button>` : "");
  window.TinkoBildir = { dugme, ac, acik: () => !!P && !P.hidden };
  if (!UC) return;
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest("[data-bildir]"); if (!b) return; e.preventDefault(); e.stopPropagation(); document.documentElement.classList.remove("menu-acik"); ac(); }, true);
  if (!OYUN) { const a = document.querySelector(".ust [data-ayarac].sosyal"), u = document.querySelector(".ust"); if (a) a.insertAdjacentHTML("afterend", dugme("sosyal")); if (u) u.insertAdjacentHTML("beforeend", dugme("tel")); }
})();
