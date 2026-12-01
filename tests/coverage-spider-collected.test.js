const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { test } = require("node:test");
const { getCollectedCoverage } = require("../src/spider-collected");
const { estimateSharedCollections } = require("../src/spider-collected-estimates");

const asOf = new Date("2026-11-29T12:00:00+01:00");
const item = (series_name, volume_number, issue_number, release_date, issue_label = String(issue_number)) =>
  ({ series_name, volume_number, issue_number, release_date, issue_label });

function setup(t, catalog, products, ownedIssues = []) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "spider-collected-"));
  t.after(() => fs.rmSync(directory, { recursive: true, force: true }));
  const manual = path.join(directory, "spider-collected-overrides.json");
  return {
    read: (date = asOf) => getCollectedCoverage({
      listCatalogIssuesForPaniniMatching: () => catalog,
      listCollectedPaniniProducts: () => products,
      listOwnedCollectedIssues: () => ownedIssues
    }, directory, date),
    write: (payload) => fs.writeFileSync(manual, JSON.stringify(payload), "utf8")
  };
}

test("owned edition links reach the right series and preserve supplements outside the editorial plan", (t) => {
  const book = (editionId, series, volume, number, label = String(number), date = null) => ({
    editionId, title: `Edición ${editionId}`, series, volume, number, label, date, publisher: "Panini"
  });
  const { read } = setup(t, [item("Sinister War", 1, 1, "2021-07-14"), item("FF", 1, 1, "2011-03-23"),
    item("FF", 1, 2, "2011-04-27")], [], [
    book(1, "Marvel Knights: Spider-Man", 1, 13, "13", "2005-02-01"),
    book(1, "Marvel Knights: Spider-Man", 1, 14), book(2, "Marvel Knights: Spider-Man", 1, 13),
    book(1, "The Amazing Spider-Man", 5, 20, "20.HU"), book(3, "Superior Spider-Man", 1, 27, "27.NOW"),
    book(3, "Mystery Book", 1, 1), book(3, "Superior Spider-Man", 1, 28, ""), book(4, "Sinister War", 1, 1),
    { ...book(5, null, null, null), title: "Spiderman sin vínculos", label: null },
    { ...book(6, null, null, null), title: "Edición ajena", label: null },
    book(7, "FF", 1, 1),
    { ...book(8, "Web of Spider-Man", 2, 8), source: "https://fichas.universomarvel.com/esp/sppan2054.html" },
    { ...book(8, "Web of Spider-Man", 2, 12), source: "https://fichas.universomarvel.com/esp/sppan2054.html" },
    { ...book(9, null, null, null), label: null, source: "https://fichas.universomarvel.com/esp/sppan2056.html" }
  ]);
  const { books, runs, ownedBooks, unlinkedOwnedBooks } = read();
  assert.ok(!books.some((book) => book.title === "Edición 1"));
  assert.deepEqual(Object.keys(ownedBooks), ["marvel-knights-spider-man-1", "amazing-5", "superior-spider-man-1", "sinister-war-1", "ff-1", "web-of-spider-man-2", "amazing-2"]);
  assert.deepEqual(runs.find((run) => run.id === "ff-1").numbers, [1]);
  assert.deepEqual(ownedBooks["marvel-knights-spider-man-1"].map(({ title, date, issues }) => ({ title, date, issues })), [
    { title: "Edición 1", date: "2005-02-01", issues: [{ label: "13", number: 13 }, { label: "14", number: 14 }] },
    { title: "Edición 2", date: null, issues: [{ label: "13", number: 13 }] }
  ]);
  assert.deepEqual(ownedBooks["amazing-5"][0].issues, [{ label: "20.HU", number: null }]);
  assert.deepEqual(ownedBooks["superior-spider-man-1"][0].issues, [{ label: "27", number: 27 }]);
  assert.deepEqual(ownedBooks["web-of-spider-man-2"][0].excerpts.map(({ number }) => number), [7, 9, 10]);
  assert.deepEqual(ownedBooks["web-of-spider-man-2"][0].issues.map(({ number }) => number), [8, 12]);
  assert.match(ownedBooks["amazing-2"][0].title, /El origen de las especies/);
  assert.deepEqual(ownedBooks["amazing-2"][0].excerpts.map(({ number }) => number), [642, 643, 644, 645]);
  assert.deepEqual(unlinkedOwnedBooks.map((book) => book.title), ["Spiderman sin vínculos"]);
});

