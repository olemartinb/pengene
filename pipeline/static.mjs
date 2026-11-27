// Data som ikkje kjem frå SSB-API-et og må oppdaterast for hand.

// ROBEK: Kommuneradar (registergrunnlag frå KDD). regjeringen.no blokkerer automatiske oppslag.
export const ROBEK = {
  dato: "2026-08-27",
  kjelde: "Kommuneradar (registergrunnlag frå Kommunal- og distriktsdepartementet)",
  kommunar: ["1514","1515","1517","1520","1560","1566","1822","1837","1840","1851","1865","1867","1871","1874","3322","3334","3416","3417","3418","3443","4014","4020","4213","4214","4613","5022","5025","5026","5043","5501","5540","5605","5607","5610","5626"]
};

// Målvedtak: Språkrådet, «Språkvedtak» (sprakradet.no/spraklova/norsk-sprak/sprakvedtak/)
// Ligg i public/data/maalform.json (kommunenummer → nn/nb/n). Oppdater for hand ved nye vedtak.

// Statsbudsjettet 2026, millionar kr. v=1 er verifisert mot regjeringen.no.
export const STAT = {
  aar: 2026, folk: 5_627_330,
  inn: [["st_skatt", 1_540_000], ["st_olje", 580_000], ["st_andre", 81_000]],
  ut: [["st_ft", [["st_alder", 330_000], ["st_ufor", 130_000], ["st_syk", 74_900, 1], ["st_aap", 56_600, 1], ["st_helse", 47_900, 1], ["st_foreld", 31_400, 1], ["st_ftanna", 29_200]]],
    ["st_kom", [["st_ramme", 259_000, 1], ["st_oyre", 60_000]]],
    ["st_sjukehus", 235_000], ["st_forsvar", 112_000], ["st_utd", 95_000], ["st_samf", 95_000], ["st_justis", 55_000], ["st_bistand", 55_000],
    ["st_naer", 45_000], ["st_nav", 30_000], ["st_klima", 25_000], ["st_barn", 25_000], ["st_kultur", 20_000], ["st_anna", 390_000]]
};
