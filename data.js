// Fact sheets for each game mode.
// Countries: geography from countries-raw.js, plus hand-kept lists below.
// States: fully hand-kept below.
// A "note" on a fact marks a judgement call. The AI never uses its lie on one,
// and neither can the player.

const L = s => new Set(s.trim().split(/\s+/));

/* ---------------- COUNTRIES ---------------- */

const C_LISTS = {
  island: L("ATG BHS BHR BRB BRN CPV COM CUB CYP DMA DOM FJI GRD HTI ISL IDN IRL JAM JPN KIR MDG MDV MLT MHL MUS FSM NRU NZL PLW PNG PHL KNA LCA VCT WSM STP SYC SGP SLB LKA TLS TON TTO TUV GBR VUT"),
  med: L("ESP FRA MCO ITA MLT SVN HRV BIH MNE ALB GRC TUR CYP SYR LBN ISR PSE EGY LBY TUN DZA MAR"),
  equator: L("ECU COL BRA STP GAB COG COD UGA KEN SOM MDV IDN KIR"),
  p100: L("CHN IND USA IDN PAK NGA BRA BGD RUS ETH MEX JPN EGY PHL COD VNM"),
  p50extra: L("IRN TUR DEU THA GBR FRA TZA ZAF ITA KEN MMR COL KOR SDN"),
  p100k: L("VAT TUV NRU PLW SMR MCO LIE MHL KNA DMA AND ATG"),
  p1: L("VAT TUV NRU PLW SMR MCO LIE MHL KNA DMA AND ATG SYC TON FSM GRD VCT KIR LCA WSM STP VUT BRB ISL MDV BLZ BHS BRN MLT CPV SUR MNE LUX SLB BTN COM GUY FJI"),
  monarchy: L("AND ATG AUS BHS BHR BEL BLZ BTN BRN KHM CAN DNK SWZ GRD JAM JPN JOR KWT LSO LIE LUX MYS MCO MAR NLD NZL NOR OMN PNG QAT KNA LCA VCT SAU SLB ESP SWE THA TON TUV ARE GBR VAT"),
  eu: L("AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE"),
  nato: L("ALB BEL BGR CAN HRV CZE DNK EST FIN FRA DEU GRC HUN ISL ITA LVA LTU LUX MNE NLD MKD NOR POL PRT ROU SVK SVN ESP SWE TUR GBR USA"),
  commonwealth: L("ATG AUS BHS BGD BRB BLZ BWA BRN CMR CAN CYP DMA SWZ FJI GAB GMB GHA GRD GUY IND JAM KEN KIR LSO MWI MYS MDV MLT MUS MOZ NAM NRU NZL NGA PAK PNG RWA KNA LCA VCT WSM SYC SLE SGP SLB ZAF LKA TZA TGO TON TTO TUV UGA GBR VUT ZMB"),
  g20: L("ARG AUS BRA CAN CHN FRA DEU IND IDN ITA JPN KOR MEX RUS SAU ZAF TUR GBR USA"),
  left: L("ATG AUS BHS BGD BRB BTN BWA BRN CYP DMA SWZ FJI GRD GUY IND IDN IRL JAM JPN KEN KIR LSO MWI MYS MDV MLT MUS MOZ NAM NRU NPL NZL PAK PNG KNA LCA VCT WSM SYC SGP SLB ZAF LKA SUR TZA THA TLS TON TTO TUV UGA GBR ZMB ZWE"),
  olympics: L("GRC FRA USA GBR SWE BEL NLD DEU FIN AUS ITA JPN MEX CAN RUS KOR ESP CHN BRA"),
  worldcup: L("URY ITA FRA BRA CHE SWE CHL GBR MEX DEU ARG ESP USA JPN KOR ZAF RUS QAT CAN"),
  middleEast: L("BHR EGY IRN IRQ ISR JOR KWT LBN OMN PSE QAT SAU SYR TUR ARE YEM"),
  southAsia: L("AFG BGD BTN IND MDV NPL PAK LKA"),
  nordic: L("DNK FIN ISL NOR SWE"),
};

const C_NAMES = {
  TUR: ["Turkey", "Türkiye|Turkiye"],
  COD: ["DR Congo", "Democratic Republic of the Congo|Congo-Kinshasa|DRC"],
  COG: [null, "Congo-Brazzaville|Congo Republic"],
  CIV: [null, "Côte d'Ivoire|Cote d'Ivoire"],
  CZE: [null, "Czech Republic"],
  MMR: [null, "Burma"],
  SWZ: [null, "Swaziland"],
  MKD: [null, "Macedonia"],
  CPV: [null, "Cabo Verde"],
  GMB: [null, "The Gambia"],
  BHS: [null, "The Bahamas"],
  USA: [null, "USA|US|United States of America"],
  GBR: [null, "UK|Britain|Great Britain|England"],
  VAT: [null, "Holy See|Vatican"],
  FSM: [null, "Federated States of Micronesia"],
  NLD: [null, "Holland"],
};

const DEFACTO = "No law makes it official, but it's the language of government: counted as yes.";
const C_NOTES = {
  RUS: { c_as: "Spans Europe and Asia: yes to both.", c_eu: "Spans Europe and Asia: yes to both." },
  TUR: { c_as: "Spans Europe and Asia: yes to both.", c_eu: "Spans Europe and Asia: yes to both.", r_me: "Usually counted as part of the Middle East: yes." },
  KAZ: { c_as: "A small part lies west of the Ural River: yes to both Europe and Asia.", c_eu: "A small part lies west of the Ural River: yes to both Europe and Asia." },
  EGY: { c_as: "The Sinai Peninsula is in Asia, but Egypt counts as Africa only.", r_me: "Usually counted as part of the Middle East: yes." },
  CYP: { c_eu: "An EU member on an island off Asia: counted as Europe.", c_as: "An EU member on an island off Asia: counted as Europe, not Asia." },
  GEO: { c_eu: "Sits between Europe and Asia. Counted as Asia, following the UN." },
  ARM: { c_eu: "Sits between Europe and Asia. Counted as Asia, following the UN." },
  AZE: { c_eu: "Sits between Europe and Asia. Counted as Asia, following the UN.", l_ru: "Only Azerbaijani is official: no." },
  IRN: { r_me: "Usually counted as part of the Middle East: yes.", r_sas: "Counted as the Middle East, not South Asia." },
  COD: { south: "Most of its land lies south of the equator: yes." },
  KEN: { south: "Judged by its center point, which is just north of the equator: no." },
  MDV: { equator: "The equator passes between its southern atolls: counted as yes.", tiny: "Exactly 300 km²: counted as no." },
  KIR: { equator: "The equator runs through its island groups: counted as yes." },
  STP: { equator: "The equator crosses its small islet Ilhéu das Rolas: counted as yes." },
  GNQ: { equator: "The equator passes over its sea, not its land: no." },
  AUS: { island: "Counted as a continent, not an island nation: no.", l_en: DEFACTO },
  BRN: { island: "It shares Borneo with Malaysia and Indonesia, but it's entirely on an island: yes." },
  GBR: { l_en: DEFACTO, worldcup: "England hosted in 1966: yes." },
  NZL: { l_en: DEFACTO },
  USA: { l_en: "Made official by executive order in 2025: yes." },
  MEX: { l_es: DEFACTO },
  ISR: { l_ar: "Arabic has a 'special status' but isn't official since 2018: no." },
  LBN: { l_fr: "French is widely used but not official: no." },
  MYS: { l_en: "English is widely used but only Malay is official: no." },
  TJK: { l_ru: "Russian is a 'language of interethnic communication', not official: no." },
  KAZ_l: null,
  ERI: { l_ar: "Eritrea has no official language. Arabic and English are working languages: counted as yes.", l_en: "Eritrea has no official language. Arabic and English are working languages: counted as yes." },
  NAM: { l_de: "German is a recognized minority language, not official: no." },
  TON: { p100k: "About 100,000 people, right on the line: counted as no." },
  VCT: { p100k: "About 100,000 people, right on the line: counted as no." },
  SDN: { p50: "About 50 million people, right on the line: counted as yes." },
  AND: { monarchy: "Ruled by two co-princes (France's president and a Spanish bishop): yes." },
  VAT: { monarchy: "The Pope is an elected absolute monarch: yes." },
  DEU: { olympics: "Berlin 1936 and Munich 1972: yes.", worldcup: "West Germany 1974 and Germany 2006: yes." },
  CAN: { worldcup: "Co-hosted the 2026 World Cup: yes." },
  FRA: { "b:BRA": "Only through French Guiana, an overseas region: counted as no." },
  BRA: { "b:FRA": "Only through French Guiana, an overseas region: counted as no." },
  ESP: { "b:MAR": "Through Ceuta and Melilla in North Africa: yes." },
  MAR: { "b:ESP": "Through Ceuta and Melilla in North Africa: yes." },
  BIH: { med: "A 20 km stretch of coast at Neum: yes." },
  GNB: { n2: "Hyphenated names count as one word." },
  TLS: { n2: "Hyphenated names count as one word." },
  CIV: { nvow: "Judged by its English name, Ivory Coast: yes." },
};
C_NOTES.KAZ.l_ru = "Russian is used officially alongside Kazakh: yes.";
delete C_NOTES.KAZ_l;

