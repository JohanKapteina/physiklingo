// ==================== YUNO-STYLE ANIMATED DOMINO CAUSE-EFFECT FLOWS & TRANSFER PLAYBOOKS (Q1, Q2 & Q3) ====================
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
      title: 'Wirkungskette: Weltraumteleskop außerhalb der Erdbahn',
      normalLabel: 'Kepler-Teleskop (ohne Erdhilfe)',
      altLabel: 'Was wäre wenn? PLATO am Punkt L₂!',
      normal: [
        { k: '1 · Ursache', sym: '$r \\uparrow$', dir: 'up', t: 'Größerer Bahnradius', d: 'Kepler kreist weiter außen als die Erde ($150{,}1$ vs. $149{,}6\\,\\text{Mio. km}$).' },
        { k: '2 · Feld', sym: '$F_G \\downarrow$', dir: 'down', t: 'Schwächere Gravitation', d: '$F_G \\propto \\frac{1}{r^2}$ nimmt nach außen quadratisch ab.' },
        { k: '3 · Tempo', sym: '$v \\downarrow$', dir: 'down', t: 'Kleineres Bahntempo', d: 'Wegen $v = \\sqrt{\\frac{G\\cdot M}{r}} \\propto \\frac{1}{\\sqrt{r}}$ läuft Kepler langsamer als die Erde.' },
        { k: '4 · Folge', sym: '$\\Delta s \\uparrow$', dir: 'res', t: 'Abstand wächst stetig', d: 'Die Erde zieht davon — das Teleskop fällt jedes Jahr weiter zurück.' }
      ],
      alt: [
        { k: '1 · Position', sym: '$L_2$', dir: 'const', t: 'Exakt hinter der Erde', d: 'PLATO liegt auf der Linie Sonne–Erde ($1{,}5\\,\\text{Mio. km}$ hinter der Erde).' },
        { k: '2 · Zusatzkraft', sym: '$F_S + F_E$', dir: 'up', t: 'Erde + Sonne ziehen mit', d: '$F_{\\text{ges}} = F_{\\text{Sonne}} + F_{\\text{Erde}} = 12{,}51\\,\\text{N} + 0{,}38\\,\\text{N} = 12{,}89\\,\\text{N}$!' },
        { k: '3 · Effekt', sym: '$F_R \\uparrow$', dir: 'up', t: 'Höhere Radialkraft', d: 'Durch den Extra-Zug der Erde kann PLATO trotz größerem $r$ schneller kreisen.' },
        { k: '4 · Folge', sym: '$T = 365\\,\\text{d}$', dir: 'res', t: 'Synchron im Erdschatten!', d: 'Die Umlaufzeit beträgt exakt $1$ Jahr — PLATO fliegt immer im Schatten der Erde mit!' }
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
    title: 'Elektrisches Feld, Parallel-/Reihenschaltung & RC-Entladung',
    aha: 'Ein Kondensator speichert Energie im homogenen E-Feld. Für Klausuren zählen 3 Systeme: Batterie dran ($U$ fest) vs. abgetrennt ($Q$ fest), Parallel- vs. Reihenschaltung ($A\\uparrow$ vs. $d\\uparrow$) und exponentielle RC-Entladung!',
    intuitions: [
      { icon: '🔋', title: 'Batterie AN vs. ABGETRENNT', text: 'Batterie dran $\\Rightarrow U = \\text{const.}$ ($Q$ passt sich an). Abgetrennt $\\Rightarrow Q$ gefangen ($U$ ändert sich!).' },
      { icon: '🔀', title: 'Parallel vs. Reihe (C vs. R!)', text: 'Parallel = größere Fläche ($C_{\\parallel} = C_1 + C_2$, $U$ gleich). Reihe = größerer Abstand ($\\frac{1}{C_{\\text{ges}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$, $Q$ gleich) — genau umgekehrt zu $R$!' },
      { icon: '⏱️', title: 'Zeitkonstante $\\tau = R \\cdot C$', text: 'Nach $t = \\tau$ fällt $U(t)$ beim Entladen immer auf $\\frac{1}{e} \\approx 37\\,\\%$ ($63\\,\\%$ abgebaut); Steigung von $\\ln(U)$ ist $-\\frac{1}{RC}$!' }
    ],
    secondCinemaId: 'cinema-schaltung',
    cinemaId: 'cinema-rc',
    labId: 'lab-cap',
    causeFlow: {
      title: 'Wirkungskette: Plattenabstand $d$ wird verdoppelt!',
      normalLabel: 'Batterie ABGETRENNT (Q konstant)',
      altLabel: 'Was wäre wenn? Batterie BLEIBT DRAN!',
      normal: [
        { k: '1 · Eingriff', sym: '$d \\cdot 2$', dir: 'up', t: 'Platten auseinanderziehen', d: 'Die Ladung $Q$ kann nirgendwo abfließen — sie bleibt fest auf den Platten gefangen.' },
        { k: '2 · Kapazität', sym: '$C \\div 2$', dir: 'down', t: 'Kapazität halbiert sich', d: 'Wegen $C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}$ sinkt die Speicherfähigkeit auf die Hälfte.' },
        { k: '3 · Spannung', sym: '$U \\cdot 2$', dir: 'up', t: 'Spannung verdoppelt sich!', d: 'Aus $U = \\frac{Q}{C}$ folgt doppelte Spannung — die Feldstärke $E = \\frac{U}{d}$ bleibt konstant!' },
        { k: '4 · Energie', sym: '$W \\cdot 2$', dir: 'res', t: 'Feldenergie verdoppelt', d: 'Woher kommt die Extra-Energie? Aus deiner mechanischen Zugarbeit gegen die Anziehung!' }
      ],
      alt: [
        { k: '1 · Eingriff', sym: '$d \\cdot 2$', dir: 'up', t: 'Platten auseinanderziehen', d: 'Die angeschlossene Batterie hält die Spannung $U$ dauerhaft konstant.' },
        { k: '2 · Kapazität', sym: '$C \\div 2$', dir: 'down', t: 'Kapazität halbiert sich', d: 'Der Geometrie-Effekt ist derselbe: $C \\propto \\frac{1}{d}$.' },
        { k: '3 · Ladung', sym: '$Q \\div 2$', dir: 'down', t: 'Ladung fließt zurück!', d: 'Aus $Q = C \\cdot U$ fließt die Hälfte der Ladung zurück in die Batterie.' },
        { k: '4 · Feld & Energie', sym: '$E, W \\div 2$', dir: 'res', t: 'Feld & Energie halbieren sich', d: '$E = \\frac{U}{d}$ und $W = \\frac{1}{2} C U^2$ sinken beide auf die Hälfte!' }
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
          q: 'Schritt 3 (Parallel vs. Reihe): Du schaltest zwei Kondensatoren $C_1 = 2\\,\\mu\\text{F}$ und $C_2 = 6\\,\\mu\\text{F}$ IN REIHE an $U_{\\text{ges}} = 12\\,\\text{V}$. Wie groß ist $C_{\\text{ges}}$ — und an welchem Kondensator fällt die GRÖSSERE Spannung ab?',
          options: [
            { text: '$C_{\\text{ges}} = \\frac{2 \\cdot 6}{2 + 6} = 1{,}5\\,\\mu\\text{F}$, und am KLEINEREN Kondensator $C_1$ fällt mit $U_1 = 9\\,\\text{V}$ die größere Spannung ab (weil $Q_1 = Q_2$ und $U = \\frac{Q}{C}$)!', ok: true, fb: 'Absolut meisterhaft! Probe: $Q = C_{\\text{ges}}\\cdot U_{\\text{ges}} = 18\\,\\mu\\text{C} \\Rightarrow U_1 = \\frac{18}{2} = 9\\,\\text{V}$ und $U_2 = \\frac{18}{6} = 3\\,\\text{V}$ ($9 + 3 = 12\\,\\text{V}$)! Parallel wäre es einfach $C_{\\parallel} = 2 + 6 = 8\\,\\mu\\text{F}$ bei gleichen $12\\,\\text{V}$!' },
            { text: '$C_{\\text{ges}} = 8\\,\\mu\\text{F}$, und am größeren Kondensator $C_2$ liegt die größere Spannung an.', ok: false, fb: 'Zwei klassische Fallen: $C_1 + C_2 = 8\\,\\mu\\text{F}$ gilt nur PARALLEL! Und in Reihe haben beide dieselbe Ladung $Q$, sodass aus $U = \\frac{Q}{C}$ am KLEINEREN $C_1$ mehr Spannung abfällt!' },
            { text: '$C_{\\text{ges}} = 4\\,\\mu\\text{F}$, und beide bekommen exakt je $6\\,\\text{V}$.', ok: false, fb: 'Je $6\\,\\text{V}$ gilt nur, wenn beide Kondensatoren gleich groß sind ($C_1 = C_2$). Nutze $\\frac{1}{C_{\\text{ges}}} = \\frac{1}{2} + \\frac{1}{6} = \\frac{4}{6} \\Rightarrow C_{\\text{ges}} = 1{,}5\\,\\mu\\text{F}$!' }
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
      title: 'Wirkungskette: Argon-38 vs. Argon-40 im Massenspektrometer',
      normalLabel: 'Langsames, leichtes Argon-38',
      altLabel: 'Was wäre wenn? Schnelles, schweres Argon-40!',
      normal: [
        { k: '1 · Eintritt', sym: '$m\\downarrow, v\\downarrow$', dir: 'down', t: 'Leichtes, langsames Ion', d: 'Das leichte Ion verbringt viel Zeit $t = \\frac{s}{v}$ im elektrischen Querfeld.' },
        { k: '2 · E-Feld', sym: '$y \\uparrow\\uparrow$', dir: 'up', t: 'Starke Parabel-Ablenkung', d: 'Wegen $y \\propto \\frac{1}{m \\cdot v^2}$ wird es kräftig nach unten abgelenkt.' },
        { k: '3 · B-Feld', sym: '$r \\downarrow$', dir: 'down', t: 'Sehr enger Kreisradius', d: 'Aus $r = \\frac{m \\cdot v}{q \\cdot B}$ ergibt kleines $m \\cdot v$ die engste Kurve.' },
        { k: '4 · Detektor', sym: 'Kurve (4)', dir: 'res', t: 'Trifft ganz INNEN auf!', d: 'Maximale Gesamtablenkung — eindeutig als langsames Ar-38 identifiziert!' }
      ],
      alt: [
        { k: '1 · Eintritt', sym: '$m\\uparrow, v\\uparrow$', dir: 'up', t: 'Schweres, schnelles Ion', d: 'Das schwere Ion rast extrem schnell durch das E-Feld (kurze Zeit $t$).' },
        { k: '2 · E-Feld', sym: '$y \\downarrow$', dir: 'down', t: 'Winzige Ablenkung', d: 'Große Trägheit $m$ und großes $v^2$ machen den Strahl sehr „steif“.' },
        { k: '3 · B-Feld', sym: '$r \\uparrow\\uparrow$', dir: 'up', t: 'Großer Kreisradius', d: 'Großer Impuls $m \\cdot v$ wehrt sich gegen die Kurve $\\Rightarrow$ weiter Bogen!' },
        { k: '4 · Detektor', sym: 'Kurve (1)', dir: 'res', t: 'Trifft ganz AUSSEN auf!', d: 'Minimale Gesamtablenkung — sauber getrennt von Argon-38!' }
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
      title: 'Wirkungskette: Warum der Transformator nur mit Wechselspannung arbeitet',
      normalLabel: 'Wechselspannung (~ AC) an Primärspule',
      altLabel: 'Was wäre wenn? Gleichspannung (⎓ DC) angeschlossen!',
      normal: [
        { k: '1 · Primärstrom', sym: '$I_p(t)\\sim$', dir: 'up', t: 'Strom wechselt ständig', d: 'Sinusförmiger Wechselstrom ändert dauernd Betrag und Richtung.' },
        { k: '2 · Eisenkern', sym: '$\\Phi(t)\\sim$', dir: 'up', t: 'Pulsierender Fluss', d: 'Der ferromagnetische Kern führt das Wechselfeld verlustarm zur Sekundärspule.' },
        { k: '3 · Induktion', sym: '$\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}\\neq 0$', dir: 'const', t: 'Dauerhafte Induktion', d: 'In jeder Windung von $N_s$ wird ständig Spannung induziert.' },
        { k: '4 · Ausgang', sym: '$U_s = U_p\\frac{N_s}{N_p}$', dir: 'res', t: 'Lampe leuchtet!', d: 'Spannung lässt sich hoch- oder runtertransformieren (bei $P_p = P_s$)!' }
      ],
      alt: [
        { k: '1 · Primärstrom', sym: '$I_p = \\text{const}$', dir: 'const', t: 'Gleichmäßiger DC-Strom', d: 'Aus einer Batterie fließt nach dem Einschalten ein völlig starrer Strom.' },
        { k: '2 · Eisenkern', sym: '$\\Phi = \\text{const}$', dir: 'const', t: 'Starres Magnetfeld', d: 'Es gibt zwar ein starkes Magnetfeld, aber es verändert sich nicht mehr.' },
        { k: '3 · Induktion', sym: '$\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t} = 0$', dir: 'down', t: 'Keine Flussänderung!', d: 'Ohne Änderung von $\\Phi$ entsteht laut Faraday keinerlei Induktionsspannung.' },
        { k: '4 · Ausgang', sym: '$U_s = 0\\,\\text{V}$', dir: 'down', t: 'Lampe bleibt AUS!', d: 'Nur im winzigen Einschalt- und Ausschaltmoment zuckt die Spannung kurz!' }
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
      title: 'Wirkungskette: Berliner S-Bahn-Taster (Abi 2020 B) — 5 BE auf einen Blick!',
      normalLabel: '👆 Finger nähert sich dem Taster',
      altLabel: 'Was wäre wenn? Metalldetektor (Spule über Alu)!',
      normal: [
        { k: '1 · Dielektrikum', sym: '$\\varepsilon_r \\uparrow$', dir: 'up', t: 'Wasser ($\\varepsilon_r \\approx 80$) im Feld', d: 'Der Finger besteht überwiegend aus Wasser und tritt ins Streufeld des Tasters ein.' },
        { k: '2 · Bauteil', sym: '$C \\uparrow$', dir: 'up', t: 'Kapazität $C$ steigt', d: 'Wegen $C = \\varepsilon_0 \\varepsilon_r \\frac{A}{d}$ wird die Kondensatorkapazität deutlich größer.' },
        { k: '3 · Frequenz', sym: '$f_0 \\downarrow$', dir: 'down', t: 'Eigenfrequenz sinkt', d: 'In $f_0 = \\frac{1}{2\\pi\\sqrt{L \\cdot C}}$ wird der Nenner größer $\\Rightarrow$ Peak rutscht nach links!' },
        { k: '4 · Schalter', sym: '$I \\downarrow\\downarrow$', dir: 'res', t: 'Strom fällt ⇒ 🚪 TÜR AUF!', d: 'Da die feste Erregerfrequenz $f_E \\neq f_0$ ist, geht die Resonanz verloren $\\Rightarrow$ Schaltimpuls!' }
      ],
      alt: [
        { k: '1 · Wirbelströme', sym: '$B_{\\text{gegen}}$', dir: 'down', t: 'Gegenfeld im Aluminium', d: 'Das Spulen-Wechselfeld induziert Wirbelströme im Metallstück (Lenzsche Regel).' },
        { k: '2 · Bauteil', sym: '$L \\downarrow$', dir: 'down', t: 'Induktivität $L$ sinkt', d: 'Das geschwächte Gesamtfeld verkleinert effektiv die Induktivität $L$ ($\\Delta L < 0$).' },
        { k: '3 · Frequenz', sym: '$f_0 \\uparrow$', dir: 'up', t: 'Eigenfrequenz STEIGT!', d: 'Kleineres $L$ im Nenner von $\\frac{1}{2\\pi\\sqrt{L \\cdot C}} \\Rightarrow f_0$ verschiebt sich nach oben!' },
        { k: '4 · Alarm', sym: '🔊 PIEP!', dir: 'res', t: 'Verstimmung erkannt!', d: 'Die Elektronik misst die Verstimmung $\\frac{\\Delta L}{L}$ und löst den Metall-Alarm aus!' }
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
      normalLabel: 'Fadenpendel → g bestimmen',
      altLabel: 'Was wäre wenn? Schwingkreis → L bestimmen!',
      normal: [
        { k: '1 · Wurzel weg', sym: '$(\\dots)^2$', dir: 'const', t: 'Beide Seiten quadrieren', d: 'Aus $T = 2\\pi\\sqrt{\\frac{l}{g}}$ wird $T^2 = \\frac{4\\pi^2}{g} \\cdot l$.' },
        { k: '2 · Achsen', sym: '$T^2(l)$', dir: 'up', t: '$y = T^2$ über $x = l$', d: 'Sieht exakt aus wie $y = m \\cdot x$ (Ursprungsgerade)!' },
        { k: '3 · Steigung', sym: '$m = \\frac{\\Delta T^2}{\\Delta l}$', dir: 'const', t: 'Steigungsdreieck messen', d: 'Großes Steigungsdreieck direkt an der Ausgleichsgeraden ablesen.' },
        { k: '4 · Konstante', sym: '$g = \\frac{4\\pi^2}{m}$', dir: 'res', t: '$g$ aus Steigung!', d: 'Fertig — aus der Steigung fällt direkt $g = 9{,}81\\,\\frac{\\text{m}}{\\text{s}^2}$ heraus!' }
      ],
      alt: [
        { k: '1 · Wurzel weg', sym: '$(\\dots)^2$', dir: 'const', t: 'Beide Seiten quadrieren', d: 'Aus $T = 2\\pi\\sqrt{L \\cdot C}$ wird $T^2 = (4\\pi^2 \\cdot L) \\cdot C$.' },
        { k: '2 · Achsen', sym: '$T^2(C)$', dir: 'up', t: '$y = T^2$ über $x = C$', d: 'Wieder eine perfekte Ursprungsgerade $y = m \\cdot x$!' },
        { k: '3 · Steigung', sym: '$m = \\frac{\\Delta T^2}{\\Delta C}$', dir: 'const', t: 'Einheit prüfen', d: 'Einheit: $\\frac{\\text{s}^2}{\\text{F}} = \\text{H}$ (Henry)!' },
        { k: '4 · Konstante', sym: '$L = \\frac{m}{4\\pi^2}$', dir: 'res', t: '$L$ aus Steigung!', d: 'Präziser als jede Einzelmessung, weil zufällige Fehler sich mitteln!' }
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
  },
  // ==================== Q3: WELLEN & LICHT ====================
  {
    id: 'sec-q3-waves',
    pill: 'Q3 · Kapitel 7',
    pillClass: 'rose',
    title: 'Mechanische Wellen, Brechung & Dopplereffekt',
    aha: 'Eine Welle transportiert Energie ohne Materie zu bewegen. Und beim Übergang in ein neues Medium bleibt EINE Größe immer heilig: die Frequenz $f$ — nur Tempo $v$ und Wellenlänge $\\lambda$ knicken ab!',
    intuitions: [
      { icon: '🌊', title: 'Energie fließt, Materie bleibt', text: 'Jedes Teilchen schwingt nur am Ort auf & ab; die Störung wandert mit $v = \\lambda \\cdot f$ weiter.' },
      { icon: '📐', title: 'Licht vs. Schall beim Brechen', text: 'Im dichteren Medium wird <strong>Licht langsamer</strong> (zum Lot hin), <strong>Schall aber schneller</strong> (vom Lot weg)!' },
      { icon: '🚑', title: 'Doppler = gestauchte Fronten', text: 'Nähert sich die Quelle, schiebt sie die Wellenberge zusammen ($\\lambda\\downarrow \\Rightarrow f_B = \\frac{f_0}{1 - v_Q/v}\\uparrow$).' }
    ],
    cinemaId: 'cinema-waves',
    labId: 'lab-waves',
    causeFlow: {
      title: 'Wirkungskette: Welle trifft schräg auf eine Grenzfläche',
      normalLabel: '💡 Licht: Luft → Glas (dichter)',
      altLabel: 'Was wäre wenn? 🔊 Schall: Luft → Wasser!',
      normal: [
        { k: '1 · Übergang', sym: '$v_2 < v_1$', dir: 'down', t: 'Licht wird langsamer', d: 'In Glas breitet sich Licht nur noch mit ca. $\\frac{2}{3} c$ aus (Wechselwirkung mit Materie).' },
        { k: '2 · Konstante', sym: '$f = \\text{const}$', dir: 'const', t: 'Frequenz bleibt gleich', d: 'Die Lichtfarbe/Schwingungsfrequenz wird von der Quelle fest vorgegeben.' },
        { k: '3 · Wellenlänge', sym: '$\\lambda \\downarrow$', dir: 'down', t: 'Wellenlänge schrumpft', d: 'Wegen $v = \\lambda \\cdot f$ rücken die Wellenfronten im Glas enger zusammen.' },
        { k: '4 · Knick', sym: '$\\beta < \\alpha$', dir: 'res', t: 'ZUM Lot hin gebrochen!', d: 'Aus $\\frac{\\sin\\alpha}{\\sin\\beta} = \\frac{v_1}{v_2} > 1$ folgt $\\beta < \\alpha$ — keine Totalreflexion möglich!' }
      ],
      alt: [
        { k: '1 · Übergang', sym: '$v_2 > v_1$', dir: 'up', t: 'Schall wird VIEL schneller!', d: 'In Wasser ($1480\\,\\frac{\\text{m}}{\\text{s}}$) läuft Schall über $4\\times$ schneller als in Luft ($343\\,\\frac{\\text{m}}{\\text{s}}$)!' },
        { k: '2 · Konstante', sym: '$f = \\text{const}$', dir: 'const', t: 'Tonhöhe bleibt gleich', d: 'Die Frequenz $f$ ändert sich beim Eintritt ins Wasser nicht.' },
        { k: '3 · Wellenlänge', sym: '$\\lambda \\uparrow\\uparrow$', dir: 'up', t: 'Wellenlänge dehnt sich', d: 'Wegen $\\lambda = \\frac{v}{f}$ wird die Wellenlänge unter Wasser mehr als $4\\times$ so lang!' },
        { k: '4 · Knick', sym: '$\\beta > \\alpha$', dir: 'res', t: 'VOM Lot weg / Totalref.!', d: 'Ab $\\alpha_g = \\arcsin\\!\\left(\\frac{343}{1480}\\right) \\approx 13{,}4^\\circ$ prallt Schall komplett an der Wasseroberfläche ab!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #7',
      title: 'Neues Problem: Glasfaser-Internet & Ultraschall-Blutflussmessung',
      scenario: 'Glasfaserkabel leiten Laserimpulse kilometerweit um Kurven, ohne dass Licht austritt. Und in der Medizin messen Ärzte mit Ultraschall von außen, wie schnell Blut durch eine Arterie fließt.',
      steps: [
        {
          q: 'Schritt 1 (Glasfaserkabel): Der Glaskern hat innen eine niedrigere Lichtgeschwindigkeit ($v_{\\text{Kern}}$) als der Mantel außen ($v_{\\text{Mantel}} > v_{\\text{Kern}}$). Warum bleibt das Licht im Kabel gefangen?',
          options: [
            { text: 'Weil es vom langsameren Kern auf den schnelleren Mantel unter flachem Winkel ($\\alpha > \\alpha_g$) trifft $\\Rightarrow$ 100 % Totalreflexion an der Innenwand!', ok: true, fb: 'Genau! Totalreflexion klappt immer nur von langsam nach schnell (optisch dichter $\\to$ optisch dünner) ab $\\sin\\alpha_g = \\frac{v_1}{v_2}$.' },
            { text: 'Weil die Außenwand aus einem Magnetfeld besteht.', ok: false, fb: 'Licht ist eine ungeladene EM-Welle und reagiert nicht auf Magnetfelder — es ist reine Totalreflexion!' },
            { text: 'Weil Licht im Mantel langsamer ist als im Kern.', ok: false, fb: 'Wäre es außen langsamer, würde das Licht zum Lot hin gebrochen und aus dem Kabel entweichen!' }
          ]
        },
        {
          q: 'Schritt 2 (Blutfluss-Ultraschall): Ultraschall wird an roten Blutkörperchen reflektiert, die auf die Sonde ZU strömen. Was misst das Gerät?',
          options: [
            { text: 'Eine HÖHERE Frequenz als gesendet (Dopplereffekt!) — aus der Frequenzverschiebung $\\Delta f$ berechnet der Computer direkt das Bluttempo $v$!', ok: true, fb: 'Genial! Dasselbe System wie beim Krankenwagen — nur mit Ultraschall statt Sirene (Farbdoppler-Sonografie)!' },
            { text: 'Gar keine Veränderung, weil Blut flüssig ist.', ok: false, fb: 'Bewegte Reflektoren erzeugen genau wie bewegte Quellen eine Doppler-Frequenzverschiebung!' }
          ]
        },
        {
          q: 'Schritt 3 (Reflexion am Seil/Rohr): Eine mechanische Welle läuft gegen eine starre, feste Wand. Was passiert beim Zurückwerfen?',
          options: [
            { text: 'Phasensprung um $\\pi$ (halbe Wellenlänge): Aus einem Wellenberg wird beim Zurücklaufen ein Wellental!', ok: true, fb: 'Richtig! Am festen Ende kehrt sich die Auslenkung um; am losen Ende bleibt ein Berg ein Berg.' },
            { text: 'Kein Phasensprung — ein Berg bleibt immer ein Berg.', ok: false, fb: 'Das gilt nur für ein LOSES Ende (z. B. freies Seilende oder Wasseroberfläche)!' }
          ]
        }
      ]
    }
  },
  {
    id: 'sec-q3-light',
    pill: 'Q3 · Kapitel 8',
    pillClass: 'rose',
    title: 'Doppelspalt, Optisches Gitter & Stehende Wellen',
    aha: 'Am Doppelspalt (2 Spalte) und am Gitter (viele Spalte) gilt dieselbe Grundidee: Der Gangunterschied $\\Delta s = d\\sin\\alpha$ entscheidet — ganze Wellenlängen ($n\\lambda$) werden hell, halbzahlige ($(n+\\frac{1}{2})\\lambda$) löschen sich aus!',
    intuitions: [
      { icon: '🔬', title: 'Doppelspalt vs. Gitter', text: 'Gleiche Maxima-Lage ($\\sin\\alpha = \\frac{n\\lambda}{d}$), anderes Bild: 2 Spalte = weiche $\\cos^2$-Streifen; viele Spalte = messerscharfe, extrem helle Peaks!' },
      { icon: '🌈', title: 'Violett innen, Rot außen', text: 'Größeres $\\lambda$ (Rot) oder kleineres $d$ (DVD/Blu-ray) vergrößert $\\frac{n\\cdot\\lambda}{d}$ $\\Rightarrow$ Maxima wandern weiter nach außen!' },
      { icon: '📡', title: 'Stehende Welle: $\\Delta x = \\frac{\\lambda}{2}$', text: 'Benachbarte Maxima vor einer Metallplatte liegen eine HALBE Wellenlänge auseinander — schwächere Reflexion lässt $I_{\\min} > 0$!' }
    ],
    cinemaId: 'cinema-light',
    labId: 'lab-light',
    causeFlow: {
      title: 'Wirkungskette: Doppelspalt-Änderung & Gitter-Fehleranalyse',
      normalLabel: '🔬 Doppelspalt: Spaltabstand d verkleinern ($d \\downarrow$)',
      altLabel: 'Was wäre wenn? Schirmabstand e zu groß gemessen (Fehler!)',
      normal: [
        { k: '1 · Spalt', sym: '$d \\downarrow$', dir: 'down', t: 'Spalte rücken enger zusammen', d: 'Man tauscht den Doppelspalt gegen einen mit kleinerem Spaltmittenabstand $d$ (z. B. halb so groß).' },
        { k: '2 · Winkel', sym: '$\\sin\\alpha \\uparrow$', dir: 'up', t: 'Größerer Beugungswinkel', d: 'In $\\sin\\alpha = \\frac{n\\cdot\\lambda}{d}$ steht $d$ im Nenner $\\Rightarrow$ für denselben Gangunterschied $\\Delta s = n\\lambda$ braucht es einen größeren Winkel!' },
        { k: '3 · Schirm', sym: '$a_n \\uparrow$', dir: 'up', t: 'Streifen wandern auseinander', d: 'In $a_n \\approx \\frac{n\\cdot\\lambda\\cdot e}{d}$ verdoppelt sich der Abstand zwischen benachbarten Maxima (und Minima)!' },
        { k: '4 · Grenze', sym: '$n_{\\max} \\downarrow$', dir: 'res', t: 'Weniger Ordnungen sichtbar!', d: 'Da $\\sin\\alpha \\le 1$ bleiben muss, passen insgesamt weniger Ordnungen $n_{\\max} = \\lfloor\\frac{d}{\\lambda}\\rfloor$ in den Halbraum!' }
      ],
      alt: [
        { k: '1 · Messfehler', sym: '$e_{\\text{mess}} \\uparrow$', dir: 'up', t: 'Maßband hing durch', d: 'Der Abstand $e$ zwischen Doppelspalt/Gitter und Schirm wird systematisch zu groß abgelesen.' },
        { k: '2 · Winkel', sym: '$\\alpha \\downarrow$', dir: 'down', t: 'Berechnetes $\\alpha$ zu klein', d: 'In $\\tan\\alpha = \\frac{a}{e}$ steht $e$ im Nenner $\\Rightarrow$ der berechnete Winkel $\\alpha$ wird zu klein!' },
        { k: '3 · Sinus', sym: '$\\sin\\alpha \\downarrow$', dir: 'down', t: '$\\sin\\alpha$ fällt zu klein aus', d: 'Kleinerer Winkel bedeutet kleinerer Sinuswert in der Beugungsgleichung.' },
        { k: '4 · Ergebnis', sym: '$\\lambda \\downarrow \\; / \\; d \\uparrow$', dir: 'res', t: 'Systematischer Endfehler!', d: '$\\lambda = d\\cdot\\sin\\alpha$ wird ZU KLEIN — aber $d = \\frac{\\lambda}{\\sin\\alpha}$ (CD-Spurabstand!) wird ZU GROSS berechnet!' }
      ]
    },
    playbook: {
      badge: '🧭 Transfer · Unbekanntes Problem #8',
      title: 'Neues Problem: Laser-Doppelspalt, Noise-Cancelling & Blu-ray',
      scenario: 'Ein grüner Laser ($\\lambda = 532\\,\\text{nm}$) beleuchtet einen Doppelspalt ($d = 0{,}10\\,\\text{mm}$) im Abstand $e = 2{,}0\\,\\text{m}$ zum Schirm. Außerdem: Noise-Cancelling-Kopfhörer nutzen destruktive Interferenz, und Blu-ray ($d = 0{,}32\\,\\mu\\text{m}$) braucht blaues Licht ($405\\,\\text{nm}$) statt rotem ($650\\,\\text{nm}$)!',
      steps: [
        {
          q: 'Schritt 1 (Doppelspalt — 1. Minimum vs. 1. Maximum): Welchen Gangunterschied $\\Delta s$ haben die beiden Teilwellen im $1.$ DUNKELEN Minimum direkt neben dem zentralen $0.$ Maximum — und was passiert mit den Streifen, wenn man statt Grün einen ROTEN Laser ($650\\,\\text{nm}$) nimmt?',
          options: [
            { text: '$\\Delta s = \\frac{1}{2}\\lambda$ (Berg trifft Tal!), und mit rotem Laser ($\\lambda\\uparrow$) wandern die Streifen WEITER AUSEINANDER ($a_n \\propto \\lambda$)!', ok: true, fb: 'Volltreffer! Merke für die Klausur: Das 1. Minimum liegt bei $k = 0 \\Rightarrow \\Delta s = (0 + \\frac{1}{2})\\lambda = \\frac{\\lambda}{2}$ genau in der Mitte zwischen 0. und 1. Maximum!' },
            { text: '$\\Delta s = \\frac{3}{2}\\lambda$, und mit rotem Laser rücken die Streifen näher zusammen.', ok: false, fb: 'Zwei kleine Fallen: Das ALLERERSTE Minimum hat $\\Delta s = \\frac{1}{2}\\lambda$ (nicht $\\frac{3}{2}\\lambda$), und größere Wellenlänge $\\lambda$ spreizt das Muster weiter auf!' },
            { text: '$\\Delta s = 1\\cdot\\lambda$ — dort ist es dunkel.', ok: false, fb: 'Bei $\\Delta s = 1\\cdot\\lambda$ treffen Berg auf Berg $\\Rightarrow$ das ist das 1. helle MAXIMUM!' }
          ]
        },
        {
          q: 'Schritt 2 (Doppelspalt vs. Gitter): Du ersetzt den Doppelspalt ($d = 0{,}10\\,\\text{mm}$) durch ein Optisches Gitter mit demselben Spaltabstand $d = 0{,}10\\,\\text{mm}$, aber $100$ Spalten. Wie verändert sich das Schirmbild?',
          options: [
            { text: 'Die Maxima bleiben exakt an DENSELBEN Stellen, werden aber viel schärfer, schmaler und heller — mit breiter Dunkelheit dazwischen!', ok: true, fb: '100 % Abitur-Standardwissen! Die Position hängt nur von $d$ und $\\lambda$ ab; die Spaltanzahl $N$ macht die Hauptmaxima schärfer und intensiver!' },
            { text: 'Die Maxima wandern doppelt so weit nach außen.', ok: false, fb: 'Da $d$ und $\\lambda$ gleich geblieben sind, bleibt $\\sin\\alpha = \\frac{n\\lambda}{d}$ unverändert — nur die Schärfe & Helligkeit ändern sich!' }
          ]
        },
        {
          q: 'Schritt 3 (Blu-ray & Noise-Cancelling): Warum funktioniert ein roter Laser ($\\lambda = 650\\,\\text{nm}$) an einer Blu-ray ($d = 0{,}32\\,\\mu\\text{m} = 320\\,\\text{nm}$) für ein $1.$ Beugungsmaximum nicht mehr — und wie erzeugt Noise-Cancelling Stille?',
          options: [
            { text: 'Weil $\\sin\\alpha = \\frac{\\lambda}{d} = \\frac{650}{320} > 1$ keine Lösung mehr hat (Beugungsgrenze!) — und Noise-Cancelling nutzt destruktive Interferenz ($\\Delta s = \\frac{\\lambda}{2}$, Gegenschall)!', ok: true, fb: 'Genial! Du hast Doppelspalt, Gitter, Beugungsgrenze und destruktive Interferenz komplett in einem System verbunden.' },
            { text: 'Weil rotes Licht an Kunststoffen nicht reflektiert wird.', ok: false, fb: 'Schau in $\\sin\\alpha = \\frac{\\lambda}{d}$: Sobald $\\lambda > d$, wäre $\\sin\\alpha > 1$ — mathematisch unmöglich!' }
          ]
        }
      ]
    }
  }
];
