// Her gece GitHub'ın sunucusunda çalışır (bilgisayar kapalıyken de): kanalın açık video akışını okur,
// Sinema'daki "perdede" ve "Kaçırdıysan" listesini veri/vizyon.json içine yazar. Akış okunamazsa dosyaya dokunmaz.
import fs from "node:fs";
const KANAL = "UCBewEnVlTQGadfNOJ1ok0Qg", DOSYA = "veri/vizyon.json";
const coz = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const kisa = (t) => t.replace(/\s*[|(].*$/, "").trim(), pomo = (t) => /pomodoro|benimle.*çalış/i.test(t);
let x = "";
try {
  const r = await fetch("https://www.youtube.com/feeds/videos.xml?channel_id=" + KANAL);
  if (!r.ok) throw new Error("durum " + r.status);
  x = await r.text();
} catch (e) { console.log("Akış okunamadı (" + e.message + "); dosya olduğu gibi kaldı."); process.exit(0); }
const v = [...x.matchAll(/<entry>[\s\S]*?<yt:videoId>([\w-]{11})<[\s\S]*?<title>([^<]+)</g)].map((e) => [e[1], coz(e[2])]).filter((e) => !/#shorts/i.test(e[1]));
if (v.length < 4) { console.log("Akışta yeterli uzun video yok (" + v.length + "); dosya olduğu gibi kaldı."); process.exit(0); }
const simdi = v.find((e) => !pomo(e[1])) || v[0];
const veri = { simdi: [simdi[0], kisa(simdi[1])], onceki: v.filter((e) => e !== simdi).slice(0, 3).map((e) => [e[0], kisa(e[1])]) };
const yeni = JSON.stringify(veri, null, 1) + "\n", eski = fs.existsSync(DOSYA) ? fs.readFileSync(DOSYA, "utf8") : "";
if (yeni === eski) { console.log("Değişiklik yok."); process.exit(0); }
fs.mkdirSync("veri", { recursive: true }); fs.writeFileSync(DOSYA, yeni); console.log("Yenilendi:\n" + yeni);