const C_QUESTIONS = [
  ["c_eu", "Is it in Europe?", "Where"],
  ["c_as", "Is it in Asia?", "Where"],
  ["c_af", "Is it in Africa?", "Where"],
  ["c_na", "Is it in North America?", "Where", "Includes Central America and the Caribbean."],
  ["c_sa", "Is it in South America?", "Where"],
  ["c_oc", "Is it in Oceania?", "Where"],
  ["south", "Is it in the Southern Hemisphere?", "Where", "Judged by the country's center point."],
  ["equator", "Does the equator pass through it?", "Where"],
  ["r_me", "Is it in the Middle East?", "Regions"],
  ["r_carib", "Is it in the Caribbean?", "Regions"],
  ["r_camer", "Is it in Central America?", "Regions", "Mexico counts as North America."],
  ["r_sea", "Is it in Southeast Asia?", "Regions"],
  ["r_sas", "Is it in South Asia?", "Regions"],
  ["r_cas", "Is it in Central Asia?", "Regions", "The five '-stan' countries north of Afghanistan."],
  ["r_eas", "Is it in East Asia?", "Regions"],
  ["r_nordic", "Is it a Nordic country?", "Regions"],
  ["r_naf", "Is it in North Africa?", "Regions"],
  ["r_waf", "Is it in West Africa?", "Regions"],
  ["r_eaf", "Is it in East Africa?", "Regions", "Follows the UN grouping, which includes Zambia, Zimbabwe, Malawi, Mozambique and Madagascar."],
  ["r_maf", "Is it in Central Africa?", "Regions"],
  ["r_saf", "Is it in Southern Africa?", "Regions", "Follows the UN grouping: South Africa, Namibia, Botswana, Lesotho, Eswatini."],
  ["r_pac", "Is it a Pacific island nation?", "Regions", "Not counting Australia or New Zealand."],
  ["ll", "Is it landlocked?", "Land"],
  ["island", "Is it an island nation?", "Land", "Made up entirely of islands, even if it shares one."],
  ["med", "Does it have a Mediterranean coast?", "Land"],
  ["big", "Is it bigger than 1 million km²?", "Land"],
  ["gtuk", "Is it bigger than the United Kingdom?", "Land"],
  ["small", "Is it smaller than 10,000 km²?", "Land"],
  ["tiny", "Is it smaller than 300 km²?", "Land"],
  ["nb0", "Does it have no land borders at all?", "Land"],
  ["nb5", "Does it border 5 or more countries?", "Land"],
  ["p100", "Does it have over 100 million people?", "People"],
  ["p50", "Does it have over 50 million people?", "People"],
  ["p1", "Does it have under 1 million people?", "People"],
  ["p100k", "Does it have under 100,000 people?", "People"],
  ["l_en", "Is English an official language?", "Language"],
  ["l_es", "Is Spanish an official language?", "Language"],
  ["l_fr", "Is French an official language?", "Language"],
  ["l_ar", "Is Arabic an official language?", "Language"],
  ["l_pt", "Is Portuguese an official language?", "Language"],
  ["l_ru", "Is Russian an official language?", "Language"],
  ["l_de", "Is German an official language?", "Language"],
  ["monarchy", "Is it a monarchy?", "Politics", "Includes countries whose head of state is King Charles III."],
  ["eu", "Is it in the European Union?", "Politics"],
  ["nato", "Is it in NATO?", "Politics"],
  ["commonwealth", "Is it in the Commonwealth?", "Politics"],
  ["g20", "Is it a G20 member?", "Politics"],
  ["left", "Do people drive on the left?", "Culture"],
  ["olympics", "Has it hosted the Summer Olympics?", "Culture"],
  ["worldcup", "Has it hosted the men's World Cup?", "Culture"],
  ["n2", "Is its name more than one word?", "Name", "Uses the name shown in this game."],
  ["nvow", "Does its name start with a vowel?", "Name"],
  ["nia", "Does its name end in -ia?", "Name"],
  ["nstan", "Does its name end in -stan?", "Name"],
];

