# Yantra

Ein Labor für Kinder von 8 bis 12 Jahren. Sie probieren einfache Maschinen aus und finden selbst heraus, was sich ändert.
Stationen: **die schiefe Ebene**, **der Hebel**, **Rad und Kurbel**, **Zahnräder**, **Kette und Riemen**, **Rolle und Seil**, **Motor und Batterie**, **Dynamo und Kraftwerk**, **Hydraulik**, **Magnete**, **das Spielauto**, **das Fahrrad**, **der Kran** und **das Boot**. Auf Deutsch, Englisch und Nepali. Die Seite öffnet sich in der Sprache des Browsers, und auf der Karte kann man die Sprache wechseln.

Im Internet: https://yantra.ahaluma.org. Zum Entwickeln `index.html` im Browser öffnen, es gibt nichts zu installieren. `node --test` prüft Texte, Physik und Bilder.

## Die Karte

Die Startseite ist eine Karte: Ein Weg führt an allen Stationen vorbei. Jede Station hat ihr eigenes Startbild. Der Ring darum füllt sich,
wenn das Kind Seiten schafft, und das Mädchen steht dort, wo es zuletzt war. Jede Station öffnet sich mit einer eigenen Startseite: das Bild in Bewegung,
eine kurze Erklärung und alle Seiten zum Aussuchen. Dazu steht dort, seit wann Menschen diese Maschine ungefähr benutzen (`since` in `lang/`),
immer nur grob und ohne Jahreszahl.

## Für Eltern

Unter der Karte führt ein Knopf zur Seite „Für Eltern“ (`#parents`): Alter, Einstieg, Begleiten, Beobachten, Genauigkeit und Datenschutz, dazu ein
Satz zu jeder Station. Eine neue Station braucht dort einen Satz in `parents.learn` (`lang/de.js`). Teile des Textes stammen aus `complex-machines-for-kids`.

## Die schiefe Ebene

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Was ist einfacher? | Fahrrad, Treppe, Berg, Paket | wählt zwischen kurzem, steilem und langem, flachem Weg und sieht dann beide zugleich |
| Was macht eine Rampe? | Was ändert die Rampe? | vergleicht Weg, Zeit und Kraft mit und ohne Brett |
| | Kurzes oder langes Brett? | zieht einen Wagen 1 Meter hoch: ohne Brett, mit 2, 3 und 4 Metern, und füllt eine Tabelle |
| | Zu schwer? | löst eine Aufgabe, die ohne Rampe nicht geht |
| | Der enge Hof | findet das Brett, das passt und hilft |
| | Die Holzeisenbahn | baut vier verschieden lange Auffahrten an eine Brücke |
| | Der zweite Wagen | findet heraus, dass der schwerere Zug eine längere Auffahrt braucht |
| Versteckte Rampen | Die Rampe, die man schiebt | vergleicht Rampe und Keil |
| | Der Keil im Holz | probiert drei Keile: breit, mittel, schmal |
| | Die Rampe im Kreis | sieht, wie aus einer Papierrampe ein Gewinde wird |
| | Die Schraube hebt Kürbisse | probiert drei Gewinde: steil, mittel, flach |
| | Rampe, Keil oder Schraube? | erkennt sie in sechs Dingen aus dem Alltag |
| | Das hast du herausgefunden | fasst zusammen und beobachtet im Alltag |

## Der Hebel

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Was ist einfacher? | Tür, Farbdose, Schraube, Stein | wählt zwischen kurzem und langem Hebel und sieht dann beide zugleich |
| Was macht ein Hebel? | Was ändert der Hebel? | vergleicht Weg, Zeit und Kraft mit und ohne Stange |
| | Kurzer oder langer Hebel? | hebt eine Kiste mit 1, 2, 3 und 4 Metern und füllt eine Tabelle |
| | Der Drehpunkt wandert | tauscht Kraft gegen Höhe und umgekehrt |
| | Der Bär auf der Wippe | findet den Platz, an dem ein Kind den schweren Bären hebt |
| | Die Mauer im Weg | findet den Hebel, der passt und hilft |
| Versteckte Hebel | Schubkarre, Nussknacker | sucht den Drehpunkt am Ende statt in der Mitte |
| | Wo ist der Drehpunkt? | findet ihn in sechs Dingen aus dem Alltag |
| | Das hast du über Hebel herausgefunden | fasst zusammen und beobachtet im Alltag |

