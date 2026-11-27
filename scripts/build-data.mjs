// Byggjer alle datafiler i public/data frå SSB.
// Køyr:  NODE_USE_ENV_PROXY=1 node scripts/build-data.mjs   (proxy-flagget trengst berre bak proxy)
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { buildKjerne, buildHist, buildPrognose, buildFylke } from "../pipeline/ssb.mjs";
import { assemble } from "../pipeline/assemble.mjs";
import { STAT } from "../pipeline/static.mjs";

const OUT = new URL("../public/data/", import.meta.url);
const log = m => console.log("·", m);
const save = (name, obj) => writeFile(new URL(name, OUT), JSON.stringify(obj));

await mkdir(new URL("hist/", OUT), { recursive: true });
const maalform = JSON.parse(await readFile(new URL("maalform.json", OUT), "utf8"));

const kjerne = assemble(await buildKjerne(log), maalform);
await save("kommunar.json", kjerne);
console.log("kommunar.json:", kjerne.rader.length, "rader");

const hist = await buildHist(log);
const gyldige = new Set(kjerne.rader.map(r => r.k));
for (const [k, v] of Object.entries(hist)) if (gyldige.has(k)) await save(`hist/${k}.json`, v);
console.log("hist:", Object.keys(hist).length, "filer");

await save("prognose.json", await buildPrognose(log));
await save("fylke.json", await buildFylke(log));
await save("stat.json", STAT);
console.log("ferdig");