// Group memberships for the fact cards, kept by hand (current as of 2025-26) because the
// open databases had several out-of-date or wrong entries.
const C_GROUPS = [
  ["the African Union", "*africa"],
  ["the Arab League", "ARE BHR COM DJI DZA EGY IRQ JOR KWT LBN LBY MAR MRT OMN PSE QAT SAU SDN SOM SYR TUN YEM"],
  ["ASEAN", "BRN KHM IDN LAO MYS MMR PHL SGP THA VNM TLS"],
  ["OPEC", "DZA COG GNQ GAB IRN IRQ KWT LBY NGA SAU ARE VEN"],
  ["BRICS", "BRA RUS IND CHN ZAF EGY ETH IRN ARE IDN"],
  ["Mercosur (full member)", "ARG BRA PRY URY BOL"],
  ["ECOWAS", "BEN CIV CPV GHA GIN GMB GNB LBR NGA SEN SLE TGO"],
  ["the Organisation of Islamic Cooperation", "AFG ALB ARE AZE BEN BFA BGD BHR BRN CIV CMR COM DJI DZA EGY GAB GIN GMB GNB GUY IDN IRN IRQ JOR KAZ KGZ KWT LBN LBY MAR MDV MLI MOZ MRT MYS NER NGA OMN PAK PSE QAT SAU SDN SEN SLE SOM SUR SYR TCD TGO TJK TKM TUN TUR UGA UZB YEM"],
  ["the Gulf Cooperation Council", "ARE BHR KWT OMN QAT SAU"],
  ["the Council of Europe", "ALB AND ARM AUT AZE BEL BGR BIH CHE CYP CZE DEU DNK ESP EST FIN FRA GBR GEO GRC HRV HUN IRL ISL ITA LIE LTU LUX LVA MCO MDA MKD MLT MNE NLD NOR POL PRT ROU SMR SRB SVK SVN SWE TUR UKR"],
  ["the OECD", "AUS AUT BEL CAN CHL COL CRI CZE DNK EST FIN FRA DEU GRC HUN ISL IRL ISR ITA JPN KOR LVA LTU LUX MEX NLD NZL NOR POL PRT SVK SVN ESP SWE CHE TUR GBR USA"],
  ["the Schengen Area", "AUT BEL BGR HRV CZE DNK EST FIN FRA DEU GRC HUN ISL ITA LVA LIE LTU LUX MLT NLD NOR POL PRT ROU SVK SVN ESP SWE CHE"],
  ["SADC (Southern African Development Community)", "AGO BWA COD COM LSO MDG MOZ MUS MWI NAM SWZ SYC TZA ZAF ZMB ZWE"],
  ["CARICOM", "ATG BHS BRB BLZ DMA GRD GUY HTI JAM KNA LCA VCT SUR TTO"],
  ["EFTA", "CHE ISL LIE NOR"],
  ["the Pacific Islands Forum", "AUS NZL FJI PNG SLB VUT FSM KIR MHL NRU PLW TON TUV WSM"],
  ["the Shanghai Cooperation Organisation", "CHN RUS IND PAK KAZ KGZ TJK UZB IRN BLR"],
  ["SAARC", "AFG BGD BTN IND MDV NPL PAK LKA"],
  ["the Andean Community", "BOL COL ECU PER"],
  ["the Community of Portuguese Language Countries", "AGO BRA CPV GNB GNQ MOZ PRT STP TLS"],
];
const C_EXTRA = [
  ["A permanent member of the UN Security Council.", "USA RUS CHN GBR FRA"],
  ["Has nuclear weapons.", "USA RUS CHN GBR FRA IND PAK PRK ISR"],
  ["A former Soviet republic (part of the USSR until 1991).", "ARM AZE BLR EST GEO KAZ KGZ LVA LTU MDA RUS TJK TKM UKR UZB"],
  ["A former part of Yugoslavia.", "BIH HRV MKD MNE SRB SVN"],
  ["The most populous country in the world (it passed China in 2023).", "IND"],
  ["The second most populous country in the world.", "CHN"],
  ["The largest country in the world by area.", "RUS"],
  ["The smallest country in the world, both by area and population.", "VAT"],
  ["The most populous country in Africa.", "NGA"],
  ["The largest country in Africa by area.", "DZA"],
  ["The largest country in South America by area and population.", "BRA"],
];
const C_NOT = { ISR: "Israel has never officially confirmed its nuclear weapons, but is widely known to have them." };

// The fact card the AI question reader answers from: the game's own facts in plain words,
// plus capital, currency, flag description and more from cards-data.js.
function countryCard(e, byId) {
  const has = k => e.f.has(k);
  const cont = [["c_eu", "Europe"], ["c_as", "Asia"], ["c_af", "Africa"], ["c_na", "North America"], ["c_sa", "South America"], ["c_oc", "Oceania"]].filter(([k]) => has(k)).map(([, n]) => n);
  const reg = C_QUESTIONS.filter(([k]) => k.startsWith("r_") && has(k)).map(([, t]) => t.replace(/^Is it (in |a )?(the )?/, "").replace(/\?$/, ""));
  const pop = has("p100") ? "over 100 million" : has("p50") ? "50 to 100 million" : has("p100k") ? "under 100,000" : has("p1") ? "under 1 million" : "between 1 and 50 million";
  const member = [["eu", "the European Union"], ["nato", "NATO"], ["commonwealth", "the Commonwealth"], ["g20", "the G20"]].filter(([k]) => has(k)).map(([, n]) => n);
  const lang = [["l_en", "English"], ["l_es", "Spanish"], ["l_fr", "French"], ["l_ar", "Arabic"], ["l_pt", "Portuguese"], ["l_ru", "Russian"], ["l_de", "German"]].filter(([k]) => has(k)).map(([, n]) => n);
  const parts = [
    `${e.name}.`,
    `Continent: ${cont.join(" and ")}.`,
    reg.length ? `Region: ${reg.join(", ")}.` : "",
    has("ll") ? "Landlocked." : "Has a coastline.",
    has("island") ? "An island nation." : "",
    has("med") ? "On the Mediterranean." : "",
    e.nb.length ? `Land borders: ${e.nb.map(id => byId[id].name).join(", ")}.` : "No land borders with other countries.",
    `Population: ${pop}.`,
    lang.length ? `Official languages include ${lang.join(", ")} (game rules).` : "",
    has("monarchy") ? "A monarchy." : "Not a monarchy.",
    member.length ? `Member of ${member.join(", ")}.` : "Not in the EU, NATO, the Commonwealth or the G20.",
    has("left") ? "Drives on the left." : "Drives on the right.",
    has("olympics") ? "Has hosted the Summer Olympics." : "",
    has("worldcup") ? "Has hosted the men's World Cup." : "",
    (() => { const g = C_GROUPS.filter(([, l]) => l === "*africa" ? has("c_af") : l.split(" ").includes(e.id)).map(([n]) => n); return g.length ? `Also a member of ${g.join(", ")}.` : ""; })(),
    ...C_EXTRA.filter(([, l]) => l.split(" ").includes(e.id)).map(([t]) => t),
    C_NOT[e.id] || "",
    typeof COUNTRY_CARDS !== "undefined" && COUNTRY_CARDS[e.id] ? COUNTRY_CARDS[e.id] : "",
  ];
  return parts.filter(Boolean).join(" ");
}