## Rad und Kurbel

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Was ist einfacher? | Schleifen oder rollen, Rad an der Stufe, Wasserhahn, Brunnen | rät zuerst und sieht dann beide zugleich |
| Was macht eine Kurbel? | Was ändert die Kurbel? | vergleicht Weg, Zeit und Kraft mit und ohne Kurbel |
| | Kurze oder lange Kurbel? | zieht einen Eimer mit 10, 20, 30 und 40 cm hoch und füllt eine Tabelle |
| | Dünne oder dicke Rolle? | tauscht nur die Rolle, um die sich das Seil wickelt |
| | Das Hochrad | sieht den Tausch andersherum: viel Kraft für einen langen Weg |
| | Das niedrige Dach | findet die Kurbel, die passt und hilft |
| Versteckte Räder und Kurbeln | Vom Hebel zum Rad | sieht, wie aus vielen Hebeln ein Rad wird |
| | Rolle ich oder drehe ich? | unterscheidet Rad, Kurbel und Drehgriff in sechs Dingen aus dem Alltag |
| | Das hast du über Rad und Kurbel herausgefunden | fasst zusammen und beobachtet im Alltag |

## Zahnräder

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Wohin dreht es sich? | Zahn an Zahn | sieht, dass sich Nachbarn verschieden herum drehen |
| | Zwei, drei oder vier Räder | findet heraus, wie die Richtung von Rad zu Rad wechselt |
| | Das kleine Riesenrad | wählt die Anzahl, mit der die Richtung stimmt |
| | Drei Räder im Dreieck | überlegt, warum sie klemmen |
| Klein und groß | Zähne zählen | zählt die Runden bei 8, 16 und 24 Zähnen |
| | Schnell oder leicht? | tauscht Kraft gegen Runden an der Kurbel |
| | Der Stein ist zu schwer | findet das Zahnrad, mit dem die Kraft reicht |
| | Das Rad in der Mitte | entdeckt, dass seine Größe egal ist |
| Im Alltag | In der Uhr, Wohin dreht sich das Rad mit dem Stern?, Das hast du herausgefunden | wendet alles an und beobachtet im Alltag |

## Kette und Riemen

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Wohin dreht es sich? | Zu weit auseinander | sieht, dass ein Riemen beide Räder gleich herum dreht |
| | Gerade oder gekreuzt? | legt den Riemen auf beide Arten auf |
| | Ein Riemen für viele Räder | vergleicht zwei, drei und vier Räder mit den Zahnrädern |
| Klein und groß | Kleines oder großes Rad am Riemen | zählt die Runden |
| | Zwei Gänge am Berg, Die Gangschaltung | tauscht am Fahrrad Kraft gegen Weg |
| | Der Motor am Kran | findet Rad und Riemen, die zusammen passen |
| Im Alltag | Rutschen oder festhalten?, Zahnräder, Kette oder Riemen?, Das hast du herausgefunden | wendet alles an und beobachtet im Alltag |

## Rolle und Seil

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Ohne Rolle und mit einer Rolle | Das Seil über dem Ast | vergleicht ein Seil, das schleift, mit einem Seil auf einer Rolle |
| | Die feste Rolle | sieht, dass sie nur die Richtung ändert |
| | Die lose Rolle | vergleicht eine und zwei Rollen |
| Mehrere Rollen | Was ändert die lose Rolle? | vergleicht Weg, Zeit und Kraft |
| | Der Flaschenzug | zieht eine Kiste mit 1, 2, 3 und 4 Rollen hoch und füllt eine Tabelle |
| | Wie viele Seilstücke tragen? | zählt sie in fünf Bildern |
| | Das Klavier muss hoch | findet die Anzahl, bei der Kraft und Seil reichen |
| Im Alltag | Der Aufzug, Fest, lose oder gar keine Rolle?, Das hast du herausgefunden | wendet alles an und beobachtet im Alltag |

