// ==================== Q1, Q2 & Q3 INTERAKTIVES TAFELWERK-NACHSCHLAGEWERK ====================
// Echte LaTeX-Formeln, Größen & SI-Einheiten, umgestellte Varianten, Klausur-Fallen & Direktsprünge

window.PHYSIK_FORMULAS = [
  {
    id: 'const',
    badge: 'Konstanten',
    color: 'slate',
    title: '🌌 Naturkonstanten & Basiswerte (Q1, Q2 & Q3)',
    items: [
      {
        id: 'f-G',
        name: 'Gravitationskonstante',
        latex: String.raw`G = 6{,}674 \cdot 10^{-11}\,\frac{\text{m}^3}{\text{kg}\cdot\text{s}^2}`,
        when: 'Planeten, Satelliten, 3. Kepler-Gesetz, Hubarbeit im Radialfeld, PLATO-Mission',
        tags: 'gravitation planet kepler stern masse plato konstante',
        vars: [
          { s: '$G$', d: 'Universelle Gravitationskonstante (überall im Kosmos identisch)' },
          { s: '$M_E$', d: 'Erdmasse $\\approx 5{,}972 \\cdot 10^{24}\\,\\text{kg}$' },
          { s: '$r_E$', d: 'Erdradius $\\approx 6{,}371 \\cdot 10^6\\,\\text{m}$ ($6371\\,\\text{km}$)' }
        ],
        rearranged: [
          String.raw`g(r) = \frac{G \cdot M}{r^2}`
        ],
        pitfall: 'Abstand $r$ wird immer ab dem MITTELPUNKT des Planeten/Sterns gemessen: $r = r_{\\text{Planet}} + h$ (nicht nur Höhe $h$!).',
        chapterId: 'sec-q1-grav'
      },
      {
        id: 'f-e-me',
        name: 'Elementarladung & Teilchenmassen',
        latex: String.raw`e = 1{,}602 \cdot 10^{-19}\,\text{C} \quad\cdot\quad m_e = 9{,}109 \cdot 10^{-31}\,\text{kg}`,
        when: 'Elektronenkanone, Fadenstrahlrohr, Massenspektrometer, Energie in $\\text{eV}$',
        tags: 'elektron proton ion ladung masse ev joule atomare masseneinheit u',
        vars: [
          { s: '$e$', d: 'Betrag der Ladung von Elektron ($-e$) und Proton ($+e$)' },
          { s: '$1\\,\\text{u}$', d: 'Atomare Masseneinheit $= 1{,}661 \\cdot 10^{-27}\\,\\text{kg}$ (z. B. Argon-40: $m = 40\\,\\text{u}$)' },
          { s: '$1\\,\\text{eV}$', d: 'Elektronenvolt $= 1{,}602 \\cdot 10^{-19}\\,\\text{J}$' }
        ],
        rearranged: [
          String.raw`E[\text{J}] = E[\text{eV}] \cdot 1{,}602 \cdot 10^{-19}`,
          String.raw`m_{\text{Ion}} = A \cdot 1{,}661 \cdot 10^{-27}\,\text{kg}`
        ],
        pitfall: 'Bei doppelt geladenen Ionen (z. B. $\\text{He}^{2+}$ / $\\alpha$-Teilchen) ist $q = 2e$, nicht $1e$! Und $u$ immer in $\\text{kg}$ umrechnen.',
        chapterId: 'sec-q1-mag'
      },
      {
        id: 'f-eps0',
        name: 'Elektrische Feldkonstante',
        latex: String.raw`\varepsilon_0 = 8{,}854 \cdot 10^{-12}\,\frac{\text{F}}{\text{m}} = 8{,}854 \cdot 10^{-12}\,\frac{\text{A}\cdot\text{s}}{\text{V}\cdot\text{m}}`,
        when: 'Plattenkondensator-Kapazität, Dielektrikum (S-Bahn-Taster, Regensensor)',
        tags: 'kondensator dielektrikum finger wasser luft kapazität epsilon',
        vars: [
          { s: '$\\varepsilon_0$', d: 'Elektrische Feldkonstante im Vakuum' },
          { s: '$\\varepsilon_r$', d: 'Permittivitätszahl (dimensionslos): Luft $\\approx 1$, Glas $\\approx 5$–$8$, Wasser/Finger $\\approx 80$' }
        ],
        rearranged: [
          String.raw`\varepsilon_r = \frac{C_{\text{mit}}}{C_{\text{ohne}}}`
        ],
        pitfall: 'Fläche $A$ muss in $\\text{m}^2$ stehen! Merke: $1\\,\\text{cm}^2 = 10^{-4}\\,\\text{m}^2$ (nicht $10^{-2}$!).',
        chapterId: 'sec-q1-cap'
      },
      {
        id: 'f-mu0',
        name: 'Magnetische Feldkonstante',
        latex: String.raw`\mu_0 = 4\pi \cdot 10^{-7}\,\frac{\text{N}}{\text{A}^2} \approx 1{,}257 \cdot 10^{-6}\,\frac{\text{V}\cdot\text{s}}{\text{A}\cdot\text{m}}`,
        when: 'Magnetfeld einer Spule oder eines Leiters, Induktivität $L$, Trafo-Eisenkern',
        tags: 'spule magnetfeld induktivität leiter eisenkern my',
        vars: [
          { s: '$\\mu_0$', d: 'Magnetische Feldkonstante im Vakuum' },
          { s: '$\\mu_r$', d: 'Permeabilitätszahl: Luft $\\approx 1$, Eisenkern $\\approx 300$–$5000$' }
        ],
        rearranged: [
          String.raw`1\,\text{T} = 1\,\frac{\text{V}\cdot\text{s}}{\text{m}^2} = 1\,\frac{\text{N}}{\text{A}\cdot\text{m}}`
        ],
        pitfall: 'Einheit Tesla ($\\text{T}$) unbedingt kennen: $1\\,\\text{mT} = 10^{-3}\\,\\text{T}$. Bei Eisenkern $\\mu_r$ nicht vergessen!',
        chapterId: 'sec-q2-ind'
      },
      {
        id: 'f-c-g',
        name: 'Lichtgeschwindigkeit & Erdbeschleunigung',
        latex: String.raw`c = 3{,}00 \cdot 10^8\,\frac{\text{m}}{\text{s}} \quad\cdot\quad g = 9{,}81\,\frac{\text{m}}{\text{s}^2}`,
        when: 'Relativitäts-Check ($v < 0{,}1\\,c$?), EM-Wellen/Mikrowellen, Fadenpendel auf der Erde',
        tags: 'relativität erde pendel licht mikrowelle schall geschwindigkeit',
        vars: [
          { s: '$c$', d: 'Vakuumlichtgeschwindigkeit (gilt für Licht, Mikrowellen, Funk, Röntgen)' },
          { s: '$v_{\\text{Schall}}$', d: 'Schall in Luft ($20\\,{}^\\circ\\text{C}$) $\\approx 343\\,\\frac{\\text{m}}{\\text{s}}$, in Wasser $\\approx 1480\\,\\frac{\\text{m}}{\\text{s}}$' },
          { s: '$g$', d: 'Ortsfaktor an der Erdoberfläche ($9{,}81\\,\\frac{\\text{m}}{\\text{s}^2}$)' }
        ],
        rearranged: [
          String.raw`v < 0{,}1\,c = 3{,}0 \cdot 10^7\,\frac{\text{m}}{\text{s}} \;\Longrightarrow\; \text{nicht-relativistisch erlaubt!}`
        ],
        pitfall: 'Wenn Elektronen durch $U_B > 2{,}5\\,\\text{kV}$ beschleunigt werden, immer kurz prüfen, ob $v < 0{,}1\\,c$ gilt!',
        chapterId: 'sec-q3-waves'
      }
    ]
  },
  {
    id: 'q1-fields',
    badge: 'Q1 · Felder',
    color: 'green',
    title: '🟢 Q1 · Gravitation & Elektrisches Feld',
    items: [
      {
        id: 'f-grav',
        name: 'Gravitations- & Radialkraft (Kreisbahn)',
        latex: String.raw`F_G = G\cdot\frac{M\cdot m}{r^2} = m\cdot\frac{v^2}{r} \;\Longrightarrow\; v = \sqrt{\frac{G\cdot M}{r}}`,
        when: 'Sobald ein Körper (Satellit, Planet, Mond) auf einer Kreisbahn um einen Zentralkörper fliegt',
        tags: 'kreisbahn satellit planet kepler geschwindigkeit zentralkraft radialkraft',
        vars: [
          { s: '$M$', d: 'Masse des Zentralkörpers (Stern/Planet) $[\\text{kg}]$' },
          { s: '$m$', d: 'Masse des umlaufenden Körpers — kürzt sich immer raus!' },
          { s: '$r$', d: 'Bahnradius ab Mittelpunkt $[\\text{m}]$' },
          { s: '$v$', d: 'Bahngeschwindigkeit $= \\frac{2\\pi r}{T}$ $[\\frac{\\text{m}}{\\text{s}}]$' }
        ],
        rearranged: [
          String.raw`r = \frac{G \cdot M}{v^2}`,
          String.raw`M = \frac{v^2 \cdot r}{G}`,
          String.raw`v_{\text{Flucht}} = \sqrt{\frac{2 \cdot G \cdot M}{r}}`
        ],
        pitfall: 'Höherer Orbit ($r \\uparrow$) macht einen Satelliten LANGSAMER ($v \\downarrow$), nicht schneller! Und seine Eigenmasse $m$ spielt für $v$ und $T$ keine Rolle.',
        chapterId: 'sec-q1-grav'
      },
      {
        id: 'f-kepler3',
        name: '3. Keplersches Gesetz',
        latex: String.raw`\frac{T_1^2}{a_1^3} = \frac{T_2^2}{a_2^3} = \frac{4\pi^2}{G \cdot M}`,
        when: 'Umlaufzeit $T$ und große Halbachse $a$ zweier Planeten verknüpfen ODER Sternmasse $M$ bestimmen',
        tags: 'kepler komet halley exoplanet umlaufzeit sternmasse halbachse geostationär',
        vars: [
          { s: '$T$', d: 'Umlaufzeit (für $M$ unbedingt in Sekunden $[\\text{s}]$!)' },
          { s: '$a$', d: 'Große Halbachse / Bahnradius ($1\\,\\text{AE} \\approx 1{,}496 \\cdot 10^{11}\\,\\text{m}$)' },
          { s: '$M$', d: 'Masse des Zentralsterns $[\\text{kg}]$' }
        ],
        rearranged: [
          String.raw`M = \frac{4\pi^2 \cdot a^3}{G \cdot T^2}`,
          String.raw`a = \sqrt[3]{\frac{G \cdot M \cdot T^2}{4\pi^2}}`,
          String.raw`T = 2\pi \cdot \sqrt{\frac{a^3}{G \cdot M}}`
        ],
        pitfall: 'Beim Verhältnis $\\frac{T_1^2}{a_1^3} = \\frac{T_2^2}{a_2^3}$ darfst du Jahre & AE nutzen — sobald aber $G$ und $M$ im Spiel sind, MÜSSEN $T$ in $\\text{s}$ und $a$ in $\\text{m}$ sein!',
        chapterId: 'sec-q1-grav'
      },
      {
        id: 'f-hubarbeit',
        name: 'Hubarbeit im Radialfeld',
        latex: String.raw`\Delta W = G \cdot M \cdot m \cdot \left(\frac{1}{r_A} - \frac{1}{r_E}\right)`,
        when: 'Rakete/Satellit weit weg von der Erde heben (über mehrere $100\\,\\text{km}$, wo $g$ abnimmt!)',
        tags: 'hubarbeit mars mond rakete energie radialfeld potenzial',
        vars: [
          { s: '$r_A$', d: 'Startabstand vom Planetenmittelpunkt (auf Erdoberfläche: $r_A = r_E$)' },
          { s: '$r_E$', d: 'Zielabstand vom Mittelpunkt ($r_E = r_{\\text{Planet}} + h$)' },
          { s: '$\\Delta W$', d: 'Nötige Hubarbeit $[\\text{J}]$' }
        ],
        rearranged: [
          String.raw`W_{\text{bis }\infty} = G \cdot \frac{M \cdot m}{r_A}`
        ],
        pitfall: 'Niemals $m \\cdot g \\cdot h$ bei Satellitenorbits benutzen! $mgh$ gilt nur ganz nah an der Oberfläche, wo das Feld näherungsweise homogen ist.',
        chapterId: 'sec-q1-grav'
      },
      {
        id: 'f-transit',
        name: 'Transitmethode (Exoplaneten)',
        latex: String.raw`\frac{\Delta S}{S_0} = \frac{r_{\text{Planet}}^2}{r_{\text{Stern}}^2}`,
        when: 'Helligkeitsabfall in einer Lichtkurve (Kepler-90, PLATO-Mission) auswerten',
        tags: 'transit exoplanet kepler-90 helligkeit radius fläche plato',
        vars: [
          { s: '$\\frac{\\Delta S}{S_0}$', d: 'Relativer Helligkeitsabfall (z. B. $0{,}01\\,\\% = 10^{-4}$)' },
          { s: '$r_{\\text{Planet}}$', d: 'Radius des verdeckenden Planeten $[\\text{m}]$' },
          { s: '$r_{\\text{Stern}}$', d: 'Radius des Sterns $[\\text{m}]$' }
        ],
        rearranged: [
          String.raw`r_{\text{Planet}} = r_{\text{Stern}} \cdot \sqrt{\frac{\Delta S}{S_0}}`
        ],
        pitfall: 'Die Fläche ist $\\pi r^2$, deshalb kommt beim Auflösen nach $r_{\\text{Planet}}$ unbedingt die WURZEL aus dem Helligkeitsabfall!',
        chapterId: 'sec-q1-grav'
      },
      {
        id: 'f-cap',
        name: 'Plattenkondensator (E-Feld & Kapazität)',
        latex: String.raw`E = \frac{U}{d} \qquad\cdot\qquad C = \frac{Q}{U} = \varepsilon_0 \cdot \varepsilon_r \cdot \frac{A}{d}`,
        when: 'Homogenes E-Feld, Gewitter-Durchschlag, S-Bahn-Taster (Finger $\\Rightarrow \\varepsilon_r\\uparrow \\Rightarrow C\\uparrow$), Regensensor',
        tags: 'kondensator feldstärke kapazität gewitter blitz finger ladung abstand fläche',
        vars: [
          { s: '$E$', d: 'Elektrische Feldstärke $[\\frac{\\text{V}}{\\text{m}} = \\frac{\\text{N}}{\\text{C}}]$' },
          { s: '$C$', d: 'Kapazität $[\\text{F} = \\frac{\\text{C}}{\\text{V}}]$' },
          { s: '$A$', d: 'Überlappende Plattenfläche $[\\text{m}^2]$' },
          { s: '$d$', d: 'Plattenabstand $[\\text{m}]$' }
        ],
        rearranged: [
          String.raw`Q = C \cdot U`,
          String.raw`F_E = q \cdot E = q \cdot \frac{U}{d}`,
          String.raw`d = \frac{\varepsilon_0 \cdot \varepsilon_r \cdot A}{C}`
        ],
        pitfall: 'Immer zuerst prüfen: Ist der Kondensator AM NETZGERÄT ($U = \\text{konst.}$, $Q$ ändert sich) oder ABGEKLEMMT ($Q = \\text{konst.}$, $U$ ändert sich)? Das dreht die komplette Wirkungskette!',
        chapterId: 'sec-q1-cap'
      },
      {
        id: 'f-cap-energy',
        name: 'Kondensator-Energie im E-Feld',
        latex: String.raw`W_{\text{el}} = \frac{1}{2} C \cdot U^2 = \frac{1}{2} Q \cdot U = \frac{Q^2}{2 \cdot C}`,
        when: 'Gespeicherte Feldenergie berechnen (Blitz, Defibrillator, Kamerablitz, Zugarbeit beim Plattenauseinanderziehen)',
        tags: 'energie feldenergie blitz defibrillator arbeit kondensator',
        vars: [
          { s: '$W_{\\text{el}}$', d: 'Gespeicherte elektrische Energie $[\\text{J} = \\text{W}\\cdot\\text{s}]$' },
          { s: 'Wahl der Form', d: 'Batterie AN ($U$ fest): $\\frac{1}{2}CU^2$ · Abgetrennt ($Q$ fest): $\\frac{Q^2}{2C}$!' }
        ],
        rearranged: [
          String.raw`U = \sqrt{\frac{2 \cdot W_{\text{el}}}{C}}`,
          String.raw`w_{\text{el}} = \frac{W_{\text{el}}}{V} = \frac{1}{2} \varepsilon_0 \varepsilon_r \cdot E^2`
        ],
        pitfall: 'Den Faktor $\\frac{1}{2}$ niemals vergessen! Er entsteht, weil die Spannung beim Laden linear von $0$ auf $U$ ansteigt (Dreiecksfläche unter der $U(Q)$-Geraden)!',
        chapterId: 'sec-q1-cap'
      },
      {
        id: 'f-cap-circuits',
        name: 'Parallel- & Reihenschaltung (Kondensatoren vs. Widerstände)',
        latex: String.raw`C_{\parallel} = C_1 + C_2 \quad\cdot\quad \frac{1}{C_{\text{Reihe}}} = \frac{1}{C_1} + \frac{1}{C_2} \qquad \Bigl(\text{Widerstand umgekehrt: } R_{\text{Reihe}} = R_1 + R_2\Bigr)`,
        when: 'Mehrere Kondensatoren oder Widerstände zu $C_{\\text{ges}}$ / $R_{\\text{ges}}$ zusammenfassen und Teilspannungen / Teilladungen berechnen',
        tags: 'parallel reihe schaltung gesamtkapazität widerstand spannungsteiler ladung gemischt',
        vars: [
          { s: 'Parallel ($C_\\parallel$)', d: '$U_1 = U_2 = U_{\\text{ges}}$ (gleich!), $Q_{\\text{ges}} = Q_1 + Q_2$, wie größere Fläche $A\\uparrow$' },
          { s: 'Reihe ($C_{\\text{Reihe}}$)', d: '$Q_1 = Q_2 = Q_{\\text{ges}}$ (Influenz!), $U_{\\text{ges}} = U_1 + U_2$, wie größerer Abstand $d\\uparrow$' },
          { s: 'Widerstände', d: 'Genau UMGEKEHRT: $R_{\\text{Reihe}} = R_1 + R_2$ ($I$ gleich), $\\frac{1}{R_\\parallel} = \\frac{1}{R_1} + \\frac{1}{R_2}$ ($U$ gleich)!' }
        ],
        rearranged: [
          String.raw`C_{\text{Reihe}} = \frac{C_1 \cdot C_2}{C_1 + C_2} \quad (\text{nur für 2 Kondensatoren!})`,
          String.raw`\frac{U_1}{U_2} = \frac{C_2}{C_1} \;\Longrightarrow\; U_1 = U_{\text{ges}} \cdot \frac{C_2}{C_1 + C_2}`,
          String.raw`R_{\parallel} = \frac{R_1 \cdot R_2}{R_1 + R_2}`
        ],
        pitfall: 'DOPPEL-FALLE: 1) Nach $\\frac{1}{C_{\\text{ges}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$ am Ende den KEHRWERT bilden nicht vergessen! 2) In Reihe bekommt der KLEINERE Kondensator die GRÖSSERE Teilspannung (umgekehrt zu Widerständen)!',
        chapterId: 'sec-q1-cap'
      },
      {
        id: 'f-rc',
        name: 'RC-Entladung, Zeitkonstante & Linearisierung',
        latex: String.raw`U(t) = U_0 \cdot e^{-\frac{t}{R \cdot C}} \quad\Longleftrightarrow\quad \ln\!\bigl(U(t)\bigr) = \ln(U_0) - \frac{1}{R \cdot C}\cdot t`,
        when: 'Entlade-/Ladekurve, Zeitkonstante $\\tau = R \\cdot C$ (37 %-Regel), oder Geradensteigung $m$ auswerten',
        tags: 'entladung ladung tau halbwertszeit linearisierung steigung logarithmieren ln',
        vars: [
          { s: '$\\tau$', d: 'Zeitkonstante $\\tau = R \\cdot C$ $[\\text{s}]$ (nach $1\\tau$ noch $37\\,\\%$ von $U_0$)' },
          { s: '$T_{1/2}$', d: 'Halbwertszeit $= \\ln(2) \\cdot R \\cdot C \\approx 0{,}693 \\cdot \\tau$' },
          { s: '$m$', d: 'Steigung der $\\ln(U)$-$t$-Geraden $= -\\frac{1}{R \\cdot C}$ $[\\text{s}^{-1}]$' }
        ],
        rearranged: [
          String.raw`C = -\frac{1}{m \cdot R}`,
          String.raw`R = -\frac{1}{m \cdot C}`,
          String.raw`t = -R \cdot C \cdot \ln\!\left(\frac{U(t)}{U_0}\right)`
        ],
        pitfall: 'KLASSIKER-FALLE: Die Steigung der $\\ln(U)$-Geraden ist $m = -\\frac{1}{R\\cdot C}$, NICHT $-R\\cdot C$! Nach $C$ umgestellt steht $m$ also im NENNER!',
        chapterId: 'sec-q1-cap'
      }
    ]
  },
  {
    id: 'q1-mag',
    badge: 'Q1 · Magnet & Teilchen',
    color: 'purple',
    title: '🟣 Q1 · Magnetfeld & Teilchen in Feldern',
    items: [
      {
        id: 'f-b-field',
        name: 'Magnetfeld (lange Spule & gerader Leiter)',
        latex: String.raw`B_{\text{Spule}} = \mu_0 \cdot \mu_r \cdot \frac{I \cdot N}{l} \qquad\cdot\qquad B_{\text{Leiter}} = \mu_0 \cdot \mu_r \cdot \frac{I}{2\pi \cdot r}`,
        when: 'Magnetische Flussdichte $B$ in einer langen Zylinderspule oder im Abstand $r$ von einem Stromkabel',
        tags: 'spule leiter magnetfeld strom flussdichte tesla',
        vars: [
          { s: '$B$', d: 'Magnetische Flussdichte $[\\text{T}]$' },
          { s: '$N$', d: 'Windungszahl der Spule (dimensionslos)' },
          { s: '$l$', d: 'Länge der Spule $[\\text{m}]$ (nicht Drahtlänge!)' },
          { s: '$r$', d: 'Senkrechter Abstand zum geraden Leiter $[\\text{m}]$' }
        ],
        rearranged: [
          String.raw`I = \frac{B \cdot l}{\mu_0 \cdot \mu_r \cdot N}`
        ],
        pitfall: 'Die Spulenformel gilt für eine LANGE Spule ($l \\gg d$). Für die Feldrichtung: Rechte-Faust-Regel bei technischer Stromrichtung ($+ \\to -$)!',
        chapterId: 'sec-q1-mag'
      },
      {
        id: 'f-lorentz',
        name: 'Lorentzkraft (Teilchen & Stromleiter)',
        latex: String.raw`F_L = q \cdot v \cdot B \qquad\text{bzw.}\qquad F_L = I \cdot l \cdot B`,
        when: 'Bewegte Ladung oder stromdurchflossener Leiter (Leiterschaukel) senkrecht zum B-Feld',
        tags: 'lorentzkraft leiterschaukel parallele leiter handregel uvw kraft',
        vars: [
          { s: '$q$', d: 'Ladung des Teilchens $[\\text{C}]$' },
          { s: '$v$', d: 'Geschwindigkeit senkrecht zu $\\vec{B}$ $[\\frac{\\text{m}}{\\text{s}}]$' },
          { s: '$l$', d: 'Leiterlänge IM Magnetfeld $[\\text{m}]$' }
        ],
        rearranged: [
          String.raw`B = \frac{F_L}{I \cdot l}`,
          String.raw`F_L(\alpha) = q \cdot v \cdot B \cdot \sin(\alpha)`
        ],
        pitfall: 'Steht das Teilchen still ($v = 0$) oder fliegt es PARALLEL zu $\\vec{B}$ ($\\alpha = 0^\\circ$), ist $F_L = 0$! Und die Lorentzkraft ändert NIE den Betrag von $v$, nur die Richtung!',
        chapterId: 'sec-q1-mag'
      },
      {
        id: 'f-gun',
        name: 'Elektronenkanone (Längsbeschleunigung)',
        latex: String.raw`\frac{1}{2} m v_0^2 = q \cdot U_B \;\Longrightarrow\; v_0 = \sqrt{\frac{2 \cdot q \cdot U_B}{m}}`,
        when: 'Startgeschwindigkeit eines Elektrons oder Ions nach Durchlaufen der Beschleunigungsspannung $U_B$',
        tags: 'kanone beschleunigung geschwindigkeit energie spannungsquelle ub',
        vars: [
          { s: '$U_B$', d: 'Beschleunigungsspannung $[\\text{V}]$' },
          { s: '$v_0$', d: 'Austrittsgeschwindigkeit $[\\frac{\\text{m}}{\\text{s}}]$' }
        ],
        rearranged: [
          String.raw`U_B = \frac{m \cdot v_0^2}{2 \cdot q}`,
          String.raw`\frac{q}{m} = \frac{v_0^2}{2 \cdot U_B}`
        ],
        pitfall: 'Der Plattenabstand der Beschleunigungsstrecke kürzt sich raus — für $v_0$ zählt NUR $U_B$! Aber danach immer kurz checken: $v_0 < 0{,}1\\,c$?',
        chapterId: 'sec-q1-mag'
      },
      {
        id: 'f-parabel',
        name: 'Parabelbahn im Quer-E-Feld',
        latex: String.raw`y(x) = \frac{U_A}{4 \cdot d \cdot U_B} \cdot x^2 \qquad\text{bzw.}\qquad y(t) = \frac{q \cdot E}{2 \cdot m} \cdot t^2`,
        when: 'Ablenkung im Plattenkondensator (Braunsche Röhre, Oszilloskop, Tintenstrahldrucker)',
        tags: 'parabel ablenkung querfeld kondensator braunsche röhre oszilloskop',
        vars: [
          { s: '$U_A$', d: 'Ablenkspannung am Quer-Kondensator $[\\text{V}]$' },
          { s: '$U_B$', d: 'Vorherige Beschleunigungsspannung $[\\text{V}]$' },
          { s: '$d$', d: 'Plattenabstand des Ablenkkondensators $[\\text{m}]$' },
          { s: '$x$', d: 'Zurückgelegte Strecke im Kondensator ($0 \\le x \\le l$)' }
        ],
        rearranged: [
          String.raw`\tan(\alpha) = y'(l) = \frac{U_A \cdot l}{2 \cdot d \cdot U_B}`,
          String.raw`y_{\text{Schirm}} = y(l) + s \cdot \tan(\alpha)`
        ],
        pitfall: 'Genialer Fakt: Wenn das Teilchen vorher durch $U_B$ beschleunigt wurde, kürzen sich $q$ und $m$ komplett raus! Hinter den Platten ($x > l$) fliegt es GERADLINIG als Tangente weiter, NICHT als Parabel!',
        chapterId: 'sec-q1-mag'
      },
      {
        id: 'f-circle',
        name: 'Kreisbahn im B-Feld & Fadenstrahlrohr',
        latex: String.raw`r = \frac{m \cdot v}{q \cdot B} \qquad\cdot\qquad \frac{e}{m} = \frac{2 \cdot U_B}{r^2 \cdot B^2}`,
        when: 'Isotope trennen (Argon-38/40, Massenspektrometer), Zyklotron, spezifische Ladung $\\frac{e}{m}$',
        tags: 'kreisbahn radius fadenstrahlrohr massenspektrometer argon zyklotron isotop umlaufzeit',
        vars: [
          { s: '$r$', d: 'Kreisbahnradius $[\\text{m}]$ (Halbkreis-Auftreffpunkt $= 2r$!)' },
          { s: '$B$', d: 'Homogenes Magnetfeld senkrecht zu $\\vec{v}$ $[\\text{T}]$' },
          { s: '$T$', d: 'Umlaufzeit $= \\frac{2\\pi m}{q B}$ (unabhängig von $v$ und $r$!)' }
        ],
        rearranged: [
          String.raw`m = \frac{q \cdot B \cdot r}{v} = \frac{q \cdot B^2 \cdot r^2}{2 \cdot U_B}`,
          String.raw`B = \frac{1}{r} \cdot \sqrt{\frac{2 \cdot m \cdot U_B}{q}}`,
          String.raw`T = \frac{2\pi \cdot m}{q \cdot B}`
        ],
        pitfall: 'Achtung im Massenspektrometer: Gemessen wird oft der DURCHMESSER $D = 2r$ (Halbkreis!), nicht der Radius $r$! Schwerere Isotope fliegen wegen Trägheit den GRÖSSEREN Bogen.',
        chapterId: 'sec-q1-mag'
      },
      {
        id: 'f-wien',
        name: 'Wien-Filter & Hall-Effekt',
        latex: String.raw`F_E = F_L \;\Longrightarrow\; v = \frac{E}{B} = \frac{U}{d \cdot B} \qquad\cdot\qquad U_H = v \cdot B \cdot h`,
        when: 'Gekreuzte E- & B-Felder im Kräftegleichgewicht (geradliniger Flug) oder Magnetfeldmessung mit Hall-Sonde',
        tags: 'wien filter hall geschwindigkeitsfilter gekreuzt sonde gleichgewicht',
        vars: [
          { s: '$v$', d: 'Durchgelassene Geschwindigkeit (unabhängig von $q$ und $m$!)' },
          { s: '$U_H$', d: 'Hall-Spannung quer zur Stromrichtung $[\\text{V}]$' },
          { s: '$h$', d: 'Höhe/Breite des Hall-Plättchens in Richtung der Lorentzkraft $[\\text{m}]$' }
        ],
        rearranged: [
          String.raw`E = v \cdot B`,
          String.raw`U_H = R_H \cdot \frac{I \cdot B}{d_{\text{Dicke}}}`
        ],
        pitfall: 'Der Wien-Filter selektiert NUR nach Geschwindigkeit $v$ — niemals nach Masse $m$! Zu schnelle Teilchen ($F_L > F_E$) werden in Richtung Lorentzkraft abgelenkt.',
        chapterId: 'sec-q1-mag'
      }
    ]
  },
  {
    id: 'q2-ind',
    badge: 'Q2 · Induktion',
    color: 'blue',
    title: '🔵 Q2 · Induktion, Generator & Transformator',
    items: [
      {
        id: 'f-faraday',
        name: 'Magnetischer Fluss & Induktionsgesetz',
        latex: String.raw`\Phi = B \cdot A \cdot \cos(\varphi) \qquad\cdot\qquad U_{\text{ind}} = -N \cdot \frac{\mathrm{d}\Phi}{\mathrm{d}t}`,
        when: 'Immer wenn sich $B$, Fläche $A$ oder Drehwinkel $\\varphi$ zeitlich ändert! (Minuszeichen = Lenzsche Regel)',
        tags: 'fluss faraday induktion lenz winkel wirbelstrom leiter schleife',
        vars: [
          { s: '$\\Phi$', d: 'Magnetischer Fluss $[\\text{Wb} = \\text{V}\\cdot\\text{s} = \\text{T}\\cdot\\text{m}^2]$' },
          { s: '$\\varphi$', d: 'Winkel zwischen $\\vec{B}$ und FLÄCHENNORMALE $\\vec{n}$!' },
          { s: '$N$', d: 'Windungszahl der Induktionsspule' }
        ],
        rearranged: [
          String.raw`U_{\text{ind}} = -N \cdot \left(\dot{B} \cdot A + B \cdot \dot{A}\right)`,
          String.raw`U_{\text{ind, Leiter}} = B \cdot l \cdot v`
        ],
        pitfall: 'WINKEL-FALLE: Steht das Magnetfeld SENKRECHT auf der Spulenfläche, ist der Winkel zur Normalen $\\varphi = 0^\\circ \\Rightarrow \\cos(0^\\circ) = 1$ (maximaler Fluss!), NICHT $90^\\circ$!',
        chapterId: 'sec-q2-ind'
      },
      {
        id: 'f-gen',
        name: 'Generator (rotierende Leiterschleife)',
        latex: String.raw`U_{\text{ind}}(t) = N \cdot \omega \cdot A \cdot B \cdot \sin(\omega t) \qquad\text{mit}\qquad \hat{U} = 2\pi f \cdot N \cdot A \cdot B`,
        when: 'Spule dreht sich mit Frequenz $f$ (Kreisfrequenz $\\omega = 2\\pi f$) im homogenen Magnetfeld',
        tags: 'generator wechselspannung dynamo scheitelspannung effektivwert sinus',
        vars: [
          { s: '$\\hat{U}$', d: 'Scheitelspannung (Amplitude) $[\\text{V}]$' },
          { s: '$U_{\\text{eff}}$', d: 'Effektivspannung $= \\frac{\\hat{U}}{\\sqrt{2}}$ (Steckdose: $230\\,\\text{V}$ eff $\\Rightarrow \\hat{U} \\approx 325\\,\\text{V}$)' },
          { s: '$\\omega$', d: 'Kreisfrequenz $= 2\\pi f = \\frac{2\\pi}{T}$ $[\\text{s}^{-1}]$' }
        ],
        rearranged: [
          String.raw`U_{\text{eff}} = \frac{\hat{U}}{\sqrt{2}}`,
          String.raw`f = \frac{\hat{U}}{2\pi \cdot N \cdot A \cdot B}`
        ],
        pitfall: 'Doppelte Drehzahl ($f \\to 2f$) ändert ZWEI Dinge: Periodendauer $T$ halbiert sich UND Scheitelspannung $\\hat{U}$ verdoppelt sich! Und $\\hat{U}$ ist maximal, wenn $\\Phi = 0$ (Spule parallel zu $\\vec{B}$)!',
        chapterId: 'sec-q2-ind'
      },
      {
        id: 'f-feldspule',
        name: 'Induktionsspule in langer Feldspule',
        latex: String.raw`\left|U_{\text{ind}}\right| = \frac{\mu_0 \cdot \mu_r \cdot N_1 \cdot N_2 \cdot A_2}{l_1} \cdot \left|\frac{\Delta I_1}{\Delta t}\right|`,
        when: 'Strom $I_1$ in äußerer Feldspule (Index 1) ändert sich und induziert Spannung in kleiner innerer Spule (Index 2)',
        tags: 'feldspule induktionsspule stromänderung dreieckstrom sägezahn',
        vars: [
          { s: '$N_1, l_1$', d: 'Windungszahl & Länge der ÄUSSEREN Feldspule' },
          { s: '$N_2, A_2$', d: 'Windungszahl & Querschnittsfläche der INNEREN Induktionsspule' },
          { s: '$\\frac{\\Delta I_1}{\\Delta t}$', d: 'Änderungsrate (Steigung im $I_1$-$t$-Diagramm) $[\\frac{\\text{A}}{\\text{s}}]$' }
        ],
        rearranged: [
          String.raw`\left|\frac{\Delta I_1}{\Delta t}\right| = \frac{\left|U_{\text{ind}}\right| \cdot l_1}{\mu_0 \cdot \mu_r \cdot N_1 \cdot N_2 \cdot A_2}`
        ],
        pitfall: 'Immer die KLEINERE Fläche (meist $A_2$ der inneren Spule!) einsetzen — denn nur durch $A_2$ geht der gemeinsame Fluss!',
        chapterId: 'sec-q2-ind'
      },
      {
        id: 'f-selfind',
        name: 'Selbstinduktion, Induktivität L & Spulenenergie',
        latex: String.raw`L = \mu_0 \cdot \mu_r \cdot \frac{N^2 \cdot A}{l} \qquad\cdot\qquad U_{\text{ind}} = -L \cdot \frac{\mathrm{d}I}{\mathrm{d}t}`,
        when: 'Induktivität $L$ einer Spule berechnen, Ein-/Ausschaltvorgang oder magnetische Feldenergie',
        tags: 'induktivität henry selbstinduktion spule ausschalten energie funken',
        vars: [
          { s: '$L$', d: 'Induktivität $[\\text{H} = \\frac{\\text{V}\\cdot\\text{s}}{\\text{A}}]$ (hängt von $N^2$ ab!)' },
          { s: '$W_{\\text{mag}}$', d: 'Magnetische Feldenergie $= \\frac{1}{2} L I^2$ $[\\text{J}]$' }
        ],
        rearranged: [
          String.raw`W_{\text{mag}} = \frac{1}{2} L \cdot I^2`,
          String.raw`N = \sqrt{\frac{L \cdot l}{\mu_0 \cdot \mu_r \cdot A}}`
        ],
        pitfall: 'Achtung: $N$ steht im QUADRAT ($L \\propto N^2$)! Doppelte Windungszahl bei gleicher Länge $l$ ergibt VIERFACHE Induktivität $L$!',
        chapterId: 'sec-q2-ind'
      },
      {
        id: 'f-trafo',
        name: 'Idealer Transformator (nur Wechselstrom!)',
        latex: String.raw`\frac{U_p}{U_s} = \frac{N_p}{N_s} = \frac{I_s}{I_p} \qquad\text{bei}\qquad P_p = P_s`,
        when: 'Wechselspannung hoch- oder runtertransformieren (Hochspannungsleitung, Ladegerät, Schweißtrafo)',
        tags: 'transformator trafo windungen wechselstrom hochspannung verlust leistung',
        vars: [
          { s: '$U_p, N_p, I_p$', d: 'Primärseite (Eingang / Netz)' },
          { s: '$U_s, N_s, I_s$', d: 'Sekundärseite (Ausgang / Verbraucher)' },
          { s: '$P_{\\text{Verlust}}$', d: 'Leitungsverlust $= I^2 \\cdot R_{\\text{Leitung}}$ (kleines $I \\Rightarrow$ winzige Verluste!)' }
        ],
        rearranged: [
          String.raw`U_s = U_p \cdot \frac{N_s}{N_p}`,
          String.raw`I_p = I_s \cdot \frac{N_s}{N_p}`,
          String.raw`\eta = \frac{P_s}{P_p} = \frac{U_s \cdot I_s}{U_p \cdot I_p}`
        ],
        pitfall: 'Bei Gleichstrom (DC) funktioniert ein Trafo NICHT ($\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} = 0 \\Rightarrow U_s = 0$)! Und Stromstärke verhält sich UMGEKEHRT zu Spannung (hohe Spannung $\\Rightarrow$ kleiner Strom)!',
        chapterId: 'sec-q2-ind'
      },
      {
        id: 'f-impedance',
        name: 'Reale Spule im Wechselstromkreis (Scheinwiderstand)',
        latex: String.raw`Z = \sqrt{R^2 + X_L^2} \qquad\text{mit}\qquad X_L = 2\pi \cdot f \cdot L`,
        when: 'Spule wird erst mit Gleichspannung (liefert $R = \\frac{U_{=}}{I_{=}}$) und dann mit Wechselspannung ($Z = \\frac{U_{\\sim}}{I_{\\sim}}$) gemessen',
        tags: 'scheinwiderstand impedanz reale spule pythagoras wechselstrom blindwiderstand',
        vars: [
          { s: '$R$', d: 'Ohmscher Drahtwiderstand (aus DC-Messung) $[\\Omega]$' },
          { s: '$X_L$', d: 'Induktiver Blindwiderstand $[\\Omega]$' },
          { s: '$Z$', d: 'Gesamt-/Scheinwiderstand $= \\frac{U_{\\text{eff}}}{I_{\\text{eff}}}$ $[\\Omega]$' }
        ],
        rearranged: [
          String.raw`X_L = \sqrt{Z^2 - R^2}`,
          String.raw`L = \frac{\sqrt{Z^2 - R^2}}{2\pi \cdot f}`
        ],
        pitfall: 'Niemals einfach $Z = R + X_L$ addieren! Weil Spannung an $R$ und $L$ um $90^\\circ$ phasenverschoben sind, gilt immer der PYTHAGORAS $Z^2 = R^2 + X_L^2$!',
        chapterId: 'sec-q2-ind'
      }
    ]
  },
  {
    id: 'q2-osc',
    badge: 'Q2 · Schwingung & Daten',
    color: 'amber',
    title: '🟠 Q2 · Schwingungen, Schwingkreis & Auswertung',
    items: [
      {
        id: 'f-pendel',
        name: 'Faden- & Federpendel (Harmonische Schwingung)',
        latex: String.raw`T_{\text{Faden}} = 2\pi \cdot \sqrt{\frac{l}{g}} \qquad\cdot\qquad T_{\text{Feder}} = 2\pi \cdot \sqrt{\frac{m}{D}}`,
        when: 'Mechanische Periodendauer, Ortsfaktor $g$ oder Federkonstante $D$ bestimmen, Analogie zum LC-Kreis',
        tags: 'pendel faden feder periode schwingung rad harmonisch rückstellkraft',
        vars: [
          { s: '$l$', d: 'Fadenlänge $[\\text{m}]$ (Masse $m$ spielt beim Fadenpendel KEINE Rolle!)' },
          { s: '$D$', d: 'Federkonstante / Richtgröße $[\\frac{\\text{N}}{\\text{m}}]$ (auch $k$ genannt)' },
          { s: '$y(t)$', d: 'Elongation $= \\hat{y} \\cdot \\sin(\\omega t)$ mit $\\omega = \\frac{2\\pi}{T}$' }
        ],
        rearranged: [
          String.raw`g = \frac{4\pi^2 \cdot l}{T^2}`,
          String.raw`D = \frac{4\pi^2 \cdot m}{T^2}`,
          String.raw`v_{\max} = \omega \cdot \hat{y} \quad\cdot\quad a_{\max} = \omega^2 \cdot \hat{y}`
        ],
        pitfall: 'TASCHENRECHNER-ALARM: Für $\\sin(\\omega t)$ und $\\cos(\\omega t)$ muss der GTR unbedingt auf RAD (Bogenmaß) stehen! Und beim Fadenpendel gilt die Formel nur für kleine Winkel ($\\alpha < 10^\\circ$).',
        chapterId: 'sec-q2-lc'
      },
      {
        id: 'f-thomson',
        name: 'Thomsonsche Schwingungsgleichung',
        latex: String.raw`T = 2\pi \cdot \sqrt{L \cdot C} \qquad\cdot\qquad f_0 = \frac{1}{2\pi \cdot \sqrt{L \cdot C}}`,
        when: 'Eigenfrequenz / Resonanzfrequenz jedes LC-Schwingkreises (S-Bahn-Taster, Metalldetektor, Ampelschleife, Radio)',
        tags: 'thomson schwingkreis resonanz eigenfrequenz sbahn taster metalldetektor ampel',
        vars: [
          { s: '$L$', d: 'Induktivität der Spule $[\\text{H}]$' },
          { s: '$C$', d: 'Kapazität des Kondensators $[\\text{F}]$' },
          { s: '$f_0$', d: 'Eigen-/Resonanzfrequenz $[\\text{Hz}]$' }
        ],
        rearranged: [
          String.raw`L = \frac{1}{4\pi^2 \cdot f_0^2 \cdot C}`,
          String.raw`C = \frac{1}{4\pi^2 \cdot f_0^2 \cdot L}`,
          String.raw`\omega_0 = \frac{1}{\sqrt{L \cdot C}}`
        ],
        pitfall: 'Wegen der Wurzel gilt: Vervierfachst du $C$ (z. B. $4C$), HALBIERT sich $f_0$ nur (Faktor $\\frac{1}{2}$)! Und bei der Eingabe in den Taschenrechner den kompletten Nenner $2\\pi\\sqrt{LC}$ in KLAMMERN setzen!',
        chapterId: 'sec-q2-lc'
      },
      {
        id: 'f-reactance',
        name: 'Blindwiderstände (Resonanz-Herleitung)',
        latex: String.raw`X_L = 2\pi \cdot f \cdot L \qquad\cdot\qquad X_C = \frac{1}{2\pi \cdot f \cdot C}`,
        when: 'Herleitung der Thomsonschen Gleichung über $X_L = X_C$ (Standard-Klausuraufgabe, 4 BE!)',
        tags: 'herleitung blindwiderstand resonanz kondensator spule wechselstrom',
        vars: [
          { s: '$X_L$', d: 'Spule bremst HOHE Frequenzen (Tiefpass)' },
          { s: '$X_C$', d: 'Kondensator bremst TIEFE Frequenzen (Hochpass)' }
        ],
        rearranged: [
          String.raw`X_L = X_C \;\Longrightarrow\; 2\pi f_0 L = \frac{1}{2\pi f_0 C} \;\Longrightarrow\; f_0^2 = \frac{1}{4\pi^2 L C}`
        ],
        pitfall: 'Im Reihenschwingkreis heben sich $X_L$ und $X_C$ bei Resonanz gegenseitig auf ($Z = R$ minimal $\\Rightarrow$ Strom $I$ MAXIMAL!).',
        chapterId: 'sec-q2-lc'
      },
      {
        id: 'f-lc-energy',
        name: 'Schwingkreis-Energie & Dämpfung',
        latex: String.raw`\frac{1}{2} C U_{\max}^2 = \frac{1}{2} L I_{\max}^2 \qquad\cdot\qquad \delta = \frac{R}{2 \cdot L}`,
        when: 'Maximalstrom $I_{\\max}$ aus $U_{\\max}$ bestimmen ODER gedämpfte Schwingung auswerten',
        tags: 'energie maximalstrom dämpfung kriechfall schwingfall schwingkreis widerstand',
        vars: [
          { s: '$U_{\\max}, I_{\\max}$', d: 'Amplituden sind zeitlich um $\\frac{T}{4}$ ($90^\\circ$) versetzt!' },
          { s: '$\\delta$', d: 'Abklingkonstante in $U(t) = U_0 \\cdot e^{-\\delta t} \\cdot \\cos(\\omega t)$' }
        ],
        rearranged: [
          String.raw`I_{\max} = U_{\max} \cdot \sqrt{\frac{C}{L}}`,
          String.raw`U_{\max} = I_{\max} \cdot \sqrt{\frac{L}{C}}`
        ],
        pitfall: 'Wenn $U$ maximal ist, ist $I = 0$ (und umgekehrt!). Im realen Kreis wandelt der ohmsche Widerstand $R$ bei jeder Periode Energie in Wärme um.',
        chapterId: 'sec-q2-lc'
      },
      {
        id: 'f-lin',
        name: 'Linearisierungs-Rezepte (Messreihen)',
        latex: String.raw`T^2 = (4\pi^2 L) \cdot C \quad\cdot\quad \frac{1}{f^2} = \frac{4\pi^2}{D} \cdot m \quad\cdot\quad \ln(U) = \ln(U_0) - \frac{1}{RC}\,t`,
        when: 'Messreihe in eine Gerade $y = m \\cdot x + b$ verwandeln, um $L$, $D$, $C$, $g$ oder $h$ aus der Steigung abzulesen',
        tags: 'linearisierung gerade steigung auswertung grafik diagramm messwerte',
        vars: [
          { s: 'Wurzel-Formel', d: 'Beide Seiten QUADRIEREN ($T \\propto \\sqrt{x} \\Rightarrow T^2$ über $x$ auftragen!)' },
          { s: '$e$-Funktion', d: 'Beide Seiten LOGARITHMIEREN ($U = U_0 e^{-kt} \\Rightarrow \\ln(U)$ über $t$ auftragen!)' },
          { s: 'Kehrwert', d: 'Über $\\frac{1}{x}$ auftragen ($y \\propto \\frac{1}{x} \\Rightarrow y$ über $\\frac{1}{x}$ wird Gerade!)' }
        ],
        rearranged: [
          String.raw`m = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}`
        ],
        pitfall: 'Steigungsdreieck immer MÖGLICHST GROSS an der Ausgleichsgeraden ablesen (nicht zwei nah beieinander liegende Messpunkte nehmen) — und Einheiten mitquadrieren ($\\text{kHz}^2 = 10^6\\,\\text{Hz}^2$)!',
        chapterId: 'sec-q2-lin'
      }
    ]
  },
  {
    id: 'q3-waves',
    badge: 'Q3 · Wellen & Licht',
    color: 'rose',
    title: '🌹 Q3 · Wellen, Brechung, Doppler & Interferenz',
    items: [
      {
        id: 'f-wave',
        name: 'Wellengleichung & Ausbreitung',
        latex: String.raw`v = \lambda \cdot f = \frac{\lambda}{T} \qquad\cdot\qquad y(x,t) = \hat{y} \cdot \sin\!\left(2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right)`,
        when: 'Fortschreitende harmonische Welle, Momentaufnahme ($y$-$x$-Diagramm) vs. Zeitschrieb ($y$-$t$-Diagramm)',
        tags: 'welle wellengleichung frequenz wellenlänge ausbreitung transversal longitudinal',
        vars: [
          { s: '$v$', d: 'Ausbreitungs-/Phasengeschwindigkeit $[\\frac{\\text{m}}{\\text{s}}]$ (hängt NUR vom Medium ab!)' },
          { s: '$\\lambda$', d: 'Wellenlänge $[\\text{m}]$ (Abstand Berg zu Berg im $y$-$x$-Bild)' },
          { s: '$T, f$', d: 'Periodendauer $[\\text{s}]$ & Frequenz $f = \\frac{1}{T}$ $[\\text{Hz}]$ (hängt NUR von der Quelle ab!)' }
        ],
        rearranged: [
          String.raw`\lambda = \frac{v}{f}`,
          String.raw`f = \frac{v}{\lambda}`
        ],
        pitfall: 'Wellen transportieren ENERGIE, aber keine Materie! Und Achtung beim Diagramm-Lesen: Steht $x$ an der Achse, liest du $\\lambda$ ab; steht $t$ an der Achse, liest du $T$ ab!',
        chapterId: 'sec-q3-waves'
      },
      {
        id: 'f-refract',
        name: 'Brechungsgesetz (Snellius) & Totalreflexion',
        latex: String.raw`\frac{\sin(\alpha)}{\sin(\beta)} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2} = \frac{n_2}{n_1} \qquad\cdot\qquad \sin(\alpha_g) = \frac{v_1}{v_2} = \frac{n_2}{n_1}`,
        when: 'Übergang zwischen zwei Medien (Licht Luft↔Glas/Wasser, Glasfaser, Schall warm↔kalt)',
        tags: 'brechung snellius totalreflexion glasfaser schall licht brechzahl grenzwinkel',
        vars: [
          { s: '$\\alpha, \\beta$', d: 'Einfalls- & Brechungswinkel immer zum LOT gemessen (DEG!)' },
          { s: '$n$', d: 'Optische Brechzahl $n = \\frac{c}{v}$ (Luft $\\approx 1$, Wasser $1{,}33$, Glas $1{,}5$)' },
          { s: '$\\alpha_g$', d: 'Grenzwinkel der Totalreflexion (nur wenn $v_2 > v_1$, also Übergang ins SCHNELLERE Medium!)' }
        ],
        rearranged: [
          String.raw`\sin(\beta) = \frac{v_2}{v_1} \cdot \sin(\alpha)`,
          String.raw`\alpha_g = \arcsin\!\left(\frac{n_2}{n_1}\right)`
        ],
        pitfall: 'GEGENSATZ LICHT vs. SCHALL: Licht wird im dichteren Medium (Glas/Wasser) LANGSAMER $\\Rightarrow$ zum Lot hin. Schall wird im dichteren Medium (Wasser/Stahl) SCHNELLER $\\Rightarrow$ vom Lot weg! Die Frequenz $f$ bleibt IMMER konstant!',
        chapterId: 'sec-q3-waves'
      },
      {
        id: 'f-doppler',
        name: 'Dopplereffekt & Schwebung',
        latex: String.raw`f_B = \frac{f_0}{1 \pm \frac{v_Q}{v}} \qquad\cdot\qquad f_{\text{Schweb}} = \left|f_1 - f_2\right|`,
        when: 'Bewegte Schallquelle (Krankenwagen, Ultraschall-Blutfluss, Stern-Rotverschiebung) oder zwei leicht verstimmte Töne',
        tags: 'schwebung doppler sirene krankenwagen ultraschall rotverschiebung frequenz',
        vars: [
          { s: '$f_0$', d: 'Sendefrequenz der Quelle $[\\text{Hz}]$' },
          { s: '$f_B$', d: 'Vom Beobachter gehörte Frequenz $[\\text{Hz}]$' },
          { s: '$v_Q$', d: 'Geschwindigkeit der Quelle; $v$ = Schallgeschwindigkeit im Medium' }
        ],
        rearranged: [
          String.raw`f_{B,\text{annähernd}} = \frac{f_0}{1 - \frac{v_Q}{v}} \quad (\text{höher!})`,
          String.raw`f_{B,\text{entfernend}} = \frac{f_0}{1 + \frac{v_Q}{v}} \quad (\text{tiefer!})`,
          String.raw`f_{B,\text{bewegter Beobachter}} = f_0 \cdot \left(1 \pm \frac{v_B}{v}\right)`
        ],
        pitfall: 'Vorzeichen-Check mit dem gesunden Menschenverstand: Kommt der Krankenwagen auf dich ZU, ist der Ton HÖHER $\\Rightarrow$ Nenner muss KLEINER als 1 sein ($1 - \\frac{v_Q}{v}$)!',
        chapterId: 'sec-q3-waves'
      },
      {
        id: 'f-standing',
        name: 'Stehende Welle & EM-Mikrowellen',
        latex: String.raw`\Delta x = \frac{\lambda}{2} \;\Longrightarrow\; \lambda = 2 \cdot \Delta x \qquad\cdot\qquad c = \lambda \cdot f`,
        when: 'Abstand zweier benachbarter Maxima oder Knoten vor einer Metallplatte (Mikrowelle, Gitarrensaite, Resonator)',
        tags: 'stehende welle metallplatte mikrowelle bluetooth dipol knoten bauch reflexion',
        vars: [
          { s: '$\\Delta x$', d: 'Abstand zweier benachbarter Bäuche ODER zweier benachbarter Knoten $[\\text{m}]$' },
          { s: '$f$', d: 'Frequenz der EM-Welle (mit $c = 3{,}00 \\cdot 10^8\\,\\frac{\\text{m}}{\\text{s}}$)' }
        ],
        rearranged: [
          String.raw`f = \frac{c}{2 \cdot \Delta x}`,
          String.raw`l_{\text{Saite}} = n \cdot \frac{\lambda}{2}`
        ],
        pitfall: 'FAKTOR-2-FALLE: Der Abstand von Maximum zu Maximum ist NICHT $\\lambda$, sondern $\\frac{\\lambda}{2}$! Und warum wird das Minimum im Versuch nicht exakt $0$? Weil die reflektierte Welle durch den längeren Weg etwas schwächer ist.',
        chapterId: 'sec-q3-light'
      },
      {
        id: 'f-interf',
        name: 'Interferenz (Konstruktiv / Destruktiv)',
        latex: String.raw`\text{Max: }\Delta s = n \cdot \lambda \qquad\cdot\qquad \text{Min: }\Delta s = \left(n + \frac{1}{2}\right)\lambda`,
        when: 'Zwei kohärente Quellen überlagern sich (Doppelspalt, Noise-Cancelling-Kopfhörer, Zwei-Lautsprecher-Versuch)',
        tags: 'interferenz konstruktiv destruktiv gangunterschied phase kohärenz noise cancelling',
        vars: [
          { s: '$\\Delta s$', d: 'Gangunterschied (Wegdifferenz $|s_1 - s_2|$) $[\\text{m}]$' },
          { s: '$n$', d: 'Ordnung ($n = 0, 1, 2, \\dots$)' },
          { s: '$\\Delta\\varphi$', d: 'Phasendifferenz $= \\frac{2\\pi}{\\lambda}\\Delta s$' }
        ],
        rearranged: [
          String.raw`\Delta\varphi_{\text{Max}} = n \cdot 2\pi \quad\cdot\quad \Delta\varphi_{\text{Min}} = (2n + 1)\cdot\pi`
        ],
        pitfall: 'Interferenz tritt nur bei KOHÄRENTEN Wellen (gleiche Frequenz $f$, konstante Phasenbeziehung) auf — deshalb nimmt man einen Laser oder teilt eine Quelle am Doppelspalt.',
        chapterId: 'sec-q3-light'
      },
      {
        id: 'f-doubleslit',
        name: 'Doppelspalt (Young — Maxima & Minima)',
        latex: String.raw`\text{Max: }\sin(\alpha_n) = \frac{n \cdot \lambda}{d} \qquad\cdot\qquad \text{Min: }\sin(\alpha_k) = \frac{\left(k + \frac{1}{2}\right)\lambda}{d}`,
        when: 'Zwei kohärente Spalte im Abstand $d$: breite, weiche $\\cos^2$-Interferenzstreifen (Maxima UND Minima berechnen!)',
        tags: 'doppelspalt young interferenz streifen minimum maximum kleinwinkel spaltabstand',
        vars: [
          { s: '$d$', d: 'Spaltmittenabstand der beiden Spalte $[\\text{m}]$' },
          { s: '$a_n$', d: 'Abstand des $n$-ten Maximums vom $0.$ Maximum auf dem Schirm $[\\text{m}]$' },
          { s: '$e$', d: 'Abstand Doppelspalt ↔ Schirm $[\\text{m}]$' },
          { s: '$k$', d: 'Minimum-Index: $1.$ Minimum hat $k = 0 \\Rightarrow \\Delta s = \\frac{1}{2}\\lambda$!' }
        ],
        rearranged: [
          String.raw`a_n \approx \frac{n \cdot \lambda \cdot e}{d} \quad (\text{für }\alpha < 10^\circ)`,
          String.raw`\lambda \approx \frac{a_n \cdot d}{n \cdot e}`,
          String.raw`d \approx \frac{n \cdot \lambda \cdot e}{a_n}`,
          String.raw`a_{\text{Min},1} \approx \frac{\lambda \cdot e}{2 \cdot d}`
        ],
        pitfall: 'DOPPELSPALT-FALLE: Das $1.$ dunkle Minimum liegt bei $\\Delta s = \\frac{1}{2}\\lambda$ ($k=0$), NICHT bei $\\frac{3}{2}\\lambda$! Und verglichen mit einem Gitter (gleiches $d$): Maxima liegen am SELBEN Ort, sind beim Doppelspalt aber breit und weich ($\\cos^2$) statt messerscharf!',
        chapterId: 'sec-q3-light'
      },
      {
        id: 'f-grating',
        name: 'Optisches Gitter (CD / DVD / Spektroskopie)',
        latex: String.raw`\sin(\alpha) = \frac{n \cdot \lambda}{d} \qquad\cdot\qquad \tan(\alpha) = \frac{a}{e} \qquad\cdot\qquad d = \frac{n \cdot \lambda}{\sin(\alpha)}`,
        when: 'Viele Spalte ($N \\gg 2$): extrem scharfe, helle Hauptmaxima, Wellenlänge $\\lambda$ oder CD-/DVD-Spurabstand $d$ bestimmen',
        tags: 'gitter cd dvd bluray spaltabstand beugung spektrum winkel gitterkonstante',
        vars: [
          { s: '$d$', d: 'Gitterkonstante $[\\text{m}]$ (bei $500\\,\\frac{\\text{Spalte}}{\\text{mm}}$: $d = \\frac{1\\,\\text{mm}}{500} = 2\\,\\mu\\text{m}$)' },
          { s: '$a$', d: 'Abstand des $n$-ten Maximums vom $0.$ Maximum auf dem Schirm $[\\text{m}]$' },
          { s: '$e$', d: 'Abstand Gitter ↔ Schirm $[\\text{m}]$' },
          { s: '$n$', d: 'Beugungsordnung ($1, 2, 3, \\dots$)' }
        ],
        rearranged: [
          String.raw`\alpha = \arctan\!\left(\frac{a}{e}\right)`,
          String.raw`\lambda = \frac{d \cdot \sin(\alpha)}{n}`,
          String.raw`n_{\max} = \left\lfloor \frac{d}{\lambda} \right\rfloor \quad (\text{da }\sin\alpha \le 1)`
        ],
        pitfall: 'CD-KLAUSUR-FALLE: Beim Auflösen nach $d$ wird GETEILT ($d = \\frac{n\\lambda}{\\sin\\alpha}$), NICHT multipliziert! Und bei großen Winkeln ($\\alpha > 10^\\circ$, typisch für CD/Gitter!) NICHT $\\sin\\alpha \\approx \\tan\\alpha$ schummeln, sondern erst exakt $\\alpha = \\arctan(\\frac{a}{e})$ ausrechnen (GTR auf DEG)!',
        chapterId: 'sec-q3-light'
      }
    ]
  }
];

