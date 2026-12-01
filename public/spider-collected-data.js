const collectedAsOf = "2026-11-29";
const collectedIssuesPerBook = [18, 26];

const paniniSpain = "https://www.panini.es/shp_esp_es/";
const paniniCatalog = "https://www.panini.es/media/paniniFiles/";
const universoMarvel = "https://fichas.universomarvel.com/esp/";
const teamAnnual = "marvel-team-up-annual-1";
const webAnnual = "web-of-spider-man-annual-1";
const amazingAnnual = "amazing-spider-man-annual-1";
const amazingAnnualReprintBooks = {
  mgaspp101: "El Asombroso Spiderman 1",
  mgaspp102: "El Asombroso Spiderman 2",
  mgaspdgp: "El Asombroso Spiderman 3: Días de gloria",
  mgaspccp: "El Asombroso Spiderman 4: ¡Crisis en el Campus!",
  mgaspp106: "El Asombroso Spiderman 6: ¡La muerte de Gwen Stacy!",
  mgaspp109: "El Asombroso Spiderman 9: El regreso del ladrón",
  mghomhorghomhorp: "El Hombre Hormiga: ¡El hombre en el hormiguero!"
};
const amazingAnnualReprints = {
  6: [["mgaspp101", "The Amazing Spider-Man #8 · The Amazing Spider-Man Annual #1 · Fantastic Four Annual #1"]],
  7: [["mgaspp101", "The Amazing Spider-Man #1–2 · The Amazing Spider-Man Annual #1"],
    ["mgaspp102", "The Amazing Spider-Man #38"]],
  8: [["mgaspdgp", "The Amazing Spider-Man #46, #50"], ["mghomhorghomhorp", "Tales to Astonish #57"]],
  9: [["mgaspccp", "The Spectacular Spider-Man Magazine #2", 0]],
  12: [["mgaspp106", "The Amazing Spider-Man #119–120", 0], ["mgaspp109", "", 1]]
};
const amazingAnnualShortStories = {
  22: ["sclmh089-es01.html", 2],
  23: ["sclmh095-es01.html", 6]
};
const spectacularAnnual = "spectacular-spider-man-annual-1";
const ultimateAnnual = "ultimate-spider-man-annual-1";
const collectedClassicAnnuals = [
  { id: teamAnnual, name: "Marvel Team-Up Annual", parent: "team", family: "web", order: 0.5, years: "1976–1984", spec: "1-7" },
  { id: webAnnual, name: "Web of Spider-Man Annual", parent: "web", family: "web", order: 1.25, years: "1985–1994", spec: "1-10" },
  { id: amazingAnnual, name: "Amazing Spider-Man Annual", parent: "amazing", family: "amazing", order: 1.25, years: "1964–2001", spec: "1-28,1996-2001" },
  { id: spectacularAnnual, name: "Spectacular Spider-Man Annual", parent: "spectacular", family: "spectacular", order: 1.25, years: "1979–1994", spec: "1-14" }
];
const withFlashback = (id, title, years, last) => ({
  id, title, years, total: last + 1, numbers: [-1, ...Array.from({ length: last }, (_, index) => index + 1)]
});
const collectedRuns = [
  { id: "web", title: "Web of Spider-Man (Vol. 1)", years: "1985–1995", total: 129 },
  withFlashback("amazing", "The Amazing Spider-Man (Vol. 1)", "1963–1998", 441),
  withFlashback("spectacular", "Peter Parker, The Spectacular Spider-Man (Vol. 1)", "1976–1998", 263),
  { id: "team", title: "Marvel Team-Up (Vol. 1)", years: "1972–1985", total: 150 },
  withFlashback("spider", "Spider-Man / Peter Parker: Spider-Man (Vol. 1)", "1990–1998", 98),
  { id: "spider-man-unlimited-1", title: "Spider-Man Unlimited (Vol. 1)", years: "1993–1998", total: 22 },
  ...collectedClassicAnnuals.map(({ id, name, family, order, years, spec }) => {
    const numbers = spec.split(",").flatMap((range) => {
      const [first, last = first] = range.split("-").map(Number);
      return Array.from({ length: last - first + 1 }, (_, index) => first + index);
    });
    return { id, title: name, family, order, years, numbers, total: numbers.length, annual: true };
  })
];