## Motor und Batterie

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Wenn unsere Kraft nicht reicht | Wenn die Kraft nicht reicht | sieht, wie ein Motor weitermacht, wenn das Kind müde ist |
| | Was braucht ein Motor? | vergleicht Batterie und Steckdose |
| | Muskeln, Batterie oder Steckdose? | ordnet sechs Dinge aus dem Alltag zu |
| So arbeitet ein Motor | Der Stromkreis | probiert Lücke, geschlossenen Kreis und umgedrehte Batterie |
| | Was steckt im Motor? | sieht, wie Strom eine Spule zum Magneten macht |
| Die Batterie | Wie funktioniert eine Batterie?, Eine, zwei oder drei Batterien, Das hast du herausgefunden | sieht die Elektronen wandern und beobachtet Motoren und Batterien |

## Dynamo und Kraftwerk

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Der Dynamo | Der Dynamo | sieht, dass ein bewegter Magnet Strom macht |
| | Das Licht am Fahrrad | vergleicht Stehen, langsam und schnell |
| | Motor oder Generator? | erkennt sie in sechs Dingen |
| Wer dreht das Rad? | Dampf dreht ein Rad | versteht den Schritt, den Kohle und Atomkraft brauchen |
| | Wer dreht den Generator? | tauscht Wasser, Wind, Kohle und Atom, und der Generator bleibt gleich |
| | Was dreht hier das Rad? | ordnet sechs Bilder zu |
| Alles zusammen | Vom Wasser bis zum Motor, Das hast du herausgefunden | folgt der Kraft vom Wasser bis zum Stein |

## Hydraulik

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Wasser schiebt | Luft oder Wasser? | merkt, dass man Wasser nicht zusammendrücken kann |
| | Zwei Kolben und ein Schlauch | sieht, wie Wasser das Drücken weitergibt |
| Klein hebt Groß | Dünner oder dicker Kolben? | vergleicht Kraft und Höhe bei drei Kolben |
| | Warum wird es so leicht? | zählt vier Felder, auf die das Wasser gleich stark drückt |
| | Ein Kind hebt ein Auto | sieht einen Wagenheber mit sechs Pumpstößen |
| Hydraulik im Alltag | Der Bagger | lässt Öl oben oder unten in den Zylinder fließen |
| | Öl oder Seil?, Was du jetzt über Hydraulik weißt | ordnet sechs Dinge zu und beobachtet Bagger und Müllauto |

## Magnete

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Was kann ein Magnet? | Was zieht der Magnet an? | rät bei sechs Dingen, ob sie hängen bleiben |
| | Anziehen oder wegstoßen? | lässt verschiedene und gleiche Enden aufeinander zufahren |
| | Geht es auch durch Papier? | zieht eine Klammer durch Papier, Heft und Buch |
| Magnete im Alltag | Wo ist ein Magnet versteckt?, Das weißt du jetzt über Magnete | sucht Magnete in sechs Dingen und beobachtet sie im Alltag |

## Das Spielauto

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Ein Blick ins Spielauto | Was steckt im Spielauto? | sieht ein echtes Spielauto ohne Karosserie, Teil für Teil |
| | Wie bewegt sich jedes Teil? | schaut Batterien, Motor, Zahnräder und Räder einzeln und groß an |
| | Was passiert, wenn etwas fehlt? | nimmt Batterie, Kabel oder Zahnrad heraus |
| Vom Strom zur Drehung | Strom macht einen Magneten | schaltet einen Elektromagneten an und aus |
| | Warum dreht sich der Motor? | vergleicht gleichen und umgedrehten Strom |
| | So sieht der Motor innen aus | sieht drei Spulen zwischen zwei Magneten |
| Von der Drehung zum Fahren | Wer dreht sich öfter? | zählt mit: neun Drehungen am Motor, eine am Rad |
| | Wer schafft den Berg? | schickt das Auto auf den Berg |
| | Warum fährt das Auto los? | vergleicht Eis und Teppich |
| Strom im Alltag | Was macht der Strom hier?, Das hast du herausgefunden | ordnet Bewegung, Licht und Wärme zu und beobachtet Spielautos |

