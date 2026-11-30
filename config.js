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

  // Essens-Kategorien fürs Buffet
  essen: ["Salat", "Brot & Dips", "Fingerfood", "Dessert / Kuchen", "Sonstiges"],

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
