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
  for (const source of ["spider-collected-data", "spider-collected"]) {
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

test("the sourced classic runs count unique complete issues and keep excerpts and announcements separate", (t) => {
  const { document, run } = loadSection(t);
  const row = (id) => document.querySelector(`[data-collected-run="${id}"]`);
  const metrics = (id) => [...row(id).querySelectorAll("summary strong")].map((element) => element.textContent);
  assert.equal(row("web").open, true);
  assert.equal(row("web").querySelector(".collected-booklist").open, false);
  assert.match(row("web").querySelector(".collected-book").textContent, /El nombre de La Rosa[\s\S]*#71–100 \+ Web of Spider-Man Annual #9[\s\S]*856 págs\./);
  assert.deepEqual(metrics("web"), ["104/129", "25", "1–2"]);
  assert.match(row("web").querySelector(".collected-ranges").textContent, /#1–103, #112[\s\S]+#104–111, #113–129/);
  assert.deepEqual(metrics("amazing"), ["393/441", "48", "2–3"]);
  assert.match(row("amazing").querySelector(".collected-ranges").textContent, /Solo fragmentos\s*#400/);
  assert.deepEqual(metrics("spectacular"), ["204/263", "59", "3–4"]);
  assert.deepEqual(metrics("team"), ["68/150", "82", "3–4"]);
  assert.match(row("team").querySelector(".collected-ranges").textContent, /Ya anunciados\s*#65–68, #71–88, #90/);
  assert.deepEqual(metrics("spider"), ["29/98", "69", "3–4"]);
  assert.equal(run("collectedRuns.find(run => run.id === 'web').total"), 129);
  for (const link of document.querySelectorAll(".collected-book a")) {
    assert.match(link.href, /^https:\/\//);
    assert.equal(link.rel, "noopener noreferrer");
  }
  const bounds = JSON.parse(run(`JSON.stringify(collectedBooks.flatMap((book) =>
    [book.issues, book.partial || {}].flatMap((mapping) => Object.entries(mapping)
      .filter(([id]) => collectedRuns.some(run => run.id === id)).map(([id, spec]) =>
        expandCollectedRanges(spec).every((issue) => issue > 0 && issue <= collectedRuns.find((run) => run.id === id).total)))
  ))`));
  assert.ok(bounds.every(Boolean));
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
    .includes('collected-featured')`), true);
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
    assert.equal(run(`sharedCollectionLabels.${lang}.length === sharedCollectionLabels.es.length && sharedCollectionLabels.${lang}.every(Boolean)`), true);
    assert.ok(run(`cloneSagaTitles.${lang}`));
  }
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
    { id: "web", title: "Marvel Team-Up / Web of Spider-Man", reading: "Team-Up #150 → Web #1", source: "https://www.comics.org/series/3059/" },
    { id: "amazing", title: "Amazing", reading: "Amazing #406 → Amazing Scarlet Spider #1–2" },
    { id: "side", title: "Other documented sequence" }
  ];
  const runs = [
    { id: "web", title: "Web of Spider-Man", years: "1985–1995", family: "web", order: 2, numbers: [103, 104, 112], total: 3 },
    { id: "scarlet", title: "Amazing Scarlet Spider", years: "1995", family: "amazing", cloneReplacement: true, total: 2 },
    { id: "other", title: "Spider-Girl", years: "1998", family: "other", total: 10 },
    { id: "unknown", title: "Ulterior", years: "1999", family: "unknown", total: 2 },
    ...Array.from({ length: 32 }, (_, i) => ({ id: `test-${i}`, title: `Spider test ${i}`, years: "2010", family: i === 0 ? "web" : "side", order: i < 2 ? undefined : 3, total: 2 }))
  ];
  const discovered = {
    title: "<img onerror=invalid()> Panini fixture", issues: { web: "104,112" }, line: "Marvel Héroes",
    date: "2026-12-07", source: "https://www.panini.es/comics/fixture", cover: "https://www.panini.es/media/catalog/product/test.jpg"
  };
  const precedents = [{ title: "Matanza de prueba", size: 25, source: "https://www.panini.es/shp_esp_es/synthetic.html" }];
  const plans = [
    { members: ["web", "other"], estimate: [1, 2], years: ["1995"], issues: { web: [104], other: [1, 2] }, size: 3, precedents },
    { members: ["web", "scarlet"], estimate: [1, 1], years: ["1995"], issues: { web: [112], scarlet: [1, 2] }, size: 3, precedents }
  ];
  payload = { asOf: "2026-12-06", groups, runs, plans, books: [discovered, {
    ...discovered, date: "2026-11-26", title: "Previous release", issues: { web: "103,112" }, cover: "javascript:alert(1)"
  }] };
  await flush();
  const panel = h.document.getElementById("tomos-spiderman");
  assert.match(panel.querySelector("#collected-shared").textContent, /1–2 tomos estimados/);
  assert.ok(panel.querySelector("#collected-shared-list a"));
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
  panel.querySelector("#collected-shared-title").focus();
  await reload();
  assert.equal(requests, prior);
  panel.querySelector("#collected-shared-title").blur();
  h.fire(h.document, "spider-tab-change");
  h.fire(h.document, "visibilitychange");
  await flush();
  assert.equal(requests, prior + 1);

  const filter = panel.querySelector("#collected-filter");
  const search = panel.querySelector("#collected-search");
  const shown = () => [...panel.querySelectorAll("[data-collected-run]")];
  for (const [mode, count] of [["clone", 1], ["covered", 1], ["web", 2], ["all", 30]]) {
    filter.value = mode;
    h.fire(filter, "change");
    assert.equal(shown().length, count);
  }
  h.fire(panel.querySelector("#collected-more"), "click");
  assert.equal(shown().length, runs.length);
  search.value = "Spider-Girl";
  h.fire(search, "input");
  assert.equal(shown()[0].dataset.collectedRun, "other");
  search.value = "missing";
  h.fire(search, "input");
  assert.match(panel.querySelector("#collected-series").textContent, /Sin resultados/);
});
