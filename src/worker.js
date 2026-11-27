// Cloudflare Worker for hvorgarpengene.olemart.in
//  - /data/*        → nyaste datasett frå D1 (oppdatert av cron), elles statiske filer
//  - /k/<kodar>     → sida med delingsmeta (og:title, og:image) for valde kommunar
//  - /api/status    → når data sist vart oppdatert
//  - cron (veke)    → hentar KOSTRA frå SSB og lagrar i D1
import { buildKjerne, buildHist } from "../pipeline/ssb.mjs";
import { assemble } from "../pipeline/assemble.mjs";

const SITE = "https://hvorgarpengene.olemart.in";

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const p = url.pathname;

    if (p.startsWith("/data/") && p.endsWith(".json") && req.method === "GET") {
      const key = p.slice(6);
      try {
        const row = await env.DB.prepare("SELECT json, updated FROM datasets WHERE key = ?").bind(key).first();
        if (row) return new Response(row.json, { headers: { "content-type": "application/json; charset=utf-8", "cache-control": "public, max-age=3600", "x-data-updated": row.updated } });
      } catch (e) { /* fell tilbake på statiske filer */ }
      return env.ASSETS.fetch(req);
    }

    if (p === "/api/status") {
      const rows = await env.DB.prepare("SELECT key, updated FROM runs ORDER BY id DESC LIMIT 5").all().catch(() => ({ results: [] }));
      return Response.json({ siste: rows.results });
    }

    const m = p.match(/^\/k\/([0-9-]{4,14})\/?$/);
    if (m) return sharepage(m[1], env, url);

    return env.ASSETS.fetch(req);
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(oppdater(env));
  }
};

// ---------- delingsside ----------
async function sharepage(codes, env, url) {
  const ks = codes.split("-").filter(k => /^\d{4}$/.test(k)).slice(0, 3);
  const page = await env.ASSETS.fetch(new Request(new URL("/index.html", url)));
  if (!ks.length) return page;
  const data = await (await env.ASSETS.fetch(new Request(new URL("/data/kommunar.json", url)))).json();
  const rows = ks.map(k => data.rader.find(r => r.k === k)).filter(Boolean);
  if (!rows.length) return page;
  const nn = rows[0].mf === "nn";
  const namn = rows.map(r => r.n.split(" - ")[0]);
  const liste = namn.length > 1 ? namn.slice(0, -1).join(", ") + (nn ? " og " : " og ") + namn.at(-1) : namn[0];
  const title = (nn ? "Kvar går pengane i " : "Hvor går pengene i ") + liste + "?";
  const r = rows[0];
  const desc = nn
    ? `${namn[0]} brukte ${Math.round(r.tot_ut / 1000 * 10) / 10} mrd. kr i 2025. Sjå kva pengane går til, og samanlikn med andre kommunar.`
    : `${namn[0]} brukte ${Math.round(r.tot_ut / 1000 * 10) / 10} mrd. kr i 2025. Se hva pengene går til, og sammenlign med andre kommuner.`;
  const img = `${SITE}/og/${ks[0]}.jpg`;
  const set = (sel, attr, v) => ({ element(e) { e.setAttribute(attr, v); } });
  return new HTMLRewriter()
    .on('meta[property="og:title"]', set(0, "content", title))
    .on('meta[property="og:description"]', set(0, "content", desc))
    .on('meta[name="description"]', set(0, "content", desc))
    .on('meta[property="og:image"]', set(0, "content", img))
    .on("title", { element(e) { e.setInnerContent(title); } })
    .on("html", { element(e) { e.setAttribute("lang", nn ? "nn" : "nb"); } })
    .on("head", { element(e) { e.append(`<meta property="og:url" content="${SITE}/k/${ks.join("-")}"><base href="/">`, { html: true }); } })
    .transform(page);
}

// ---------- vekentleg oppdatering ----------
async function oppdater(env) {
  const started = new Date().toISOString();
  try {
    const maalform = await (await env.ASSETS.fetch("https://assets.local/data/maalform.json")).json();
    const kjerne = assemble(await buildKjerne(), maalform);
    const stmts = [put(env, "kommunar.json", kjerne)];
    const hist = await buildHist();
    const gyldige = new Set(kjerne.rader.map(r => r.k));
    for (const [k, v] of Object.entries(hist)) if (gyldige.has(k)) stmts.push(put(env, `hist/${k}.json`, v));
    for (let i = 0; i < stmts.length; i += 50) await env.DB.batch(stmts.slice(i, i + 50));
    await env.DB.prepare("INSERT INTO runs (key, updated, ok, msg) VALUES (?, ?, 1, ?)").bind("ssb", started, `${kjerne.rader.length} rader, ${stmts.length} datasett`).run();
  } catch (e) {
    await env.DB.prepare("INSERT INTO runs (key, updated, ok, msg) VALUES (?, ?, 0, ?)").bind("ssb", started, String(e && e.message || e).slice(0, 500)).run();
    throw e;
  }
}
const put = (env, key, obj) => env.DB.prepare("INSERT INTO datasets (key, json, updated) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET json = excluded.json, updated = excluded.updated")
  .bind(key, JSON.stringify(obj), new Date().toISOString());
