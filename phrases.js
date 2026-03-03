// ═══════════════════════════════════════════════════════════════
// FranzRunna – phrases.js
// Freischaltbare Sprüche nach Score-Schwelle.
// Neue Sprüche einfach ans Array anhängen!
// ═══════════════════════════════════════════════════════════════

const PHRASES = [
  { fr: 'Ça marche !',           de: 'Das klappt! / Läuft!',           score: 30  },
  { fr: "C'est la vie.",         de: 'So ist das Leben.',               score: 80  },
  { fr: "N'importe quoi !",      de: 'Was für ein Unsinn!',             score: 140 },
  { fr: 'Oh là là !',            de: 'Oh je! / Mamma mia!',             score: 220 },
  { fr: 'Franchement...',        de: 'Ehrlich gesagt...',               score: 320 },
  { fr: "C'est nul !",           de: "Das ist zum Kotzen!",             score: 440 },
  { fr: 'Laisse tomber.',        de: 'Lass es gut sein.',               score: 580 },
  { fr: "T'inquiète pas !",      de: 'Mach dir keine Sorgen!',          score: 740 },
  { fr: 'À fond la caisse !',    de: 'Volle Pulle! / Gas geben!',       score: 950 },
  { fr: "Je m'en fiche.",        de: 'Das ist mir egal.',               score: 1200 },
  { fr: 'On s\'éclate !',        de: 'Wir haben einen Riesenspaß!',     score: 1500 },
  { fr: 'Le Roi / La Reine !',   de: 'Du bist König / Königin!',        score: 1800 },
];

const RANKS = [
  { score: 0,    title: 'Le Débutant' },
  { score: 50,   title: "L'Élève" },
  { score: 150,  title: 'Le Voyageur' },
  { score: 300,  title: 'Le Parisien' },
  { score: 500,  title: 'Le Connaisseur' },
  { score: 800,  title: 'Le Boulanger 🥐' },
  { score: 1200, title: 'Le Maître' },
  { score: 1800, title: 'Le Roi / La Reine 👑' },
];
