"use strict";
// Hvor går pengene? – all logikk køyrer i nettlesaren. Ingen tal brukaren skriv inn vert sendt eller lagra.

// =====================================================================
// Tekst (bokmål / nynorsk)
// =====================================================================
const L={
  title:["Hvor går pengene?","Kvar går pengane?"],
  lead:["Hvor pengene kommer fra, og hva de går til – i staten, fylket og kommunen din.","Kvar pengane kjem frå, og kva dei går til – i staten, fylket og kommunen din."],
  kom:["Kommuner","Kommunar"], fylke:["Fylke","Fylke"], stat:["Staten","Staten"],
  list:["Liste","Liste"], flow:["Flytdiagram","Flytdiagram"], tot:["Totalt","Totalt"], pp:["Per innbygger","Per innbyggjar"],
  ppShort:["per innb.","per innb."], innb:["innb.","innb."],
  add:["Legg til kommune …","Legg til kommune …"], max3:["Maks tre kommuner. Fjern én for å bytte.","Maks tre kommunar. Fjern éin for å byte."],
  notFound:["Fant ingen kommune med det navnet.","Fann ingen kommune med det namnet."], remove:["Fjern","Fjern"],
  share:["Kopier lenke","Kopier lenkje"], copied:["Lenken er kopiert","Lenkja er kopiert"], copyFail:["Kopier adressen fra adressefeltet","Kopier adressa frå adressefeltet"],
  emptyH:["Velg en kommune","Vel ein kommune"],
  emptyP:["Søk opp kommunen din i feltet over, eller start med en av disse. Du kan sammenligne opptil tre kommuner.","Søk opp kommunen din i feltet over, eller start med ein av desse. Du kan samanlikne opptil tre kommunar."],
  emptyStat:["Eller se statsbudsjettet","Eller sjå statsbudsjettet"],
  loading:["Laster data …","Lastar data …"], loadErr:["Klarte ikke å laste data. Prøv å laste siden på nytt.","Klarte ikkje å laste data. Prøv å laste sida på nytt."],
  income:["Inntekter","Inntekter"], spend:["Utgifter","Utgifter"], tapSector:["Trykk på en sektor for å se detaljene.","Trykk på ein sektor for å sjå detaljane."],
  swipe:["Sveip sidelengs for å se hele diagrammet.","Sveip sidelengs for å sjå heile diagrammet."],
  landet:["Landet","Landet"], gruppe:["KOSTRA-gruppe","KOSTRA-gruppe"], cmpWith:["Sammenlign med:","Samanlikn med:"],
  refLine:["svart strek = ","svart strek = "], perInnbSuffix:[" per innbygger"," per innbyggjar"],
  mainKom:["Inntekter og utgifter","Inntekter og utgifter"], mainFylke:["Fylkeskommunen","Fylkeskommunen"], mainStat:["Statsbudsjettet","Statsbudsjettet"],
  kpiIn:["Inntekter","Inntekter"], kpiUt:["Utgifter","Utgifter"],
  asofKom:["Regnskapsåret <b>2025</b> · SSB KOSTRA publisert <b>15.06.2026</b> · gebyrer <b>2026</b> · ROBEK per <b>27.08.2026</b>","Rekneskapsåret <b>2025</b> · SSB KOSTRA publisert <b>15.06.2026</b> · gebyr <b>2026</b> · ROBEK per <b>27.08.2026</b>"],
  asofFylke:["Regnskapsåret <b>2025</b> · SSB KOSTRA publisert <b>15.06.2026</b>","Rekneskapsåret <b>2025</b> · SSB KOSTRA publisert <b>15.06.2026</b>"],
  asofStat:["<b>Statsbudsjettet 2026</b> (vedtatt) · delvis omtrentlige tall","<b>Statsbudsjettet 2026</b> (vedteke) · delvis omtrentlege tal"],
  // helse
  health:["Økonomisk helse 2025","Økonomisk helse 2025"],
  robekYes:["På ROBEK-lista: budsjett og lån må godkjennes av staten","På ROBEK-lista: budsjett og lån må godkjennast av staten"], robekNo:["Ikke på ROBEK-lista","Ikkje på ROBEK-lista"],
  vGood:["Sunn","Sunn"], vWarn:["Under press","Under press"], vBad:["Krevende","Krevjande"], vRobek:["Under statlig kontroll","Under statleg kontroll"],
  dr:["Netto driftsresultat","Netto driftsresultat"], drTxt:["Anbefalt minst 2 % av inntektene","Tilrådd minst 2 % av inntektene"],
  fond:["Disposisjonsfond","Disposisjonsfond"], fondTxt:["Buffer: 10 % eller mer er godt","Buffer: 10 % eller meir er godt"],
  gj:["Langsiktig gjeld","Langsiktig gjeld"], gjTxt:["Over 100 % av inntektene er høyt","Over 100 % av inntektene er høgt"],
  drSeries:["Driftsresultat","Driftsresultat"],
  // 1 skatt
  skattH:["Din skattekrone","Di skattekrone"],
  skattLead:["Skriv inn årslønnen din og se omtrent hvor mye skatt du betaler, og hvor pengene går.","Skriv inn årsløna di og sjå omtrent kor mykje skatt du betaler, og kvar pengane går."],
  skattPriv:["Tallet du skriver inn blir ikke lagret eller sendt noe sted. Utregningen skjer bare i nettleseren din.","Talet du skriv inn blir ikkje lagra eller sendt nokon stad. Utrekninga skjer berre i nettlesaren din."],
  lonn:["Årslønn før skatt (kr)","Årsløn før skatt (kr)"], example:["Eksempel","Døme"],
  dinSkatt:["Du betaler omtrent","Du betaler omtrent"], iSkatt:["i skatt per år","i skatt per år"],
  tilKom:["til kommunen","til kommunen"], tilFylke:["til fylkeskommunen","til fylkeskommunen"], tilStat:["til staten (inkl. trygdeavgift)","til staten (inkl. trygdeavgift)"],
  dinKom:["Din del i","Din del i"], dinStat:["Din del til staten","Din del til staten"],
  skattNote:["Forenklet utregning med 2025-satser: bare lønnsinntekt, minstefradrag og personfradrag, uten andre fradrag. Kommunen og fylket får en fast del av skatten på alminnelig inntekt. Pengene til staten er fordelt etter statsbudsjettet.","Forenkla utrekning med 2025-satsar: berre lønsinntekt, minstefrådrag og personfrådrag, utan andre frådrag. Kommunen og fylket får ein fast del av skatten på alminneleg inntekt. Pengane til staten er fordelte etter statsbudsjettet."],
  // 2 100 kr
  h100:["Hvor går 100 kroner?","Kvar går 100 kroner?"],
  l100:["Av hver hundrelapp kommunen bruker, går så mye til hvert område.","Av kvar hundrelapp kommunen brukar, går så mykje til kvart område."],
  l100s:["Av hver hundrelapp i statsbudsjettet.","Av kvar hundrelapp i statsbudsjettet."], l100f:["Av hver hundrelapp fylkeskommunen bruker.","Av kvar hundrelapp fylkeskommunen brukar."],
  // 3/4 rangering
  hRank:["Hvor ligger kommunen?","Kvar ligg kommunen?"],
  lRank:["Alle 357 kommuner på én linje. Velg hva du vil sammenligne.","Alle 357 kommunane på éi linje. Vel kva du vil samanlikne."],
  rankOf:["av","av"], higherThan:["Høyere enn","Høgare enn"], ofKom:["av kommunene","av kommunane"], rank:["rang","rang"],
  // 5 historikk
  hHist:["Utvikling 2015–2025","Utvikling 2015–2025"],
  lHist:["Kroner per innbygger, ikke justert for prisvekst. Kommuner som er slått sammen har tall fra sammenslåingen.","Kroner per innbyggjar, ikkje justert for prisvekst. Kommunar som er slegne saman har tal frå samanslåinga."],
  hSum:["Alle tjenester","Alle tenester"],
  // 6 tenester
  hTen:["Hva får man for pengene?","Kva får ein for pengane?"],
  lTen:["Noen nøkkeltall om tjenestene. De sier noe om nivå, ikke om kvalitet.","Nokre nøkkeltal om tenestene. Dei seier noko om nivå, ikkje om kvalitet."],
  t_grp:["Elever per lærer i grunnskolen","Elevar per lærar i grunnskulen"], t_grpS:["Gruppestørrelse 2. Lavere = flere lærere","Gruppestorleik 2. Lågare = fleire lærarar"],
  t_lege:["Legeårsverk per 10 000 innbyggere","Legeårsverk per 10 000 innbyggjarar"], t_legeS:["Fastleger, legevakt, sykehjem m.m.","Fastlegar, legevakt, sjukeheim m.m."],
  t_sjh:["Andel 80 år+ på sykehjem (langtid)","Del 80 år+ på sjukeheim (langtid)"], t_sjhS:["Prosent av innbyggere 80 år og eldre","Prosent av innbyggjarar 80 år og eldre"],
  t_plass:["Kostnad per sykehjemsplass","Kostnad per sjukeheimsplass"], t_plassS:["Korrigerte brutto driftsutgifter per år","Korrigerte brutto driftsutgifter per år"],
  // 7 gebyr
  hGeb:["Hva betaler en bolig?","Kva betaler ein bustad?"],
  lGeb:["Kommunale gebyrer og eiendomsskatt for en standard bolig, 2026. Gebyrene er uten mva.","Kommunale gebyr og eigedomsskatt for ein standard bustad, 2026. Gebyra er utan mva."],
  g_vann:["Vann","Vatn"], g_avlop:["Avløp","Avløp"], g_avfall:["Avfall","Avfall"], g_feie:["Feiing og tilsyn","Feiing og tilsyn"],
  g_sum:["Sum gebyrer","Sum gebyr"], g_esk:["Eiendomsskatt, snitt per bolig (2025)","Eigedomsskatt, snitt per bustad (2025)"], g_tot:["Totalt per år","Totalt per år"],
  noEsk:["Ingen","Ingen"],
  // 8 gjeld
  hGjeld:["Gjeld og investeringer","Gjeld og investeringar"],
  lGjeld:["Hva kommunen skylder, og hva den bygde i 2025.","Kva kommunen skuldar, og kva han bygde i 2025."],
  gjeldInnb:["Langsiktig gjeld per innbygger","Langsiktig gjeld per innbyggjar"], nettoLaan:["Netto lånegjeld per innbygger","Netto lånegjeld per innbyggjar"],
  invInnb:["Investert i 2025 per innbygger","Investert i 2025 per innbyggjar"], invOmr:["Investeringer etter område (kr per innbygger)","Investeringar etter område (kr per innbyggjar)"],
  // 9 prognose
  hProg:["Befolkningen fremover","Folketalet framover"],
  lProg:["SSBs hovedalternativ (2024-framskrivingen). Flere eldre gir mer press på helse og omsorg.","SSB sitt hovudalternativ (2024-framskrivinga). Fleire eldre gir meir press på helse og omsorg."],
  a0:["0–5 år","0–5 år"], a1:["6–15 år","6–15 år"], a2:["16–66 år","16–66 år"], a3:["67–79 år","67–79 år"], a4:["80 år+","80 år+"],
  progTxt:["Antall innbyggere over 80 år endres med","Talet på innbyggjarar over 80 år endrar seg med"], progTo:["fra 2025 til 2050","frå 2025 til 2050"],
  // fylke
  velgFylke:["Fylkeskommune","Fylkeskommune"], osloNote:["Oslo er både kommune og fylke, og står derfor bare under kommuner.","Oslo er både kommune og fylke, og står difor berre under kommunar."],
  // notar
  noteKom:["<b>Kilder:</b> SSB KOSTRA (kommunekonsern) tabell 12362, 12364, 12134, 12285, 11996, 12293, 12842 og 14674, befolkningsframskriving 14288, og KOSTRA-grupper fra SSB KLASS. ROBEK-status er fra Kommuneradar (27.08.2026). Sjekk den offisielle lista hos Kommunal- og distriktsdepartementet. Fargevurderingen er en enkel tommelfingerregel. Målform følger kommunens språkvedtak hos Språkrådet.",
           "<b>Kjelder:</b> SSB KOSTRA (kommunekonsern) tabell 12362, 12364, 12134, 12285, 11996, 12293, 12842 og 14674, befolkningsframskriving 14288, og KOSTRA-grupper frå SSB KLASS. ROBEK-status er frå Kommuneradar (27.08.2026). Sjekk den offisielle lista hos Kommunal- og distriktsdepartementet. Fargevurderinga er ein enkel tommelfingerregel. Målform følgjer språkvedtaket til kommunen hos Språkrådet."],
  noteFylke:["<b>Kilder:</b> SSB KOSTRA tabell 12163 og 12366 (fylkeskommunekonsern), regnskapsåret 2025.","<b>Kjelder:</b> SSB KOSTRA tabell 12163 og 12366 (fylkeskommunekonsern), rekneskapsåret 2025."],
  noteStat:["<b>Staten:</b> totalen (2 201 mrd. kr uten lånetransaksjoner), rammetilskudd, sykepenger, AAP, foreldrepenger og helsetjenester (merket ✓) er fra regjeringen.no. <b>Resten er omtrentlige tall</b> som må hentes fra Gul bok.",
            "<b>Staten:</b> totalen (2 201 mrd. kr utan lånetransaksjonar), rammetilskot, sjukepengar, AAP, foreldrepengar og helsetenester (merka ✓) er frå regjeringen.no. <b>Resten er omtrentlege tal</b> som må hentast frå Gul bok."],
  // kategoriar kommune
  AG12:["Skatt på inntekt og formue","Skatt på inntekt og formue"], A800:["Rammetilskudd fra staten","Rammetilskot frå staten"],
  A810:["Andre statlige overføringer","Andre statlege overføringar"], AGD16:["Gebyrer, salg og leie","Gebyr, sal og leige"],
  AG10:["Eiendomsskatt","Eigedomsskatt"], AD729:["Momskompensasjon","Momskompensasjon"], AGD62:["Refusjoner og andre inntekter","Refusjonar og andre inntekter"],
  ANDRE:["Andre inntekter","Andre inntekter"], BAL_INN:["Bruk av fond og annen finansiering","Bruk av fond og anna finansiering"],
  S_HO:["Helse og omsorg","Helse og omsorg"], FGK9:["Helse og omsorg","Helse og omsorg"],
  S_OPP:["Oppvekst","Oppvekst"], FGK8b:["Grunnskole","Grunnskule"], FGK7:["Barnehage","Barnehage"], FGK13:["Barnevern","Barnevern"],
  S_TEK:["Teknisk, eiendom og samferdsel","Teknisk, eigedom og samferdsel"], FGK6a:["Bygg og eiendom","Bygg og eigedom"],
  FGK14:["Vann, avløp og renovasjon","Vatn, avløp og renovasjon"], FGK5:["Veier og samferdsel","Vegar og samferdsel"],
  FGK3:["Plan, byggesak og miljø","Plan, byggesak og miljø"], FGK17:["Brann og ulykkesvern","Brann og ulykkesvern"], FGK4:["Næring","Næring"],
  S_SOS:["Sosial og bolig","Sosial og bustad"], FGK12:["Sosialtjeneste","Sosialteneste"], FGK16:["Kommunale boliger","Kommunale bustader"],
  S_ADM:["Styring og administrasjon","Styring og administrasjon"], FGK1b:["Administrasjon","Administrasjon"],
  FGK1a:["Politisk styring og kontroll","Politisk styring og kontroll"], FGK1c:["Fellesutgifter","Fellesutgifter"],
  S_KUL:["Kultur og kirke","Kultur og kyrkje"], FGK2:["Kultur","Kultur"], FGK15:["Kirke","Kyrkje"],
  ANNA:["Andre tjenester og pensjonsavvik","Andre tenester og pensjonsavvik"], RENTER:["Renter og avdrag på lån","Renter og avdrag på lån"],
  BAL_UT:["Overskudd, avsatt til fond m.m.","Overskot, avsett til fond m.m."],
  // fylke
  FGF7:["Videregående opplæring","Vidaregåande opplæring"], FGF4:["Samferdsel (fylkesveier, kollektiv)","Samferdsel (fylkesvegar, kollektiv)"], FGF8:["Tannhelse","Tannhelse"],
  FGF3:["Kultur","Kultur"], FGF5:["Næring","Næring"], FGF2:["Plan og miljø","Plan og miljø"], FGF6a:["Eiendom","Eigedom"],
  S_FADM:["Styring og administrasjon","Styring og administrasjon"], FGF1a:["Politisk styring","Politisk styring"], FGF1b:["Administrasjon","Administrasjon"], FGF1c:["Fellesutgifter","Fellesutgifter"],
  // rangering
  r_inn_skatt:["Skatteinntekter per innbygger","Skatteinntekter per innbyggjar"], r_ramme:["Rammetilskudd per innbygger","Rammetilskot per innbyggjar"],
  r_tot:["Alle tjenester per innbygger","Alle tenester per innbyggjar"], r_gjeld:["Gjeld per innbygger","Gjeld per innbyggjar"],
  r_geb:["Sum boliggebyrer","Sum bustadgebyr"],
  // staten
  st_hub:["Statsbudsjettet 2026","Statsbudsjettet 2026"],
  st_skatt:["Skatter og avgifter (fastland)","Skattar og avgifter (fastland)"], st_olje:["Uttak fra oljefondet","Uttak frå oljefondet"], st_andre:["Andre inntekter","Andre inntekter"],
  st_ft:["Folketrygden","Folketrygda"], st_alder:["Alderspensjon","Alderspensjon"], st_ufor:["Uføretrygd","Uføretrygd"], st_syk:["Sykepenger","Sjukepengar"],
  st_aap:["Arbeidsavklaringspenger","Arbeidsavklaringspengar"], st_helse:["Helsetjenester i folketrygden","Helsetenester i folketrygda"],
  st_foreld:["Foreldrepenger","Foreldrepengar"], st_ftanna:["Annet i folketrygden","Anna i folketrygda"],
  st_kom:["Kommuner og fylker","Kommunar og fylke"], st_ramme:["Rammetilskudd","Rammetilskot"], st_oyre:["Øremerkede tilskudd","Øyremerka tilskot"],
  st_sjukehus:["Sykehusene (helseforetak)","Sjukehusa (helseføretak)"], st_forsvar:["Forsvar","Forsvar"], st_utd:["Utdanning og forskning","Utdanning og forsking"],
  st_samf:["Samferdsel","Samferdsel"], st_justis:["Politi og justis","Politi og justis"], st_bistand:["Bistand","Bistand"],
  st_naer:["Næring, landbruk og fiske","Næring, landbruk og fiske"], st_nav:["Arbeid og NAV-drift","Arbeid og NAV-drift"], st_klima:["Klima og miljø","Klima og miljø"],
  st_barn:["Barnetrygd og familie","Barnetrygd og familie"], st_kultur:["Kultur og kirke","Kultur og kyrkje"], st_anna:["Annet (renter, petroleum, drift m.m.)","Anna (renter, petroleum, drift m.m.)"]
};
let lang="nb";
const t=k=>(L[k]||[k,k])[lang==="nn"?1:0];