function buildCountries() {
  const valid = new Set(RAW_COUNTRIES.map(r => r[0]));
  const lang = { eng: "l_en", spa: "l_es", fra: "l_fr", ara: "l_ar", por: "l_pt", rus: "l_ru", deu: "l_de" };
  const langFix = { AUT: ["+deu"], CHE: ["+deu"], BDI: ["+eng"], AZE: ["-rus"], TKM: ["-rus"], UZB: ["-rus"], TJK: ["-rus"], ISR: ["-ara"], LBN: ["-fra"], MYS: ["-eng"], BLZ: ["-spa"], NAM: ["-deu"] };
  const subMap = { "Caribbean": "r_carib", "Central America": "r_camer", "South-Eastern Asia": "r_sea", "Central Asia": "r_cas", "Eastern Asia": "r_eas", "Northern Africa": "r_naf", "Western Africa": "r_waf", "Eastern Africa": "r_eaf", "Middle Africa": "r_maf", "Southern Africa": "r_saf", "Melanesia": "r_pac", "Micronesia": "r_pac", "Polynesia": "r_pac" };
  const ents = RAW_COUNTRIES.map(([id, rawName, region, sub0, ll, bor, area, lat, langs, alts]) => {
    const [nm, extra] = C_NAMES[id] || [];
    const name = nm || rawName;
    const sub = id === "SSD" ? "Eastern Africa" : sub0;
    const aliases = [...(alts ? alts.split("|") : []), ...(extra ? extra.split("|") : []), ...(nm ? [rawName] : [])];
    const f = new Set();
    if (region === "Americas") f.add(sub === "South America" ? "c_sa" : "c_na");
    else f.add({ Europe: "c_eu", Asia: "c_as", Africa: "c_af", Oceania: "c_oc" }[region]);
    if (id === "RUS") f.add("c_as");
    if (id === "TUR" || id === "KAZ") f.add("c_eu");
    if (subMap[sub]) f.add(subMap[sub]);
    for (const k of ["middleEast", "southAsia", "nordic"]) if (C_LISTS[k].has(id)) f.add({ middleEast: "r_me", southAsia: "r_sas", nordic: "r_nordic" }[k]);
    if (lat < 0 || id === "COD") f.add("south");
    if (ll) f.add("ll");
    for (const k of ["island", "med", "equator", "p100", "p1", "p100k","monarchy", "eu", "nato", "commonwealth", "g20", "left", "olympics", "worldcup"]) if (C_LISTS[k].has(id)) f.add(k);
    if (C_LISTS.p100.has(id) || C_LISTS.p50extra.has(id)) f.add("p50");
    if (area > 1e6) f.add("big");
    if (area > 242900) f.add("gtuk");
    if (area < 10000) f.add("small");
    if (area < 300) f.add("tiny");
    // The source lists a Sri Lanka–India border; they only share a sea boundary.
    const rawBor = id === "LKA" ? "" : bor;
    const nb = rawBor ? rawBor.split(",").filter(b => valid.has(b) && b !== id && !(b === "LKA")) : [];
    if (!rawBor) f.add("nb0");
    if (nb.length >= 5) f.add("nb5");
    const ls = new Set(langs ? langs.split(",") : []);
    for (const fx of langFix[id] || []) fx[0] === "+" ? ls.add(fx.slice(1)) : ls.delete(fx.slice(1));
    for (const l of ls) if (lang[l]) f.add(lang[l]);
    if (name.includes(" ")) f.add("n2");
    if (/^[AEIOU]/.test(name)) f.add("nvow");
    if (/ia$/.test(name)) f.add("nia");
    if (/stan$/.test(name)) f.add("nstan");
    return { id, name, aliases, f, nb, notes: C_NOTES[id] || {} };
  });
  const byId = Object.fromEntries(ents.map(e => [e.id, e]));
  for (const e of ents) e.card = countryCard(e, byId);
  return {
    key: "countries", label: "Countries", noun: "country", symbol: "🌍",
    ents, questions: C_QUESTIONS.map(([k, t, g, hint]) => ({ k, t, g, hint })),
    borderText: n => `Does it border ${n}?`,
    rules: [
      "The list is the 193 UN member states plus the two UN observer states, Vatican City and Palestine.",
      "Continents and regions mostly follow the UN's groupings. Russia, Turkey and Kazakhstan count as both Europe and Asia.",
      "Borders are land borders between countries on the list. Overseas territories don't count.",
      "Population cutoffs use recent estimates. The few countries close to a line say so on their fact sheet.",
    ],
  };
}

/* ---------------- US STATES ---------------- */

// code, name, aliases, kind (S=state D=district T=territory), census region, statehood year, neighbors
const S_RAW = [
  ["AL", "Alabama", "", "S", "so", 1819, "FL GA MS TN"],
  ["AK", "Alaska", "", "S", "we", 1959, ""],
  ["AZ", "Arizona", "", "S", "we", 1912, "CA NV UT NM"],
  ["AR", "Arkansas", "", "S", "so", 1836, "LA MO MS OK TN TX"],
  ["CA", "California", "", "S", "we", 1850, "AZ NV OR"],
  ["CO", "Colorado", "", "S", "we", 1876, "KS NE NM OK UT WY"],
  ["CT", "Connecticut", "", "S", "ne", 1788, "MA NY RI"],
  ["DE", "Delaware", "", "S", "so", 1787, "MD NJ PA"],
  ["FL", "Florida", "", "S", "so", 1845, "AL GA"],
  ["GA", "Georgia", "", "S", "so", 1788, "AL FL NC SC TN"],
  ["HI", "Hawaii", "", "S", "we", 1959, ""],
  ["ID", "Idaho", "", "S", "we", 1890, "MT NV OR UT WA WY"],
  ["IL", "Illinois", "", "S", "mw", 1818, "IN IA KY MO WI"],
  ["IN", "Indiana", "", "S", "mw", 1816, "IL KY MI OH"],
  ["IA", "Iowa", "", "S", "mw", 1846, "IL MN MO NE SD WI"],
  ["KS", "Kansas", "", "S", "mw", 1861, "CO MO NE OK"],
  ["KY", "Kentucky", "", "S", "so", 1792, "IL IN MO OH TN VA WV"],
  ["LA", "Louisiana", "", "S", "so", 1812, "AR MS TX"],
  ["ME", "Maine", "", "S", "ne", 1820, "NH"],
  ["MD", "Maryland", "", "S", "so", 1788, "DE PA VA WV DC"],
  ["MA", "Massachusetts", "", "S", "ne", 1788, "CT NH NY RI VT"],
  ["MI", "Michigan", "", "S", "mw", 1837, "IN OH WI"],
  ["MN", "Minnesota", "", "S", "mw", 1858, "IA ND SD WI"],
  ["MS", "Mississippi", "", "S", "so", 1817, "AL AR LA TN"],
  ["MO", "Missouri", "", "S", "mw", 1821, "AR IL IA KS KY NE OK TN"],
  ["MT", "Montana", "", "S", "we", 1889, "ID ND SD WY"],
  ["NE", "Nebraska", "", "S", "mw", 1867, "CO IA KS MO SD WY"],
  ["NV", "Nevada", "", "S", "we", 1864, "AZ CA ID OR UT"],
  ["NH", "New Hampshire", "", "S", "ne", 1788, "ME MA VT"],
  ["NJ", "New Jersey", "", "S", "ne", 1787, "DE NY PA"],
  ["NM", "New Mexico", "", "S", "we", 1912, "AZ CO OK TX"],
  ["NY", "New York", "", "S", "ne", 1788, "CT MA NJ PA VT"],
  ["NC", "North Carolina", "", "S", "so", 1789, "GA SC TN VA"],
  ["ND", "North Dakota", "", "S", "mw", 1889, "MN MT SD"],
  ["OH", "Ohio", "", "S", "mw", 1803, "IN KY MI PA WV"],
  ["OK", "Oklahoma", "", "S", "so", 1907, "AR CO KS MO NM TX"],
  ["OR", "Oregon", "", "S", "we", 1859, "CA ID NV WA"],
  ["PA", "Pennsylvania", "", "S", "ne", 1787, "DE MD NJ NY OH WV"],
  ["RI", "Rhode Island", "", "S", "ne", 1790, "CT MA"],
  ["SC", "South Carolina", "", "S", "so", 1788, "GA NC"],
  ["SD", "South Dakota", "", "S", "mw", 1889, "IA MN MT NE ND WY"],
  ["TN", "Tennessee", "", "S", "so", 1796, "AL AR GA KY MS MO NC VA"],
  ["TX", "Texas", "", "S", "so", 1845, "AR LA NM OK"],
  ["UT", "Utah", "", "S", "we", 1896, "AZ CO ID NV WY"],
  ["VT", "Vermont", "", "S", "ne", 1791, "MA NH NY"],
  ["VA", "Virginia", "", "S", "so", 1788, "KY MD NC TN WV DC"],
  ["WA", "Washington", "Washington State", "S", "we", 1889, "ID OR"],
  ["WV", "West Virginia", "", "S", "so", 1863, "KY MD OH PA VA"],
  ["WI", "Wisconsin", "", "S", "mw", 1848, "IL IA MI MN"],
  ["WY", "Wyoming", "", "S", "we", 1890, "CO ID MT NE SD UT"],
  ["DC", "Washington, D.C.", "DC|District of Columbia|Washington DC", "D", "so", 0, "MD VA"],
  ["PR", "Puerto Rico", "", "T", "", 0, ""],
  ["GU", "Guam", "", "T", "", 0, ""],
  ["AS", "American Samoa", "Samoa", "T", "", 0, ""],
  ["VI", "U.S. Virgin Islands", "US Virgin Islands|USVI|Virgin Islands", "T", "", 0, ""],
  ["MP", "Northern Mariana Islands", "Marianas|CNMI|Saipan", "T", "", 0, ""],
];

