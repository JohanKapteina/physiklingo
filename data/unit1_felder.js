window.PHYSIK_UNITS = window.PHYSIK_UNITS || [];

window.PHYSIK_UNITS.push({
  id: 'q1_part1',
  number: 'Q1.1',
  title: 'Q1 · Gravitation & Elektrisches Feld',
  subtitle: 'Keplersche Gesetze, Exoplaneten, Plattenkondensator, Potential & RC-Entladung',
  theme: 'green',
  lessons: [
    {
      id: 'u1_l1',
      title: 'Gravitation & Keplersche Gesetze',
      subtitle: 'Gravitationsgesetz, 3. Kepler, Hubarbeit & Exoplaneten',
      icon: '🪐',
      briefing: {
        lead: 'Im Gravitationsfeld wirkt die Gravitationskraft als Radialkraft auf Planeten und Satelliten. Mit dem 3. Keplerschen Gesetz und der Transitmethode lassen sich ganze Planetensysteme vermessen.',
        cards: [
          { formula: 'F<sub>G</sub> = G · (M · m) / r²', desc: 'Newtonsches Gravitationsgesetz (G = 6,674 · 10⁻¹¹ m³/(kg·s²))' },
          { formula: 'F<sub>R</sub> = m · v² / r = F<sub>G</sub>', desc: 'Kreisbahnbedingung ⇒ v = √(G·M / r) ~ 1/√r' },
          { formula: 'T₁² / a₁³ = T₂² / a₂³ = 4π² / (G·M)', desc: '3. Keplersches Gesetz (für Sonne: C = 1 a²/AE³)' },
          { formula: 'ΔW = G · M · m · (1/r<sub>A</sub> − 1/r<sub>E</sub>)', desc: 'Hubarbeit im Radialfeld (von r<sub>A</sub> nach r<sub>E</sub>)' }
        ]
      },
      exercises: [
        {
          id: 'u1_l1_e1',
          type: 'choice',
          conceptTag: '🧰 Tafelwerk-Wahl',
          svg: `<svg viewBox="0 0 320 120" width="320" height="120">
            <rect width="320" height="120" rx="12" fill="#0f172a"/>
            <circle cx="95" cy="60" r="16" fill="#facc15"/>
            <ellipse cx="155" cy="60" rx="115" ry="42" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="5 3"/>
            <circle cx="270" cy="60" r="6" fill="#4ade80"/>
            <text x="155" y="112" text-anchor="middle" font-size="10.5" fill="#cbd5e1">Bekannt: Umlaufzeit T = 76 Jahre · Gesucht: Bahngröße a</text>
          </svg>`,
          prompt: 'Klausur-Situation: Du kennst die Umlaufzeit T eines Kometen (76 Jahre) und suchst seine große Halbachse a. Welches Prinzip aus dem Tafelwerk verbindet Umlaufzeit und Bahngröße zweier Körper um denselben Stern?',
          options: [
            '3. Keplersches Gesetz (T₁² / a₁³ = T₂² / a₂³) — Vergleich mit der Erde (1 a, 1 AE) reicht sofort!',
            'Hubarbeit im Radialfeld ΔW = G·M·m·(1/r_A − 1/r_E)',
            'Drehimpulserhaltung v₁·r₁ = v₂·r₂',
            'Transitmethode ΔS/S₀ = r_P² / r_S²'
          ],
          correct: 0,
          hint: 'Du suchst einen direkten Zusammenhang zwischen Umlaufzeit T und großer Halbachse a — ohne die Masse des Kometen zu kennen!',
          explanation: 'Genau! Du musst das 3. Keplersche Gesetz nicht auswendig herleiten können — du musst wissen, DASS es existiert und immer dann dein Werkzeug ist, wenn du T und a von Körpern um dasselbe Zentralgestirn verknüpfen willst!'
        },
        {
          id: 'u1_l1_e2',
          type: 'numeric',
          prompt: 'Komet Halley (aus deinen Notizen): Letzter Periheldurchgang 1986, nächster 2062 (T = 76 a). Berechne die große Halbachse a<sub>K</sub> in AE!',
          context: 'Nutze das 3. Keplersche Gesetz mit der Erde als Referenz (T<sub>Erde</sub> = 1 a, a<sub>Erde</sub> = 1 AE).',
          prefix: 'a<sub>K</sub> =',
          unit: 'AE',
          answer: 17.94,
          tolerance: 0.25,
          hint: 'T² / a³ = 1 a²/AE³ ⇒ a = ∛(76²).',
          explanation: 'Mit T = 2062 − 1986 = 76 a folgt a³ = 76² AE³ = 5776 AE³, also a = ∛5776 ≈ 17,94 AE.'
        },
        {
          id: 'u1_l1_e3',
          type: 'choice',
          prompt: 'Wie hängt die Bahngeschwindigkeit v eines Planeten auf einer Kreisbahn vom Bahnradius r ab?',
          options: [
            'v ist proportional zu 1 / √r (weiter außen langsamer)',
            'v ist proportional zu √r (weiter außen schneller)',
            'v ist proportional zu 1 / r²',
            'v ist unabhängig vom Bahnradius r'
          ],
          correct: 0,
          hint: 'Setze F<sub>G</sub> = F<sub>R</sub>, also G·M·m / r² = m·v² / r, und stelle nach v um.',
          explanation: 'Aus G·M·m / r² = m·v² / r kürzt sich m und ein r heraus: v² = G·M / r ⇒ v = √(G·M / r) ~ 1/√r. Das war auch Teilaufgabe 4 im Berlin-Abi 2020!'
        },
        {
          id: 'u1_l1_e4',
          type: 'numeric',
          prompt: 'Abi 2020 (Kepler-90): Der Planet Kepler-90f hat die Entfernung r = 72,0 · 10⁶ km und die Umlaufzeit T = 120,9 Tage. Berechne seine Bahngeschwindigkeit v in km/s!',
          context: 'Tipp: 1 Tag = 86 400 s. Nutze v = 2π·r / T.',
          prefix: 'v =',
          unit: 'km/s',
          answer: 43.3,
          tolerance: 1.0,
          hint: 'T = 120,9 · 86400 s = 1,0446 · 10⁷ s. Dann v = (2π · 72,0 · 10⁶ km) / T.',
          explanation: 'v = 2π · 72,0·10⁶ km / (120,9 · 86400 s) ≈ 452,39·10⁶ / 10,446·10⁶ ≈ 43,3 km/s.'
        },
        {
          id: 'u1_l1_e5',
          type: 'choice',
          prompt: 'Exoplaneten-Transitmethode (Abi 2020): Beim Vorbeiziehen eines Planeten vor seinem Stern sinkt die Strahlungsintensität um ΔS/S₀ = r<sub>P</sub>² / r<sub>S</sub>². Warum gilt dieses Verhältnis?',
          options: [
            'Weil der Planet eine Kreisfläche π·r<sub>P</sub>² der Sternscheibe π·r<sub>S</sub>² verdeckt',
            'Weil die Gravitationskraft mit 1/r² abnimmt',
            'Weil die Kugelvolumina sich wie r² verhalten',
            'Weil das Licht am Planeten um den Faktor r<sub>P</sub>² gebeugt wird'
          ],
          correct: 0,
          hint: 'Vergleiche die Querschnittsflächen A = π·r² von Planet und Stern.',
          explanation: 'Der Planet verdeckt den Flächenanteil A<sub>Planet</sub> / A<sub>Stern</sub> = (π·r<sub>P</sub>²) / (π·r<sub>S</sub>²) = r<sub>P</sub>² / r<sub>S</sub>². Deshalb sinkt die gemessene Helligkeit genau um diesen Bruchteil!'
        },
        {
          id: 'u1_l1_e6',
          type: 'order',
          prompt: 'Bringe die Schritte zur Herleitung des 3. Keplerschen Gesetzes in die richtige Reihenfolge!',
          steps: [
            'Gravitationskraft als Radialkraft ansetzen: F<sub>G</sub> = F<sub>R</sub>',
            'Formeln einsetzen: G·M·m / r² = m·v² / r und m kürzen',
            'Bahngeschwindigkeit v = 2π·r / T einsetzen',
            'Nach r³ / T² umstellen: r³ / T² = G·M / (4π²) = const.'
          ],
          hint: 'Starte mit dem Kräftegleichgewicht, setze dann v ein und isoliere r³ und T².',
          explanation: 'Über F<sub>G</sub> = F<sub>R</sub> und v = 2πr/T erhält man G·M/r = 4π²r²/T² und somit r³/T² = G·M/(4π²) — eine reine Konstante des Zentralgestirns!'
        }
      ]
    },
    {
      id: 'u1_l2',
      title: 'Elektrisches Feld & Kondensator',
      subtitle: 'Coulombkraft, Plattenkondensator, Kapazität, Potential & Gewitter',
      icon: '⚡',
      briefing: {
        lead: 'Zwischen geladenen Platten entsteht ein homogenes elektrisches Feld. Die Kapazität C gibt an, wie viel Ladung pro Spannung gespeichert werden kann.',
        cards: [
          { formula: 'E = F<sub>el</sub> / q = U / d', desc: 'Elektrische Feldstärke im homogenen Plattenkondensator' },
          { formula: 'C = Q / U = ε₀ · ε<sub>r</sub> · A / d', desc: 'Kapazität in Farad [F = C/V], ε₀ = 8,854 · 10⁻¹² F/m' },
          { formula: 'W<sub>el</sub> = ½ · C · U²', desc: 'Gespeicherte elektrische Feldenergie im Kondensator' },
          { formula: 'U = Δφ = W / q', desc: 'Spannung als Potentialdifferenz; Äquipotentiallinien ⊥ Feldlinien' }
        ]
      },
      exercises: [
        {
          id: 'u1_l2_e1',
          type: 'match',
          prompt: 'Ordne jeder physikalischen Größe die richtige Einheit bzw. Formel zu!',
          pairs: [
            { left: 'Kapazität C', right: 'Farad (F = As/V)' },
            { left: 'Elektrische Feldstärke E', right: 'V/m (= N/C)' },
            { left: 'Coulombkraft F<sub>C</sub>', right: '(q₁·q₂) / (4πε₀·r²)' },
            { left: 'Feldenergie W<sub>el</sub>', right: '½ · C · U²' }
          ],
          hint: 'Denke an C = Q/U, E = U/d und das Quadrat bei der Kondensatorenergie!',
          explanation: 'Achtung Klausur-Falle: Bei der Energie im Kondensator steht U² (W = ½·C·U²), weil beim Aufladen die Spannung linear mit Q ansteigt (Dreiecksfläche im U-Q-Diagramm)!'
        },
        {
          id: 'u1_l2_e2',
          type: 'numeric',
          prompt: 'Gewitter-Aufgabe (aus deinen Notizen): Zwischen Wolke und Hausdach (d = 500 m) herrscht U = 1,0 · 10⁵ kV. Berechne die elektrische Feldstärke E in kV/m!',
          context: 'Annahme: Homogenes elektrisches Feld zwischen Wolke und Boden.',
          prefix: 'E =',
          unit: 'kV/m',
          answer: 200,
          tolerance: 2,
          hint: 'E = U / d. Rechne direkt in kV und m: (100 000 kV) / (500 m).',
          explanation: 'E = (1,0 · 10⁵ kV) / 500 m = 200 kV/m = 2,0 · 10⁵ V/m. Da die Durchschlagsfeldstärke der Luft bei ca. 3000 kV/m liegt, ist ein spontaner Blitz im homogenen Modell noch unwahrscheinlich (erst durch Spitzenwirkung/Blitzableiter steigt E lokal stark an).'
        },
        {
          id: 'u1_l2_e3',
          type: 'numeric',
          prompt: 'Abitur 2014 (aus deinen Notizen): Ein Plattenkondensator mit Radius r = 12 cm und Plattenabstand d = 5 mm (Luft, ε<sub>r</sub> = 1) wird an U = 4000 V gelegt. Berechne seine Kapazität C in pF!',
          context: 'A = π·r² ≈ 0,0452 m², ε₀ = 8,854 · 10⁻¹² F/m. (1 pF = 10⁻¹² F)',
          prefix: 'C =',
          unit: 'pF',
          answer: 80.1,
          tolerance: 2.0,
          hint: 'C = ε₀ · ε<sub>r</sub> · A / d = 8,854·10⁻¹² · 0,04524 / 0,005.',
          explanation: 'A = π · (0,12 m)² ≈ 0,04524 m². Damit ist C = 8,854·10⁻¹² F/m · 0,04524 m² / 0,005 m ≈ 8,01·10⁻¹¹ F = 80,1 pF. Die Ladung beträgt Q = C·U ≈ 3,2·10⁻⁷ C.'
        },
        {
          id: 'u1_l2_e4',
          type: 'choice',
          prompt: 'Kapazitiver S-Bahn-Sensortaster (Abi 2020 B): Ein Finger (überwiegend Wasser, ε<sub>r</sub> ≈ 80) nähert sich dem Plattenkondensator des Tasters. Was passiert mit der Kapazität C?',
          options: [
            'C steigt stark an, weil Wasser eine sehr hohe Dielektrizitätszahl ε<sub>r</sub> hat',
            'C sinkt, weil der Finger die Feldlinien abschirmt',
            'C bleibt konstant, weil der Plattenabstand d sich nicht ändert',
            'C wird Null, weil Wasser den Kondensator sofort entlädt'
          ],
          correct: 0,
          hint: 'Schau dir die Formel C = ε₀ · ε<sub>r</sub> · A / d an.',
          explanation: 'Wird ein Dielektrikum mit großem ε<sub>r</sub> (Wasser ≈ 80 vs. Luft ≈ 1) ins elektrische Feld gebracht, steigt C = ε₀·ε<sub>r</sub>·A/d deutlich an — dadurch verstimmt sich der angeschlossene Schwingkreis und öffnet die S-Bahn-Tür!'
        },
        {
          id: 'u1_l2_e5',
          type: 'choice',
          prompt: 'Wie verlaufen Äquipotentiallinien in einem elektrischen Feld immer im Verhältnis zu den Feldlinien?',
          options: [
            'Immer senkrecht (90°) zu den elektrischen Feldlinien',
            'Immer parallel zu den elektrischen Feldlinien',
            'Unter einem 45°-Winkel zu den Feldlinien',
            'Sie schneiden sich nur im homogenen Feld senkrecht'
          ],
          correct: 0,
          hint: 'Verschiebt man eine Ladung entlang einer Äquipotentiallinie, ist die Arbeit W = 0.',
          explanation: 'Entlang einer Äquipotentiallinie bleibt das Potential konstant (Δφ = 0), also wird keine Arbeit verrichtet (W = F·s·cos(90°) = 0). Deshalb stehen Äquipotentiallinien immer senkrecht auf den Feldlinien.'
        },
        {
          id: 'u1_l2_e6',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          svg: `<svg viewBox="0 0 320 120" width="320" height="120">
            <rect width="320" height="120" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <rect x="65" y="25" width="12" height="70" rx="3" fill="#ef4444"/>
            <rect x="235" y="25" width="12" height="70" rx="3" fill="#2563eb"/>
            <line x1="255" y1="60" x2="295" y2="60" stroke="#0f172a" stroke-width="3"/>
            <polygon points="302,60 292,54 292,66" fill="#0f172a"/>
            <text x="155" y="54" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">Abgetrennt: Q = konstant!</text>
            <text x="155" y="74" text-anchor="middle" font-size="11" fill="#334155">Plattenabstand d wird verdoppelt →</text>
          </svg>`,
          prompt: 'System-Experiment: Ein geladener Kondensator wird von der Batterie GETRENNT (Ladung Q bleibt gefangen). Jetzt ziehst du die Platten auf den doppelten Abstand auseinander. Was passiert mit Kapazität C und Spannung U?',
          options: [
            'C halbiert sich (Platten weiter weg) ⇒ Spannung U VERDOPPELT sich, weil Q nicht abfließen kann',
            'C und U bleiben beide gleich, weil keine Batterie dran ist',
            'C verdoppelt sich und Spannung U halbiert sich',
            'Spannung U fällt sofort auf 0 V'
          ],
          correct: 0,
          hint: 'Überlege anschaulich: Ungleiche Ladungen ziehen sich an — du musst Kraft/Arbeit aufwenden, um sie auseinanderzuziehen! Diese Energie steckt danach im Feld (höhere Spannung U)!',
          explanation: 'Wichtige Klausur-Unterscheidung: 1) Batterie ABGETRENNT ⇒ Q konstant, d↑ ⇒ C↓ ⇒ U = Q/C ↑ (und du leistest mechanische Arbeit!). 2) Batterie BLEIBT DRAN ⇒ U konstant, d↑ ⇒ C↓ ⇒ Q = C·U ↓ (Ladung fließt zurück).'
        }
      ]
    },
    {
      id: 'u1_l3',
      title: 'RC-Glied, Schaltungen & Linearisierung',
      subtitle: 'Reihen-/Parallelschaltung, τ = R·C, Entladekurve & ln(U(t))',
      icon: '📈',
      briefing: {
        lead: 'Beim Entladen eines Kondensators über einen Widerstand fällt die Spannung exponentiell ab. Durch Logarithmieren wird aus der Kurve eine Gerade, aus deren Steigung man C oder R präzise bestimmt.',
        cards: [
          { formula: 'Parallel: C<sub>ges</sub> = C₁ + C₂', desc: 'Effektive Plattenfläche addiert sich (gleiche Spannung U)' },
          { formula: 'Reihe: 1/C<sub>ges</sub> = 1/C₁ + 1/C₂', desc: 'Gesamtkapazität ist kleiner als jede Einzelkapazität!' },
          { formula: 'U(t) = U₀ · e<sup>−t / (R·C)</sup>', desc: 'Entladekurve mit Zeitkonstante τ = R·C (nach τ noch 36,8%)' },
          { formula: 'ln(U(t)) = ln(U₀) − (1/(R·C)) · t', desc: 'Linearisierung: Steigung m = −1 / (R·C)!' }
        ]
      },
      exercises: [
        {
          id: 'u1_l3_e1',
          type: 'choice',
          prompt: 'Zwei identische Kondensatoren mit je C = 1000 µF werden einmal parallel und einmal in Reihe geschaltet. Wie groß ist C<sub>ges</sub> jeweils?',
          options: [
            'Parallel: 2000 µF · In Reihe: 500 µF',
            'Parallel: 500 µF · In Reihe: 2000 µF',
            'Parallel: 2000 µF · In Reihe: 1000 µF',
            'Beide Schaltungen ergeben 1000 µF'
          ],
          correct: 0,
          hint: 'Kondensatoren verhalten sich genau umgekehrt zu ohmschen Widerständen!',
          explanation: 'Achtung Klausur-Falle! Parallel addieren sich die Kapazitäten (C<sub>ges</sub> = C₁ + C₂ = 2000 µF, größere Fläche). In Reihe gilt 1/C<sub>ges</sub> = 1/C₁ + 1/C₂ ⇒ C<sub>ges</sub> = 500 µF.'
        },
        {
          id: 'u1_l3_e2',
          type: 'numeric',
          prompt: 'Ein Kondensator (C = 470 µF) entlädt sich über einen Widerstand R = 10 kΩ. Berechne die Zeitkonstante τ in Sekunden!',
          context: 'SI-Einheiten: 470 µF = 470 · 10⁻⁶ F, 10 kΩ = 10 000 Ω.',
          prefix: 'τ =',
          unit: 's',
          answer: 4.7,
          tolerance: 0.1,
          hint: 'τ = R · C = 10 000 Ω · 470 · 10⁻⁶ F.',
          explanation: 'τ = R · C = 10⁴ Ω · 4,7 · 10⁻⁴ F = 4,7 s. Nach 4,7 s ist die Spannung auf 1/e ≈ 36,8 % (Abnahme um ca. 63,2 %) abgefallen.'
        },
        {
          id: 'u1_l3_e3',
          type: 'choice',
          prompt: 'Nach genau einer Zeitkonstante t = τ = R·C beim Entladen eines Kondensators beträgt die verbleibende Spannung U(τ) etwa ...',
          svg: `<svg viewBox="0 0 320 150" width="320" height="150">
            <line x1="35" y1="125" x2="295" y2="125" stroke="#334155" stroke-width="2"/>
            <line x1="35" y1="15" x2="35" y2="125" stroke="#334155" stroke-width="2"/>
            <path d="M 35 25 Q 95 95, 280 121" fill="none" stroke="#1cb0f6" stroke-width="3.5"/>
            <line x1="105" y1="88" x2="105" y2="125" stroke="#ff9600" stroke-width="2" stroke-dasharray="4 3"/>
            <line x1="35" y1="88" x2="105" y2="88" stroke="#ff9600" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="105" cy="88" r="5" fill="#ff9600"/>
            <text x="12" y="30" font-size="12" font-weight="bold" fill="#334155">U₀</text>
            <text x="5" y="92" font-size="11" font-weight="bold" fill="#d97706">U(τ)</text>
            <text x="100" y="142" font-size="12" font-weight="bold" fill="#d97706">τ</text>
            <text x="285" y="142" font-size="12" font-weight="bold" fill="#334155">t</text>
          </svg>`,
          options: [
            '37 % von U₀ (weil e⁻¹ ≈ 0,368)',
            '50 % von U₀ (Halbwertszeit)',
            '63 % von U₀ (Abnahme um 37 %)',
            '10 % von U₀'
          ],
          correct: 0,
          hint: 'Setze t = τ in U(t) = U₀ · e^(−t/τ) ein: e⁻¹ = 1/e ≈ 0,368.',
          explanation: 'U(τ) = U₀ · e⁻¹ ≈ 0,368 · U₀ ≈ 37 % von U₀! Die Spannung hat also um 63 % abgenommen. (Die Halbwertszeit wäre T½ = τ · ln(2) ≈ 0,693·τ.)'
        },
        {
          id: 'u1_l3_e4',
          type: 'numeric',
          prompt: 'Klausur-Falle Linearisierung! Du trägst ln(U(t)) über t auf und misst die Steigung m = −1,6 s⁻¹. Der Entladewiderstand beträgt R = 5 kΩ. Berechne die Kapazität C in µF!',
          context: 'Achtung: ln(U(t)) = ln(U₀) − (1 / (R·C)) · t. Also ist m = −1 / (R·C), NICHT −R·C!',
          prefix: 'C =',
          unit: 'µF',
          answer: 125,
          tolerance: 4,
          hint: 'Stelle m = −1 / (R·C) nach C um: C = −1 / (m · R) = 1 / (1,6 · 5000).',
          explanation: 'Aus m = −1/(R·C) folgt C = 1 / (|m| · R) = 1 / (1,6 s⁻¹ · 5000 Ω) = 1 / 8000 F = 0,000125 F = 125 µF. Super wichtig für die Grafikauswertung in der Klausur!'
        },
        {
          id: 'u1_l3_e5',
          type: 'choice',
          prompt: 'Kirchhoffsche Regeln: Was sagt die Maschenregel beim Entladevorgang eines Kondensators über einen Widerstand R aus?',
          options: [
            'Die Summe aller Spannungen in der geschlossenen Masche ist Null (U<sub>C</sub> + U<sub>R</sub> = 0)',
            'Die Summe aller Ströme in einem Knoten ist Null',
            'Der Strom ist beim Entladen immer konstant',
            'Die Spannung am Kondensator bleibt konstant'
          ],
          correct: 0,
          hint: 'Knotenregel = Ströme am Verzweigungspunkt; Maschenregel = Spannungen im geschlossenen Umlauf.',
          explanation: 'Maschenregel: Σ U = 0 in jeder geschlossenen Masche. Knotenregel: Σ I<sub>ein</sub> = Σ I<sub>aus</sub> an jedem Verzweigungspunkt.'
        },
        {
          id: 'u1_l3_e6',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          svg: `<svg viewBox="0 0 320 120" width="320" height="120">
            <rect width="320" height="120" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <line x1="35" y1="82" x2="295" y2="82" stroke="#334155" stroke-width="2"/>
            <line x1="35" y1="15" x2="35" y2="108" stroke="#334155" stroke-width="2"/>
            <line x1="35" y1="26" x2="265" y2="102" stroke="#16a34a" stroke-width="3"/>
            <text x="165" y="34" font-size="11" font-weight="bold" fill="#15803d">Messpunkte ln(U(t)) liegen auf einer Geraden!</text>
            <text x="165" y="54" font-size="10.5" fill="#475569">y = ln(U₀) − (1/(R·C)) · t</text>
            <text x="285" y="96" font-size="10.5" font-weight="bold" fill="#334155">t</text>
          </svg>`,
          prompt: 'Warum logarithmiert man in der Physik Messwerte U(t) einer Kondensatorentladung und trägt ln(U(t)) über der Zeit t auf?',
          options: [
            'Weil nur bei einem echten exponentiellen Abfall eine GERADE entsteht — und man aus ihrer konstanten Steigung m = −1/(R·C) sehr genau C oder R ablesen kann',
            'Weil man sonst negative Zeiten bekommt',
            'Weil der Kondensator sich eigentlich linear entlädt',
            'Um die Einheit Volt wegzukürzen'
          ],
          correct: 0,
          hint: 'Mit dem Auge kann man schwer erkennen, ob eine Kurve wirklich eine e-Funktion ist — eine Gerade mit dem Lineal aber sofort!',
          explanation: 'Das ist der Sinn jeder Linearisierung in der Physik: 1) Nachweis des funktionalen Zusammenhangs (Gerade = Exponentialfunktion bestätigt!) und 2) genaue Bestimmung der Systemkonstante τ = R·C aus der Steigung über alle Messpunkte hinweg!'
        }
      ]
    }
  ]
});

