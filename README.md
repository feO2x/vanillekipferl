# Vegane Vanillekipferl

[Rezept auf GitHub Pages öffnen](https://feo2x.github.io/vanillekipferl/) · [A4-Rezeptblatt für eine Portion](./Vanillekipferl.pdf)

Die Menge lässt sich in halben Schritten von 0,5 bis 12 Portionen einstellen.
Die Zutatenliste rechnet automatisch mit und lässt sich beim Backen abhaken.
„Rezept drucken“ öffnet den Druckdialog mit den gewählten Mengen. Die Häkchen
bleiben auf dem Bildschirm. Für den Ausdruck A4 im Hochformat, 100 % Skalierung,
keine zusätzlichen Ränder und Hintergrundgrafiken wählen.

## Lokal entwickeln

Mit Node.js 24 und npm im Projektordner ausführen.

```sh
npm ci
npm run dev
```

Die Rezeptdaten stehen in [src/recipe.ts](./src/recipe.ts). Die Bildschirmansicht
verwendet [src/index.css](./src/index.css), das A4-Blatt [src/print.css](./src/print.css).
Nach Änderungen am Rezept das PDF bei einer Portion über den Druckdialog aktualisieren.

## Veröffentlichung

`npm run build` prüft die TypeScript-Dateien und erzeugt die Website in `dist/`.
Bei jedem Push auf `main` baut [GitHub Actions](./.github/workflows/pages.yml)
die Seite mit dem von GitHub Pages gemeldeten Basispfad und veröffentlicht sie.
Der Workflow lässt sich auch manuell auslösen.

## Herkunft

Nach [„Vegane Vanillekipferl“ von cupcakequeenx3 auf Chefkoch](https://www.chefkoch.de/rezepte/2146701344941290/Vegane-Vanillekipferl.html).
Die Anleitung ist neu formuliert und um Backtipps ergänzt. Das Titelbild wurde mit KI erstellt.
Schriften und Bilder werden mit der Website ausgeliefert.