const S_LISTS = {
  coast: L("AL AK CA CT DE FL GA HI LA ME MD MA MS NH NJ NY NC OR RI SC TX VA WA PR GU AS VI MP"),
  atl: L("ME NH MA RI CT NY NJ DE MD VA NC SC GA FL PR VI"),
  pac: L("CA OR WA AK HI GU AS MP"),
  gulf: L("TX LA MS AL FL"),
  glakes: L("MN WI IL IN MI OH PA NY"),
  canada: L("AK WA ID MT ND MN MI OH PA NY VT NH ME"),
  mexico: L("CA AZ NM TX"),
  p10: L("CA TX FL NY PA IL OH GA NC MI"),
  p5: L("CA TX FL NY PA IL OH GA NC MI NJ VA WA AZ TN MA IN MD MO WI CO MN SC AL"),
  p1: L("WY VT DC AK ND SD GU AS VI MP"),
  big: L("AK TX CA MT NM AZ NV CO"),
  orig13: L("NH MA RI CT NY NJ PA DE MD VA NC SC GA"),
  newEng: L("CT ME MA NH RI VT"),
  pacisl: L("HI GU AS MP"),
  carib: L("PR VI"),
  missr: L("MN WI IA IL MO KY TN AR MS LA"),
};

const S_NOTES = {
  DC: { st: "A federal district, not a state: no.", terr: "A federal district, not a territory: no.", s_so: "The Census Bureau puts DC in the South: yes.", before1800: "Not a state: no.", after1850: "Not a state: no." },
  MI: { canada: "The border runs through the Great Lakes and rivers: counted as yes." },
  OH: { canada: "The border runs through Lake Erie: counted as yes." },
  PA: { canada: "The border runs through Lake Erie: counted as yes.", coast: "Philadelphia's port is on a river, not the coast: no." },
  VI: { atl: "Its northern shores face the Atlantic: yes." },
  AS: { n2: "Two words: yes." },
};
for (const t of ["PR", "GU", "AS", "VI", "MP"]) {
  S_NOTES[t] = Object.assign(S_NOTES[t] || {}, {
    s_ne: "Territories aren't in any Census region: no.", s_mw: "Territories aren't in any Census region: no.",
    s_so: "Territories aren't in any Census region: no.", s_we: "Territories aren't in any Census region: no.",
    before1800: "Not a state: no.", after1850: "Not a state: no.",
  });
}

const S_QUESTIONS = [
  ["st", "Is it one of the 50 states?", "Status"],
  ["terr", "Is it a territory?", "Status"],
  ["s_ne", "Is it in the Northeast?", "Where", "Census Bureau regions."],
  ["s_mw", "Is it in the Midwest?", "Where", "Census Bureau regions."],
  ["s_so", "Is it in the South?", "Where", "Census Bureau regions."],
  ["s_we", "Is it in the West?", "Where", "Census Bureau regions."],
  ["newEng", "Is it in New England?", "Where"],
  ["pacisl", "Is it an island in the Pacific?", "Where"],
  ["carib", "Is it in the Caribbean?", "Where"],
  ["missr", "Does the Mississippi River touch it?", "Where"],
  ["coast", "Does it have an ocean or Gulf coast?", "Land", "The Great Lakes don't count."],
  ["atl", "Does it touch the Atlantic?", "Land"],
  ["pac", "Does it touch the Pacific?", "Land"],
  ["gulf", "Is it on the Gulf of Mexico?", "Land", "Also called the Gulf of America."],
  ["glakes", "Does it touch a Great Lake?", "Land"],
  ["canada", "Does it border Canada?", "Land"],
  ["mexico", "Does it border Mexico?", "Land"],
  ["big", "Is it over 100,000 square miles?", "Land"],
  ["nb0", "Does it border no other state?", "Land", "DC counts as a neighbor."],
  ["nb5", "Does it border 5 or more?", "Land", "Counting states and DC."],
  ["p10", "Does it have over 10 million people?", "People"],
  ["p5", "Does it have over 5 million people?", "People"],
  ["p1", "Does it have under 1 million people?", "People"],
  ["orig13", "Was it one of the 13 original colonies?", "History"],
  ["before1800", "Did it become a state before 1800?", "History"],
  ["after1850", "Did it become a state after 1850?", "History"],
  ["n2", "Is its name more than one word?", "Name"],
  ["nNew", "Does its name start with 'New'?", "Name"],
  ["ncomp", "Does its name have North, South or West in it?", "Name"],
  ["nvow", "Does its name start with a vowel?", "Name"],
];

