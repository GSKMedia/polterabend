// ============================================================
//  Einstellungen für die Polterabend-Seite
//  Hier ändert ihr alles, ohne die index.html anfassen zu müssen.
// ============================================================
window.POLTER_CONFIG = {
  // Web-App-URL aus Google Apps Script (siehe ANLEITUNG.md, Schritt 2).
  // Solange das leer ist, läuft die Seite im Demo-Modus und speichert nur im eigenen Browser.
  SCRIPT_URL: "https://script.google.com/macros/s/AKfycbyWBdf6wKRhCEtCBqvRagsaG_ecSlZC9XPu-cUUCVm2IIibQl-gREoC8rJAdqK_17z5/exec",

  paar: "Alina + Gino",
  datumISO: "2027-05-15T18:00:00",   // für Countdown und Kalendereintrag
  datumText: "Samstag, 15. Mai 2027",
  uhrzeit: "ab 18:00 Uhr",
  adresse: "Münsterstr. 99",
  ort: "48155 Münster",

  // Anmeldeschluss (wird nur angezeigt)
  anmeldenBis: "1. Mai 2027",

  // Essens-Kategorien fürs Buffet
  essen: ["Salat", "Fingerfood", "Brot & Dips", "Dessert / Kuchen", "Sonstiges"],

  // Zapf-Schichten. WICHTIG: id und max müssen identisch auch in apps-script.gs stehen.
  zapfen: [
    { id: "z1", label: "18:00 bis 19:30 Uhr", max: 2 },
    { id: "z2", label: "19:30 bis 21:00 Uhr", max: 2 },
    { id: "z3", label: "21:00 bis 22:30 Uhr", max: 2 },
    { id: "z4", label: "ab 22:30 Uhr",        max: 2 }
  ]
};
