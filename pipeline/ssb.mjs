// Hentar og strukturerer data frå SSB (PxWebApi v0 og KLASS).
// Køyrer både i Node (scripts/build-data.mjs) og i Cloudflare Worker (cron).
// Berre `fetch` vert brukt, ingen Node-spesifikke API.

const API = "https://data.ssb.no/api/v0/no/table/";
const KLASS = "https://data.ssb.no/api/klass/v1/";

export const AAR = "2025";                 // rekneskapsår for KOSTRA-tal
export const HIST_FRAA = 2015;             // første år i tidsserien
export const GEBYR_AAR = "2026";           // gebyr og eigedomsskatt gjeld budsjettåret
export const PROGNOSE_AAR = ["2025", "2030", "2035", "2040", "2050"];

export const FGK = ["FGK12","FGK13","FGK14","FGK15","FGK16","FGK17","FGK1a","FGK1b","FGK1c","FGK2","FGK3","FGK4","FGK5","FGK6a","FGK7","FGK8b","FGK9"];
export const FGF = ["FGF1a","FGF1b","FGF1c","FGF2","FGF3","FGF4","FGF5","FGF6a","FGF7","FGF8"];
const INN = ["AG12","A800","A810","AG10","AGD16","AD729","AGD62"];
const FIN = ["AGD13","AGD9","AGD23","AGD97","AGD21","KG32","KG31","AGI1"];
const OEK = { KOSAGD230000: "dr", KOSKG320000: "gj", KOSKG210000: "fond" };

// ---------- hjelparar ----------
async function getJSON(url, body, tries = 3) {
  for (let i = 0; ; i++) {
    const res = await fetch(url, body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {});
    if (res.ok) return res.json();
    if (i >= tries - 1 || ![429, 500, 502, 503].includes(res.status)) throw new Error(`${url} → HTTP ${res.status}`);
    await new Promise(r => setTimeout(r, 2000 * (i + 1)));
  }
}
const q = (code, values, filter = "item") => ({ code, selection: { filter, values } });

/** Spør ein tabell og returner ein oppslagsfunksjon get({dim: verdi}) + kategoriar. */
export async function px(table, query) {
  const d = await getJSON(API + table + "/", { query, response: { format: "json-stat2" } });
  const ids = d.id, size = d.size;
  const cat = Object.fromEntries(ids.map(k => [k, d.dimension[k].category.index]));
  const labels = Object.fromEntries(ids.map(k => [k, d.dimension[k].category.label]));
  const mult = []; let m = 1;
  for (let i = ids.length - 1; i >= 0; i--) { mult[i] = m; m *= size[i]; }
  const get = (sel) => {
    let i = 0;
    for (let j = 0; j < ids.length; j++) {
      const k = ids[j]; const v = sel[k] ?? Object.keys(cat[k])[0];
      const pos = cat[k][v]; if (pos === undefined) return null;
      i += pos * mult[j];
    }
    return d.value[i];
  };
  return { get, cat, labels, updated: d.updated };
}
const r1 = (x, d = 1) => x == null ? null : Math.round(x * 10 ** d) / 10 ** d;
const isKommune = k => /^\d{4}$/.test(k) && k !== "2111";
const isGroup = k => /^EKG\d\d$/.test(k);

// ---------- KOSTRA-kjerne (det som endrar seg kvart år) ----------
export async function buildKjerne(log = () => {}) {
  log("12362 utgifter");
  const u = await px("12362", [q("KOKkommuneregion0000", ["*"], "all"), q("KOKfunksjon0000", FGK), q("KOKart0000", ["AGD10", "AGI5"]), q("ContentsCode", ["KOSbelop0000", "KOSbelopinnbygge0000"]), q("Tid", [AAR])]);
  log("12364 inntekter");
  const f = await px("12364", [q("KOKkommuneregion0000", ["*"], "all"), q("KOKartkap0000", [...INN, ...FIN]), q("Tid", [AAR])]);
  log("12134 nøkkeltal");
  const years = Array.from({ length: +AAR - 2021 + 1 }, (_, i) => String(2021 + i));
  const o = await px("12134", [q("KOKkommuneregion0000", ["*"], "all"), q("ContentsCode", Object.keys(OEK)), q("Tid", years)]);
  log("KLASS kostra-grupper");
  const grupper = await kostraGrupper();
  log("tenester, gebyr, eigedomsskatt");
  const ten = await tenester();

  const regioner = Object.keys(u.cat.KOKkommuneregion0000).filter(k => isKommune(k) || isGroup(k) || k === "EAK");
  const rader = [];
  for (const k of regioner) {
    const g = (fn, art, c) => u.get({ KOKkommuneregion0000: k, KOKfunksjon0000: fn, KOKart0000: art, ContentsCode: c, Tid: AAR });
    const b = g("FGK9", "AGD10", "KOSbelop0000"), pi = g("FGK9", "AGD10", "KOSbelopinnbygge0000");
    const fi = a => f.get({ KOKkommuneregion0000: k, KOKartkap0000: a, Tid: AAR });
    if (!b || !pi || !fi("AGD13")) continue;
    const p = Math.round(b * 1000 / pi);
    const mill = x => r1((x || 0) / 1000);
    const row = {
      k, n: k === "EAK" ? "Landet" : u.labels.KOKkommuneregion0000[k], p,
      i: Object.fromEntries(INN.map(a => [a, mill(fi(a))])),
      u: Object.fromEntries(FGK.map(fn => [fn, mill(g(fn, "AGD10", "KOSbelop0000"))])),
      f: mill((fi("AGD97") || 0) + (fi("AGD21") || 0)),
      tot_ut: mill(fi("AGD9")),
      o: Object.fromEntries(Object.entries(OEK).map(([c, key]) => [key, years.map(t => o.get({ KOKkommuneregion0000: k, ContentsCode: c, Tid: t }))])),
      x: {
        gjeld: mill(fi("KG32")), nettoLaan: mill(fi("KG31")), inv: mill(fi("AGI1")),
        invU: Object.fromEntries(FGK.map(fn => [fn, mill(g(fn, "AGI5", "KOSbelop0000"))]))
      }
    };
    if (isKommune(k)) row.g = grupper.map[k] || null;
    const t = ten.get(k); if (t) Object.assign(row.x, t);
    rader.push(row);
  }
  return {
    aar: +AAR, oekAar: years, henta: new Date().toISOString().slice(0, 10),
    oppdatert: { "12362": u.updated, "12364": f.updated, "12134": o.updated, ...ten.updated },
    grupper: grupper.namn, rader
  };
}