test("owned issues are complete when both story editions are present", (t) => {
  const { read } = setup(t, [], [], [
    { editionId: 1, title: "Asombroso Spiderman 54", source: "https://fichas.universomarvel.com/esp/sppan2054.html" },
    { editionId: 2, title: "Jackpot y la Gata Negra", source: "https://fichas.universomarvel.com/esp/asppresp12.html" },
    { editionId: 2, title: "Jackpot y la Gata Negra", source: "https://fichas.universomarvel.com/esp/asppresp12.html" },
    { editionId: 3, title: "Asombroso Spiderman 43", source: "https://fichas.universomarvel.com/esp/sppan2043.html",
      series: "Amazing Spider-Man", volume: 2, label: "601", number: 601 },
    { editionId: 3, title: "Asombroso Spiderman 43", source: "https://fichas.universomarvel.com/esp/sppan2043.html",
      series: "Amazing Spider-Man", volume: 2, label: "600", number: 600 },
    { editionId: 4, title: "Asombroso Spiderman 44", source: "https://fichas.universomarvel.com/esp/sppan2044.html" }
  ]);
  const { ownedBooks } = read();
  const [main, backups] = ownedBooks["web-of-spider-man-2"];
  assert.deepEqual(main.excerpts.filter((issue) => issue.complete).map((issue) => issue.number), [9, 10]);
  assert.deepEqual(backups.excerpts.map(({ number, complete }) => [number, complete]), [[9, true], [10, true], [11, false]]);
  assert.equal(main.excerpts[1].missing, "Reflections");
  assert.equal(backups.excerpts[2].missing, "Asombroso Spiderman #57");
  assert.deepEqual(ownedBooks["amazing-2"][0].issues, [{ label: "600", number: 600 }]);
  assert.ok(ownedBooks["amazing-2"].every((book) => book.excerpts[0].complete && book.excerpts[0].number === 601));
});

function product(title, number, containsRaw, overrides = {}) {
  return {
    title, containsRaw, pages: 530, isbn: String(9788000000000 + number), formatLabel: "Cartoné",
    date: "2026-11-26", productUrl: `https://www.panini.es/shp_esp_es/fixture-sclmh${number}-es01.html`,
    coverImageUrl: "https://www.panini.es/media/catalog/product/example.jpg?utm_id=discard",
    ...overrides
  };
}

