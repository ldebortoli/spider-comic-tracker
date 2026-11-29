const cloneSagaSeries = {
  web: ["web", "Web of Spider-Man"],
  amazing: ["amazing", "The Amazing Spider-Man"],
  amazingAnnual: ["amazing-spider-man-annual-1", "The Amazing Spider-Man Annual"],
  spider: ["spider", "Spider-Man"],
  spectacular: ["spectacular", "The Spectacular Spider-Man"],
  unlimited: ["spider-man-unlimited-1", "Spider-Man Unlimited"],
  sensational: ["sensational-spider-man-1", "The Sensational Spider-Man"],
  sensationalAnnual: ["sensational-spider-man-annual-1", "The Sensational Spider-Man Annual"],
  teamUp: ["spider-man-team-up-1", "Spider-Man Team-Up"],
  scarletUnlimited: ["scarlet-spider-unlimited-1", "Scarlet Spider Unlimited"],
  webScarlet: ["web-of-scarlet-spider-1", "Web of Scarlet Spider"],
  amazingScarlet: ["amazing-scarlet-spider-1", "Amazing Scarlet Spider"],
  scarlet: ["scarlet-spider-1", "Scarlet Spider"],
  spectacularScarlet: ["spectacular-scarlet-spider-1", "Spectacular Scarlet Spider"],
  lostYears: ["spider-man-the-lost-years-1", "Spider-Man: The Lost Years"],
  funeral: ["spider-man-funeral-for-an-octopus-1", "Spider-Man: Funeral for an Octopus"],
  cloneJournal: ["spider-man-the-clone-journal-1", "Spider-Man: The Clone Journal"],
  amazingSpecial: ["amazing-spider-man-super-special-1", "Amazing Spider-Man Super Special"],
  spiderSpecial: ["spider-man-super-special-1", "Spider-Man Super Special"],
  venomSpecial: ["venom-super-special-1", "Venom Super Special"],
  spectacularSpecial: ["spectacular-spider-man-super-special-1", "Spectacular Spider-Man Super Special"],
  webSpecial: ["web-of-spider-man-super-special-1", "Web of Spider-Man Super Special"],
  jackalFiles: ["spider-man-the-jackal-files-1", "Spider-Man: The Jackal Files"],
  clonageAlpha: ["spider-man-maximum-clonage-alpha-1", "Spider-Man: Maximum Clonage Alpha"],
  clonageOmega: ["spider-man-maximum-clonage-omega-1", "Spider-Man: Maximum Clonage Omega"],
  newWarriors: ["new-warriors-1", "New Warriors"],
  parkerYears: ["spider-man-the-parker-years-1", "Spider-Man: The Parker Years"],
  greenGoblin: ["green-goblin-1", "Green Goblin"],
  finalAdventure: ["spider-man-the-final-adventure-1", "Spider-Man: The Final Adventure"],
  redemption: ["spider-man-redemption-1", "Spider-Man: Redemption"],
  daredevil: ["daredevil-1", "Daredevil"],
  osbornJournal: ["spider-man-the-osborn-journal-1", "Spider-Man: The Osborn Journal"]
};

