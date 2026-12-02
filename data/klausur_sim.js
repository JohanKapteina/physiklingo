window.PHYSIK_KLAUSUR = {
  durationMinutes: 300,
  requiredCount: 2,
  tasks: [
    {
      id: 'exam_A',
      code: 'Aufgabenstellung A (Q1 · Gravitation)',
      title: 'Entdeckung von Exoplaneten — Kepler-90 & PLATO',
      subtitle: 'Original-Format Berlin LK 2020: Gravitationsfeld, Transitmethode, 3. Kepler & Lagrange-Punkt L₂',
      totalBE: 50,
      topics: ['Q1: Gravitation', '3. Kepler', 'Transitmethode', 'Lagrange-Punkt PLATO'],
      materials: [
        {
          title: 'Material 1: Planetensystem Kepler-90 (Transitmethode)',
          body: 'Der Stern Kepler-90 hat einen Radius r<sub>Stern</sub> = 835 000 km. Beim Transit des Exoplaneten Kepler-90h sinkt die relative Strahlungsintensität S/S₀ von 1,0000 auf 0,9925 (also ΔS/S₀ = 0,0075). Es gilt ΔS/S₀ = r<sub>Planet</sub>² / r<sub>Stern</sub>². Planetendaten: Kepler-90d (r = 48,0·10⁶ km, T = 60,0 d, v = 58,2 km/s), Kepler-90f (r = 72,0·10⁶ km, T = 120,9 d).'
        },
        {
          title: 'Material 2: Weltraumteleskop PLATO am Lagrange-Punkt L₂',
          body: 'PLATO (Masse m = 2150 kg) umkreist die Sonne im Punkt L₂ genau hinter der Erde auf der Verbindungsgeraden Sonne–Erde. Abstand Erde–L₂: 1,5·10⁶ km; mittlerer Abstand Sonne–Erde: 149,6·10⁶ km (also Sonne–L₂ = 151,1·10⁶ km). Massen: M<sub>Sonne</sub> = 1,99·10³⁰ kg, M<sub>Erde</sub> = 5,97·10²⁴ kg.'
        }
      ],
      subtasks: [
        {
          id: 'exA_1',
          num: '1.',
          be: 8,
          prompt: 'Erkläre anschaulich (Systemverständnis!), warum der Abstand zwischen dem Weltraumteleskop Kepler (Bahnradius 150,1 Mio. km) und der Erde (149,6 Mio. km) im Laufe der Jahre immer weiter anwuchs.',
          solution: 'Da Kepler auf einer etwas größeren Umlaufbahn um die Sonne läuft (r<sub>Kepler</sub> > r<sub>Erde</sub>), ist nach dem 3. Keplerschen Gesetz seine Umlaufzeit T größer bzw. nach v = √(GM/r) ~ 1/√r seine Bahngeschwindigkeit kleiner als die der Erde. Deshalb „überholt“ die Erde das Teleskop langsam und der Abstand wächst stetig an.'
        },
        {
          id: 'exA_2',
          num: '2.',
          be: 10,
          prompt: 'Begründe den Verlauf der Helligkeitskurve (Transitmethode) und bestätige durch Rechnung den Radius r<sub>Planet</sub> von Kepler-90h (in km) sowie die Bahngeschwindigkeit v von Kepler-90f (in km/s).',
          numericCheck: { label: 'Bahngeschwindigkeit Kepler-90f', unit: 'km/s', answer: 43.3, tolerance: 1.0 },
          solution: '1) Transit: Wenn der Planet vor den Stern wandert, verdeckt er die Kreisfläche π·r<sub>P</sub>² der Sternscheibe π·r<sub>S</sub>² ⇒ konstantes Minimum während des vollen Durchgangs.<br>2) r<sub>Planet</sub> = 835 000 km · √0,0075 ≈ 72 313 km.<br>3) Kepler-90f: T = 120,9 · 86 400 s = 1,0446·10⁷ s ⇒ v = 2π · 72,0·10⁶ km / (1,0446·10⁷ s) ≈ 43,3 km/s.'
        },
        {
          id: 'exA_3',
          num: '3.',
          be: 10,
          prompt: 'Zeige durch Herleitung aus dem 3. Keplerschen Gesetz (oder F<sub>G</sub> = F<sub>R</sub>), dass auf Kreisbahnen v ~ 1/√r gilt, und berechne die Masse M des Sterns Kepler-90 aus Kepler-90d (r = 4,80·10¹⁰ m, T = 5,184·10⁶ s) in 10³⁰ kg.',
          numericCheck: { label: 'Sternmasse M (Kepler-90)', unit: '· 10³⁰ kg', answer: 2.43, tolerance: 0.12 },
          solution: '1) Aus F<sub>G</sub> = F<sub>R</sub> folgt G·M·m/r² = m·v²/r ⇒ v = √(G·M / r) ~ 1/√r.<br>2) Masse: M = 4π²·r³ / (G·T²) = 4π² · (4,80·10¹⁰ m)³ / (6,674·10⁻¹¹ · (5,184·10⁶ s)²) ≈ 2,43 · 10³⁰ kg (ca. 1,22 Sonnenmassen).'
        },
        {
          id: 'exA_4',
          num: '4.',
          be: 12,
          prompt: 'Berechne für das Weltraumteleskop PLATO im Punkt L₂ die Gravitationskraft der Sonne F<sub>Sonne</sub> und die der Erde F<sub>Erde</sub> (in N) und gib die gesamte nach innen wirkende Kraft F<sub>ges</sub> in N an.',
          numericCheck: { label: 'Gesamtkraft F_ges auf PLATO', unit: 'N', answer: 12.88, tolerance: 0.25 },
          solution: 'Beide Kräfte zeigen vom Punkt L₂ Richtung Sonne (addieren sich!):<br>• F<sub>Sonne</sub> = G·M<sub>S</sub>·m / r<sub>S-L</sub>² = 6,674·10⁻¹¹ · 1,99·10³⁰ · 2150 / (1,511·10¹¹)² ≈ 12,50 N.<br>• F<sub>Erde</sub> = G·M<sub>E</sub>·m / r<sub>E-L</sub>² = 6,674·10⁻¹¹ · 5,97·10²⁴ · 2150 / (1,5·10⁹)² ≈ 0,381 N.<br>• F<sub>ges</sub> = 12,50 N + 0,38 N = 12,88 N!'
        },
        {
          id: 'exA_5',
          num: '5.',
          be: 10,
          prompt: 'Erkläre mithilfe von Aufgabe 4, warum PLATO trotz größerem Sonnenabstand genau dieselbe Umlaufzeit (365 Tage) wie die Erde hat und immer im Erdschatten bleibt!',
          solution: 'Normalerweise würde ein Körper weiter außen (151,1 Mio. km) langsamer laufen und länger als 1 Jahr brauchen. Weil aber die Gravitationskraft der Erde (+0,38 N) zusätzlich in dieselbe Richtung wie die Sonne zieht, wird die Radialkraft F<sub>R</sub> = F<sub>Sonne</sub> + F<sub>Erde</sub> = 12,88 N genau so stark erhöht, dass T = 2π·√(m·r<sub>S-L</sub> / F<sub>ges</sub>) ≈ 365 Tage beträgt!'
        }
      ]
    },
    {
      id: 'exam_B',
      code: 'Aufgabenstellung B (Q2 · Induktion & Schwingkreis)',
      title: 'Kapazitiver S-Bahn-Sensortaster & Induktion',
      subtitle: 'Original-Format Berlin LK 2020: Kondensator, LC-Schwingkreis, Resonanz, Induktionsspule & Trafo',
      totalBE: 50,
      topics: ['Q2: Schwingkreis', 'Thomson-Gleichung', 'Resonanz', 'Induktion & Trafo'],
      materials: [
        {
          title: 'Material 1: Kapazitiver Sensortaster der Berliner S-Bahn',
          body: 'Der Öffnungstaster enthält einen Plattenkondensator, dessen E-Feld in den Raum vor dem Taster reicht. Nähert sich ein Finger (überwiegend Wasser, ε<sub>r</sub> ≈ 80), ändert sich die Kapazität C. Der Kondensator bildet mit einer Spule (L = 35 mH) einen Schwingkreis, der von einer Erregerspule bei seiner Resonanzfrequenz f₀ angeregt wird. Im Grundzustand gilt C = 1,0 µF.'
        },
        {
          title: 'Material 2: Induktion in Feldspule & Transformator',
          body: 'In einer langen Feldspule (N₁ = 16 000, l₁ = 50 cm) befindet sich eine Induktionsspule (N₂ = 1000, A₂ = 28 cm²). Der Strom I₁ in der Feldspule wird in Δt = 2,5 s linear um ΔI₁ = 100 mA geändert. Zudem wird ein Transformator mit N<sub>p</sub> = 500, N<sub>s</sub> = 1000 an U<sub>p</sub> = 24 V Wechselspannung betrieben.'
        }
      ],
      subtasks: [
        {
          id: 'exB_1',
          num: '1.',
          be: 10,
          prompt: 'Nenne zwei konstruktive Möglichkeiten, die Kapazität C eines Plattenkondensators zu vergrößern, und erläutere detailliert die Änderung von C bei Annäherung eines Fingers an den Sensortaster.',
          solution: '1) Aus C = ε₀·ε<sub>r</sub>·A / d: Plattenfläche A vergrößern, Plattenabstand d verkleinern oder Dielektrikum mit größerem ε<sub>r</sub> einbringen.<br>2) Finger (Wasser, ε<sub>r</sub> ≈ 80 ≫ ε<sub>r,Luft</sub> ≈ 1) taucht ins Streufeld des Kondensators ein ⇒ Polarisation der Wassermoleküle ermöglicht deutlich mehr Ladung bei gleicher Spannung ⇒ C steigt stark an.'
        },
        {
          id: 'exB_2',
          num: '2.',
          be: 10,
          prompt: 'Erläutere die Energieumwandlung und Strom-/Spannungsverläufe in einem ungedämpften Schwingkreis für eine HALBE Periode (Start: voll geladener Kondensator) und begründe, warum ein realer Schwingkreis ständige Energiezufuhr benötigt.',
          solution: '1) t = 0: E<sub>el</sub> maximal, U = U<sub>max</sub>, I = 0. Kondensator entlädt sich durch Spule; Selbstinduktion bremst Stromanstieg.<br>2) t = T/4: U = 0, I = I<sub>max</sub>, 100 % E<sub>mag</sub> im Spulenfeld.<br>3) T/4 bis T/2: Magnetfeld bricht zusammen ⇒ Selbstinduktion treibt Strom in gleicher Richtung weiter und lädt Kondensator umgepolt auf.<br>4) t = T/2: U = −U<sub>max</sub>, I = 0, 100 % E<sub>el</sub>.<br>5) Realer Kreis: Ohmscher Widerstand R wandelt Energie in Wärme um ⇒ Dämpfung ⇒ externe Erregung nötig.'
        },
        {
          id: 'exB_3',
          num: '3.',
          be: 10,
          prompt: 'Leite die Thomsonsche Schwingungsgleichung über X<sub>L</sub> = X<sub>C</sub> her, berechne f₀ (in Hz) für C = 1,0 µF und L = 35 mH, und zeige, auf welchen Wert f₀ sinkt, wenn C verdoppelt wird.',
          numericCheck: { label: 'Eigenfrequenz f₀ (bei 1,0 µF)', unit: 'Hz', answer: 851, tolerance: 12 },
          solution: '1) Herleitung: X<sub>L</sub> = X<sub>C</sub> ⇒ 2π·f₀·L = 1/(2π·f₀·C) ⇒ f₀² = 1/(4π²·L·C) ⇒ f₀ = 1/(2π·√(L·C)).<br>2) f₀ = 1/(2π·√(0,035 H · 1,0·10⁻⁶ F)) ≈ 850,7 Hz ≈ 851 Hz.<br>3) Verdopplung von C auf 2,0 µF: f<sub>neu</sub> = f₀ / √2 ≈ 601,5 Hz (≈ 600 Hz).'
        },
        {
          id: 'exB_4',
          num: '4.',
          be: 10,
          prompt: 'Erkläre die vollständige physikalische Wirkungskette, warum bei Annäherung eines Fingers an den Taster die Stromstärke im Erregerkreis abnimmt und den Schaltvorgang auslöst.',
          solution: 'Finger (ε<sub>r</sub> ≈ 80) nähert sich ⇒ Kapazität C steigt ⇒ Eigenfrequenz f₀ = 1/(2π√(LC)) sinkt ⇒ Erregerfrequenz f<sub>E</sub> entspricht nicht mehr f₀ (Verlust der Resonanz) ⇒ Stromstärke im Schwing- und Erregerkreis sinkt stark ab ⇒ Elektronik erkennt Stromabfall und öffnet die S-Bahn-Tür!'
        },
        {
          id: 'exB_5',
          num: '5.',
          be: 10,
          prompt: 'Berechne für Material 2 die theoretische Induktionsspannung |U<sub>ind</sub>| (in mV) in der Induktionsspule und begründe, warum der Transformator (N<sub>p</sub>=500, N<sub>s</sub>=1000) nur mit Wechselspannung und geblechtem Eisenkern effizient arbeitet.',
          numericCheck: { label: 'Induktionsspannung |U_ind|', unit: 'mV', answer: 4.51, tolerance: 0.15 },
          solution: '1) |U<sub>ind</sub>| = (μ₀·N₁·N₂·A₂·ΔI₁) / (l₁·Δt) = (1,257·10⁻⁶ · 16000 · 1000 · 0,0028 · 0,1) / (0,5 · 2,5) = 4,51 mV.<br>2) Trafo: Benötigt zeitlich veränderliches Magnetfeld (dΦ/dt ≠ 0 ⇒ Wechselstrom; bei Gleichstrom ist U<sub>ind</sub> = 0). Geblechter Eisenkern bündelt Φ (μ<sub>r</sub> ≫ 1) und unterdrückt Wirbelströme! Sekundärspannung: U<sub>s</sub> = 24 V · (1000/500) = 48 V.'
        }
      ]
    },
    {
      id: 'exam_C',
      code: 'Aufgabenstellung C (Q1 · Teilchen in Feldern)',
      title: 'Massenspektrometer, Fadenstrahlrohr & RC-Auswertung',
      subtitle: 'Original-Format Berlin LK 2020: Parabelbahn im E-Feld, Kreisbahn im B-Feld, Argon-Isotope & e/m',
      totalBE: 50,
      topics: ['Q1: E-Feld Parabel', 'B-Feld Kreisbahn', 'Massenspektrometer', 'Fadenstrahlrohr'],
      materials: [
        {
          title: 'Material 1: Massenspektrometer für Argon-Isotope',
          body: 'Ein Strahl aus einfach positiv geladenen Argon-Ionen (Isotope Argon-38 und Argon-40, jeweils schnell und langsam; Masse Argon-40: m = 6,64·10⁻²⁶ kg, q = 1,602·10⁻¹⁹ C) durchläuft zuerst ein homogenes elektrisches Querfeld (E = 1,55 kV/m, Plattenlänge s = 0,248 m) und anschließend ein homogenes Magnetfeld (B = 0,525 T), bevor die Ionen auf eine Detektorplatte treffen.'
        },
        {
          title: 'Material 2: Fadenstrahlrohr & Kondensatorentladung',
          body: 'Im Fadenstrahlrohr werden Elektronen mit U<sub>B</sub> = 250 V beschleunigt und im homogenen Magnetfeld B = 1,0 mT auf eine Kreisbahn mit Radius r = 5,5 cm gelenkt. In einem zweiten Experiment entlädt sich ein Kondensator über R = 5,0 kΩ; die linearisierte Auswertung ln(U(t)) über t ergibt eine Gerade mit der Steigung m = −1,6 s⁻¹.'
        }
      ],
      subtasks: [
        {
          id: 'exC_1',
          num: '1.',
          be: 10,
          prompt: 'Begründe, warum die Bahnkurve der Ionen im elektrischen Querfeld parabelförmig ist, und berechne die Ablenkung y (in cm) für ein Argon-40-Ion mit Eintrittsgeschwindigkeit v = 2,00·10⁵ m/s.',
          numericCheck: { label: 'Ablenkung y im E-Feld', unit: 'cm', answer: 0.287, tolerance: 0.02 },
          solution: '1) In x-Richtung wirkt keine Kraft ⇒ gleichförmige Bewegung x = v·t (t = s/v). In y-Richtung wirkt die konstante elektrische Kraft F<sub>el</sub> = q·E ⇒ gleichmäßig beschleunigt y = ½·a·t² = (q·E/(2m))·(x/v)² ~ x² ⇒ Parabel.<br>2) t = 0,248 m / (2,00·10⁵ m/s) = 1,24·10⁻⁶ s ⇒ y = (1,602·10⁻¹⁹ · 1550 · (1,24·10⁻⁶)²) / (2 · 6,64·10⁻²⁶) = 2,87·10⁻³ m = 0,287 cm.'
        },
        {
          id: 'exC_2',
          num: '2.',
          be: 10,
          prompt: 'Begründe, warum die Bahnkurve im Magnetfeld ein Kreisbogen ist, leite r = m·v / (q·B) her und berechne die Geschwindigkeit v (in 10⁵ m/s) eines Argon-40-Ions mit Radius r = 0,18 m.',
          numericCheck: { label: 'Geschwindigkeit v im B-Feld', unit: '· 10⁵ m/s', answer: 2.28, tolerance: 0.08 },
          solution: '1) Die Lorentzkraft F<sub>L</sub> steht stets im 90°-Winkel zur Bewegungsrichtung v ⇒ sie ändert nicht den Betrag von v, sondern wirkt als konstante Radialkraft F<sub>R</sub> ⇒ Kreisbahn.<br>2) q·v·B = m·v²/r ⇒ r = m·v / (q·B).<br>3) v = q·B·r / m = (1,602·10⁻¹⁹ · 0,525 · 0,18) / (6,64·10⁻²⁶) ≈ 2,28 · 10⁵ m/s.'
        },
        {
          id: 'exC_3',
          num: '3.',
          be: 10,
          prompt: 'System-Analyse (Abi 2020 C Aufgabe 4): Vier Ionen fliegen durch das Massenspektrometer: schnelles/langsames Argon-38 und schnelles/langsames Argon-40. Begründe, welches Ion am wenigsten abgelenkt wird (äußerste Bahn) und welches am stärksten (innerste Bahn)!',
          solution: '• Am WENIGSTEN abgelenkt (äußerste Bahn 1): SCHNELLERES Argon-40! Große Masse m und hohes v ⇒ winzige Ablenkung y ~ 1/(m·v²) im E-Feld UND größter Kreisradius r = m·v/(q·B) im B-Feld.<br>• Am STÄRKSTEN abgelenkt (innerste Bahn 4): LANGSAMERES Argon-38! Kleine Masse m und kleines v ⇒ maximale E-Feld-Ablenkung UND kleinster Kreisradius.'
        },
        {
          id: 'exC_4',
          num: '4.',
          be: 10,
          prompt: 'Bestimme aus den Daten des Fadenstrahlrohrs (Material 2: U<sub>B</sub> = 250 V, B = 1,0 mT, r = 5,5 cm) die Elektronenmasse m<sub>e</sub> in 10⁻³¹ kg und beurteile, ob hier schon relativistisch gerechnet werden muss.',
          numericCheck: { label: 'Elektronenmasse m_e', unit: '· 10⁻³¹ kg', answer: 9.69, tolerance: 0.2 },
          solution: '1) Aus F<sub>L</sub> = F<sub>R</sub> und e·U<sub>B</sub> = ½m·v² folgt m<sub>e</sub> = e·B²·r² / (2·U<sub>B</sub>) = 1,602·10⁻¹⁹ · (10⁻³)² · (0,055)² / 500 ≈ 9,69·10⁻³¹ kg (ca. 6,4 % Abweichung vom Literaturwert 9,109·10⁻³¹ kg).<br>2) Relativität: v = √(2eU/m) ≈ 9,4·10⁶ m/s ≈ 3 % von c ⇒ nicht-relativistische Rechnung völlig ausreichend!'
        },
        {
          id: 'exC_5',
          num: '5.',
          be: 10,
          prompt: 'Linearisierung (Material 2): Begründe, warum die Steigung der ln(U(t))-Geraden m = −1/(R·C) beträgt, und berechne aus m = −1,6 s⁻¹ und R = 5,0 kΩ die Kapazität C des Kondensators in µF.',
          numericCheck: { label: 'Kapazität C', unit: 'µF', answer: 125, tolerance: 4 },
          solution: '1) Aus U(t) = U₀·e<sup>−t/(RC)</sup> folgt durch Logarithmieren ln(U(t)) = ln(U₀) − (1/(R·C))·t. Das hat die Geradenform y = b + m·t mit Steigung m = −1/(R·C).<br>2) C = −1 / (m · R) = 1 / (1,6 s⁻¹ · 5000 Ω) = 1,25·10⁻⁴ F = 125 µF!'
        }
      ]
    }
  ]
};
