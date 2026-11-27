# Hvor går pengene?

Oversikt over kvar pengane i Noreg kjem frå og går til – i statsbudsjettet, fylkeskommunane og alle 357 kommunar.
Live: <https://hvorgarpengene.olemart.in>

## Innhald

- Flytdiagram og liste over inntekter og utgifter, totalt eller per innbyggjar
- Samanlikning av opptil tre kommunar, mot landet eller KOSTRA-gruppa
- Økonomisk helse (driftsresultat, disposisjonsfond, gjeld) og ROBEK-status
- «Di skattekrone»: kor mykje av skatten din som går kvar (rekna ut i nettlesaren, ingenting vert lagra)
- «Kvar går 100 kroner?», rangering mot alle kommunar, utvikling 2015–2025
- Tenestedata, gebyr og eigedomsskatt, gjeld og investeringar, befolkningsprognose
- Bokmål og nynorsk: følgjer språkvedtaket til kommunen, eller valet til brukaren
- Delingslenker `/k/1577-1520` med eige førehandsbilete

## Struktur

| Mappe | Innhald |
|---|---|
| `public/` | Nettsida (`index.html`, `app.js`, `style.css`) og datafiler i `public/data/` |
| `src/index.body.html` | Kjelda for sideinnhaldet. `scripts/build-html.mjs` lagar `public/index.html` |
| `src/worker.js` | Cloudflare Worker: serverer data frå D1, delingssider og vekentleg oppdatering |
| `pipeline/` | Hentar og strukturerer SSB-data. Same kode køyrer lokalt og i Workeren |
| `scripts/` | Byggjeskript for data, HTML og delingsbilete |
| `schema.sql` | D1-tabellar |

## Data

| Kjelde | Kva |
|---|---|
| SSB KOSTRA 12362, 12364, 12134 | Utgifter per tenesteområde, inntekter, nøkkeltal |
| SSB 12285, 11996, 12293 | Gruppestorleik, legeårsverk, sjukeheim |
| SSB 12842, 14674 | Gebyr og eigedomsskatt |
| SSB 14288 | Befolkningsframskriving |
| SSB 12163, 12366 | Fylkeskommunane |
| SSB KLASS 1450 | KOSTRA-grupper |
| Språkrådet | Målvedtak (`public/data/maalform.json`) |
| Kommuneradar | ROBEK-lista (`pipeline/static.mjs`, oppdaterast for hand) |
| regjeringen.no | Statsbudsjettet (`pipeline/static.mjs`, delvis omtrentleg) |

Workeren hentar KOSTRA-tala på nytt kvar måndag og lagrar dei i D1. Sida brukar alltid nyaste versjon,
og fell tilbake på dei statiske filene om D1 er tom. Status: `/api/status`.

## Utvikling

```bash
npm install
NODE_USE_ENV_PROXY=1 node scripts/build-data.mjs   # hent data frå SSB (proxy-flagget berre bak proxy)
node scripts/build-html.mjs                        # lag public/index.html
node scripts/og.mjs                                # lag delingsbilete (krev Playwright)
npx wrangler dev                                   # køyr lokalt
npx wrangler deploy                                # publiser
```

Første gong: `npx wrangler d1 execute hvorgarpengene --remote --file=schema.sql`.
