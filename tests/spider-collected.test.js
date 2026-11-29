const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { test } = require("node:test");
const { JSDOM } = require("jsdom");

function loadSection(t, storedLanguage) {
  const dom = new JSDOM(fs.readFileSync(require.resolve("../public/index.html"), "utf8"), {
    runScripts: "outside-only",
    url: "http://localhost:8787/#tomos-spiderman"
  });
  t.after(() => dom.window.close());
  const { document, localStorage, Event } = dom.window;
  if (storedLanguage) localStorage.setItem("spider-tracker-collected-language", storedLanguage);
  const context = dom.getInternalVMContext();
  const run = (source) => vm.runInContext(source, context);
  const appSource = fs.readFileSync(require.resolve("../public/app"), "utf8");
  run(appSource.slice(appSource.indexOf("function escapeHtml"), appSource.indexOf("function escapeUrl")));
  for (const source of ["spider-collected-data", "spider-collected"]) {
    const filename = require.resolve(`../public/${source}`);
    vm.runInContext(fs.readFileSync(filename, "utf8"), context, { filename });
  }
  const select = document.getElementById("collected-language");
  return {
    document, select, localStorage, run,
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
  assert.match(row("web").querySelector(".collected-book").textContent, /El nombre de La Rosa[\s\S]*856 págs\.[\s\S]*#71–100 \+ Web of Spider-Man Annual #9/);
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
    [book.issues, book.partial || {}].flatMap((mapping) => Object.entries(mapping).map(([id, spec]) =>
      expandCollectedRanges(spec).every((issue) => issue > 0 && issue <= collectedRuns.find((run) => run.id === id).total)
    ))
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
  }
});
