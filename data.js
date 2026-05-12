window.APP_DATA = {
  currentVersion: "2026-05-12-9",
  naming: {
    person1: "Er",
    person2: "Sie"
  },
  notes: [
    "Die eingelesenen Blutwerte gehoeren nur zu ihm.",
    "Fuer sie werden keine Blutwerte angenommen oder gespeichert.",
    "Mahlzeiten koennen gemeinsam, nur fuer ihn, nur fuer sie oder getrennt geplant werden."
  ],
  participantOptions: [
    { value: "together", label: "Gemeinsam" },
    { value: "er", label: "Er" },
    { value: "sie", label: "Sie" },
    { value: "separate", label: "Getrennt" }
  ],
  plan: [
  {
    date: "2026-05-12",
    label: "Dienstag, 12.05.",
    type: "unterwegs",
    place: "Auswärtstermin mit Übernachtung",
    meals: {
      lunch: {
        label: "Mittag",
        text: "Kein eigener Plan. Wenn nötig: Skyr/Joghurt, Obst oder Nüsse als ruhiger Anker vor der Fahrt.",
        defaultFor: "er"
      },
      snack: {
        label: "Snack",
        text: "Wasser, Kaffee bewusst dosieren, optional Apfel plus Nüsse für unterwegs.",
        defaultFor: "er"
      },
      dinner: {
        label: "Abend",
        text: "Auswärts essen. Genuss einplanen, Portion bewusst wählen.",
        defaultFor: "together"
      }
    },
    prep: "Keine Kochpflicht. Nur ruhig durch den Tag kommen.",
    health: "Nicht perfekt planen, sondern Eskalation vermeiden.",
    status: "geplant"
  },
  {
    date: "2026-05-13",
    label: "Mittwoch, 13.05.",
    type: "Seminar + Einkauf",
    place: "Allianz-Seminar, Einkauf auf dem Heimweg",
    meals: {
      lunch: {
        label: "Mittag",
        text: "Warmes Mittagessen im Seminar. Gemüse zuerst, klare Proteinquelle, Stärkeportion normal halten.",
        defaultFor: "er"
      },
      snack: {
        label: "Snack",
        text: "Proteinshake, Obst oder Nüsse für die Heimfahrt.",
        defaultFor: "er"
      },
      dinner: {
        label: "Abend",
        text: "Salat-/Gemüseplatte mit Hummus und Ei, Thunfisch oder Tofu.",
        defaultFor: "together"
      }
    },
    prep: "Für Do-So einkaufen. Lammkeule vorbereiten, Miso-Lachs-Zutaten mitnehmen.",
    health: "Nach Seminar und Einkauf nur leicht essen, keine Kochshow.",
    status: "geplant"
  },
  {
    date: "2026-05-14",
    label: "Donnerstag, 14.05.",
    type: "Feiertag",
    place: "Wetter eher mäßig",
    meals: {
      lunch: {
        label: "Mittag",
        text: "Müsli Beere-Nuss oder kleine Restebowl: Hafer, Skyr/Joghurt, TK-Beeren, Leinsamen, Walnüsse, Zimt.",
        defaultFor: "separate"
      },
      snack: {
        label: "Snack",
        text: "Apfel plus Nüsse oder Gemüsesticks mit Hummus.",
        defaultFor: "er"
      },
      dinner: {
        label: "Abend",
        text: "Lammkeule aus dem Ofen mit Rosmarin, Knoblauch, Zitrone, Kartoffeln, Karotten, Zwiebeln und grünem Gemüse.",
        defaultFor: "together"
      }
    },
    prep: "Nach dem Essen Fleisch vom Knochen lösen. Freitag-Portion zerrupfen, übrige Reste kühlen oder einfrieren.",
    health: "Feiertagsessen ist okay, weil Reste und Beilagen bewusst geplant sind.",
    status: "geplant"
  },
  {
    date: "2026-05-15",
    label: "Freitag, 15.05.",
    type: "Restetag",
    place: "Nach Feiertag",
    meals: {
      lunch: {
        label: "Mittag",
        text: "Leichte Bowl oder Müsli, je nachdem wie spät und schwer Donnerstag war.",
        defaultFor: "separate"
      },
      snack: {
        label: "Snack",
        text: "Skyr laktosefrei mit Beeren oder Apfel plus 25-30 g Nüsse.",
        defaultFor: "er"
      },
      dinner: {
        label: "Abend",
        text: "Scharfes Lamm-Chili: zerrupfte Lammreste, Bohnen, Paprika, Tomaten, Zwiebel, Knoblauch, Chili und Kreuzkümmel.",
        defaultFor: "together"
      }
    },
    prep: "Chili-Rest schnell kühlen. Samstagabend als Notanker oder Sonntagmittag sichern.",
    health: "Bohnen und Paprika holen Ballaststoffe zurück in den Tag.",
    status: "geplant"
  },
  {
    date: "2026-05-16",
    label: "Samstag, 16.05.",
    type: "lange Fahrt",
    place: "Beerdigung, Autofahrt",
    meals: {
      lunch: {
        label: "Mittag",
        text: "Vor der Fahrt: Müsli oder Vollkornbrot mit Ei/Hummus. Kaffee und Kuchen vor Ort einplanen.",
        defaultFor: "separate"
      },
      snack: {
        label: "Snack",
        text: "Für die Fahrt: Wasser, Obst, Nüsse, optional belegtes Vollkornbrot.",
        defaultFor: "er"
      },
      dinner: {
        label: "Abend",
        text: "Chili-Rest oder sehr einfache Heimkomm-Option. Kein neues Kochprojekt.",
        defaultFor: "together"
      }
    },
    prep: "Freitagabend Snack-/Fahrtbox packen.",
    health: "Logistiktag: genug trinken, Hunger abfangen, Kuchen nicht moralisieren.",
    status: "geplant"
  },
  {
    date: "2026-05-17",
    label: "Sonntag, 17.05.",
    type: "Wochenende",
    place: "Wieder Zeit, schönes Essen",
    meals: {
      lunch: {
        label: "Mittag",
        text: "Müsli oder kleine Chili-Restportion, damit abends Platz für das Sonntagsgericht bleibt.",
        defaultFor: "separate"
      },
      snack: {
        label: "Snack",
        text: "Gemüsesticks mit Hummus oder Skyr/Joghurt mit Obst.",
        defaultFor: "er"
      },
      dinner: {
        label: "Abend",
        text: "Miso-Lachs mit Sesam, Ingwer, Pilzen, Brokkoli oder Pak Choi und Vollkornreis.",
        defaultFor: "together"
      }
    },
    prep: "Müsli-Basis für Mo/Di ansetzen. Übrige Lamm- oder Chili-Reste einfrieren.",
    health: "Fisch, Gemüse und Vollkornreis passen gut zum Gesundheits-Fokus.",
    status: "geplant"
  }
],
  shopping: [
  { category: "Müsli & Snacks", item: "Haferflocken", amount: "500 g Packung", note: "Basis für Müsli" },
  { category: "Müsli & Snacks", item: "Laktosefreier Skyr/Joghurt oder Sojajoghurt", amount: "4-6 Portionen", note: "Proteinanker" },
  { category: "Müsli & Snacks", item: "TK-Beeren, Äpfel, Bananen", amount: "nach Bedarf", note: "Obst und Pflanzenpunkte" },
  { category: "Müsli & Snacks", item: "Nüsse und Leinsamen", amount: "kleine Packungen", note: "Portionen abwiegen" },
  { category: "Gemüse", item: "Paprika", amount: "4 Stück", note: "Chili und Rohkost" },
  { category: "Gemüse", item: "Karotten", amount: "1 kg", note: "Lamm, Rohkost, Fahrtbox" },
  { category: "Gemüse", item: "Gurke und Salat", amount: "je 1", note: "leichte Beilage" },
  { category: "Gemüse", item: "Brokkoli/Pak Choi", amount: "500-700 g", note: "Miso-Lachs" },
  { category: "Gemüse", item: "Pilze", amount: "250-400 g", note: "Miso-Lachs" },
  { category: "Gemüse", item: "Grüne Bohnen oder Brokkoli", amount: "400-500 g", note: "Donnerstag" },
  { category: "Protein", item: "Lammkeule mit Knochen", amount: "1,2-1,8 kg", note: "Feiertag plus Reste" },
  { category: "Protein", item: "Lachs", amount: "300-380 g", note: "TK oder sehr frisch für Sonntag" },
  { category: "Protein", item: "Eier, Thunfisch oder Tofu", amount: "1 Option", note: "Mittwochabend" },
  { category: "Vorrat", item: "Bohnen", amount: "2 Dosen", note: "Lamm-Chili" },
  { category: "Vorrat", item: "Gehackte Tomaten", amount: "2 Dosen", note: "Lamm-Chili" },
  { category: "Vorrat", item: "Kartoffeln", amount: "1,5-2 kg", note: "Lammbeilage" },
  { category: "Vorrat", item: "Vollkornreis", amount: "500 g", note: "Sonntag und Vorrat" },
  { category: "Vorrat", item: "Vollkornbrot oder Wraps", amount: "1 Packung", note: "Fahrtbox" },
  { category: "Gewürze & Saucen", item: "Miso, Sojasauce, Ingwer, Sesam", amount: "nach Bestand", note: "Miso-Lachs" },
  { category: "Gewürze & Saucen", item: "Zitronen, Senf, Rosmarin, Thymian, Knoblauch", amount: "nach Bestand", note: "Lamm und Dressing" },
  { category: "Gewürze & Saucen", item: "Chili, Kreuzkümmel, geräucherte Paprika", amount: "nach Bestand", note: "Chili" },
  { category: "Genuss / Ausnahme", item: "Hummus", amount: "1 Becher oder Zutaten", note: "Snack und Rohkost" }
],
  infoSections: [
  {
    title: "Tagesanker",
    eyebrow: "Aus Wochenplan übernommen",
    items: [
      "Stabil statt perfekt: realistische Aufstehzeit, Wasser, Licht, kurze Bewegung.",
      "Mittag sichern: Bürotage brauchen Boxen, Homeoffice bekommt warme Reste, Bowl oder Müsli.",
      "Snack geplant: Skyr, Obst, Nüsse oder Shake als Schutz vor Chips, Süßem und Abendhunger.",
      "Bewegung: Kraft oder Spaziergang vor dem Abendmodus, danach Abendessen bis etwa 20 Uhr."
    ]
  },
  {
    title: "Mengen für zwei",
    eyebrow: "Portionslogik",
    items: [
      "Unter der Woche schlanker, Wochenende und Feiertag etwas großzügiger.",
      "Normale gemeinsame Mahlzeit: grob 300 g rohe Proteinquelle, 90-120 g trockene Stärke oder 500-600 g Kartoffeln, 600-750 g Gemüse.",
      "Müsli: seine Portion größer, ihre Portion kleiner; Nüsse und Erdnussmus bewusst dosieren."
    ]
  },
  {
    title: "Lamm-Restestrategie",
    eyebrow: "Do bis Sa",
    items: [
      "Donnerstag: Lammkeule 1,2-1,8 kg mit Kartoffeln, Karotten/Zwiebeln und grünem Gemüse.",
      "Freitag: 350-500 g zerrupfte Lammreste als scharfes Chili mit Bohnen, Paprika und Tomaten.",
      "Samstag: Chili-Rest als sichere Heimkomm-Option.",
      "Alles, was bis Sonntag nicht realistisch gegessen wird, einfrieren."
    ]
  },
  {
    title: "Haltbarkeit",
    eyebrow: "Frische-Regeln",
    items: [
      "Müsli-Basis maximal für zwei Tage vorbereiten.",
      "Frischer Fisch nur für Einkaufstag oder Folgetag; für Sonntag besser TK-Lachs oder direkt einfrieren.",
      "Gekochte Reste schnell kühlen und klar als nächste Mahlzeit oder Tiefkühlreserve festlegen.",
      "Reis frisch oder am Vortag kochen, schnell kühlen, nicht als Wochenbatch."
    ]
  },
  {
    title: "30-Pflanzen-Ziel",
    eyebrow: "Abwechslung",
    items: [
      "Gezählt werden Gemüse, Obst, Hülsenfrüchte, Vollkorn, Nüsse, Samen, Kräuter und Gewürze.",
      "Lamm-Chili bringt Bohnen, Paprika, Tomate, Zwiebel, Knoblauch, Chili, Kreuzkümmel und geräucherte Paprika.",
      "Miso-Lachs bringt Brokkoli oder Pak Choi, Pilze, Ingwer, Sesam, Frühlingszwiebeln und Vollkornreis."
    ]
  },
  {
    title: "Gesundheitsfokus & Privatsphäre",
    eyebrow: "Wichtig",
    items: [
      "Die eingelesenen Blutwerte gehören nur zu ihm.",
      "Für sie werden keine Blutwerte angenommen oder gespeichert.",
      "Die App nutzt daraus nur abgeleitete Leitplanken: weniger Alkohol, keine Süßgetränke, mehr Ballaststoffe, Gemüse, Hülsenfrüchte, Vollkorn und Fisch.",
      "Keine Diagnose, keine medizinische Bewertung."
    ]
  }
]
};