export async function kostraGrupper() {
  const v = await getJSON(KLASS + "versions/1450");
  const namn = Object.fromEntries(v.classificationItems.map(x => [x.code, (x.notes || "").trim()]));
  const ct = v.correspondenceTables.filter(c => /Kommuneinndeling \d{4}/.test(c.name))
    .sort((a, b) => b.name.localeCompare(a.name))[0];
  const m = await getJSON(ct._links.self.href);
  const map = Object.fromEntries(m.correspondenceMaps.map(x => [x.targetCode, x.sourceCode]));
  return { namn, map };
}

async function tenester() {
  const out = new Map(), updated = {};
  const put = (k, key, v) => { if (v == null) return; if (!out.has(k)) out.set(k, {}); out.get(k)[key] = v; };
  const all = q("KOKkommuneregion0000", ["*"], "all");

  const gs = await px("12285", [all, q("KOKtrinn0000", ["0"]), q("ContentsCode", ["KOSgrstr20000"]), q("Tid", [AAR])]);
  const lg = await px("11996", [q("KOKavtaleform0000", ["sum"]), q("KOKfunksjon0000", ["FGK10"]), all, q("ContentsCode", ["KOSlegeprtitus0000"]), q("Tid", [AAR])]);
  const om = await px("12293", [all, q("ContentsCode", ["KOSlangtid80aaro0001", "KOSKBDUplass0000"]), q("Tid", [AAR])]);
  const gb = await px("12842", [all, q("ContentsCode", ["KOSaarsgebyrvann0000", "KOSaarsgebyravlo0000", "KOSaarsgebyravfa0000", "KOSfeiingtilsyn0000"]), q("Tid", [GEBYR_AAR])]);
  const es = await px("14674", [all, q("ContentsCode", ["KOShareskatt0000", "KOSgjsnittskattb0000"]), q("Tid", [AAR])]).catch(() => null);
  Object.assign(updated, { "12285": gs.updated, "11996": lg.updated, "12293": om.updated, "12842": gb.updated, ...(es ? { "14674": es.updated } : {}) });

  for (const k of Object.keys(gs.cat.KOKkommuneregion0000)) {
    const R = { KOKkommuneregion0000: k };
    put(k, "grp", r1(gs.get({ ...R, Tid: AAR })));
    put(k, "lege", r1(lg.get({ ...R, Tid: AAR })));
    put(k, "sjh80", r1(om.get({ ...R, ContentsCode: "KOSlangtid80aaro0001" })));
    put(k, "plass", om.get({ ...R, ContentsCode: "KOSKBDUplass0000" }));
    const gv = ["KOSaarsgebyrvann0000", "KOSaarsgebyravlo0000", "KOSaarsgebyravfa0000", "KOSfeiingtilsyn0000"].map(c => gb.get({ ...R, ContentsCode: c }));
    if (gv.some(x => x != null)) put(k, "geb", gv);
    if (es) {
      // gjennomsnittleg årleg eigedomsskatt per bustad (enebolig-talet manglar for dei fleste kommunane)
      const har = es.get({ ...R, ContentsCode: "KOShareskatt0000", Tid: AAR });
      const sum = es.get({ ...R, ContentsCode: "KOSgjsnittskattb0000", Tid: AAR });
      if (har != null || sum != null) put(k, "esk", har === 0 ? 0 : sum);
    }
  }
  return { get: k => out.get(k), updated };
}

