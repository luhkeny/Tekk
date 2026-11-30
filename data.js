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
        timer: 60,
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
        attempts: 10,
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
        timer: 30,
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
        timer: 30,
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
      cue: 'Ball mit der Sohle schräg zurückziehen und mit demselben Fuss kurz schräg nach vorn passen, abwechselnd links und rechts. Die Spur bildet ein V.',
      steps: [
        'Aufbau: Leg eine flache Markierung (oder einen Kegel) etwa 50 cm vor dich. Der Ball liegt in der Mitte zwischen deinen Füssen.',
        'Pass den Ball mit dem linken Fuss kurz schräg nach vorn links, bis neben die Markierung. Der Fuss bleibt zurück, nur der Ball rollt.',
        'Zieh ihn mit der rechten Sohle schräg zurück in die Mitte. Der rechte Fuss greift dafür vor dem linken durch.',
        'Pass ihn gleich mit demselben rechten Fuss kurz schräg nach vorn rechts. Dann zieht die linke Sohle ihn zurück und passt ihn wieder nach links.',
        'Die beiden Wege bilden ein V, die Markierung liegt in der Öffnung. Bleib auf den Fussballen, der Ball berührt die Markierung nie.'
      ],
      variants: {
        leicht: 'Langsam, nach jedem Kontakt kurz anhalten.',
        schwer: 'Hohes Tempo ohne Pause, Blick so oft wie möglich hoch.'
      },
      measure: {
        timer: 60,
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
        timer: 60, switchAt: 30,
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
        timer: 30,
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
        tries: 5,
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
        tries: 3,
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
        tries: 3,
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
        timer: 60,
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
        tries: 2,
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
        attempts: 10,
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
        attempts: 20,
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
        attempts: 10,
        type: 'ratio',
        label: 'Saubere Mitnahmen',
        unit: '',
        better: 'higher',
        how: 'Mach 10 Versuche, 5 nach links und 5 nach rechts. Sauber heisst: Der Ball ist nach der Mitnahme am Kegel vorbei und innerhalb von 1 m vor dir, ohne Korrekturkontakt.'
      }
    }
  ];

  /*
   * Animierte Skizzen (Draufsicht, 120 × 120). Frames: [t, x, y, h]
   * t = Zeit 0..1, h = Höhe des Balls 0..1 (nur Ball). Dauer max. 5 s.
   * Spieler P folgt dem Ball. fade = [Start, Ende] für den Neustart der Schleife.
   */
  function follow(pts, dist) {
    var out = [], dx = 0, dy = -1;
    for (var i = 0; i < pts.length; i++) {
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
      var vx = b[1] - a[1], vy = b[2] - a[2], len = Math.sqrt(vx * vx + vy * vy);
      if (len > 0.5) { dx = vx / len; dy = vy / len; }
      out.push([pts[i][0], +(pts[i][1] - dx * dist).toFixed(1), +(pts[i][2] - dy * dist).toFixed(1)]);
    }
    return out;
  }
  function even(points) {
    return points.map(function (p, i) { return [+(i / (points.length - 1)).toFixed(4), p[0], p[1]]; });
  }
  var slalomPts = even([[60,112],[52,103],[68,89],[52,75],[68,61],[52,47],[68,33],[60,17],[52,33],[68,47],[52,61],[68,75],[52,89],[68,103],[60,112]]);
  var achterPts = [];
  for (var k = 0; k <= 24; k++) {
    var th = k / 24 * Math.PI * 2;
    achterPts.push([+(k / 24).toFixed(4), +(60 + 34 * Math.sin(th)).toFixed(1), +(60 + 44 * Math.sin(th) * Math.cos(th)).toFixed(1)]);
  }
  var wendenPts = [[0,60,90],[.3,60,34],[.36,60,31],[.42,60,40],[.5,60,48],[.8,60,88],[.86,60,93],[.92,60,84],[1,60,90]];

  var ANIM = {
    sohlenrollen: { dur: 2400,
      ball: [[0,68,70],[.4,52,70],[.5,52,70],[.9,68,70],[1,68,70]],
      R: [[0,68,72],[.4,52,72],[.5,72,86],[.9,72,86],[1,68,72]],
      L: [[0,48,86],[.4,48,86],[.5,52,72],[.9,68,72],[1,48,86]] },
    abfedern: { dur: 3000, wall: true, hits: [.68],
      ball: [[0,60,90,.3],[.28,60,14,.5],[.55,62,60,.9],[.68,62,74,.15],[.8,62,76,0],[.9,62,76,0],[1,60,90,.3]],
      R: [[0,72,96],[.55,68,90],[.68,64,82],[.8,68,92],[1,72,96]],
      L: [[0,48,96],[1,48,96]] },
    fussspitzen: { dur: 1800, hits: [.15,.65],
      ball: [[0,60,62],[1,60,62]],
      L: [[0,50,84],[.15,56,66],[.32,50,84],[1,50,84]],
      R: [[0,70,84],[.5,70,84],[.65,64,66],[.82,70,84],[1,70,84]] },
    pendel: { dur: 1400,
      ball: [[0,54,76],[.5,66,76],[1,54,76]],
      L: [[0,47,78],[.08,49,78],[.25,46,78],[1,47,78]],
      R: [[0,73,78],[.5,73,78],[.58,71,78],[.75,74,78],[1,73,78]] },
    vzug: { dur: 3200, hits: [.04,.27,.5,.77], marker: [60,54], nopath: true,
      arrows: [{ p: [[57,71],[48,61]], on: [.02,.2] }, { p: [[45,62],[54,72]], on: [.26,.45] },
               { p: [[63,71],[72,61]], on: [.48,.66], alt: true }, { p: [[75,62],[66,72]], on: [.76,.95], alt: true }],
      labels: [{ x: 60, y: 97, t: '1 links passen', on: [.02,.2] }, { x: 60, y: 97, t: '2 rechts zurückziehen', on: [.26,.45] },
               { x: 60, y: 97, t: '3 rechts passen', on: [.48,.66], alt: true }, { x: 60, y: 97, t: '4 links zurückziehen', on: [.76,.95], alt: true }],
      // Zurückziehen mit der Sohle (Fuss geht mit), danach kurzer Pass mit demselben Fuss (nur der Ball rollt)
      ball: [[0,60,74],[.04,60,74],[.2,46,58],[.27,46,58],[.45,60,74],[.5,60,74],[.66,74,58],[.77,74,58],[.95,60,74],[1,60,74]],
      L: [[0,61,77],[.04,57,74],[.14,42,84],[.68,42,84],[.77,73,61],[.95,61,77],[1,61,77]],
      R: [[0,78,84],[.2,78,84],[.27,47,61],[.45,59,77],[.5,63,74],[.6,78,84],[1,78,84]] },
    sohle_wiegen: { dur: 1400,
      ball: [[0,60,66],[.5,72,66],[1,60,66]],
      R: [[0,60,68],[.5,72,68],[1,60,68]],
      L: [[0,42,84],[.25,40,82],[.5,48,84],[.75,46,82],[1,42,84]] },
    ziehen_schieben: { dur: 2400,
      ball: [[0,62,54],[.18,62,70],[.3,62,70],[.42,58,54],[.5,58,54],[.68,58,70],[.8,58,70],[.92,62,54],[1,62,54]],
      R: [[0,63,56],[.18,63,72],[.24,63,84],[.3,62,80],[.42,61,64],[.48,72,86],[.92,72,86],[.97,63,56],[1,63,56]],
      L: [[0,48,86],[.45,48,86],[.5,57,56],[.68,57,72],[.74,57,84],[.8,58,80],[.92,59,64],[.97,48,86],[1,48,86]] },
    jongl_wechsel: { dur: 2000, hits: [0,.5],
      ball: [[0,54,72,0],[.25,58,68,.9],[.5,66,72,0],[.75,62,68,.9],[1,54,72,0]],
      L: [[0,53,76],[.12,50,86],[.88,50,86],[1,53,76]],
      R: [[0,70,86],[.38,70,86],[.5,67,76],[.62,70,86],[1,70,86]] },
    jongl_zeit: { dur: 3000, hits: [0,.36,.72],
      ball: [[0,66,72,0],[.2,62,70,.9],[.36,56,80,.2],[.55,60,72,.9],[.72,66,72,0],[.86,64,70,.6],[1,66,72,0]],
      R: [[0,67,76],[.1,70,86],[.62,70,86],[.72,67,76],[.8,70,86],[.92,70,86],[1,67,76]],
      L: [[0,50,86],[1,50,86]] },
    slalom: { dur: 4800, cones: [[60,26],[60,40],[60,54],[60,68],[60,82],[60,96]], line: 112,
      ball: slalomPts, P: follow(slalomPts, 10) },
    achter: { dur: 4000, cones: [[39,60],[81,60]],
      ball: achterPts, P: follow(achterPts, 10) },
    zurueck_wenden: { dur: 3600, cones: [[60,22],[60,100]], hits: [.36,.86],
      ball: wendenPts,
      // Spieler läuft hinter dem Ball und dreht bei jeder Wende seitlich um ihn herum
      P: [[0,60,100],[.3,60,44],[.36,60,41],[.42,60,52],[.46,71,46],[.5,60,38],[.8,60,80],[.86,60,83],[.92,60,73],[.96,71,82],[1,60,100]] },
    uebersteiger: { dur: 3600, cones: [[60,26]], fade: [.9, .97], hits: [.62],
      arrows: [{ p: [[52,60],[54,51],[61,46],[69,47],[75,53],[76,60]], on: [.35,.54] }],
      ball: [[0,64,104],[.35,64,58],[.6,64,58],[.8,42,46],[.9,36,40],[1,64,104]],
      // rechter Fuss kreist von innen über den Ball nach aussen
      // gleichmässiger Kreis, danach kurz aussen stehen (Gewicht verlagern), dann nimmt links den Ball mit der Aussenseite mit
      R: [[0,70,112],[.32,66,72],[.35,58,67],[.38,53,59],[.41,55,51],[.44,62,47],[.47,70,48],[.5,75,55],[.53,77,62],[.62,80,64],[.8,62,60],[.9,54,54],[1,70,112]],
      L: [[0,54,116],[.35,54,72],[.56,53,70],[.62,67,67],[.8,46,54],[.9,40,50],[1,54,116]] },
    wandpass: { dur: 2600, wall: true, target: .4, hits: [.07,.8],
      ball: [[0,60,90],[.07,60,88],[.4,60,10],[.75,60,84],[.85,60,90],[1,60,90]],
      R: [[0,68,98],[.06,62,92],[.15,68,98],[.75,66,94],[.85,68,98],[1,68,98]],
      L: [[0,50,98],[1,50,98]] },
    annahme: { dur: 3200, wall: true, cones: [[34,98],[86,98]], fade: [.9, .97], hits: [.06,.7],
      ball: [[0,60,92],[.06,60,90],[.36,60,10],[.62,60,80],[.7,56,86],[.85,32,90],[.9,26,90],[1,60,92]],
      R: [[0,68,100],[.05,62,94],[.12,68,100],[.6,64,92],[.7,60,90],[.85,42,96],[.9,38,96],[1,68,100]],
      L: [[0,50,100],[.7,48,98],[.85,30,98],[.9,26,98],[1,50,100]] }
  };
  EXERCISES.forEach(function (e) { e.anim = ANIM[e.id]; });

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
