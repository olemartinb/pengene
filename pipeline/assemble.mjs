import { ROBEK } from "./static.mjs";

/** Legg ROBEK-status og målform til kjernedatasettet. */
export function assemble(kjerne, maalform) {
  const robek = new Set(ROBEK.kommunar);
  for (const r of kjerne.rader) {
    if (robek.has(r.k)) r.robek = 1;
    if (maalform[r.k]) r.mf = maalform[r.k];
  }
  kjerne.robek = { dato: ROBEK.dato, kjelde: ROBEK.kjelde };
  kjerne.maalform = { kjelde: "Språkrådet: Språkvedtak", url: "https://sprakradet.no/spraklova/norsk-sprak/sprakvedtak/" };
  return kjerne;
}