window.PHYSIK_UNITS.push({
  id: 'q1_part2',
  number: 'Q1.2',
  title: 'Q1 · Magnetfeld & Teilchen in Feldern',
  subtitle: 'Lorentzkraft, Spulenfeld, Elektronenkanone, Fadenstrahlrohr, Massenspektrometer & Feldvergleich',
  theme: 'purple',
  lessons: [
    {
      id: 'u1_l4',
      title: 'Magnetfeld & Lorentzkraft',
      subtitle: 'Spulenfeld, Rechte-/Linke-Hand-Regel, Leiterschaukel & Parallele Leiter',
      icon: '🧲',
      briefing: {
        lead: 'Stromdurchflossene Leiter erzeugen Magnetfelder — und auf bewegte Ladungen im Magnetfeld wirkt die Lorentzkraft senkrecht zur Bewegung und zum B-Feld.',
        cards: [
          { formula: 'B<sub>Spule</sub> = μ₀ · μ<sub>r</sub> · (I · N) / l', desc: 'Magnetfeld einer langen Spule (μ₀ = 4π·10⁻⁷ N/A²)' },
          { formula: 'B<sub>Leiter</sub> = μ₀ · μ<sub>r</sub> · I / (2π · r)', desc: 'Magnetfeld um einen langen geraden Leiter im Abstand r' },
          { formula: 'F<sub>L</sub> = q · v · B  bzw.  F<sub>L</sub> = I · l · B', desc: 'Lorentzkraft (bei 90°-Winkel zwischen v bzw. I und B)' },
          { formula: 'Hand-Regel (U-V-W / F-B-I)', desc: 'Linke Hand = physikalisch (− → +); Rechte Hand = technisch (+ → −)' }
        ]
      },
      exercises: [
        {
          id: 'u1_l4_e1',
          type: 'choice',
          prompt: 'Schülerexperiment (aus deinen Notizen): Eine rote Spule hat MEHR Windungen als eine blaue Spule, wird an dieselbe Batterie angeschlossen — und hat trotzdem ein SCHWÄCHERES Magnetfeld B! Warum?',
          options: [
            'Mehr Windungen ⇒ längerer Draht ⇒ größerer Widerstand R ⇒ kleinere Stromstärke I = U/R',
            'Mehr Windungen heben sich im Magnetfeld gegenseitig auf',
            'Die rote Farbe erhöht die Permeabilitätszahl μ<sub>r</sub>',
            'Die Formel B = μ₀·I·N/l gilt nur für Wechselstrom'
          ],
          correct: 0,
          hint: 'Prüfe in B = μ₀·μᵣ·I·N/l, welche andere Größe sich verändert, wenn die Batteriespannung U konstant bleibt.',
          explanation: 'In eurem Protokoll hatte die rote Spule R = 5,4 Ω (blau: 3,0 Ω). Durch den 1,8-fach größeren Widerstand floss bei gleicher Spannung U deutlich weniger Strom I, was den Effekt von N überkompensierte!'
        },
        {
          id: 'u1_l4_e2',
          type: 'numeric',
          prompt: 'Ein Sonnenwind-Proton (q = 1,602 · 10⁻¹⁹ C) fliegt mit v = 1000 km/s senkrecht in das Erdmagnetfeld (B = 50 µT). Berechne die Lorentzkraft F<sub>L</sub> in 10⁻¹⁸ N!',
          context: 'Gib nur die Zahl vor 10⁻¹⁸ N an (z. B. 8,0 für 8,0 · 10⁻¹⁸ N).',
          prefix: 'F<sub>L</sub> =',
          unit: '· 10⁻¹⁸ N',
          answer: 8.01,
          tolerance: 0.2,
          hint: 'F<sub>L</sub> = q · v · B = 1,602·10⁻¹⁹ C · 10⁶ m/s · 50·10⁻⁶ T.',
          explanation: 'v = 1000 km/s = 10⁶ m/s, B = 50·10⁻⁶ T. Damit ist F<sub>L</sub> = 1,602·10⁻¹⁹ · 10⁶ · 50·10⁻⁶ = 8,01·10⁻¹⁸ N.'
        },
        {
          id: 'u1_l4_e3',
          type: 'choice',
          prompt: 'Richtung der Lorentzkraft (Dreifingerregel): Ein Elektronenstrahl (negativ!) fliegt nach RECHTS, das B-Feld zeigt IN die Zeichenebene hinein (⊗). In welche Richtung werden die Elektronen abgelenkt?',
          options: [
            'Nach UNTEN',
            'Nach OBEN',
            'Nach LINKS (sie werden abgebremst)',
            'Gar nicht, da sie parallel zum Feld fliegen'
          ],
          correct: 0,
          hint: 'Nutze die LINKE Hand (negative Teilchen): Daumen = Bewegungsrichtung (rechts), Zeigefinger = B-Feld (ins Blatt ⊗), Mittelfinger = Kraft F<sub>L</sub>.',
          explanation: 'Mit der linken Hand (für Elektronen): Daumen nach rechts, Zeigefinger ins Blatt hinein ⇒ der Mittelfinger zeigt nach UNTEN!'
        },
        {
          id: 'u1_l4_e4',
          type: 'choice',
          prompt: 'Zwei parallele, gerade Leiter werden von gleichgerichteten Strömen I₁ und I₂ durchflossen (wie in deinen Notizen). Wie wirken die Leiter aufeinander?',
          options: [
            'Sie ziehen sich an',
            'Sie stoßen sich ab',
            'Sie üben keine Kraft aufeinander aus',
            'Sie drehen sich um 90° zueinander'
          ],
          correct: 0,
          hint: 'Bestimme erst das B-Feld von Leiter 1 am Ort von Leiter 2 (Rechte-Faust-Regel) und dann F<sub>L</sub> auf Leiter 2 (Rechte-Hand-Regel).',
          explanation: 'Gleichgerichtete Ströme ziehen sich an! Entgegengesetzte Ströme stoßen sich ab. Die Kraft beträgt F = I₂·l·μ₀·I₁ / (2π·d).'
        },
        {
          id: 'u1_l4_e5',
          type: 'numeric',
          prompt: 'Zwei parallele Leiter (l = 1,5 m, Abstand d = 10 cm) führen I₁ = 15 A und I₂ = 7 A in Luft (μ<sub>r</sub> = 1). Berechne die Kraft F<sub>L</sub> in 10⁻⁴ N!',
          context: 'Nutze F<sub>L</sub> = I₂ · l · μ₀ · I₁ / (2π · d) mit μ₀ = 4π · 10⁻⁷ N/A². (Tipp: 4π / 2π = 2!)',
          prefix: 'F<sub>L</sub> =',
          unit: '· 10⁻⁴ N',
          answer: 3.15,
          tolerance: 0.1,
          hint: 'F<sub>L</sub> = 7 · 1,5 · 2·10⁻⁷ · 15 / 0,10.',
          explanation: 'F<sub>L</sub> = 7 A · 1,5 m · (4π·10⁻⁷ / (2π · 0,1 m)) · 15 A = 7 · 1,5 · 2·10⁻⁶ · 15 = 3,15 · 10⁻⁴ N — genau das Ergebnis aus deinen Notizen!'
        },
        {
          id: 'u1_l4_e6',
          type: 'match',
          prompt: 'Ordne Experiment/Größe der richtigen physikalischen Aussage zu!',
          pairs: [
            { left: 'Leiterschaukel: Pole der Batterie tauschen', right: 'Kraftrichtung kehrt sich um' },
            { left: 'Beide (Magnet UND Batterie) umdrehen', right: 'Kraftrichtung bleibt gleich' },
            { left: 'Technische Stromrichtung', right: 'Von Plus nach Minus (Rechte Hand)' },
            { left: 'Physikalische Stromrichtung', right: 'Von Minus nach Plus (Linke Hand)' }
          ],
          hint: 'Zweimal Vorzeichen umdrehen hebt sich auf!',
          explanation: 'Sowohl die Richtung von B als auch die Richtung von I drehen das Vorzeichen der Lorentzkraft um — dreht man beides gleichzeitig, bleibt die Bewegungsrichtung gleich.'
        }
      ]
    },
    {
      id: 'u1_l5',
      title: 'Teilchen in Feldern & Massenspektrometer',
      subtitle: 'Elektronenkanone, Parabelbahn, Fadenstrahlrohr, Wien-Filter & Abi 2020 C',
      icon: '🔬',
      briefing: {
        lead: 'Eines der absoluten Top-Abiturthemen! Im E-Feld werden geladene Teilchen beschleunigt oder auf eine Parabelbahn abgelenkt; im B-Feld zwingt die Lorentzkraft sie auf eine Kreisbahn.',
        cards: [
          { formula: 'v₀ = √(2 · q · U<sub>B</sub> / m)', desc: 'Geschwindigkeit nach Elektronenkanone (E<sub>el</sub> = E<sub>kin</sub>)' },
          { formula: 'y(x) = (U / (4·d·U<sub>B</sub>)) · x²', desc: 'Parabelbahn im Quer-Kondensator (analog waagerechter Wurf)' },
          { formula: 'r = (m · v) / (q · B)', desc: 'Kreisbahnradius im B-Feld (F<sub>L</sub> = F<sub>R</sub>)' },
          { formula: 'e / m = 2 · U<sub>B</sub> / (r² · B²)', desc: 'Fadenstrahlrohr; Wien-Filter: v = E / B; Hall: U<sub>H</sub> = v·B·h' }
        ]
      },
      exercises: [
        {
          id: 'u1_l5_e1',
          type: 'choice',
          prompt: 'Massenspektrometer (Abi 2020 C): Vier einfach positive Ionen — schnelles/langsames Argon-38 und schnelles/langsames Argon-40 — durchfliegen erst ein E-Feld nach unten und dann ein B-Feld. Welche Bahnkurve (1 ganz oben bis 4 ganz unten) gehört zum LANGSAMEREN Argon-38-Ion?',
          svg: `<svg viewBox="0 0 360 175" width="360" height="175">
            <rect x="70" y="25" width="95" height="90" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" rx="6"/>
            <text x="110" y="45" font-size="13" font-weight="bold" fill="#0369a1">E ↓</text>
            <rect x="180" y="15" width="145" height="145" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2" rx="6"/>
            <text x="295" y="35" font-size="13" font-weight="bold" fill="#6b21a8">B ⊙</text>
            <line x1="15" y1="65" x2="70" y2="65" stroke="#1e293b" stroke-width="3"/>
            <text x="12" y="55" font-size="11" font-weight="bold" fill="#1e293b">Ionen</text>
            <path d="M 70 65 Q 125 68, 165 73 Q 230 85, 290 155" fill="none" stroke="#dc2626" stroke-width="2.2"/>
            <path d="M 70 65 Q 125 70, 165 79 Q 215 95, 255 155" fill="none" stroke="#ea580c" stroke-width="2.2"/>
            <path d="M 70 65 Q 125 74, 165 90 Q 200 108, 225 155" fill="none" stroke="#16a34a" stroke-width="2.2"/>
            <path d="M 70 65 Q 125 78, 165 102 Q 185 120, 200 155" fill="none" stroke="#2563eb" stroke-width="2.2"/>
            <text x="288" y="148" font-size="12" font-weight="bold" fill="#dc2626">(1)</text>
            <text x="252" y="148" font-size="12" font-weight="bold" fill="#ea580c">(2)</text>
            <text x="220" y="148" font-size="12" font-weight="bold" fill="#16a34a">(3)</text>
            <text x="188" y="148" font-size="12" font-weight="bold" fill="#2563eb">(4)</text>
          </svg>`,
          options: [
            'Bahnkurve (4) — stärkste Ablenkung im E-Feld UND kleinster Radius im B-Feld',
            'Bahnkurve (1) — schwächste Ablenkung im E-Feld UND größter Radius im B-Feld',
            'Bahnkurve (2)',
            'Bahnkurve (3)'
          ],
          correct: 0,
          hint: 'Prüfe y = q·E·s² / (2·m·v²) im E-Feld und r = m·v / (q·B) im B-Feld: kleines m UND kleines v!',
          explanation: 'Argon-38 hat die kleinere Masse m, und das langsamere Ion das kleinere v. Im E-Feld ist y ~ 1/(m·v²) maximal (stärkste Ablenkung nach unten), im B-Feld ist r = m·v/(q·B) minimal (engste Kurve) ⇒ eindeutig Kurve (4)! Kurve (1) ist das schnellere Argon-40.'
        },
        {
          id: 'u1_l5_e2',
          type: 'numeric',
          prompt: 'Fadenstrahlrohr (aus deinen Notizen): U<sub>B</sub> = 250 V, B = 1,0 mT, Kreisradius r = 5,5 cm. Berechne die daraus gemessene Elektronenmasse m<sub>e</sub> in 10⁻³¹ kg!',
          context: 'Formel: m<sub>e</sub> = (e · B² · r²) / (2 · U<sub>B</sub>) mit e = 1,602 · 10⁻¹⁹ C.',
          prefix: 'm<sub>e</sub> =',
          unit: '· 10⁻³¹ kg',
          answer: 9.69,
          tolerance: 0.2,
          hint: 'B = 0,001 T, r = 0,055 m. m<sub>e</sub> = 1,602·10⁻¹⁹ · (10⁻³)² · (0,055)² / (2 · 250).',
          explanation: 'm<sub>e</sub> = (1,602·10⁻¹⁹ · 10⁻⁶ · 0,003025) / 500 = 9,69 · 10⁻³¹ kg (ca. 6,4 % Abweichung vom Literaturwert 9,109 · 10⁻³¹ kg).'
        },
        {
          id: 'u1_l5_e3',
          type: 'numeric',
          prompt: 'Abi 2020 C (Massenspektrometer): Ein einfach positives Argon-40-Ion (m = 6,64 · 10⁻²⁶ kg, q = 1,602 · 10⁻¹⁹ C) fliegt im Magnetfeld B = 0,525 T auf einer Kreisbahn mit r = 0,18 m. Berechne seine Geschwindigkeit v in 10⁵ m/s!',
          context: 'Nutze r = m·v / (q·B) ⇒ v = q·B·r / m.',
          prefix: 'v =',
          unit: '· 10⁵ m/s',
          answer: 2.28,
          tolerance: 0.08,
          hint: 'v = (1,602·10⁻¹⁹ · 0,525 · 0,18) / (6,64·10⁻²⁶).',
          explanation: 'v = (1,602·10⁻¹⁹ C · 0,525 T · 0,18 m) / (6,64·10⁻²⁶ kg) = 1,514·10⁻²⁰ / 6,64·10⁻²⁶ ≈ 2,28 · 10⁵ m/s!'
        },
        {
          id: 'u1_l5_e4',
          type: 'choice',
          prompt: 'Warum bewegen sich geladene Teilchen in einem homogenen Magnetfeld (senkrecht zu v) auf einer Kreisbahn mit KONSTANTEM Geschwindigkeitsbetrag?',
          options: [
            'Die Lorentzkraft steht stets senkrecht auf v ⇒ sie ändert nur die Richtung, nicht den Betrag von v',
            'Weil Magnetfelder keine Kräfte auf Elektronen ausüben',
            'Weil sich elektrische und magnetische Kraft aufheben',
            'Weil die Teilchen durch Reibung konstant gebremst werden'
          ],
          correct: 0,
          hint: 'Arbeit W = F · s · cos(α). Was ist cos(90°)?',
          explanation: 'Da F<sub>L</sub> immer im 90°-Winkel zur Bewegungsrichtung wirkt, verrichtet sie keine Arbeit an den Teilchen (E<sub>kin</sub> bleibt konstant) und wirkt als reine Radialkraft F<sub>R</sub>.'
        },
        {
          id: 'u1_l5_e5',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          svg: `<svg viewBox="0 0 320 120" width="320" height="120">
            <rect width="320" height="120" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <rect x="70" y="20" width="180" height="80" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
            <line x1="18" y1="60" x2="296" y2="60" stroke="#0284c7" stroke-width="3"/>
            <polygon points="302,60 292,55 292,65" fill="#0284c7"/>
            <line x1="160" y1="60" x2="160" y2="28" stroke="#dc2626" stroke-width="2.5"/>
            <line x1="160" y1="60" x2="160" y2="92" stroke="#7e22ce" stroke-width="2.5"/>
            <text x="172" y="38" font-size="11" font-weight="bold" fill="#dc2626">F_E ↑</text>
            <text x="172" y="88" font-size="11" font-weight="bold" fill="#7e22ce">F_L ↓</text>
            <text x="160" y="114" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Wien-Filter: F_E = F_L ⇒ geradeaus durch die Blende!</text>
          </svg>`,
          prompt: 'Wien-Filter (gekreuzte E- und B-Felder): Ein Teilchen fliegt SCHNELLER als die eingestellte Filtergeschwindigkeit v = E/B hinein. Was passiert im System?',
          options: [
            'Die magnetische Lorentzkraft F_L = q·v·B wird größer als die konstante elektrische Kraft F_E ⇒ das Teilchen wird in Richtung F_L abgelenkt und prallt gegen die Blende',
            'Es fliegt trotzdem geradeaus, weil F_E und F_L beide mit v wachsen',
            'Es wird in Richtung F_E abgelenkt',
            'Es bleibt mitten im Filter stehen'
          ],
          correct: 0,
          hint: 'Vergleiche: Hängt F_E = q·E von v ab? Nein! Hängt F_L = q·v·B von v ab? Ja!',
          explanation: 'Geniales Prinzip des Geschwindigkeitsfilters: F_E ist unabhängig von v, F_L wächst linear mit v. Nur bei exakt v = E/B herrscht Gleichgewicht (unabhängig von Masse m und Ladung q!). Zu schnelle Teilchen zieht F_L weg, zu langsame F_E!'
        },
        {
          id: 'u1_l5_e6',
          type: 'choice',
          prompt: 'Relativität (aus deinen Notizen): Ein Elektron wird mit U<sub>B</sub> = 250 V auf ca. 9,4 · 10⁶ m/s beschleunigt. Muss man hier schon relativistisch rechnen?',
          options: [
            'Nein, v ≈ 3 % der Lichtgeschwindigkeit c — relativistische Effekte werden erst ab ca. 10–20 % von c relevant',
            'Ja, bereits ab 1000 m/s muss relativistisch gerechnet werden',
            'Nein, Elektronen unterliegen niemals der Relativitätstheorie',
            'Ja, bei 250 V überschreiten Elektronen schon die Lichtgeschwindigkeit'
          ],
          correct: 0,
          hint: 'Vergleiche 9,4 · 10⁶ m/s mit c ≈ 3 · 10⁸ m/s.',
          explanation: 'v / c ≈ 0,031 (etwa 3 %). Der Lorentzfaktor γ = 1/√(1 − v²/c²) ist 1,0005 — also weniger als 0,05 % Abweichung! Erst bei sehr hohen Spannungen (z. B. 60 kV → v ≈ 0,45 c) muss relativistisch gerechnet werden.'
        }
      ]
    },
    {
      id: 'u1_l6',
      title: 'Q1-System-Check: Felder im Vergleich',
      subtitle: 'Gravitation vs. E-Feld vs. B-Feld · Bahnformen, Arbeit & Klausur-Fallen',
      icon: '🧠',
      briefing: {
        lead: 'Wenn du diese Zusammenhänge verstehst, kann dich keine Q1-Aufgabe mehr überraschen: Alle drei Felder haben klare Regeln dafür, WORAUF sie wirken, ob sie Arbeit verrichten und welche Bahn entsteht!',
        cards: [
          { formula: 'Gravitation: wirkt auf m', desc: 'Immer anziehend · Radialfeld ~ 1/r² · Kreisbahn bei F_G = F_R' },
          { formula: 'E-Feld: wirkt auf q (auch ruhend!)', desc: 'Anziehend & abstoßend · Querfeld ⇒ Parabel · Verrichtet Arbeit W = q·U' },
          { formula: 'B-Feld: wirkt nur auf BEWEGTE q', desc: 'F_L ⊥ v & B ⇒ verrichtet KEINE Arbeit (|v| = const) ⇒ Kreisbahn!' },
          { formula: 'Kombinationen (Wien / Hall / Spektro.)', desc: 'E-Feld und B-Feld gegeneinander schalten ⇒ Geschwindigkeits- & Massenauswahl' }
        ]
      },
      exercises: [
        {
          id: 'u1_l6_e1',
          type: 'match',
          conceptTag: '🧠 System-Vergleich',
          prompt: 'Ordne jedes Feld seinem entscheidenden physikalischen Merkmal zu!',
          pairs: [
            { left: 'Gravitationsfeld', right: 'Wirkt nur anziehend auf jede Masse m (keine Abschirmung)' },
            { left: 'Elektrisches Feld', right: 'Beschleunigt ruhende & bewegte Ladungen q (verrichtet Arbeit)' },
            { left: 'Magnetisches Feld', right: 'Lenkt nur BEWEGTE Ladungen senkrecht ab (verrichtet keine Arbeit)' },
            { left: 'Wien-Filter (E ⊥ B)', right: 'Lässt nur Teilchen mit exakt v = E / B geradeaus durch' }
          ],
          hint: 'Prüfe immer zwei Fragen: Wirkt es auf ruhende Teilchen? Ändert es das Tempo |v|?',
          explanation: 'Perfekt! Dieser 4er-Überblick ist das komplette Fundament von Q1 — damit erkennst du bei jeder Klausurskizze in 5 Sekunden, welches Modell gilt!'
        },
        {
          id: 'u1_l6_e2',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          svg: `<svg viewBox="0 0 320 120" width="320" height="120">
            <rect width="320" height="120" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <circle cx="90" cy="60" r="10" fill="#2563eb"/>
            <text x="90" y="64" text-anchor="middle" font-size="10" font-weight="bold" fill="#fff">e⁻</text>
            <text x="90" y="90" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">v = 0 (ruhend!)</text>
            <rect x="155" y="20" width="145" height="80" rx="8" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2"/>
            <text x="228" y="52" text-anchor="middle" font-size="11.5" font-weight="bold" fill="#6b21a8">Starkes B-Feld (10 T)</text>
            <text x="228" y="72" text-anchor="middle" font-size="10.5" fill="#475569">Homogen, zeitlich konstant</text>
          </svg>`,
          prompt: 'Fangfrage aus Q1: Ein einzelnes Elektron RUHT (v = 0) mitten in einem extrem starken, zeitlich konstanten Magnetfeld B = 10 T. Was passiert mit dem Elektron?',
          options: [
            'Es bleibt einfach in Ruhe — ein konstantes Magnetfeld übt auf ruhende Ladungen KEINE Kraft aus (F_L = q·0·B = 0)!',
            'Es wird sofort auf eine enge Kreisbahn beschleunigt',
            'Es fliegt zum Nordpol des Magneten',
            'Es wird auf Lichtgeschwindigkeit beschleunigt'
          ],
          correct: 0,
          hint: 'Schau auf F_L = q · v · B: Was passiert, wenn v = 0 ist?',
          explanation: 'Klassische Q1-Verständnisfrage! Nur ein ELEKTRISCHES Feld beschleunigt ruhende Ladungen. Ein zeitlich konstantes Magnetfeld wirkt erst, sobald sich die Ladung bewegt (und auch dann nicht parallel zu B)!'
        },
        {
          id: 'u1_l6_e3',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          prompt: 'Vergleich Bahnformen: Ein Elektron fliegt mit Geschwindigkeit v₀ senkrecht in ein homogenes Feld hinein. Wann entsteht eine PARABEL und wann ein KREIS?',
          options: [
            'Im homogenen E-Feld entsteht eine PARABEL (Kraftrichtung bleibt fest ⇒ wie waagerechter Wurf); im homogenen B-Feld entsteht ein KREIS (F_L dreht sich immer mit und bleibt ⊥ v!)',
            'Im E-Feld entsteht ein Kreis und im B-Feld eine Parabel',
            'In beiden Feldern entsteht eine Kreisbahn',
            'In beiden Feldern entsteht eine Gerade'
          ],
          correct: 0,
          hint: 'Überlege, ob die Kraftrichtung konstant im Raum bleibt (wie Schwerkraft g beim Wurf!) oder sich ständig mit der Bewegungsrichtung mitdreht!',
          explanation: 'Genau diese Begründung bringt im Abi volle Punkte: Im Plattenkondensator zeigt F_el immer senkrecht zu den Platten (konstante Richtung → Parabel). Im Magnetfeld steht F_L zu jedem Zeitpunkt neu senkrecht auf v (Radialkraft → Kreisbahn)!'
        },
        {
          id: 'u1_l6_e4',
          type: 'choice',
          conceptTag: '🧰 Tafelwerk-Wahl',
          prompt: 'In einer Aufgabe fliegt ein Elektron in einem homogenen Magnetfeld auf einer Kreisbahn, und man kennt U_B (Beschleunigungsspannung), B und den Radius r. Welcher Ansatz aus dem Tafelwerk bestimmt die spezifische Ladung e/m?',
          options: [
            'Kombination aus Energieerhaltung in der Kanone (e·U_B = ½·m·v²) und Kräftegleichgewicht im B-Feld (e·v·B = m·v²/r) ⇒ e/m = 2·U_B / (r²·B²)',
            'Einfach das Coulombsche Gesetz F_C = q₁q₂ / (4πε₀r²)',
            'Die Kondensatorformel C = ε₀·A / d',
            'Das 3. Keplersche Gesetz'
          ],
          correct: 0,
          hint: 'Das Fadenstrahlrohr verbindet zwei Schritte: erst beschleunigen im E-Feld, dann ablenken im B-Feld!',
          explanation: 'Merke dir diese Doppel-Strategie für fast alle Q1-Teilchenaufgaben: 1) Geschwindigkeit aus der Kanone über E_el = E_kin, 2) Kreisbahn über F_L = F_R — v rauskürzen, fertig!'
        },
        {
          id: 'u1_l6_e5',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          prompt: 'Hall-Effekt (aus deinen Q1-Notizen): Durch ein flaches Metallplättchen fließt Strom im Magnetfeld B. Warum baut sich quer zur Stromrichtung eine konstante Hall-Spannung U_H auf — und hört dann auf zu wachsen?',
          options: [
            'Die Lorentzkraft drückt Elektronen an einen Rand ⇒ Ladungstrennung erzeugt ein elektrisches Gegenfeld E_H ⇒ sobald F_E = F_L gilt, herrscht Gleichgewicht und U_H = v·B·h bleibt konstant!',
            'Weil das Metall nach 1 Sekunde geschmolzen ist',
            'Weil das Magnetfeld von selbst verschwindet',
            'Weil alle Elektronen aus dem Plättchen herausfliegen'
          ],
          correct: 0,
          hint: 'Genau wie beim Wien-Filter stellt sich ein Gleichgewicht zwischen elektrischer Kraft F_E und Lorentzkraft F_L ein!',
          explanation: 'Der Hall-Effekt ist ein selbstregulierender Wien-Filter im Leiter: F_L schiebt Ladungen an den Rand, dadurch wächst das Gegen-E-Feld genau so lange, bis F_E = F_L ist ⇒ nachfolgende Elektronen fliegen wieder geradeaus und U_H ist direkt proportional zu B (Magnetfeld-Sensor!).'
        }
      ]
    }
  ]
});
