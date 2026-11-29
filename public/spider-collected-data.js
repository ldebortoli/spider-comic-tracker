const collectedAsOf = "2026-11-29";
const collectedIssuesPerBook = [18, 26];

const paniniSpain = "https://www.panini.es/shp_esp_es/";
const paniniCatalog = "https://www.panini.es/media/paniniFiles/";
const collectedRuns = [
  { id: "web", title: "Web of Spider-Man", years: "1985–1995", total: 129 },
  { id: "amazing", title: "The Amazing Spider-Man", years: "1963–1998", total: 441 },
  { id: "spectacular", title: "Peter Parker, The Spectacular Spider-Man", years: "1976–1998", total: 263 },
  { id: "team", title: "Marvel Team-Up", years: "1972–1985", total: 150 },
  { id: "spider", title: "Spider-Man / Peter Parker: Spider-Man", years: "1990–1998", total: 98 }
];

// Ranges are from the cited Spanish edition and keyed by the original US run.
// Partial stories are tracked separately from complete regular issues.
const collectedBooks = [
  {
    title: "La Telaraña de Spiderman: El nombre de La Rosa",
    line: "Marvel Héroes", date: "2026-11-26", pages: 856, featured: true,
    source: paniniSpain + "marvel-h-roes-la-telara-a-de-spiderman-el-nombre-de-la-rosa-sclmh236-es01.html",
    distributor: "https://www.sddistribuciones.com/cmh-136-la-telarana-de-spiderman-el-nombre-de-la-rosa-id-mexsclmh236",
    issues: { web: "71-100" },
    extras: { web: "Web of Spider-Man Annual #9 + Ghost Rider/Blaze: Spirits of Vengeance #5–6" }
  },
  {
    title: "La Telaraña de Spiderman: Ley y Orden",
    line: "Marvel Héroes", source: "https://tiendapanini.com.ar/marvel-heroes-la-telarana-de-spiderman-hc-01-ley-y-orden",
    issues: { web: "1-24", amazing: "268" }
  },
  {
    title: "La Telaraña de Spiderman: Mudanza",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-la-telara-a-de-spiderman-mudanza-sclmh218-es01.html",
    issues: { web: "25-30,34,37-46,49" }
  },
  {
    title: "El Asombroso Spiderman: La leyenda empieza de nuevo",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-asombroso-spiderman-la-leyenda-empieza-de-nuevo-sclmh089-es01.html",
    issues: { web: "31-33", amazing: "293-310", spectacular: "131-133" }
  },
  {
    title: "El Espectacular Spiderman de Gerry Conway 1 de 3",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-espectacular-spiderman-de-gerry-conway-1-de-3-sclmh223-es01.html",
    issues: { web: "35-36,47-48,50-52", spectacular: "137-152", amazing: "311-313" }
  },
  {
    title: "El Espectacular Spiderman de Gerry Conway 2 de 3",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-espectacular-spiderman-de-gerry-conway-2-de-3-sclmh228-es01.html",
    issues: { web: "53-61", spectacular: "153-160", amazing: "328-329" }
  },
  {
    title: "El Espectacular Spiderman de Gerry Conway 3 de 3",
    line: "Marvel Héroes", source: paniniSpain + "el-espectacular-spiderman-de-gerry-conway-3-sclmh234-es01.html",
    issues: { web: "62-70", spectacular: "161-177" }
  },
  {
    title: "El Asombroso Spiderman: Matanza Máxima",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-asombroso-spiderman-matanza-m-xima-sclmh205-es01.html",
    issues: { web: "101-103", amazing: "366-380", spectacular: "201-203", spider: "35-37" }
  },
  {
    title: "El Asombroso Spiderman 8: Triunfo y tragedia",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-asombroso-spiderman-8-sclmh211-es01.html",
    issues: { web: "112", amazing: "381-393", spectacular: "211", spider: "45" }
  },
  ...[
    ["1-19", "1-sclam092"],
    ["20-38", "2-sclam095"],
    ["39-58", "3-2-edici-n-sclam100"],
    ["59-77", "4-sclam072"],
    ["78-99", "5-sclam084y"],
    ["100-123", "6-sclam125y"],
    ["124-150"],
    ["151-181", "8-sclam155"],
    ["182-202", "9-sclam177y"],
    ["203-223", "10-sclam193y"]
  ].map(([amazing, sku], index) => ({
    title: `El Asombroso Spiderman ${index + 1}`, line: "Marvel Gold",
    source: sku ? paniniSpain + `marvel-gold-el-asombroso-spiderman-${sku}-es01.html`
      : "https://fichas.universomarvel.com/esp/mgaspp107.html",
    issues: { amazing }
  })),
  ...[
    ["224-251", "de Roger Stern y John Romita Jr.", "de-roger-stern-y-john-romita-jr-sclmh044"],
    ["252-274", "La era del traje negro", "la-era-del-traje-negro-sclmh057", { spectacular: "111", web: "6" }],
    ["275-292", "La identidad del Duende", "la-identidad-del-duende-sclmh058y"],
    ["311-329", "El superhéroe cósmico no mutante", "el-superh-roe-c-smico-no-mutante-sclmh095"],
    ["330-350", "El regreso de los Seis Siniestros", "el-regreso-de-los-seis-siniestros-sclmh098"],
    ["351-365", "El nacimiento de Matanza", "el-nacimiento-de-matanza-sclmh203"]
  ].map(([amazing, subtitle, sku, crossovers]) => ({
    title: `El Asombroso Spiderman: ${subtitle}`, line: "Marvel Héroes",
    source: paniniSpain + `marvel-h-roes-el-asombroso-spiderman-${sku}-es01.html`,
    issues: { amazing, ...crossovers }
  })),
  ...[
    ["1-24", "207"],
    ["25-42", "219"],
    ["43-63", "232"]
  ].map(([spectacular, sku], index) => ({
    title: `Peter Parker, el Espectacular Spiderman ${index + 1}`, line: "Marvel Gold",
    source: paniniSpain + `marvel-gold-peter-parker-el-espectacular-spiderman-${index + 1}-sclam${sku}-es01.html`,
    issues: { spectacular }
  })),
  {
    title: "Peter Parker, el Espectacular Spiderman: Noches de Nueva York",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-peter-parker-el-espectacular-spiderman-noches-de-nueva-york-sclmh052-es01.html",
    issues: { spectacular: "64-89" }
  },
  {
    title: "Peter Parker, el Espectacular Spiderman: Punto de ruptura",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-peter-parker-el-espectacular-spiderman-punto-de-ruptura-sclmh074-es01.html",
    issues: { spectacular: "90-110", web: "1" }
  },
  {
    title: "Peter Parker, el Espectacular Spiderman: La Caza de la Araña",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-peter-parker-el-espectacular-spiderman-la-caza-de-la-ara-a-sclmh080-es01.html",
    issues: { spectacular: "112-130,134-136" }
  },
  {
    title: "El Espectacular Spiderman de J.M. DeMatteis y Sal Buscema",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-espectacular-spiderman-de-j-m-dematteis-y-sal-buscema-sclmh215-es01.html",
    issues: { spectacular: "178-200", spider: "38-40" }, partial: { amazing: "368-370,400" }
  },
  ...[
    ["1-22", "187"],
    ["23-40", "198"],
    ["41-64", "217"],
    ["65-90", "236", "2026-12-03"]
  ].map(([team, sku, date], index) => ({
    title: `Marvel Team-Up ${index + 1}`, line: "Marvel Gold", date,
    source: paniniSpain + `marvel-gold-marvel-team-up-${index + 1}-sclam${sku}-es01.html`,
    issues: { team }
  })),
  {
    title: "La Imposible Patrulla-X 1",
    line: "Biblioteca Marvel Omnibus", source: paniniSpain + "biblioteca-marvel-omnibus-la-imposible-patrulla-x-1-somni033-es01.html",
    issues: { team: "69-70,89" }
  },
  {
    title: "Pantera Negra 1",
    line: "Marvel Gold", source: paniniSpain + "marvel-gold-pantera-negra-1-sclam163-es01.html",
    issues: { team: "100" }
  },
  {
    title: "Spiderman de Todd McFarlane",
    line: "Panini / SD", source: paniniCatalog + "2024-07-NOVEDADES-2-LQ.pdf",
    issues: { spider: "1-14,16" }
  },
  {
    title: "Spiderman de David Michelinie y Erik Larsen",
    line: "Panini / SD", source: paniniCatalog + "septiembrealta.pdf",
    issues: { amazing: "287,324,327,329-350", spider: "15,18-23" }
  }
];