// Fact cards for the AI question reader: capital | largest city | nickname.
const S_CARDS = {
  AL: ["Montgomery", "Huntsville", "Yellowhammer State; Heart of Dixie"], AK: ["Juneau", "Anchorage", "The Last Frontier"],
  AZ: ["Phoenix", "Phoenix", "Grand Canyon State"], AR: ["Little Rock", "Little Rock", "The Natural State"],
  CA: ["Sacramento", "Los Angeles", "Golden State"], CO: ["Denver", "Denver", "Centennial State"],
  CT: ["Hartford", "Bridgeport", "Constitution State"], DE: ["Dover", "Wilmington", "First State"],
  FL: ["Tallahassee", "Jacksonville", "Sunshine State"], GA: ["Atlanta", "Atlanta", "Peach State"],
  HI: ["Honolulu", "Honolulu", "Aloha State"], ID: ["Boise", "Boise", "Gem State"],
  IL: ["Springfield", "Chicago", "Prairie State; Land of Lincoln"], IN: ["Indianapolis", "Indianapolis", "Hoosier State"],
  IA: ["Des Moines", "Des Moines", "Hawkeye State"], KS: ["Topeka", "Wichita", "Sunflower State"],
  KY: ["Frankfort", "Louisville", "Bluegrass State"], LA: ["Baton Rouge", "New Orleans", "Pelican State"],
  ME: ["Augusta", "Portland", "Pine Tree State"], MD: ["Annapolis", "Baltimore", "Old Line State"],
  MA: ["Boston", "Boston", "Bay State"], MI: ["Lansing", "Detroit", "Great Lakes State; Wolverine State"],
  MN: ["Saint Paul", "Minneapolis", "North Star State; Land of 10,000 Lakes"], MS: ["Jackson", "Jackson", "Magnolia State"],
  MO: ["Jefferson City", "Kansas City", "Show-Me State"], MT: ["Helena", "Billings", "Treasure State"],
  NE: ["Lincoln", "Omaha", "Cornhusker State"], NV: ["Carson City", "Las Vegas", "Silver State"],
  NH: ["Concord", "Manchester", "Granite State"], NJ: ["Trenton", "Newark", "Garden State"],
  NM: ["Santa Fe", "Albuquerque", "Land of Enchantment"], NY: ["Albany", "New York City", "Empire State"],
  NC: ["Raleigh", "Charlotte", "Tar Heel State"], ND: ["Bismarck", "Fargo", "Peace Garden State"],
  OH: ["Columbus", "Columbus", "Buckeye State"], OK: ["Oklahoma City", "Oklahoma City", "Sooner State"],
  OR: ["Salem", "Portland", "Beaver State"], PA: ["Harrisburg", "Philadelphia", "Keystone State"],
  RI: ["Providence", "Providence", "Ocean State"], SC: ["Columbia", "Charleston", "Palmetto State"],
  SD: ["Pierre", "Sioux Falls", "Mount Rushmore State"], TN: ["Nashville", "Nashville", "Volunteer State"],
  TX: ["Austin", "Houston", "Lone Star State"], UT: ["Salt Lake City", "Salt Lake City", "Beehive State"],
  VT: ["Montpelier", "Burlington", "Green Mountain State"], VA: ["Richmond", "Virginia Beach", "Old Dominion"],
  WA: ["Olympia", "Seattle", "Evergreen State"], WV: ["Charleston", "Charleston", "Mountain State"],
  WI: ["Madison", "Milwaukee", "Badger State"], WY: ["Cheyenne", "Cheyenne", "Equality State; Cowboy State"],
  DC: ["(it is the national capital itself)", "Washington", "the District"],
  PR: ["San Juan", "San Juan", "Island of Enchantment"], GU: ["Hagåtña", "Dededo", "Where America's Day Begins"],
  AS: ["Pago Pago", "Tafuna", ""], VI: ["Charlotte Amalie", "Charlotte Amalie", "America's Paradise"],
  MP: ["Saipan (Capitol Hill)", "Saipan", ""],
};
function stateCard(e) {
  const [cap, big, nick] = S_CARDS[e.id] || [];
  const kind = e.f.has("st") ? "U.S. state" : e.f.has("terr") ? "U.S. territory" : "federal district (not a state or territory)";
  const reg = { s_ne: "Northeast", s_mw: "Midwest", s_so: "South", s_we: "West" };
  const region = Object.keys(reg).find(k => e.f.has(k));
  const lines = [
    `${e.name}: ${kind}.`,
    cap ? `Capital: ${cap}. Largest city: ${big}.` : "",
    nick ? `Nickname: ${nick}.` : "",
    region ? `Census region: ${reg[region]}.` : "Not in any Census region.",
    e.nb.length ? `Borders: ${e.nb.map(id => (S_RAW.find(r => r[0] === id) || [, id])[1]).join(", ")}.` : "Borders no other state.",
  ];
  const y = (S_RAW.find(r => r[0] === e.id) || [])[5];
  if (y) lines.push(`Became a state in ${y}.`);
  const sf = typeof STATE_FLAGS !== "undefined" ? STATE_FLAGS[e.id] : "";
  if (sf) lines.push(`Flag: ${sf}`);
  return lines.filter(Boolean).join(" ");
}

function buildStates() {
  const ents = S_RAW.map(([id, name, al, kind, reg, year, nbs]) => {
    const f = new Set();
    if (kind === "S") f.add("st");
    if (kind === "T") f.add("terr");
    if (reg) f.add("s_" + reg);
    for (const k in S_LISTS) if (S_LISTS[k].has(id)) f.add(k);
    if (year && year < 1800) f.add("before1800");
    if (year > 1850) f.add("after1850");
    const nb = nbs ? nbs.split(" ") : [];
    if (!nb.length) f.add("nb0");
    if (nb.length >= 5) f.add("nb5");
    const plain = name.replace(/\./g, "");
    if (plain.includes(" ")) f.add("n2");
    if (/^New /.test(name)) f.add("nNew");
    if (/\b(North|South|West)\b/.test(name)) f.add("ncomp");
    if (/^[AEIOU]/.test(name)) f.add("nvow");
    return { id, name, aliases: al ? al.split("|") : [], f, nb, notes: S_NOTES[id] || {} };
  });
  for (const e of ents) e.card = stateCard(e);
  return {
    key: "states", label: "US states", noun: "state or territory", symbol: "🇺🇸",
    ents, questions: S_QUESTIONS.map(([k, t, g, hint]) => ({ k, t, g, hint })),
    borderText: n => `Does it border ${n}?`,
    rules: [
      "The list is the 50 states, Washington, D.C., and the 5 inhabited territories: Puerto Rico, Guam, American Samoa, the U.S. Virgin Islands and the Northern Mariana Islands.",
      "Regions follow the Census Bureau. DC counts as the South. Territories aren't in any region.",
      "Corners don't count as borders, so Arizona doesn't border Colorado at Four Corners.",
      "Population cutoffs use recent estimates.",
    ],
  };
}

/* ---------------- INDIAN STATES AND UNION TERRITORIES ---------------- */

// code, name, aliases, kind (S=state, U=union territory), zone, year it became a state (0 for UTs), neighbours
// Zones follow India's Zonal Councils. Borders follow the areas India administers.
const I_RAW = [
  ["AP", "Andhra Pradesh", "", "S", "s", 1956, "OD CG TS KA TN PY"],
  ["AR", "Arunachal Pradesh", "", "S", "ne", 1987, "AS NL"],
  ["AS", "Assam", "", "S", "ne", 1950, "AR NL MN MZ TR ML WB"],
  ["BR", "Bihar", "", "S", "e", 1950, "UP JH WB"],
  ["CG", "Chhattisgarh", "", "S", "c", 2000, "UP JH OD AP TS MH MP"],
  ["GA", "Goa", "", "S", "w", 1987, "MH KA"],
  ["GJ", "Gujarat", "", "S", "w", 1960, "RJ MP MH DD"],
  ["HR", "Haryana", "", "S", "n", 1966, "PB HP RJ UP DL CH"],
  ["HP", "Himachal Pradesh", "", "S", "n", 1971, "JK LA PB HR UK"],
  ["JH", "Jharkhand", "", "S", "e", 2000, "BR UP CG OD WB"],
  ["KA", "Karnataka", "Mysore State", "S", "s", 1956, "GA MH TS AP TN KL"],
  ["KL", "Kerala", "", "S", "s", 1956, "KA TN PY"],
  ["MP", "Madhya Pradesh", "", "S", "c", 1956, "RJ UP CG MH GJ"],
  ["MH", "Maharashtra", "", "S", "w", 1960, "GJ MP CG TS KA GA DD"],
  ["MN", "Manipur", "", "S", "ne", 1972, "NL AS MZ"],
  ["ML", "Meghalaya", "", "S", "ne", 1972, "AS"],
  ["MZ", "Mizoram", "", "S", "ne", 1987, "AS MN TR"],
  ["NL", "Nagaland", "", "S", "ne", 1963, "AS AR MN"],
  ["OD", "Odisha", "Orissa", "S", "e", 1950, "WB JH CG AP"],
  ["PB", "Punjab", "", "S", "n", 1966, "JK HP HR RJ CH"],
  ["RJ", "Rajasthan", "", "S", "n", 1950, "PB HR UP MP GJ"],
  ["SK", "Sikkim", "", "S", "ne", 1975, "WB"],
  ["TN", "Tamil Nadu", "Madras State", "S", "s", 1950, "KL KA AP PY"],
  ["TS", "Telangana", "TG", "S", "s", 2014, "MH CG AP KA"],
  ["TR", "Tripura", "", "S", "ne", 1972, "AS MZ"],
  ["UP", "Uttar Pradesh", "", "S", "c", 1950, "UK HR DL RJ MP CG JH BR"],
  ["UK", "Uttarakhand", "Uttaranchal", "S", "c", 2000, "HP UP"],
  ["WB", "West Bengal", "Bengal", "S", "e", 1950, "SK AS BR JH OD"],
  ["AN", "Andaman and Nicobar Islands", "Andaman|Andamans|Nicobar", "U", "", 0, ""],
  ["CH", "Chandigarh", "", "U", "n", 0, "PB HR"],
  ["DD", "Dadra and Nagar Haveli and Daman and Diu", "Daman and Diu|Dadra and Nagar Haveli|Daman|Diu|DNHDD", "U", "w", 0, "GJ MH"],
  ["DL", "Delhi", "New Delhi|NCT|National Capital Territory", "U", "n", 0, "HR UP"],
  ["JK", "Jammu and Kashmir", "J&K|Kashmir|Jammu", "U", "n", 0, "LA HP PB"],
  ["LA", "Ladakh", "", "U", "n", 0, "JK HP"],
  ["LD", "Lakshadweep", "", "U", "", 0, ""],
  ["PY", "Puducherry", "Pondicherry|Pondy", "U", "s", 0, "AP TN KL"],
];