// ---------- Tidsserie 2015–AAR (kr per innbyggjar) ----------
export async function buildHist(log = () => {}) {
  const years = Array.from({ length: +AAR - HIST_FRAA + 1 }, (_, i) => String(HIST_FRAA + i));
  log("12362 tidsserie");
  const u = await px("12362", [q("KOKkommuneregion0000", ["*"], "all"), q("KOKfunksjon0000", FGK), q("KOKart0000", ["AGD10"]), q("ContentsCode", ["KOSbelopinnbygge0000"]), q("Tid", years)]);
  log("12134 tidsserie");
  const o = await px("12134", [q("KOKkommuneregion0000", ["*"], "all"), q("ContentsCode", Object.keys(OEK)), q("Tid", years)]);
  const res = {};
  for (const k of Object.keys(u.cat.KOKkommuneregion0000)) {
    if (!(isKommune(k) || isGroup(k) || k === "EAK")) continue;
    const series = Object.fromEntries(FGK.map(fn => [fn, years.map(t => u.get({ KOKkommuneregion0000: k, KOKfunksjon0000: fn, Tid: t }))]));
    if (!series.FGK9.some(v => v)) continue;
    res[k] = { aar: years.map(Number), u: series,
      o: Object.fromEntries(Object.entries(OEK).map(([c, key]) => [key, years.map(t => o.get({ KOKkommuneregion0000: k, ContentsCode: c, Tid: t }))])) };
  }
  return res;
}

// ---------- Befolkningsprognose (SSB 14288, hovudalternativet) ----------
export const ALDERSGRUPPER = [[0, 5], [6, 15], [16, 66], [67, 79], [80, 120]];
export async function buildPrognose(log = () => {}) {
  log("14288 prognose");
  const meta = await getJSON(API + "14288/");
  const regs = meta.variables.find(v => v.code === "Region").values;
  const ages = meta.variables.find(v => v.code === "Alder").values;
  const years = PROGNOSE_AAR.filter(y => meta.variables.find(v => v.code === "Tid").values.includes(y));
  const d = await px("14288", [q("Region", regs), q("Kjonn", ["1", "2"]), q("Alder", ages), q("ContentsCode", ["Personer"]), q("Tid", years)]);
  const res = {};
  for (const r of regs) {
    if (!(isKommune(r) || r === "0")) continue;
    const per = {};
    for (const y of years) {
      per[y] = ALDERSGRUPPER.map(([a, b]) => ages.filter(x => +x.replace("+", "") >= a && +x.replace("+", "") <= b)
        .reduce((s, a) => s + (d.get({ Region: r, Kjonn: "1", Alder: a, Tid: y }) || 0) + (d.get({ Region: r, Kjonn: "2", Alder: a, Tid: y }) || 0), 0));
    }
    res[r === "0" ? "EAK" : r] = per;
  }
  return { aar: years, grupper: ALDERSGRUPPER, data: res, updated: d.updated };
}

// ---------- Fylkeskommunane ----------
const FY_INN = ["AG12", "A800"];
export async function buildFylke(log = () => {}) {
  log("12163 fylke utgifter");
  const u = await px("12163", [q("KOKfylkesregion0000", ["*"], "all"), q("KOKfunksjon0000", FGF), q("KOKart0000", ["AGD10"]), q("ContentsCode", ["KOSbelop0000", "KOSbelopinnbygge0000"]), q("Tid", [AAR])]);
  log("12366 fylke inntekter");
  const f = await px("12366", [q("KOKfylkesregion0000", ["*"], "all"), q("KOKartkap0000", ["AG12", "A800", "AGD13", "AGD9"]), q("ContentsCode", ["KOSbelop0000"]), q("Tid", [AAR])]);
  const rader = [];
  for (const k of Object.keys(u.cat.KOKfylkesregion0000)) {
    if (!(/^\d{2}00$/.test(k) && k !== "0300") && k !== "EAFK") continue;
    const g = (fn, c) => u.get({ KOKfylkesregion0000: k, KOKfunksjon0000: fn, ContentsCode: c });
    const b = g("FGF7", "KOSbelop0000"), pi = g("FGF7", "KOSbelopinnbygge0000");
    const fi = a => f.get({ KOKfylkesregion0000: k, KOKartkap0000: a });
    if (!b || !pi || !fi("AGD13")) continue;
    const mill = x => r1((x || 0) / 1000);
    const tot = fi("AGD13");
    rader.push({ k, n: k === "EAFK" ? "Landet" : u.labels.KOKfylkesregion0000[k].replace(/ fylkeskommune.*$/, "").split(" - ")[0],
      p: Math.round(b * 1000 / pi),
      i: { AG12: mill(fi("AG12")), A800: mill(fi("A800")), ANDRE: mill(tot - (fi("AG12") || 0) - (fi("A800") || 0)) },
      u: Object.fromEntries(FGF.map(fn => [fn, mill(g(fn, "KOSbelop0000"))])), tot_ut: mill(fi("AGD9")) });
  }
  return { aar: +AAR, updated: { "12163": u.updated, "12366": f.updated }, rader };
}