## Das Fahrrad

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| So ist ein Fahrrad gebaut | Was macht welches Teil? | schaut Pedale, Kette, Räder und Bremse groß an |
| | Vom Fuß bis zum Rad | folgt der Kraft in vier Schritten |
| Leicht und schnell fahren | Welcher Gang passt? | wählt für sechs Strecken den leichten oder schnellen Gang |
| | Rollen, ohne zu treten | sieht den Freilauf von innen |
| | Wie viel Luft braucht der Reifen? | vergleicht drei Reifen nach dem gleichen Schubs |
| Sicher fahren | Rechtzeitig bremsen | zieht gar nicht, leicht oder fest am Bremsgriff |
| | Warum fällt das Fahrrad nicht um? | vergleicht Stehen und Fahren |
| Alles zusammen | Welche Maschine steckt hier?, So fährt das Fahrrad | findet Hebel, Zahnrad und Schraube und beobachtet Fahrräder |

## Der Kran

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| So ist ein Kran gebaut | Was gehört zum Kran? | sieht Turm, Arm, Wagen, Haken und Gewichte nacheinander |
| | Wie kann sich der Kran bewegen? | probiert die drei Bewegungen einzeln aus |
| Woher kommt die Kraft? | Wie hebt der Motor den Stein? | folgt der Kraft vom Motor bis zum Seil |
| | Ein Seil oder mehrere? | vergleicht ein, zwei und vier Seilstücke |
| Warum kippt der Kran nicht um? | Wozu sind die Gewichte? | hängt null, ein oder zwei Gewichte an einen Spielzeugkran |
| | Nah am Turm oder weit weg? | hängt den Stein an drei Stellen auf |
| Auf der Baustelle | Das Dach kommt aufs Haus | steuert den Kran in vier Schritten |
| | Welcher Kran passt?, Das weißt du jetzt über Kräne | wählt zwischen Turm-, Auto- und Hafenkran und beobachtet einen Kran |

## Das Boot

| Teil | Seite | Was das Kind tut |
| --- | --- | --- |
| Warum schwimmt ein Boot? | Was schwimmt? | rät bei sechs Dingen, ob sie schwimmen |
| | Knetkugel oder Knetboot? | formt dieselbe Knete zu Kugel, Wurst und Boot |
| | Archimedes in der Badewanne | sieht, dass ein Körper im Wasser Platz braucht |
| | Wie viel Wasser schiebt das Boot weg? | wiegt Boot und übergelaufenes Wasser: beide sind gleich schwer |
| | Das Wasser hilft beim Tragen | taucht einen Stein ein und sieht, wie viel das Wasser mitträgt |
| | Wie viel passt ins Boot? | lädt null bis sechs Kisten ein und sieht, wie tief das Boot liegt |
| Wie fährt ein Boot? | So geht Rudern | sieht, dass man das Wasser nach hinten schiebt |
| | Rudern, Segel oder Motor? | probiert drei Antriebe aus |
| | So lenkt man ein Boot | dreht das Ruderblatt und schaut von oben zu |
| Unterwegs auf dem Wasser | Sitzen oder stehen? | sucht den sicheren Platz im Boot |
| | Ein Aufzug aus Wasser | fährt mit durch eine Schleuse |
| | Wer schiebt dieses Boot?, Das weißt du jetzt über Boote | erkennt Arme, Wind und Motor bei sechs Booten und beobachtet im Alltag |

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

Der Hebel benutzt dieselben Zahlen: Die Kiste steht 1 Meter vom Drehpunkt, die Hand 1 bis 4 Meter. Die Hand legt 20, 40, 60
oder 80 cm zurück, die Kiste immer 20 cm. Das Gewicht der Stange ist weggelassen.

Auch die Kurbel benutzt diese Zahlen: Die Rolle misst 10 cm von der Mitte bis zum Rand, die Kurbel 10 bis 40 cm. Der Eimer kommt
60 cm hoch, die Hand legt dafür 60, 120, 180 oder 240 cm zurück. Räder, die rollen, sind etwas anderes: Sie sparen Kraft, weil
nichts schleift, und der Weg wird dabei nicht länger.