test("the expanded US catalog groups continuations and keeps distinct volume and legacy numbering", (t) => {
  const { read } = setup(t, [
    item("Amazing Spider-Man", 7, 12, "2025-08-13"),
    item("Amazing Spider-Man", 7, 1004, "2026-11-25"),
    item("Amazing Spider-Man", 7, 1005, "2026-12-09"),
    item("Amazing Spider-Man", 7, 12, "2025-08-13", "12.1"),
    item("Peter Parker, The Spectacular Spider-Man", 1, 42, "1980-08-10"),
    item("Peter Parker, Spider-Man", 1, 156, "2012-08-10"),
    item("Peter Parker", 1, 1, "2010-03-24"),
    item("Peter Parker: The Spectacular Spider-Man", 1, 311, "2018-08-10"),
    item("Peter Parker, The Spectacular Spider-Man Annual", 1, 1, "1979-08-10"),
    item("Peter Parker: The Spectacular Spider-Man Annual", 1, 1, "2018-08-10"),
    item("Marvel Knights: Spider-Man", 1, 21, "2005-08-10"),
    item("Spider-Man and Wolverine", 1, 1, "2003-08-10"),
    item("Spider-Man & Wolverine", 1, 1, "2025-08-10"),
    item("Spider-Gwen", 1, 1, "2015-01-01"),
    item("Spider-Gwen", 2, 1, "2015-11-01"),
    item("All-New Spider-Gwen: The Ghost-Spider", 1, 1, "2025-08-01"),
    item("Spider-Girl (UK)", 1, 1, "2010-01-01"),
    item("Spider-Man", 1, -1, "1997-08-01"),
    item("Spider-Man", 0, 1, "2000-08-01"),
    item("Spider-Man Noir", 3, 1, null),
    item("Amazing Fantasy", 1, 15, "1962-08-01"),
    item("Captain America", 1, 16, "1962-08-01")
  ], []);
  const result = read();
  const run = id => result.runs.find(item => item.id === id);
  assert.deepEqual(result.runs.filter(item => /^amazing(?:-\d)?$/.test(item.id)).map(item => item.total).sort((a, b) => a - b),
    [2, 18, 45, 70, 93, 259, 442]);
  assert.ok(run("amazing-4").numbers.includes(32));
  assert.deepEqual(run("peter-parker-1").numbers, [1]);
  assert.deepEqual(run("amazing-7").numbers, [12, 1004]);
  assert.equal(run("web").family, run("team").family);
  assert.equal(run("spectacular").total, 264);
  for (const id of ["amazing", "spectacular", "spider", "sensational-spider-man-1", "untold-tales-of-spider-man-1", "venom-seed-of-darkness-1"]) {
    assert.equal(run(id).numbers[0], -1, id);
  }
  assert.equal(run("sensational-spider-man-1").numbers[1], 0);
  assert.match(run("amazing").title, /\(Vol\. 1\)$/);
  assert.deepEqual(result.groups.slice(0, 2).map(({ id }) => id), ["amazing", "web"]);
  assert.match(result.groups.find(group => group.id === "amazing").title, /Amazing Scarlet Spider \/ Superior Spider-Man/);
  assert.match(result.groups.find(group => group.id === "web").title, /Web of Scarlet Spider \/ The Sensational Spider-Man/);
  assert.equal(run("amazing-2").numbers.includes(59), false);
  assert.equal(run("ultimate-spider-man-3").total, 24);
  assert.notEqual(run("ultimate-spider-man-1").family, run("ultimate-spider-man-3").family);
  assert.equal(run("ghost-spider-1"), undefined);
  assert.ok(run("spider-man-and-wolverine-2025"));
  assert.ok(run("peter-parker-the-spectacular-spider-man-annual-2018"));
  assert.equal(run("peter-parker-the-spectacular-spider-man-annual-2018").family, "spectacular");
  assert.deepEqual(run("spectacular-spider-man-annual-1").numbers, Array.from({ length: 14 }, (_, index) => index + 1));
  assert.equal(run("amazing-spider-man-annual-1").numbers.includes(1995), false);
  assert.equal(result.runs.length, new Set(result.runs.map(item => item.id)).size);
  assert.equal(run("amazing-fantasy-1").total, 1);
  assert.ok(result.runs.some(run => run.title.includes("Spider-Gwen")));
  assert.deepEqual(result.runs.filter(item => item.cloneReplacement).map(item => item.total).sort(), [1, 2, 2, 2, 4]);
  assert.match(result.groups.find(group => group.id === "unlimited").reading, /Scarlet Spider Unlimited/);
  assert.equal(read(new Date("2000-06-01T12:00:00Z")).asOf, "2026-11-29");
});