// capital | official languages | other facts for the AI reader's fact card
const I_CARDS = {
  AP: ["Amaravati (Hyderabad was the shared capital until 2024)", "Telugu", "Largest city: Visakhapatnam. Formed in its current shape in 2014, when Telangana split off."],
  AR: ["Itanagar", "English", "The easternmost state. China claims most of it as 'South Tibet'; India administers it."],
  AS: ["Dispur (in Guwahati)", "Assamese, Bodo, Bengali (in the Barak Valley)", "Largest city: Guwahati. Famous for tea and the one-horned rhino (Kaziranga). The Brahmaputra flows through it."],
  BR: ["Patna", "Hindi, Urdu", "Largest city: Patna. Bodh Gaya, where the Buddha is said to have reached enlightenment, is here. The Ganges flows through it."],
  CG: ["Raipur (Nava Raipur is being built as the new capital)", "Hindi, Chhattisgarhi", "Created in 2000 from Madhya Pradesh. Largest city: Raipur."],
  GA: ["Panaji", "Konkani, Marathi", "The smallest state by area. A Portuguese colony until 1961. Famous for beaches."],
  GJ: ["Gandhinagar", "Gujarati, Hindi", "Largest city: Ahmedabad. Has India's longest coastline. Birthplace of Mahatma Gandhi (Porbandar). Home to the Gir lions."],
  HR: ["Chandigarh (shared with Punjab)", "Hindi, Punjabi", "Largest city: Faridabad. Gurugram is here. Surrounds Delhi on three sides."],
  HP: ["Shimla (winter capital: Dharamshala)", "Hindi, Sanskrit", "Largest city: Shimla. A Himalayan state with hill stations such as Manali."],
  JH: ["Ranchi", "Hindi", "Created in 2000 from Bihar. Rich in coal and minerals. Jamshedpur, home of Tata Steel, is here."],
  KA: ["Bengaluru", "Kannada", "Largest city: Bengaluru, India's tech hub. Called Mysore State until 1973. Hampi's ruins are here."],
  KL: ["Thiruvananthapuram", "Malayalam", "Known for backwaters, high literacy and coconut palms. Kochi is a major port."],
  MP: ["Bhopal", "Hindi", "Largest city: Indore. The 'heart of India', with many tiger reserves and the Khajuraho temples."],
  MH: ["Mumbai (winter capital: Nagpur)", "Marathi", "Largest city: Mumbai, India's financial capital and home of Bollywood. Second most populous state."],
  MN: ["Imphal", "Meitei (Manipuri), English", "Largest city: Imphal. Loktak Lake, with floating islands, is here. Borders Myanmar."],
  ML: ["Shillong", "English (Khasi and Garo also recognised)", "Largest city: Shillong. Mawsynram and Cherrapunji, among the wettest places on Earth, are here."],
  MZ: ["Aizawl", "Mizo, English", "Largest city: Aizawl. Mostly Christian, with one of India's highest literacy rates."],
  NL: ["Kohima", "English", "Largest city: Dimapur. Known for its many Naga tribes and the Hornbill Festival."],
  OD: ["Bhubaneswar", "Odia", "Largest city: Bhubaneswar. Konark Sun Temple and Puri's Jagannath Temple are here. Renamed from Orissa in 2011."],
  PB: ["Chandigarh (shared with Haryana)", "Punjabi", "Largest city: Ludhiana. Amritsar's Golden Temple is here. Majority Sikh state."],
  RJ: ["Jaipur", "Hindi", "Largest state by area. Largest city: Jaipur. Most of the Thar Desert is here."],
  SK: ["Gangtok", "Nepali, Sikkimese (Bhutia), Lepcha, English and others", "Least populous state. Kangchenjunga, India's highest peak, is on its border with Nepal. Joined India in 1975."],
  TN: ["Chennai", "Tamil", "Largest city: Chennai. Called Madras State until 1969. Known for Dravidian temples such as Madurai's Meenakshi Temple."],
  TS: ["Hyderabad", "Telugu, Urdu", "Newest state, created in 2014 from Andhra Pradesh. Largest city: Hyderabad."],
  TR: ["Agartala", "Bengali, Kokborok", "Largest city: Agartala. Surrounded on three sides by Bangladesh."],
  UP: ["Lucknow", "Hindi, Urdu", "Most populous state. The Taj Mahal (Agra) and Varanasi are here. The Ganges flows through it."],
  UK: ["Dehradun (summer capital: Gairsain)", "Hindi, Sanskrit", "Created in 2000 from Uttar Pradesh. The Ganges begins here (Gangotri). Largest city: Dehradun."],
  WB: ["Kolkata", "Bengali, Nepali and others", "Largest city: Kolkata. Includes Darjeeling in the Himalayas and the Sundarbans mangroves."],
  AN: ["Sri Vijaya Puram (formerly Port Blair)", "Hindi, English", "Island chain in the Bay of Bengal, closer to Myanmar and Indonesia than to mainland India."],
  CH: ["Chandigarh", "English, Hindi, Punjabi", "A planned city designed by Le Corbusier. Capital of both Punjab and Haryana."],
  DD: ["Daman", "Gujarati, Hindi, Marathi, English", "Created in 2020 by merging two union territories. Former Portuguese colonies until 1954 (Dadra and Nagar Haveli) and 1961 (Daman and Diu)."],
  DL: ["New Delhi", "Hindi, English, Urdu, Punjabi", "Home to the national capital, New Delhi. Red Fort, Qutub Minar and India Gate are here."],
  JK: ["Srinagar (summer), Jammu (winter)", "Kashmiri, Dogri, Urdu, Hindi, English", "Became a union territory in 2019. The Kashmir Valley and Dal Lake are here."],
  LA: ["Leh", "English, Hindi, Urdu, Bhoti, Purgi", "Became a union territory in 2019. High-altitude cold desert; Pangong Lake is here."],
  LD: ["Kavaratti", "Malayalam, English", "Coral islands in the Arabian Sea. The smallest union territory by area and population."],
  PY: ["Puducherry", "Tamil, Telugu, Malayalam, French, English", "A former French colony, made of four separate districts (Puducherry, Karaikal, Mahé, Yanam) inside three states."],
};