Bei Zahnrädern zählen die Zähne: 24 Zähne treiben 8 Zähne dreimal so schnell und mit einem Drittel der Kraft an. Die Uhr hat zwei
Stufen (8 auf 24 und 8 auf 32 Zähne), zusammen 1 zu 12. Bei Riemen zählt die Größe der Räder. Reibung ist weggelassen, nur auf der
Seite „Rutschen oder festhalten?“ rutscht der Riemen.

Beim Flaschenzug tragen so viele Seilstücke die Last, wie es Rollen gibt: 12, 6, 4 oder 3 Flaschen Kraft für 1, 2, 3 oder 4 Meter
Seil. Das Gewicht der Rollen und ihre Reibung sind weggelassen. Nur beim Seil über dem Ast geht es um Reibung.

Die gelben Punkte im Kabel sind Elektronen, sie laufen außen von Minus nach Plus. Vereinfacht ist: Der Riemen zwischen Turbine und
Generator steht für eine gemeinsame Achse, die Punkte laufen auch bei Wechselstrom nur in eine Richtung, und in der Batterie sind
die Ionen weggelassen.

Bei der Hydraulik steht die Breite im Bild für die Fläche vom Kolben: doppelt so viel Fläche heißt halb so viel Kraft und halb so hoch. Die Texte sprechen darum nicht von „doppelt so breit“.
Weggelassen sind die Ventile im Wagenheber, das Gewicht der Flüssigkeit und die Reibung.

Archimedisches Prinzip: Das leere Boot wiegt so viel wie 1 Flasche Wasser, jeder Kürbis noch eine. Im Bild ist die Fläche unter Wasser
genau so groß wie die Fläche im Krug. Das Gewicht des leeren Krugs ist weggelassen. Der Stein wiegt 5 Flaschen und braucht den Platz
von 2 Flaschen. Die Geschichte mit der Badewanne ist eine Legende, darum steht dort „man erzählt sich“.

Magnete haben überall ein rotes und ein weißes Ende (Nordpol und Südpol). Dass sie auch Nickel und Kobalt anziehen und manche
Edelstähle nicht, sagen die Texte nicht.

Das echte Spielauto hat zwei Stufen mit 8 und 24 Zähnen, also neun Drehungen am Motor für eine am Rad. Die zwei
Batterien liegen in Reihe: Der Strom läuft von Minus durch den Motor und den Schalter zurück nach Plus. Im Film „Warum dreht sich der Motor?“ wird zur
Vereinfachung die Batterie umgedreht, im echten Motor macht das der Kommutator. Die Spule hat hier nur zwei Pole.

Beim Fahrrad hat das Zahnrad vorne 22 Zähne, hinten sind es 9, 12 oder 20. Der Freilauf ist auf drei Haken vereinfacht. Dass ein Fahrrad
oben bleibt, liegt vor allem am Lenken. Den kleineren Beitrag der Räder und der Gabel lassen die Texte weg.

Beim Kran kippt nichts, solange Gewichte plus Eigengewicht mindestens so stark ziehen wie Last mal Abstand (`CRANE.stays`). Die Zahlen dafür
sind Spielwerte. Beim Umkippen bleibt die Last am Boden, und der Kran neigt sich zu ihr.

Keil und Schraube folgen derselben Regel, auch ohne Reibung: halb so viel Kraft, doppelt so viele Schläge oder Drehungen.
Bei echten Keilen und Schrauben ist die Reibung groß. Die Reihenfolge stimmt trotzdem, die genauen Verhältnisse nicht.

## Aufbau

