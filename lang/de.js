// All German words. Another language is a copy of this file with the same keys.
// How to write: easy to understand matters more than short. Say who does what and why. Only things
// that the child can see in the picture or knows from everyday life. No formulas.
LANG.de = {
  ui: {
    home: 'Start', back: 'Zurück', next: 'Weiter', again: 'Noch einmal ansehen', go: 'Los!', read: 'Vorlesen', stop: 'Anhalten',
    begin: 'Losforschen', resume: 'Weiterforschen', done: 'geschafft', page: 'Seite {n} von {all}', pages: 'Seiten',
    force: 'Kraft', way: 'Weg', time: 'Zeit', metres: '{n} m', seconds: '{n} s', other: 'Probier etwas anderes aus.',
  },
  home: { title: 'Yantra', lead: 'Ein Labor zum Ausprobieren. Hier findest du heraus, wie einfache Maschinen dir helfen.' },
  parts: { daily: 'Was ist einfacher?', lab: 'Was macht eine Rampe?' },
  stations: { ramp: { name: 'Die schiefe Ebene', what: 'Eine schiefe Ebene ist ein schräger Weg nach oben. Eine Rampe zum Beispiel.' } },
  tags: { short: 'kurz und steil', long: 'lang und flach', lift: 'ohne Brett', ramp: 'mit Brett' },
  pages: {
    bike: {
      name: 'Mit dem Fahrrad auf den Hügel', kind: 'pair',
      what: 'Mira und Tashi wollen mit dem Fahrrad auf den Hügel. Mira nimmt den kurzen, steilen Weg. Tashi nimmt den langen, flachen Weg.',
      ask: 'Auf welchem Weg ist das Treten leichter?', options: { short: 'Auf dem kurzen, steilen Weg', long: 'Auf dem langen, flachen Weg' },
      say: { short: 'Miras Weg ist wirklich kürzer, und Mira ist zuerst oben. Aber schau, wie Mira schwitzt! Das Treten war dort viel schwerer.', long: 'Genau! Tashi musste nicht so fest treten.' },
      why: 'Auf dem steilen Weg muss Mira bei jedem Tritt sehr fest drücken. Tashi drückt nur leicht. Dafür muss Tashi viel öfter treten und kommt später an.',
    },
    stairs: {
      name: 'Zwei Treppen', kind: 'pair',
      what: 'Beide Treppen gehen gleich hoch. Die linke Treppe ist steil und hat wenige, hohe Stufen. Die rechte Treppe ist flach und hat viele, niedrige Stufen.',
      ask: 'Auf welcher Treppe ist jeder Schritt leichter?', options: { short: 'Auf der steilen Treppe', long: 'Auf der flachen Treppe' },
      say: { short: 'Auf der steilen Treppe sind es weniger Stufen, das stimmt. Aber jede Stufe ist hoch, und jeder Schritt ist anstrengend.', long: 'Genau! Auf der flachen Treppe ist jeder einzelne Schritt leicht.' },
      why: 'Bei jedem Schritt hebst du dich selbst ein Stück hoch. Auf der steilen Treppe ist das ein großes Stück. Auf der flachen Treppe ist es nur ein kleines Stück. Dafür musst du dort mehr Schritte machen.',
    },
    mountain: {
      name: 'Der Weg zum Gipfel', kind: 'pair',
      what: 'Mira geht gerade den Berg hinauf. Tashi nimmt den Weg mit den vielen Kurven. So ein Weg im Zickzack heißt Serpentine.',
      ask: 'Auf welchem Weg ist das Gehen leichter?', options: { short: 'Gerade hinauf', long: 'Auf der Serpentine' },
      say: { short: 'Gerade hinauf ist es viel kürzer. Aber es ist auch sehr steil, und Mira muss sich bei jedem Schritt sehr anstrengen.', long: 'Genau! Auf der Serpentine steigt der Weg nur langsam an.' },
      why: 'Die Serpentine geht hin und her. Dadurch wird der Weg lang und flach, und Tashi kann leicht gehen. Beide stehen am Ende auf demselben Gipfel. Darum haben auch viele Straßen in den Bergen Kurven.',
    },
    box: {
      name: 'Das schwere Paket', kind: 'pair',
      what: 'Zwei Pakete sind gleich schwer. Beide sollen auf den Tisch. Mira hebt ihr Paket gerade hoch. Tashi legt ein glattes Brett an den Tisch und schiebt sein Paket darauf nach oben.',
      ask: 'Wer braucht weniger Kraft?', options: { short: 'Mira, ohne Brett', long: 'Tashi, mit Brett' },
      say: { short: 'Mira ist schneller fertig. Aber beim Hochheben muss Mira das ganze Paket allein tragen, und das ist schwer.', long: 'Genau! Mit dem Brett geht es leichter.' },
      why: 'Beim Schieben trägt das Brett einen Teil vom Paket. Darum braucht Tashi weniger Kraft. So ein schräges Brett heißt Rampe. Andere sagen dazu auch schiefe Ebene.',
    },
    compare: {
      name: 'Was ändert die Rampe?', kind: 'compare',
      what: 'Schau dir die beiden Pakete noch einmal genau an. Was ist mit der Rampe anders als ohne Rampe?',
      items: {
        way: { ask: 'Der Weg vom Paket ist mit der Rampe …', options: { less: 'kürzer', more: 'länger' }, yes: 'Ja, der Weg wird länger. Das Paket geht schräg über das ganze Brett.', no: 'Schau auf das Brett: Ist es länger oder kürzer als der Weg gerade hoch?' },
        time: { ask: 'Bis das Paket oben ist, dauert es …', options: { less: 'kürzer', more: 'länger' }, yes: 'Ja, es dauert länger. Für einen langen Weg braucht man mehr Zeit.', no: 'Sieh dir das Bild noch einmal an: Welches Paket ist zuerst oben?' },
        force: { ask: 'Die Kraft, die man braucht, ist …', options: { less: 'kleiner', more: 'größer' }, yes: 'Ja, man braucht weniger Kraft. Darum geht es leichter.', no: 'Schau auf die Pfeile im Bild. Ein kleiner Pfeil bedeutet: wenig Kraft.' },
      },
      end: 'Das ist der Tausch bei jeder Rampe: Du brauchst weniger Kraft. Dafür wird der Weg länger, und du brauchst mehr Zeit.',
    },
    boards: {
      name: 'Kurzes oder langes Brett?', kind: 'boards',
      what: 'Der Wagen ist so schwer wie 12 volle Wasserflaschen. Er soll auf die Mauer. Die Mauer ist 1 Meter hoch. Probier alles aus und schau, was sich ändert.',
      ask: 'Womit soll Mira den Wagen hochziehen?', options: { 1: 'Ohne Brett', 2: '2 Meter', 3: '3 Meter', 4: '4 Meter' }, row: { 1: 'Ohne', 2: '2 m', 3: '3 m', 4: '4 m' },
      say: {
        1: 'Ohne Brett hängt der ganze Wagen am Seil. Mira muss so viel Kraft aufbringen wie für alle 12 Flaschen.',
        2: 'Mit diesem Brett ist der Weg doppelt so lang wie ohne Brett. Dafür braucht Mira nur halb so viel Kraft: so viel wie für 6 Flaschen.',
        3: 'Der Weg ist jetzt 3 Meter lang. Mira braucht nur noch so viel Kraft wie für 4 Flaschen.',
        4: 'Das ist der längste Weg, und er dauert am längsten. Dafür ist das Ziehen ganz leicht: so viel Kraft wie für 3 Flaschen.',
      },
      table: { board: 'Brett' },
      found: 'Du hast alles ausprobiert! Je länger das Brett ist, desto weniger Kraft braucht Mira. Aber der Weg wird länger, und es dauert länger.',
      think: { ask: 'Und jetzt überleg: Was passiert mit einem Brett, das 6 Meter lang ist?', options: { less: 'Man braucht noch weniger Kraft', same: 'Man braucht wieder mehr Kraft' }, right: 'less', yes: 'Richtig! Jetzt reicht so viel Kraft wie für 2 Flaschen. Aber der Weg ist 6 Meter lang.', no: 'Schau in deine Tabelle: Wird die Kraft von Brett zu Brett mehr oder weniger?' },
    },
    strong: {
      name: 'Zu schwer für Mira?', kind: 'task',
      what: 'Dieser Wagen mit Kürbissen ist auch so schwer wie 12 Flaschen. Heute ist Mira müde. Ihre Kraft reicht nur noch für 5 Flaschen.',
      ask: 'Wie bekommt Mira den Wagen trotzdem hoch?', options: { 1: 'Ohne Brett', 2: 'Mit dem 2-Meter-Brett', 4: 'Mit dem 4-Meter-Brett' },
      say: {
        1: 'Ohne Brett braucht Mira Kraft für 12 Flaschen. So viel hat sie nicht. Der Wagen bleibt unten.',
        2: 'Fast! Mit diesem Brett braucht Mira Kraft für 6 Flaschen. Sie hat aber nur Kraft für 5. Der Wagen rollt wieder zurück.',
        4: 'Geschafft! Mit dem langen Brett braucht Mira nur Kraft für 3 Flaschen. Ohne Rampe hätte sie den Wagen gar nicht hochbekommen. Mit der Rampe geht es.',
      },
    },
    yard: {
      name: 'Der enge Hof', kind: 'task',
      what: 'Hinten im Hof steht eine Steinmauer. Darum ist hier nicht viel Platz für ein Brett. Miras Kraft reicht wieder nur für 5 Flaschen.',
      ask: 'Welches Brett passt und hilft?', options: { 2: 'Das 2-Meter-Brett', 3: 'Das 3-Meter-Brett', 4: 'Das 4-Meter-Brett' },
      say: {
        2: 'Dieses Brett passt in den Hof. Aber es ist zu steil. Mira hat nicht genug Kraft.',
        3: 'Geschafft! Dieses Brett ist lang genug, damit Miras Kraft reicht. Und es ist kurz genug für den engen Hof.',
        4: 'Mit diesem Brett wäre das Ziehen am leichtesten. Aber es ist zu lang für den Hof. Es liegt auf der Steinmauer, und der Wagen kommt nicht hinauf.',
      },
    },
    notes: {
      name: 'Das hast du herausgefunden', kind: 'notes',
      what: 'Eine Rampe macht schwere Dinge leichter. Aber sie schenkt dir nichts. Du tauschst:',
      swap: { force: 'Du brauchst weniger Kraft.', way: 'Dafür ist der Weg länger.', time: 'Und du brauchst mehr Zeit.' },
      possible: 'Darum schaffst du mit einer Rampe auch Dinge, für die deine Kraft sonst nicht reicht.',
      home: { name: 'Probier es zu Hause', need: 'Du brauchst ein paar Bücher, ein glattes Brett, ein Spielzeugauto und ein Gummiband.', steps: ['Leg das Brett schräg auf einen Stapel Bücher.', 'Binde das Gummiband an das Auto.', 'Zieh das Auto am Gummiband langsam hoch. Schau, wie lang das Gummiband wird.', 'Leg jetzt mehr Bücher darunter, damit die Rampe steiler wird. Zieh noch einmal.'], look: 'Wann wird das Gummiband länger? Dann brauchst du mehr Kraft.' },
      find: 'Geh auf die Suche: Wo gibt es bei dir Rampen? Vielleicht am Parkhaus, neben einer Treppe oder an einem Umzugswagen.',
    },
  },
  scene: { can: 'Miras Kraft', full: 'So viel Kraft braucht Mira' },
};