// =====================================================================
// Oppsett og tilstand
// =====================================================================
const PAL=["#c0392b","#2e86c1","#16a085","#8e44ad","#d68910","#1f618d","#a04000","#117a65","#7d3c98","#b7950b","#566573","#cb4335","#2874a6","#6c7a89"];
const INNPAL=["#3f6fb0","#5b8bd0","#2f9c95","#7a62b8","#c07a2c","#8a96a6","#a3527a","#55708f"];
const KCOL=["var(--k1)","var(--k2)","var(--k3)"];
const SITE="https://hvorgarpengene.olemart.in";

const INN_KODER=["AG12","A800","A810","AGD16","AG10","AD729","AGD62"];
const SEKTORAR=[["S_HO",["FGK9"]],["S_OPP",["FGK8b","FGK7","FGK13"]],["S_TEK",["FGK6a","FGK14","FGK5","FGK3","FGK17","FGK4"]],
  ["S_SOS",["FGK12","FGK16"]],["S_ADM",["FGK1b","FGK1a","FGK1c"]],["S_KUL",["FGK2","FGK15"]]];
const FY_SEKTORAR=[["FGF7",["FGF7"]],["FGF4",["FGF4"]],["FGF8",["FGF8"]],["FGF3",["FGF3"]],["FGF5",["FGF5"]],["FGF2",["FGF2"]],["FGF6a",["FGF6a"]],["S_FADM",["FGF1b","FGF1a","FGF1c"]]];