// ==================== ENTSCHEIDUNGSBAUM, QUICK-FILTERS & KLAUSUR-WERKZEUGE ====================
window.PHYSIK_REFERENCE_TOOLS = {
  decisionTree: [
    {
      id: 'dt-space',
      icon: '🛰️',
      title: 'Planet, Satellit oder Exoplanet',
      subtitle: 'Kreisbahn, Umlaufzeit, Rakete, Lichtkurve',
      branches: [
        { label: 'Kreisbahn / Geschwindigkeit $v$?', formulaIds: ['f-grav', 'f-G'] },
        { label: 'Umlaufzeit $T$ / Sternmasse $M$?', formulaIds: ['f-kepler3', 'f-G'] },
        { label: 'Rakete weit weg heben?', formulaIds: ['f-hubarbeit', 'f-G'] },
        { label: 'Helligkeitsabfall (Transit)?', formulaIds: ['f-transit'] }
      ]
    },
    {
      id: 'dt-particle',
      icon: '⚡',
      title: 'Elektron oder Ion in Feldern',
      subtitle: 'Kanone, Parabel, Kreisbahn, Filter',
      branches: [
        { label: 'Wird beschleunigt ($U_B$)?', formulaIds: ['f-gun', 'f-e-me', 'f-c-g'] },
        { label: 'Quer-E-Feld (Kondensator)?', formulaIds: ['f-parabel', 'f-cap'] },
        { label: 'Kreisbahn im B-Feld / Isotope?', formulaIds: ['f-circle', 'f-lorentz'] },
        { label: 'E- & B-Feld gekreuzt (gerade)?', formulaIds: ['f-wien', 'f-lorentz'] }
      ]
    },
    {
      id: 'dt-circuit',
      icon: '🔌',
      title: 'Kondensator, Spule & Induktion',
      subtitle: 'RC-Kurve, Generator, Trafo, Schwingkreis',
      branches: [
        { label: 'Kondensator / Parallel & Reihe / RC?', formulaIds: ['f-cap', 'f-cap-circuits', 'f-cap-energy', 'f-rc'] },
        { label: 'Spannung entsteht (Induktion)?', formulaIds: ['f-faraday', 'f-gen', 'f-feldspule'] },
        { label: 'Trafo / Reale Spule / Selbstinduktion?', formulaIds: ['f-trafo', 'f-selfind', 'f-impedance'] },
        { label: 'LC-Schwingkreis / S-Bahn-Sensor?', formulaIds: ['f-thomson', 'f-reactance', 'f-lc-energy'] }
      ]
    },
    {
      id: 'dt-waves',
      icon: '🌊',
      title: 'Wellen, Licht, Schall & Auswertung',
      subtitle: 'Brechung, Doppler, Gitter/CD, Messreihe',
      branches: [
        { label: 'Brechung / Totalreflexion / Glasfaser?', formulaIds: ['f-refract', 'f-wave'] },
        { label: 'Bewegte Quelle (Sirene / Ultraschall)?', formulaIds: ['f-doppler', 'f-wave'] },
        { label: 'Doppelspalt, Gitter, CD, Mikrowelle?', formulaIds: ['f-doubleslit', 'f-grating', 'f-standing', 'f-interf'] },
        { label: 'Messwerte linearisieren (Gerade)?', formulaIds: ['f-lin', 'f-rc', 'f-pendel'] }
      ]
    }
  ],
  prefixes: [
    { sym: 'G', name: 'Giga', exp: 9, ex: '10^9' },
    { sym: 'M', name: 'Mega', exp: 6, ex: '10^6' },
    { sym: 'k', name: 'Kilo', exp: 3, ex: '10^3' },
    { sym: 'c', name: 'Zenti', exp: -2, ex: '10^{-2}' },
    { sym: 'm', name: 'Milli', exp: -3, ex: '10^{-3}' },
    { sym: 'µ', name: 'Mikro', exp: -6, ex: '10^{-6}' },
    { sym: 'n', name: 'Nano', exp: -9, ex: '10^{-9}' },
    { sym: 'p', name: 'Piko', exp: -12, ex: '10^{-12}' }
  ],
  cheatSheets: [
    {
      icon: '🧮',
      title: 'Taschenrechner: RAD vs. DEG',
      items: [
        '<strong>RAD (Bogenmaß):</strong> Immer bei Zeitfunktionen mit $\\omega t$ — also Generator $U(t) = \\hat{U}\\sin(\\omega t)$, Pendel $y(t) = \\hat{y}\\sin(\\omega t)$ und Wellengleichung $y(x,t)$!',
        '<strong>DEG (Gradmaß):</strong> Immer bei Winkeln in Grad — also Optik/Brechung $\\sin(\\alpha)$, Gitter $\\alpha = \\arctan(\\frac{a}{e})$ und Fluss $\\cos(\\varphi)$!'
      ]
    },
    {
      icon: '🖐️',
      title: '3-Finger-Regel (UVW) & Faustregel',
      items: [
        '<strong>Linke Hand</strong> für <strong>Elektronen ($-$)</strong>, <strong>Rechte Hand</strong> für <strong>Protonen / techn. Strom ($+$)</strong>.',
        '<strong>Daumen = Ursache</strong> (Bewegung $\\vec{v}$ bzw. $I$), <strong>Zeigefinger = Vermittler</strong> (Magnetfeld $\\vec{B}$, N → S), <strong>Mittelfinger = Wirkung</strong> (Lorentzkraft $\\vec{F}_L$).',
        '<strong>Faustregel Spule:</strong> Finger in techn. Stromrichtung ($+ \\to -$) $\\Rightarrow$ Daumen zeigt zum magnetischen Nordpol!'
      ]
    },
    {
      icon: '📝',
      title: 'Berlin-LK Operatoren-Übersetzer',
      items: [
        '<strong>Erläutern / Begründen:</strong> Immer eine klare <strong>Ursache-Wirkungs-Kette</strong> mit der passenden Formel nennen (z. B. $\\varepsilon_r\\uparrow \\Rightarrow C\\uparrow \\Rightarrow f_0\\downarrow \\Rightarrow I\\downarrow$)!',
        '<strong>Herleiten:</strong> Mit dem Grundgesetz aus dem Tafelwerk starten (z. B. $F_G = F_Z$ oder $X_L = X_C$) und jeden Umformungsschritt hinschreiben.',
        '<strong>Beurteilen / Diskutieren:</strong> Messfehler-Richtung begründen (z. B. $e$ zu groß $\\Rightarrow \\alpha$ zu klein $\\Rightarrow d$ zu groß) + Vergleich mit Literaturwert!'
      ]
    }
  ]
};
