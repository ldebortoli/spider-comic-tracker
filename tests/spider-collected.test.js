const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { test } = require("node:test");
const { JSDOM } = require("jsdom");

function loadSection(t, storedLanguage, { request, visible = false } = {}) {
  const dom = new JSDOM(fs.readFileSync(require.resolve("../public/index.html"), "utf8"), {
    runScripts: "outside-only",
    url: "http://localhost:8787/#tomos-spiderman",
    pretendToBeVisual: visible
  });
  t.after(() => dom.window.close());
  const { document, localStorage, Event } = dom.window;
  if (visible) document.getElementById("tomos-spiderman").hidden = false;
  dom.window.spiderLocalApi = { api: request };
  if (storedLanguage) localStorage.setItem("spider-tracker-collected-language", storedLanguage);
  const context = dom.getInternalVMContext();
  const run = (source) => vm.runInContext(source, context);
  const appSource = fs.readFileSync(require.resolve("../public/app"), "utf8");
  run(appSource.slice(appSource.indexOf("function escapeHtml"), appSource.indexOf("function createLazyEnemyPicker")));
  for (const source of ["spider-collected-data", "spider-clone-saga", "spider-reading-gap", "spider-avengers-guide", "spider-collected"]) {
    const filename = require.resolve(`../public/${source}`);
    vm.runInContext(fs.readFileSync(filename, "utf8"), context, { filename });
  }
  const select = document.getElementById("collected-language");
  return {
    document, select, localStorage, run,
    fire(element, type) { element.dispatchEvent(new Event(type, { bubbles: true })); },
    change(language) {
      select.value = language;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };
}

test("the Avengers guide leads with larger covered editions and preserves illustrated alternatives in each language", (t) => {
  const { document, change, run, fire } = loadSection(t);
  const guide = document.getElementById("collected-avengers-guide");
  const locales = [...document.getElementById("collected-language").options].map(option => option.value);
  assert.deepEqual(Array.from(run("Object.keys(avengersGuideCopy)")), locales);
  for (const locale of locales) {
    assert.deepEqual(Array.from(run(`Object.keys(avengersGuideCopy.${locale})`)), Array.from(run("Object.keys(avengersGuideCopy.es)")));
    assert.equal(run(`avengersGuideCopy.${locale}.parts.length`), 5);
  }
  assert.equal(guide.open, false);
  assert.equal(guide.querySelector("h3").textContent, "Spiderman con los Vengadores");
  assert.ok(guide.compareDocumentPosition(document.getElementById("collected-filter")) & 4);
  const chapters = [...guide.querySelectorAll(".collected-avengers-part")];
  assert.equal(chapters.length, 5);
  assert.ok(chapters.every(chapter => !chapter.open));
  assert.match(chapters[0].textContent, /New Avengers \(2005\) #1–15[\s\S]*9788413349527[\s\S]*9786075820590/);
  const firstShelf = chapters[0].querySelector(":scope > .collected-books");
  const firstCards = [...firstShelf.querySelectorAll(".collected-book")];
  assert.deepEqual(firstCards.filter(card => card.textContent.includes("Marvel Omnibus")).map(card => card.querySelector(".collected-book-range").textContent), [
    "New Avengers (2005) #1–15", "New Avengers (2005) #17–21, #24, #27–38; New Avengers Annual (2006) #1–2",
    "Mighty Avengers (2007) #8, #10", "New Avengers (2005) #41–43, #45, #47; Mighty Avengers (2007) #14; Secret Invasion (2008) #1–2, #4–8",
    "New Avengers (2005) #48–60; Annual #3; The List – Avengers #1; FCBD 2009 Avengers"
  ]);
  assert.match(firstCards[0].textContent, /Marvel Omnibus \/ 560 págs\. \/ ISBN 9788413349527/);
  assert.match(firstCards[0].querySelector(".collected-book-link").href, /panini\.es/);
  assert.match(firstCards[0].querySelector("small a").href, /mercadolibre\.com\.ar/);
  assert.match(firstShelf.textContent, /New Avengers \(2005\) #41–43, #45, #47[\s\S]*9791370134440/);
  const alternatives = chapters[0].querySelector(".collected-avengers-alternatives");
  assert.equal(alternatives.open, false);
  assert.match(alternatives.textContent, /Fuga/);
  assert.ok(alternatives.querySelector(".collected-book img"));
  assert.equal(guide.querySelectorAll(".collected-book").length, 42);
  assert.equal(guide.querySelectorAll(".collected-book img").length, 40);
  assert.ok([...guide.querySelectorAll(".collected-book img")].every(img => img.src.startsWith("https://") && !img.src.includes("placeholder")));
  assert.doesNotMatch(chapters[0].textContent, /8: Illuminati/);
  const announcedCover = chapters[0].querySelector("time").closest(".collected-book").querySelector(".collected-cover");
  assert.equal(chapters[0].querySelector("time").dateTime, "2027-01-28");
  assert.equal(announcedCover.querySelector("img"), null);
  assert.equal(chapters[1].querySelector("time").dateTime, "2027-01-14");
  assert.doesNotMatch(chapters[1].textContent, /La Era de Ultrón/);
  assert.match(chapters[3].textContent, /#7–8, #11, #672–674; Champions \(2016\) #13–14[\s\S]*9788411017367/);
  assert.match(chapters[4].textContent, /#675, #689[\s\S]*Avengers \(2026\) #1/);
  assert.ok([...guide.querySelectorAll("a")].every(link => link.protocol === "https:" && link.rel.includes("noopener")));
  assert.equal(guide.querySelector('[lang="en"][href*="prhcomics"]').lastElementChild.textContent, "Avengers #1: Chip Zdarsky & Marco Checchetto");
  const cover = firstCards[0].querySelector("img");
  fire(cover, "error");
  assert.equal(cover.hidden, true);
  assert.equal(cover.nextElementSibling.hidden, false);
  guide.open = true;
  chapters[0].open = true;
  chapters[3].open = true;
  alternatives.open = true;
  for (const locale of locales) {
    change(locale);
    assert.equal(guide.querySelector("h3").textContent, run(`avengersGuideCopy.${locale}.title`));
    assert.equal(guide.querySelector(".collected-avengers-body > p").textContent, run(`avengersGuideCopy.${locale}.intro`));
    assert.match(guide.querySelector("time").parentElement.textContent, new RegExp(run(`avengersGuideCopy.${locale}.scheduled`)));
    assert.equal(guide.open, true);
    assert.deepEqual([...guide.querySelectorAll(".collected-avengers-part")].map(part => part.open), [true, false, false, true, false]);
    assert.equal(guide.querySelector(".collected-avengers-alternatives").open, true);
  }
});

test("Amazing annual reprints show Spanish references in order and the Marvel Héroes cards identify their missing story", (t) => {
  const { document, change, run } = loadSection(t);
  const annuals = () => document.querySelector('[data-collected-run="amazing-spider-man-annual-1"]');
  const cards = () => [...annuals().querySelectorAll(".collected-books > li")];
  const range = (card) => card.querySelector(".collected-book-range").textContent;
  const titles = (issue) => cards().filter((card) => range(card) === `#${issue}`);
  assert.match(annuals().querySelector(".collected-ranges").textContent, /Faltan\s*#1996, #1998–2001[\s\S]*Reimpresiones\s*#6–9, #12/);
  assert.deepEqual([...annuals().querySelectorAll("summary strong")].map((node) => node.textContent), ["24/34", "5", "5"]);
  assert.deepEqual(cards().slice(2, 14).map(range), ["#3–4", "#5", "#6", "#7", "#7", "#8", "#8", "#9", "#10–11", "#12", "#12", "#13"]);
  assert.match(titles(6)[0].textContent, /Reimpresión[\s\S]*Fantastic Four Annual #1/);
  assert.match(titles(8)[1].textContent, /Hombre Hormiga[\s\S]*Tales to Astonish #57/);
  assert.match(titles(9)[0].textContent, /abrevia la historia original[\s\S]*The Spectacular Spider-Man Magazine #2/);
  assert.match(titles(12)[0].textContent, /The Amazing Spider-Man #119–120/);
  assert.match(titles(12)[1].textContent, /Portada y página de créditos del anual/);
  for (const issue of [6, 7, 8, 9, 12]) {
    for (const card of titles(issue)) assert.match(card.querySelector("img").src, /universomarvel.com\/esp\/portadas\/.+\.jpg$/);
  }
  for (const [issue, main, short, companion] of [
    [22, /La leyenda empieza de nuevo/, /Almas gemelas/, /La Guerra de la Evolución/],
    [23, /El superhéroe cósmico no mutante/, /Cataclismo/, /Atlantis Ataca/]
  ]) {
    const [first, second] = titles(issue);
    assert.match(first.querySelector(".collected-book-link").textContent, main);
    assert.match(first.textContent, new RegExp(`Falta en este tomo · .*${short.source} \\(6 págs\\.\\)`));
    assert.match(second.querySelector(".collected-book-link").textContent, companion);
    assert.match(second.querySelector(".collected-book-stories").textContent, short);
  }
  for (const language of [...document.getElementById("collected-language").options].map((option) => option.value)) {
    change(language);
    const [heading, original, abridged, extras, short] = run(`annualReprintLabels.${language}`);
    assert.ok(annuals().querySelector(".collected-ranges").textContent.includes(heading));
    assert.ok(titles(6)[0].textContent.includes(original));
    assert.ok(titles(9)[0].textContent.includes(abridged));
    assert.ok(titles(12)[1].textContent.includes(extras));
    assert.ok(titles(22)[0].textContent.includes(short));
  }
  const updated = run(`(() => {
    const series = collectedRuns.find((item) => item.id === amazingAnnual);
    const books = [...collectedBooks,
      { title: 'Complete #6', issues: { [amazingAnnual]: '6' } },
      { title: 'Excerpt #7', issues: {}, partial: { [amazingAnnual]: '7' } },
      { title: 'Announced #8', date: '2027-02-02', issues: { [amazingAnnual]: '8' } }];
    const result = summarizeCollectedRun(series, books, collectedAsOf);
    return renderCollectedRun(series, result, collectedCopy.es, (x) => x, true, true);
  })()`);
  assert.match(updated, /Reimpresiones<\/dt><dd>#9, #12/);
  assert.match(updated, /Complete #6/);
  assert.match(updated, /Excerpt #7/);
  assert.match(updated, /Announced #8/);
});

test("the sourced classic runs count unique complete issues and keep excerpts and announcements separate", (t) => {
  const { document, run } = loadSection(t);
  const row = (id) => document.querySelector(`[data-collected-run="${id}"]`);
  const metrics = (id) => [...row(id).querySelectorAll("summary strong")].map((element) => element.textContent);
  const metricTypes = (id) => [...row(id).querySelectorAll("summary [data-metric]")].map(({ dataset }) => dataset.metric);
  assert.deepEqual(metricTypes("amazing"), ["covered", "missing"]);
  assert.deepEqual(metricTypes("amazing-spider-man-annual-1"), ["covered", "missing", "reprints"]);
  assert.deepEqual(metricTypes("team"), ["covered", "missing", "estimate"]);
  assert.equal(row("web").open, false);
  assert.equal(row("web").querySelector(".collected-booklist").open, false);
  assert.equal(row("web").querySelector(".collected-featured"), null);
  assert.match(row("web").querySelector(".collected-book").textContent, /Ley y Orden[\s\S]*#1–24/);
  const cards = [...row("web").querySelectorAll(".collected-booklist .collected-book")];
  const shortCard = (card) => [card.querySelector(".collected-book-link").lastElementChild.textContent.split(": ").at(-1),
    card.querySelector(".collected-book-range").textContent.split(" + ")[0]];
  assert.deepEqual(cards.slice(1, 6).map(shortCard), [
    ["Mudanza", "#25–30"], ["La leyenda empieza de nuevo", "#31–33"],
    ["Mudanza", "#34"], ["El Espectacular Spiderman de Gerry Conway 1 de 3", "#35–36"], ["Mudanza", "#37–46"]
  ]);
  const rosa = cards.find((card) => card.textContent.includes("El nombre de La Rosa"));
  assert.match(rosa.textContent, /El nombre de La Rosa[\s\S]*#71–100 \+ Web of Spider-Man Annual #9[\s\S]*856 págs\./);
  assert.match(rosa.querySelector("img").src, /panini\.es\/media\/catalog/);
  assert.deepEqual(metrics("web"), ["104/129", "25", "1–2"]);
  assert.match(row("web").querySelector(".collected-ranges").textContent, /#1–103, #112[\s\S]+#104–111, #113–129/);
  assert.deepEqual(metrics("amazing"), ["393/442", "49"]);
  assert.match(row("amazing").querySelector(".collected-ranges").textContent, /Solo fragmentos\s*#400/);
  assert.deepEqual(metrics("spectacular"), ["204/264", "60"]);
  assert.deepEqual(metrics("team"), ["64/150", "86", "3–4"]);
  assert.match(row("team").querySelector(".collected-ranges").textContent, /Ya anunciados\s*#65–90/);
  assert.deepEqual(metrics("spider"), ["29/99", "70"]);
  const teamCards = [...row("team").querySelectorAll(".collected-book")];
  const team4 = teamCards.find((card) => card.querySelector(".collected-book-link")?.lastElementChild.textContent === "Marvel Team-Up 4");
  assert.deepEqual(teamCards.slice(0, 4).map(shortCard), [
    ["Marvel Team-Up 1", "#1–22"], ["Marvel Team-Up 2", "#23–40"],
    ["Marvel Team-Up 3", "#41–64"], ["Marvel Team-Up 4", "#65–90"]
  ]);
  assert.match(team4.textContent, /#65–90 \+ Marvel Team-Up Annual #2 \+ Marvel Treasury Edition #25/);
  assert.match(team4.querySelector(".collected-book-alternatives").textContent, /#69–70, #89 · La Imposible Patrulla-X 1/);
  assert.equal(team4.querySelector(".collected-book-alternatives").open, false);
  const pendingRanges = (id) => [...row(id).querySelectorAll(".collected-book-missing .collected-book-range")].map(el => el.textContent);
  assert.deepEqual(pendingRanges("web"), ["#104–111", "#113–129"]);
  assert.deepEqual(pendingRanges("team"), ["#91–115", "#116–150"]);
  const next = teamCards.find((card) => card.querySelector(".collected-book-range").textContent === "#91–115");
  assert.match(next.textContent, /Marvel Team-Up 5 \(estimado\)/);
  assert.match(next.textContent, /#96 · Howard el Pato[\s\S]*Publicado en otro tomo/);
  assert.match(next.textContent, /#101 · Los Defensores[\s\S]*Publicado en otro tomo/);
  assert.match(next.textContent, /#100 · Pantera Negra[\s\S]*Solo fragmentos/);
  assert.match(next.textContent, /Nuevos Mutantes[\s\S]*And Introducing—Karma!/);
  assert.match(next.textContent, /Pantera Negra[\s\S]*¡Grita venganza!/);
  for (const card of row("team").querySelectorAll(".collected-book-missing")) {
    assert.match(card.textContent, /\?[\s\S]*Falta publicar/);
    assert.equal(card.querySelector(".collected-cover").getAttribute("aria-hidden"), "true");
  }
  assert.deepEqual(metrics("marvel-team-up-annual-1"), ["1/7", "6"]);
  const webAnnuals = row("web-of-spider-man-annual-1");
  assert.match(webAnnuals.querySelector(".collected-ranges").textContent, /Cubiertos\s*#1–9[\s\S]*Faltan\s*#10/);
  assert.deepEqual(pendingRanges("web-of-spider-man-annual-1"), ["#10"]);
  for (const [series, range, storyCounts] of [
    ["web", "#7–8", [5, 4]], ["amazing", "#25–26", [4, 4]], ["spectacular", "#11–12", [3, 4]]
  ]) {
    const annuals = row(`${series}-spider-man-annual-1`.replace(/^web-/, "web-of-"));
    const shared = [...annuals.querySelectorAll(".collected-book")].filter((card) =>
      card.querySelector(".collected-book-range").textContent === range && /Repartido entre tomos/.test(card.textContent));
    assert.deepEqual(shared.map(shortCard), [["El nacimiento de Matanza", range], ["Triunfo y tragedia", range]]);
    assert.deepEqual(shared.map((card) => [...card.querySelectorAll(".collected-book-stories li")].map((entry) => entry.querySelectorAll("span").length)),
      [[1, 1], storyCounts]);
    assert.match(shared[0].textContent, /La Vendetta Vibránium[\s\S]*El asesino de héroes/);
    assert.match(shared[0].querySelector("img").src, /sclmh203/);
    assert.match(shared[1].querySelector("img").src, /sclmh211/);
  }
  for (const [runId, issue, books] of [
    ["amazing-spider-man-annual-1", 22, ["leyenda empieza de nuevo", "La Guerra de la Evolución"]],
    ["amazing-spider-man-annual-1", 23, ["Atlantis Ataca", "superhéroe cósmico no mutante"]],
    ["spectacular-spider-man-annual-1", 8, ["La Guerra de la Evolución", "Gerry Conway 1"]],
    ["spectacular-spider-man-annual-1", 9, ["Atlantis Ataca", "Gerry Conway 2"]],
    ["web-of-spider-man-annual-1", 4, ["Mudanza", "La Guerra de la Evolución"]],
    ["web-of-spider-man-annual-1", 5, ["Atlantis Ataca", "Gerry Conway 2"]]
  ]) {
    const shared = [...row(runId).querySelectorAll(".collected-book")].filter((card) =>
      card.querySelector(".collected-book-range").textContent === `#${issue}` && /Repartido entre tomos/.test(card.textContent));
    assert.equal(shared.length, 2, `${runId} #${issue}`);
    for (const title of books) assert.ok(shared.some((card) => card.querySelector(".collected-book-link").textContent.includes(title)), title);
  }
  assert.match(row("amazing-spider-man-annual-1").querySelector('.collected-book-stories li:has(strong)').textContent, /#22/);
  const annual27 = [...row("amazing-spider-man-annual-1").querySelectorAll(".collected-book")].find((card) =>
    card.querySelector(".collected-book-stories li strong")?.textContent === "#27");
  assert.deepEqual(shortCard(annual27), ["Matanza Máxima", "#27"]);
  assert.deepEqual([...annual27.querySelectorAll(".collected-book-stories li span")].map((entry) => entry.textContent),
    ["Prepárate para... Anexo", "Duelo a muerte", "Hay que destruir al Lagarto", "Separaciones y reuniones"]);
  assert.equal(annual27.querySelector(".collected-book-alternatives"), null);
  assert.deepEqual(metrics("amazing-spider-man-annual-1"), ["24/34", "5", "5"]);
  const amazingCards = [...row("amazing").querySelectorAll(".collected-book:not(.collected-book-missing)")];
  const definitive = amazingCards.find((card) => card.querySelector(".collected-book-range").textContent === "#224–251");
  assert.match(definitive.textContent, /Edición definitiva/);
  assert.match(definitive.querySelector("img").src, /cmhp169\.jpg$/);
  assert.match(row("amazing-spider-man-annual-1").querySelector('a[href$="/cmhp169.html"]').textContent, /Edición definitiva/);
  assert.ok(amazingCards.some((card) => shortCard(card)[1] === "#311–329" && /superhéroe cósmico/.test(card.textContent)));
  assert.ok(amazingCards.some((card) => shortCard(card)[1] === "#330–350" && /Seis Siniestros/.test(card.textContent)));
  const unlimited = row("spider-man-unlimited-1");
  assert.deepEqual(metrics("spider-man-unlimited-1"), ["2/22", "20"]);
  assert.match(unlimited.querySelector(".collected-ranges").textContent, /Cubiertos\s*#1–2[\s\S]*Faltan\s*#3–22/);
  assert.deepEqual(pendingRanges("spider-man-unlimited-1"), ["#3–22"]);
  const unlimitedCards = [...unlimited.querySelectorAll(".collected-book:not(.collected-book-missing)")];
  assert.deepEqual(unlimitedCards.map(shortCard), [["Matanza Máxima", "#1–2"], ["Triunfo y tragedia", "#1–2"]]);
  assert.deepEqual(unlimitedCards.map((card) => [...card.querySelectorAll(".collected-book-stories li")].map((story) => story.textContent)), [
    ["#1 ¡Matanza creciente!", "#2 The Hatred, the Horror and the Hero!"],
    ["#1 Repetición · ¡La larga caída!", "#2 Los sueños de los otros"]
  ]);
  assert.match(unlimitedCards[0].querySelector("img").src, /sclmh205/);
  assert.match(unlimitedCards[1].querySelector("img").src, /sclmh211/);
  assert.equal(run("collectedRuns.find(run => run.id === 'web').total"), 129);
  for (const link of document.querySelectorAll(".collected-book a")) {
    assert.match(link.href, /^https:\/\//);
    assert.equal(link.rel, "noopener noreferrer");
  }
  const bounds = JSON.parse(run(`JSON.stringify(collectedBooks.flatMap((book) =>
    [book.issues, book.partial || {}].flatMap((mapping) => Object.entries(mapping)
      .filter(([id]) => collectedRuns.some(run => run.id === id)).map(([id, spec]) =>
        expandCollectedRanges(spec).every((issue) => {
          const run = collectedRuns.find((run) => run.id === id);
          return run.numbers ? run.numbers.includes(issue) : issue > 0 && issue <= run.total;
        })))
  ))`));
  assert.ok(bounds.every(Boolean));
});

test("a split issue waits for all verified stories to be published and counts only once", (t) => {
  const { run } = loadSection(t);
  const result = JSON.parse(run(`JSON.stringify((() => {
    const id = 'spider-man-unlimited-1';
    const example = { id, total: 3 };
    const [first, second] = collectedBooks.filter((book) => book.storyParts?.[id]);
    const full = { title: 'Complete example', source: 'https://www.panini.es/test', issues: { [id]: '1' } };
    return [
      summarizeCollectedRun(example, [first, first], collectedAsOf),
      summarizeCollectedRun(example, [first, second], '2022-11-23'),
      summarizeCollectedRun(example, [first, full, second], collectedAsOf)
    ].map(({ covered, partial, missing, records }) => [covered, partial, missing, records.map(book => book.joint)]);
  })())`));
  assert.deepEqual(result, [
    [[], [1, 2], [1, 2, 3], [[], []]],
    [[], [1, 2], [1, 2, 3], [[], []]],
    [[1, 2], [], [3], [[2], [], [2]]]
  ]);
});

test("a verified Team-Up 5 replaces the proposal on announcement and counts only after release", (t) => {
  const { run } = loadSection(t);
  const result = JSON.parse(run(`JSON.stringify((() => {
    const series = collectedRuns.find(run => run.id === "team");
    const next = { title: "Marvel Gold. Marvel Team-Up 5", line: "Marvel Gold", date: "2027-01-21",
      source: "https://www.panini.es/example", issues: { team: "91-112", [teamAnnual]: "3" } };
    const books = [...collectedBooks, next];
    const announcement = summarizeCollectedRun(series, books, "2026-12-15");
    const publication = summarizeCollectedRun(series, books, "2027-01-21");
    return [announcement.announced, publication.covered.length, publication.missing[0],
      renderCollectedRun(series, announcement, collectedCopy.es, () => "", true, true).includes("Marvel Team-Up 5 (estimado)")];
  })())`));
  assert.deepEqual(result, [Array.from({ length: 22 }, (_, i) => i + 91), 112, 113, false]);
});

test("coverage estimates handle the publication day, complete runs and an empty verified record", (t) => {
  const { run } = loadSection(t);
  const result = JSON.parse(run(`JSON.stringify(summarizeCollectedRun(
    { id: 'test', total: 3 },
    [
      { issues: { test: '1-2' }, date: '2026-11-29' },
      { issues: { test: '2-3' } },
      { issues: {}, partial: { test: '3' }, date: '2027-01-01' }
    ], '2026-11-29'
  ))`));
  assert.deepEqual(result.covered, [1, 2, 3]);
  assert.deepEqual(result.missing, []);
  assert.deepEqual(result.partial, []);
  assert.deepEqual(result.estimate, [0, 0]);
  assert.equal(run(`renderCollectedRun({id:'sample', title:'Example', years:'2026', total:2},
    summarizeCollectedRun({id:'sample', total:2}, [], collectedAsOf), collectedCopy.es, () => '', false)
    .includes('Ninguno')`), true);
  assert.equal(run(`renderCollectedRun({id:'web', title:'Example', years:'2026', total:2},
    summarizeCollectedRun({id:'web', total:2}, [collectedBooks[0]], collectedAsOf), collectedCopy.es, () => '', true)
    .includes('collected-featured')`), false);
  assert.match(run(`renderCollectedRun({id:'empty', title:'Empty', years:'2010', numbers:[], total:0},
    summarizeCollectedRun({id:'empty', numbers:[], total:0}, [], collectedAsOf), collectedCopy.es, () => '', false)`),
  /Sin tomos verificados/);
  assert.match(run(`renderCollectedRun({id:'archive', title:'Archive', years:'2010', numbers:[1], total:1},
    summarizeCollectedRun({id:'archive', numbers:[1]}, [{title:'Fragment outside imported US catalog',
      source:'https://www.panini.es/test', issues:{}, partial:{archive:'2'}}], collectedAsOf),
    collectedCopy.es, () => '', false)`), /Solo fragmentos \(#2\)/);
});

test("ordered cover segments retain overlaps, split around gaps and respect issue zero", (t) => {
  const { run } = loadSection(t);
  const segments = JSON.parse(run(`JSON.stringify(collectedBookSegments([
    { title: 'excerpt', issues: [], partial: [2,3,4,9], announced: false },
    { title: 'announced', issues: [2,3,7], partial: [9,10], announced: true },
    { title: 'main', issues: [8,4,1,0,1], partial: [1,5,6], announced: false },
    { title: 'other', issues: [4,5], partial: [2,4], announced: false }
  ], [6,9,10,11,12]).map(({ book, partial, issues, alternatives }) => [book?.title ?? null, partial, issues,
    [...alternatives.values()].map(item => [item.book.title, item.partial, item.issues])]))`));
  assert.deepEqual(segments, [
    ["main", false, [0, 1], []],
    ["announced", false, [2, 3], [["excerpt", true, [2, 3]], ["other", true, [2]]]],
    ["other", false, [4, 5], [["main", false, [4]], ["excerpt", true, [4]], ["main", true, [5]]]],
    [null, false, [6], [["main", true, [6]]]],
    ["announced", false, [7], []],
    ["main", false, [8], []],
    [null, false, [9, 10], [["excerpt", true, [9]], ["announced", true, [9, 10]]]],
    [null, false, [11, 12], []]
  ]);
});

test("the Clone Saga proposal includes the full main sequence and interleaves all five replacements", (t) => {
  const { document, run, fire, change } = loadSection(t);
  const filter = document.querySelector("#collected-filter");
  const guide = document.querySelector("#collected-clone-guide");
  assert.equal(guide.hidden, true);
  filter.value = "clone";
  fire(filter, "change");
  assert.equal(guide.hidden, false);
  const volumes = () => [...guide.querySelectorAll(".collected-clone-volume")];
  assert.equal(volumes().length, 6);
  const order = (volume) => [...volume.querySelectorAll("ol li")].map((entry) => entry.firstElementChild.textContent + entry.childNodes[1].textContent);
  assert.equal(order(volumes()[0])[0], "Spider-Man: The Lost Years #1–3");
  assert.equal(volumes()[3].open, false);
  const fourth = volumes()[3];
  assert.deepEqual(order(fourth).slice(2, 9), ["Scarlet Spider Unlimited #1", "Web of Scarlet Spider #1",
    "Amazing Scarlet Spider #1", "Scarlet Spider #1", "Spectacular Scarlet Spider #1", "Web of Scarlet Spider #2", "Amazing Scarlet Spider #2"]);
  assert.deepEqual(order(fourth).slice(11, 20), ["Scarlet Spider #2", "Spectacular Scarlet Spider #2",
    "The Sensational Spider-Man #0", "The Amazing Spider-Man #407", "Spider-Man #64",
    "Web of Scarlet Spider #3", "New Warriors #67", "Web of Scarlet Spider #4", "The Spectacular Spider-Man #230"]);
  assert.match(fourth.querySelector(".collected-clone-lists ul").textContent, /Web of Scarlet Spider #1–4/);
  assert.deepEqual(order(volumes()[5]).slice(-6), ["The Spectacular Spider-Man #240", "The Sensational Spider-Man #11",
    "The Amazing Spider-Man #418", "Spider-Man #75", "The Spectacular Spider-Man #241", "Spider-Man: The Osborn Journal #1"]);
  const inventory = JSON.parse(run(`JSON.stringify(cloneSagaVolumes.flatMap(volume =>
    volume.order.flatMap(([series, first, last = first]) => Array.from({ length: last - first + 1 }, (_, i) => [series, first + i]))))`));
  assert.equal(new Set(inventory.map(entry => entry.join())).size, inventory.length);
  for (const [series, first, last] of [["web", 117, 129], ["amazing", 394, 418], ["spider", 51, 75],
    ["spectacular", 217, 241], ["sensational", 0, 11], ["unlimited", 7, 14], ["teamUp", 1, 5],
    ["amazingScarlet", 1, 2], ["spectacularScarlet", 1, 2], ["scarlet", 1, 2], ["webScarlet", 1, 4], ["scarletUnlimited", 1, 1]]) {
    assert.deepEqual(inventory.filter(([id]) => id === series).map(([, number]) => number).sort((a, b) => a - b),
      Array.from({ length: last - first + 1 }, (_, index) => first + index), series);
  }
  fourth.open = false;
  volumes()[5].open = true;
  change("en");
  assert.equal(volumes()[3].open, false);
  assert.equal(volumes()[5].open, true);
  assert.match(volumes()[5].textContent, /Full reading order/);
  const search = document.querySelector("#collected-search");
  search.value = "Web";
  fire(search, "input");
  assert.equal(guide.hidden, true);
  search.value = "";
  fire(search, "input");
  assert.equal(guide.hidden, false);
  assert.equal(volumes()[5].open, true);
});

test("the gap proposal includes every main issue through #29 of the relaunch and distinguishes sourced reading from missing issues", (t) => {
  const { document, run, fire } = loadSection(t);
  const filter = document.querySelector("#collected-filter");
  const guide = document.querySelector("#collected-gap-guide");
  assert.equal(document.querySelector("#tomos-spiderman").lastElementChild, guide);
  assert.equal(guide.hidden, false);
  assert.equal(guide.querySelector("h3").textContent, "Tomos estimados hasta Vuelta a casa");
  filter.value = "gap";
  fire(filter, "change");
  assert.equal(document.querySelector("#collected-series").hidden, true);
  assert.equal(guide.hidden, false);
  assert.equal(guide.querySelectorAll(".collected-clone-volume").length, 16);
  const card = (id) => guide.querySelector(`[data-reading-volume="${id}"]`);
  assert.equal(card("before-1").open, false);
  assert.equal(guide.querySelector(".collected-reading-index").open, false);
  assert.match(card("before-1").querySelector("summary").textContent, /Tomo estimado 1 · La telaraña se rompe/);
  assert.match(card("parallel-1").querySelector("summary").textContent, /Tomo estimado 16 · Historias en los márgenes/);
  assert.match(card("before-1").querySelector(".collected-clone-lists ul").textContent, /Web of Spider-Man #104–111/);
  assert.doesNotMatch(card("before-1").querySelector(".collected-clone-lists ul").textContent, /The Amazing Spider-Man/);
  const chapters = (id) => [...card(id).querySelectorAll("ol > li")].map((el) => [el.firstElementChild.textContent, el.childNodes[1].textContent.trim()]);
  assert.deepEqual(chapters("before-2").slice(0,4), [
    ["Spider-Man", "#45"], ["The Spectacular Spider-Man", "#211"],
    ["Web of Spider-Man", "#112"], ["The Amazing Spider-Man", "#389"]
  ]);
  assert.match(card("before-2").querySelector("ol").textContent, /Web of Spider-Man #112Ya publicado en El Asombroso Spiderman 8: Triunfo y tragedia · #112/);
  const first = card("before-1");
  const annual13 = [...first.querySelectorAll("ol li")].find((entry) => entry.textContent.startsWith("The Spectacular Spider-Man Annual #13"));
  assert.match(annual13.textContent, /Ya publicado en El Espectacular Spiderman de J.M. DeMatteis y Sal Buscema · #13/);
  assert.doesNotMatch(annual13.textContent, /En este tomo estimado/);
  assert.doesNotMatch(first.querySelector(".collected-clone-lists ul").textContent, /Spectacular Spider-Man Annual #13/);
  assert.match(first.querySelector("ol").textContent, /En este tomo estimado · #104/);
  run(`{
    const order = gapPhases.before[0].order;
    order.push(["spectacularAnnual", 11]);
    renderReadingPlan(document.getElementById("collected-gap-guide"), collectedBooks, collectedAsOf, "es", "gap");
    order.pop();
  }`);
  const split = [...card("before-1").querySelectorAll("ol li")].find((entry) => entry.textContent.startsWith("The Spectacular Spider-Man Annual #11"));
  assert.deepEqual([...split.querySelectorAll("small a")].map((entry) => entry.textContent),
    ["El Asombroso Spiderman: El nacimiento de Matanza", "El Asombroso Spiderman 8: Triunfo y tragedia"]);
  assert.match(split.textContent, /Repartido entre tomos/);
  assert.match(card("before-2").querySelector(".collected-clone-lists ul").textContent, /Web of Spider-Man #113–116/);
  assert.deepEqual(chapters("after-4").slice(-4).map((entry) => entry[1]), ["#441", "#97", "#263", "#98"]);
  assert.match(guide.textContent, /The Amazing Spider-Man \(1999\) #30 \(471\)[\s\S]*Vuelta a casa/);
  const inventory = JSON.parse(run(`JSON.stringify(Object.values(gapPhases).flat(1).flatMap(volume =>
    volume.order.flatMap(([series, first, last = first]) => Array.from({ length: last - first + 1 }, (_, i) => [series, first + i]))))`));
  assert.equal(new Set(inventory.map(entry => entry.join())).size, inventory.length);
  for (const [series, first, last] of [["web", 104, 129], ["amazing", 381, 441], ["spider", 38, 98],
    ["spectacular", 204, 263], ["sensational", 0, 33], ["unlimited", 3, 22], ["teamUp", 1, 7],
    ["amazing2", 1, 29], ["peter", 1, 29], ["teamUp2", 1, 11], ["webspinners", 1, 18], ["unlimited2", 1, 4]]) {
    assert.deepEqual(inventory.filter(([key, issue]) => key === series && issue >= 0).map(([, number]) => number).sort((a, b) => a - b),
      Array.from({ length: last - first + 1 }, (_, index) => first + index), series);
  }
  assert.deepEqual(inventory.filter(([, issue]) => issue === -1).map(([key]) => key),
    ["amazing", "spider", "sensational", "spectacular", "untold", "venomFlashback"]);
  assert.deepEqual(chapters("after-1").slice(-4).map((entry) => entry[1]), ["#-1", "#-1", "#-1", "#-1"]);
  assert.deepEqual(chapters("after-3").at(-1), ["Marvel Team-Up (1997)", "#8–11"]);
  assert.match(guide.querySelector(".collected-reading-index").textContent, /The Sensational Spider-Man \(1996\)[\s\S]+Tomo estimado 9[^#]+#-1, #12–17/);
  guide.querySelector(".collected-reading-index summary").click();
  assert.equal(guide.querySelector(".collected-reading-index").open, true);
  let focused = false;
  card("after-1").querySelector("summary").focus = () => { focused = true; };
  fire(guide.querySelector('button[data-reading-jump="after-1"]'), "click");
  assert.equal(card("after-1").open, true);
  assert.equal(focused, true);
  assert.equal(guide.querySelectorAll(".collected-volume-note").length, 19);
  assert.deepEqual([5, 6, 7].map((number) => chapters(`team-${number}`).map((entry) => entry[1])), [
    ["#91–99", "#3", "#100–109", "#4", "#110–115"], ["#116–123", "#5", "#124–133", "#6", "#134–135"],
    ["#136–145", "#7", "#146–150"]
  ]);
  fire(guide.querySelector('button[data-reading-jump="team-5"]'), "click");
  run(`renderReadingPlan(document.getElementById("collected-gap-guide"), [...collectedBooks, {
    title: "Marvel Team-Up 5", line: "Marvel Gold", source: "https://www.panini.es/example",
    date: "2026-11-27", issues: { team: "91-114", [teamAnnual]: "3" }
  }, {
    title: "Marvel Team-Up 5", line: "Marvel Gold", source: "https://www.panini.es/example-future",
    date: "2026-12-01", issues: { team: "115" }
  }], collectedAsOf, "es", "gap")`);
  assert.equal(card("team-5").open, true);
  assert.match(card("team-5").querySelector("ol").textContent, /Cubiertos · #91–99/);
  assert.match(card("team-5").querySelector("ol").textContent, /Ya anunciados · #115/);
  filter.value = "clone";
  fire(filter, "change");
  assert.equal(document.querySelector('#collected-clone-guide [data-reading-volume="clone-4"]').open, false);
  filter.value = "gap";
  fire(filter, "change");
  assert.equal(card("before-1").open, false);
  assert.deepEqual(JSON.parse(run(`JSON.stringify([
    {id:"amazing-2",years:"1999–2023"}, {id:"amazing-5",years:"2018–2022"},
    {id:"web-of-spider-man-2",years:"2009–2010"}, {id:"marvel-team-up-4",years:"2019"},
    {id:"other-1",years:"2014–2015"}, {id:"other-2",years:"2011–2014"}, {id:"other-3",years:"2016"}
  ].map(showsSeriesEstimate))`)), [false, false, true, true, false, false, true]);
  run(`renderReadingPlan(document.getElementById("collected-gap-guide"), gapPhases.before[0].order.map(([key, first, last = first]) => ({
    title: "Published example", source: "https://www.panini.es/example", issues: { [gapSeries[key][0]]: first + "-" + last }
  })), collectedAsOf, "es", "gap")`);
  assert.match(card("before-1").querySelector("summary").textContent, /Ruta ya cubierta o anunciada/);
  assert.match(card("before-1").querySelector(".collected-clone-lists p").textContent, /Ruta ya cubierta o anunciada/);
  assert.match(guide.textContent, /Bloques con números por publicar: 15/);
  filter.value = "annuals";
  fire(filter, "change");
  assert.ok(document.querySelector('[data-collected-run="web-of-spider-man-annual-1"]'));
  assert.equal(document.querySelector('[data-collected-run="web"]'), null);
});

test("all nine locales have the same keys and language changes preserve expanded series", (t) => {
  const { document, select, localStorage, run, change } = loadSection(t, "fr");
  const langs = ["es", "en", "pt", "fr", "it", "de", "ru", "ja", "zh"];
  assert.deepEqual([...select.options].map((option) => option.value), langs);
  assert.deepEqual(JSON.parse(run("JSON.stringify(Object.keys(collectedCopy))")), langs);
  assert.equal(select.value, "fr");
  assert.equal(document.querySelector("#collected-title").textContent, "Les intégrales Spider-Man");
  const rows = () => [...document.querySelectorAll(".collected-run")];
  rows()[0].open = false;
  rows()[3].open = true;
  rows()[3].querySelector(".collected-booklist").open = true;
  for (const lang of langs) {
    change(lang);
    assert.equal(localStorage.getItem("spider-tracker-collected-language"), lang);
    assert.equal(document.querySelector("#tomos-spiderman").lang, select.selectedOptions[0].lang);
    assert.equal(rows()[0].open, false);
    assert.equal(rows()[3].open, true);
    assert.equal(rows()[3].querySelector(".collected-booklist").open, true);
    assert.equal(run(`Object.keys(collectedCopy.${lang}).join() === Object.keys(collectedCopy.es).join()`), true);
    assert.equal(run(`collectedLabels.${lang}.length === collectedLabels.es.length && collectedLabels.${lang}.every(Boolean)`), true);
    assert.equal(run(`Object.keys(collectedLeadLabels).join() === Object.keys(collectedCopy).join() && collectedLeadLabels.${lang}.length === 2 && collectedLeadLabels.${lang}.every(Boolean)`), true);
    assert.ok(run(`cloneSagaTitles.${lang}`));
    assert.equal(run(`cloneGuideLabels.${lang}.length === cloneGuideLabels.es.length && cloneGuideLabels.${lang}.every(Boolean)`), true);
    assert.equal(run(`Object.keys(readingPlanLabels).join() === Object.keys(collectedCopy).join() && readingPlanLabels.${lang}.length === readingPlanLabels.es.length && readingPlanLabels.${lang}.every(Boolean)`), true);
    assert.ok(run(`collectedAlternativeLabels.${lang}`));
    assert.equal(run(`gapGuideLabels.${lang}.length === gapGuideLabels.es.length && gapGuideLabels.${lang}.every(Boolean)`), true);
    assert.equal(run(`gapVolumeNames.${lang}.split("|").length === 16 && gapVolumeNames.${lang}.split("|").every(Boolean)`), true);
    assert.equal(run(`Object.keys(gapBookNotes).join() === Object.keys(collectedCopy).join() && gapBookNotes.${lang}.split("|").length === 19 && gapBookNotes.${lang}.split("|").every(Boolean)`), true);
    assert.equal(run(`Object.keys(gapIndexLabels).join() === Object.keys(collectedCopy).join() && gapIndexLabels.${lang}.length === 7 && gapIndexLabels.${lang}.every(Boolean)`), true);
    assert.ok(run(`annualFilterLabels.${lang} && gapEstimateTitles.${lang}`));
    assert.ok(run(`gapPendingAnnualsLabels.${lang}`));
    assert.equal(run(`collectedAvailabilityLabels.${lang}.length === collectedAvailabilityLabels.es.length && collectedAvailabilityLabels.${lang}.every(Boolean)`), true);
  }
});

test("the reading bridge interleaves the eleven pending annuals and credits verified collected stories", (t) => {
  const { document, run } = loadSection(t);
  const guide = document.querySelector("#collected-gap-guide");
  const card = (number) => guide.querySelector(`[data-volume="${number}"]`);
  const annuals = (number) => [...card(number).querySelectorAll(".collected-clone-lists ul li")]
    .map((item) => item.textContent).filter((text) => text.includes(" Annual "));
  assert.deepEqual([2, 8, 10, 11, 12, 13, 14, 15, 16].map(annuals), [
    ["Web of Spider-Man Annual #10"],
    ["The Amazing Spider-Man Annual 1996", "The Sensational Spider-Man Annual 1996"],
    ["Spider-Man Annual 1997"],
    ["The Amazing Spider-Man Annual 1998"],
    ["Peter Parker: Spider-Man / Elektra Annual 1998"],
    ["The Amazing Spider-Man Annual 1999", "Peter Parker: Spider-Man Annual 1999"],
    ["The Amazing Spider-Man Annual 2000"],
    ["Peter Parker: Spider-Man Annual 2000", "The Amazing Spider-Man Annual 2001"],
    []
  ]);
  assert.match(guide.querySelector("p.muted").textContent, /Anuales pendientes 11/);
  const chapters = (number) => [...card(number).querySelectorAll("ol > li")].map((item) =>
    [item.firstElementChild.textContent, item.childNodes[1].textContent.trim()].join(" "));
  const around = (number, annual) => {
    const order = chapters(number);
    const index = order.indexOf(annual);
    return order.slice(index - 1, index + 2);
  };
  assert.deepEqual(around(2, "Web of Spider-Man Annual #10"),
    ["Web of Spider-Man #113", "Web of Spider-Man Annual #10", "Web of Spider-Man #114–116"]);
  assert.deepEqual(around(8, "The Amazing Spider-Man Annual 1996"),
    ["Spider-Man #73", "The Amazing Spider-Man Annual 1996", "Spider-Man #74"]);
  assert.deepEqual(around(13, "The Amazing Spider-Man Annual 1999"),
    ["The Amazing Spider-Man (1999) #7", "The Amazing Spider-Man Annual 1999", "Peter Parker: Spider-Man (1999) #7"]);
  assert.deepEqual(around(13, "Peter Parker: Spider-Man Annual 1999"),
    ["Peter Parker: Spider-Man (1999) #8", "Peter Parker: Spider-Man Annual 1999", "The Amazing Spider-Man (1999) #9"]);
  assert.deepEqual(around(14, "The Amazing Spider-Man Annual 2000"),
    ["Peter Parker: Spider-Man (1999) #17", "The Amazing Spider-Man Annual 2000", "The Amazing Spider-Man (1999) #18"]);
  assert.deepEqual(around(15, "Peter Parker: Spider-Man Annual 2000"),
    ["Peter Parker: Spider-Man (1999) #23", "Peter Parker: Spider-Man Annual 2000", "The Amazing Spider-Man (1999) #24"]);
  assert.deepEqual(chapters(15).slice(-3),
    ["The Amazing Spider-Man (1999) #29", "Peter Parker: Spider-Man (1999) #29", "The Amazing Spider-Man Annual 2001"]);
  assert.deepEqual(chapters(16).slice(-5),
    ["Untold Tales of Spider-Man Annual 1996", "Untold Tales of Spider-Man #-1", "Venom: Seed of Darkness #-1", "Untold Tales of Spider-Man Annual 1997", "The Amazing Spider-Man Annual 1997"]);
  assert.equal(card(16).querySelectorAll('ol a[href*="sclmh086"]').length, 4);
  assert.match(card(2).querySelector("ol").textContent, /Annual #28Ya publicado en [^·]+· #28/);
  run(`renderReadingPlan(document.getElementById("collected-gap-guide"), [...collectedBooks, {
    title: "Added on the next weekly review", source: "https://www.panini.es/example",
    issues: { "peter-parker-spider-man-annual-1": "2000" }
  }], collectedAsOf, "es", "gap")`);
  assert.match(guide.querySelector("p.muted").textContent, /Anuales pendientes 10/);
  assert.ok(!annuals(15).includes("Peter Parker: Spider-Man Annual 2000"));
  assert.ok(chapters(15).includes("Peter Parker: Spider-Man Annual 2000"));
});

test("Tomos grandes shows personal editions in issue order and keeps editorial totals", async (t) => {
  const original = { title: "Edición propia", publisher: "Clarín", line: "Colección Spider-Man", format: "Rústica",
    cover: "https://example.test/cover.jpg", source: "https://example.test/edition",
    issues: [{ label: "2", number: 2 }, { label: "3", number: 3 }, { label: "5", number: 5 }, { label: "5.HU", number: null },
      { label: "FCBD", number: null }] };
  const ownership = { web: [original, { ...original, title: "<script>Otro tomo</script>", source: "javascript:alert(1)",
    issues: [{ label: "2", number: 2 }] }] };
  let payload = { asOf: "2026-11-30", groups: [], ownedBooks: ownership,
    unlinkedOwnedBooks: [{ ...original, title: "Otra tapa pendiente" }],
    runs: [{ id: "web", title: "Web of Spider-Man", years: "1985", numbers: [1, 2, 3, 4, 5, 6], total: 6 }], books: [] };
  const h = loadSection(t, "es", { visible: true, request: async () => { await Promise.resolve(); return payload; } });
  const render = () => new Promise(resolve => setImmediate(resolve));
  await render();
  const filter = h.document.querySelector("#collected-filter");
  const unlinked = () => h.document.querySelector('[data-collected-family="unlinked-owned"]');
  assert.equal(unlinked().open, false);
  assert.match(unlinked().textContent, /Mis ediciones sin números USA vinculados[\s\S]*Otra tapa pendiente/);
  filter.value = "covered";
  h.fire(filter, "change");
  assert.equal(unlinked(), null);
  const row = () => h.document.querySelector("[data-collected-run=web]");
  const cards = () => [...row().querySelectorAll(".collected-books > li")];
  const labels = () => cards().map((card) => card.querySelector(".collected-book-range").textContent);
  assert.deepEqual(labels(), ["#1", "#2–3", "#2", "#4", "#5", "#5.HU", "#6", "#FCBD"]);
  assert.match(row().querySelector(".collected-ranges").textContent, /Pendientes en tomos grandes\s*#1–6[\s\S]*En mi colección\s*#2–3, #5, #5.HU, #FCBD/);
  assert.deepEqual([...row().querySelectorAll("summary strong")].map((el) => el.textContent), ["0/6", "6", "5", "1"]);
  assert.deepEqual([...row().querySelectorAll("summary [data-metric]")].map(({ dataset }) => dataset.metric), ["covered", "missing", "owned", "estimate"]);
  assert.equal(row().querySelectorAll(".collected-book-owned").length, 5);
  assert.match(cards()[1].textContent, /Edición propia[\s\S]*En mi colección[\s\S]*Clarín/);
  assert.equal(cards()[2].querySelector("script, a"), null);
  assert.equal(cards()[1].querySelector("img").src, "https://example.test/cover.jpg");
  for (const option of h.select.options) {
    h.change(option.value);
    const [own, missing] = h.run(`collectedOwnershipLabels[${JSON.stringify(option.value)}]`);
    assert.match(row().querySelector(".collected-ranges").textContent, new RegExp(missing));
    assert.equal(row().querySelector(".collected-book-owned").textContent, own);
  }
  const panini = { ...original, title: "Panini book", publisher: "Panini Comics",
    issues: [{ label: "2", number: 2 }] };
  const salvat = { ...original, title: "Salvat book", publisher: "Salvat",
    issues: [{ label: "3", number: 3 }, { label: "4", number: 4 }] };
  const unlabelled = { ...panini, title: "Another copy", publisher: undefined };
  payload = { ...payload, ownedBooks: { web: [original, panini, salvat, unlabelled] } };
  h.fire(h.document, "spider-tab-change");
  await render();
  assert.match(cards().find(card => card.textContent.includes("Panini book")).textContent, /#2/);
  assert.match(cards().find(card => card.textContent.includes("Edición propia")).textContent, /#3/);
  assert.doesNotMatch(cards().find(card => card.textContent.includes("Salvat book")).textContent, /#3/);
  assert.match(cards().find(card => card.textContent.includes("Salvat book")).textContent, /#4/);
  assert.ok(cards().every(card => !card.textContent.includes("Another copy")));
  const source = "https://example.test/reference";
  h.change("es");
  const readingReference = { title: "Edición de lectura", source, line: "Marvel Saga", issues: { web: "4" }, readingReference: true };
  const selected = { ...readingReference, title: "Saga completa", readingReference: false, primaryFor: "web", onlyEditionFor: "web", issues: { web: "5" } };
  const references = [readingReference, selected, { ...selected, title: "Alternativa", primaryFor: undefined, onlyEditionFor: undefined }];
  const partialOwner = { ...original, excerpts: [{ label: "1", number: 1, missing: "Historia adicional", complete: true }] };
  const html = h.run(`(() => {
    const run = ${JSON.stringify(payload.runs[0])};
    const result = summarizeCollectedRun(run, ${JSON.stringify(references)}, "2026-11-30");
    return renderCollectedRun(run, result, collectedCopy.es, (value) => value, true, true, collectedUi("es"), ${JSON.stringify([partialOwner])});
  })()`);
  assert.match(html, /#1[\s\S]*Falta en este tomo[\s\S]*Historia adicional/);
  assert.match(html, /En mi colección<\/dt><dd>#1–3, #5, #5\.HU, #FCBD/);
  assert.match(html, /Edición de lectura[\s\S]*#4/);
  assert.equal((html.match(/class="collected-book-range">#5</g) || []).length, 1);
  assert.doesNotMatch(html, /Alternativa/);
  payload = { ...payload, ownedBooks: {} };
  h.fire(h.document, "spider-tab-change");
  await render();
  assert.equal(row(), null);
});

test("live data refreshes coverage without losing open ranges or working offline", async (t) => {
  let payload;
  let fail = false;
  let requests = 0;
  const h = loadSection(t, "es", { visible: true, request: async (route) => {
    assert.equal(route, "/api/spider-collected");
    requests += 1;
    if (fail) throw new Error("temporary outage");
    await Promise.resolve();
    return payload;
  } });
  const flush = async () => { await new Promise(resolve => setImmediate(resolve)); };
  const groups = [
    { id: "web", title: "Marvel Team-Up / Web of Spider-Man", filterTitle: "Web", reading: "Team-Up #150 → Web #1", source: "https://www.comics.org/series/3059/" },
    { id: "amazing", title: "Amazing", reading: "Amazing #406 → Amazing Scarlet Spider #1–2" },
    { id: "side", title: "Other documented sequence" }
  ];
  const runs = [
    { id: "web", title: "Web of Spider-Man", years: "1985–1995", family: "web", order: 2, numbers: [103, 104, 112], total: 3 },
    { id: "scarlet", title: "Amazing Scarlet Spider", years: "1995", family: "amazing", cloneReplacement: true, total: 2 },
    { id: "other", title: "Spider-Girl", years: "1998", family: "other", total: 10 },
    { id: "unknown", title: "Ulterior", years: "1999", family: "unknown", total: 2 },
    { id: "black-cat", title: "Black Cat", years: "2020–2021", family: "black-cat", total: 2 },
    { id: "carnage", title: "Carnage", years: "2010", family: "carnage", total: 2 },
    { id: "carnage-later", title: "Carnage: Later", years: "2020", family: "carnage", total: 2 },
    { id: "carnage-a", title: "Carnage: Alpha", years: "2020", family: "carnage-a", total: 2 },
    { id: "felicia", title: "Amazing Spider-Man Presents: Black Cat", years: "2010", family: "felicia", total: 2 },
    { id: "carnage-bruce", title: "Absolute Carnage: Immortal Hulk", years: "2019", family: "event", total: 2 },
    { id: "venom-crossover", title: "Spider-Man & Venom: Double Trouble", years: "2020", family: "team", total: 2 },
    { id: "spider-girl-2", title: "Spider-Girl (Vol. 2)", years: "2010–2011", family: "spider-girl", total: 2 },
    { id: "web-of-venom-1", title: "Web of Venom (Vol. 1)", years: "2026", family: "web of venom", total: 1 },
    { id: "amazing-venom-1", title: "Amazing Venom (Vol. 1)", years: "2026", family: "amazing venom", total: 1 },
    ...Array.from({ length: 32 }, (_, i) => ({ id: `test-${i}`, title: `Spider test ${i}`, years: i === 0 ? "1985" : "2010", family: i === 0 ? "web" : "side", order: i === 1 ? undefined : 3, total: 2 }))
  ];
  const discovered = {
    title: "<img onerror=invalid()> Panini fixture", issues: { web: "104,112" }, line: "Marvel Héroes",
    date: "2026-12-07", source: "https://www.panini.es/comics/fixture", cover: "https://www.panini.es/media/catalog/product/test.jpg"
  };
  payload = { asOf: "2026-12-06", groups, runs, books: [discovered, {
    ...discovered, date: "2026-11-26", title: "Previous release", issues: { web: "103,112" }, cover: "javascript:alert(1)"
  }] };
  await flush();
  const panel = h.document.getElementById("tomos-spiderman");
  assert.equal(panel.querySelector("#collected-shared"), null);
  assert.equal(panel.querySelectorAll("#collected-gap-guide .collected-clone-volume").length, 16);
  assert.equal(panel.querySelectorAll("details[open]").length, 0);
  const otherSeries = () => panel.querySelector('[data-collected-family="other"]');
  const character = (id) => otherSeries().querySelector(`[data-collected-family="character-${id}"]`);
  const characterRuns = (id) => [...character(id).querySelectorAll(".collected-run")].map((run) => run.dataset.collectedRun);
  assert.deepEqual(characterRuns("carnage"), ["carnage", "carnage-a", "carnage-later"]);
  assert.deepEqual(characterRuns("black-cat-felicia-hardy"), ["felicia", "black-cat"]);
  assert.deepEqual(characterRuns("hulk-bruce-banner"), ["carnage-bruce"]);
  assert.deepEqual(characterRuns("ensemble"), ["venom-crossover"]);
  assert.deepEqual(characterRuns("arana-anya-corazon"), ["spider-girl-2"]);
  assert.deepEqual(characterRuns("comeback-fred-myers"), ["amazing-venom-1", "web-of-venom-1"]);
  assert.deepEqual(characterRuns("unidentified"), ["other", "unknown"]);
  assert.equal(panel.querySelector('[data-collected-family="web"] .collected-run').dataset.collectedRun, "web");
  const row = () => panel.querySelector("[data-collected-run=web]");
  const metrics = () => [...row().querySelectorAll("summary strong")].map(el => el.textContent);
  const reload = async () => { h.fire(h.document, "spider-tab-change"); await flush(); };
  assert.deepEqual(metrics(), ["2/3", "1", "0"]);
  assert.match(row().querySelector(".collected-ranges").textContent, /Ya anunciados\s*#104/);
  assert.ok(row().querySelector("img[src^=https]"));
  assert.equal(row().querySelector("img[onerror]"), null);
  assert.equal(row().querySelector("img[src^=javascript]"), null);
  const cover = row().querySelector("img[src^=https]");
  h.fire(cover, "error");
  assert.equal(cover.hidden, true);
  assert.equal(cover.nextElementSibling.hidden, false);
  h.fire(row().querySelector("ul"), "error");
  row().querySelector(".collected-booklist").open = true;
  payload = { ...payload, asOf: "2026-12-07" };
  await reload();
  assert.deepEqual(metrics(), ["3/3", "0", "0"]);
  assert.equal(row().querySelector(".collected-booklist").open, true);
  fail = true;
  await reload();
  assert.equal(panel.querySelector("#collected-status").hidden, false);
  assert.deepEqual(metrics(), ["3/3", "0", "0"]);
  fail = false;
  await reload();
  assert.equal(panel.querySelector("#collected-status").hidden, true);
  panel.hidden = true;
  const prior = requests;
  await reload();
  assert.equal(requests, prior);
  panel.hidden = false;
  row().querySelector("summary").focus();
  await reload();
  assert.equal(requests, prior);
  row().querySelector("summary").blur();
  h.fire(h.document, "spider-tab-change");
  h.fire(h.document, "visibilitychange");
  await flush();
  assert.equal(requests, prior + 1);

  const filter = panel.querySelector("#collected-filter");
  const search = panel.querySelector("#collected-search");
  const webFamily = () => panel.querySelector('[data-collected-family="web"]');
  assert.equal(webFamily().open, false);
  webFamily().open = false;
  h.change("en");
  assert.equal(webFamily().open, false);
  search.value = "Web of Spider-Man";
  h.fire(search, "input");
  assert.equal(webFamily().open, true);
  search.value = "";
  h.fire(search, "input");
  assert.equal(webFamily().open, false);
  filter.value = "web";
  h.fire(filter, "change");
  assert.equal(webFamily().open, true);
  h.change("es");
  const shown = () => [...panel.querySelectorAll("[data-collected-run]")];
  assert.equal(filter.querySelector('[value="web"]').textContent, "Web");
  for (const [mode, count] of [["clone", 1], ["covered", 1], ["web", 2], ["all", runs.length], ["main", runs.length]]) {
    filter.value = mode;
    h.fire(filter, "change");
    assert.equal(shown().length, count);
  }
  filter.value = "clone";
  h.fire(filter, "change");
  const volume = panel.querySelector('[data-volume="4"]');
  volume.querySelector("summary").focus();
  const before = requests;
  await reload();
  assert.equal(requests, before);
  volume.querySelector("summary").blur();
  const coverage = () => panel.querySelector('[data-volume="4"] .collected-clone-body > p').textContent;
  assert.match(coverage(), /^23 números USA · 23 sin tomo completo verificado · 0 anunciados$/);
  payload = { ...payload, books: [...payload.books, {
    ...discovered, title: "Clone Saga fixture", date: "2026-12-08",
    issues: { "amazing-scarlet-spider-1": "1", "web-of-scarlet-spider-1": "1-4" }
  }] };
  await reload();
  assert.match(coverage(), /23 sin tomo completo verificado · 5 anunciados$/);
  payload = { ...payload, asOf: "2026-12-08" };
  await reload();
  assert.match(coverage(), /18 sin tomo completo verificado · 0 anunciados$/);
  assert.match(panel.querySelector('[data-volume="4"] ol').textContent, /Ya publicado en Clone Saga fixture · #1/);

  const readingIndex = () => panel.querySelector(".collected-reading-index");
  readingIndex().open = true;
  h.change("en");
  assert.equal(readingIndex().open, true);
  filter.value = "all";
  h.fire(filter, "change");
  webFamily().open = true;
  otherSeries().open = true;
  character("black-cat-felicia-hardy").open = true;
  h.change("es");
  assert.equal(character("black-cat-felicia-hardy").open, true);
  search.value = "Felicia Hardy";
  h.fire(search, "input");
  assert.deepEqual(characterRuns("black-cat-felicia-hardy"), ["felicia", "black-cat"]);
  assert.equal(otherSeries().open, true);
  assert.equal(character("black-cat-felicia-hardy").open, true);
  search.value = "Amazing";
  h.fire(search, "input");
  assert.equal(panel.querySelector('[data-collected-family="amazing"]').open, true);
  panel.querySelector(".collected-run").open = true;
  panel.querySelector(".collected-booklist").open = true;
  panel.querySelector("#collected-method-title").parentElement.open = true;
  panel.querySelector("#collected-clone-guide details").open = true;
  panel.hidden = true;
  await reload();
  panel.hidden = false;
  await reload();
  assert.equal(panel.querySelectorAll("details[open]").length, 0);
  assert.equal(search.value, "Amazing");
  h.change("es");
  assert.equal(panel.querySelectorAll("details[open]").length, 0);
  search.value = "";
  h.fire(search, "input");
  assert.equal(webFamily().open, false);
  assert.equal(panel.querySelectorAll("details[open]").length, 0);
  filter.value = "all";
  h.fire(filter, "change");
  assert.equal(panel.querySelector("#collected-more"), null);
  assert.equal(shown().length, runs.length);
  search.value = "Spider-Girl";
  h.fire(search, "input");
  assert.deepEqual(new Set(shown().map((element) => element.dataset.collectedRun)), new Set(["other", "spider-girl-2"]));
  search.value = "missing";
  h.fire(search, "input");
  assert.match(panel.querySelector("#collected-series").textContent, /Sin resultados/);
});