const isTeamUpCollection = (book) => book.primaryFor === "team"
  || (book.line === "Marvel Gold" && /^(?:marvel gold[. :]+)?marvel team-up\s+\d+\b/i.test(book.title));
const isTeamUpRun = (id) => id === "team" || id === teamAnnual;

// Story titles follow the printed contents. The two chapters of Maximum Carnage's finale stay together.
const collectedStoryTitles = {
  [amazingAnnual]: {
    22: [["Se recrudece la guerra de las drogas", "es"], ["El que ríe...", "es"], ["El Alto Evolucionador, capítulo 6: Almas gemelas", "es"]],
    23: [["¡Abominaciones!", "es"], ["Mi trabajo de ciencias", "es"], ["El misterioso sentido arácnido de Spiderman", "es"],
      ["Normas de comportamiento", "es"], ["La lista de los 30 principales supervillanos de Spiderman", "es"],
      ["¡Spidey contra J.J.J.!", "es"], ["La saga de la Corona Serpiente, capítulo 4: Cataclismo", "es"]],
    25: [["La Vendetta Vibránium, parte 1", "es"], ["El origen del Asombroso Spiderman", "es"],
      ["Justicia forajida, parte 1", "es"], ["¡La parada de la muerte!", "es"], ["¡Segunda oportunidad!", "es"]],
    26: [["El asesino de héroes, parte 1", "es"], ["¡Primera muerte!, parte 1", "es"],
      ["El hombre equivocado", "es"], ["Poniendo nota", "es"], ["La luz del mal, parte 1", "es"]],
    27: [["Prepárate para... Anexo", "es"], ["Duelo a muerte", "es"],
      ["Hay que destruir al Lagarto", "es"], ["Separaciones y reuniones", "es"]]
  },
  [spectacularAnnual]: {
    8: [["Un fantasma del pasado", "es"], ["Opposing Forces", "en"], ["The Young Gods Fact Pages!", "en"],
      ["El Alto Evolucionador, capítulo 10: El hijo de la Tierra", "es"]],
    9: [["La serpiente en las sombras", "es"], ["Caída libre", "es"],
      ["Revelaciones de Spiderman: ¡Las 25 mujeres más importantes de mi vida!", "es"], ["Dulce venganza", "es"],
      ["La saga de la Corona Serpiente, capítulo 6: La serpiente de oro", "es"]],
    10: [["La aventura diminuta de Spidey, parte 2: En el Microverso", "es"], ["El Merodeador en: Reflejo pálido", "es"],
      ["La decisión", "es"], ["Lo que hice en mis vacaciones de verano", "es"]],
    11: [["La Vendetta Vibránium, parte 2", "es"], ["Justicia forajida, parte 2", "es"],
      ["¡Obsesionado!", "es"], ["¡Hacer de canguro conlleva una gran responsabilidad!", "es"]],
    12: [["El asesino de héroes, parte 2", "es"], ["¡Primera muerte!, parte 2", "es"],
      ["Los hijos del Tigre", "es"], ["Los diez momentos más embarazosos de Spiderman", "es"], ["La luz del mal, parte 2", "es"]]
  },
  [webAnnual]: {
    4: [["¡Dulce veneno!", "es"], ["Night Stalking!", "en"], ["El Alto Evolucionador, capítulo 8: Todos mis hijos", "es"]],
    5: [["Zona de guerra: Nueva York", "es"], ["Un milagro aleatorio", "es"],
      ["Petey: ¡Las aventuras de Peter Parker antes de convertirse en Spiderman!", "es"], ["Los accesorios más dudosos de Spiderman", "es"],
      ["Una muda plegaria para oídos sordos", "es"], ["La saga de la Corona Serpiente, capítulo 11", "es"]],
    7: [["La Vendetta Vibránium, parte 3", "es"], ["Rauda rivalidad II: La venganza de Demonio Veloz", "es"],
      ["El origen de Veneno", "es"], ["El origen del Duende Verde: Los pecados del padre", "es"],
      ["El origen del Duende: El precio del poder", "es"], ["Justicia forajida, parte 3", "es"]],
    8: [["El asesino de héroes, parte 3", "es"], ["¡Primera muerte!, parte 3", "es"],
      ["Desafío de seguridad", "es"], ["Por el callejón de los recuerdos", "es"], ["La luz del mal, parte 3", "es"]]
  },
  team: {
    100: [["And Introducing—Karma! She Possesses People!", "en"], ["¡Grita venganza!", "es"]]
  },
  "spider-man-unlimited-1": {
    1: [["¡Matanza creciente!", "es"], ["Repetición", "es"], ["¡La larga caída!", "es"]],
    2: [["The Hatred, the Horror and the Hero!", "en"], ["Los sueños de los otros", "es"]]
  }
};

