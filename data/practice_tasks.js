// ==================== 8 ANWENDUNGS- & TRANSFER-ÜBUNGSAUFGABEN (Q1, Q2 & Q3) ====================
// Jede Aufgabe kombiniert Systemverständnis, Tafelwerk-Anwendung, Umstellen, Rechnen & Begründen.

window.PRACTICE_TASKS = [
  {
    id: 'pt-1-gps',
    num: 1,
    pill: 'Q1 · Gravitation & Kepler',
    pillClass: 'green',
    title: 'GPS-Satellit im Orbit — Geschwindigkeit, Umlaufzeit & Hubarbeit',
    scenario: 'Ein GPS-Satellit ($m = 1500\\,\\text{kg}$) umkreist die Erde ($M_E = 5{,}972 \\cdot 10^{24}\\,\\text{kg}$, $r_E = 6371\\,\\text{km}$) auf einer Kreisbahn in der Höhe $h = 20\\,200\\,\\text{km}$ über der Erdoberfläche.',
    parts: [
      {
        id: 'pt1_a',
        label: 'a) Bahngeschwindigkeit & Umlaufzeit',
        prompt: 'Leite aus $F_G = F_R$ die Bahngeschwindigkeit $v$ her und berechne die Umlaufzeit $T$ des GPS-Satelliten in <strong>Stunden (h)</strong>. (Achtung: Welchen Radius $r$ musst du einsetzen?)',
        numeric: { label: 'Umlaufzeit T', unit: 'h', answer: 11.97, tolerance: 0.15 },
        hint1: 'Denke an den Bahnradius ab Erdmittelpunkt: $r = r_E + h = 6371\\,\\text{km} + 20\\,200\\,\\text{km} = 2{,}6571 \\cdot 10^7\\,\\text{m}$!',
        hint2: 'Mit $v = \\sqrt{\\frac{G \\cdot M_E}{r}}$ erhältst du $v \\approx 3873\\,\\frac{\\text{m}}{\\text{s}}$ und danach $T = \\frac{2\\pi r}{v}$ (in Sekunden, dann durch $3600$ teilen).',
        solution: '1) $r = r_E + h = 26\\,571\\,\\text{km} = 2{,}6571 \\cdot 10^7\\,\\text{m}$.<br>2) $G\\frac{M_E m}{r^2} = m\\frac{v^2}{r} \\Rightarrow v = \\sqrt{\\frac{G\\cdot M_E}{r}} = \\sqrt{\\frac{6{,}674\\cdot 10^{-11} \\cdot 5{,}972\\cdot 10^{24}}{2{,}6571\\cdot 10^7}} \\approx 3873\\,\\frac{\\text{m}}{\\text{s}}$.<br>3) $T = \\frac{2\\pi r}{v} \\approx 43\\,104\\,\\text{s} \\approx 11{,}97\\,\\text{h}$ (ein GPS-Satellit umrundet die Erde exakt zweimal am Tag!).'
      },
      {
        id: 'pt1_b',
        label: 'b) Hubarbeit im Radialfeld',
        prompt: 'Berechne die nötige Hubarbeit $\\Delta W$ (in $\\text{GJ} = 10^9\\,\\text{J}$), um den Satelliten von der Erdoberfläche auf seine Bahnhöhe zu heben — und begründe kurz, warum $m \\cdot g \\cdot h$ hier völlig falsch wäre.',
        numeric: { label: 'Hubarbeit ΔW', unit: 'GJ', answer: 71.34, tolerance: 0.8 },
        hint1: 'Im Radialfeld nimmt die Anziehungskraft mit $\\frac{1}{r^2}$ ab — nutze $\\Delta W = G \\cdot M_E \\cdot m \\cdot \\left(\\frac{1}{r_A} - \\frac{1}{r_E}\\right)$!',
        hint2: 'Setze $r_A = r_E = 6{,}371 \\cdot 10^6\\,\\text{m}$ und $r_E = 2{,}6571 \\cdot 10^7\\,\\text{m}$ ein; Ergebnis durch $10^9$ teilen ergibt $\\text{GJ}$.',
        solution: '1) Da das Gravitationsfeld in $20\\,200\\,\\text{km}$ Höhe deutlich schwächer ist ($F_G \\propto \\frac{1}{r^2}$), ist $g$ nicht mehr konstant $9{,}81\\,\\frac{\\text{m}}{\\text{s}^2}$.<br>2) $\\Delta W = 6{,}674\\cdot 10^{-11} \\cdot 5{,}972\\cdot 10^{24} \\cdot 1500 \\cdot \\left(\\frac{1}{6{,}371\\cdot 10^6} - \\frac{1}{2{,}6571\\cdot 10^7}\\right) \\approx 7{,}134 \\cdot 10^{10}\\,\\text{J} = 71{,}34\\,\\text{GJ}$.'
      }
    ],
    chapterId: 'sec-q1-grav'
  },
  {
    id: 'pt-2-cap',
    num: 2,
    pill: 'Q1 · Parallel/Reihe & RC',
    pillClass: 'green',
    title: 'Gemischte Kondensator-Schaltung & Entlade-Timer',
    scenario: 'In einer Blitz-Elektronik sind $C_1 = 6{,}0\\,\\mu\\text{F}$ und $C_2 = 3{,}0\\,\\mu\\text{F}$ <strong>parallel</strong> geschaltet. Dieses Paar liegt <strong>in Reihe</strong> zu $C_3 = 18\\,\\mu\\text{F}$ an einer Gesamtspannung $U_{\\text{ges}} = 24\\,\\text{V}$.',
    parts: [
      {
        id: 'pt2_a',
        label: 'a) Gesamtkapazität & Spannungsaufteilung',
        prompt: 'Berechne zuerst $C_{\\text{ges}}$ (in $\\mu\\text{F}$) und bestimme danach die Teilspannung $U_{12}$ am Parallel-Block sowie $U_3$ an $C_3$ (gib $U_{12}$ in Volt an).',
        numeric: { label: 'Teilspannung U₁₂', unit: 'V', answer: 16, tolerance: 0.3 },
        hint1: 'Fasse erst den Parallel-Block zusammen: $C_{12} = C_1 + C_2 = 9\\,\\mu\\text{F}$. Danach liegt $C_{12}$ in Reihe zu $C_3 = 18\\,\\mu\\text{F}$!',
        hint2: '$C_{\\text{ges}} = \\frac{C_{12}\\cdot C_3}{C_{12}+C_3} = 6\\,\\mu\\text{F}$. Gesamtladung $Q_{\\text{ges}} = C_{\\text{ges}}\\cdot U_{\\text{ges}}$ ist in Reihe für beide Teile gleich $\\Rightarrow U_{12} = \\frac{Q_{\\text{ges}}}{C_{12}}$!',
        solution: '1) Parallel: $C_{12} = 6 + 3 = 9\\,\\mu\\text{F}$. Reihe: $C_{\\text{ges}} = \\frac{9 \\cdot 18}{9 + 18} = 6{,}0\\,\\mu\\text{F}$.<br>2) In Reihe gilt $Q_{12} = Q_3 = Q_{\\text{ges}} = 6{,}0\\,\\mu\\text{F} \\cdot 24\\,\\text{V} = 144\\,\\mu\\text{C}$.<br>3) $U_{12} = \\frac{144\\,\\mu\\text{C}}{9\\,\\mu\\text{F}} = 16\\,\\text{V}$ und $U_3 = \\frac{144\\,\\mu\\text{C}}{18\\,\\mu\\text{F}} = 8\\,\\text{V}$ (Probe: $16 + 8 = 24\\,\\text{V}$ — am kleineren Block liegt die größere Spannung!).'
      },
      {
        id: 'pt2_b',
        label: 'b) Energie & Halbwertszeit bei RC-Entladung',
        prompt: 'Der geladene Ersatzkondensator ($C_{\\text{ges}} = 6{,}0\\,\\mu\\text{F}$) wird von der Quelle getrennt und über $R = 250\\,\\text{k}\\Omega$ entladen. Nach welcher Zeit $T_{1/2}$ (in Sekunden) ist die Spannung von $24\\,\\text{V}$ auf exakt $12\\,\\text{V}$ gefallen?',
        numeric: { label: 'Halbwertszeit T₁/₂', unit: 's', answer: 1.04, tolerance: 0.04 },
        hint1: 'Berechne zuerst $\\tau = R \\cdot C_{\\text{ges}}$ (Achtung SI-Einheiten: $250\\,\\text{k}\\Omega = 2{,}5\\cdot 10^5\\,\\Omega$, $6\\,\\mu\\text{F} = 6\\cdot 10^{-6}\\,\\text{F}$!).',
        hint2: 'Aus $\\frac{1}{2} = e^{-\\frac{T_{1/2}}{\\tau}}$ folgt $T_{1/2} = \\ln(2) \\cdot \\tau \\approx 0{,}693 \\cdot R \\cdot C$.',
        solution: '1) Gespeicherte Energie: $W = \\frac{1}{2} C_{\\text{ges}} U^2 = \\frac{1}{2} \\cdot 6\\cdot 10^{-6} \\cdot 24^2 \\approx 1{,}73\\,\\text{mJ}$.<br>2) Zeitkonstante $\\tau = 2{,}5\\cdot 10^5\\,\\Omega \\cdot 6{,}0\\cdot 10^{-6}\\,\\text{F} = 1{,}5\\,\\text{s}$.<br>3) $T_{1/2} = \\ln(2) \\cdot 1{,}5\\,\\text{s} \\approx 1{,}04\\,\\text{s}$!'
      }
    ],
    chapterId: 'sec-q1-cap'
  },
  {
    id: 'pt-3-spec',
    num: 3,
    pill: 'Q1 · Felder & Massenspektrometer',
    pillClass: 'purple',
    title: 'Radiokarbon-Massenspektrometer: $^{12}\\text{C}^+$ vs. $^{14}\\text{C}^+$ trennen',
    scenario: 'Einfach positiv geladene Kohlenstoff-Ionen ($q = e = 1{,}602 \\cdot 10^{-19}\\,\\text{C}$) mit Massen $m_{12} = 12\\,\\text{u}$ und $m_{14} = 14\\,\\text{u}$ ($1\\,\\text{u} = 1{,}661 \\cdot 10^{-27}\\,\\text{kg}$) durchfliegen zuerst einen <strong>Wien-Filter</strong> ($U = 400\\,\\text{V}$, Plattenabstand $d = 1{,}0\\,\\text{cm}$, $B_{\\text{Wien}} = 0{,}20\\,\\text{T}$) und treten dann senkrecht in ein homogenes Magnetfeld $B_{\\text{Spek}} = 0{,}50\\,\\text{T}$ ein.',
    parts: [
      {
        id: 'pt3_a',
        label: 'a) Durchgelassene Geschwindigkeit im Wien-Filter',
        prompt: 'Berechne die Geschwindigkeit $v$ (in $\\frac{\\text{km}}{\\text{s}}$) der Ionen, die den Wien-Filter geradlinig passieren, und erkläre, warum BEIDE Isotope mit demselben $v$ austreten.',
        numeric: { label: 'Geschwindigkeit v', unit: 'km/s', answer: 200, tolerance: 3 },
        hint1: 'Im Wien-Filter gilt Kräftegleichgewicht $F_E = F_L \\Rightarrow q \\cdot E = q \\cdot v \\cdot B_{\\text{Wien}}$ mit $E = \\frac{U}{d}$ ($d = 0{,}01\\,\\text{m}$!).',
        hint2: 'Die Ladung $q$ kürzt sich raus (und $m$ kommt gar nicht vor!): $v = \\frac{U}{d \\cdot B_{\\text{Wien}}}$.',
        solution: '1) $E = \\frac{400\\,\\text{V}}{0{,}01\\,\\text{m}} = 40\\,000\\,\\frac{\\text{V}}{\\text{m}}$.<br>2) Aus $qE = qvB_{\\text{Wien}}$ folgt $v = \\frac{E}{B_{\\text{Wien}}} = \\frac{40\\,000}{0{,}20} = 2{,}0 \\cdot 10^5\\,\\frac{\\text{m}}{\\text{s}} = 200\\,\\frac{\\text{km}}{\\text{s}}$.<br>3) Da weder $m$ noch $q$ in $v = \\frac{E}{B}$ stehen, werden beide Isotope auf exakt dieselbe Geschwindigkeit gefiltert.'
      },
      {
        id: 'pt3_b',
        label: 'b) Abstand der Auftreffpunkte nach einem Halbkreis!',
        prompt: 'Nach einem <strong>Halbkreis</strong> im Feld $B_{\\text{Spek}} = 0{,}50\\,\\text{T}$ treffen beide Isotope auf den Detektor. Berechne den Abstand $\\Delta D$ der beiden Auftreffpunkte in <strong>cm</strong>! (Achtung: Halbkreis = Durchmesser $2r$!)',
        numeric: { label: 'Abstand ΔD', unit: 'cm', answer: 1.66, tolerance: 0.06 },
        hint1: 'Berechne die Radien mit $r = \\frac{m \\cdot v}{e \\cdot B_{\\text{Spek}}}$ (nicht vergessen: $m_{12} = 12\\cdot 1{,}661\\cdot 10^{-27}\\,\\text{kg}$!).',
        hint2: 'Nach einem Halbkreis liegt der Auftreffpunkt bei $D = 2r \\Rightarrow \\Delta D = 2 \\cdot (r_{14} - r_{12})$!',
        solution: '1) $r_{12} = \\frac{12 \\cdot 1{,}661\\cdot 10^{-27} \\cdot 2{,}0\\cdot 10^5}{1{,}602\\cdot 10^{-19} \\cdot 0{,}50} \\approx 0{,}0498\\,\\text{m} = 4{,}98\\,\\text{cm}$.<br>2) $r_{14} = \\frac{14}{12} \\cdot r_{12} \\approx 5{,}81\\,\\text{cm}$ (schwereres Isotop fliegt den größeren Bogen!).<br>3) Halbkreis-Abstand: $\\Delta D = 2\\cdot(5{,}81 - 4{,}98) = 1{,}66\\,\\text{cm}$!'
      }
    ],
    chapterId: 'sec-q1-mag'
  },
  {
    id: 'pt-4-dynamo',
    num: 4,
    pill: 'Q2 · Induktion & Generator',
    pillClass: 'blue',
    title: 'Fahrrad-Nabendynamo: Wechselspannung, Tempo-Effekt & Lenz-Bremse',
    scenario: 'Im Nabendynamo eines Fahrrads dreht sich eine Spule ($N = 400$ Windungen, Querschnittsfläche $A = 8{,}0\\,\\text{cm}^2$) in einem homogenen Magnetfeld $B = 0{,}25\\,\\text{T}$ mit der Drehfrequenz $f = 15\\,\\text{Hz}$.',
    parts: [
      {
        id: 'pt4_a',
        label: 'a) Scheitel- & Effektivspannung berechnen',
        prompt: 'Berechne die Scheitelspannung $\\hat{U}$ und die für die Lampe wirksame <strong>Effektivspannung $U_{\\text{eff}}$</strong> in Volt. (Achtung auf die Flächen-Einheit $\\text{cm}^2 \\to \\text{m}^2$!)',
        numeric: { label: 'Effektivspannung U_eff', unit: 'V', answer: 5.33, tolerance: 0.12 },
        hint1: 'Einheiten-Falle: $A = 8{,}0\\,\\text{cm}^2 = 8{,}0 \\cdot 10^{-4}\\,\\text{m}^2$ (Faktor $10^{-4}$, nicht $10^{-2}$!).',
        hint2: 'Erst $\\hat{U} = 2\\pi f \\cdot N \\cdot A \\cdot B$, dann $U_{\\text{eff}} = \\frac{\\hat{U}}{\\sqrt{2}}$.',
        solution: '1) $\\hat{U} = 2\\pi \\cdot 15\\,\\text{s}^{-1} \\cdot 400 \\cdot 8{,}0\\cdot 10^{-4}\\,\\text{m}^2 \\cdot 0{,}25\\,\\text{T} \\approx 7{,}54\\,\\text{V}$.<br>2) $U_{\\text{eff}} = \\frac{7{,}54\\,\\text{V}}{\\sqrt{2}} \\approx 5{,}33\\,\\text{V}$ (ideal für eine $6\\,\\text{V}$-Fahrradlampe!).'
      },
      {
        id: 'pt4_b',
        label: 'b) Doppeltes Tempo & eingeschaltetes Licht (System-Erklärung)',
        prompt: 'Erkläre präzise: 1) Welche <strong>zwei</strong> Eigenschaften von $U_{\\text{ind}}(t)$ ändern sich beim Verdoppeln der Fahrgeschwindigkeit? 2) Warum spürt man beim Einschalten der Lampe einen kleinen Tretwiderstand (Lenzsche Regel)?',
        hint1: 'Schau in $U_{\\text{ind}}(t) = N \\cdot \\omega \\cdot A \\cdot B \\cdot \\sin(\\omega t)$: Wo überall steht $\\omega = 2\\pi f$?',
        hint2: 'Bei eingeschalteter Lampe fließt ein Induktionsstrom $I$ — und nach Lenz wirkt dessen Magnetfeld seiner Ursache (der Drehung!) entgegen.',
        solution: '1) Bei doppelter Drehzahl ($f \\to 2f$) <strong>verdoppelt</strong> sich die Scheitelspannung $\\hat{U}$ UND die Periodendauer $T$ <strong>halbiert</strong> sich (doppelte Frequenz im Diagramm!).<br>2) Fließt bei eingeschaltetem Licht Strom durch die Spule, entsteht ein Gegenmagnetfeld (Lenzsche Regel), das die Drehung bremst — die elektrische Lichtenergie muss aus deiner mechanischen Muskelarbeit kommen (Energieerhaltung!).'
      }
    ],
    chapterId: 'sec-q2-ind'
  },
  {
    id: 'pt-5-trafo',
    num: 5,
    pill: 'Q2 · Transformator & Energie',
    pillClass: 'blue',
    title: 'Offshore-Windpark → Berlin: Warum Hochspannung 400-mal weniger verliert!',
    scenario: 'Ein Offshore-Windpark liefert eine elektrische Leistung $P = 80\\,\\text{MW}$ bei einer Generatorspannung von $U_p = 20\\,\\text{kV}$. Ein idealer Transformator ($N_p = 500$) transformiert sie für die Fernleitung ($R_{\\text{Leitung}} = 12\\,\\Omega$) auf $U_s = 400\\,\\text{kV}$ hoch.',
    parts: [
      {
        id: 'pt5_a',
        label: 'a) Sekundärwindungen & Leitungsverlust bei 400 kV',
        prompt: 'Bestimme die nötige Windungszahl $N_s$ der Sekundärspule und berechne die <strong>Verlustleistung $P_V$</strong> in der Fernleitung in <strong>MW</strong>!',
        numeric: { label: 'Verlustleistung P_V', unit: 'MW', answer: 0.48, tolerance: 0.03 },
        hint1: 'Über $\\frac{U_s}{U_p} = \\frac{N_s}{N_p}$ erhältst du $N_s$. Den Leitungsstrom findest du über $P = U_s \\cdot I_s \\Rightarrow I_s = \\frac{P}{U_s}$!',
        hint2: 'Verlustleistung im Kabel ist $P_V = I_s^2 \\cdot R_{\\text{Leitung}}$ (nicht $\\frac{U_s^2}{R}$, weil $U_s$ nicht komplett am Kabel abfällt!).',
        solution: '1) $N_s = N_p \\cdot \\frac{U_s}{U_p} = 500 \\cdot \\frac{400}{20} = 10\\,000$ Windungen.<br>2) Strom bei $400\\,\\text{kV}$: $I_s = \\frac{80\\cdot 10^6\\,\\text{W}}{400\\cdot 10^3\\,\\text{V}} = 200\\,\\text{A}$.<br>3) Verlust: $P_V = I_s^2 \\cdot R = (200\\,\\text{A})^2 \\cdot 12\\,\\Omega = 4{,}8 \\cdot 10^5\\,\\text{W} = 0{,}48\\,\\text{MW}$ (nur $0{,}6\\,\\%$ Verlust!).'
      },
      {
        id: 'pt5_b',
        label: 'b) Vergleich ohne Trafo (20 kV) & Wechselstrom-Zwang',
        prompt: 'Um welchen Faktor wäre der Verlust bei $20\\,\\text{kV}$ größer (berechne $P_{V,\\text{20 kV}}$!) — und warum funktionieren Transformatoren nicht mit Gleichstrom?',
        hint1: 'Zwanzigmal kleinere Spannung bedeutet zwanzigmal größeren Strom $I$ — und $I$ steht in $P_V = I^2 R$ im QUADRAT!',
        hint2: 'Bei Gleichstrom ist $\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} = 0 \\Rightarrow$ Induktionsgesetz liefert $U_s = 0\\,\\text{V}$.',
        solution: '1) Bei $20\\,\\text{kV}$ wäre $I = 4000\\,\\text{A}$ ($20\\times$ so groß) $\\Rightarrow P_V$ wäre $20^2 = 400$-mal so groß ($192\\,\\text{MW}$ — mehr als die gesamte Kraftwerksleistung, die Leitung würde schmelzen!).<br>2) Ein Trafo braucht einen zeitlich veränderlichen magnetischen Fluss ($U_{\\text{ind}} = -N\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}$); bei konstantem Gleichstrom wird nichts induziert.'
      }
    ],
    chapterId: 'sec-q2-ind'
  },
  {
    id: 'pt-6-lc',
    num: 6,
    pill: 'Q2 · Schwingkreis & Linearisierung',
    pillClass: 'amber',
    title: 'Induktive Ampelschleife: Resonanzfrequenz & $T^2(C)$-Messreihe',
    scenario: 'Unter dem Asphalt vor einer Ampel liegt eine Drahtspule ($L = 0{,}80\\,\\text{mH}$), die mit einem Kondensator ($C = 50\\,\\text{nF}$) einen LC-Schwingkreis bildet.',
    parts: [
      {
        id: 'pt6_a',
        label: 'a) Eigenfrequenz $f_0$ & Wirkungskette bei einem Auto',
        prompt: 'Berechne die ungestörte Eigenfrequenz $f_0$ in <strong>kHz</strong> und formuliere die 4-stufige Wirkungskette, wenn ein Auto (ferromagnetischer Stahl/Eisen!) über die Spule fährt.',
        numeric: { label: 'Eigenfrequenz f₀', unit: 'kHz', answer: 25.16, tolerance: 0.25 },
        hint1: 'Nutze die Thomsonsche Gleichung $f_0 = \\frac{1}{2\\pi\\sqrt{L\\cdot C}}$ mit $L = 0{,}80\\cdot 10^{-3}\\,\\text{H}$ und $C = 50\\cdot 10^{-9}\\,\\text{F}$!',
        hint2: 'Achtung Unterschied zu Alu: Eisen ist FERROMAGNETISCH ($\\mu_r \\gg 1$) $\\Rightarrow L$ STEIGT $\\Rightarrow$ was passiert mit $f_0$?',
        solution: '1) $f_0 = \\frac{1}{2\\pi\\sqrt{0{,}80\\cdot 10^{-3} \\cdot 50\\cdot 10^{-9}}} = \\frac{1}{2\\pi \\cdot 6{,}325\\cdot 10^{-6}} \\approx 25\\,165\\,\\text{Hz} = 25{,}16\\,\\text{kHz}$.<br>2) Wirkungskette (Eisen/Stahl): $\\mu_r\\uparrow \\Rightarrow L = \\mu_0\\mu_r\\frac{N^2 A}{l}\\uparrow \\Rightarrow f_0 = \\frac{1}{2\\pi\\sqrt{LC}}\\downarrow \\Rightarrow$ Resonanz verstimmt $\\Rightarrow$ Ampel erkennt das Auto!'
      },
      {
        id: 'pt6_b',
        label: 'b) Linearisierung: $L$ aus Geradensteigung ablesen',
        prompt: 'Im Labor misst du $T$ für verschiedene Kapazitäten $C$ und trägst $T^2$ über $C$ auf. Die Ausgleichsgerade hat die Steigung $m = 0{,}0316\\,\\frac{\\text{s}^2}{\\text{F}}$. Berechne daraus die Induktivität $L$ in <strong>mH</strong>!',
        numeric: { label: 'Induktivität L', unit: 'mH', answer: 0.80, tolerance: 0.03 },
        hint1: 'Quadriere $T = 2\\pi\\sqrt{L\\cdot C}$ $\\Rightarrow T^2 = (4\\pi^2 \\cdot L) \\cdot C$!',
        hint2: 'Die Steigung entspricht genau $m = 4\\pi^2 \\cdot L \\Rightarrow L = \\frac{m}{4\\pi^2}$ (in Henry; mal $1000$ ergibt $\\text{mH}$!).',
        solution: 'Aus $T^2 = (4\\pi^2 L)\\cdot C$ folgt $m = 4\\pi^2 L \\Rightarrow L = \\frac{0{,}0316}{4\\pi^2} \\approx 8{,}00 \\cdot 10^{-4}\\,\\text{H} = 0{,}80\\,\\text{mH}$!'
      }
    ],
    chapterId: 'sec-q2-lc'
  },
  {
    id: 'pt-7-waves',
    num: 7,
    pill: 'Q3 · Brechung & Dopplereffekt',
    pillClass: 'rose',
    title: 'Glasfaser-Seekabel & Rettungswagen im Vorbeifahren',
    scenario: '1) Ein Glasfaser-Internetkabel besteht aus einem Glaskern ($n_1 = 1{,}48$) und einem Glasmantel ($n_2 = 1{,}44$).<br>2) Auf einer geraden Straße rast ein Rettungswagen ($v_Q = 25\\,\\frac{\\text{m}}{\\text{s}}$, Sirene $f_0 = 600\\,\\text{Hz}$, Schall $v = 343\\,\\frac{\\text{m}}{\\text{s}}$) an einem stehenden Fußgänger vorbei.',
    parts: [
      {
        id: 'pt7_a',
        label: 'a) Grenzwinkel der Totalreflexion in der Glasfaser',
        prompt: 'Berechne den Grenzwinkel $\\alpha_g$ (in Grad, GTR auf <strong>DEG</strong>!), ab dem Licht vollständig im Glasfaser-Kern gefangen bleibt — und begründe, warum $n_1 > n_2$ gelten MUSS.',
        numeric: { label: 'Grenzwinkel α_g', unit: '°', answer: 76.65, tolerance: 0.25 },
        hint1: 'Totalreflexion passiert bei $\\beta = 90^\\circ \\Rightarrow \\sin(\\alpha_g) = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$!',
        hint2: 'Nur beim Übergang vom optisch DICHTEREN ($n_1$, langsamer) ins optisch DÜNNERE Medium ($n_2$, schneller) wird der Strahl VOM LOT WEG gebrochen!',
        solution: '1) $\\sin(\\alpha_g) = \\frac{n_2}{n_1} = \\frac{1{,}44}{1{,}48} \\approx 0{,}9730 \\Rightarrow \\alpha_g = \\arcsin(0{,}9730) \\approx 76{,}65^\\circ$.<br>2) Wäre $n_1 < n_2$, würde das Licht ZUM LOT HIN gebrochen und könnte nie den Grenzwinkel $90^\\circ$ erreichen — es würde aus der Faser austreten!'
      },
      {
        id: 'pt7_b',
        label: 'b) Frequenzsprung beim Dopplereffekt',
        prompt: 'Berechne die hörbare Frequenz beim Näherkommen ($f_{B,\\text{zu}}$) und beim Entfernen ($f_{B,\\text{weg}}$) — und gib den gesamten <strong>Frequenzsprung $\\Delta f = f_{B,\\text{zu}} - f_{B,\\text{weg}}$</strong> in Hz an!',
        numeric: { label: 'Frequenzsprung Δf', unit: 'Hz', answer: 87.9, tolerance: 1.0 },
        hint1: 'Annäherung = höherer Ton = Minus im Nenner: $f_{B,\\text{zu}} = \\frac{f_0}{1 - \\frac{v_Q}{v}}$. Entfernen = Plus im Nenner!',
        hint2: '$f_{B,\\text{zu}} = \\frac{600}{1 - 25/343} \\approx 647{,}2\\,\\text{Hz}$, $f_{B,\\text{weg}} = \\frac{600}{1 + 25/343} \\approx 559{,}2\\,\\text{Hz}$.',
        solution: '1) Annäherung: $f_{B,\\text{zu}} = \\frac{600}{1 - \\frac{25}{343}} \\approx 647{,}2\\,\\text{Hz}$.<br>2) Entfernen: $f_{B,\\text{weg}} = \\frac{600}{1 + \\frac{25}{343}} \\approx 559{,}2\\,\\text{Hz}$.<br>3) Sprung: $\\Delta f = 647{,}2 - 559{,}2 = 88{,}0\\,\\text{Hz}$ (ca. ein ganzer Musikton tiefer beim Vorbeifahren!).'
      }
    ],
    chapterId: 'sec-q3-waves'
  },
  {
    id: 'pt-8-optics',
    num: 8,
    pill: 'Q3 · Doppelspalt & DVD-Gitter',
    pillClass: 'rose',
    title: 'Laser-Doppelspalt (Kleinwinkel) vs. DVD-Spurabstand (großer Winkel!)',
    scenario: '1) Ein grüner Laser ($\\lambda = 532\\,\\text{nm}$) beleuchtet einen <strong>Doppelspalt</strong> ($d = 0{,}12\\,\\text{mm}$) im Schirmabstand $e = 2{,}40\\,\\text{m}$.<br>2) Danach beleuchtet ein roter Laser ($\\lambda = 650\\,\\text{nm}$) eine <strong>DVD</strong> als Reflexionsgitter: Bei $e = 15{,}0\\,\\text{cm}$ liegt das $1.$ Maximum extrem weit außen bei $a_1 = 27{,}0\\,\\text{cm}$!',
    parts: [
      {
        id: 'pt8_a',
        label: 'a) Doppelspalt: 1. Minimum & 2. Maximum',
        prompt: 'Berechne beim Doppelspalt mit der Kleinwinkelnäherung den Abstand des <strong>$1.$ dunklen Minimums</strong> ($a_{\\text{Min},1}$) und des <strong>$2.$ hellen Maximums</strong> ($a_{\\text{Max},2}$ in mm) vom $0.$ Maximum. Gib $a_{\\text{Max},2}$ in <strong>mm</strong> an!',
        numeric: { label: '2. Maximum a_Max,2', unit: 'mm', answer: 21.28, tolerance: 0.25 },
        hint1: 'Kleinwinkelnäherung: $a_n \\approx \\frac{n \\cdot \\lambda \\cdot e}{d}$ für Maxima; für das $1.$ Minimum ist $k = 0 \\Rightarrow \\Delta s = \\frac{1}{2}\\lambda \\Rightarrow a_{\\text{Min},1} \\approx \\frac{\\lambda \\cdot e}{2 \\cdot d}$!',
        hint2: 'Achte auf SI-Einheiten: $\\lambda = 532\\cdot 10^{-9}\\,\\text{m}$, $d = 0{,}12\\cdot 10^{-3}\\,\\text{m}$, $e = 2{,}40\\,\\text{m}$.',
        solution: '1) $1.$ Minimum ($\\Delta s = \\frac{1}{2}\\lambda$): $a_{\\text{Min},1} = \\frac{0{,}5 \\cdot 532\\cdot 10^{-9} \\cdot 2{,}40}{0{,}12\\cdot 10^{-3}} = 5{,}32\\,\\text{mm}$.<br>2) $2.$ Maximum ($n = 2$): $a_{\\text{Max},2} = \\frac{2 \\cdot 532\\cdot 10^{-9} \\cdot 2{,}40}{0{,}12\\cdot 10^{-3}} = 21{,}28\\,\\text{mm}$!'
      },
      {
        id: 'pt8_b',
        label: 'b) DVD-Spurabstand (exakt, da großer Winkel!)',
        prompt: 'Berechne aus dem DVD-Versuch ($\\lambda = 650\\,\\text{nm}$, $e = 15{,}0\\,\\text{cm}$, $a_1 = 27{,}0\\,\\text{cm}$) die Gitterkonstante $d$ der DVD in <strong>µm</strong> — und prüfe, ob es eine $2.$ Ordnung gibt!',
        numeric: { label: 'DVD-Spurabstand d', unit: 'µm', answer: 0.744, tolerance: 0.02 },
        hint1: 'Hier ist $a_1 > e$, also ist $\\alpha$ riesig ($> 60^\\circ$)! Kleinwinkelnäherung ist VERBOTEN — rechne erst exakt $\\alpha = \\arctan\\!\\left(\\frac{a_1}{e}\\right)$ (GTR auf DEG)!',
        hint2: 'Danach $d = \\frac{1 \\cdot \\lambda}{\\sin(\\alpha)}$ (GETEILT durch $\\sin\\alpha$, nicht mal!). Für $n = 2$ prüfe, ob $\\frac{2\\lambda}{d} \\le 1$ ist.',
        solution: '1) $\\alpha = \\arctan\\!\\left(\\frac{27{,}0}{15{,}0}\\right) = \\arctan(1{,}8) \\approx 60{,}95^\\circ$.<br>2) $d = \\frac{650\\,\\text{nm}}{\\sin(60{,}95^\\circ)} = \\frac{650\\,\\text{nm}}{0{,}8742} \\approx 744\\,\\text{nm} = 0{,}744\\,\\mu\\text{m}$ (exakt der echte DVD-Standard $0{,}74\\,\\mu\\text{m}$!).<br>3) Für $n = 2$ wäre $\\sin\\alpha_2 = \\frac{2 \\cdot 0{,}650}{0{,}744} = 1{,}75 > 1 \\Rightarrow$ eine $2.$ Ordnung existiert NICHT!'
      }
    ],
    chapterId: 'sec-q3-light'
  }
];
