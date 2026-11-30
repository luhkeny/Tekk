/* Tekk – Übungsbibliothek und 30-Tage-Plan (statische Daten, keine Leistungswerte) */
(function () {
  'use strict';

  var AREAS = [
    { id: 'ballgefuehl', name: 'Ballgefühl' },
    { id: 'jonglieren', name: 'Jonglieren' },
    { id: 'ballhandling', name: 'Ballhandling' },
    { id: 'dribbling', name: 'Dribbling' },
    { id: 'paesse', name: 'Pässe' }
  ];

  /*
   * measure.type:
   *  scale   – Sicherheit 1–5 (Tipp-Buttons)
   *  ratio   – Treffer / Versuche
   *  count   – ganze Zahl
   *  seconds – Sekunden (eine Dezimalstelle erlaubt)
   * measure.better: 'higher' | 'lower'
   */
  var EXERCISES = [
    {
      id: 'sohlenrollen',
      name: 'Sohlenrollen',
      area: 'ballgefuehl',
      cue: 'Ball abwechselnd mit linker und rechter Sohle quer unter dem Körper rollen.',
      steps: [
        'Aufbau: Stell dich in die Raummitte. Du brauchst rundherum etwa 1 m Platz. Der Ball liegt direkt vor dir.',
        'Roll den Ball mit der rechten Sohle quer nach links, übernimm ihn mit der linken Sohle und roll ihn zurück.',
        'Bleib auf dem Fussballen des Standbeins, die Knie sind leicht gebeugt.',
        'Steigere das Tempo erst, wenn der Ball nicht mehr wegspringt. Schau so oft wie möglich hoch.'
      ],
      variants: {
        leicht: 'Langsam rollen und zwischen den Kontakten kurz anhalten.',
        schwer: 'Hohes Tempo, Blick dauernd hoch, nach je 4 Kontakten eine halbe Drehung mit der Sohle.'
      },
      measure: {
        type: 'scale',
        label: 'Sicherheit',
        unit: '',
        better: 'higher',
        how: 'Mach am Ende des Blocks 1 Minute im Tempo der gewählten Variante. Gib dir danach eine Note: 1 = Ball springt oft weg, 3 = einzelne Fehler, 5 = keine Fehler und Blick meist oben.'
      }
    },
    {
      id: 'abfedern',
      name: 'Ball abfedern',
      area: 'ballgefuehl',
      cue: 'Ball an die Wand werfen und mit dem Fuss weich abfedern.',
      steps: [
        'Aufbau: Stell dich 2 m vor die Wand.',
        'Wirf den Ball mit beiden Händen auf Kopfhöhe an die Wand, sodass er im Bogen zu dir zurückkommt.',
        'Geh mit dem Spann oder der Innenseite dem Ball entgegen und gib im Kontakt nach. Der Ball soll ruhig vor dir liegen bleiben.',
        'Wechsle nach jedem Versuch den Fuss.'
      ],
      variants: {
        leicht: 'Lass den Ball aus der Hand fallen und federe ihn direkt ab, ohne Wand.',
        schwer: 'Wurf über Kopfhöhe, abwechselnd mit Oberschenkel und Fuss annehmen.'
      },
      measure: {
        type: 'ratio',
        label: 'Saubere Annahmen',
        unit: '',
        better: 'higher',
        how: 'Mach 10 Versuche. Sauber heisst: Nach der Annahme liegt der Ball innerhalb von 1 m vor dir, ohne zweiten Kontakt. Trag Treffer und Versuche ein.'
      }
    },
    {
      id: 'fussspitzen',
      name: 'Fussspitzen-Tippen',
      area: 'ballgefuehl',
      cue: 'Abwechselnd mit der Fussspitze oben auf den Ball tippen.',
      steps: [
        'Aufbau: 1 × 1 m Platz reicht. Der Ball liegt direkt vor dir.',
        'Tippe mit der Sohle im Bereich der Fussspitze oben auf den Ball, dann mit dem anderen Fuss. Immer abwechseln.',
        'Bleib auf den Fussballen und wechsle schnell. Der Ball bleibt möglichst ruhig liegen.',
        'Oberkörper aufrecht, die Arme schwingen locker mit.'
      ],
      variants: {
        leicht: 'Langsames Tempo, nach jedem Tippen kurz mit beiden Füssen am Boden stehen.',
        schwer: 'Während des Tippens langsam einmal ganz um den Ball herum drehen.'
      },
      measure: {
        type: 'count',
        label: 'Kontakte in 30 s',
        unit: 'Kontakte',
        better: 'higher',
        how: 'Stell einen Timer auf 30 Sekunden. Zähle jeden Kontakt, links und rechts. Rollt der Ball weg, leg ihn zurück und zähl weiter.'
      }
    },
    {
      id: 'pendel',
      name: 'Pendelkontakte',
      area: 'ballhandling',
      cue: 'Ball schnell mit den Innenseiten zwischen den Füssen hin und her spielen.',
      steps: [
        'Aufbau: 1 × 1 m Platz reicht. Der Ball liegt zwischen deinen Füssen, die Füsse stehen etwa schulterbreit.',
        'Spiel den Ball mit der Innenseite von einem Fuss zum anderen.',
        'Mach kurze, schnelle Kontakte auf den Fussballen. Der Oberkörper bleibt ruhig.',
        'Der Ball bleibt flach am Boden und unter deinem Körper.'
      ],
      variants: {
        leicht: 'Langsames Tempo, Füsse etwas breiter.',
        schwer: 'Während des Pendelns 1 m vor und zurück wandern, Blick hoch.'
      },
      measure: {
        type: 'count',
        label: 'Kontakte in 30 s',
        unit: 'Kontakte',
        better: 'higher',
        how: 'Stell einen Timer auf 30 Sekunden. Zähle jeden Kontakt, links und rechts. Verlierst du den Ball, hol ihn zurück und zähl weiter. Tipp: Film dich mit dem Handy und zähle danach.'
      }
    },
    {
      id: 'vzug',
      name: 'V-Zug',
      area: 'ballhandling',
      cue: 'Ball mit der Sohle zurückziehen und mit der Innenseite schräg nach vorn spielen.',
      steps: [
        'Aufbau: Du brauchst eine Fläche von etwa 2 × 2 m.',
        'Zieh den Ball mit der rechten Sohle zurück und spiel ihn mit der rechten Innenseite schräg nach vorn links.',
        'Übernimm den Ball mit links und mach dasselbe zur anderen Seite. Die Spur des Balls bildet ein V.',
        'Halte den Ball nah am Körper und bleib auf den Fussballen.'
      ],
      variants: {
        leicht: 'Langsam und mit kurzer Pause nach jeder Seite.',
        schwer: 'Mit der Aussenseite statt der Innenseite wegspielen, höheres Tempo.'
      },
      measure: {
        type: 'scale',
        label: 'Sicherheit',
        unit: '',
        better: 'higher',
        how: 'Mach am Ende des Blocks 1 Minute ohne Pause. Gib dir danach eine Note: 1 = Ball springt oft weg, 3 = einzelne Fehler, 5 = keine Fehler im vollen Tempo.'
      }
    },
    {
      id: 'sohle_wiegen',
      name: 'Sohle wiegen',
      area: 'ballhandling',
      cue: 'Ball mit einer Sohle nach innen und aussen wiegen, das Standbein hüpft mit.',
      steps: [
        'Aufbau: 1 × 1 m Platz. Der Ball liegt vor deinem rechten Fuss.',
        'Roll den Ball mit der rechten Sohle nach innen und gleich wieder nach aussen. Er rollt jeweils etwa eine Ballbreite.',
        'Das linke Bein hüpft bei jedem Kontakt seitlich mit. So bleibst du immer über dem Ball.',
        'Nach 30 Sekunden wechselst du den Fuss.'
      ],
      variants: {
        leicht: 'Ohne Hüpfen, langsam und mit Blick auf den Ball.',
        schwer: 'Hohes Tempo und nach je 4 Kontakten den Fuss wechseln.'
      },
      measure: {
        type: 'count',
        label: 'Kontakte in 2 × 30 s',
        unit: 'Kontakte',
        better: 'higher',
        how: 'Mach 30 Sekunden mit dem rechten Fuss, dann 30 Sekunden mit dem linken. Zähle jeden Kontakt und trag die Summe beider Füsse ein.'
      }
    },
    {
      id: 'ziehen_schieben',
      name: 'Ziehen und Schieben',
      area: 'ballhandling',
      cue: 'Ball mit der Sohle zurückziehen und mit dem Spann wieder nach vorn schieben.',
      steps: [
        'Aufbau: Du brauchst eine Bahn von 2 m Länge. Der Ball liegt vor dir.',
        'Zieh den Ball mit dem vorderen Teil der Sohle zu dir zurück.',
        'Schieb ihn mit dem Spann desselben Fusses gleich wieder leicht nach vorn. Dann ist der andere Fuss dran.',
        'Dosier den Kontakt: Der Ball rollt nur etwa 30 cm weg.'
      ],
      variants: {
        leicht: 'Ball nach dem Zurückziehen mit der Innenseite desselben Fusses abfangen, dann mit dem anderen Fuss weitermachen.',
        schwer: 'Bei jedem Schieben 30 cm vorwärts gehen, am Ende der Bahn rückwärts zurück.'
      },
      measure: {
        type: 'count',
        label: 'Wiederholungen in 30 s',
        unit: 'Wdh.',
        better: 'higher',
        how: 'Stell einen Timer auf 30 Sekunden. Eine Wiederholung ist einmal Ziehen und einmal Schieben (in der leichteren Variante: Ziehen und Abfangen). Zähle beide Füsse zusammen.'
      }
    },
    {
      id: 'jongl_wechsel',
      name: 'Jonglieren im Wechsel',
      area: 'jonglieren',
      cue: 'Ball abwechselnd mit linkem und rechtem Spann in der Luft halten.',
      steps: [
        'Aufbau: Stell dich in die Raummitte. Prüf, dass über dir keine Lampe hängt.',
        'Lass den Ball aus der Hand auf den Spann fallen und spiel ihn abwechselnd mit rechts und links.',
        'Spiel den Ball höchstens bis Hüfthöhe. Das Fussgelenk bleibt fest, die Fussspitze zeigt leicht nach oben.',
        'Nach jedem Bodenkontakt startest du neu aus der Hand.'
      ],
      variants: {
        leicht: 'Der Ball darf zwischen zwei Kontakten einmal aufspringen.',
        schwer: 'Reihenfolge rechter Fuss, linker Fuss, rechter Oberschenkel, linker Oberschenkel.'
      },
      measure: {
        type: 'count',
        label: 'Längste Serie',
        unit: 'Kontakte',
        better: 'higher',
        how: 'Mach 5 Versuche. Zähle in jedem Versuch die Kontakte, bis der Ball den Boden berührt (in der leichteren Variante: bis er zweimal hintereinander aufspringt). Trag die längste Serie ein.'
      }
    },
    {
      id: 'jongl_zeit',
      name: 'Jonglieren auf Zeit',
      area: 'jonglieren',
      cue: 'Ball so lange wie möglich in der Luft halten, alle Körperteile ausser Arme.',
      steps: [
        'Aufbau: Raummitte, mindestens 1 m Abstand zu Wand und Gegenständen.',
        'Starte aus der Hand und halte den Ball mit Füssen, Oberschenkeln und Kopf in der Luft.',
        'Kleine, kontrollierte Kontakte sind besser als hohe Bälle.',
        'Bleib in Bewegung und mach kleine Schritte zum Ball hin.'
      ],
      variants: {
        leicht: 'Der Ball darf zwischendurch einmal aufspringen.',
        schwer: 'Nur Füsse, der Ball bleibt unter Kniehöhe.'
      },
      measure: {
        type: 'seconds',
        label: 'Dauer',
        unit: 's',
        better: 'higher',
        how: 'Mach 3 Versuche. Starte die Stoppuhr beim ersten Kontakt und stoppe, wenn der Ball den Boden berührt (in der leichteren Variante: beim zweiten Aufspringen). Trag die beste Zeit in Sekunden ein.'
      }
    },
    {
      id: 'slalom',
      name: 'Enger Slalom',
      area: 'dribbling',
      cue: 'Mit kurzen Kontakten eng durch die Kegel dribbeln, hin und zurück.',
      steps: [
        'Aufbau: Stell 6 Kegel in einer Linie auf, Abstand 50 cm. Die Strecke vom ersten bis zum letzten Kegel ist 2,5 m. Markiere 50 cm vor dem ersten Kegel eine Startlinie.',
        'Dribble mit Innen- und Aussenseite durch alle Kegel, um den letzten Kegel herum und durch den Slalom zurück.',
        'Mach bei jedem Kegel mindestens einen Kontakt. Halte den Ball nah am Fuss.',
        'Stösst du einen Kegel um, stell ihn auf und mach weiter.'
      ],
      variants: {
        leicht: 'Nur 4 Kegel mit 75 cm Abstand (Strecke 2,25 m), gleicher Ablauf.',
        schwer: 'Gleicher Aufbau wie Standard, aber nur mit dem schwächeren Fuss.'
      },
      measure: {
        type: 'seconds',
        label: 'Zeit für den Parcours',
        unit: 's',
        better: 'lower',
        how: 'Start hinter der Startlinie. Starte die Stoppuhr beim ersten Ballkontakt. Stopp, wenn der Ball nach dem Rückweg die Startlinie überquert. Fällt ein Kegel um, zählt der Versuch nicht. Mach 3 Versuche und trag die beste Zeit ein.'
      }
    },
    {
      id: 'achter',
      name: 'Achterdribbling',
      area: 'dribbling',
      cue: 'Ball eng in Achterform um zwei Kegel führen.',
      steps: [
        'Aufbau: Stell 2 Kegel mit 1,5 m Abstand auf. Deine Startposition ist die Mitte zwischen den Kegeln.',
        'Führ den Ball in Achterform um beide Kegel. Wechsle dabei zwischen Innen- und Aussenseite.',
        'Halte den Ball eng am Fuss und mach kleine, schnelle Schritte.',
        'Kopf zwischendurch hoch, um den nächsten Kegel zu sehen.'
      ],
      variants: {
        leicht: 'Kegel mit 2 m Abstand, ruhiges Tempo.',
        schwer: 'Gleicher Aufbau wie Standard, aber nur mit der Aussenseite.'
      },
      measure: {
        type: 'count',
        label: 'Vollständige Achter in 60 s',
        unit: 'Achter',
        better: 'higher',
        how: 'Stell einen Timer auf 60 Sekunden. Ein Achter ist fertig, wenn du beide Kegel umrundet hast und wieder in der Mitte bist. Angefangene Achter zählen nicht.'
      }
    },
    {
      id: 'zurueck_wenden',
      name: 'Zurückziehen und wenden',
      area: 'dribbling',
      cue: 'Zum Kegel dribbeln, Ball mit der Sohle stoppen, zurückziehen und wegdrehen.',
      steps: [
        'Aufbau: Stell zwei Kegel mit 3 m Abstand auf, einen an jedem Ende der Bahn.',
        'Dribble zum Kegel. Kurz davor stoppst du den Ball mit der Sohle.',
        'Zieh den Ball sofort zurück, dreh dich weg und dribble zum anderen Kegel.',
        'Verlagere das Gewicht deutlich, bevor du wegdrehst. Wechsle bei jeder Wende den Fuss.'
      ],
      variants: {
        leicht: 'Langsam dribbeln, nach dem Stoppen kurz anhalten und erst dann zurückziehen.',
        schwer: 'Nach dem Zurückziehen den Ball mit der Innenseite hinter dem Standbein durchspielen.'
      },
      measure: {
        type: 'seconds',
        label: 'Zeit für 6 Wenden',
        unit: 's',
        better: 'lower',
        how: 'Start mit dem Ball am ersten Kegel. Starte die Stoppuhr beim ersten Kontakt. Stopp, sobald du den Ball bei der 6. Wende zurückgezogen hast. Jede Wende braucht einen Sohlenstopp vor dem Kegel. Mach 2 Versuche und trag die beste Zeit ein.'
      }
    },
    {
      id: 'uebersteiger',
      name: 'Übersteiger',
      area: 'dribbling',
      cue: 'Mit dem Fuss über den Ball kreisen und zur anderen Seite mitnehmen.',
      steps: [
        'Aufbau: Stell einen Kegel als Gegner 2,5 m vor deine Startlinie und mindestens 1 m vor die Wand.',
        'Dribble mit der Aussenseite eines Fusses langsam auf den Kegel zu.',
        'Etwa 1 m vor dem Kegel führst du denselben Fuss von innen nach aussen über den Ball, ohne ihn zu berühren.',
        'Verlagere das Gewicht auf diesen Fuss, beug das Knie und nimm den Ball mit der Aussenseite des anderen Fusses zur anderen Seite mit.',
        'Geh zurück zur Startlinie und beginne mit dem anderen Fuss.'
      ],
      variants: {
        leicht: 'Übersteiger im Stand ohne Kegel, danach den Ball zur Seite mitnehmen.',
        schwer: 'Doppelter Übersteiger: zuerst mit dem einen, dann mit dem anderen Fuss, dann wegziehen.'
      },
      measure: {
        type: 'ratio',
        label: 'Saubere Übersteiger',
        unit: '',
        better: 'higher',
        how: 'Mach 10 Versuche, 5 pro Seite. Sauber heisst: Du berührst den Ball beim Übersteigen nicht, der Kegel bleibt stehen und der Ball ist nach der Mitnahme innerhalb von 1 m neben dir.'
      }
    },
    {
      id: 'wandpass',
      name: 'Wandpass ins Ziel',
      area: 'paesse',
      cue: 'Flach und genau mit der Innenseite ins markierte Wandziel passen.',
      steps: [
        'Aufbau: Kleb an der Wand ein Ziel ab, 50 cm breit und 30 cm hoch, Unterkante am Boden. Markiere eine Passlinie 3 m vor der Wand.',
        'Pass den Ball von der Linie flach mit der Innenseite ins Ziel.',
        'Stopp den zurückkommenden Ball und leg ihn dir für den nächsten Pass vor.',
        'Standbein neben dem Ball, Fussgelenk fest, Oberkörper über dem Ball.'
      ],
      variants: {
        leicht: 'Passlinie 2 m vor der Wand.',
        schwer: 'Passlinie 3 m, jeder Pass direkt ohne Stoppen.'
      },
      measure: {
        type: 'ratio',
        label: 'Treffer',
        unit: '',
        better: 'higher',
        how: 'Mach 20 Pässe: 10 mit rechts, 10 mit links. Treffer heisst: Der Ball berührt die Wand innerhalb des Ziels, die Linie zählt dazu. Trag Treffer und Versuche ein. Die Genauigkeit wird daraus berechnet.'
      }
    },
    {
      id: 'annahme',
      name: 'Annahme und Mitnahme nach Wandpass',
      area: 'paesse',
      cue: 'Wandpass, dann den Ball mit dem ersten Kontakt seitlich mitnehmen.',
      steps: [
        'Aufbau: Passlinie 3 m vor der Wand. Stell je einen Kegel 1 m links und 1 m rechts von dir auf.',
        'Pass den Ball an die Wand.',
        'Nimm den zurückkommenden Ball mit dem ersten Kontakt seitlich am Kegel vorbei mit. Wechsle jedes Mal die Seite.',
        'Öffne den Körper zur Seite, in die du mitnimmst, schon bevor der Ball kommt.'
      ],
      variants: {
        leicht: 'Ball zuerst stoppen, dann mit dem zweiten Kontakt mitnehmen.',
        schwer: 'Härterer Pass und Mitnahme mit der Aussenseite.'
      },
      measure: {
        type: 'ratio',
        label: 'Saubere Mitnahmen',
        unit: '',
        better: 'higher',
        how: 'Mach 10 Versuche, 5 nach links und 5 nach rechts. Sauber heisst: Der Ball ist nach der Mitnahme am Kegel vorbei und innerhalb von 1 m vor dir, ohne Korrekturkontakt.'
      }
    }
  ];

  // Testeinheit (Tag 1, 10, 20, 30) – identischer Messaufbau
  var TEST = ['sohlenrollen', 'pendel', 'wandpass'];

  // Lockere Einheiten (Mo–Do): enger Ballkontakt, wenig Laufarbeit
  var LIGHT = [
    ['sohlenrollen', 'abfedern', 'fussspitzen'],
    ['pendel', 'vzug', 'sohle_wiegen'],
    ['jongl_wechsel', 'jongl_zeit', 'fussspitzen'],
    ['wandpass', 'annahme', 'ziehen_schieben'],
    ['ziehen_schieben', 'sohle_wiegen', 'jongl_wechsel']
  ];

  // Aktivere Einheiten (Fr–So)
  var ACTIVE = [
    ['slalom', 'achter', 'vzug'],
    ['annahme', 'wandpass', 'slalom'],
    ['zurueck_wenden', 'uebersteiger', 'jongl_zeit'],
    ['achter', 'zurueck_wenden', 'uebersteiger']
  ];

  var TEST_DAYS = [1, 10, 20, 30];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function addDays(iso, n) {
    var p = iso.split('-');
    var d = new Date(+p[0], +p[1] - 1, +p[2] + n, 12);
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
  }
  function weekday(iso) {
    var p = iso.split('-');
    return new Date(+p[0], +p[1] - 1, +p[2], 12).getDay(); // 0 = So
  }

  function blocks(ids) {
    return ids.map(function (id) { return { exId: id, minutes: 10, variant: 'standard' }; });
  }

  function buildPlan(startISO) {
    var sessions = [];
    var li = 0, ai = 0;
    for (var day = 1; day <= 30; day++) {
      var date = addDays(startISO, day - 1);
      var wd = weekday(date);
      var ids, isTest = TEST_DAYS.indexOf(day) !== -1;
      if (isTest) {
        ids = TEST;
      } else if (wd >= 1 && wd <= 4) {
        ids = LIGHT[li++ % LIGHT.length];
      } else {
        ids = ACTIVE[ai++ % ACTIVE.length];
      }
      sessions.push({
        id: 's' + day,
        day: day,
        date: date,
        isTest: isTest,
        exercises: blocks(ids),
        intensity: null, // wird automatisch gesetzt
        intensityAuto: true,
        status: 'geplant'
      });
    }
    return sessions;
  }

  window.TEKK_DATA = {
    AREAS: AREAS,
    EXERCISES: EXERCISES,
    TEST_DAYS: TEST_DAYS,
    buildPlan: buildPlan,
    addDays: addDays,
    weekday: weekday
  };
})();