const LS={lang:"hgp-maalform", sel:"hgp-valg"};
const store={get(k){try{return localStorage.getItem(k);}catch(e){return null;}}, set(k,v){try{localStorage.setItem(k,v);}catch(e){}}};
let manualLang=(v=>v==="nb"||v==="nn"?v:null)(store.get(LS.lang));

const S={level:"kom", sel:[], view:(window.innerWidth<720?"list":"flow"), perPerson:false, ref:"land", fylke:null,
  rankKey:"FGK9", histKey:"FGK9", lonn:600000, lonnTouched:false};
let D=null, LANDET=null, BYKODE={}, BYNAMN={}, PROG=null, FYLKE=null, STAT=null;
const HIST={};

// =====================================================================
// Hjelparar
// =====================================================================
const $=id=>document.getElementById(id);
const nb=(x,d=0)=>(+x).toLocaleString("nb-NO",{maximumFractionDigits:d,minimumFractionDigits:d}).replace(/ /g," ").replace("-","−");
const kr=x=>nb(Math.round(x))+" kr";
const sumOf=v=>Array.isArray(v)?v.reduce((s,x)=>s+x[1],0):v;
const val=(m,mill)=>S.perPerson?mill*1e6/m.folk:mill;
function fmtV(v){ if(S.perPerson) return kr(v); if(v>=10_000) return nb(v/1000)+" mrd."; if(v>=1000) return nb(v/1000,1)+" mrd."; if(v>=10) return nb(v)+" mill."; return nb(v,1)+" mill."; }
const fmt=(mill,m)=>fmtV(val(m,mill));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isKom=k=>/^\d{4}$/.test(k);
const selRows=()=>S.sel.map(k=>BYKODE[k]).filter(Boolean);
const grpRow=()=>{const r=selRows()[0];return r&&r.g?BYKODE[r.g]:null;};
const refRow=()=>S.ref==="grp"&&grpRow()?grpRow():LANDET;
const refName=()=>S.ref==="grp"&&grpRow()?t("gruppe")+" "+grpRow().k.slice(3).replace(/^0/,""):t("landet");
const shortName=n=>n.split(" - ")[0];
function autoLang(){ if(manualLang) return manualLang; const r=selRows()[0]; return r&&r.mf==="nn"?"nn":"nb"; }

// =====================================================================
// Modellar for flyt og liste
// =====================================================================
function balance(inn,ut){
  const sI=inn.reduce((s,x)=>s+x[1],0), sU=ut.reduce((s,x)=>s+sumOf(x[1]),0);
  inn.push(["BAL_INN",Math.max(0,sU-sI)]); ut.push(["BAL_UT",Math.max(0,sI-sU)]);
}
function sectorise(r,sekt){
  let brukt=0;
  const ut=sekt.map(([sk,list])=>{const sub=list.map(k=>[k,Math.max(0,r.u[k]||0)]);brukt+=sub.reduce((s,x)=>s+x[1],0);return sub.length===1?[sk,sub[0][1]]:[sk,sub];});
  return {ut,brukt};
}
function kommuneModell(r){
  const inn=INN_KODER.map(k=>[k,Math.max(0,r.i[k]||0)]);
  const {ut,brukt}=sectorise(r,SEKTORAR);
  ut.push(["ANNA",Math.max(0,r.tot_ut-brukt)]); ut.push(["RENTER",Math.max(0,r.f)]);
  balance(inn,ut);
  return {namn:shortName(r.n), hub:shortName(r.n), folk:r.p, inn, ut, r};
}
function fylkeModell(r){
  const inn=["AG12","A800","ANDRE"].map(k=>[k,Math.max(0,r.i[k]||0)]);
  const {ut,brukt}=sectorise(r,FY_SEKTORAR);
  ut.push(["ANNA",Math.max(0,r.tot_ut-brukt)]);
  balance(inn,ut);
  return {namn:r.n, hub:r.n, folk:r.p, inn, ut, r};
}
const statModell=()=>({namn:t("st_hub"), hub:t("st_hub"), folk:STAT.folk, inn:STAT.inn, ut:STAT.ut});
function lookup(m,key){
  for(const [k,v] of [...m.inn,...m.ut]){ if(k===key) return sumOf(v); if(Array.isArray(v)) for(const s of v) if(s[0]===key) return s[1]; }
  return 0;
}
function models(){
  if(S.level==="stat") return STAT?[statModell()]:[];
  if(S.level==="fylke"){ const r=FYLKE&&FYLKE.rader.find(x=>x.k===S.fylke); return r?[fylkeModell(r)]:[]; }
  return selRows().map(kommuneModell);
}