- `js/sim.js` rechnet, `js/daily.js`, `js/lift.js`, `js/train.js` (Eisenbahn), `js/hidden.js` (Keil und Schraube), `js/lever.js` (Hebel), `js/crank.js` (Rad und Kurbel), `js/gears.js` (Zahnräder), `js/belt.js` (Kette und Riemen), `js/rope.js` (Rolle und Seil), `js/power.js` (Motor, Batterie, Dynamo und Kraftwerk), `js/hydro.js` (Hydraulik), `js/magnet.js` (Magnete), `js/toycar.js` (Elektromagnet, Spule und Ratespiel zum Spielauto), `js/realcar.js` (das Spielauto von innen, schräg von oben), `js/cycle.js` (Fahrrad) und `js/crane.js` (Kran) zeichnen, `js/app.js` zeigt die Seiten.
- `js/boat.js` zeichnet das Boot. `js/map.js` zeichnet die Karte, das Boot liegt dort im See. `COVERS` enthält das Startbild jeder Station.
- `lang/de.js`, `lang/en.js` und `lang/ne.js` enthalten alle Wörter. Die englischen Texte sind nicht Satz für Satz übersetzt, sondern auf Englisch neu geschrieben. Die Nepali-Texte hat eine KI geschrieben. Wer Nepali gut kann, darf sie gern verbessern, am einfachsten als [Issue](https://github.com/ahaluma/yantra/issues). Wo das Nepali-Wort unsicher ist, steht das englische in Klammern dahinter. Wer eine Seite ändert, ändert alle drei Dateien. Eine neue Sprache ist eine Datei mit denselben Schlüsseln und eine Zeile in `index.html`.
- Eine neue Station ist ein Eintrag in `STATIONS` (`js/app.js`) mit ihren Seiten und Wörtern und ein Startbild in `COVERS` (`js/map.js`). `TASKS`, `TRIALS`, `FILMS`, `SORTS` und `NOTES` sagen, welche Zeichnung zu welcher Seite gehört.
- Das Mädchen ist immer rot, der Junge immer blau. Sie heißen Mia und Ben, auf Englisch Lucy und Tom, auf Nepali Mira und Tashi (`names` in `lang/`).
- Wer den schweren und wer den leichten Weg nimmt, wird auf jeder Seite ausgelost, höchstens zweimal nacheinander gleich. `short` steht im Code für die Rolle mit dem kurzen, schweren Weg, `long` für die andere. Seiten, die eine Szene noch einmal zeigen, behalten die Rollen.
- In den Texten stehen die Namen für den Fall, dass das Mädchen `short` spielt. Beim Tauschen setzt `cast()` den anderen Namen ein. Wörter, die sich mit dem Kind ändern, stehen in Klammern: `{sie|er}`. Das erste gilt ohne, das zweite mit Tausch.
- Pro Seite lässt sich nur eine Sache einstellen.
- Jede Station endet mit „Beobachte …“: Dinge, die das Kind im Alltag sehen oder hören kann, ohne Material und ohne Basteln.

Ideen und Aufgaben stammen aus `complex-machines-for-kids` und `think-lab`. Schriften: siehe Lizenzen in `fonts/`.

## Veröffentlichen

Adresse: https://yantra.ahaluma.org. `.github/workflows/deploy.yml` testet jeden Pull Request. Nach jeder Änderung an `main` baut es die Seite
mit `node build.mjs` in den Ordner `_site` und stellt sie auf Cloudflare Workers (`wrangler.jsonc`), wenn die Tests bestehen.

- Unter Settings > Secrets and variables > Actions müssen `CLOUDFLARE_API_TOKEN` (Vorlage „Edit Cloudflare Workers“) und `CLOUDFLARE_ACCOUNT_ID` stehen.
- Die Adresse wird einmal in Cloudflare eingetragen: Worker `yantra` > Settings > Domains & Routes. Unter Settings > Build darf kein Repository verbunden sein.
- `sw.js` legt alle Dateien im Browser ab, damit Yantra nach dem ersten Besuch ohne Internet läuft. Eine neue Datei im Hauptordner braucht einen Eintrag in `SITE` (`build.mjs`).
- `build.mjs` fasst die Skripte zu einer Datei zusammen (`js/yantra.js`), damit die Seite schneller startet. Darin steht nur Deutsch, die anderen Sprachen lädt `js/i18n.js` erst, wenn jemand sie braucht. Eine neue Sprache braucht dort einen Eintrag in `names`.
- Impressum und Datenschutzerklärung stehen auf ahaluma.org, einmal für alle Spiele.
- `robots.txt`: Suche und KI-Antworten ja, Training von KI-Modellen nein.
- `third-party-licenses.txt` nennt die Schriften und ihre Lizenzen.
