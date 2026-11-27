// Lagar delingsbilete (1200×630 PNG) for kvar kommune, staten og ei standardside → public/og/
// Køyr: node scripts/og.mjs   (krev Playwright med Chromium)
import { readFile, mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");

const root = new URL("../", import.meta.url);
const data = JSON.parse(await readFile(new URL("public/data/kommunar.json", root), "utf8"));
const font = async p => (await readFile(new URL("node_modules/@fontsource/" + p, root))).toString("base64");
const [fr, i4, i6] = await Promise.all([font("fraunces/files/fraunces-latin-600-normal.woff2"), font("inter/files/inter-latin-400-normal.woff2"), font("inter/files/inter-latin-600-normal.woff2")]);
await mkdir(new URL("public/og/", root), { recursive: true });

const PAL = ["#c0392b", "#2e86c1", "#16a085", "#117a65", "#a04000", "#d68910", "#8e44ad", "#1f618d"];
const SEK = { nb: [["Helse og omsorg", ["FGK9"]], ["Oppvekst", ["FGK8b", "FGK7", "FGK13"]], ["Teknisk og eiendom", ["FGK6a", "FGK14", "FGK5", "FGK3", "FGK17", "FGK4"]], ["Sosial og bolig", ["FGK12", "FGK16"]], ["Administrasjon", ["FGK1b", "FGK1a", "FGK1c"]], ["Kultur og kirke", ["FGK2", "FGK15"]]],
  nn: [["Helse og omsorg", ["FGK9"]], ["Oppvekst", ["FGK8b", "FGK7", "FGK13"]], ["Teknisk og eigedom", ["FGK6a", "FGK14", "FGK5", "FGK3", "FGK17", "FGK4"]], ["Sosial og bustad", ["FGK12", "FGK16"]], ["Administrasjon", ["FGK1b", "FGK1a", "FGK1c"]], ["Kultur og kyrkje", ["FGK2", "FGK15"]]] };
const nb = x => Math.round(x).toLocaleString("nb-NO").replace(/ /g, " ");

function html({ title, sub, parts, foot }) {
  const tot = parts.reduce((s, p) => s + p[1], 0);
  return `<!doctype html><meta charset="utf-8"><style>
  @font-face{font-family:F;src:url(data:font/woff2;base64,${fr})}@font-face{font-family:I;src:url(data:font/woff2;base64,${i4});font-weight:400}@font-face{font-family:I;src:url(data:font/woff2;base64,${i6});font-weight:600}
  body{margin:0;width:1200px;height:630px;background:#f6f7f9;color:#17202b;font-family:I;display:flex;flex-direction:column;justify-content:space-between;padding:64px 72px;box-sizing:border-box}
  h1{font-family:F;font-weight:600;font-size:76px;line-height:1.02;margin:0;letter-spacing:-.01em}
  .sub{font-size:30px;color:#5b6675;margin-top:18px}
  .bar{display:flex;height:44px;border-radius:10px;overflow:hidden}.bar span{display:block}
  .leg{display:flex;flex-wrap:wrap;gap:10px 28px;font-size:24px;margin-top:18px}.leg i{display:inline-block;width:16px;height:16px;border-radius:4px;margin-right:8px}
  .leg b{font-weight:600}
  .foot{display:flex;justify-content:space-between;font-size:22px;color:#5b6675}.foot b{color:#b4232c;font-weight:600}
  </style><div><h1>${title}</h1><div class="sub">${sub}</div></div>
  <div><div class="bar">${parts.map((p, i) => `<span style="width:${p[1] / tot * 100}%;background:${PAL[i]}"></span>`).join("")}</div>
  <div class="leg">${parts.slice(0, 4).map((p, i) => `<span><i style="background:${PAL[i]}"></i><b>${Math.round(p[1] / tot * 100)} kr</b> ${p[0].toLowerCase()}</span>`).join("")}</div></div>
  <div class="foot"><span><b>hvorgarpengene.olemart.in</b></span><span>${foot}</span></div>`;
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
async function shot(name, opts) { await page.setContent(html(opts)); await page.screenshot({ path: new URL(`public/og/${name}.jpg`, root).pathname, type: "jpeg", quality: 82 }); }

let n = 0;
for (const r of data.rader.filter(r => /^\d{4}$/.test(r.k))) {
  const l = r.mf === "nn" ? "nn" : "nb", namn = r.n.split(" - ")[0];
  const sek = SEK[l].map(([lab, fs]) => [lab, fs.reduce((s, f) => s + Math.max(0, r.u[f] || 0), 0)]);
  const brukt = sek.reduce((s, x) => s + x[1], 0);
  // same fordeling som «Kvar går 100 kroner?» på sida
  const parts = [...sek, [l === "nn" ? "Renter og avdrag" : "Renter og avdrag", Math.max(0, r.f)], [l === "nn" ? "Andre tenester" : "Andre tjenester", Math.max(0, r.tot_ut - brukt)]].sort((a, b) => b[1] - a[1]);
  await shot(r.k, {
    title: (l === "nn" ? "Kvar går pengane i " : "Hvor går pengene i ") + namn + "?",
    sub: l === "nn" ? `${nb(r.tot_ut * 1e6 / r.p)} kr per innbyggjar i 2025 · kvar 100-lapp fordelt slik:` : `${nb(r.tot_ut * 1e6 / r.p)} kr per innbygger i 2025 · hver 100-lapp fordelt slik:`,
    parts, foot: l === "nn" ? "Kjelde: SSB KOSTRA 2025" : "Kilde: SSB KOSTRA 2025"
  });
  n++;
}
const L = data.rader.find(r => r.k === "EAK");
await shot("default", { title: "Hvor går pengene?", sub: "Staten, fylket og alle 357 kommuner – hvor pengene kommer fra og hva de går til.",
  parts: SEK.nb.map(([lab, fs]) => [lab, fs.reduce((s, f) => s + Math.max(0, L.u[f] || 0), 0)]).sort((a, b) => b[1] - a[1]), foot: "Kilde: SSB KOSTRA 2025" });
await browser.close();
console.log("delingsbilete:", n + 1);
