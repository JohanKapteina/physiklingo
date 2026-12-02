// ==================== YUNO-STYLE CAUSE-EFFECT FLOWS & TRANSFER PLAYBOOKS (Q1 & Q2) ====================
window.SCRIPT_CHAPTERS = [
  {
    id: 'sec-q1-grav',
    pill: 'Q1 · Kapitel 1',
    pillClass: 'green',
    title: 'Gravitation, Keplersche Gesetze & Exoplaneten',
    aha: 'Ein einziges Prinzip trägt das ganze Universum: Die Gravitationskraft ist die Radialkraft der Umlaufbahn — und weil sich die eigene Masse wegkürzt, bestimmt allein der Bahnradius r das Tempo!',
    intuitions: [
      { icon: '⚖️', title: 'Masse m kürzt sich weg', text: 'Ein Staubkorn und eine Raumstation fliegen im selben Abstand r exakt gleich schnell.' },
      { icon: '🐢', title: 'Weiter außen = langsamer', text: 'Aus F_G = F_R folgt v ~ 1/√r und T² ~ r³. Äußere Planeten brauchen überproportional länger.' },
      { icon: '🌑', title: 'Transit = Schattenfläche', text: 'Verdunkelung ΔS/S₀ = r_P² / r_S² — reine Kreisflächen-Geometrie!' }
    ],
    cinemaId: 'cinema-grav',
    labId: 'lab-grav',
    causeFlow: {
      title: 'Kausalkette: Weltraumteleskop außerhalb der Erdbahn',
      normalLabel: 'Kepler-Teleskop (ohne Erdhilfe)',
      altLabel: 'Was wäre wenn? PLATO am Punkt L₂!',
      normal: [
        { k: '1 · Start', t: 'Größerer Bahnradius r', d: 'Kepler kreist weiter außen als die Erde (150,1 vs. 149,6 Mio. km).' },
        { k: '2 · Kraft', t: 'Schwächere Gravitation', d: 'F_G ~ 1/r² nimmt nach außen quadratisch ab.' },
        { k: '3 · Tempo', t: 'Kleineres Bahntempo v', d: 'Wegen v ~ 1/√r läuft Kepler langsamer als die Erde.' },
        { k: '4 · Folge', t: 'Abstand wächst stetig', d: 'Die Erde zieht davon — das Teleskop fällt jedes Jahr weiter zurück.' }
      ],
      alt: [
        { k: '1 · Position', t: 'Exakt hinter der Erde (L₂)', d: 'PLATO liegt auf der Linie Sonne–Erde (1,5 Mio. km hinter der Erde).' },
        { k: '2 · Zusatzkraft', t: 'Erde + Sonne ziehen gemeinsam', d: 'F_ges = F_Sonne + F_Erde = 12,50 N + 0,38 N = 12,88 N!' },
        { k: '3 · Effekt', t: 'Höhere Radialkraft F_R', d: 'Durch den Extra-Zug der Erde kann PLATO trotz größerem r schneller kreisen.' },
        { k: '4 · Folge', t: 'Synchron mit der Erde!', d: 'Umlaufzeit beträgt exakt 365 Tage — PLATO bleibt dauerhaft im Erdschatten!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #1',
      title: 'Neues Problem: GPS-Satellit auf eine höhere Umlaufbahn bringen',
      scenario: 'In der Klausur soll ein Satellit von einer niedrigen Umlaufbahn (r₁) auf eine doppelt so hohe Bahn (r₂ = 2·r₁) verschoben werden. Du hast dein Tafelwerk — wie analysierst du das neue Problem Schritt für Schritt?',
      steps: [
        {
          q: 'Schritt 1 (System-Diagnose): Wie verändert sich die Bahngeschwindigkeit v des Satelliten, sobald er auf der höheren Kreisbahn r₂ = 2·r₁ stabil kreist?',
          options: [
            { text: 'Sie wird KLEINER (um den Faktor 1/√2 ≈ 71 %), weil die Gravitation weiter außen schwächer zieht (v ~ 1/√r).', ok: true, fb: 'Genau! Viele denken intuitiv „höher = schneller“, aber auf höheren stabilen Bahnen ist man immer langsamer.' },
            { text: 'Sie wird doppelt so groß, weil der Kreisumfang doppelt so lang ist.', ok: false, fb: 'Vorsicht Falle: Der Umfang wächst zwar, aber die Zeit T wächst noch stärker (T ~ r^1,5) ⇒ v = 2πr/T sinkt!' },
            { text: 'Sie bleibt gleich, weil sich die Satellitenmasse m nicht geändert hat.', ok: false, fb: 'm kürzt sich zwar raus, aber r steht im Nenner von v = √(GM/r)!' }
          ]
        },
        {
          q: 'Schritt 2 (Tafelwerk-Wahl): Welches Werkzeug aus dem Tafelwerk nutzt du, um die nötige Hubarbeit ΔW für den Aufstieg von r₁ nach r₂ zu berechnen?',
          options: [
            { text: 'Hubarbeit im Radialfeld: ΔW = G·M·m · (1/r₁ − 1/r₂) — weil g in großer Höhe nicht mehr konstant 9,81 m/s² ist!', ok: true, fb: 'Volltreffer! m·g·h gilt nur ganz dicht am Erdboden; im Weltraum brauchst du immer die Radialfeld-Formel.' },
            { text: 'Einfach ΔW = m · g · (r₂ − r₁) mit g = 9,81 m/s².', ok: false, fb: 'Achtung: In großer Höhe nimmt die Erdanziehung mit 1/r² ab — g = 9,81 gilt nur nahe der Erdoberfläche!' },
            { text: 'Das 3. Keplersche Gesetz T₁²/a₁³ = T₂²/a₂³.', ok: false, fb: 'Kepler liefert dir die neue Umlaufzeit T₂, aber keine Energie/Arbeit in Joule.' }
          ]
        },
        {
          q: 'Schritt 3 (Folge vorhersagen): Wie ändert sich die Umlaufzeit T des Satelliten bei Verdopplung des Radius (r₂ = 2·r₁)?',
          options: [
            { text: 'T wird um den Faktor √(2³) = √8 ≈ 2,83-mal so groß (aus T² ~ r³).', ok: true, fb: 'Stark! Du hast das Muster komplett übertragen — genau so löst man jede unbekannte Satelliten-, Mond- oder Exoplaneten-Aufgabe.' },
            { text: 'T verdoppelt sich exakt.', ok: false, fb: 'Fast — aber wegen T² ~ r³ gilt T ~ r^(3/2), also 2^1,5 = √8 ≈ 2,83!' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-q1-cap',
    pill: 'Q1 · Kapitel 2',
    pillClass: 'green',
    title: 'Elektrisches Feld, Plattenkondensator & RC-Entladung',
    aha: 'Ein Kondensator speichert Energie in einem homogenen Feld zwischen zwei Platten. Entscheidend in jeder Klausur ist eine einzige Frage: Bleibt die Batterie dran (U fest) oder ist sie abgetrennt (Q fest)?',
    intuitions: [
      { icon: '🔋', title: 'Batterie AN vs. ABGETRENNT', text: 'Batterie dran ⇒ U konstant (Q passt sich an). Abgetrennt ⇒ Q gefangen (U ändert sich!).' },
      { icon: '💧', title: 'Dielektrikum = Ladungs-Booster', text: 'Ein Isolator (Glas, Wasser ε_r≈80) polarisiert sich im Feld ⇒ C steigt stark an.' },
      { icon: '⏱️', title: 'Zeitkonstante τ = R·C', text: 'Nach t = τ fällt U(t) beim Entladen immer auf 1/e ≈ 37 % (63 % abgebaut).' }
    ],
    cinemaId: 'cinema-rc',
    labId: 'lab-cap',
    causeFlow: {
      title: 'Kausalkette: Plattenabstand d wird verdoppelt!',
      normalLabel: 'Batterie ABGETRENNT (Q konstant)',
      altLabel: 'Was wäre wenn? Batterie BLEIBT DRAN!',
      normal: [
        { k: '1 · Eingriff', t: 'Platten auseinanderziehen (d · 2)', d: 'Die Ladung Q kann nirgendwo abfließen — sie bleibt fest auf den Platten.' },
        { k: '2 · Kapazität', t: 'C halbiert sich', d: 'Wegen C = ε₀·ε_r·A / d sinkt die Speicherfähigkeit auf die Hälfte.' },
        { k: '3 · Spannung', t: 'U verdoppelt sich!', d: 'Aus U = Q / C folgt doppelte Spannung — E = U/d bleibt dabei konstant!' },
        { k: '4 · Energie', t: 'W = ½·Q·U verdoppelt sich', d: 'Woher kommt die Extra-Energie? Aus deiner mechanischen Zugarbeit gegen die Anziehung!' }
      ],
      alt: [
        { k: '1 · Eingriff', t: 'Platten auseinanderziehen (d · 2)', d: 'Die Batterie hält die Spannung U dauerhaft konstant.' },
        { k: '2 · Kapazität', t: 'C halbiert sich', d: 'Geometrie-Effekt ist identisch: C ~ 1/d.' },
        { k: '3 · Ladung', t: 'Q halbiert sich!', d: 'Aus Q = C·U fließt die Hälfte der Ladung zurück in die Batterie.' },
        { k: '4 · Feld & Energie', t: 'E = U/d und W = ½CU² halbieren sich', d: 'Das Feld zwischen den Platten wird halb so stark!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #2',
      title: 'Neues Problem: Automatischer Regensensor & Herzschrittmacher-Taktgeber',
      scenario: 'Auf einer Autoscheibe sitzt ein flacher Plattenkondensator als Regensensor (Wasser hat ε_r ≈ 80). Außerdem entlädt sich in einem Herzschrittmacher ein Kondensator C über einen Widerstand R, um alle 0,8 s einen Impuls zu geben.',
      steps: [
        {
          q: 'Schritt 1 (Regensensor): Ein Regentropfen landet auf dem Sensorfeld (vorher Luft ε_r = 1). Was passiert mit der Kapazität C?',
          options: [
            { text: 'C steigt sprunghaft an (weil ε_r von 1 auf ca. 80 springt) ⇒ Elektronik startet den Scheibenwischer!', ok: true, fb: 'Exakt dasselbe physikalische System wie beim Berliner S-Bahn-Sensortaster (Finger = Wasser)!' },
            { text: 'C sinkt, weil Regen die Platten weiter auseinanderdrückt.', ok: false, fb: 'Der Abstand d der festen Elektroden ändert sich nicht — nur das Dielektrikum ε_r steigt massiv!' },
            { text: 'C bleibt unverändert, weil Wasser keinen Einfluss auf E-Felder hat.', ok: false, fb: 'Wassermoleküle sind starke elektrische Dipole (ε_r ≈ 80) und erhöhen C enorm!' }
          ]
        },
        {
          q: 'Schritt 2 (Herzschrittmacher): Der Takt soll LANGSAMER werden (Zeitkonstante τ vergrößern), ohne den Kondensator auszutauschen. Was musst du an R ändern?',
          options: [
            { text: 'Widerstand R vergrößern — denn τ = R·C wird größer, weil weniger Strom abfließen kann.', ok: true, fb: 'Logisch und merkbar ohne Auswendiglernen: Engeres Ventil (größeres R) = langsameres Entleeren!' },
            { text: 'Widerstand R verkleinern.', ok: false, fb: 'Kleineres R lässt mehr Strom durch ⇒ Kondensator entlädt sich schneller (kleineres τ)!' }
          ]
        },
        {
          q: 'Schritt 3 (Schaltung): Du hast zwei identische Kondensatoren C und willst die GRÖSSTMÖGLICHE Gesamtkapazität C_ges erreichen. Wie schaltest du sie?',
          options: [
            { text: 'PARALLEL (C_ges = C₁ + C₂ = 2·C) — anschaulich vergrößerst du die gesamte Plattenfläche A!', ok: true, fb: 'Perfekte Eselsbrücke: Parallel = größere Fläche A ⇒ C addiert sich! (Genau umgekehrt zu Widerständen!)' },
            { text: 'IN REIHE (1/C_ges = 1/C₁ + 1/C₂).', ok: false, fb: 'In Reihe halbiert sich die Gesamtkapazität zweier gleicher Kondensatoren!' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-q1-mag',
    pill: 'Q1 · Kapitel 3',
    pillClass: 'purple',
    title: 'Magnetfeld, Parabelbahn, Kreisbahn & Massenspektrometer',
    aha: 'Merke dir die eine goldene Trennlinie von Q1: Ein E-Feld zieht in einer festen Richtung und verrichtet Arbeit (⇒ Parabel). Ein B-Feld drückt nur auf BEWEGTE Ladungen im 90°-Winkel und verrichtet KEINE Arbeit (⇒ Kreis)!',
    intuitions: [
      { icon: '✋', title: 'Linke vs. Rechte Hand', text: 'Elektronen (− → +): LINKE Hand. Positive Ionen / tech. Strom (+ → −): RECHTE Hand.' },
      { icon: '🏹', title: 'Quer-E-Feld = Parabel', text: 'Feste Kraftrichtung wie beim waagerechten Wurf ⇒ y ~ x² (unabhängig von m & e nach Kanone!).' },
      { icon: '⭕', title: 'Homogenes B-Feld = Kreis', text: 'F_L dreht sich immer 90° mit ⇒ |v| bleibt konstant, Radius r = m·v / (q·B) sortiert Massen!' }
    ],
    cinemaId: 'cinema-kreis',
    secondCinemaId: 'cinema-parabel',
    labId: 'lab-mag',
    causeFlow: {
      title: 'Kausalkette: Zwei Ionen (Argon-38 vs. Argon-40) im Massenspektrometer',
      normalLabel: 'Langsames, leichtes Argon-38',
      altLabel: 'Was wäre wenn? Schnelles, schweres Argon-40!',
      normal: [
        { k: '1 · Eintritt', t: 'Kleines m & kleines v', d: 'Das leichte Ion verbringt viel Zeit t = s/v im elektrischen Querfeld.' },
        { k: '2 · E-Feld', t: 'Starke Parabel-Ablenkung', d: 'Wegen y ~ 1/(m·v²) wird es kräftig nach unten abgelenkt.' },
        { k: '3 · B-Feld', t: 'Sehr enger Kreisradius r', d: 'Aus r = m·v/(q·B) ergibt kleines m·v die engste Kurve.' },
        { k: '4 · Detektor', t: 'Trifft ganz INNEN auf (Kurve 4)', d: 'Maximale Gesamtablenkung — eindeutig identifizierbar!' }
      ],
      alt: [
        { k: '1 · Eintritt', t: 'Großes m & großes v', d: 'Das schwere Ion rast extrem schnell durch das E-Feld (kurze Zeit t).' },
        { k: '2 · E-Feld', t: 'Winzige Ablenkung', d: 'Große Trägheit m und großes v² machen den Strahl sehr „steif“.' },
        { k: '3 · B-Feld', t: 'Großer Kreisradius r', d: 'Großer Impuls m·v wehrt sich gegen die Kurve ⇒ weiter Bogen!' },
        { k: '4 · Detektor', t: 'Trifft ganz AUSSEN auf (Kurve 1)', d: 'Minimale Gesamtablenkung — sauber getrennt von Ar-38!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #3',
      title: 'Neues Problem: Zyklotron für die Protonen-Krebstherapie',
      scenario: 'In einer Klinik werden Protonen (positiv!) in einem starken, konstanten Magnetfeld B auf immer größere Halbkreise gelenkt. Zwischen den beiden Halbkreisen liegt jeweils ein schmaler Spalt mit elektrischem Feld E.',
      steps: [
        {
          q: 'Schritt 1 (Rollenverteilung im System): Welches der beiden Felder macht die Protonen SCHNELLER — und welches hält sie nur auf der Kreisbahn?',
          options: [
            { text: 'Nur das E-Feld im Spalt beschleunigt sie (verrichtet Arbeit W = q·U); das B-Feld biegt sie nur verlustfrei um die Kurve!', ok: true, fb: '100 % Systemverständnis! Ein statisches Magnetfeld kann NIEMALS kinetische Energie zuführen.' },
            { text: 'Das starke B-Feld beschleunigt die Protonen auf fast Lichtgeschwindigkeit.', ok: false, fb: 'Goldene Regel: F_L steht immer senkrecht auf v ⇒ W = F·s·cos(90°) = 0! Ein B-Feld ändert nie das Tempo!' },
            { text: 'Beide Felder beschleunigen die Protonen gleich stark.', ok: false, fb: 'Nur das E-Feld leistet Beschleunigungsarbeit; das B-Feld lenkt rein quer ab.' }
          ]
        },
        {
          q: 'Schritt 2 (Spurensuche): Nach jedem Durchgang durch den E-Feld-Spalt sind die Protonen schneller (v↑). Warum wird ihre Bahn im Magnetfeld eine nach außen wachsende SPIRALE?',
          options: [
            { text: 'Wegen r = m·v / (q·B): Bei gleichem B wächst der Kreisradius r direkt proportional mit der Geschwindigkeit v!', ok: true, fb: 'Genau! Du musstest nichts über Zyklotrons auswendig wissen — r = m·v/(q·B) aus dem Tafelwerk erklärt das ganze Gerät sofort!' },
            { text: 'Weil das Magnetfeld außen schwächer ist.', ok: false, fb: 'Selbst im perfekt homogenen B-Feld steigt r mit v!' }
          ]
        },
        {
          q: 'Schritt 3 (Umlaufzeit-Überraschung!): Die Umlaufzeit für einen Vollkreis ist T = 2π·r / v. Setze r = m·v/(q·B) ein — hängt T überhaupt von der Geschwindigkeit v ab?',
          options: [
            { text: 'NEIN! v kürzt sich weg (T = 2π·m / (q·B)) — schnelle Protonen laufen einen größeren Kreis genau in derselben Zeit!', ok: true, fb: 'Riesiges Aha-Erlebnis! Genau deshalb kann man den Spalt mit einer einzigen festen Wechselspannungs-Frequenz betreiben (Zyklotronfrequenz)!' },
            { text: 'Ja, schnellere Protonen brauchen viel kürzer pro Runde.', ok: false, fb: 'Probiere es kurz: 2π · (m·v/(q·B)) / v ⇒ v oben und unten kürzen sich perfekt weg!' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-q2-ind',
    pill: 'Q2 · Kapitel 4',
    pillClass: 'blue',
    title: 'Elektromagnetische Induktion, Generator & Transformator',
    aha: 'Spannung entsteht nicht durch ein starkes Magnetfeld, sondern allein durch die ÄNDERUNG des magnetischen Flusses Φ! Und nach der Lenzschen Regel wehrt sich jedes System gegen diese Änderung — das ist pure Energieerhaltung.',
    intuitions: [
      { icon: '📉', title: 'U_ind = negative Steigung von Φ(t)', text: 'Fluss konstant ⇒ U_ind = 0 V! Fluss am steilsten (bei Φ = 0) ⇒ maximale Spannung!' },
      { icon: '🛡️', title: 'Lenzsche Regel = Energieerhaltung', text: 'Induktionsströme bremsen ihre Ursache — sonst könnte man Energie aus dem Nichts erzeugen.' },
      { icon: '🔌', title: 'Trafo = nur Wechselstrom + Eisen', text: 'Gleichstrom hat dΦ/dt = 0 (Trafo tot!). Geblechter Eisenkern bündelt Φ und stoppt Wirbelströme.' }
    ],
    cinemaId: 'cinema-ind',
    labId: 'lab-ind',
    causeFlow: {
      title: 'Kausalkette: Warum der Transformator nur mit Wechselspannung arbeitet',
      normalLabel: 'Wechselspannung (~ AC) an Primärspule',
      altLabel: 'Was wäre wenn? Gleichspannung (⎓ DC) angeschlossen!',
      normal: [
        { k: '1 · Primärstrom', t: 'I_p(t) wechselt ständig', d: 'Sinusförmiger Wechselstrom ändert dauernd Betrag und Richtung.' },
        { k: '2 · Eisenkern', t: 'Pulsierender Fluss Φ(t)', d: 'Der ferromagnetische Kern führt das Wechselfeld zur Sekundärspule.' },
        { k: '3 · Induktion', t: 'dΦ/dt ≠ 0 dauerhaft!', d: 'In jeder Windung von N_s wird ständig Spannung induziert.' },
        { k: '4 · Ergebnis', t: 'U_s = U_p · (N_s / N_p)', d: 'Spannung lässt sich hoch- oder runtertransformieren (bei P_p = P_s)!' }
      ],
      alt: [
        { k: '1 · Primärstrom', t: 'I_p = konstant (nach Einschalten)', d: 'Aus einer Batterie fließt ein völlig gleichmäßiger Strom.' },
        { k: '2 · Eisenkern', t: 'Starres Magnetfeld Φ = const', d: 'Es gibt zwar ein Magnetfeld, aber es ändert sich nicht mehr.' },
        { k: '3 · Induktion', t: 'dΦ/dt = 0!', d: 'Ohne Flussänderung existiert keine Induktionsspannung.' },
        { k: '4 · Ergebnis', t: 'U_s = 0 V (Lampe AUS!)', d: 'Nur im winzigen Einschalt- und Ausschaltmoment zuckt die Spannung kurz!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #4',
      title: 'Neues Problem: Induktionskochfeld & ICE-Wirbelstrombremse',
      scenario: 'Auf einem Induktionsherd bleibt die Glasplatte kühl, aber ein Eisentopf wird in Sekunden kochend heiß — ein Alutopf oder Keramiktopf hingegen kaum. Und im ICE bremst eine Metallscheibe zwischen Magneten komplett berührungslos.',
      steps: [
        {
          q: 'Schritt 1 (Induktionsherd): Unter der Glasplatte liegt eine Spule. Welche Art von Strom muss zwingend durch diese Spule fließen, damit im Topfboden Wärme entsteht?',
          options: [
            { text: 'Hochfrequenter Wechselstrom — nur ein sich schnell änderndes Magnetfeld (großes dΦ/dt) induziert starke Wirbelströme im Topfboden!', ok: true, fb: 'Perfekt übertragen! Genau wie beim Trafo passiert bei Gleichstrom gar nichts — und je höher die Frequenz, desto größer dΦ/dt!' },
            { text: 'Starker Gleichstrom aus einer Autobatterie.', ok: false, fb: 'Gleichstrom liefert dΦ/dt = 0 ⇒ keine Induktion im Topf!' },
            { text: 'Gar kein Strom, ein Dauermagnet reicht aus.', ok: false, fb: 'Ein ruhender Dauermagnet ändert den Fluss nicht!' }
          ]
        },
        {
          q: 'Schritt 2 (ICE-Wirbelstrombremse): Die Metallscheibe rotiert im Magnetfeld und wird abgebremst. Was passiert mit der Bremswirkung, wenn der Zug fast zum Stillstand kommt (v → 0)?',
          options: [
            { text: 'Die Bremskraft geht gegen NULL (weil dΦ/dt ~ v gegen 0 geht) — deshalb braucht der Zug für das letzte Stück und zum Halten immer noch eine mechanische Bremse!', ok: true, fb: 'Mega-Klausur-Einblick! Weil Induktion von der Geschwindigkeit abhängt, kann eine Wirbelstrombremse sanft bremsen, aber nie im Stand festhalten!' },
            { text: 'Die Bremskraft wird im Stand unendlich groß.', ok: false, fb: 'Im Stand bewegt sich nichts mehr ⇒ keine Flussänderung ⇒ keine Wirbelströme ⇒ keine Kraft!' }
          ]
        },
        {
          q: 'Schritt 3 (Gegenmaßnahme im Trafo): Beim Kochfeld will man Wirbelströme (Hitze!), im Transformator-Eisenkern will man sie VERHINDERN. Wie baut man den Trafo-Kern deshalb?',
          options: [
            { text: 'Aus vielen dünnen, voneinander isolierten Eisenblechen (geblechter Kern), damit sich keine großen Stromwirbel schließen können.', ok: true, fb: 'Genau! Dasselbe Prinzip in zwei völlig verschiedenen Anwendungen komplett durchschaut.' },
            { text: 'Aus massivem Kupfer.', ok: false, fb: 'Kupfer ist nicht ferromagnetisch und leitet Wirbelströme sogar extrem gut!' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-q2-lc',
    pill: 'Q2 · Kapitel 5',
    pillClass: 'amber',
    title: 'Schwingungen, LC-Schwingkreis & S-Bahn-Sensortaster',
    aha: 'Ein LC-Schwingkreis ist exakt das elektrische Gegenstück zum Fadenpendel: Energie pendelt zwischen Kondensator (wie Höhe/E_pot) und Spule (wie Tempo/E_kin) — und jede kleine Änderung an C oder L verschiebt die Resonanzfrequenz f₀!',
    intuitions: [
      { icon: '🔄', title: 'Warum er überschwingt', text: 'Bei t = T/4 ist der Kondensator leer — aber die Selbstinduktion der Spule treibt den Strom weiter und lädt ihn umgekehrt auf!' },
      { icon: '🎯', title: 'Resonanz = maximaler Strom', text: 'Stimmt Erregerfrequenz f_E exakt mit f₀ = 1/(2π√(LC)) überein, schaukelt sich der Strom maximal auf.' },
      { icon: '👆', title: 'Sensor-Prinzip (Abi B)', text: 'Äußerer Einfluss ändert C (Finger) oder L (Metall) ⇒ f₀ wandert weg von f_E ⇒ Strom bricht ein ⇒ Signal!' }
    ],
    cinemaId: 'cinema-lc',
    labId: 'lab-lc',
    causeFlow: {
      title: 'Kausalkette: Berliner S-Bahn-Taster (Abi 2020 B) — 5 BE auf einen Blick!',
      normalLabel: '👆 Finger nähert sich dem Taster',
      altLabel: 'Was wäre wenn? Metalldetektor (Spule nähert sich Alu)!',
      normal: [
        { k: '1 · Dielektrikum', t: 'Wasser (ε_r ≈ 80) im Streufeld', d: 'Der Finger besteht überwiegend aus Wasser und tritt ins E-Feld des Tasters ein.' },
        { k: '2 · Bauteil', t: 'Kapazität C steigt', d: 'Wegen C = ε₀·ε_r·A/d wird der Kondensator deutlich größer.' },
        { k: '3 · Frequenz', t: 'Eigenfrequenz f₀ sinkt', d: 'In f₀ = 1/(2π√(LC)) wird der Nenner größer ⇒ Resonanzpeak rutscht nach links!' },
        { k: '4 · Schalter', t: 'Strom fällt ab ⇒ Tür AUF!', d: 'Da die feste Erregerfrequenz f_E ≠ f₀ ist, geht die Resonanz verloren ⇒ Schaltimpuls!' }
      ],
      alt: [
        { k: '1 · Wirbelströme', t: 'Gegenfeld im Aluminium', d: 'Das Spulen-Wechselfeld induziert Wirbelströme im Metallstück (Lenz).' },
        { k: '2 · Bauteil', t: 'Induktivität L sinkt (ΔL < 0)', d: 'Das geschwächte Gesamtfeld verkleinert effektiv die Induktivität L.' },
        { k: '3 · Frequenz', t: 'Eigenfrequenz f₀ STEIGT!', d: 'Kleineres L im Nenner von 1/(2π√(LC)) ⇒ f₀ verschiebt sich nach oben!' },
        { k: '4 · Alarm', t: 'Tonhöhe / Strom ändert sich ⇒ PIEP!', d: 'Die Elektronik misst die Frequenzverschiebung (Verstimmung ΔL/L) und schlägt Alarm!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #5',
      title: 'Neues Problem: Induktionsschleife an einer Verkehrsampel',
      scenario: 'Im Asphalt vor einer Ampel liegt eine große Drahtspule (Induktivität L), die Teil eines Schwingkreises ist. Fährt ein Auto (viel Eisen!) über die Schleife, erkennt die Ampel das Auto und schaltet auf Grün.',
      steps: [
        {
          q: 'Schritt 1 (Bauteil-Effekt): Ein Auto mit viel ferromagnetischem Eisen fährt über die Spule im Boden. Was ändert sich im Schwingkreis?',
          options: [
            { text: 'Die Permeabilität μ_r steigt ⇒ die Induktivität L = μ₀·μ_r·N²·A/l der Bodenspule steigt deutlich an!', ok: true, fb: 'Super! Ferromagnetisches Eisen verstärkt das Magnetfeld (μ_r ≫ 1) ⇒ L steigt. (Bei reinem Aluminium hingegen dominieren Wirbelströme ⇒ L sinkt leicht!)' },
            { text: 'Die Kapazität C der Straße verdoppelt sich.', ok: false, fb: 'Eine Induktionsschleife ist eine Spule (L), kein Plattenkondensator!' },
            { text: 'Die Lichtgeschwindigkeit c wird langsamer.', ok: false, fb: 'Es geht um das Magnetfeld der Spule im Boden (L).' }
          ]
        },
        {
          q: 'Schritt 2 (Tafelwerk-Anwendung): Wenn L steigt, was passiert laut Thomsonscher Gleichung f₀ = 1/(2π·√(L·C)) mit der Eigenfrequenz f₀?',
          options: [
            { text: 'f₀ SINKT (weil L im Nenner unter der Wurzel steht) ⇒ die Ampel-Elektronik registriert den Frequenzabfall und gibt Grün!', ok: true, fb: 'Genau! Du siehst: S-Bahn-Taster (C ändert sich), Metalldetektor (L sinkt), Verkehrsampel (L steigt) — ALLES ist ein und dasselbe System!' },
            { text: 'f₀ steigt proportional zu L.', ok: false, fb: 'Schau in den Nenner von f₀ = 1/(2π·√(L·C)): Größerer Nenner = kleinere Frequenz!' }
          ]
        },
        {
          q: 'Schritt 3 (Energie-Sicht): Im ungedämpften Schwingkreis halbiert man die maximale Spannung U_max. Was passiert mit der maximalen Stromstärke I_max?',
          options: [
            { text: 'I_max halbiert sich ebenfalls — denn aus ½·C·U_max² = ½·L·I_max² folgt I_max = U_max · √(C/L) (direkt proportional!).', ok: true, fb: 'Perfekt! Die Energie sinkt auf ein Viertel (¼), also sinken sowohl U_max als auch I_max auf die Hälfte.' },
            { text: 'I_max verdoppelt sich.', ok: false, fb: 'Weniger Startenergie im Kondensator bedeutet auch weniger maximale magnetische Energie in der Spule!' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-q2-lin',
    pill: 'Q1 & Q2 · Kapitel 6',
    pillClass: 'amber',
    title: 'Messreihen, Linearisierung & Klausur-Auswertung',
    aha: 'Fast jede experimentelle Klausuraufgabe hat denselben genialen Trick: Forme die theoretische Formel so um, dass sie aussieht wie y = m · x! Dann prüfst du das Gesetz mit dem Lineal — und liest die gesuchte Konstante direkt aus der Steigung ab.',
    intuitions: [
      { icon: '📏', title: 'Warum linearisieren?', text: 'An einer krummen Kurve sieht niemand, ob es 1/x oder 1/x² ist — an einer Geraden sofort!' },
      { icon: '📐', title: 'Steigung = Konstante', text: 'Aus y = [Konstante] · x folgt: Steigungsdreieck Δy/Δx liefert die gesuchte Größe aus allen Punkten!' },
      { icon: '⚠️', title: 'SI-Einheiten-Falle!', text: 'Beim Quadrieren werden aus kHz plötzlich 10⁶ Hz² und aus cm² plötzlich 10⁻⁴ m² — immer vorher in SI umrechnen!' }
    ],
    cinemaId: null,
    labId: 'lab-lin',
    causeFlow: {
      title: '3-Schritt-Rezept für JEDE unbekannte Formel in der Klausur',
      normalLabel: 'Beispiel: Fadenpendel T = 2π·√(l/g) → g bestimmen',
      altLabel: 'Was wäre wenn? Schwingkreis T = 2π·√(L·C) → L bestimmen!',
      normal: [
        { k: '1 · Wurzel weg', t: 'Beide Seiten quadrieren', d: 'Aus T = 2π·√(l/g) wird T² = (4π² / g) · l.' },
        { k: '2 · Achsen wählen', t: 'y = T² über x = l', d: 'Sieht exakt aus wie y = m · x (Ursprungsgerade)!' },
        { k: '3 · Steigung', t: 'm = Δ(T²) / Δl messen', d: 'Großes Steigungsdreieck direkt an der Ausgleichsgeraden ablesen.' },
        { k: '4 · Konstante', t: 'g = 4π² / m berechnen', d: 'Fertig — aus der Steigung fällt direkt g = 9,81 m/s² heraus!' }
      ],
      alt: [
        { k: '1 · Wurzel weg', t: 'Beide Seiten quadrieren', d: 'Aus T = 2π·√(L·C) wird T² = (4π² · L) · C.' },
        { k: '2 · Achsen wählen', t: 'y = T² über x = C', d: 'Wieder eine perfekte Ursprungsgerade y = m · x!' },
        { k: '3 · Steigung', t: 'm = Δ(T²) / ΔC messen', d: 'Einheit prüfen: s² / F (= Henry · s²/s² = H)!' },
        { k: '4 · Konstante', t: 'L = m / (4π²) berechnen', d: 'Präziser als jede Einzelmessung, weil zufällige Fehler sich mitteln!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #6',
      title: 'Neues Problem: Eine völlig unbekannte Formel in der Klausur linearisieren!',
      scenario: 'Stell dir vor, in deiner Klausur steht eine Formel, die du noch NIE gesehen hast: Die Ausströmgeschwindigkeit eines Tanks ist v = √(2·g·h), und du misst v für verschiedene Füllhöhen h. Du sollst g grafisch bestimmen!',
      steps: [
        {
          q: 'Schritt 1 (Umformen): Wie wirst du die Wurzel in v = √(2·g·h) los, um eine lineare Gleichung y = m · x zu erhalten?',
          options: [
            { text: 'Beide Seiten quadrieren ⇒ v² = (2·g) · h! Jetzt ist y = v² und x = h.', ok: true, fb: 'Kinderleicht, oder?! Genau derselbe 1-Sekunden-Trick funktioniert bei Fadenpendel, Federpendel, Elektronenkanone und Schwingkreis!' },
            { text: 'Beide Seiten logarithmieren.', ok: false, fb: 'Logarithmieren (ln) nutzt man bei e-Funktionen wie U(t) = U₀·e^(−t/RC). Bei Wurzeln reicht Quadrieren!' },
            { text: 'Einfach v direkt über h auftragen.', ok: false, fb: 'v über h ergibt eine gekrümmte Wurzelfunktion, keine Gerade!' }
          ]
        },
        {
          q: 'Schritt 2 (Steigung deuten): Deine Ausgleichsgerade (v² über h) hat die Steigung m = 19,6 m/s². Wie berechnest du daraus g?',
          options: [
            { text: 'Aus v² = (2·g) · h ist die Steigung m = 2·g ⇒ g = m / 2 = 9,8 m/s²!', ok: true, fb: 'Glasklar! Alles was vor dem x (= h) steht, ist die Steigung m!' },
            { text: 'g = 2 · m = 39,2 m/s².', ok: false, fb: 'Vergleiche y = m·x mit v² = (2g)·h: m ist gleich 2·g, also musst du durch 2 teilen!' }
          ]
        },
        {
          q: 'Schritt 3 (Fehlerdiskussion): Die gemessene Gerade schneidet die y-Achse nicht genau bei 0, sondern leicht darüber (Offset). Was verrät dir das?',
          options: [
            { text: 'Einen SYSTEMATISCHEN Messfehler (z. B. Nullpunkt-Versatz bei der Höhenmessung oder Messgerät nicht tariert)!', ok: true, fb: 'Perfekt! Zufällige Fehler streuen die Punkte um die Gerade herum; ein konstanter Versatz ist fast immer ein systematischer Fehler.' },
            { text: 'Dass das physikalische Gesetz komplett falsch ist.', ok: false, fb: 'Wenn die Punkte trotzdem sauber auf einer Geraden liegen, stimmt das Gesetz — meist liegt nur ein Nullpunkt-Offset vor!' }
          ]
        }
      ]
    }
  }
];