// Each entry is a reading step. A range means consecutive issues of that title
// can be read together before switching to the next series.
const cloneSagaVolumes = [
  {
    title: "Power and Responsibility",
    order: [
      // Issue #0 reprints stories already included in the regular issues below and in volume 2.
      ["lostYears", 1, 3],
      ["web", 117], ["amazing", 394], ["spider", 51], ["spectacular", 217],
      ["web", 118], ["unlimited", 7], ["spider", 52], ["web", 119], ["spider", 53],
      ["amazing", 395], ["spectacular", 218], ["amazing", 396], ["spectacular", 219]
    ]
  },
  {
    title: "Web of Life / Web of Death",
    order: [
      ["web", 120], ["amazing", 397], ["spider", 54], ["spectacular", 220],
      ["amazing", 398], ["web", 121], ["spider", 55], ["spectacular", 221],
      ["unlimited", 8], ["funeral", 1, 3], ["web", 122], ["amazing", 399], ["spider", 56],
      ["cloneJournal", 1], ["spectacular", 222], ["web", 123],
      ["amazingSpecial", 1], ["spiderSpecial", 1], ["venomSpecial", 1], ["spectacularSpecial", 1], ["webSpecial", 1],
      ["amazing", 400], ["spider", 57], ["spectacular", 223], ["web", 124],
      ["amazing", 401], ["spider", 58], ["spectacular", 224], ["unlimited", 9]
    ]
  },
  {
    title: "The Trial of Peter Parker / Maximum Clonage",
    order: [
      ["web", 125], ["amazing", 402], ["spider", 59], ["spectacular", 225],
      ["web", 126], ["amazing", 403], ["spider", 60], ["spectacular", 226],
      ["jackalFiles", 1], ["newWarriors", 61], ["clonageAlpha", 1],
      ["web", 127], ["amazing", 404], ["spider", 61], ["spectacular", 227], ["clonageOmega", 1],
      ["web", 128], ["amazing", 405], ["spider", 62], ["unlimited", 10], ["newWarriors", 62],
      ["spectacular", 228], ["web", 129], ["newWarriors", 63, 64],
      ["amazing", 406], ["spider", 63], ["teamUp", 1], ["spectacular", 229]
    ]
  },
  {
    title: "Virtual Mortality / The Return of Spider-Man",
    order: [
      ["parkerYears", 1], ["newWarriors", 65], ["scarletUnlimited", 1],
      ["webScarlet", 1], ["amazingScarlet", 1], ["scarlet", 1], ["spectacularScarlet", 1],
      ["webScarlet", 2], ["amazingScarlet", 2], ["greenGoblin", 3], ["newWarriors", 66],
      ["scarlet", 2], ["spectacularScarlet", 2], ["sensational", 0],
      ["amazing", 407], ["spider", 64], ["webScarlet", 3], ["newWarriors", 67],
      ["webScarlet", 4], ["spectacular", 230], ["sensational", 1], ["amazing", 408], ["spider", 65]
    ]
  },
  {
    title: "The Return of Kaine / Redemption",
    order: [
      ["finalAdventure", 1, 4], ["unlimited", 11], ["teamUp", 2],
      ["spectacular", 231], ["sensational", 2], ["amazing", 409], ["spider", 66],
      ["spectacular", 232], ["sensational", 3], ["amazing", 410], ["spider", 67],
      ["spectacular", 233], ["sensational", 4], ["amazing", 411], ["spider", 68],
      ["spectacular", 234], ["sensational", 5], ["amazing", 412], ["unlimited", 12],
      ["spider", 69], ["teamUp", 3], ["sensational", 6], ["redemption", 1, 4],
      ["amazing", 413], ["daredevil", 354], ["spider", 70]
    ]
  },
  {
    title: "Revelations",
    order: [
      ["spectacular", 235, 236], ["sensational", 7], ["amazing", 414], ["spider", 71],
      ["spectacular", 237], ["unlimited", 13], ["teamUp", 4], ["sensational", 8],
      ["amazing", 415], ["spider", 72], ["amazing", 416],
      ["sensational", 9, 10], ["spectacular", 238, 239],
      ["spider", 73], ["amazingAnnual", 1996], ["spider", 74], ["amazing", 417], ["unlimited", 14], ["teamUp", 5],
      ["sensationalAnnual", 1996],
      ["spectacular", 240], ["sensational", 11], ["amazing", 418], ["spider", 75],
      ["spectacular", 241], ["osbornJournal", 1]
    ]
  }
];

const cloneSagaSources = [
  ["Spider-Man: Clone Saga Omnibus", "https://www.comics.org/series/73310/", "en"],
  ["Spider-Man: Ben Reilly Omnibus", "https://www.comics.org/series/136772/", "en"],
  ["El Asombroso Spiderman: Matanza Máxima (Panini)", "https://www.panini.es/shp_esp_es/marvel-h-roes-el-asombroso-spiderman-matanza-m-xima-sclmh205-es01.html", "es"]
];