// =====================================================================
// Økonomisk helse
// =====================================================================
const IND=[{k:"dr",d:1,rule:v=>v>=2?"good":v>=0?"warn":"bad"},{k:"fond",d:1,rule:v=>v>=10?"good":v>=5?"warn":"bad"},{k:"gj",d:0,rule:v=>v<=75?"good":v<=100?"warn":"bad"}];
function verdict(r){
  const s=IND.map(x=>{const v=r.o[x.k].at(-1);return v==null?"warn":x.rule(v);});
  const bad=s.filter(x=>x==="bad").length, good=s.filter(x=>x==="good").length;
  if(r.robek) return ["bad",t("vRobek")]; if(bad>=2) return ["bad",t("vBad")];
  if(bad===1||good<2) return ["warn",t("vWarn")]; return ["good",t("vGood")];
}
function spark(arr){
  const w=110,h=30,p=3,vs=arr.map(v=>v??0),mn=Math.min(-1,...vs),mx=Math.max(3,...vs);
  const x=i=>p+i*(w-2*p)/(vs.length-1), y=v=>h-p-(v-mn)/(mx-mn)*(h-2*p), last=vs.at(-1);
  const col=last>=2?"var(--good)":last>=0?"var(--warn)":"var(--bad)";
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><line x1="${p}" x2="${w-p}" y1="${y(0)}" y2="${y(0)}" stroke="var(--line)" stroke-dasharray="2 2"/><polyline points="${vs.map((v,i)=>`${x(i)},${y(v)}`).join(" ")}" fill="none" stroke="var(--muted)" stroke-width="1.5"/><circle cx="${x(vs.length-1)}" cy="${y(last)}" r="3" fill="${col}"/></svg>`;
}
function renderHealth(){
  const sec=$("healthsec"); sec.hidden=S.level!=="kom"||!D||!S.sel.length; if(sec.hidden) return;
  $("h-health").textContent=t("health");
  $("health").innerHTML=selRows().map((r,i)=>{
    const [cls,lbl]=verdict(r);
    const inds=IND.map(x=>{const v=r.o[x.k].at(-1), l=LANDET.o[x.k].at(-1);
      return `<i class="s ${v==null?"warn":x.rule(v)}"></i><span>${t(x.k)}</span><span class="v">${v==null?"–":nb(v,x.d)+" %"}</span><span class="r">${t(x.k+"Txt")} · ${t("landet").toLowerCase()} ${nb(l,x.d)} %</span>`;}).join("");
    const g=r.g&&D.grupper[r.g]?`<span class="group-tag">${t("gruppe")} ${+r.g.slice(3)}: ${esc(D.grupper[r.g])}</span>`:"";
    return `<div class="card"><div class="top"><span class="kn"><i style="background:${KCOL[i]}"></i>${esc(shortName(r.n))}</span><span class="pill ${cls}">${lbl}</span></div>
      ${r.robek?`<span class="robek">${t("robekYes")}</span>`:`<span class="robek ok">${t("robekNo")}</span>`}
      <div class="ind">${inds}</div>
      <div class="spark">${spark(r.o.dr)}<span>${t("drSeries")} ${D.oekAar[0]}–${D.oekAar.at(-1)}:<br>${r.o.dr.map(v=>v==null?"–":nb(v,1)).join(" · ")} %</span></div>${g}</div>`;
  }).join("");
}

// =====================================================================
// 1. Din skattekrone (forenkla, 2025-satsar)
// =====================================================================
function skatt(lonn){
  const minste=Math.min(lonn*0.46,92000), person=108550;
  const alm=Math.max(0,lonn-minste), grunnlag=Math.max(0,alm-person);
  const almSkatt=grunnlag*0.22;
  const kom=grunnlag*0.1095, fylke=grunnlag*0.024, felles=almSkatt-kom-fylke;
  const tryg=lonn<=99650?0:Math.min(lonn*0.077,(lonn-99650)*0.25);
  const trinn=[[217400,0.017],[306050,0.04],[697150,0.137],[942400,0.167],[1410750,0.177]];
  let ts=0; trinn.forEach(([g,s],i)=>{const top=i<trinn.length-1?trinn[i+1][0]:Infinity; if(lonn>g) ts+=(Math.min(lonn,top)-g)*s;});
  const stat=felles+tryg+ts;
  return {total:kom+fylke+stat, kom, fylke, stat};
}
function shares(m){ // del av utgiftene per toppkategori, utan balanselinja
  const rows=m.ut.filter(x=>x[0]!=="BAL_UT").map(([k,v])=>[k,sumOf(v)]); const tot=rows.reduce((s,x)=>s+x[1],0);
  return rows.map(([k,v])=>[k,v/tot]).sort((a,b)=>b[1]-a[1]);
}
function renderSkatt(){
  const sec=$("m-skatt"); sec.hidden=S.level!=="kom"||!D||!S.sel.length||!STAT; if(sec.hidden) return;
  const r=selRows()[0], m=kommuneModell(r), s=skatt(S.lonn);
  const fy=FYLKE&&FYLKE.rader.find(x=>x.k===fylkeFor(r.k));
  const list=(sh,amount,n)=>sh.slice(0,n).map(([k,p],i)=>`<div><i class="dot" style="background:${PAL[i%PAL.length]}"></i><span>${t(k)}</span><b>${kr(amount*p)}</b></div>`).join("");
  const focused=document.activeElement&&document.activeElement.id==="lonn";
  sec.innerHTML=`<header><h2>${t("skattH")}</h2></header><p class="sub-lead">${t("skattLead")}</p>
  <div class="panel">
    <div class="w-wrap">
      <div><label class="lbl" for="lonn">${t("lonn")}</label><input class="inp" id="lonn" inputmode="numeric" value="${nb(S.lonn)}" autocomplete="off">${S.lonnTouched?"":` <span class="muted">(${t("example").toLowerCase()})</span>`}</div>
      <div><span class="lbl">${t("dinSkatt")}</span> <span class="big">${kr(s.total)}</span> <span class="muted">${t("iSkatt")}</span></div>
    </div>
    <p class="privacy">${t("skattPriv")}</p>
    <div class="hundred" aria-hidden="true"><span style="width:${s.kom/s.total*100}%;background:var(--k1)"></span><span style="width:${s.fylke/s.total*100}%;background:var(--k3)"></span><span style="width:${s.stat/s.total*100}%;background:var(--muted)"></span></div>
    <div class="w-legend">
      <div><i class="dot" style="background:var(--k1)"></i><span>${t("tilKom")} (${esc(m.namn)})</span><b>${kr(s.kom)}</b></div>
      <div><i class="dot" style="background:var(--k3)"></i><span>${t("tilFylke")}${fy?` (${esc(fy.n)})`:""}</span><b>${kr(s.fylke)}</b></div>
      <div><i class="dot" style="background:var(--muted)"></i><span>${t("tilStat")}</span><b>${kr(s.stat)}</b></div>
    </div>
    <div class="grid2">
      <div><span class="lbl">${t("dinKom")} ${esc(m.namn)}</span><div class="w-legend">${list(shares(m),s.kom,8)}</div></div>
      <div><span class="lbl">${t("dinStat")}</span><div class="w-legend">${list(shares(statModell()),s.stat,8)}</div></div>
    </div>
    <p class="note">${t("skattNote")}</p>
  </div>`;
  const inp=$("lonn");
  inp.addEventListener("input",()=>{const v=+inp.value.replace(/\D/g,"");if(v>=0&&v<1e8){S.lonn=v;S.lonnTouched=true;const pos=inp.value.length-inp.selectionStart;renderSkatt();const n=$("lonn");n.focus();const p=Math.max(0,n.value.length-pos);n.setSelectionRange(p,p);}});
  if(focused) inp.focus();
}

// =====================================================================
// 2. Kvar går 100 kr?
// =====================================================================
function hundred(m){
  const sh=shares(m); let left=100;
  const raw=sh.map(([k,p])=>[k,p*100]); const fl=raw.map(([k,v])=>[k,Math.floor(v),v-Math.floor(v)]);
  left-=fl.reduce((s,x)=>s+x[1],0); [...fl].sort((a,b)=>b[2]-a[2]).slice(0,left).forEach(x=>x[1]++);
  return fl.map(([k,n])=>[k,n]);
}
function colorFor(m,key){ const i=m.ut.findIndex(x=>x[0]===key); return PAL[i%PAL.length]; }
function render100(){
  const sec=$("m-100"), ms=models(); sec.hidden=!ms.length; if(sec.hidden) return;
  const lead=S.level==="stat"?t("l100s"):S.level==="fylke"?t("l100f"):t("l100");
  let h=`<header><h2>${t("h100")}</h2></header><p class="sub-lead">${lead}</p>`;
  if(ms.length===1){
    const m=ms[0], hs=hundred(m);
    const cells=hs.flatMap(([k,n])=>Array(n).fill(`<i style="background:${colorFor(m,k)}" title="${esc(t(k))}"></i>`)).join("");
    h+=`<div class="panel"><div class="w-wrap"><div class="waffle" role="img" aria-label="${esc(t("h100"))}">${cells}</div>
      <div class="w-legend">${hs.filter(x=>x[1]>0).map(([k,n])=>`<div><i class="dot" style="background:${colorFor(m,k)}"></i><span>${t(k)}</span><b>${n} kr</b></div>`).join("")}</div></div></div>`;
  } else {
    h+=`<div class="panel">${ms.map((m,i)=>{const hs=hundred(m);return `<div><span class="lbl" style="color:${KCOL[i]}">${esc(m.namn)}</span><div class="hundred">${hs.map(([k,n])=>`<span title="${esc(t(k))}: ${n} kr" style="width:${n}%;background:${colorFor(m,k)}"></span>`).join("")}</div></div>`;}).join("")}
      <div class="tbl-wrap"><table class="itab"><thead><tr><th></th>${ms.map(m=>`<th>${esc(m.namn)}</th>`).join("")}</tr></thead><tbody>
      ${hundred(ms[0]).map(([k])=>`<tr><td><i class="dot" style="background:${colorFor(ms[0],k)};display:inline-block;margin-right:6px"></i>${t(k)}</td>${ms.map(m=>`<td>${(hundred(m).find(x=>x[0]===k)||[0,0])[1]} kr</td>`).join("")}</tr>`).join("")}</tbody></table></div></div>`;
  }
  sec.innerHTML=h;
}

// =====================================================================
// Hovudvisning: flyt og liste
// =====================================================================
function build(d){
  const nodes=[],links=[],idx={};
  const add=(name,color,ver)=>{if(!(name in idx)){idx[name]=nodes.length;nodes.push({name,color,ver});}return idx[name];};
  const hub=add(d.hub,"var(--c-hub)");
  d.inn.forEach(([k,v],i)=>{if(v>0.05)links.push({source:add(t(k),INNPAL[i%INNPAL.length]),target:hub,value:v});});
  d.ut.forEach(([k,v],i)=>{
    const col=PAL[i%PAL.length], s=sumOf(v); if(s<=0.05) return;
    if(Array.isArray(v)){const g=add(t(k)+" ",col);links.push({source:hub,target:g,value:s});
      v.forEach(([ck,cv,ver])=>{if(cv>0.05)links.push({source:g,target:add(t(ck),col,ver),value:cv});});}
    else links.push({source:hub,target:add(t(k),col),value:v});
  });
  return {nodes,links};
}
function flowSVG(d,box){
  const tip=$("tip"), total=d.inn.reduce((s,x)=>s+x[1],0), g=build(d);
  const nLeaf=g.nodes.filter((n,i)=>!g.links.some(l=>l.source===i)).length;
  const leftW=16+7.2*Math.max(...d.inn.filter(x=>x[1]>0.05).map(([k,v])=>(t(k)+": "+fmt(v,d)).length));
  const rightW=330, W=Math.max(Math.ceil(leftW+rightW+460),box.clientWidth), H=Math.max(420,nLeaf*34);
  const sk=d3.sankey().nodeWidth(12).nodePadding(12).nodeSort(null).extent([[leftW,34],[W-rightW,H-12]]);
  const {nodes,links}=sk({nodes:g.nodes.map(n=>({...n})),links:g.links.map(l=>({...l}))});
  const span=(W-rightW)-leftW, nw=12;
  nodes.forEach(n=>{n.x0=n.depth===0?leftW:n.sourceLinks.length===0?W-rightW-nw:n.name===d.hub?leftW+span*0.12:leftW+span*0.76;n.x1=n.x0+nw;});
  const svg=d3.select(box).append("svg").attr("viewBox",`0 0 ${W} ${H}`).attr("width",W).attr("height",H);
  svg.append("g").selectAll("path").data(links).join("path").attr("class","link").attr("d",d3.sankeyLinkHorizontal())
    .attr("stroke",l=>l.source.depth===0?l.source.color:l.target.color).attr("stroke-width",l=>Math.max(1,l.width))
    .on("mousemove",(e,l)=>{tip.style.opacity=1;tip.style.left=Math.min(e.clientX+14,window.innerWidth-270)+"px";tip.style.top=(e.clientY+14)+"px";
      tip.innerHTML=`${esc(l.source.name.trim())} → ${esc(l.target.name.trim())}<br><b>${fmt(l.value,d)}</b> · ${nb(l.value/total*100,1)} %`;})
    .on("mouseleave",()=>tip.style.opacity=0);
  svg.append("g").selectAll("rect").data(nodes).join("rect").attr("x",n=>n.x0).attr("y",n=>n.y0)
    .attr("width",n=>n.x1-n.x0).attr("height",n=>Math.max(1,n.y1-n.y0)).attr("fill",n=>n.color).attr("rx",2);
  const isHub=n=>n.name===d.hub, isLeaf=n=>n.sourceLinks.length===0;
  const tx=svg.append("g").attr("class","labels").selectAll("text").data(nodes).join("text")
    .attr("x",n=>isHub(n)?(n.x0+n.x1)/2:n.depth===0?n.x0-8:isLeaf(n)?n.x1+8:n.x0-8)
    .attr("y",n=>isHub(n)?n.y0-10:(n.y0+n.y1)/2).attr("dy",n=>isHub(n)?"0":"0.35em")
    .attr("text-anchor",n=>isHub(n)?"middle":isLeaf(n)&&n.depth>0?"start":"end").attr("class",n=>isHub(n)?"hub":null);
  tx.append("tspan").text(n=>n.name.trim()+": ");
  tx.append("tspan").attr("class","amt").text(n=>fmt(n.value,d)+(n.ver?" ✓":""));
}
function renderFlow(ms,el){
  el.innerHTML=`<div class="flows">${ms.map((m,i)=>`<div>${ms.length>1?`<h3 style="color:${KCOL[i]}">${esc(m.namn)}</h3>`:""}<div class="chart"></div></div>`).join("")}</div>${window.innerWidth<720?`<p class="small">${t("swipe")}</p>`:""}`;
  el.querySelectorAll(".chart").forEach((box,i)=>flowSVG(ms[i],box));
}
function refPP(key){
  if(S.level==="stat") return null;
  if(S.level==="fylke"){ const L0=FYLKE.rader.find(x=>x.k==="EAFK"); if(!L0) return null; const M=fylkeModell(L0); return lookup(M,key)*1e6/M.folk; }
  const R=refRow(); if(!R) return null; const M=kommuneModell(R); return lookup(M,key)*1e6/M.folk;
}
function rowHTML(key,ms,max,col,tag="div",ver){
  const ref=S.perPerson?refPP(key):null, mark=ref!=null?`<b style="left:${Math.min(100,ref/max*100)}%"></b>`:"";
  if(ms.length===1){
    const v=val(ms[0],lookup(ms[0],key));
    const rn=S.level==="fylke"?t("landet"):refName();
    const cmp=ref?`<span class="cmp">${rn}: ${kr(ref)} · ${v>=ref?"+":"−"}${nb(Math.abs(Math.round((v/ref-1)*100)))} %</span>`:"";
    return `<${tag} class="row"><span class="nm"><i class="dot" style="background:${col}"></i>${t(key)}</span><span class="am">${fmtV(v)}${ver?" ✓":""}</span><span class="meter"><i style="width:${Math.max(.5,v/max*100)}%;background:${col}"></i>${mark}</span>${cmp}</${tag}>`;
  }
  const bars=ms.map((m,i)=>{const v=val(m,lookup(m,key));return `<span class="k">${esc(m.namn)}</span><span class="meter"><i style="width:${Math.max(.5,v/max*100)}%;background:${KCOL[i]}"></i>${mark}</span><span class="a">${fmtV(v)}</span>`;}).join("");
  return `<${tag} class="row"><span class="nm"><i class="dot" style="background:${col}"></i>${t(key)}</span><span></span><div class="multi">${bars}</div></${tag}>`;
}
function renderList(ms,el){
  const vis=k=>ms.some(m=>lookup(m,k)>0.05), base=ms[0];
  const maxOf=ks=>Math.max(1e-9,...ms.flatMap(m=>ks.map(k=>val(m,lookup(m,k)))));
  const innK=base.inn.map(x=>x[0]).filter(vis), maxInn=maxOf(innK);
  let h=`<div class="list"><section><h2>${t("income")}</h2>`;
  if(ms.length===1){const tot=innK.reduce((s,k)=>s+lookup(base,k),0);
    h+=`<div class="stack">${base.inn.map(([k,v],i)=>v>0.05?`<span title="${esc(t(k))}" style="width:${v/tot*100}%;background:${INNPAL[i%INNPAL.length]}"></span>`:"").join("")}</div>`;}
  if(S.perPerson&&S.level!=="stat") h+=`<p class="legend"><b></b> ${t("refLine")}${S.level==="fylke"?t("landet"):refName()}${t("perInnbSuffix")}</p>`;
  h+=`<div class="rows">${base.inn.map(([k],i)=>vis(k)?rowHTML(k,ms,maxInn,INNPAL[i%INNPAL.length]):"").join("")}</div></section>`;
  const maxUt=maxOf(base.ut.map(x=>x[0]).filter(vis));
  h+=`<section><h2>${t("spend")}</h2><div class="rows">`;
  base.ut.forEach(([k,v],i)=>{ if(!vis(k)) return; const col=PAL[i%PAL.length];
    if(Array.isArray(v)){const subs=v.map(x=>x[0]).filter(vis), sm=maxOf(subs);
      h+=`<details>${rowHTML(k,ms,maxUt,col,"summary")}<div class="sub">${v.map(([ck,,ver])=>vis(ck)?rowHTML(ck,ms,sm,col,"div",ver):"").join("")}</div></details>`;}
    else h+=rowHTML(k,ms,maxUt,col);
  });
  h+=`</div><p class="small" style="margin-top:6px">${t("tapSector")}</p></section></div>`;
  el.innerHTML=h;
}
function renderRefBox(){
  const box=$("refbox"); const g=grpRow();
  if(S.level!=="kom"||!g){ box.innerHTML=""; if(S.ref==="grp") S.ref="land"; return; }
  box.innerHTML=`<span>${t("cmpWith")}</span><div class="seg" role="group"><button id="r-land" aria-pressed="${S.ref==="land"}">${t("landet")}</button><button id="r-grp" aria-pressed="${S.ref==="grp"}">${t("gruppe")} ${+g.k.slice(3)}</button></div>`;
  $("r-land").onclick=()=>{S.ref="land";render();}; $("r-grp").onclick=()=>{S.ref="grp";render();};
}
function renderMain(){
  const sec=$("mainsec"), ms=models(), el=$("view");
  const empty=S.level==="kom"&&!S.sel.length;
  $("h-main").textContent=S.level==="stat"?t("mainStat"):S.level==="fylke"?t("mainFylke"):t("mainKom");
  sec.querySelector(".bar").hidden=empty;
  renderRefBox();
  if(empty){
    $("kpis").innerHTML="";
    el.innerHTML=`<div class="empty"><h2 class="eh">${t("emptyH")}</h2><p>${t("emptyP")}</p><div class="sugg">${[["0301","Oslo"],["4601","Bergen"],["5001","Trondheim"],["1103","Stavanger"],["5501","Tromsø"],["1577","Volda"]].map(([k,n])=>`<button data-k="${k}">${n}</button>`).join("")}</div><button class="linkbtn" id="go-stat">${t("emptyStat")} →</button></div>`;
    el.querySelectorAll(".sugg button").forEach(b=>b.onclick=()=>{if(BYKODE[b.dataset.k]){S.sel=[b.dataset.k];render();}});
    $("go-stat").onclick=()=>{S.level="stat";render();};
    return;
  }
  if(!ms.length){ el.innerHTML=`<p class="note">${S.level==="fylke"&&S.fylke==="OSLO"?t("osloNote"):t("loading")}</p>`; $("kpis").innerHTML=""; return; }
  $("kpis").innerHTML=ms.map((m,i)=>{const inn=m.inn.filter(x=>x[0]!=="BAL_INN").reduce((s,x)=>s+x[1],0);
    return `<div class="kpi"><div class="v"${ms.length>1?` style="color:${KCOL[i]}"`:""}>${fmt(S.level==="stat"?m.inn.reduce((s,x)=>s+x[1],0):inn,m)}</div><div class="l">${ms.length>1?esc(m.namn)+" · ":""}${S.level==="stat"?t("kpiUt"):t("kpiIn")}${S.perPerson?" "+t("ppShort"):""} · ${nb(m.folk)} ${t("innb")}</div></div>`;}).join("");
  (S.view==="flow"?renderFlow:renderList)(ms,el);
}

// =====================================================================
// 3/4. Rangering (punktdiagram med alle kommunane)
// =====================================================================
const RANK=[
  ["FGK9",r=>r.u.FGK9*1e6/r.p,"kr"],["FGK8b",r=>r.u.FGK8b*1e6/r.p,"kr"],["FGK7",r=>r.u.FGK7*1e6/r.p,"kr"],["FGK13",r=>r.u.FGK13*1e6/r.p,"kr"],
  ["FGK1b",r=>r.u.FGK1b*1e6/r.p,"kr"],["FGK2",r=>r.u.FGK2*1e6/r.p,"kr"],["r_tot",r=>r.tot_ut*1e6/r.p,"kr"],
  ["r_inn_skatt",r=>r.i.AG12*1e6/r.p,"kr"],["r_ramme",r=>r.i.A800*1e6/r.p,"kr"],["r_gjeld",r=>r.x.gjeld*1e6/r.p,"kr"],
  ["dr",r=>r.o.dr.at(-1),"%"],["fond",r=>r.o.fond.at(-1),"%"],
  ["t_grp",r=>r.x.grp,""],["t_lege",r=>r.x.lege,""],["t_sjh",r=>r.x.sjh80,"%"],["r_geb",r=>r.x.geb&&r.x.geb.every(v=>v!=null)?r.x.geb.reduce((a,b)=>a+b,0):null,"kr"],["g_esk",r=>r.x.esk,"kr"]
];
const rankLabel=k=>["FGK9","FGK8b","FGK7","FGK13","FGK1b","FGK2"].includes(k)?t(k)+t("perInnbSuffix"):t(k);
const fmtU=(v,u)=>v==null?"–":u==="kr"?kr(v):u==="%"?nb(v,1)+" %":nb(v,1);
function renderRank(){
  const sec=$("m-rank"); sec.hidden=S.level!=="kom"||!D||!S.sel.length; if(sec.hidden) return;
  const [key,fn,unit]=RANK.find(x=>x[0]===S.rankKey)||RANK[0];
  const all=D.rader.filter(r=>isKom(r.k)).map(r=>({r,v:fn(r)})).filter(x=>x.v!=null&&isFinite(x.v)).sort((a,b)=>a.v-b.v);
  const vs=all.map(x=>x.v), q=p=>vs[Math.min(vs.length-1,Math.max(0,Math.round(p*(vs.length-1))))];
  const lo=Math.min(q(0.01),...selRows().map(fn).filter(v=>v!=null)), hi=Math.max(q(0.99),...selRows().map(fn).filter(v=>v!=null));
  const W=Math.max(300,Math.min(900,(sec.clientWidth||900)-34)),H=130,pad=20, x=v=>pad+(Math.max(lo,Math.min(hi,v))-lo)/(hi-lo||1)*(W-2*pad);
  // jitter for å vise tettleik
  let seed=7; const rnd=()=>(seed=(seed*9301+49297)%233280)/233280;
  const dots=all.map(o=>`<circle cx="${x(o.v).toFixed(1)}" cy="${(45+rnd()*30).toFixed(1)}" r="3" fill="var(--muted)" fill-opacity=".35"><title>${esc(shortName(o.r.n))}: ${fmtU(o.v,unit)}</title></circle>`).join("");
  const ref=fn(LANDET); const refMark=ref!=null?`<line x1="${x(ref)}" x2="${x(ref)}" y1="30" y2="92" stroke="var(--fg)" stroke-width="1.5" stroke-dasharray="3 3"/><text x="${x(ref)}" y="108" text-anchor="middle">${t("landet")}</text>`:"";
  const hl=selRows().map((r,i)=>{const v=fn(r); if(v==null) return ""; return `<circle cx="${x(v)}" cy="60" r="7" fill="${KCOL[i]}" stroke="var(--surface)" stroke-width="2"/><text class="lab" x="${Math.min(W-30,Math.max(30,x(v)))}" y="${24-((i%2)*14)}" text-anchor="middle">${esc(shortName(r.n))}</text>`;}).join("");
  const txt=selRows().map((r,i)=>{const v=fn(r); if(v==null) return `<div><b style="color:${KCOL[i]}">${esc(shortName(r.n))}</b>: –</div>`;
    const below=all.filter(o=>o.v<v).length, pct=Math.round(below/all.length*100), rank=all.length-all.findIndex(o=>o.r.k===r.k);
    return `<div class="rank-txt"><b style="color:${KCOL[i]}">${esc(shortName(r.n))}</b>: <b>${fmtU(v,unit)}</b>. ${t("higherThan")} <b>${pct} %</b> ${t("ofKom")} (${t("rank")} ${rank} ${t("rankOf")} ${all.length}).</div>`;}).join("");
  sec.innerHTML=`<header><h2>${t("hRank")}</h2><select id="rankSel" aria-label="${esc(t("hRank"))}">${RANK.map(([k])=>`<option value="${k}"${k===key?" selected":""}>${esc(rankLabel(k))}</option>`).join("")}</select></header>
  <p class="sub-lead">${t("lRank")}</p>
  <div class="panel"><div class="strip"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(rankLabel(key))}">
    <line x1="${pad}" x2="${W-pad}" y1="60" y2="60" stroke="var(--line)"/>${dots}${refMark}${hl}
    <text x="${pad}" y="${H-2}">${fmtU(lo,unit)}</text><text x="${W-pad}" y="${H-2}" text-anchor="end">${fmtU(hi,unit)}</text></svg></div>${txt}</div>`;
  $("rankSel").onchange=e=>{S.rankKey=e.target.value;renderRank();};
}

// =====================================================================
// 5. Utvikling over tid
// =====================================================================
const HKEYS=[["SUM",null],["FGK9",["FGK9"]],["S_OPP",["FGK8b","FGK7","FGK13"]],["FGK8b",["FGK8b"]],["FGK7",["FGK7"]],["FGK13",["FGK13"]],["S_TEK",["FGK6a","FGK14","FGK5","FGK3","FGK17","FGK4"]],["S_SOS",["FGK12","FGK16"]],["S_ADM",["FGK1b","FGK1a","FGK1c"]],["S_KUL",["FGK2","FGK15"]],["dr",null]];
async function loadHist(k){ if(HIST[k]!==undefined) return HIST[k]; try{ const r=await fetch(`data/hist/${k}.json`); HIST[k]=r.ok?await r.json():null; }catch(e){ HIST[k]=null; } return HIST[k]; }
function histSeries(h,key){
  if(!h) return null;
  if(key==="dr") return h.o.dr;
  const fns=key==="SUM"?Object.keys(h.u):HKEYS.find(x=>x[0]===key)[1];
  return h.aar.map((_,i)=>{const vals=fns.map(f=>h.u[f][i]); return vals.every(v=>v==null)?null:vals.reduce((s,v)=>s+Math.max(0,v||0),0);});
}
async function renderHist(){
  const sec=$("m-hist"); sec.hidden=S.level!=="kom"||!D||!S.sel.length; if(sec.hidden) return;
  const refK=refRow()?refRow().k:"EAK";
  const keys=[...S.sel,refK]; await Promise.all(keys.map(loadHist));
  const key=S.histKey, unit=key==="dr"?"%":"kr";
  const series=[...S.sel.map((k,i)=>({name:shortName(BYKODE[k].n),col:KCOL[i],v:histSeries(HIST[k],key),dash:""})),{name:refName(),col:"var(--fg)",v:histSeries(HIST[refK],key),dash:"4 4"}].filter(s=>s.v);
  const years=(HIST[keys[0]]||HIST[refK]||{aar:[]}).aar;
  const all=series.flatMap(s=>s.v).filter(v=>v!=null);
  const W=Math.max(300,Math.min(900,(sec.clientWidth||900)-34)),H=W<500?240:300,pl=W<500?54:70,pr=12,pt=12,pb=28;
  let lo=Math.min(...all,key==="dr"?-2:0), hi=Math.max(...all,key==="dr"?4:0); const padv=(hi-lo)*0.08; hi+=padv; if(key==="dr") lo-=padv;
  const x=i=>pl+i*(W-pl-pr)/(years.length-1||1), y=v=>pt+(hi-v)/(hi-lo||1)*(H-pt-pb);
  const ticks=d3.ticks(lo,hi,5);
  const grid=ticks.map(v=>`<line x1="${pl}" x2="${W-pr}" y1="${y(v)}" y2="${y(v)}"/><text x="${pl-8}" y="${y(v)}" dy="0.35em" text-anchor="end">${unit==="kr"?nb(v):nb(v,1)+" %"}</text>`).join("");
  const step=W<500?5:2; const xl=years.map((yy,i)=>i%step===0||i===years.length-1?`<text x="${x(i)}" y="${H-6}" text-anchor="middle">${yy}</text>`:"").join("");
  const lines=series.map(s=>{const pts=s.v.map((v,i)=>v==null?null:`${x(i)},${y(v)}`); const segs=[];let cur=[];pts.forEach(p=>{if(p)cur.push(p);else if(cur.length){segs.push(cur);cur=[];}});if(cur.length)segs.push(cur);
    const lastI=s.v.map((v,i)=>v==null?-1:i).reduce((a,b)=>Math.max(a,b),-1);
    return segs.map(sg=>`<polyline points="${sg.join(" ")}" fill="none" stroke="${s.col}" stroke-width="2.2" stroke-dasharray="${s.dash}"/>`).join("")+(lastI>=0?`<circle cx="${x(lastI)}" cy="${y(s.v[lastI])}" r="3.5" fill="${s.col}"><title>${esc(s.name)} ${years[lastI]}: ${unit==="kr"?kr(s.v[lastI]):nb(s.v[lastI],1)+" %"}</title></circle>`:"");}).join("");
  const label=k=>k==="SUM"?t("hSum"):t(k);
  sec.innerHTML=`<header><h2>${t("hHist")}</h2><select id="histSel">${HKEYS.map(([k])=>`<option value="${k}"${k===key?" selected":""}>${esc(label(k))}</option>`).join("")}</select></header>
  <p class="sub-lead">${key==="dr"?t("dr")+" (%)":t("lHist")}</p>
  <div class="panel"><div class="line"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label(key))}"><g class="grid">${grid}</g>${key==="dr"?`<line x1="${pl}" x2="${W-pr}" y1="${y(0)}" y2="${y(0)}" stroke="var(--muted)"/>`:""}${xl}${lines}</svg></div>
  <div class="legend-row">${series.map(s=>`<span><i style="background:${s.col}"></i>${esc(s.name)}</span>`).join("")}</div></div>`;
  $("histSel").onchange=e=>{S.histKey=e.target.value;renderHist();};
}

// =====================================================================
// 6/7/8. Tabellmodular (tenester, gebyr, gjeld)
// =====================================================================
function cols(){ const c=selRows().map((r,i)=>({n:shortName(r.n),r,col:KCOL[i]})); const g=grpRow(); if(g) c.push({n:t("gruppe")+" "+(+g.k.slice(3)),r:g,col:"var(--muted)"}); c.push({n:t("landet"),r:LANDET,col:"var(--muted)"}); return c; }
function table(rows,c){
  return `<div class="tbl-wrap"><table class="itab"><thead><tr><th></th>${c.map(x=>`<th style="color:${x.col}">${esc(x.n)}</th>`).join("")}</tr></thead><tbody>${rows.map(([lab,sub,fn,f])=>`<tr><td>${lab}${sub?`<small>${sub}</small>`:""}</td>${c.map(x=>{const v=fn(x.r);return `<td>${v==null?"–":f(v)}</td>`;}).join("")}</tr>`).join("")}</tbody></table></div>`;
}
function renderTen(){
  const sec=$("m-ten"); sec.hidden=S.level!=="kom"||!D||!S.sel.length; if(sec.hidden) return;
  sec.innerHTML=`<header><h2>${t("hTen")}</h2></header><p class="sub-lead">${t("lTen")}</p><div class="panel">${table([
    [t("t_grp"),t("t_grpS"),r=>r.x.grp,v=>nb(v,1)],[t("t_lege"),t("t_legeS"),r=>r.x.lege,v=>nb(v,1)],
    [t("t_sjh"),t("t_sjhS"),r=>r.x.sjh80,v=>nb(v,1)+" %"],[t("t_plass"),t("t_plassS"),r=>r.x.plass,kr]],cols())}</div>`;
}
function renderGeb(){
  const sec=$("m-geb"); sec.hidden=S.level!=="kom"||!D||!S.sel.length; if(sec.hidden) return;
  const g=i=>r=>r.x.geb?r.x.geb[i]:null, sumG=r=>r.x.geb&&r.x.geb.every(v=>v!=null)?r.x.geb.reduce((a,b)=>a+b,0):null;
  const esk=r=>r.x.esk===undefined?null:r.x.esk;
  sec.innerHTML=`<header><h2>${t("hGeb")}</h2></header><p class="sub-lead">${t("lGeb")}</p><div class="panel">${table([
    [t("g_vann"),"",g(0),kr],[t("g_avlop"),"",g(1),kr],[t("g_avfall"),"",g(2),kr],[t("g_feie"),"",g(3),kr],
    [`<b>${t("g_sum")}</b>`,"",sumG,v=>`<b>${kr(v)}</b>`],[t("g_esk"),"",esk,v=>v===0?t("noEsk"):kr(v)],
    [`<b>${t("g_tot")}</b>`,"",r=>sumG(r)==null?null:sumG(r)+(esk(r)||0),v=>`<b>${kr(v)}</b>`]],cols())}</div>`;
}
function renderGjeld(){
  const sec=$("m-gjeld"); sec.hidden=S.level!=="kom"||!D||!S.sel.length; if(sec.hidden) return;
  const pp=f=>r=>r.x[f]==null?null:r.x[f]*1e6/r.p;
  const secRows=SEKTORAR.map(([sk,list])=>[t(sk),"",r=>list.reduce((s,f)=>s+Math.max(0,r.x.invU[f]||0),0)*1e6/r.p,kr]);
  sec.innerHTML=`<header><h2>${t("hGjeld")}</h2></header><p class="sub-lead">${t("lGjeld")}</p><div class="panel">${table([
    [t("gjeldInnb"),"",pp("gjeld"),kr],[t("nettoLaan"),"",pp("nettoLaan"),kr],[`<b>${t("invInnb")}</b>`,"",pp("inv"),v=>`<b>${kr(v)}</b>`]],cols())}
    <span class="lbl">${t("invOmr")}</span>${table(secRows,cols())}</div>`;
}

// =====================================================================
// 9. Befolkningsprognose
// =====================================================================
function renderProg(){
  const sec=$("m-prog"); sec.hidden=S.level!=="kom"||!PROG||!S.sel.length; if(sec.hidden) return;
  const yrs=["2025","2035","2050"].filter(y=>PROG.aar.includes(y));
  const ag=["a0","a1","a2","a3","a4"];
  const blocks=selRows().map((r,i)=>{
    const p=PROG.data[r.k]; if(!p) return "";
    const max=Math.max(...yrs.flatMap(y=>p[y]));
    const bars=ag.map((a,j)=>`<div class="ag"><span>${t(a)}</span><div class="bs">${yrs.map((y,yi)=>`<div title="${y}: ${nb(p[y][j])}" style="width:${p[y][j]/max*100}%;background:${KCOL[i]};opacity:${[.35,.65,1][yi]}"></div>`).join("")}</div></div>`).join("");
    const c80=p["2050"]&&p["2025"]?(p["2050"][4]/p["2025"][4]-1)*100:null;
    const tot=y=>p[y].reduce((a,b)=>a+b,0);
    return `<div class="panel"><span class="kn" style="font-family:var(--display);font-size:18px;color:${KCOL[i]}">${esc(shortName(r.n))}</span>
      <div class="bars-age">${bars}</div>
      <div class="legend-row">${yrs.map((y,yi)=>`<span><i style="background:${KCOL[i]};opacity:${[.35,.65,1][yi]};height:9px"></i>${y}: ${nb(tot(y))} ${t("innb")}</span>`).join("")}</div>
      ${c80!=null?`<p style="margin:0">${t("progTxt")} <span class="chg ${c80>=0?"up":"down"}">${c80>=0?"+":"−"}${nb(Math.abs(c80))} %</span> ${t("progTo")}.</p>`:""}</div>`;
  }).join("");
  sec.innerHTML=`<header><h2>${t("hProg")}</h2></header><p class="sub-lead">${t("lProg")}</p><div class="grid2">${blocks}</div>`;
}

// =====================================================================
// Fylke
// =====================================================================
function fylkeFor(k){ if(!k||k==="0301") return null; const f=k.slice(0,2)+"00"; return FYLKE&&FYLKE.rader.some(x=>x.k===f)?f:null; }
function renderFylkePicker(){
  $("fpicker").hidden=S.level!=="fylke"||!FYLKE;
  if($("fpicker").hidden) return;
  $("fylkelbl").textContent=t("velgFylke");
  const opts=FYLKE.rader.filter(r=>r.k!=="EAFK").sort((a,b)=>a.n.localeCompare(b.n,"nb"));
  $("fylkesel").innerHTML=opts.map(r=>`<option value="${r.k}"${r.k===S.fylke?" selected":""}>${esc(r.n)}</option>`).join("");
}

// =====================================================================
// Hovudrender, routing, hendingar
// =====================================================================
function renderStatic(){
  document.documentElement.lang=lang==="nn"?"nn":"nb";
  document.title=t("title"); $("h1").textContent=t("title"); $("lead").textContent=t("lead");
  $("asof").innerHTML=asof();
  for(const [id,k] of [["t-kom","kom"],["t-fylke","fylke"],["t-stat","stat"],["v-list","list"],["v-flow","flow"],["u-tot","tot"],["u-pp","pp"],["share","share"]]) $(id).textContent=t(k);
  $("kom").placeholder=t("add"); $("kom").setAttribute("aria-label",t("add"));
  const p=(id,on)=>$(id).setAttribute("aria-pressed",on);
  p("l-nb",lang==="nb");p("l-nn",lang==="nn");p("t-kom",S.level==="kom");p("t-fylke",S.level==="fylke");p("t-stat",S.level==="stat");
  p("v-list",S.view==="list");p("v-flow",S.view==="flow");p("u-tot",!S.perPerson);p("u-pp",S.perPerson);
  $("note").innerHTML=t(S.level==="stat"?"noteStat":S.level==="fylke"?"noteFylke":"noteKom");
}
function asof(){
  if(S.level==="stat") return t("asofStat");
  const d=x=>x?x.slice(8,10)+"."+x.slice(5,7)+"."+x.slice(0,4):"–";
  const pub=D&&D.oppdatert?d(D.oppdatert["12362"]):"15.06.2026", aar=D?D.aar:2025, robek=D&&D.robek?d(D.robek.dato):"27.08.2026";
  const nn=lang==="nn";
  if(S.level==="fylke") return `${nn?"Rekneskapsåret":"Regnskapsåret"} <b>${aar}</b> · SSB KOSTRA ${nn?"publisert":"publisert"} <b>${pub}</b>`;
  return `${nn?"Rekneskapsåret":"Regnskapsåret"} <b>${aar}</b> · SSB KOSTRA publisert <b>${pub}</b> · ${nn?"gebyr":"gebyrer"} <b>${aar+1}</b> · ROBEK per <b>${robek}</b>`;
}
function renderChips(){
  $("picker").hidden=S.level!=="kom";
  $("chips").innerHTML=selRows().map((r,i)=>`<span class="chip"><i style="background:${KCOL[i]}"></i>${esc(shortName(r.n))}<button data-i="${i}" aria-label="${t("remove")} ${esc(r.n)}">×</button></span>`).join("");
  document.querySelectorAll(".chip button").forEach(b=>b.onclick=()=>{S.sel.splice(+b.dataset.i,1);render();});
  $("addform").hidden=S.sel.length>=3; $("hint").textContent=S.sel.length>=3?t("max3"):"";
}
function render(){
  lang=autoLang();
  renderStatic(); renderChips(); renderFylkePicker(); renderHealth(); renderSkatt(); renderMain();
  render100(); renderRank(); renderHist(); renderTen(); renderGeb(); renderGjeld(); renderProg();
  save(); writeRoute();
}
function save(){ if(!D) return; store.set(LS.sel,JSON.stringify({level:S.level,sel:S.sel,fylke:S.fylke})); }
function routeStr(){ return S.level==="stat"?"staten":S.level==="fylke"?(S.fylke?"fylke-"+S.fylke:"fylke"):S.sel.join("-"); }
function writeRoute(){ if(!D) return; const h=routeStr(); if(location.hash.slice(1)!==h) history.replaceState(null,"",h?location.pathname.replace(/\/k\/.*$/,"/")+"#"+h:location.pathname.replace(/\/k\/.*$/,"/")); }
function readRoute(){
  let h=location.hash.slice(1); const m=location.pathname.match(/\/k\/([\w-]+)/); if(!h&&m) h=m[1];
  if(!h){ try{ const v=JSON.parse(store.get(LS.sel)||"null"); if(v){ S.level=v.level||"kom"; S.sel=(v.sel||[]).filter(k=>BYKODE[k]).slice(0,3); S.fylke=v.fylke||null; } }catch(e){} }
  else if(h==="staten") S.level="stat";
  else if(h.startsWith("fylke")){ S.level="fylke"; const f=h.split("-")[1]; if(f) S.fylke=f; }
  else { const ks=h.split("-").filter(k=>BYKODE[k]).slice(0,3); if(ks.length){ S.level="kom"; S.sel=ks; } }
  if(S.sel.length>1) S.perPerson=true;
}
function tryAdd(v){
  const r=BYNAMN[v.trim().toLowerCase()];
  if(!r||S.sel.includes(r.k)||S.sel.length>=3) return false;
  S.sel.push(r.k); if(S.sel.length===2) S.perPerson=true;
  $("kom").value=""; render(); return true;
}
const on=(id,fn)=>$(id).addEventListener("click",()=>{fn();render();});
on("t-kom",()=>S.level="kom"); on("t-stat",()=>S.level="stat");
on("t-fylke",()=>{S.level="fylke"; if(!S.fylke) S.fylke=fylkeFor(S.sel[0])||"4600";});
on("v-list",()=>S.view="list"); on("v-flow",()=>S.view="flow"); on("u-tot",()=>S.perPerson=false); on("u-pp",()=>S.perPerson=true);
function setLang(l){ manualLang=l; store.set(LS.lang,l); }
on("l-nb",()=>setLang("nb")); on("l-nn",()=>setLang("nn"));
$("fylkesel").addEventListener("change",e=>{S.fylke=e.target.value;render();});
$("kom").addEventListener("input",e=>{if(!e.inputType||e.inputType==="insertReplacementText")tryAdd(e.target.value);});
$("addform").addEventListener("submit",e=>{e.preventDefault();if(!tryAdd(e.target.kom.value))$("hint").textContent=t("notFound");});
$("share").addEventListener("click",async()=>{
  const r=routeStr(); const url=location.hostname.endsWith("olemart.in")?`${SITE}/${r&&r!=="staten"&&!r.startsWith("fylke")?"k/"+r:"#"+r}`:location.href;
  try{ await navigator.clipboard.writeText(url); $("toast").textContent=t("copied"); }catch(e){ $("toast").textContent=t("copyFail"); }
  setTimeout(()=>$("toast").textContent="",2500);
});
let rw=window.innerWidth; window.addEventListener("resize",()=>{if(Math.abs(window.innerWidth-rw)>40){rw=window.innerWidth;if(S.view==="flow")renderMain();}});

// =====================================================================
// Oppstart
// =====================================================================
renderStatic();
$("view").innerHTML=`<p class="note">${t("loading")}</p>`;
const getJ=p=>fetch(p).then(r=>{if(!r.ok) throw new Error(p); return r.json();});
Promise.all([getJ("data/kommunar.json"),getJ("data/stat.json"),getJ("data/fylke.json").catch(()=>null),getJ("data/prognose.json").catch(()=>null)]).then(([k,st,fy,pr])=>{
  D=k; STAT=st; FYLKE=fy; PROG=pr;
  for(const r of D.rader){ BYKODE[r.k]=r; if(r.k==="EAK") LANDET=r; else if(isKom(r.k)){ BYNAMN[r.n.toLowerCase()]=r; for(const part of r.n.split(" - ")) BYNAMN[part.toLowerCase()]??=r; } }
  $("komliste").innerHTML=D.rader.filter(r=>isKom(r.k)).map(r=>r.n).sort((a,b)=>a.localeCompare(b,"nb")).map(n=>`<option value="${esc(n)}"></option>`).join("");
  readRoute(); render();
  window.addEventListener("hashchange",()=>{readRoute();render();});
}).catch(()=>{ $("view").innerHTML=`<p class="note">${t("loadErr")}</p>`; });