test("only unambiguous full numbers from valid hardcover listings enter the estimates", (t) => {
  const catalog = [item("Spider-Man Noir", 1, 1, "2009-01-01"), item("Spider-Man Noir", 2, 1, "2020-01-01"),
    item("Spider-Man 2099", 1, 1, "1992-04-01"), item("Spider-Man 2099", 1, 2, "1992-05-01"), item("Spider-Man 2099", 3, 1, "2016-04-01")];
  const volumes = [
    product("Fixture 1", 991,
      "Con Web of Spider-Man #104 a #105, #107 y #108, The Amazing Spider-Man (1963) #394-396 y material de The Spectacular Spider-Man 204; Spider-Man 2099 (1992) 1-2"),
    product("Fixture 1", 991, "Web of Spider-Man 110", { productUrl: "https://www.panini.es/shp_esp_es/reprint-sclmh991y-es01.html" }),
    product("Ambiguous reboot", 992, "The Amazing Spider-Man #1-2; Spider-Man Noir #1; Web of Spider-Man v2, 104; The Amazing Spider-Man 407 (1ª historia); The Amazing Spider-Man 408.1"),
    product("Web correctly announced", 993, "Web of Spider-Man Vol. 1, #110-111", { date: "2026-12-03" }),
    product("Rejected publisher", 994, "Web of Spider-Man 120", { productUrl: "https://other.test/fixture" }),
    product("Rejected small hardcover", 995, "Web of Spider-Man 120", { pages: 350 }),
    product("Named integral", 996, "Web of Spider-Man 120", { pages: 250, productUrl: "https://www.panini.es/shp_esp_es/fixture-smain996-es01.html" }),
    product("Rejected thin integral", 997, "Web of Spider-Man 122", { pages: 220, productUrl: "https://www.panini.es/shp_esp_es/fixture-smain997-es01.html" }),
    product("Rejected binding", 998, "Web of Spider-Man 120", { formatLabel: "Rústica" }),
    product("Rejected incomplete content", 999, " ", {}),
    product("Rejected absent date", 1000, "Web of Spider-Man 120", { date: "" }),
    product("Unrelated unknown line", 1001, "Web of Spider-Man 125", { productUrl: "https://www.panini.es/shp_esp_es/fixture.html" }),
    product("Trusted listing with bad cover", 1002, "Web of Spider-Man 123", { coverImageUrl: "https://www.panini.es/not-a-cover.jpg" }),
    product("Universe only", 1003, "Web of Spider-Man Vol.1 #114", {
      title: "Marvel Héroes: Web fixture", productUrl: "https://fichas.universomarvel.com/esp/fixture.html",
      coverImageUrl: "https://fichas.universomarvel.com/esp/portadas/fixture.jpg" }),
    product("Fixture seed latest", 1004, "Web of Spider-Man 71-100", {
      productUrl: "https://www.panini.es/shp_esp_es/marvel-h-roes-la-telara-a-de-spiderman-el-nombre-de-la-rosa-sclmh236-es01.html",
      coverImageUrl: "", date: "2026-11-27" }),
    product("Fixture foreign source", 1005, "Web of Spider-Man 129", { coverImageUrl: "https://untrusted.test/test.jpg" }),
    product("Fixture omnibus", 1006, "Marvel Knights: Spider-Man 3", { productUrl: "https://www.panini.es/shp_esp_es/test-somni981-es01.html" }),
    product("Fixture Gold", 1007, "Marvel Team-Up (1972) 101", { productUrl: "https://www.panini.es/shp_esp_es/test-sclam981-es01.html" }),
    product("Anniversary excerpts", 1008, "The Amazing Spider-Man (1999) 600/2; The Amazing Spider-Man (1963) 300")
  ];
  const { read, write } = setup(t, catalog, volumes);
  const result = read();
  const found = (title, values = result) => values.books.find(book => book.title === title);
  assert.deepEqual(found("Fixture 1").issues, { web: "104,105,107,108", amazing: "394,395,396", "spider-man-2099-1": "1,2" });
  assert.equal(found("Fixture 1").cover, "https://www.panini.es/media/catalog/product/example.jpg");
  assert.equal(result.books.filter(book => book.title === "Fixture 1").length, 1);
  assert.equal(found("Ambiguous reboot"), undefined);
  assert.ok(found("Web correctly announced"));
  assert.ok(found("Named integral"));
  assert.equal(found("Rejected thin integral"), undefined);
  assert.equal(found("Trusted listing with bad cover").cover, "");
  assert.equal(found("Fixture foreign source").cover, "");
  assert.equal(found("Fixture omnibus").line, "Marvel Omnibus");
  assert.equal(found("Fixture omnibus").issues["marvel-knights-spider-man-1"], "3");
  assert.equal(found("Fixture Gold").line, "Marvel Gold");
  assert.deepEqual(found("Anniversary excerpts").issues, { amazing: "300" });
  assert.ok(found("Marvel Héroes: Web fixture"));
  assert.equal(found("La Telaraña de Spiderman: El nombre de La Rosa").date, "2026-11-27");
  const override = {
    title: "Correction checked with publisher", source: volumes[0].productUrl, date: "2026-11-26",
    isbn: volumes[0].isbn, issues: { web: "104-106" }, cover: volumes[0].coverImageUrl
  };
  write([override]);
  const corrected = read();
  assert.deepEqual(found(override.title, corrected).issues, { web: "104-106" });
  assert.equal(found("Fixture 1", corrected), undefined);
  assert.equal(found(override.title, corrected).line, "Panini");
  write([{ ...override, source: "javascript:invalid()" }]);
  assert.throws(() => read(), /inválidos/);
  for (const issues of [{}, { unknown: "104" }, { web: "a" }, { web: "130" }, { web: "112-109" }, { web: 104 }]) {
    write([{ ...override, issues }]);
    assert.throws(() => read(), /inválidos/);
  }
  write([{ ...override, line: "Marvel Héroes", pages: 800 }]);
  assert.equal(found(override.title, read()).pages, 800);
  const latest = found("La Telaraña de Spiderman: El nombre de La Rosa");
  write([{ ...override, isbn: undefined, source: latest.source }]);
  assert.equal(found("La Telaraña de Spiderman: El nombre de La Rosa", read()), undefined);
  write([{ ...override, issues: undefined }]);
  assert.throws(() => read(), /inválidos/);
  write({});
  assert.throws(() => read(), /lista/);
});