// Ranges are from the cited Spanish edition and keyed by the original US run.
// Partial stories are tracked separately from complete regular issues.
const collectedBooks = [
  ...[
    ["sphumagip", "Spiderman, Hulk & Masacre: Guerra de identidades", "2012-08-17", 104, "amazing-spider-man-annual-2", "38"],
    ["msp1079", "El Asombroso Spiderman 37: Sin vuelta atrás", "2019-05-01", 256, "amazing-spider-man-annual-2", "39"],
    ["sppan2143", "El Asombroso Spiderman 143", "2018-09-01", 120, "amazing-spider-man-annual-4", "42"],
    ["sppan2151", "El Asombroso Spiderman 151", "2019-03-01", 88, "amazing-spider-man-annual-5", "1"],
    ["destinosinfp", "Destinos Infinitos", "2022-02-17", 272, "amazing-spider-man-annual-5", "2", "LGY #44"],
    ["msp1101", "Spiderman Superior 44: Nación Duende", "2020-07-01", 184, "superior-spider-man-annual-1", "2"]
  ].map(([id, title, date, pages, series, spec, legacy]) => ({
    title, date, pages, line: "Panini Comics", readingReference: true, source: universoMarvel + id + ".html",
    cover: universoMarvel + "portadas/" + id + ".jpg", issues: { [series]: spec },
    extras: { [series]: legacy }
  })),
  {
    title: "Amazing Spider-Man 22", line: "Panini Comics Argentina", date: "2026-09-25", pages: 80,
    cover: "https://d22fxaf9t8d39k.cloudfront.net/68d25d30778bdc245f1919cca1c25522a4a8c72b1f3732967ea2668c0e31ea7d29948.jpg",
    source: "https://lacasitadelcoleccionista.empretienda.com.ar/comics/panini-marvel/amazing-spider-man-22",
    readingReference: true, issues: { "amazing-6": "29-30", "amazing-spider-man-annual-6": "1" }
  },
  {
    title: "La Telaraña de Spiderman: El nombre de La Rosa",
    line: "Marvel Héroes", date: "2026-11-26", pages: 856,
    source: paniniSpain + "marvel-h-roes-la-telara-a-de-spiderman-el-nombre-de-la-rosa-sclmh236-es01.html",
    cover: "https://www.panini.es/media/catalog/product/s/c/sclmh236_9791370580551.jpg",
    distributor: "https://www.sddistribuciones.com/cmh-136-la-telarana-de-spiderman-el-nombre-de-la-rosa-id-mexsclmh236",
    issues: { web: "71-100", [webAnnual]: "9" },
    extras: { web: "Web of Spider-Man Annual #9 + Ghost Rider/Blaze: Spirits of Vengeance #5–6" }
  },
  {
    title: "La Telaraña de Spiderman: Ley y Orden",
    line: "Marvel Héroes", source: "https://tiendapanini.com.ar/marvel-heroes-la-telarana-de-spiderman-hc-01-ley-y-orden",
    cover: "https://fichas.universomarvel.com/esp/portadas/cmhp177.jpg",
    issues: { web: "1-24", amazing: "268", [webAnnual]: "1-2" }
  },
  {
    title: "La Telaraña de Spiderman: Mudanza",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-la-telara-a-de-spiderman-mudanza-sclmh218-es01.html",
    issues: { web: "25-30,34,37-46,49", [webAnnual]: "3" },
    partial: { [webAnnual]: "4" }, storyParts: { [webAnnual]: { 4: [0, 1] } }
  },
  {
    title: "El Asombroso Spiderman: La leyenda empieza de nuevo",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-asombroso-spiderman-la-leyenda-empieza-de-nuevo-sclmh089-es01.html",
    issues: { web: "31-33", amazing: "293-310", spectacular: "131-133", [amazingAnnual]: "20" },
    partial: { [amazingAnnual]: "22" }, storyParts: { [amazingAnnual]: { 22: [0, 1] } }
  },
  {
    title: "La Guerra de la Evolución", line: "Marvel Omnibus", pages: 480, isbn: "9788416986958",
    source: "https://fichas.universomarvel.com/esp/momniguerraevolucionp.html",
    cover: "https://fichas.universomarvel.com/esp/portadas/momniguerraevolucionp.jpg",
    issues: {}, partial: { [amazingAnnual]: "22", [spectacularAnnual]: "8", [webAnnual]: "4" },
    storyParts: { [amazingAnnual]: { 22: [0, 2] }, [spectacularAnnual]: { 8: [0, 3] }, [webAnnual]: { 4: [0, 2] } }
  },
  {
    title: "Atlantis Ataca", line: "Marvel Omnibus", pages: 552, isbn: "9788418814174",
    source: "https://fichas.universomarvel.com/esp/momniatlantisatp.html",
    cover: "https://fichas.universomarvel.com/esp/portadas/momniatlantisatp.jpg",
    issues: {}, partial: { [amazingAnnual]: "23", [spectacularAnnual]: "9", [webAnnual]: "5" },
    storyParts: { [amazingAnnual]: { 23: [0, 6] }, [spectacularAnnual]: { 9: [0, 4] }, [webAnnual]: { 5: [0, 5] } }
  },
  {
    title: "El Espectacular Spiderman de Gerry Conway 1 de 3",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-espectacular-spiderman-de-gerry-conway-1-de-3-sclmh223-es01.html",
    issues: { web: "35-36,47-48,50-52", spectacular: "137-152", amazing: "311-313" },
    partial: { [spectacularAnnual]: "8" }, storyParts: { [spectacularAnnual]: { 8: [0, 1, 2] } }
  },
  {
    title: "El Espectacular Spiderman de Gerry Conway 2 de 3",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-espectacular-spiderman-de-gerry-conway-2-de-3-sclmh228-es01.html",
    issues: { web: "53-61", spectacular: "153-160", amazing: "328-329" },
    partial: { [amazingAnnual]: "23", [spectacularAnnual]: "9", [webAnnual]: "5" },
    storyParts: { [amazingAnnual]: { 23: [0, 1, 3] }, [spectacularAnnual]: { 9: [0, 1, 2, 3] }, [webAnnual]: { 5: [0, 1, 2, 3, 4] } }
  },
  {
    title: "El Espectacular Spiderman de Gerry Conway 3 de 3",
    line: "Marvel Héroes", source: paniniSpain + "el-espectacular-spiderman-de-gerry-conway-3-sclmh234-es01.html",
    issues: { web: "62-70", spectacular: "161-177" }
  },
  {
    title: "El Asombroso Spiderman: El nacimiento de Matanza",
    line: "Marvel Héroes", date: "2021-04-15", pages: 624, isbn: "9788413348582",
    source: paniniSpain + "marvel-h-roes-el-asombroso-spiderman-el-nacimiento-de-matanza-sclmh203-es01.html",
    cover: "https://www.panini.es/media/catalog/product/s/c/sclmh203_1.jpg",
    issues: { amazing: "351-365" },
    partial: { [amazingAnnual]: "25-26", [spectacularAnnual]: "11-12", [webAnnual]: "7-8" },
    storyParts: { [amazingAnnual]: { 25: [0], 26: [0] }, [spectacularAnnual]: { 11: [0], 12: [0] }, [webAnnual]: { 7: [0], 8: [0] } }
  },
  {
    title: "El Asombroso Spiderman: Matanza Máxima",
    line: "Marvel Héroes", date: "2021-09-23", pages: 736,
    source: paniniSpain + "marvel-h-roes-el-asombroso-spiderman-matanza-m-xima-sclmh205-es01.html",
    cover: "https://www.panini.es/media/catalog/product/s/c/sclmh205_1.jpg",
    issues: { web: "101-103", amazing: "366-380", spectacular: "201-203", spider: "35-37", [amazingAnnual]: "27" },
    partial: { "spider-man-unlimited-1": "1-2" },
    storyParts: { "spider-man-unlimited-1": { 1: [0], 2: [0] }, [amazingAnnual]: { 27: [0, 1, 2, 3] } }
  },
  {
    title: "El Asombroso Spiderman 8: Triunfo y tragedia",
    line: "Marvel Héroes", date: "2022-11-24", pages: 744,
    source: paniniSpain + "marvel-h-roes-el-asombroso-spiderman-8-sclmh211-es01.html",
    cover: "https://www.panini.es/media/catalog/product/s/c/sclmh211_0.jpg",
    issues: { web: "112", amazing: "381-393", spectacular: "211", spider: "45", [amazingAnnual]: "28" },
    partial: { "spider-man-unlimited-1": "1-2", [amazingAnnual]: "25-26", [spectacularAnnual]: "11-12", [webAnnual]: "7-8" },
    storyParts: {
      "spider-man-unlimited-1": { 1: [1, 2], 2: [1] },
      [amazingAnnual]: { 25: [1, 2, 3, 4], 26: [1, 2, 3, 4] },
      [spectacularAnnual]: { 11: [1, 2, 3], 12: [1, 2, 3, 4] },
      [webAnnual]: { 7: [1, 2, 3, 4, 5], 8: [1, 2, 3, 4] }
    }
  },
  {
    title: "Las historias jamás contadas de Spiderman",
    line: "Marvel Héroes", date: "2018-04-26", pages: 816, isbn: "9788491673699",
    source: paniniSpain + "marvel-h-roes-las-historias-jam-s-contadas-de-spiderman-sclmh086-es01.html",
    cover: "https://www.panini.es/media/catalog/product/s/c/sclmh086_0_1_xcsiznsbqfwo34eo.jpg",
    issues: { "untold-tales-of-spider-man-1": "-1,1-25", "untold-tales-of-spider-man-annual-1": "1996-1997", [amazingAnnual]: "1997" },
    partial: { "amazing-spider-man-annual-2": "37" }
  },
  ...[
    ["1-19", "1-sclam092", "1"],
    ["20-38", "2-sclam095", "2"],
    ["39-58", "3-2-edici-n-sclam100", "3-4"],
    ["59-77", "4-sclam072", "5"],
    ["78-99", "5-sclam084y"],
    ["100-123", "6-sclam125y"],
    ["124-150"],
    ["151-181", "8-sclam155", "10-11"],
    ["182-202", "9-sclam177y", "13", "1"],
    ["203-223", "10-sclam193y", "14-15"]
  ].map(([amazing, sku, annual, spectacular], index) => ({
    title: `El Asombroso Spiderman ${index + 1}`, line: "Marvel Gold",
    source: sku ? paniniSpain + `marvel-gold-el-asombroso-spiderman-${sku}-es01.html`
      : "https://fichas.universomarvel.com/esp/mgaspp107.html",
    cover: sku ? "" : "https://fichas.universomarvel.com/esp/portadas/mgaspp107.jpg",
    issues: { amazing, ...(annual && { [amazingAnnual]: annual }), ...(spectacular && { [spectacularAnnual]: spectacular }) }
  })),
  {
    title: "El Asombroso Spiderman de Roger Stern y John Romita Jr.: Edición definitiva",
    line: "Marvel Héroes", date: "2016-03-24", pages: 760, isbn: "9788490945179",
    source: "https://fichas.universomarvel.com/esp/cmhp169.html",
    cover: "https://fichas.universomarvel.com/esp/portadas/cmhp169.jpg",
    issues: { amazing: "224-251", [amazingAnnual]: "16-17" }
  },
  ...[
    ["252-274", "La era del traje negro", "la-era-del-traje-negro-sclmh057", { spectacular: "111", web: "6", [amazingAnnual]: "18-19" }],
    ["275-292", "La identidad del Duende", "la-identidad-del-duende-sclmh058y", { [amazingAnnual]: "21", [spectacularAnnual]: "7" }],
    ["311-329", "El superhéroe cósmico no mutante", "el-superh-roe-c-smico-no-mutante-sclmh095", {},
      { [amazingAnnual]: "22-23", [spectacularAnnual]: "10" },
      { [amazingAnnual]: { 23: [0, 1, 2, 3, 4, 5] }, [spectacularAnnual]: { 10: [1] } }],
    ["330-350", "El regreso de los Seis Siniestros", "el-regreso-de-los-seis-siniestros-sclmh098", { [amazingAnnual]: "24", [webAnnual]: "6", [spectacularAnnual]: "10" }]
  ].map(([amazing, subtitle, sku, crossovers, partial, storyParts]) => ({
    title: `El Asombroso Spiderman: ${subtitle}`, line: "Marvel Héroes",
    source: paniniSpain + `marvel-h-roes-el-asombroso-spiderman-${sku}-es01.html`,
    issues: { amazing, ...crossovers }, partial, storyParts
  })),
  ...[
    ["1-24", "207"],
    ["25-42", "219", "1", "13"],
    ["43-63", "232", "2-3"]
  ].map(([spectacular, sku, annual, amazing], index) => ({
    title: `Peter Parker, el Espectacular Spiderman ${index + 1}`, line: "Marvel Gold",
    source: paniniSpain + `marvel-gold-peter-parker-el-espectacular-spiderman-${index + 1}-sclam${sku}-es01.html`,
    issues: { spectacular, ...(annual && { [spectacularAnnual]: annual }), ...(amazing && { [amazingAnnual]: amazing }) }
  })),
  {
    title: "Peter Parker, el Espectacular Spiderman: Noches de Nueva York",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-peter-parker-el-espectacular-spiderman-noches-de-nueva-york-sclmh052-es01.html",
    issues: { spectacular: "64-89" }
  },
  {
    title: "Peter Parker, el Espectacular Spiderman: Punto de ruptura",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-peter-parker-el-espectacular-spiderman-punto-de-ruptura-sclmh074-es01.html",
    issues: { spectacular: "90-110", web: "1", [spectacularAnnual]: "4-5" }
  },
  {
    title: "Peter Parker, el Espectacular Spiderman: La Caza de la Araña",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-peter-parker-el-espectacular-spiderman-la-caza-de-la-ara-a-sclmh080-es01.html",
    issues: { spectacular: "112-130,134-136", [spectacularAnnual]: "6" }
  },
  {
    title: "El Espectacular Spiderman de J.M. DeMatteis y Sal Buscema",
    line: "Marvel Héroes", source: paniniSpain + "marvel-h-roes-el-espectacular-spiderman-de-j-m-dematteis-y-sal-buscema-sclmh215-es01.html",
    issues: { spectacular: "178-200", spider: "38-40", [spectacularAnnual]: "13-14" }, partial: { amazing: "368-370,400" }
  },
  ...[
    ["1-22", "187"],
    ["23-40", "198"],
    ["41-64", "217", "1"]
  ].map(([team, sku, annual], index) => ({
    title: `Marvel Team-Up ${index + 1}`, line: "Marvel Gold", primaryFor: "team",
    source: paniniSpain + `marvel-gold-marvel-team-up-${index + 1}-sclam${sku}-es01.html`,
    issues: { team, ...(annual && { [teamAnnual]: annual }) }
  })),
  {
    title: "Marvel Team-Up 4", line: "Marvel Gold", primaryFor: "team",
    date: "2026-12-03", pages: 624, isbn: "9791370582166",
    source: paniniSpain + "marvel-gold-marvel-team-up-4-sclam236-es01.html",
    cover: "https://www.panini.es/media/catalog/product/s/c/sclam236_9791370582166.jpg",
    issues: { team: "65-90", [teamAnnual]: "2" },
    extras: { team: "Marvel Team-Up Annual #2 + Marvel Treasury Edition #25" }
  },
  {
    title: "La Imposible Patrulla-X 1",
    line: "Biblioteca Marvel Omnibus", source: paniniSpain + "biblioteca-marvel-omnibus-la-imposible-patrulla-x-1-somni033-es01.html",
    issues: { team: "69-70,89" }
  },
  {
    title: "Pantera Negra 1",
    line: "Marvel Gold", source: paniniSpain + "marvel-gold-pantera-negra-1-sclam163-es01.html",
    issues: {}, partial: { team: "100" }, storyParts: { team: { 100: [1] } }
  },
  {
    title: "La Imposible Patrulla-X 2: Días del futuro pasado",
    line: "Marvel Gold", isbn: "9788498858327",
    source: paniniSpain + "marvel-gold-la-imposible-patrulla-x-2-sclam042-es01.html",
    issues: {}, partial: { team: "100" }, storyParts: { team: { 100: [1] } }
  },
  {
    title: "Los Nuevos Mutantes 1: Tercera génesis",
    line: "Marvel Gold", isbn: "9788411019194",
    source: paniniSpain + "marvel-gold-los-nuevos-mutantes-1-sclam166y-es01.html",
    issues: { [teamAnnual]: "6" }, partial: { team: "100" }, storyParts: { team: { 100: [0] } }
  },
  {
    title: "Howard el Pato: Metamorfosis", line: "Marvel Limited Edition", pages: 400, isbn: "9788415830979",
    source: "https://fichas.universomarvel.com/esp/mlehowpatop2.html",
    cover: "https://fichas.universomarvel.com/esp/portadas/mlehowpatop2.jpg",
    issues: { team: "96" }
  },
  {
    title: "Los Defensores 6: La Mano de los Seis Dedos", line: "Marvel Limited Edition", date: "2024-04-11", pages: 504, isbn: "9788418814563",
    source: "https://fichas.universomarvel.com/esp/mledfmanosdp.html",
    cover: "https://fichas.universomarvel.com/esp/portadas/mledfmanosdp.jpg",
    issues: { team: "101" }
  },
  {
    title: "Spiderman de Todd McFarlane",
    line: "Panini / SD", source: paniniCatalog + "2024-07-NOVEDADES-2-LQ.pdf",
    cover: "https://fichas.universomarvel.com/esp/portadas/sptoddmcfp.jpg",
    issues: { spider: "1-14,16" }
  },
  {
    title: "Spiderman de David Michelinie y Erik Larsen",
    line: "Panini / SD", source: paniniCatalog + "septiembrealta.pdf",
    cover: "https://www.milcomics.com/1458859-medium_default/spiderman-de-david-michelinie-y-erik-larsen.jpg",
    issues: { amazing: "287,324,327,329-350", spider: "15,18-23" }
  },
  {
    title: "Universo Spiderman: La Saga Completa",
    line: "Marvel Omnibus", source: paniniSpain + "marvel-omnibus-universo-spiderman-la-saga-completa-somni027-es01.html",
    primaryFor: "superior-spider-man-1", onlyEditionFor: "superior-spider-man-1",
    issues: {
      "amazing-3": "4,7-15", "superior-spider-man-1": "32-33",
      "edge-of-spider-verse-1": "1-5", "spider-verse-1": "1-2", "spider-man-2099-2": "5-8",
      "spider-verse-team-up-1": "1-3", "edge-of-spider-geddon-1": "1-4", "spider-geddon-1": "0-5",
      "peter-parker-the-spectacular-spider-man-1": "311-313", "spider-gwen-ghost-spider-1": "1-4",
      "scarlet-spiders-1": "1-3", "spider-force-1": "1-3", "spider-girls-1": "1-3",
      "vault-of-spiders-1": "1-2"
    }
  },
  {
    title: "El Sensacional Spiderman: La Colección Completa",
    line: "Panini / SD", source: paniniCatalog + "enero26baja.pdf", date: "2026-01-29", pages: 488,
    cover: "https://www.universal-comics.com/imagenes/porreferencia?identidad=3f9b6138-02cb-4b58-bd0f-62e040c8243f&referencia=&ancho=800&alto=800",
    issues: { "sensational-spider-man-2": "23-40" }
  },
  ...[
    ["1-13", "1-smain014"], ["14-27", "2-smain017"],
    ["28-39", "4-smain025"], ["40-46", "5-smain027"], ["47-59", "6-smain029"],
    ["60-71", "7-smain036"], ["72-85", "8-smain039"], ["86-96", "9-smain041", "1-2"], ["97-111", "10-smain043"]
  ].map(([issues, sku, annual]) => ({
    title: `Ultimate Integral. Ultimate Spiderman ${sku.split("-")[0]}`, line: "Ultimate Integral",
    source: paniniSpain + `ultimate-integral-ultimate-spiderman-${sku}-es01.html`,
    issues: { "ultimate-spider-man-1": issues, ...(annual && { [ultimateAnnual]: annual }) }
  })),
  ...[
    ["1-12", "1-smain026", "ultimate-comics-spider-man-1"],
    ["13-18", "2-smain028y", "ultimate-comics-spider-man-1"],
    ["19-28", "3-smain033", "ultimate-comics-spider-man-1"],
    ["1-7", "4-smain038", "miles-morales-ultimate-spider-man-1"],
    ["8-12", "5-smain042", "miles-morales-ultimate-spider-man-1"]
  ].map(([issues, sku, run]) => ({
    title: `Ultimate Integral. Miles Morales: Spiderman ${sku.split("-")[0]}`, line: "Ultimate Integral",
    source: paniniSpain + `ultimate-integral-miles-morales-spiderman-${sku}-es01.html`,
    issues: { [run]: issues,
      ...(run === "miles-morales-ultimate-spider-man-1" && sku.startsWith("4-") ? { "ultimate-spider-man-1": "200", "cataclysm-ultimate-spider-man-1": "1-3" } : {}) }
  })),
  ...[
    ["1-14", paniniSpain + "spiderman-2099-la-colecci-n-completa-1-scolc003-es01.html"],
    ["15-25", paniniSpain + "spiderman-2099-la-colecci-n-completa-2-scolc005-es01.html"],
    ["26-38", paniniSpain + "spiderman-2099-la-colecci-n-completa-3-scolc006-es01.html"],
    ["39-46", "https://fichas.universomarvel.com/esp/sp2099ccp14.html", "https://fichas.universomarvel.com/esp/portadas/sp2099ccp14.jpg"]
  ].map(([issues, source, cover], index) => ({
    title: `Spiderman 2099: La Colección Completa ${index + 1}`, line: "La Colección Completa",
    source, cover, issues: { "spider-man-2099-1": issues, ...(index === 0 ? { "spider-man-2099-annual-1": "1" } : {}) }
  }))
];

if (typeof module === "object") module.exports = { collectedAsOf, collectedRuns, collectedBooks, collectedClassicAnnuals };