const I_LISTS = {
  coast: L("AP GA GJ KA KL MH OD TN WB DD PY AN LD"),
  island: L("AN LD"),
  ganga: L("UK UP BR JH WB"),
  himalaya: L("JK LA HP UK SK AR WB"),
  sisters: L("AR AS MN ML MZ NL TR"),
  b_pak: L("GJ RJ PB JK LA"),
  b_chn: L("LA HP UK SK AR"),
  b_npl: L("UK UP BR WB SK"),
  b_btn: L("SK WB AS AR"),
  b_bgd: L("WB AS ML TR MZ"),
  b_mmr: L("AR NL MN MZ"),
  hindi: L("BR CG HR HP JH MP RJ UP UK DL"),
  dravid: L("AP KA KL TN TS PY LD"),
  p100: L("UP MH BR"),
  p50: L("UP MH BR WB MP TN RJ KA GJ"),
  p1: L("SK AN LD DD LA"),
  big: L("RJ MP MH UP GJ KA AP OD"),
  new2000: L("CG JH UK TS"),
  french: L("PY"),
  portuguese: L("GA DD"),
};

const I_NOTES = {
  LA: { b_pak: "Ladakh's border with Pakistan is the Line of Control (with Pakistan-administered Gilgit-Baltistan), not a settled border: counted as yes.", b_chn: "The border with China is the Line of Actual Control, not a settled border: counted as yes." },
  JK: { b_pak: "Much of it is the Line of Control rather than a settled border: counted as yes." },
  AR: { b_chn: "The McMahon Line, which China doesn't accept: counted as yes." },
  WB: { himalaya: "Only the Darjeeling hills in the far north: counted as yes." },
  AP: { p50: "About 49 million at the 2011 census, just under the line: counted as no." },
  GJ: { hindi: "Gujarati is the main language, though Hindi is also used officially: counted as no." },
};

const I_QUESTIONS = [
  ["st", "Is it a state?", "Status"],
  ["ut", "Is it a union territory?", "Status"],
  ["z_n", "Is it in North India?", "Where", "India's Zonal Councils: J&K, Ladakh, Himachal, Punjab, Haryana, Rajasthan, Delhi, Chandigarh."],
  ["z_c", "Is it in Central India?", "Where", "India's Zonal Councils: Uttar Pradesh, Uttarakhand, Madhya Pradesh, Chhattisgarh."],
  ["z_e", "Is it in East India?", "Where", "India's Zonal Councils: Bihar, Jharkhand, Odisha, West Bengal."],
  ["z_w", "Is it in West India?", "Where", "India's Zonal Councils: Gujarat, Maharashtra, Goa, Dadra and Nagar Haveli and Daman and Diu."],
  ["z_s", "Is it in South India?", "Where", "India's Zonal Councils: Andhra Pradesh, Telangana, Karnataka, Kerala, Tamil Nadu, Puducherry."],
  ["z_ne", "Is it in Northeast India?", "Where", "The Seven Sisters plus Sikkim."],
  ["sisters", "Is it one of the Seven Sisters?", "Where"],
  ["coast", "Does it have a coastline?", "Land"],
  ["island", "Is it made of islands?", "Land"],
  ["ganga", "Does the Ganges flow through it?", "Land"],
  ["himalaya", "Is part of it in the Himalayas?", "Land"],
  ["big", "Is it over 150,000 km²?", "Land"],
  ["b_pak", "Does it border Pakistan?", "Neighbours"],
  ["b_chn", "Does it border China?", "Neighbours"],
  ["b_npl", "Does it border Nepal?", "Neighbours"],
  ["b_btn", "Does it border Bhutan?", "Neighbours"],
  ["b_bgd", "Does it border Bangladesh?", "Neighbours"],
  ["b_mmr", "Does it border Myanmar?", "Neighbours"],
  ["abroad", "Does it border another country?", "Neighbours"],
  ["nb5", "Does it border 5 or more states or territories?", "Neighbours"],
  ["hindi", "Is Hindi its main official language?", "People"],
  ["dravid", "Is its main language Dravidian (Tamil, Telugu, Kannada, Malayalam)?", "People"],
  ["p100", "Did it have over 100 million people (2011 census)?", "People"],
  ["p50", "Did it have over 50 million people (2011 census)?", "People"],
  ["p1", "Did it have under 1 million people (2011 census)?", "People"],
  ["new2000", "Is it a state created in 2000 or later?", "History"],
  ["portuguese", "Was it a Portuguese colony?", "History"],
  ["french", "Was it a French colony?", "History"],
  ["n2", "Is its name more than one word?", "Name"],
  ["npradesh", "Does its name end in 'Pradesh'?", "Name"],
];

function buildIndia() {
  const zones = { n: "z_n", c: "z_c", e: "z_e", w: "z_w", s: "z_s", ne: "z_ne" };
  const ents = I_RAW.map(([id, name, al, kind, zone, year, nbs]) => {
    const f = new Set();
    f.add(kind === "S" ? "st" : "ut");
    if (zone) f.add(zones[zone]);
    for (const k in I_LISTS) if (I_LISTS[k].has(id)) f.add(k);
    if (["b_pak", "b_chn", "b_npl", "b_btn", "b_bgd", "b_mmr"].some(k => f.has(k))) f.add("abroad");
    const nb = nbs ? nbs.split(" ") : [];
    if (nb.length >= 5) f.add("nb5");
    if (name.includes(" ")) f.add("n2");
    if (/ Pradesh$/.test(name)) f.add("npradesh");
    return { id, name, aliases: al ? al.split("|") : [], f, nb, notes: Object.assign({}, I_NOTES[id] || {}, kind === "U" ? { new2000: "A union territory, not a state: no." } : {}), year };
  });
  const byId = Object.fromEntries(ents.map(e => [e.id, e]));
  const zname = { z_n: "North India", z_c: "Central India", z_e: "East India", z_w: "West India", z_s: "South India", z_ne: "Northeast India" };
  const abroad = { b_pak: "Pakistan", b_chn: "China", b_npl: "Nepal", b_btn: "Bhutan", b_bgd: "Bangladesh", b_mmr: "Myanmar" };
  for (const e of ents) {
    const [cap, langs, more] = I_CARDS[e.id] || [];
    const z = Object.keys(zname).find(k => e.f.has(k));
    const ab = Object.keys(abroad).filter(k => e.f.has(k)).map(k => abroad[k]);
    e.card = [
      `${e.name}: ${e.f.has("st") ? "an Indian state" : "an Indian union territory"}${e.year ? `, a state since ${e.year}` : ""}.`,
      cap ? `Capital: ${cap}.` : "", langs ? `Official languages: ${langs}.` : "",
      z ? `Zone: ${zname[z]}.` : "Not in any of the mainland zones (an island territory).",
      e.nb.length ? `Borders these states/territories: ${e.nb.map(id => byId[id].name).join(", ")}.` : "Borders no other state or territory.",
      ab.length ? `Borders these countries: ${ab.join(", ")}.` : "Doesn't border another country by land.",
      e.f.has("coast") ? "Has a coastline." : "Has no coastline.",
      more || "",
    ].filter(Boolean).join(" ");
  }
  return {
    key: "india", label: "Indian states", noun: "state or territory", symbol: "🇮🇳",
    ents, questions: I_QUESTIONS.map(([k, t, g, hint]) => ({ k, t, g, hint })),
    borderText: n => `Does it border ${n}?`,
    rules: [
      "The list is India's 28 states and 8 union territories.",
      "Zones follow India's Zonal Councils. The island territories aren't in any zone.",
      "Borders follow the areas India administers. Disputed borders (the Line of Control and the Line of Actual Control) count as borders.",
      "Population cutoffs use the 2011 census, the most recent one.",
    ],
  };
}
