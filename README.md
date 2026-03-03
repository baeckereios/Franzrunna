# FranzRunna 🥐
### Französisch lernen im Jump-and-Run

---

## Dateien & Struktur

```
franzrunna/
├── index.html    ← Haupt-HTML (nur Struktur, keine Logik)
├── style.css     ← Alle Styles
├── vocab.js      ← Vokabeln & Eselsbrücken (hier pflegen!)
├── phrases.js    ← Freischaltbare Sprüche & Rang-System
├── game.js       ← Spiel-Engine (Canvas, Physik, Kollision)
├── app.js        ← Screen-Management, Drill, LocalStorage
├── sw.js         ← Service Worker (Offline-Funktion)
├── manifest.json ← PWA-Manifest
├── icon-192.png  ← App-Icon (selbst erstellen, z.B. mit Canva)
└── icon-512.png  ← App-Icon groß
```

---

## GitHub Pages Setup

1. Neues Repository erstellen: z.B. `franzrunna`
2. Alle Dateien hochladen (oder `git push`)
3. Settings → Pages → Branch: `main` → `/` (root)
4. App ist erreichbar unter: `https://DEINNAME.github.io/franzrunna/`

---

## Vokabeln hinzufügen (`vocab.js`)

Jede Kategorie folgt diesem Schema:

```javascript
meinethema: {
  name: 'Anzeigename',
  anchorLabel: 'Was oben links steht',
  objectLabel: 'Was die fliegenden Objekte sind',
  pairs: [
    {
      anchor:       'Deutsch / Pronomen',   // Oben angezeigt
      correct:      'richtigesWort',        // Spieler läuft durch
      pool:         ['falsch1', 'falsch2'], // Spieler muss springen
      eselsbruecke: '🧠 Merksatz...'        // Angezeigt bei Fehler
    },
    // ... weitere Paare
  ]
}
```

Dann in `index.html` einen Button hinzufügen:
```html
<button class="btn" data-content="meinethema" onclick="selectContent('meinethema')">
  🆕 Mein Thema
</button>
```

---

## Neue Sprüche hinzufügen (`phrases.js`)

```javascript
{ fr: 'C\'est parti !', de: 'Los geht\'s!', score: 100 },
```

`score` = Mindest-Punkte zum Freischalten.

---

## Icons erstellen

Für die PWA-Installation braucht man `icon-192.png` und `icon-512.png`.
Einfach mit Canva oder einem anderen Tool ein quadratisches Bild (🥐 auf dunklem Hintergrund) exportieren.

---

## Service Worker aktualisieren

Wenn neue Dateien hinzukommen → in `sw.js` die Dateiliste ergänzen UND `CACHE_NAME` hochzählen:
```javascript
const CACHE_NAME = 'franzrunna-v2'; // ← hochzählen!
```

---

## Spielmechanik (kurz)

- **Richtiges Wort** kommt auf dich zu → **stehen bleiben** → läufst durch → Punkte
- **Falsches Wort** kommt auf dich zu → **springen** → übersprungen → kein Schaden
- Falsch reagiert → Figur schrumpft (3 Leben)
- Figur wächst mit richtigen Antworten (Beret → Schal = volle Ausrüstung)
- ⭐-Powerup = Zeitlupe (Ralenti)
