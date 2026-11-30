// ============================================================
//  Einstellungen für die Polterabend-Seite
//  Hier ändert ihr alles, ohne die index.html anfassen zu müssen.
// ============================================================
window.POLTER_CONFIG = {
  // Web-App-URL aus Google Apps Script (siehe ANLEITUNG.md, Schritt 2).
  // Solange das leer ist, läuft die Seite im Demo-Modus und speichert nur im eigenen Browser.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycby5bARl4tQjmcHuq2aBrB86KoT9Z_-9IQZQNKJtxi-5sMBIP-1pW-NIRJznM7XiEJHE/exec",

  paar: "Alina + Gino",
  datumISO: "2027-05-15T18:00:00",   // für Countdown und Kalendereintrag
  datumText: "Samstag, 15. Mai 2027",
  uhrzeit: "ab 18:00 Uhr",
  adresse: "Münsterstr. 99",
  ort: "48155 Münster",

  // Rückmeldefrist. Wer bis dahin zusagt, bekommt am Abend die Einwegkamera.
  anmeldenBis: "1. April 2027",

  // Einwegkamera (muss zu apps-script.gs passen)
  kamera: { frist: "2027-04-01T23:59:59+02:00", ab: "2027-05-15T18:00:00+02:00", bis: "2027-05-16T12:00:00+02:00", fotos: 5, stempel: "15 05 '27" },

  // Essens-Kategorien fürs Buffet (die Namen stehen so auch in der Tabelle)
  essen: ["Salat", "Dips", "Brot", "Fingerfood", "Dessert / Kuchen", "Sonstiges"],

  // Einkaufsplan. "proPerson" = Menge pro Gast, "fuer" = nur Fleischesser oder nur Veggies.
  // wer "gast": steht bei der Anmeldung als "Es fehlen noch ...", kat = Buffet-Kategorie von oben.
  // planPersonen ist nur der Startwert, im Dashboard lässt sich die Zahl ändern.
  einkauf: {
    planPersonen: 100, veggieStart: 0.15,
    gruppen: [
      { name: "Getränke", wer: "wir", posten: [
        { id: "bier",   name: "Bier",           einheit: "Fass 50 l",      proPerson: 1.5 / 50, faust: "1,5 l pro Person" },
        { id: "soft",   name: "Softdrinks",     einheit: "Kiste 12 × 1 l", proPerson: 0.8 / 12, faust: "0,8 l pro Person" },
        { id: "wasser", name: "Wasser",         einheit: "Kiste 12 × 1 l", proPerson: 0.5 / 12, faust: "0,5 l pro Person" },
        { id: "wein",   name: "Wein",           einheit: "Flasche 0,75 l", proPerson: 1 / 6,    faust: "1 Flasche für 6" },
        { id: "korn",   name: "Korn",           einheit: "Flasche 0,7 l",  proPerson: 1 / 15,   faust: "1 Flasche für 15" },
        { id: "roten",  name: "Roter",          einheit: "Flasche 0,7 l",  proPerson: 1 / 15,   faust: "1 Flasche für 15" }
      ]},
      { name: "Grill", wer: "wir", posten: [
        { id: "nacken",    name: "Nackensteaks", einheit: "Stück",      proPerson: 1,   fuer: "fleisch", faust: "1 pro Fleischesser" },
        { id: "wurst",     name: "Würstchen",    einheit: "Stück",      proPerson: 1.5, fuer: "fleisch", faust: "1,5 pro Fleischesser" },
        { id: "veggie",    name: "Vegetarisch (Grillkäse, Veggie-Würstchen)", einheit: "Stück", proPerson: 2.5, fuer: "veggie", faust: "2,5 pro Veggie" },
        { id: "broetchen", name: "Brötchen",     einheit: "Stück",      proPerson: 1.5, faust: "1,5 pro Person" },
        { id: "kohle",     name: "Grillkohle",   einheit: "Sack 10 kg", proPerson: 1 / 25, faust: "1 Sack für 25" }
      ]},
      { name: "Buffet", wer: "gast", posten: [
        { id: "salat",   kat: "Salat",            name: "Salate",             einheit: "Schüssel",       proPerson: 1 / 10, faust: "1 Schüssel für 10" },
        { id: "dips",    kat: "Dips",             name: "Dips",               einheit: "Schale",         proPerson: 1 / 15, faust: "1 Schale für 15" },
        { id: "brot",    kat: "Brot",             name: "Brot & Baguette",    einheit: "Stück",          proPerson: 1 / 10, faust: "1 für 10" },
        { id: "finger",  kat: "Fingerfood",       name: "Fingerfood",         einheit: "Platte",         proPerson: 1 / 15, faust: "1 Platte für 15" },
        { id: "dessert", kat: "Dessert / Kuchen", name: "Nachtisch & Kuchen", einheit: "Schüssel/Blech", proPerson: 1 / 12, faust: "1 für 12" }
      ]}
    ]
  },

  // Zapf-Schichten. WICHTIG: id, Beschriftung und Plätze müssen identisch in apps-script.gs (SCHICHTEN) stehen.
  zapfen: [
    { id: "z18", label: "18 bis 19 Uhr", max: 3 },
    { id: "z19", label: "19 bis 20 Uhr", max: 3 },
    { id: "z20", label: "20 bis 21 Uhr", max: 3 },
    { id: "z21", label: "21 bis 22 Uhr", max: 3 },
    { id: "z22", label: "22 bis 23 Uhr", max: 3 },
    { id: "z23", label: "23 bis 24 Uhr", max: 3 }
  ],

  // Grill-Schichten. Ebenfalls identisch in apps-script.gs (SCHICHTEN, dort mit "Grill " vor der Uhrzeit).
  grillen: [
    { id: "g19", label: "19 bis 20 Uhr", max: 2 },
    { id: "g20", label: "20 bis 21 Uhr", max: 2 }
  ]
};