test("weekly Panini annuals keep shorthand and dated issues distinct, and skip the superseded Stern edition", (t) => {
  const catalog = [
    item("Amazing Spider-Man Annual", 3, 1, "2014-12-10"),
    item("Peter Parker: Spider-Man Annual", 1, 1999, "1999-06-23"),
    item("Peter Parker: Spider-Man Annual", 1, 2000, "2000-10-04"),
    item("Spider-Man Noir", 1, 1, "2009-01-01"),
    item("Miles Morales: Spider-Man Annual", 2, 1, "2024-08-21")
  ];
  const { read } = setup(t, catalog, [
    product("Marvel Gold. Marvel Team-Up 5", 952, "Marvel Team-Up 91-115 y Annual 3-4"),
    product("Dated annuals", 953, "Peter Parker: Spider-Man Annual '99 y ’00; The Amazing Spider-Man Annual '97"),
    product("Unverified excerpt", 954, "Web of Spider-Man Annual #10 (1ª Historia); material de Amazing Spider-Man Annual 28"),
    product("Unmatched annual", 957, "Spider-Man Noir 1 and Annual 1"),
    product("Stern first printing", 955, "Amazing Spider-Man 224-251 y Annual 16-17", { isbn: "9788490242575" }),
    product("Old SKU without ISBN", 956, "Amazing Spider-Man 224-251", {
      isbn: "", productUrl: "https://www.panini.es/shp_esp_es/first-edition-sclmh044-es01.html" })
  ]);
  const { books, runs } = read();
  assert.deepEqual(books.find(book => book.title.endsWith("Team-Up 5")).issues, { team: Array.from({ length: 25 }, (_, i) => i + 91).join(","), "marvel-team-up-annual-1": "3,4" });
  assert.deepEqual(books.find(book => book.title === "Dated annuals").issues,
    { "peter-parker-spider-man-annual-1": "1999,2000", "amazing-spider-man-annual-1": "1997" });
  assert.equal(runs.find(run => run.id === "peter-parker-spider-man-annual-1").family, "spider");
  assert.equal(runs.find(run => run.id === "miles-morales-spider-man-annual-2").family, "miles");
  assert.deepEqual(books.find(book => book.title === "Unmatched annual").issues, { "spider-man-noir-1": "1" });
  assert.equal(books.some(book => /Unverified excerpt|Stern first printing|Old SKU/.test(book.title)), false);
});

test("projections use dated overlapping gaps, shared precedent size, and disjoint assignments", () => {
  const presentRun = (id, dates) => ({ id, dates: new Map(dates), numbers: Array.from({ length: 8 }, (_, i) => i + 1) });
  const runs = [
    presentRun("web", [[3, "1993-01-05"], [4, "1993-02-05"], [5, "1993-03-05"], [6, "1994-01-05"]]),
    presentRun("spectacular", [[3, "1993-03-15"], [4, "1993-04-15"], [5, "1994-01-15"], [6, "1994-02-15"]]),
    presentRun("amazing", [[3, "1993-06-01"], [4, "1994-07-01"], [5, "1994-08-01"], [6, "1995-01-01"]])
  ];
  const history = [
    { title: "Older cross-series book", source: "https://www.panini.es/one", issues: { web: "1,2", spectacular: "1,2", amazing: "1,2", absent: "1" } },
    { title: "Second precedent", source: "https://www.panini.es/two", date: "2022-08-01", issues: { web: "1", spectacular: "1", amazing: "1" } },
    { title: "Narrower pattern", source: "https://www.panini.es/three", issues: { web: "1", spectacular: "2" } },
    { title: "Already announced", date: "2026-12-12", issues: { web: "5", spectacular: "6" } },
    { title: "Single series", issues: { amazing: "5" } }
  ];
  const plan = estimateSharedCollections(runs, history, "2026-11-29", (spec) => spec.split(",").map(Number));
  assert.equal(plan.length, 1);
  assert.deepEqual(plan[0].issues, { amazing: [3, 4], spectacular: [3, 4, 5], web: [3, 4, 6] });
  assert.deepEqual(plan[0].years, ["1993", "1994"]);
  assert.equal(plan[0].size, 8);
  assert.deepEqual(plan[0].estimate, [2, 3]);
  assert.deepEqual(plan[0].precedents.map((book) => book.size), [6, 3]);
  const secondPlan = estimateSharedCollections([
    ...runs, presentRun("new", [[7, "1996-01-01"], [8, "1996-02-01"]]),
    presentRun("second", [[7, "1996-01-01"]])
  ], [...history, { title: "Another pattern", issues: { new: "1", second: "1" } }], "2026-11-29", spec => spec.split(",").map(Number));
  assert.deepEqual(secondPlan.map(candidate => candidate.size), [8, 3]);
});
