# Yantra

Ein Labor für Kinder von 6 bis 10 Jahren. Sie probieren einfache Maschinen aus und finden selbst heraus, was sich ändert.
Stationen: **die schiefe Ebene** und **der Hebel**. Nur auf Deutsch, weitere Sprachen sind vorbereitet.

`index.html` im Browser öffnen, es gibt nichts zu installieren. `node --test` prüft Texte, Physik und Bilder.

## Die schiefe Ebene

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Was ist einfacher? | Fahrrad, Treppe, Berg, Paket | wählt zwischen kurzem, steilem und langem, flachem Weg und sieht dann beide zugleich |
| Was macht eine Rampe? | Was ändert die Rampe? | vergleicht Weg, Zeit und Kraft mit und ohne Brett |
| | Kurzes oder langes Brett? | zieht einen Wagen 1 Meter hoch: ohne Brett, mit 2, 3 und 4 Metern, und füllt eine Tabelle |
| | Zu schwer für Mira? | löst eine Aufgabe, die ohne Rampe nicht geht |
| | Der enge Hof | findet das Brett, das passt und hilft |
| | Die Holzeisenbahn | baut vier verschieden lange Auffahrten an eine Brücke |
| | Der zweite Wagen | findet heraus, dass der schwerere Zug eine längere Auffahrt braucht |
| Versteckte Rampen | Die Rampe, die man schiebt | vergleicht Rampe und Keil |
| | Der Keil im Holz | probiert drei Keile: breit, mittel, schmal |
| | Die Rampe im Kreis | sieht, wie aus einer Papierrampe ein Gewinde wird |
| | Die Schraube hebt Kürbisse | probiert drei Gewinde: steil, mittel, flach |
| | Rampe, Keil oder Schraube? | erkennt sie in sechs Dingen aus dem Alltag |
| | Das hast du herausgefunden | fasst zusammen und probiert es zu Hause |

## Der Hebel

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Was ist einfacher? | Tür, Farbdose, Schraube, Stein | wählt zwischen kurzem und langem Hebel und sieht dann beide zugleich |
| Was macht ein Hebel? | Was ändert der Hebel? | vergleicht Weg, Zeit und Kraft mit und ohne Stange |
| | Kurzer oder langer Hebel? | hebt eine Kiste mit 1, 2, 3 und 4 Metern und füllt eine Tabelle |
| | Der Drehpunkt wandert | tauscht Kraft gegen Höhe und umgekehrt |
| | Der Bär auf der Wippe | findet den Platz, an dem Tashi den schweren Bären hebt |
| | Die Mauer im Weg | findet den Hebel, der passt und hilft |
| Versteckte Hebel | Schubkarre, Nussknacker | sucht den Drehpunkt am Ende statt in der Mitte |
| | Wo ist der Drehpunkt? | findet ihn in sechs Dingen aus dem Alltag |
| | Das hast du über Hebel herausgefunden | fasst zusammen und probiert es zu Hause |

## Physik

Kraft wird in vollen Wasserflaschen gezählt. Der Wagen ist so schwer wie 12 Flaschen, und 12 lässt sich durch 1, 2, 3 und 4 teilen:

| Brett | Kraft | Weg | Zeit |
| --- | --- | --- | --- |
| ohne | 12 Flaschen | 1 m | 2 s |
| 2 m | 6 | 2 m | 4 s |
| 3 m | 4 | 3 m | 6 s |
| 4 m | 3 | 4 m | 8 s |

Der Wagen hat Räder, Reibung ist weggelassen, und er rollt immer gleich schnell. In der Physik bleibt die *Arbeit*
(Kraft mal Weg) gleich. Darum sagen die Texte „weniger Kraft“ und nie „weniger Arbeit“.

Der Hebel benutzt dieselben Zahlen: Die Kiste steht 1 Meter vom Drehpunkt, Miras Hand 1 bis 4 Meter. Die Hand legt 20, 40, 60
oder 80 cm zurück, die Kiste immer 20 cm. Das Gewicht der Stange ist weggelassen.

Keil und Schraube folgen derselben Regel, auch ohne Reibung: halb so viel Kraft, doppelt so viele Schläge oder Drehungen.
Bei echten Keilen und Schrauben ist die Reibung groß. Die Reihenfolge stimmt trotzdem, die genauen Verhältnisse nicht.

## Aufbau

- `js/sim.js` rechnet, `js/daily.js`, `js/lift.js`, `js/train.js` (Eisenbahn), `js/hidden.js` (Keil und Schraube) und `js/lever.js` (Hebel) zeichnen, `js/app.js` zeigt die Seiten.
- `lang/de.js` enthält alle Wörter. Eine neue Sprache ist eine Kopie mit denselben Schlüsseln und eine Zeile in `index.html`.
- Eine neue Station ist ein Eintrag in `STATIONS` (`js/app.js`) mit ihren Seiten und Wörtern. `TASKS`, `TRIALS`, `FILMS`, `SORTS` und `NOTES` sagen, welche Zeichnung zu welcher Seite gehört.
- Rot ist immer Mira und der kurze, steile Weg. Blau ist immer Tashi und der lange, flache Weg.
- Pro Seite lässt sich nur eine Sache einstellen.

Ideen und Aufgaben stammen aus `complex-machines-for-kids` und `think-lab`. Schriften: siehe Lizenzen in `fonts/`.

## Veröffentlichen

`.github/workflows/pages.yml` testet und stellt `main` auf GitHub Pages. Dazu muss das Repository öffentlich sein und unter
Settings > Pages als Source „GitHub Actions“ gewählt sein.
