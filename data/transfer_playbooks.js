// ==================== YUNO-STYLE CAUSE-EFFECT FLOWS & TRANSFER PLAYBOOKS (TRUE LATEX!) ====================
window.SCRIPT_CHAPTERS = [
  {
    id: 'sec-q1-grav',
    pill: 'Q1 · Kapitel 1',
    pillClass: 'green',
    title: 'Gravitation, Keplersche Gesetze & Exoplaneten',
    aha: 'Ein einziges Prinzip trägt das ganze Universum: Die Gravitationskraft ist die Radialkraft der Umlaufbahn — und weil sich die eigene Masse $m$ wegkürzt, bestimmt allein der Bahnradius $r$ das Tempo!',
    intuitions: [
      { icon: '⚖️', title: 'Masse $m$ kürzt sich weg', text: 'Ein Staubkorn und eine Raumstation fliegen im selben Abstand $r$ exakt gleich schnell.' },
      { icon: '🐢', title: 'Weiter außen = langsamer', text: 'Aus $F_G = F_R$ folgt $v \\propto \\frac{1}{\\sqrt{r}}$ und $T^2 \\propto r^3$. Äußere Planeten brauchen überproportional länger.' },
      { icon: '🌑', title: 'Transit = Schattenfläche', text: 'Verdunkelung $\\frac{\\Delta S}{S_0} = \\frac{r_P^2}{r_S^2}$ — reine Kreisflächen-Geometrie!' }
    ],
    cinemaId: 'cinema-grav',
    labId: 'lab-grav',
    causeFlow: {
      title: 'Kausalkette: Weltraumteleskop außerhalb der Erdbahn',
      normalLabel: 'Kepler-Teleskop (ohne Erdhilfe)',
      altLabel: 'Was wäre wenn? PLATO am Punkt L₂!',
      normal: [
        { k: '1 · Start', t: 'Größerer Bahnradius $r$', d: 'Kepler kreist weiter außen als die Erde ($150{,}1$ vs. $149{,}6\\,\\text{Mio. km}$).' },
        { k: '2 · Kraft', t: 'Schwächere Gravitation', d: '$F_G \\propto \\frac{1}{r^2}$ nimmt nach außen quadratisch ab.' },
        { k: '3 · Tempo', t: 'Kleineres Bahntempo $v$', d: 'Wegen $v \\propto \\frac{1}{\\sqrt{r}}$ läuft Kepler langsamer als die Erde.' },
        { k: '4 · Folge', t: 'Abstand wächst stetig', d: 'Die Erde zieht davon — das Teleskop fällt jedes Jahr weiter zurück.' }
      ],
      alt: [
        { k: '1 · Position', t: 'Exakt hinter der Erde ($L_2$)', d: 'PLATO liegt auf der Linie Sonne–Erde ($1{,}5\\,\\text{Mio. km}$ hinter der Erde).' },
        { k: '2 · Zusatzkraft', t: 'Erde + Sonne ziehen gemeinsam', d: '$F_{\\text{ges}} = F_{\\text{Sonne}} + F_{\\text{Erde}} = 12{,}50\\,\\text{N} + 0{,}38\\,\\text{N} = 12{,}88\\,\\text{N}$!' },
        { k: '3 · Effekt', t: 'Höhere Radialkraft $F_R$', d: 'Durch den Extra-Zug der Erde kann PLATO trotz größerem $r$ schneller kreisen.' },
        { k: '4 · Folge', t: 'Synchron mit der Erde!', d: 'Umlaufzeit beträgt exakt $365\\,\\text{Tage}$ — PLATO bleibt dauerhaft im Erdschatten!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #1',
      title: 'Neues Problem: GPS-Satellit auf eine höhere Umlaufbahn bringen',
      scenario: 'In der Klausur soll ein Satellit von einer niedrigen Umlaufbahn ($r_1$) auf eine doppelt so hohe Bahn ($r_2 = 2 \\cdot r_1$) verschoben werden. Du hast dein Tafelwerk — wie analysierst du das neue Problem Schritt für Schritt?',
      steps: [
        {
          q: 'Schritt 1 (System-Diagnose): Wie verändert sich die Bahngeschwindigkeit $v$ des Satelliten, sobald er auf der höheren Kreisbahn $r_2 = 2 \\cdot r_1$ stabil kreist?',
          options: [
            { text: 'Sie wird KLEINER (um den Faktor $\\frac{1}{\\sqrt{2}} \\approx 71\\,\\%$), weil die Gravitation weiter außen schwächer zieht ($v \\propto \\frac{1}{\\sqrt{r}}$).', ok: true, fb: 'Genau! Viele denken intuitiv „höher = schneller“, aber auf höheren stabilen Bahnen ist man immer langsamer.' },
            { text: 'Sie wird doppelt so groß, weil der Kreisumfang doppelt so lang ist.', ok: false, fb: 'Vorsicht Falle: Der Umfang wächst zwar, aber die Zeit $T$ wächst noch stärker ($T \\propto r^{3/2}$) $\\Rightarrow v = \\frac{2\\pi r}{T}$ sinkt!' },
            { text: 'Sie bleibt gleich, weil sich die Satellitenmasse $m$ nicht geändert hat.', ok: false, fb: '$m$ kürzt sich zwar raus, aber $r$ steht im Nenner von $v = \\sqrt{\\frac{G \\cdot M}{r}}$!' }
          ]
        },
        {
          q: 'Schritt 2 (Tafelwerk-Wahl): Welches Werkzeug aus dem Tafelwerk nutzt du, um die nötige Hubarbeit $\\Delta W$ für den Aufstieg von $r_1$ nach $r_2$ zu berechnen?',
          options: [
            { text: 'Hubarbeit im Radialfeld: $\\Delta W = G \\cdot M \\cdot m \\cdot \\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right)$ — weil $g$ in großer Höhe nicht mehr konstant $9{,}81\\,\\frac{\\text{m}}{\\text{s}^2}$ ist!', ok: true, fb: 'Volltreffer! $m \\cdot g \\cdot h$ gilt nur ganz dicht am Erdboden; im Weltraum brauchst du immer die Radialfeld-Formel.' },
            { text: 'Einfach $\\Delta W = m \\cdot g \\cdot (r_2 - r_1)$ mit $g = 9{,}81\\,\\frac{\\text{m}}{\\text{s}^2}$.', ok: false, fb: 'Achtung: In großer Höhe nimmt die Erdanziehung mit $\\frac{1}{r^2}$ ab — $g = 9{,}81$ gilt nur nahe der Erdoberfläche!' },
            { text: 'Das 3. Keplersche Gesetz $\\frac{T_1^2}{a_1^3} = \\frac{T_2^2}{a_2^3}$.', ok: false, fb: 'Kepler liefert dir die neue Umlaufzeit $T_2$, aber keine Energie/Arbeit in Joule.' }
          ]
        },
        {
          q: 'Schritt 3 (Folge vorhersagen): Wie ändert sich die Umlaufzeit $T$ des Satelliten bei Verdopplung des Radius ($r_2 = 2 \\cdot r_1$)?',
          options: [
            { text: '$T$ wird um den Faktor $\\sqrt{2^3} = \\sqrt{8} \\approx 2{,}83$-mal so groß (aus $T^2 \\propto r^3$).', ok: true, fb: 'Stark! Du hast das Muster komplett übertragen — genau so löst man jede unbekannte Satelliten-, Mond- oder Exoplaneten-Aufgabe.' },
            { text: '$T$ verdoppelt sich exakt.', ok: false, fb: 'Fast — aber wegen $T^2 \\propto r^3$ gilt $T \\propto \\sqrt{r^3}$, also $\\sqrt{8} \\approx 2{,}83$!' }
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
    aha: 'Ein Kondensator speichert Energie in einem homogenen Feld zwischen zwei Platten. Entscheidend in jeder Klausur ist eine einzige Frage: Bleibt die Batterie dran ($U$ fest) oder ist sie abgetrennt ($Q$ fest)?',
    intuitions: [
      { icon: '🔋', title: 'Batterie AN vs. ABGETRENNT', text: 'Batterie dran $\\Rightarrow U = \\text{const.}$ ($Q$ passt sich an). Abgetrennt $\\Rightarrow Q$ gefangen ($U$ ändert sich!).' },
      { icon: '💧', title: 'Dielektrikum = Ladungs-Booster', text: 'Ein Isolator (Glas, Wasser $\\varepsilon_r \\approx 80$) polarisiert sich im Feld $\\Rightarrow C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}$ steigt stark an.' },
      { icon: '⏱️', title: 'Zeitkonstante $\\tau = R \\cdot C$', text: 'Nach $t = \\tau$ fällt $U(t)$ beim Entladen immer auf $\\frac{1}{e} \\approx 37\\,\\%$ ($63\\,\\%$ abgebaut).' }
    ],
    cinemaId: 'cinema-rc',
    labId: 'lab-cap',
    causeFlow: {
      title: 'Kausalkette: Plattenabstand $d$ wird verdoppelt!',
      normalLabel: 'Batterie ABGETRENNT (Q konstant)',
      altLabel: 'Was wäre wenn? Batterie BLEIBT DRAN!',
      normal: [
        { k: '1 · Eingriff', t: 'Platten auseinanderziehen ($2d$)', d: 'Die Ladung $Q$ kann nirgendwo abfließen — sie bleibt fest auf den Platten.' },
        { k: '2 · Kapazität', t: '$C$ halbiert sich', d: 'Wegen $C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}$ sinkt die Speicherfähigkeit auf die Hälfte.' },
        { k: '3 · Spannung', t: '$U$ verdoppelt sich!', d: 'Aus $U = \\frac{Q}{C}$ folgt doppelte Spannung — $E = \\frac{U}{d}$ bleibt dabei konstant!' },
        { k: '4 · Energie', t: '$W = \\frac{1}{2} Q U$ verdoppelt sich', d: 'Woher kommt die Extra-Energie? Aus deiner mechanischen Zugarbeit gegen die Anziehung!' }
      ],
      alt: [
        { k: '1 · Eingriff', t: 'Platten auseinanderziehen ($2d$)', d: 'Die Batterie hält die Spannung $U$ dauerhaft konstant.' },
        { k: '2 · Kapazität', t: '$C$ halbiert sich', d: 'Geometrie-Effekt ist identisch: $C \\propto \\frac{1}{d}$.' },
        { k: '3 · Ladung', t: '$Q$ halbiert sich!', d: 'Aus $Q = C \\cdot U$ fließt die Hälfte der Ladung zurück in die Batterie.' },
        { k: '4 · Feld & Energie', t: '$E = \\frac{U}{d}$ und $W = \\frac{1}{2} C U^2$ halbieren sich', d: 'Das Feld zwischen den Platten wird halb so stark!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #2',
      title: 'Neues Problem: Automatischer Regensensor & Herzschrittmacher-Taktgeber',
      scenario: 'Auf einer Autoscheibe sitzt ein flacher Plattenkondensator als Regensensor (Wasser hat $\\varepsilon_r \\approx 80$). Außerdem entlädt sich in einem Herzschrittmacher ein Kondensator $C$ über einen Widerstand $R$, um alle $0{,}8\\,\\text{s}$ einen Impuls zu geben.',
      steps: [
        {
          q: 'Schritt 1 (Regensensor): Ein Regentropfen landet auf dem Sensorfeld (vorher Luft $\\varepsilon_r = 1$). Was passiert mit der Kapazität $C$?',
          options: [
            { text: '$C$ steigt sprunghaft an (weil $\\varepsilon_r$ von $1$ auf ca. $80$ springt) $\\Rightarrow$ Elektronik startet den Scheibenwischer!', ok: true, fb: 'Exakt dasselbe physikalische System wie beim Berliner S-Bahn-Sensortaster (Finger = Wasser)!' },
            { text: '$C$ sinkt, weil Regen die Platten weiter auseinanderdrückt.', ok: false, fb: 'Der Abstand $d$ der festen Elektroden ändert sich nicht — nur das Dielektrikum $\\varepsilon_r$ steigt massiv!' },
            { text: '$C$ bleibt unverändert, weil Wasser keinen Einfluss auf E-Felder hat.', ok: false, fb: 'Wassermoleküle sind starke elektrische Dipole ($\\varepsilon_r \\approx 80$) und erhöhen $C$ enorm!' }
          ]
        },
        {
          q: 'Schritt 2 (Herzschrittmacher): Der Takt soll LANGSAMER werden (Zeitkonstante $\\tau$ vergrößern), ohne den Kondensator auszutauschen. Was musst du an $R$ ändern?',
          options: [
            { text: 'Widerstand $R$ vergrößern — denn $\\tau = R \\cdot C$ wird größer, weil weniger Strom abfließen kann.', ok: true, fb: 'Logisch und merkbar ohne Auswendiglernen: Engeres Ventil (größeres $R$) = langsameres Entleeren!' },
            { text: 'Widerstand $R$ verkleinern.', ok: false, fb: 'Kleineres $R$ lässt mehr Strom durch $\\Rightarrow$ Kondensator entlädt sich schneller (kleineres $\\tau$)!' }
          ]
        },
        {
          q: 'Schritt 3 (Schaltung): Du hast zwei identische Kondensatoren $C$ und willst die GRÖSSTMÖGLICHE Gesamtkapazität $C_{\\text{ges}}$ erreichen. Wie schaltest du sie?',
          options: [
            { text: 'PARALLEL ($C_{\\text{ges}} = C_1 + C_2 = 2C$) — anschaulich vergrößerst du die gesamte Plattenfläche $A$!', ok: true, fb: 'Perfekte Eselsbrücke: Parallel = größere Fläche $A \\Rightarrow C$ addiert sich! (Genau umgekehrt zu Widerständen!)' },
            { text: 'IN REIHE ($\\frac{1}{C_{\\text{ges}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$).', ok: false, fb: 'In Reihe halbiert sich die Gesamtkapazität zweier gleicher Kondensatoren!' }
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
    aha: 'Merke dir die eine goldene Trennlinie von Q1: Ein E-Feld zieht in einer festen Richtung und verrichtet Arbeit ($\\Rightarrow$ Parabel). Ein B-Feld drückt nur auf BEWEGTE Ladungen im $90^\\circ$-Winkel und verrichtet KEINE Arbeit ($\\Rightarrow$ Kreis)!',
    intuitions: [
      { icon: '✋', title: 'Linke vs. Rechte Hand', text: 'Elektronen ($- \\to +$): LINKE Hand. Positive Ionen / tech. Strom ($+ \\to -$): RECHTE Hand.' },
      { icon: '🏹', title: 'Quer-E-Feld = Parabel', text: 'Feste Kraftrichtung wie beim waagerechten Wurf $\\Rightarrow y(x) = \\frac{U}{4 d U_B} x^2$ (unabhängig von $m$ & $e$!).' },
      { icon: '⭕', title: 'Homogenes B-Feld = Kreis', text: '$F_L$ dreht sich immer $90^\\circ$ mit $\\Rightarrow |v| = \\text{const.}$, Radius $r = \\frac{m \\cdot v}{q \\cdot B}$ sortiert Massen!' }
    ],
    cinemaId: 'cinema-kreis',
    secondCinemaId: 'cinema-parabel',
    labId: 'lab-mag',
    causeFlow: {
      title: 'Kausalkette: Zwei Ionen (Argon-38 vs. Argon-40) im Massenspektrometer',
      normalLabel: 'Langsames, leichtes Argon-38',
      altLabel: 'Was wäre wenn? Schnelles, schweres Argon-40!',
      normal: [
        { k: '1 · Eintritt', t: 'Kleines $m$ & kleines $v$', d: 'Das leichte Ion verbringt viel Zeit $t = \\frac{s}{v}$ im elektrischen Querfeld.' },
        { k: '2 · E-Feld', t: 'Starke Parabel-Ablenkung', d: 'Wegen $y \\propto \\frac{1}{m \\cdot v^2}$ wird es kräftig nach unten abgelenkt.' },
        { k: '3 · B-Feld', t: 'Sehr enger Kreisradius $r$', d: 'Aus $r = \\frac{m \\cdot v}{q \\cdot B}$ ergibt kleines $m \\cdot v$ die engste Kurve.' },
        { k: '4 · Detektor', t: 'Trifft ganz INNEN auf (Kurve 4)', d: 'Maximale Gesamtablenkung — eindeutig identifizierbar!' }
      ],
      alt: [
        { k: '1 · Eintritt', t: 'Großes $m$ & großes $v$', d: 'Das schwere Ion rast extrem schnell durch das E-Feld (kurze Zeit $t$).' },
        { k: '2 · E-Feld', t: 'Winzige Ablenkung', d: 'Große Trägheit $m$ und großes $v^2$ machen den Strahl sehr „steif“.' },
        { k: '3 · B-Feld', t: 'Großer Kreisradius $r$', d: 'Großer Impuls $m \\cdot v$ wehrt sich gegen die Kurve $\\Rightarrow$ weiter Bogen!' },
        { k: '4 · Detektor', t: 'Trifft ganz AUSSEN auf (Kurve 1)', d: 'Minimale Gesamtablenkung — sauber getrennt von Ar-38!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #3',
      title: 'Neues Problem: Zyklotron für die Protonen-Krebstherapie',
      scenario: 'In einer Klinik werden Protonen (positiv!) in einem starken, konstanten Magnetfeld $B$ auf immer größere Halbkreise gelenkt. Zwischen den beiden Halbkreisen liegt jeweils ein schmaler Spalt mit elektrischem Feld $E$.',
      steps: [
        {
          q: 'Schritt 1 (Rollenverteilung im System): Welches der beiden Felder macht die Protonen SCHNELLER — und welches hält sie nur auf der Kreisbahn?',
          options: [
            { text: 'Nur das E-Feld im Spalt beschleunigt sie (verrichtet Arbeit $W = q \\cdot U$); das B-Feld biegt sie nur verlustfrei um die Kurve!', ok: true, fb: '100 % Systemverständnis! Ein statisches Magnetfeld kann NIEMALS kinetische Energie zuführen.' },
            { text: 'Das starke B-Feld beschleunigt die Protonen auf fast Lichtgeschwindigkeit.', ok: false, fb: 'Goldene Regel: $F_L$ steht immer senkrecht auf $v \\Rightarrow W = F \\cdot s \\cdot \\cos(90^\\circ) = 0$! Ein B-Feld ändert nie das Tempo!' },
            { text: 'Beide Felder beschleunigen die Protonen gleich stark.', ok: false, fb: 'Nur das E-Feld leistet Beschleunigungsarbeit; das B-Feld lenkt rein quer ab.' }
          ]
        },
        {
          q: 'Schritt 2 (Spurensuche): Nach jedem Durchgang durch den E-Feld-Spalt sind die Protonen schneller ($v\\uparrow$). Warum wird ihre Bahn im Magnetfeld eine nach außen wachsende SPIRALE?',
          options: [
            { text: 'Wegen $r = \\frac{m \\cdot v}{q \\cdot B}$: Bei gleichem $B$ wächst der Kreisradius $r$ direkt proportional mit der Geschwindigkeit $v$!', ok: true, fb: 'Genau! Du musstest nichts über Zyklotrons auswendig wissen — $r = \\frac{mv}{qB}$ aus dem Tafelwerk erklärt das ganze Gerät sofort!' },
            { text: 'Weil das Magnetfeld außen schwächer ist.', ok: false, fb: 'Selbst im perfekt homogenen B-Feld steigt $r$ direkt mit $v$!' }
          ]
        },
        {
          q: 'Schritt 3 (Umlaufzeit-Überraschung!): Die Umlaufzeit für einen Vollkreis ist $T = \\frac{2\\pi \\cdot r}{v}$. Setze $r = \\frac{m \\cdot v}{q \\cdot B}$ ein — hängt $T$ überhaupt von der Geschwindigkeit $v$ ab?',
          options: [
            { text: 'NEIN! $v$ kürzt sich weg ($T = \\frac{2\\pi \\cdot m}{q \\cdot B}$) — schnelle Protonen laufen einen größeren Kreis genau in derselben Zeit!', ok: true, fb: 'Riesiges Aha-Erlebnis! Genau deshalb kann man den Spalt mit einer einzigen festen Wechselspannungs-Frequenz betreiben (Zyklotronfrequenz)!' },
            { text: 'Ja, schnellere Protonen brauchen viel kürzer pro Runde.', ok: false, fb: 'Setze kurz ein: $T = \\frac{2\\pi}{v} \\cdot \\frac{m \\cdot v}{q \\cdot B} = \\frac{2\\pi m}{q B}$ — $v$ oben und unten kürzen sich perfekt weg!' }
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
    aha: 'Spannung entsteht nicht durch ein starkes Magnetfeld, sondern allein durch die ÄNDERUNG des magnetischen Flusses $\\Phi$! Und nach der Lenzschen Regel wehrt sich jedes System gegen diese Änderung — das ist pure Energieerhaltung.',
    intuitions: [
      { icon: '📉', title: '$U_{\\text{ind}}$ = negative Steigung von $\\Phi(t)$', text: 'Fluss konstant $\\Rightarrow U_{\\text{ind}} = 0\\,\\text{V}$! Fluss am steilsten (bei $\\Phi = 0$) $\\Rightarrow$ maximale Spannung!' },
      { icon: '🛡️', title: 'Lenzsche Regel = Energieerhaltung', text: 'Induktionsströme bremsen ihre Ursache — sonst könnte man Energie aus dem Nichts erzeugen.' },
      { icon: '🔌', title: 'Trafo = nur Wechselstrom + Eisen', text: 'Gleichstrom hat $\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} = 0$ (Trafo tot!). Geblechter Eisenkern bündelt $\\Phi$ und stoppt Wirbelströme.' }
    ],
    cinemaId: 'cinema-ind',
    labId: 'lab-ind',
    causeFlow: {
      title: 'Kausalkette: Warum der Transformator nur mit Wechselspannung arbeitet',
      normalLabel: 'Wechselspannung (~ AC) an Primärspule',
      altLabel: 'Was wäre wenn? Gleichspannung (⎓ DC) angeschlossen!',
      normal: [
        { k: '1 · Primärstrom', t: '$I_p(t)$ wechselt ständig', d: 'Sinusförmiger Wechselstrom ändert dauernd Betrag und Richtung.' },
        { k: '2 · Eisenkern', t: 'Pulsierender Fluss $\\Phi(t)$', d: 'Der ferromagnetische Kern führt das Wechselfeld zur Sekundärspule.' },
        { k: '3 · Induktion', t: '$\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} \\neq 0$ dauerhaft!', d: 'In jeder Windung von $N_s$ wird ständig Spannung induziert.' },
        { k: '4 · Ergebnis', t: '$U_s = U_p \\cdot \\frac{N_s}{N_p}$', d: 'Spannung lässt sich hoch- oder runtertransformieren (bei $P_p = P_s$)!' }
      ],
      alt: [
        { k: '1 · Primärstrom', t: '$I_p = \\text{konstant}$ (nach Einschalten)', d: 'Aus einer Batterie fließt ein völlig gleichmäßiger Strom.' },
        { k: '2 · Eisenkern', t: 'Starres Magnetfeld $\\Phi = \\text{const.}$', d: 'Es gibt zwar ein Magnetfeld, aber es ändert sich nicht mehr.' },
        { k: '3 · Induktion', t: '$\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} = 0$!', d: 'Ohne Flussänderung existiert keine Induktionsspannung.' },
        { k: '4 · Ergebnis', t: '$U_s = 0\\,\\text{V}$ (Lampe AUS!)', d: 'Nur im winzigen Einschalt- und Ausschaltmoment zuckt die Spannung kurz!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #4',
      title: 'Neues Problem: Induktionskochfeld & ICE-Wirbelstrombremse',
      scenario: 'Auf einem Induktionsherd bleibt die Glasplatte kühl, aber ein Eisentopf wird in Sekunden kochend heiß — ein Keramiktopf hingegen gar nicht. Und im ICE bremst eine Metallscheibe zwischen Magneten komplett berührungslos.',
      steps: [
        {
          q: 'Schritt 1 (Induktionsherd): Unter der Glasplatte liegt eine Spule. Welche Art von Strom muss zwingend durch diese Spule fließen, damit im Topfboden Wärme entsteht?',
          options: [
            { text: 'Hochfrequenter Wechselstrom — nur ein sich schnell änderndes Magnetfeld (großes $\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}$) induziert starke Wirbelströme im Topfboden!', ok: true, fb: 'Perfekt übertragen! Genau wie beim Trafo passiert bei Gleichstrom gar nichts — und je höher die Frequenz, desto größer $\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}$!' },
            { text: 'Starker Gleichstrom aus einer Autobatterie.', ok: false, fb: 'Gleichstrom liefert $\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} = 0 \\Rightarrow$ keine Induktion im Topf!' },
            { text: 'Gar kein Strom, ein Dauermagnet reicht aus.', ok: false, fb: 'Ein ruhender Dauermagnet ändert den Fluss nicht!' }
          ]
        },
        {
          q: 'Schritt 2 (ICE-Wirbelstrombremse): Die Metallscheibe rotiert im Magnetfeld und wird abgebremst. Was passiert mit der Bremswirkung, wenn der Zug fast zum Stillstand kommt ($v \\to 0$)?',
          options: [
            { text: 'Die Bremskraft geht gegen NULL (weil $\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} \\propto v$ gegen $0$ geht) — deshalb braucht der Zug für das letzte Stück und zum Halten immer noch eine mechanische Bremse!', ok: true, fb: 'Mega-Klausur-Einblick! Weil Induktion von der Geschwindigkeit abhängt, kann eine Wirbelstrombremse sanft bremsen, aber nie im Stand festhalten!' },
            { text: 'Die Bremskraft wird im Stand unendlich groß.', ok: false, fb: 'Im Stand bewegt sich nichts mehr $\\Rightarrow$ keine Flussänderung $\\Rightarrow$ keine Wirbelströme $\\Rightarrow$ keine Kraft!' }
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
    aha: 'Ein LC-Schwingkreis ist exakt das elektrische Gegenstück zum Fadenpendel: Energie pendelt zwischen Kondensator ($E_{\\text{el}}$) und Spule ($E_{\\text{mag}}$) — und jede kleine Änderung an $C$ oder $L$ verschiebt die Resonanzfrequenz $f_0$!',
    intuitions: [
      { icon: '🔄', title: 'Warum er überschwingt', text: 'Bei $t = \\frac{T}{4}$ ist der Kondensator leer — aber die Selbstinduktion der Spule treibt den Strom weiter und lädt ihn umgekehrt auf!' },
      { icon: '🎯', title: 'Resonanz = maximaler Strom', text: 'Stimmt Erregerfrequenz $f_E$ exakt mit $f_0 = \\frac{1}{2\\pi\\sqrt{L\\cdot C}}$ überein, schaukelt sich der Strom maximal auf.' },
      { icon: '👆', title: 'Sensor-Prinzip (Abi B)', text: 'Äußerer Einfluss ändert $C$ (Finger) oder $L$ (Metall) $\\Rightarrow f_0$ wandert weg von $f_E \\Rightarrow$ Strom bricht ein $\\Rightarrow$ Signal!' }
    ],
    cinemaId: 'cinema-lc',
    labId: 'lab-lc',
    causeFlow: {
      title: 'Kausalkette: Berliner S-Bahn-Taster (Abi 2020 B) — 5 BE auf einen Blick!',
      normalLabel: '👆 Finger nähert sich dem Taster',
      altLabel: 'Was wäre wenn? Metalldetektor (Spule nähert sich Alu)!',
      normal: [
        { k: '1 · Dielektrikum', t: 'Wasser ($\\varepsilon_r \\approx 80$) im Streufeld', d: 'Der Finger besteht überwiegend aus Wasser und tritt ins E-Feld des Tasters ein.' },
        { k: '2 · Bauteil', t: 'Kapazität $C$ steigt', d: 'Wegen $C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}$ wird der Kondensator deutlich größer.' },
        { k: '3 · Frequenz', t: 'Eigenfrequenz $f_0$ sinkt', d: 'In $f_0 = \\frac{1}{2\\pi\\sqrt{L \\cdot C}}$ wird der Nenner größer $\\Rightarrow$ Peak rutscht nach links!' },
        { k: '4 · Schalter', t: 'Strom fällt ab $\\Rightarrow$ Tür AUF!', d: 'Da die feste Erregerfrequenz $f_E \\neq f_0$ ist, geht die Resonanz verloren $\\Rightarrow$ Schaltimpuls!' }
      ],
      alt: [
        { k: '1 · Wirbelströme', t: 'Gegenfeld im Aluminium', d: 'Das Spulen-Wechselfeld induziert Wirbelströme im Metallstück (Lenz).' },
        { k: '2 · Bauteil', t: 'Induktivität $L$ sinkt ($\\Delta L < 0$)', d: 'Das geschwächte Gesamtfeld verkleinert effektiv die Induktivität $L$.' },
        { k: '3 · Frequenz', t: 'Eigenfrequenz $f_0$ STEIGT!', d: 'Kleineres $L$ im Nenner von $\\frac{1}{2\\pi\\sqrt{L \\cdot C}} \\Rightarrow f_0$ verschiebt sich nach oben!' },
        { k: '4 · Alarm', t: 'Tonhöhe / Strom ändert sich $\\Rightarrow$ PIEP!', d: 'Die Elektronik misst die Verstimmung $\\frac{\\Delta L}{L}$ und schlägt Alarm!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #5',
      title: 'Neues Problem: Induktionsschleife an einer Verkehrsampel',
      scenario: 'Im Asphalt vor einer Ampel liegt eine große Drahtspule (Induktivität $L$), die Teil eines Schwingkreises ist. Fährt ein Auto (viel Eisen!) über die Schleife, erkennt die Ampel das Auto und schaltet auf Grün.',
      steps: [
        {
          q: 'Schritt 1 (Bauteil-Effekt): Ein Auto mit viel ferromagnetischem Eisen fährt über die Spule im Boden. Was ändert sich im Schwingkreis?',
          options: [
            { text: 'Die Permeabilität $\\mu_r$ steigt $\\Rightarrow$ die Induktivität $L = \\mu_0 \\cdot \\mu_r \\cdot \\frac{N^2 \\cdot A}{l}$ der Bodenspule steigt deutlich an!', ok: true, fb: 'Super! Ferromagnetisches Eisen verstärkt das Magnetfeld ($\\mu_r \\gg 1$) $\\Rightarrow L$ steigt. (Bei reinem Aluminium hingegen dominieren Wirbelströme $\\Rightarrow L$ sinkt leicht!)' },
            { text: 'Die Kapazität $C$ der Straße verdoppelt sich.', ok: false, fb: 'Eine Induktionsschleife ist eine Spule ($L$), kein Plattenkondensator!' },
            { text: 'Die Lichtgeschwindigkeit $c$ wird langsamer.', ok: false, fb: 'Es geht um das Magnetfeld der Spule im Boden ($L$).' }
          ]
        },
        {
          q: 'Schritt 2 (Tafelwerk-Anwendung): Wenn $L$ steigt, was passiert laut Thomsonscher Gleichung $f_0 = \\frac{1}{2\\pi\\sqrt{L \\cdot C}}$ mit der Eigenfrequenz $f_0$?',
          options: [
            { text: '$f_0$ SINKT (weil $L$ im Nenner unter der Wurzel steht) $\\Rightarrow$ die Ampel-Elektronik registriert den Frequenzabfall und gibt Grün!', ok: true, fb: 'Genau! Du siehst: S-Bahn-Taster ($C$ ändert sich), Metalldetektor ($L$ sinkt), Verkehrsampel ($L$ steigt) — ALLES ist ein und dasselbe System!' },
            { text: '$f_0$ steigt proportional zu $L$.', ok: false, fb: 'Schau in den Nenner von $f_0 = \\frac{1}{2\\pi\\sqrt{L \\cdot C}}$: Größerer Nenner = kleinere Frequenz!' }
          ]
        },
        {
          q: 'Schritt 3 (Energie-Sicht): Im ungedämpften Schwingkreis halbiert man die maximale Spannung $U_{\\max}$. Was passiert mit der maximalen Stromstärke $I_{\\max}$?',
          options: [
            { text: '$I_{\\max}$ halbiert sich ebenfalls — denn aus $\\frac{1}{2} C U_{\\max}^2 = \\frac{1}{2} L I_{\\max}^2$ folgt $I_{\\max} = U_{\\max} \\cdot \\sqrt{\\frac{C}{L}}$ (direkt proportional!).', ok: true, fb: 'Perfekt! Die Energie sinkt auf $\\frac{1}{4}$, also sinken sowohl $U_{\\max}$ als auch $I_{\\max}$ auf die Hälfte.' },
            { text: '$I_{\\max}$ verdoppelt sich.', ok: false, fb: 'Weniger Startenergie im Kondensator bedeutet auch weniger maximale magnetische Energie in der Spule!' }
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
    aha: 'Fast jede experimentelle Klausuraufgabe hat denselben genialen Trick: Forme die theoretische Formel so um, dass sie aussieht wie $y = m \\cdot x$! Dann prüfst du das Gesetz mit dem Lineal — und liest die gesuchte Konstante direkt aus der Steigung ab.',
    intuitions: [
      { icon: '📏', title: 'Warum linearisieren?', text: 'An einer krummen Kurve sieht niemand, ob es $\\frac{1}{x}$ oder $\\frac{1}{x^2}$ ist — an einer Geraden sofort!' },
      { icon: '📐', title: 'Steigung = Konstante', text: 'Aus $y = [\\text{Konstante}] \\cdot x$ folgt: Steigungsdreieck $\\frac{\\Delta y}{\\Delta x}$ liefert die gesuchte Größe aus allen Punkten!' },
      { icon: '⚠️', title: 'SI-Einheiten-Falle!', text: 'Beim Quadrieren werden aus $\\text{kHz}$ plötzlich $10^6\\,\\text{Hz}^2$ und aus $\\text{cm}^2$ plötzlich $10^{-4}\\,\\text{m}^2$ — immer vorher in SI umrechnen!' }
    ],
    cinemaId: null,
    labId: 'lab-lin',
    causeFlow: {
      title: '3-Schritt-Rezept für JEDE unbekannte Formel in der Klausur',
      normalLabel: 'Fadenpendel: T = 2π·√(l/g) → g bestimmen',
      altLabel: 'Was wäre wenn? Schwingkreis: T = 2π·√(L·C) → L bestimmen!',
      normal: [
        { k: '1 · Wurzel weg', t: 'Beide Seiten quadrieren', d: 'Aus $T = 2\\pi\\sqrt{\\frac{l}{g}}$ wird $T^2 = \\frac{4\\pi^2}{g} \\cdot l$.' },
        { k: '2 · Achsen wählen', t: '$y = T^2$ über $x = l$', d: 'Sieht exakt aus wie $y = m \\cdot x$ (Ursprungsgerade)!' },
        { k: '3 · Steigung', t: '$m = \\frac{\\Delta(T^2)}{\\Delta l}$ messen', d: 'Großes Steigungsdreieck direkt an der Ausgleichsgeraden ablesen.' },
        { k: '4 · Konstante', t: '$g = \\frac{4\\pi^2}{m}$ berechnen', d: 'Fertig — aus der Steigung fällt direkt $g = 9{,}81\\,\\frac{\\text{m}}{\\text{s}^2}$ heraus!' }
      ],
      alt: [
        { k: '1 · Wurzel weg', t: 'Beide Seiten quadrieren', d: 'Aus $T = 2\\pi\\sqrt{L \\cdot C}$ wird $T^2 = (4\\pi^2 \\cdot L) \\cdot C$.' },
        { k: '2 · Achsen wählen', t: '$y = T^2$ über $x = C$', d: 'Wieder eine perfekte Ursprungsgerade $y = m \\cdot x$!' },
        { k: '3 · Steigung', t: '$m = \\frac{\\Delta(T^2)}{\\Delta C}$ messen', d: 'Einheit prüfen: $\\frac{\\text{s}^2}{\\text{F}} = \\text{H}$ (Henry)!' },
        { k: '4 · Konstante', t: '$L = \\frac{m}{4\\pi^2}$ berechnen', d: 'Präziser als jede Einzelmessung, weil zufällige Fehler sich mitteln!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #6',
      title: 'Neues Problem: Eine völlig unbekannte Formel in der Klausur linearisieren!',
      scenario: 'Stell dir vor, in deiner Klausur steht eine Formel, die du noch NIE gesehen hast: Die Ausströmgeschwindigkeit eines Tanks ist $v = \\sqrt{2 \\cdot g \\cdot h}$, und du misst $v$ für verschiedene Füllhöhen $h$. Du sollst $g$ grafisch bestimmen!',
      steps: [
        {
          q: 'Schritt 1 (Umformen): Wie wirst du die Wurzel in $v = \\sqrt{2 \\cdot g \\cdot h}$ los, um eine lineare Gleichung $y = m \\cdot x$ zu erhalten?',
          options: [
            { text: 'Beide Seiten quadrieren $\\Rightarrow v^2 = (2g) \\cdot h$! Jetzt ist $y = v^2$ und $x = h$.', ok: true, fb: 'Kinderleicht, oder?! Genau derselbe 1-Sekunden-Trick funktioniert bei Fadenpendel, Federpendel, Elektronenkanone und Schwingkreis!' },
            { text: 'Beide Seiten logarithmieren.', ok: false, fb: 'Logarithmieren ($\\ln$) nutzt man bei $e$-Funktionen wie $U(t) = U_0 \\cdot e^{-\\frac{t}{RC}}$. Bei Wurzeln reicht Quadrieren!' },
            { text: 'Einfach $v$ direkt über $h$ auftragen.', ok: false, fb: '$v$ über $h$ ergibt eine gekrümmte Wurzelfunktion, keine Gerade!' }
          ]
        },
        {
          q: 'Schritt 2 (Steigung deuten): Deine Ausgleichsgerade ($v^2$ über $h$) hat die Steigung $m = 19{,}6\\,\\frac{\\text{m}}{\\text{s}^2}$. Wie berechnest du daraus $g$?',
          options: [
            { text: 'Aus $v^2 = (2g) \\cdot h$ ist die Steigung $m = 2g \\Rightarrow g = \\frac{m}{2} = 9{,}8\\,\\frac{\\text{m}}{\\text{s}^2}$!', ok: true, fb: 'Glasklar! Alles was vor dem $x$ ($= h$) steht, ist die Steigung $m$!' },
            { text: '$g = 2 \\cdot m = 39{,}2\\,\\frac{\\text{m}}{\\text{s}^2}$.', ok: false, fb: 'Vergleiche $y = m \\cdot x$ mit $v^2 = (2g) \\cdot h$: $m$ ist gleich $2g$, also musst du durch $2$ teilen!' }
          ]
        },
        {
          q: 'Schritt 3 (Fehlerdiskussion): Die gemessene Gerade schneidet die $y$-Achse nicht genau bei $0$, sondern leicht darüber (Offset). Was verrät dir das?',
          options: [
            { text: 'Einen SYSTEMATISCHEN Messfehler (z. B. Nullpunkt-Versatz bei der Höhenmessung oder Messgerät nicht tariert)!', ok: true, fb: 'Perfekt! Zufällige Fehler streuen die Punkte um die Gerade herum; ein konstanter Versatz ist fast immer ein systematischer Fehler.' },
            { text: 'Dass das physikalische Gesetz komplett falsch ist.', ok: false, fb: 'Wenn die Punkte trotzdem sauber auf einer Geraden liegen, stimmt das Gesetz — meist liegt nur ein Nullpunkt-Offset vor!' }
          ]
        }
      ]
    }
  }
];
