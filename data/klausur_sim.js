window.PHYSIK_KLAUSUR = {
  durationMinutes: 300,
  requiredCount: 2,
  tasks: [
    {
      id: 'exam_A',
      code: 'Aufgabenstellung A (Q1 · Gravitation)',
      title: 'Entdeckung von Exoplaneten — Kepler-90 & PLATO',
      subtitle: 'Original-Format Berlin LK 2020: Gravitationsfeld, Transitmethode, 3. Kepler & Lagrange-Punkt $L_2$',
      totalBE: 50,
      topics: ['Q1: Gravitation', '3. Kepler', 'Transitmethode', 'Lagrange-Punkt PLATO'],
      materials: [
        {
          title: 'Material 1: Planetensystem Kepler-90 (Transitmethode)',
          body: 'Der Stern Kepler-90 hat einen Radius $r_{\\text{Stern}} = 835\\,000\\,\\text{km}$. Beim Transit des Exoplaneten Kepler-90h sinkt die relative Strahlungsintensität $\\frac{S}{S_0}$ von $1{,}0000$ auf $0{,}9925$ (also $\\frac{\\Delta S}{S_0} = 0{,}0075$). Es gilt $\\frac{\\Delta S}{S_0} = \\frac{r_{\\text{Planet}}^2}{r_{\\text{Stern}}^2}$. Planetendaten: Kepler-90d ($r = 48{,}0 \\cdot 10^6\\,\\text{km}$, $T = 60{,}0\\,\\text{d}$, $v = 58{,}2\\,\\frac{\\text{km}}{\\text{s}}$), Kepler-90f ($r = 72{,}0 \\cdot 10^6\\,\\text{km}$, $T = 120{,}9\\,\\text{d}$).'
        },
        {
          title: 'Material 2: Weltraumteleskop PLATO am Lagrange-Punkt $L_2$',
          body: 'PLATO (Masse $m = 2150\\,\\text{kg}$) umkreist die Sonne im Punkt $L_2$ genau hinter der Erde auf der Verbindungsgeraden Sonne–Erde. Abstand Erde–$L_2$: $1{,}5 \\cdot 10^6\\,\\text{km}$; mittlerer Abstand Sonne–Erde: $149{,}6 \\cdot 10^6\\,\\text{km}$ (also Sonne–$L_2 = 151{,}1 \\cdot 10^6\\,\\text{km}$). Massen: $M_{\\text{Sonne}} = 1{,}99 \\cdot 10^{30}\\,\\text{kg}$, $M_{\\text{Erde}} = 5{,}97 \\cdot 10^{24}\\,\\text{kg}$.'
        }
      ],
      subtasks: [
        {
          id: 'exA_1',
          num: '1.',
          be: 8,
          prompt: 'Erkläre anschaulich (Systemverständnis!), warum der Abstand zwischen dem Weltraumteleskop Kepler (Bahnradius $150{,}1\\,\\text{Mio. km}$) und der Erde ($149{,}6\\,\\text{Mio. km}$) im Laufe der Jahre immer weiter anwuchs.',
          solution: 'Da Kepler auf einer etwas größeren Umlaufbahn um die Sonne läuft ($r_{\\text{Kepler}} > r_{\\text{Erde}}$), ist nach dem 3. Keplerschen Gesetz seine Umlaufzeit $T$ größer bzw. nach $v = \\sqrt{\\frac{G \\cdot M}{r}} \\propto \\frac{1}{\\sqrt{r}}$ seine Bahngeschwindigkeit kleiner als die der Erde. Deshalb „überholt“ die Erde das Teleskop langsam und der Abstand wächst stetig an.'
        },
        {
          id: 'exA_2',
          num: '2.',
          be: 10,
          prompt: 'Begründe den Verlauf der Helligkeitskurve (Transitmethode) und bestätige durch Rechnung den Radius $r_{\\text{Planet}}$ von Kepler-90h (in $\\text{km}$) sowie die Bahngeschwindigkeit $v$ von Kepler-90f (in $\\frac{\\text{km}}{\\text{s}}$).',
          numericCheck: { label: 'Bahngeschwindigkeit Kepler-90f', unit: 'km/s', answer: 43.3, tolerance: 1.0 },
          solution: '1) Transit: Wenn der Planet vor den Stern wandert, verdeckt er die Kreisfläche $\\pi r_P^2$ der Sternscheibe $\\pi r_S^2 \\Rightarrow$ konstantes Minimum während des vollen Durchgangs.<br>2) $r_{\\text{Planet}} = r_{\\text{Stern}} \\cdot \\sqrt{\\frac{\\Delta S}{S_0}} = 835\\,000\\,\\text{km} \\cdot \\sqrt{0{,}0075} \\approx 72\\,313\\,\\text{km}$.<br>3) Kepler-90f: $T = 120{,}9 \\cdot 86\\,400\\,\\text{s} = 1{,}0446 \\cdot 10^7\\,\\text{s} \\Rightarrow v = \\frac{2\\pi \\cdot r}{T} = \\frac{2\\pi \\cdot 72{,}0 \\cdot 10^6\\,\\text{km}}{1{,}0446 \\cdot 10^7\\,\\text{s}} \\approx 43{,}3\\,\\frac{\\text{km}}{\\text{s}}$.'
        },
        {
          id: 'exA_3',
          num: '3.',
          be: 10,
          prompt: 'Zeige durch Herleitung aus dem 3. Keplerschen Gesetz (oder $F_G = F_R$), dass auf Kreisbahnen $v \\propto \\frac{1}{\\sqrt{r}}$ gilt, und berechne die Masse $M$ des Sterns Kepler-90 aus Kepler-90d ($r = 4{,}80 \\cdot 10^{10}\\,\\text{m}$, $T = 5{,}184 \\cdot 10^6\\,\\text{s}$) in $10^{30}\\,\\text{kg}$.',
          numericCheck: { label: 'Sternmasse M (Kepler-90)', unit: '· 10³⁰ kg', answer: 2.43, tolerance: 0.12 },
          solution: '1) Aus $F_G = F_R$ folgt $G \\cdot \\frac{M \\cdot m}{r^2} = m \\cdot \\frac{v^2}{r} \\Rightarrow v = \\sqrt{\\frac{G \\cdot M}{r}} \\propto \\frac{1}{\\sqrt{r}}$.<br>2) Masse: $M = \\frac{4\\pi^2 \\cdot r^3}{G \\cdot T^2} = \\frac{4\\pi^2 \\cdot (4{,}80 \\cdot 10^{10}\\,\\text{m})^3}{6{,}674 \\cdot 10^{-11} \\cdot (5{,}184 \\cdot 10^6\\,\\text{s})^2} \\approx 2{,}43 \\cdot 10^{30}\\,\\text{kg}$ (ca. $1{,}22$ Sonnenmassen).'
        },
        {
          id: 'exA_4',
          num: '4.',
          be: 12,
          prompt: 'Berechne für das Weltraumteleskop PLATO im Punkt $L_2$ die Gravitationskraft der Sonne $F_{\\text{Sonne}}$ und die der Erde $F_{\\text{Erde}}$ (in $\\text{N}$) und gib die gesamte nach innen wirkende Kraft $F_{\\text{ges}}$ in $\\text{N}$ an.',
          numericCheck: { label: 'Gesamtkraft F_ges auf PLATO', unit: 'N', answer: 12.88, tolerance: 0.25 },
          solution: 'Beide Kräfte zeigen vom Punkt $L_2$ Richtung Sonne (addieren sich!):<br>• $F_{\\text{Sonne}} = G \\cdot \\frac{M_S \\cdot m}{r_{S\\text{-}L}^2} = 6{,}674 \\cdot 10^{-11} \\cdot \\frac{1{,}99 \\cdot 10^{30} \\cdot 2150}{(1{,}511 \\cdot 10^{11})^2} \\approx 12{,}51\\,\\text{N}$.<br>• $F_{\\text{Erde}} = G \\cdot \\frac{M_E \\cdot m}{r_{E\\text{-}L}^2} = 6{,}674 \\cdot 10^{-11} \\cdot \\frac{5{,}97 \\cdot 10^{24} \\cdot 2150}{(1{,}5 \\cdot 10^9)^2} \\approx 0{,}381\\,\\text{N}$.<br>• $F_{\\text{ges}} = 12{,}51\\,\\text{N} + 0{,}38\\,\\text{N} = 12{,}89\\,\\text{N}$!'
        },
        {
          id: 'exA_5',
          num: '5.',
          be: 10,
          prompt: 'Erkläre mithilfe von Aufgabe 4, warum PLATO trotz größerem Sonnenabstand genau dieselbe Umlaufzeit ($365\\,\\text{Tage}$) wie die Erde hat und immer im Erdschatten bleibt!',
          solution: 'Normalerweise würde ein Körper weiter außen ($151{,}1\\,\\text{Mio. km}$) langsamer laufen und länger als 1 Jahr brauchen. Weil aber die Gravitationskraft der Erde ($+0{,}38\\,\\text{N}$) zusätzlich in dieselbe Richtung wie die Sonne zieht, wird die Radialkraft $F_R = F_{\\text{Sonne}} + F_{\\text{Erde}} = 12{,}89\\,\\text{N}$ genau so stark erhöht, dass $T = 2\\pi \\cdot \\sqrt{\\frac{m \\cdot r_{S\\text{-}L}}{F_{\\text{ges}}}} \\approx 365\\,\\text{Tage}$ beträgt!'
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
          body: 'Der Öffnungstaster enthält einen Plattenkondensator, dessen E-Feld in den Raum vor dem Taster reicht. Nähert sich ein Finger (überwiegend Wasser, $\\varepsilon_r \\approx 80$), ändert sich die Kapazität $C$. Der Kondensator bildet mit einer Spule ($L = 35\\,\\text{mH}$) einen Schwingkreis, der von einer Erregerspule bei seiner Resonanzfrequenz $f_0$ angeregt wird. Im Grundzustand gilt $C = 1{,}0\\,\\mu\\text{F}$.'
        },
        {
          title: 'Material 2: Induktion in Feldspule & Transformator',
          body: 'In einer langen Feldspule ($N_1 = 16\\,000$, $l_1 = 50\\,\\text{cm}$) befindet sich eine Induktionsspule ($N_2 = 1000$, $A_2 = 28\\,\\text{cm}^2$). Der Strom $I_1$ in der Feldspule wird in $\\Delta t = 2{,}5\\,\\text{s}$ linear um $\\Delta I_1 = 100\\,\\text{mA}$ geändert. Zudem wird ein Transformator mit $N_p = 500$, $N_s = 1000$ an $U_p = 24\\,\\text{V}$ Wechselspannung betrieben.'
        }
      ],
      subtasks: [
        {
          id: 'exB_1',
          num: '1.',
          be: 10,
          prompt: 'Nenne zwei konstruktive Möglichkeiten, die Kapazität $C$ eines Plattenkondensators zu vergrößern, und erläutere detailliert die Änderung von $C$ bei Annäherung eines Fingers an den Sensortaster.',
          solution: '1) Aus $C = \\varepsilon_0 \\cdot \\varepsilon_r \\cdot \\frac{A}{d}$: Plattenfläche $A$ vergrößern, Plattenabstand $d$ verkleinern oder Dielektrikum mit größerem $\\varepsilon_r$ einbringen.<br>2) Finger (Wasser, $\\varepsilon_r \\approx 80 \\gg \\varepsilon_{r,\\text{Luft}} \\approx 1$) taucht ins Streufeld des Kondensators ein $\\Rightarrow$ Polarisation der Wassermoleküle ermöglicht deutlich mehr Ladung bei gleicher Spannung $\\Rightarrow C$ steigt stark an.'
        },
        {
          id: 'exB_2',
          num: '2.',
          be: 10,
          prompt: 'Erläutere die Energieumwandlung und Strom-/Spannungsverläufe in einem ungedämpften Schwingkreis für eine HALBE Periode (Start: voll geladener Kondensator) und begründe, warum ein realer Schwingkreis ständige Energiezufuhr benötigt.',
          solution: '1) $t = 0$: $E_{\\text{el}}$ maximal, $U = U_{\\max}$, $I = 0$. Kondensator entlädt sich durch Spule; Selbstinduktion bremst Stromanstieg.<br>2) $t = \\frac{T}{4}$: $U = 0$, $I = I_{\\max}$, $100\\,\\%$ $E_{\\text{mag}}$ im Spulenfeld.<br>3) $\\frac{T}{4}$ bis $\\frac{T}{2}$: Magnetfeld bricht zusammen $\\Rightarrow$ Selbstinduktion treibt Strom in gleicher Richtung weiter und lädt Kondensator umgepolt auf.<br>4) $t = \\frac{T}{2}$: $U = -U_{\\max}$, $I = 0$, $100\\,\\%$ $E_{\\text{el}}$.<br>5) Realer Kreis: Ohmscher Widerstand $R$ wandelt Energie in Wärme um $\\Rightarrow$ Dämpfung $\\Rightarrow$ externe Erregung nötig.'
        },
        {
          id: 'exB_3',
          num: '3.',
          be: 10,
          prompt: 'Leite die Thomsonsche Schwingungsgleichung über $X_L = X_C$ her, berechne $f_0$ (in $\\text{Hz}$) für $C = 1{,}0\\,\\mu\\text{F}$ und $L = 35\\,\\text{mH}$, und zeige, auf welchen Wert $f_0$ sinkt, wenn $C$ verdoppelt wird.',
          numericCheck: { label: 'Eigenfrequenz f₀ (bei 1,0 µF)', unit: 'Hz', answer: 851, tolerance: 12 },
          solution: '1) Herleitung: $X_L = X_C \\Rightarrow 2\\pi f_0 L = \\frac{1}{2\\pi f_0 C} \\Rightarrow f_0^2 = \\frac{1}{4\\pi^2 L C} \\Rightarrow f_0 = \\frac{1}{2\\pi\\sqrt{L \\cdot C}}$.<br>2) $f_0 = \\frac{1}{2\\pi\\sqrt{0{,}035\\,\\text{H} \\cdot 1{,}0 \\cdot 10^{-6}\\,\\text{F}}} \\approx 850{,}7\\,\\text{Hz} \\approx 851\\,\\text{Hz}$.<br>3) Verdopplung von $C$ auf $2{,}0\\,\\mu\\text{F}$: $f_{\\text{neu}} = \\frac{f_0}{\\sqrt{2}} \\approx 601{,}5\\,\\text{Hz}$ ($\\approx 600\\,\\text{Hz}$).'
        },
        {
          id: 'exB_4',
          num: '4.',
          be: 10,
          prompt: 'Erkläre die vollständige physikalische Wirkungskette, warum bei Annäherung eines Fingers an den Taster die Stromstärke im Erregerkreis abnimmt und den Schaltvorgang auslöst.',
          solution: 'Finger ($\\varepsilon_r \\approx 80$) nähert sich $\\Rightarrow$ Kapazität $C$ steigt $\\Rightarrow$ Eigenfrequenz $f_0 = \\frac{1}{2\\pi\\sqrt{L \\cdot C}}$ sinkt $\\Rightarrow$ Erregerfrequenz $f_E$ entspricht nicht mehr $f_0$ (Verlust der Resonanz) $\\Rightarrow$ Stromstärke im Schwing- und Erregerkreis sinkt stark ab $\\Rightarrow$ Elektronik erkennt Stromabfall und öffnet die S-Bahn-Tür!'
        },
        {
          id: 'exB_5',
          num: '5.',
          be: 10,
          prompt: 'Berechne für Material 2 die theoretische Induktionsspannung $\\left|U_{\\text{ind}}\\right|$ (in $\\text{mV}$) in der Induktionsspule und begründe, warum der Transformator ($N_p = 500$, $N_s = 1000$) nur mit Wechselspannung und geblechtem Eisenkern effizient arbeitet.',
          numericCheck: { label: 'Induktionsspannung |U_ind|', unit: 'mV', answer: 4.51, tolerance: 0.15 },
          solution: '1) $\\left|U_{\\text{ind}}\\right| = \\frac{\\mu_0 \\cdot N_1 \\cdot N_2 \\cdot A_2 \\cdot \\Delta I_1}{l_1 \\cdot \\Delta t} = \\frac{1{,}257 \\cdot 10^{-6} \\cdot 16\\,000 \\cdot 1000 \\cdot 0{,}0028 \\cdot 0{,}1}{0{,}5 \\cdot 2{,}5} = 4{,}51\\,\\text{mV}$.<br>2) Trafo: Benötigt zeitlich veränderliches Magnetfeld ($\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} \\neq 0 \\Rightarrow$ Wechselstrom; bei Gleichstrom ist $U_{\\text{ind}} = 0$). Geblechter Eisenkern bündelt $\\Phi$ ($\\mu_r \\gg 1$) und unterdrückt Wirbelströme! Sekundärspannung: $U_s = U_p \\cdot \\frac{N_s}{N_p} = 24\\,\\text{V} \\cdot \\frac{1000}{500} = 48\\,\\text{V}$.'
        }
      ]
    },
    {
      id: 'exam_C',
      code: 'Aufgabenstellung C (Q1 · Teilchen in Feldern)',
      title: 'Massenspektrometer, Fadenstrahlrohr & RC-Auswertung',
      subtitle: 'Original-Format Berlin LK 2020: Parabelbahn im E-Feld, Kreisbahn im B-Feld, Argon-Isotope & $\\frac{e}{m}$',
      totalBE: 50,
      topics: ['Q1: E-Feld Parabel', 'B-Feld Kreisbahn', 'Massenspektrometer', 'Fadenstrahlrohr'],
      materials: [
        {
          title: 'Material 1: Massenspektrometer für Argon-Isotope',
          body: 'Ein Strahl aus einfach positiv geladenen Argon-Ionen (Isotope Argon-38 und Argon-40, jeweils schnell und langsam; Masse Argon-40: $m = 6{,}64 \\cdot 10^{-26}\\,\\text{kg}$, $q = 1{,}602 \\cdot 10^{-19}\\,\\text{C}$) durchläuft zuerst ein homogenes elektrisches Querfeld ($E = 1{,}55\\,\\frac{\\text{kV}}{\\text{m}}$, Plattenlänge $s = 0{,}248\\,\\text{m}$) und anschließend ein homogenes Magnetfeld ($B = 0{,}525\\,\\text{T}$), bevor die Ionen auf eine Detektorplatte treffen.'
        },
        {
          title: 'Material 2: Fadenstrahlrohr & Kondensatorentladung',
          body: 'Im Fadenstrahlrohr werden Elektronen mit $U_B = 250\\,\\text{V}$ beschleunigt und im homogenen Magnetfeld $B = 1{,}0\\,\\text{mT}$ auf eine Kreisbahn mit Radius $r = 5{,}5\\,\\text{cm}$ gelenkt. In einem zweiten Experiment entlädt sich ein Kondensator über $R = 5{,}0\\,\\text{k}\\Omega$; die linearisierte Auswertung $\\ln\\!\\bigl(U(t)\\bigr)$ über $t$ ergibt eine Gerade mit der Steigung $m = -1{,}6\\,\\text{s}^{-1}$.'
        }
      ],
      subtasks: [
        {
          id: 'exC_1',
          num: '1.',
          be: 10,
          prompt: 'Begründe, warum die Bahnkurve der Ionen im elektrischen Querfeld parabelförmig ist, und berechne die Ablenkung $y$ (in $\\text{cm}$) für ein Argon-40-Ion mit Eintrittsgeschwindigkeit $v = 2{,}00 \\cdot 10^5\\,\\frac{\\text{m}}{\\text{s}}$.',
          numericCheck: { label: 'Ablenkung y im E-Feld', unit: 'cm', answer: 0.287, tolerance: 0.02 },
          solution: '1) In $x$-Richtung wirkt keine Kraft $\\Rightarrow$ gleichförmige Bewegung $x = v \\cdot t$ ($t = \\frac{s}{v}$). In $y$-Richtung wirkt $F_{\\text{el}} = q \\cdot E \\Rightarrow y = \\frac{1}{2} a t^2 = \\frac{q \\cdot E}{2 m v^2} \\cdot x^2 \\propto x^2 \\Rightarrow$ Parabel.<br>2) $t = \\frac{0{,}248\\,\\text{m}}{2{,}00 \\cdot 10^5\\,\\text{m/s}} = 1{,}24 \\cdot 10^{-6}\\,\\text{s} \\Rightarrow y = \\frac{1{,}602 \\cdot 10^{-19} \\cdot 1550 \\cdot (1{,}24 \\cdot 10^{-6})^2}{2 \\cdot 6{,}64 \\cdot 10^{-26}} = 2{,}87 \\cdot 10^{-3}\\,\\text{m} = 0{,}287\\,\\text{cm}$.'
        },
        {
          id: 'exC_2',
          num: '2.',
          be: 10,
          prompt: 'Begründe, warum die Bahnkurve im Magnetfeld ein Kreisbogen ist, leite $r = \\frac{m \\cdot v}{q \\cdot B}$ her und berechne die Geschwindigkeit $v$ (in $10^5\\,\\frac{\\text{m}}{\\text{s}}$) eines Argon-40-Ions mit Radius $r = 0{,}18\\,\\text{m}$.',
          numericCheck: { label: 'Geschwindigkeit v im B-Feld', unit: '· 10⁵ m/s', answer: 2.28, tolerance: 0.08 },
          solution: '1) Die Lorentzkraft $F_L$ steht stets im $90^\\circ$-Winkel zur Bewegungsrichtung $v \\Rightarrow$ sie ändert nicht den Betrag von $v$, sondern wirkt als konstante Radialkraft $F_R \\Rightarrow$ Kreisbahn.<br>2) $q \\cdot v \\cdot B = \\frac{m \\cdot v^2}{r} \\Rightarrow r = \\frac{m \\cdot v}{q \\cdot B}$.<br>3) $v = \\frac{q \\cdot B \\cdot r}{m} = \\frac{1{,}602 \\cdot 10^{-19} \\cdot 0{,}525 \\cdot 0{,}18}{6{,}64 \\cdot 10^{-26}} \\approx 2{,}28 \\cdot 10^5\\,\\frac{\\text{m}}{\\text{s}}$.'
        },
        {
          id: 'exC_3',
          num: '3.',
          be: 10,
          prompt: 'System-Analyse (Abi 2020 C Aufgabe 4): Vier Ionen fliegen durch das Massenspektrometer: schnelles/langsames Argon-38 und schnelles/langsames Argon-40. Begründe, welches Ion am wenigsten abgelenkt wird (äußerste Bahn) und welches am stärksten (innerste Bahn)!',
          solution: '• Am WENIGSTEN abgelenkt (äußerste Bahn 1): SCHNELLERES Argon-40! Große Masse $m$ und hohes $v \\Rightarrow$ winzige Ablenkung $y \\propto \\frac{1}{m v^2}$ im E-Feld UND größter Kreisradius $r = \\frac{m v}{q B}$ im B-Feld.<br>• Am STÄRKSTEN abgelenkt (innerste Bahn 4): LANGSAMERES Argon-38! Kleine Masse $m$ und kleines $v \\Rightarrow$ maximale E-Feld-Ablenkung UND kleinster Kreisradius.'
        },
        {
          id: 'exC_4',
          num: '4.',
          be: 10,
          prompt: 'Bestimme aus den Daten des Fadenstrahlrohrs (Material 2: $U_B = 250\\,\\text{V}$, $B = 1{,}0\\,\\text{mT}$, $r = 5{,}5\\,\\text{cm}$) die Elektronenmasse $m_e$ in $10^{-31}\\,\\text{kg}$ und beurteile, ob hier schon relativistisch gerechnet werden muss.',
          numericCheck: { label: 'Elektronenmasse m_e', unit: '· 10⁻³¹ kg', answer: 9.69, tolerance: 0.2 },
          solution: '1) Aus $F_L = F_R$ und $e \\cdot U_B = \\frac{1}{2} m v^2$ folgt $m_e = \\frac{e \\cdot B^2 \\cdot r^2}{2 \\cdot U_B} = \\frac{1{,}602 \\cdot 10^{-19} \\cdot (10^{-3})^2 \\cdot (0{,}055)^2}{500} \\approx 9{,}69 \\cdot 10^{-31}\\,\\text{kg}$ (ca. $6{,}4\\,\\%$ Abweichung vom Literaturwert $9{,}109 \\cdot 10^{-31}\\,\\text{kg}$).<br>2) Relativität: $v = \\sqrt{\\frac{2 e U_B}{m}} \\approx 9{,}4 \\cdot 10^6\\,\\frac{\\text{m}}{\\text{s}} \\approx 3\\,\\%$ von $c \\Rightarrow$ nicht-relativistische Rechnung völlig ausreichend!'
        },
        {
          id: 'exC_5',
          num: '5.',
          be: 10,
          prompt: 'Linearisierung (Material 2): Begründe, warum die Steigung der $\\ln\\!\\bigl(U(t)\\bigr)$-Geraden $m = -\\frac{1}{R \\cdot C}$ beträgt, und berechne aus $m = -1{,}6\\,\\text{s}^{-1}$ und $R = 5{,}0\\,\\text{k}\\Omega$ die Kapazität $C$ des Kondensators in $\\mu\\text{F}$.',
          numericCheck: { label: 'Kapazität C', unit: 'µF', answer: 125, tolerance: 4 },
          solution: '1) Aus $U(t) = U_0 \\cdot e^{-\\frac{t}{R \\cdot C}}$ folgt durch Logarithmieren $\\ln\\!\\bigl(U(t)\\bigr) = \\ln(U_0) - \\frac{1}{R \\cdot C} \\cdot t$. Das hat die Geradenform $y = b + m \\cdot t$ mit Steigung $m = -\\frac{1}{R \\cdot C}$.<br>2) $C = -\\frac{1}{m \\cdot R} = \\frac{1}{1{,}6\\,\\text{s}^{-1} \\cdot 5000\\,\\Omega} = 1{,}25 \\cdot 10^{-4}\\,\\text{F} = 125\\,\\mu\\text{F}$!'
        }
      ]
    },
    {
      id: 'exam_D',
      code: 'Aufgabenstellung D (Q3 · Wellen & Licht)',
      title: 'Stehende Mikrowellen, CD-Gitter & Brechung',
      subtitle: 'Q3-Komplettaufgabe: Reflexion an Metallplatte, Optisches Gitter (CD), Fehleranalyse & Dopplereffekt',
      totalBE: 50,
      topics: ['Q3: Stehende Welle', 'Optisches Gitter', 'Brechung', 'Dopplereffekt'],
      materials: [
        {
          title: 'Material 1: Stehende Mikrowelle & CD-Reflexionsgitter',
          body: 'Vor einer Metallplatte entsteht durch Reflexion eine stehende Mikrowelle; benachbarte Intensitätsmaxima werden bei $x_1 = 3{,}9\\,\\text{cm}$ und $x_2 = 11{,}8\\,\\text{cm}$ gemessen. In einem zweiten Versuch beleuchtet ein roter Laser ($\\lambda = 651\\,\\text{nm}$) eine CD als Gitter; bei Schirmabstand $e = 9{,}0\\,\\text{cm}$ liegt das $1.$ Maximum im Abstand $a = 4{,}3\\,\\text{cm}$ vom $0.$ Maximum.'
        },
        {
          title: 'Material 2: Schallbrechung & Dopplereffekt',
          body: 'Eine Schallwelle tritt aus $20\\,{}^\\circ\\text{C}$ warmer Luft ($v_1 = 343\\,\\frac{\\text{m}}{\\text{s}}$) unter $\\alpha = 30^\\circ$ in $0\\,{}^\\circ\\text{C}$ kalte Luft ($v_2 = 331\\,\\frac{\\text{m}}{\\text{s}}$) ein. Zudem nähert sich ein Einsatzfahrzeug ($f_0 = 440\\,\\text{Hz}$) mit $v_Q = 34{,}3\\,\\frac{\\text{m}}{\\text{s}}$ einem ruhenden Beobachter.'
        }
      ],
      subtasks: [
        {
          id: 'exD_1',
          num: '1.',
          be: 10,
          prompt: 'Erkläre die Entstehung der stehenden Mikrowelle vor der Metallplatte (und warum die gemessene Intensität in den Minima nicht exakt $0$ erreicht) und berechne die Frequenz $f$ in $\\text{MHz}$.',
          numericCheck: { label: 'Mikrowellenfrequenz f', unit: 'MHz', answer: 1899, tolerance: 25 },
          solution: '1) Überlagerung von gesendeter und reflektierter Welle gleicher Frequenz $\\Rightarrow$ konstruktive (Maxima) und destruktive (Minima) Interferenz. Da die reflektierte Welle durch längeren Weg schwächer ist, löschen sich die Amplituden nicht vollständig aus ($I_{\\min} > 0$).<br>2) $\\Delta x = 11{,}8 - 3{,}9 = 7{,}9\\,\\text{cm} = \\frac{\\lambda}{2} \\Rightarrow \\lambda = 0{,}158\\,\\text{m} \\Rightarrow f = \\frac{c}{\\lambda} = \\frac{3{,}0 \\cdot 10^8}{0{,}158} \\approx 1899\\,\\text{MHz}$.'
        },
        {
          id: 'exD_2',
          num: '2.',
          be: 10,
          prompt: 'Bestimme aus Material 1 die Gitterkonstante (Spurabstand) $d$ der CD in $\\mu\\text{m}$ und erläutere die Auswirkung eines systematisch ZU GROSS gemessenen Schirmabstands $e$ auf das Ergebnis $d$.',
          numericCheck: { label: 'CD-Spurabstand d', unit: 'µm', answer: 1.51, tolerance: 0.06 },
          solution: '1) $\\alpha = \\arctan\\!\\left(\\frac{a}{e}\\right) = \\arctan\\!\\left(\\frac{4{,}3}{9{,}0}\\right) \\approx 25{,}54^\\circ$. Aus $\\sin\\alpha = \\frac{n\\cdot\\lambda}{d}$ folgt $d = \\frac{\\lambda}{\\sin\\alpha} = \\frac{651\\,\\text{nm}}{\\sin(25{,}54^\\circ)} \\approx 1510\\,\\text{nm} = 1{,}51\\,\\mu\\text{m}$!<br>2) Ist $e$ zu groß $\\Rightarrow \\alpha$ zu klein $\\Rightarrow \\sin\\alpha$ im Nenner zu klein $\\Rightarrow$ berechnetes $d$ fällt ZU GROSS aus!'
        },
        {
          id: 'exD_3',
          num: '3.',
          be: 10,
          prompt: 'Vergleiche mechanische Wellen (z. B. Schall) und elektromagnetische Wellen (z. B. Licht, Mikrowellen) hinsichtlich Medium, Schwingungsart, Ausbreitungsgeschwindigkeit und Brechung beim Übergang ins dichtere Medium.',
          solution: '• Gemeinsamkeiten: Interferenz, Beugung, Brechung, Reflexion, stehende Wellen, $v = \\lambda \\cdot f$.<br>• Unterschiede: Mechanische Wellen brauchen Materie (longitudinal oder transversal) und werden im dichteren Medium SCHNELLER; EM-Wellen laufen auch im Vakuum mit $c$, sind stets transversal ($\\vec{E} \\perp \\vec{B} \\perp \\vec{c}$, polarisierbar) und werden im dichteren Medium LANGSAMER.'
        },
        {
          id: 'exD_4',
          num: '4.',
          be: 10,
          prompt: 'Berechne den Brechungswinkel $\\beta$ (in Grad) der Schallwelle in Material 2 und begründe, welche physikalische Größe beim Übergang in die kalte Luftschicht konstant bleibt.',
          numericCheck: { label: 'Brechungswinkel β', unit: '°', answer: 28.85, tolerance: 0.3 },
          solution: '1) $\\sin\\beta = \\frac{v_2}{v_1} \\cdot \\sin\\alpha = \\frac{331}{343} \\cdot \\sin(30^\\circ) \\approx 0{,}4825 \\Rightarrow \\beta \\approx 28{,}85^\\circ$ (zum Lot hin, da Schall in kalter Luft langsamer ist!).<br>2) Die Frequenz $f$ bleibt konstant; $v$ und $\\lambda$ verringern sich proportional.'
        },
        {
          id: 'exD_5',
          num: '5.',
          be: 10,
          prompt: 'Berechne die beobachtete Frequenz $f_B$ (in $\\text{Hz}$) des sich nähernden Einsatzfahrzeugs in Material 2 und erkläre anschaulich, warum der Ton beim Vorbeifahren plötzlich tiefer wird.',
          numericCheck: { label: 'Beobachtete Frequenz f_B', unit: 'Hz', answer: 488.9, tolerance: 2.0 },
          solution: '1) Annäherung (Minus im Nenner): $f_B = \\frac{f_0}{1 - \\frac{v_Q}{v}} = \\frac{440\\,\\text{Hz}}{1 - \\frac{34{,}3}{343}} = \\frac{440}{0{,}9} \\approx 488{,}9\\,\\text{Hz}$.<br>2) Beim Näherkommen werden Wellenberge zusammengeschoben ($\\lambda$ kürzer $\\Rightarrow f$ höher); beim Entfernen ziehen sie sich auseinander ($f = \\frac{440}{1{,}1} = 400\\,\\text{Hz}$).'
        }
      ]
    }
  ]
};
