window.PHYSIK_UNITS = window.PHYSIK_UNITS || [];

window.PHYSIK_UNITS.push({
  id: 'q2_part1',
  number: 'Q2.1',
  title: 'Q2 · Induktion, Generator & Transformator',
  subtitle: 'Magnetischer Fluss, Lenzsche Regel, Selbstinduktion, Trafo & Induktionsgraphen',
  theme: 'blue',
  lessons: [
    {
      id: 'u2_l1',
      title: 'Induktionsgesetz & Lenzsche Regel',
      subtitle: 'Magnetischer Fluss Φ, Flächen-/Feldänderung & Lenzsche Regel',
      icon: '🌀',
      briefing: {
        lead: 'Immer wenn sich der magnetische Fluss Φ durch eine Leiterschleife oder Spule zeitlich ändert, wird eine Spannung induziert — und sie wirkt stets ihrer Ursache entgegen!',
        cards: [
          { formula: 'Φ = B · A · cos(φ)', desc: 'Magnetischer Fluss [Wb = T·m²]; φ = Winkel zwischen Flächennormalen & B' },
          { formula: 'U<sub>ind</sub> = −N · (dΦ / dt)', desc: 'Faradaysches Induktionsgesetz (Flussänderung durch B(t), A(t) oder φ(t))' },
          { formula: 'Lenzsche Regel (Minuszeichen)', desc: 'Induktionsstrom wirkt immer entgegen der Ursache seiner Entstehung' },
          { formula: '|U<sub>ind</sub>| = (μ₀·N₁·N₂·A₂·ΔI₁) / (l₁·Δt)', desc: 'Induktionsspule (N₂, A₂) in Feldspule (N₁, l₁)' }
        ]
      },
      exercises: [
        {
          id: 'u2_l1_e1',
          type: 'choice',
          prompt: 'Klausur-Falle beim magnetischen Fluss Φ = B · A · cos(φ): Die Magnetfeldlinien durchsetzen die Spulenfläche genau SENKRECHT. Welcher Winkel φ gilt dann für die Formel?',
          options: [
            'φ = 0°, weil φ der Winkel zwischen der Flächennormalen und B ist ⇒ cos(0°) = 1 (maximaler Fluss)',
            'φ = 90° ⇒ cos(90°) = 1',
            'φ = 90° ⇒ Φ = 0 Wb',
            'φ = 45°'
          ],
          correct: 0,
          hint: 'Die Flächennormale steht senkrecht auf der Spulenfläche — wenn B auch senkrecht durch die Fläche geht, sind Normale und B parallel!',
          explanation: 'Super wichtig! Der Winkel φ liegt zwischen der Flächennormalen und dem B-Feld. Geht B senkrecht durch die Fläche, ist φ = 0° und cos(0°) = 1 (maximaler Fluss). Bei φ = 90° (B parallel zur Spulenebene) ist cos(90°) = 0!'
        },
        {
          id: 'u2_l1_e2',
          type: 'numeric',
          prompt: 'Aus deinen Notizen (Induktionsgesetze): Eine Spule mit N = 600 und Fläche A = 1,0 m² liegt senkrecht im Magnetfeld. In Δt = 0,2 s sinkt B linear von 1,0 T auf 0 T. Berechne U<sub>ind</sub> in Volt!',
          context: 'Nutze U<sub>ind</sub> = −N · (ΔB / Δt) · A.',
          prefix: 'U<sub>ind</sub> =',
          unit: 'V',
          answer: 3000,
          tolerance: 20,
          hint: 'ΔB = B(1) − B(0) = 0 T − 1,0 T = −1,0 T. Minus mal Minus ergibt Plus!',
          explanation: 'U<sub>ind</sub> = −600 · ((0 T − 1 T) / 0,2 s) · 1 m² = +3000 V.'
        },
        {
          id: 'u2_l1_e3',
          type: 'choice',
          prompt: 'Lenzsche Regel (Experiment aus deinen Notizen): Vor einem Elektromagneten hängt frei ein geschlossener Aluminiumring. Der Elektromagnet wird plötzlich EINGESCHALTET. Was passiert?',
          options: [
            'Der Ring wird kurzzeitig abgestoßen, weil sein Induktionsstrom ein entgegengerichtetes Magnetfeld erzeugt',
            'Der Ring wird dauerhaft angezogen, weil Aluminium ferromagnetisch ist',
            'Es passiert nichts, weil Aluminium nicht magnetisierbar ist',
            'Der Ring dreht sich mit konstanter Geschwindigkeit'
          ],
          correct: 0,
          hint: 'Durch das Einschalten steigt der Fluss Φ im Ring. Der induzierte Strom baut ein Gegenfeld auf ⇒ gleiche Pole stehen sich gegenüber!',
          explanation: 'Nach der Lenzschen Regel wirkt der induzierte Strom im Aluring dem Aufbau des Magnetfelds entgegen: Auf der zugewandten Seite bildet sich derselbe Magnetpol (z. B. N gegenüber N) ⇒ Abstoßung! (Bei einem geschlitzten Ring fließt kein Strom ⇒ keine Abstoßung.)'
        },
        {
          id: 'u2_l1_e4',
          type: 'numeric',
          prompt: 'Übung zur Klausur Q2 (aus deinen Notizen S. 75): Feldspule N₁ = 16 000, l₁ = 50 cm; Induktionsspule N₂ = 1000, A₂ = 28 cm². In Δt = 2,5 s ändert sich I₁ um ΔI₁ = 100 mA. Berechne |U<sub>ind</sub>| in mV!',
          context: '|U<sub>ind</sub>| = (μ₀ · N₁ · N₂ · A₂ · ΔI₁) / (l₁ · Δt) mit μ₀ = 1,257 · 10⁻⁶ Vs/(Am). Achtung: 28 cm² = 0,0028 m²!',
          prefix: '|U<sub>ind</sub>| =',
          unit: 'mV',
          answer: 4.51,
          tolerance: 0.15,
          hint: 'SI-Werte: l₁ = 0,5 m, A₂ = 0,0028 m², ΔI₁ = 0,1 A. Ergebnis in V noch mal 1000 für mV.',
          explanation: '|U<sub>ind</sub>| = (1,257·10⁻⁶ · 16000 · 1000 · 0,0028 · 0,1) / (0,5 · 2,5) = 0,004505 V ≈ 4,51 mV (in den Messwerten waren es 4,2 mV wegen Streuverlusten).'
        },
        {
          id: 'u2_l1_e5',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          svg: `<svg viewBox="0 0 320 125" width="320" height="125">
            <rect width="320" height="125" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <line x1="25" y1="62" x2="295" y2="62" stroke="#94a3b8" stroke-width="1.5"/>
            <path d="M 28 24 Q 70 24, 95 62 T 162 100 T 229 62 T 290 24" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="5 3"/>
            <path d="M 28 62 Q 62 18, 95 62 T 162 62 T 229 62 T 290 62" fill="none" stroke="#ef4444" stroke-width="3"/>
            <text x="85" y="18" font-size="10.5" font-weight="bold" fill="#0369a1">Φ(t) (Kosinus)</text>
            <text x="195" y="20" font-size="10.5" font-weight="bold" fill="#dc2626">U_ind(t) (Sinus)</text>
            <text x="160" y="116" text-anchor="middle" font-size="10" fill="#475569">Wo Φ(t) am steilsten durch 0 geht, ist U_ind maximal!</text>
          </svg>`,
          prompt: 'Generator (rotierende Spule im B-Feld): Wann ist die induzierte Spannung U<sub>ind</sub> im Verlauf einer Umdrehung am GRÖSSTEN?',
          options: [
            'Genau dann, wenn die Spule parallel zum B-Feld steht (Φ = 0), weil sich der Fluss Φ dort am SCHNELLSTEN ändert — und doppelte Drehzahl verdoppelt U_max!',
            'Genau dann, wenn der magnetische Fluss Φ am größten ist (Spule senkrecht zum B-Feld)',
            'Sie ist die ganze Zeit über konstant groß',
            'Nur wenn die Spule kurz angehalten wird'
          ],
          correct: 0,
          hint: 'Schau auf die Skizze: U_ind hängt NICHT davon ab, wie groß Φ gerade ist, sondern wie SCHNELL sich Φ ändert (Steigung von Φ(t))!',
          explanation: 'Genau! Im Tafelwerk steht U_ind(t) = N·ω·A·B·sin(ωt). Wichtig für das Systemverständnis: Maximaler Fluss Φ bedeutet Steigung 0 ⇒ U_ind = 0! Maximale Spannung entsteht beim Nulldurchgang von Φ — und schnelleres Drehen (ω↑) erhöht sowohl Frequenz als auch Amplitude U_max!'
        },
        {
          id: 'u2_l1_e6',
          type: 'match',
          prompt: 'Ordne die zeitliche Änderung von Φ(t) dem zugehörigen Verlauf von U<sub>ind</sub>(t) zu!',
          pairs: [
            { left: 'Φ(t) steigt konstant (linear)', right: 'U<sub>ind</sub> ist konstant negativ' },
            { left: 'Φ(t) bleibt konstant (waagerecht)', right: 'U<sub>ind</sub> = 0 V' },
            { left: 'Φ(t) fällt konstant (linear)', right: 'U<sub>ind</sub> ist konstant positiv' },
            { left: 'Φ(t) verläuft kosinusförmig', right: 'U<sub>ind</sub>(t) verläuft sinusförmig' }
          ],
          hint: 'U<sub>ind</sub> ist proportional zur NEGATIVEN Steigung (−dΦ/dt) des Φ(t)-Graphen!',
          explanation: 'Merksatz für Klausur-Graphen: U<sub>ind</sub>(t) ist immer die negative Ableitung von Φ(t). Wo Φ(t) ein Extremum hat (Steigung 0), hat U<sub>ind</sub>(t) eine Nullstelle!'
        }
      ]
    },
    {
      id: 'u2_l2',
      title: 'Selbstinduktion, Trafo & Reale Spule',
      subtitle: 'Induktivität L, Transformator-Übersetzung & Scheinwiderstand Z',
      icon: '🔌',
      briefing: {
        lead: 'Eine Spule wirkt Stromänderungen durch Selbstinduktion entgegen. Im Wechselstromkreis besitzt sie neben dem ohmschen Widerstand R auch den induktiven Widerstand X<sub>L</sub>.',
        cards: [
          { formula: 'L = μ₀ · μ<sub>r</sub> · (N² · A) / l', desc: 'Induktivität einer langen Spule in Henry [H = Vs/A]' },
          { formula: 'U<sub>ind</sub> = −L · (ΔI / Δt)', desc: 'Selbstinduktionsspannung bei Stromänderung' },
          { formula: 'U<sub>p</sub> / U<sub>s</sub> = N<sub>p</sub> / N<sub>s</sub> = I<sub>s</sub> / I<sub>p</sub>', desc: 'Idealer Transformator (nur Wechselspannung!)' },
          { formula: 'Z = √(R² + X<sub>L</sub>²)  mit  X<sub>L</sub> = 2π·f·L', desc: 'Scheinwiderstand Z einer realen Spule im AC-Kreis' }
        ]
      },
      exercises: [
        {
          id: 'u2_l2_e1',
          type: 'choice',
          prompt: 'Klausur-Klassiker (aus deinen Notizen mit dem markierten Fehlerbild!): Ein Transformator hat einen Aluminiumkern und wird an eine GLEICHSTROM-Quelle angeschlossen. Warum leuchtet die Lampe auf der Sekundärseite NICHT dauerhaft?',
          options: [
            'Gleichstrom erzeugt ein konstantes Magnetfeld (dΦ/dt = 0 ⇒ keine Induktion), und Aluminium ist nicht ferromagnetisch (μ<sub>r</sub> ≈ 1)',
            'Weil N<sub>s</sub> größer als N<sub>p</sub> ist',
            'Weil Aluminium Strom nicht leitet',
            'Weil Gleichstrom eine zu hohe Frequenz hat'
          ],
          correct: 0,
          hint: 'Schau auf U<sub>ind</sub> = −N · dΦ/dt und die Rolle des Eisenkerns!',
          explanation: 'Doppelter Fehler im Bild: 1. Für dauerhafte Induktion braucht ein Transformator WECHSELSTROM (ständige Flussänderung dΦ/dt ≠ 0). 2. Ein Eisenkern (ferromagnetisch, μ<sub>r</sub> ≫ 1) bündelt das Magnetfeld viel besser als Aluminium!'
        },
        {
          id: 'u2_l2_e2',
          type: 'numeric',
          prompt: 'Berechne die Induktivität L der roten Luftspule (aus deinen Notizen S. 55): N = 600, quadratischer Querschnitt A = (2,1 cm)², Länge l = 4,0 cm, μ<sub>r</sub> = 1. Ergebnis in mH!',
          context: 'L = μ₀ · μ<sub>r</sub> · N² · A / l mit μ₀ = 4π · 10⁻⁷ Vs/(Am).',
          prefix: 'L =',
          unit: 'mH',
          answer: 4.99,
          tolerance: 0.15,
          hint: 'A = (0,021 m)² = 4,41·10⁻⁴ m², l = 0,04 m. Ergebnis in H mal 1000 = mH.',
          explanation: 'L = 4π·10⁻⁷ · 1 · 600² · (0,021)² / 0,04 = 4,988·10⁻³ H ≈ 4,99 mH.'
        },
        {
          id: 'u2_l2_e3',
          type: 'numeric',
          prompt: 'Ein idealer Transformator hat N<sub>p</sub> = 500 und N<sub>s</sub> = 1000 Windungen. Primär liegt U<sub>p</sub> = 12 V (AC) an und sekundär fließt I<sub>s</sub> = 0,5 A. Wie groß ist die Primärstromstärke I<sub>p</sub> in A?',
          context: 'Nutze die Energieerhaltung P<sub>p</sub> = P<sub>s</sub> bzw. I<sub>p</sub> / I<sub>s</sub> = N<sub>s</sub> / N<sub>p</sub>.',
          prefix: 'I<sub>p</sub> =',
          unit: 'A',
          answer: 1.0,
          tolerance: 0.05,
          hint: 'Verdoppelt sich die Windungszahl (und Spannung), muss sich der Strom auf der Sekundärseite halbieren ⇒ primär fließt der doppelte Strom!',
          explanation: 'U<sub>s</sub> = 24 V (doppelt so hoch). Wegen U<sub>p</sub>·I<sub>p</sub> = U<sub>s</sub>·I<sub>s</sub> gilt I<sub>p</sub> = I<sub>s</sub> · (N<sub>s</sub> / N<sub>p</sub>) = 0,5 A · (1000 / 500) = 1,0 A.'
        },
        {
          id: 'u2_l2_e4',
          type: 'numeric',
          prompt: 'Reale Spule (aus deinen Notizen): Im Gleichstromkreis misst du R = 2,5 Ω, im Wechselstromkreis (f = 55 Hz) den Scheinwiderstand Z = 2,6 Ω. Berechne zunächst X<sub>L</sub> in Ω!',
          context: 'Nutze Z = √(R² + X<sub>L</sub>²) ⇒ X<sub>L</sub> = √(Z² − R²).',
          prefix: 'X<sub>L</sub> =',
          unit: 'Ω',
          answer: 0.71,
          tolerance: 0.04,
          hint: 'X<sub>L</sub> = √(2,6² − 2,5²) = √(6,76 − 6,25) = √0,51.',
          explanation: 'X<sub>L</sub> = √(6,76 − 6,25) = √0,51 ≈ 0,714 Ω. Daraus folgt dann L = X<sub>L</sub> / (2π·f) = 0,714 / (2π · 55) ≈ 2,07 mH!'
        },
        {
          id: 'u2_l2_e5',
          type: 'choice',
          prompt: 'Wie verändert sich der induktive Widerstand X<sub>L</sub> einer Spule, wenn die Frequenz f der Wechselspannung verdoppelt wird?',
          options: [
            'X<sub>L</sub> verdoppelt sich (Spule sperrt hohe Frequenzen stärker)',
            'X<sub>L</sub> halbiert sich',
            'X<sub>L</sub> bleibt unverändert',
            'X<sub>L</sub> vervierfacht sich'
          ],
          correct: 0,
          hint: 'Vergleiche X<sub>L</sub> = 2π·f·L (Spule) mit X<sub>C</sub> = 1/(2π·f·C) (Kondensator).',
          explanation: 'X<sub>L</sub> = 2π·f·L ist direkt proportional zu f: Bei höheren Frequenzen ändert sich der Strom schneller, also bremst die Selbstinduktion stärker! Beim Kondensator ist es genau umgekehrt: X<sub>C</sub> ~ 1/f.'
        },
        {
          id: 'u2_l2_e6',
          type: 'choice',
          conceptTag: '🧰 Tafelwerk-Wahl',
          svg: `<svg viewBox="0 0 320 115" width="320" height="115">
            <rect width="320" height="115" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <polygon points="75,92 225,92 225,28" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/>
            <text x="150" y="106" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">R (Gleichstrom)</text>
            <text x="262" y="64" text-anchor="middle" font-size="11" font-weight="bold" fill="#7e22ce">X_L = 2πfL</text>
            <text x="132" y="54" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">Z (AC)</text>
          </svg>`,
          prompt: 'Experiment (reale Spule): Du kennst aus einer Gleichstrommessung R und aus einer Wechselstrommessung (55 Hz) den Scheinwiderstand Z = U/I. Wie kommst du im System an die Induktivität L der Spule?',
          options: [
            'Erst über das Widerstandsdreieck Z = √(R² + X_L²) den Anteil X_L berechnen, dann über X_L = 2π·f·L auf L schließen',
            'Einfach R und Z addieren und durch f teilen',
            'Die Gleichstrommessung ist überflüssig, L = Z / f',
            'Man braucht dafür die Thomsonsche Schwingungsgleichung'
          ],
          correct: 0,
          hint: 'Schau dir das rechtwinklige Dreieck in der Skizze an: R und X_L stehen im Zeigerdiagramm im 90°-Winkel zueinander (Pythagoras)!',
          explanation: 'Weil Spannung an R und Selbstinduktionsspannung an L um 90° phasenverschoben sind, addieren sich R und X_L wie beim Satz des Pythagoras: Z² = R² + X_L². So trennst du den ohmschen Drahtwiderstand sauber von der echten Spulenwirkung X_L!'
        }
      ]
    },
    {
      id: 'u2_l6',
      title: 'Q2-System-Check: Induktions-Graphen',
      subtitle: 'Leiterschleife im B-Feld, Φ(t) ↔ U_ind(t) deuten & Wirbelstrombremse',
      icon: '📉',
      briefing: {
        lead: 'In Q2-Klausuren liebt man Diagramme! Wenn du verinnerlichst, dass U_ind(t) immer die NEGATIVE Steigung von Φ(t) ist, kannst du jeden Induktionsverlauf ohne Rechnen sofort vorhersagen.',
        cards: [
          { formula: 'Φ(t) konstant ⇒ U_ind = 0', desc: 'Komplett im homogenen B-Feld bewegt ⇒ keine Flussänderung ⇒ keine Spannung!' },
          { formula: 'Eintauchen vs. Austreten', desc: 'Beim Eintauchen wächst Φ (U_ind negativ), beim Austreten sinkt Φ (U_ind positiv)!' },
          { formula: 'Wirbelstrombremse (Lenz)', desc: 'Bewegte Metallplatte im B-Feld ⇒ Induktionsströme bremsen Bewegung (E_kin → Wärme)' },
          { formula: 'Trafo-Verluste minimieren', desc: 'Geblechter Eisenkern gegen Wirbelströme + dicke Kupferdrähte gegen R' }
        ]
      },
      exercises: [
        {
          id: 'u2_l6_e1',
          type: 'choice',
          conceptTag: '🗺️ Skizze deuten',
          svg: `<svg viewBox="0 0 320 120" width="320" height="120">
            <rect width="320" height="120" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <rect x="80" y="20" width="160" height="70" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="160" y="38" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">Homogenes B-Feld (⊗)</text>
            <rect x="132" y="46" width="44" height="32" fill="none" stroke="#dc2626" stroke-width="3"/>
            <line x1="184" y1="62" x2="216" y2="62" stroke="#0f172a" stroke-width="2.5"/>
            <polygon points="222,62 212,57 212,67" fill="#0f172a"/>
            <text x="160" y="108" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Schleife bewegt sich KOMPLETT innerhalb des homogenen Feldes</text>
          </svg>`,
          prompt: 'Eine Drahtschleife wird mit konstanter Geschwindigkeit v mitten DURCH ein großes, homogenes Magnetfeld gezogen (sie ist komplett drin). Wie groß ist die Induktionsspannung U<sub>ind</sub> in dieser Phase?',
          options: [
            'Genau 0 V — weil die durchsetzte Fläche A und das B-Feld konstant bleiben (ΔΦ = 0)!',
            'Konstant positiv und sehr groß',
            'Sie steigt linear an',
            'Sie wechselt ständig das Vorzeichen'
          ],
          correct: 0,
          hint: 'Ändert sich die Anzahl der Magnetfeldlinien, die durch die Schleife gehen, während sie komplett im homogenen Feld ist?',
          explanation: 'Mega-wichtige Q2-Erkenntnis! Nur beim EINTAUCHEN (Fluss nimmt zu) und beim AUSTRETEN (Fluss nimmt ab, umgekehrtes Vorzeichen!) entsteht eine Induktionsspannung. Komplett im homogenen Feld ist dΦ/dt = 0 ⇒ U_ind = 0 V!'
        },
        {
          id: 'u2_l6_e2',
          type: 'order',
          conceptTag: '🔄 Ablauf-Logik',
          prompt: 'Eine rechteckige Leiterschleife fällt von oben senkrecht durch ein homogenes Magnetfeld (Breite größer als die Schleife). Bringe den Verlauf von U<sub>ind</sub>(t) in die richtige zeitliche Reihenfolge!',
          steps: [
            'Vor dem Feld: Φ = 0 konstant ⇒ U_ind = 0 V',
            'Eintauchen: Durchsetzte Fläche wächst ⇒ Spannungspuls mit erstem Vorzeichen (z. B. negativ)',
            'Komplett im homogenen Feld: Φ = maximal, aber KONSTANT ⇒ U_ind = 0 V',
            'Austreten: Durchsetzte Fläche sinkt ⇒ Spannungspuls mit UMGEKEHRTEM Vorzeichen (und sogar etwas höher & kürzer, weil sie schneller fällt!)'
          ],
          hint: 'Verfolge die Änderung des Flusses Schritt für Schritt — und vergiss nicht, dass die Schleife beim Fallen beschleunigt!',
          explanation: 'Bonus-Detail für 15 Punkte im Abi: Beim Austreten ist die Schleife durch die Erdbeschleunigung schneller als beim Eintauchen ⇒ der zweite Puls ist kürzer, aber höher (die Fläche unter dem U-t-Graph ∫U dt = ΔΦ bleibt dabei für Ein- und Austreten gleich groß!).'
        },
        {
          id: 'u2_l6_e3',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          prompt: 'Wirbelstrombremse (z. B. im ICE oder Freefall-Tower): Eine massive Kupfer- oder Aluminiumplatte schwingt zwischen zwei starken Magnetpolen hindurch und wird schlagartig abgebremst — obwohl Kupfer/Alu gar nicht magnetisch sind! Warum?',
          options: [
            'Beim Ein- und Austreten ändert sich der magnetische Fluss ⇒ in der Platte werden Wirbelströme induziert, deren Gegenfeld nach der Lenzschen Regel die Bewegung stark bremst (Bewegungsenergie wird zu Wärme)',
            'Kupfer wird ab 10 km/h ferromagnetisch',
            'Die Luft zwischen den Polen bremst die Platte ab',
            'Das Magnetfeld zieht die Platte dauerhaft fest'
          ],
          correct: 0,
          hint: 'Energieerhaltung + Lenzsche Regel: Woher kommt die elektrische Energie für die Wirbelströme in der Platte?',
          explanation: 'Perfektes Beispiel für die Lenzsche Regel als Folge der Energieerhaltung! Schlitzt man die Platte kammartig auf, können sich keine großen Wirbelströme mehr schließen ⇒ die Bremswirkung verschwindet fast vollständig!'
        },
        {
          id: 'u2_l6_e4',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          prompt: 'Warum besteht der Eisenkern eines echten Transformators nicht aus einem massiven Eisenblock, sondern aus vielen dünnen, gegeneinander isolierten Eisenblechen?',
          options: [
            'Um unerwünschte Wirbelströme im Eisenkern zu unterdrücken, die sonst den Kern stark aufheizen und Energie verschwenden würden',
            'Damit der Transformator auch mit Gleichstrom funktioniert',
            'Damit das Magnetfeld schwächer wird',
            'Weil massives Eisen kein Magnetfeld leitet'
          ],
          correct: 0,
          hint: 'Das Wechselfeld im Trafo induziert nicht nur in der Sekundärspule, sondern auch im leitenden Eisenkern selbst Ströme!',
          explanation: 'Genau wie bei der geschlitzten Aluminiumplatte der Wirbelstrombremse unterbrechen die isolierten Bleche die geschlossenen Strombahnen im Eisenkern ⇒ kaum Wirbelstromverluste, hoher Wirkungsgrad!'
        },
        {
          id: 'u2_l6_e5',
          type: 'choice',
          conceptTag: '🧠 System-Logik',
          prompt: 'Selbstinduktion beim Ausschalten einer großen Spule: Beim Öffnen eines Schalters im Spulenstromkreis entsteht oft ein kleiner Funke am Schalter (Spannungsspitze viel größer als die Batteriespannung!). Warum?',
          options: [
            'Weil der Strom I beim Öffnen in extrem kurzer Zeit Δt auf 0 fällt ⇒ ΔI/Δt ist riesig ⇒ die Selbstinduktionsspannung U_ind = −L·(ΔI/Δt) wird sehr groß und versucht, den Strom aufrechtzuerhalten',
            'Weil der Kondensator explodiert',
            'Weil der Widerstand des Schalters Null wird',
            'Weil die Batterie beim Ausschalten mehr Volt liefert'
          ],
          correct: 0,
          hint: 'Schau auf U_ind = −L · (ΔI / Δt): Was passiert, wenn Δt winzig klein ist?',
          explanation: 'Das ist die „Trägheit“ der Spule: Die im Magnetfeld gespeicherte Energie ½·L·I² will beim plötzlichen Unterbrechen irgendwohin und erzeugt eine hohe Selbstinduktionsspannung (Funktion einer Zündspule im Auto!).'
        }
      ]
    }
  ]
});

window.PHYSIK_UNITS.push({
  id: 'q2_part2',
  number: 'Q2.2',
  title: 'Q2 · Schwingungen, Schwingkreis & Auswertung',
  subtitle: 'Pendel, Dämpfung, Resonanz, LC-Schwingkreis, S-Bahn-Sensortaster & Linearisierung',
  theme: 'orange',
  lessons: [
    {
      id: 'u2_l3',
      title: 'Mechanische Schwingungen & Resonanz',
      subtitle: 'Faden-/Federpendel, Energieerhaltung, Dämpfungsfälle & Brücke',
      icon: '🕰️',
      briefing: {
        lead: 'Harmonische Schwingungen folgen einer Sinus- oder Kosinusfunktion. In der Ruhelage ist die gesamte Energie kinetisch, an den Umkehrpunkten rein potentiell.',
        cards: [
          { formula: 'T<sub>Faden</sub> = 2π · √(l / g)', desc: 'Fadenpendel — unabhängig von der Masse m!' },
          { formula: 'T<sub>Feder</sub> = 2π · √(m / k)', desc: 'Federpendel mit Federkonstante k (oder D)' },
          { formula: 'x(t) = x̂ · sin(ω·t + φ)', desc: 'Mit ω = 2π·f = 2π/T — Taschenrechner auf RAD!' },
          { formula: 'E<sub>ges</sub> = ½·k·x̂² = ½·m·v<sub>max</sub>²', desc: 'Energieerhaltung; Dämpfung: δ² <, =, > D/m' }
        ]
      },
      exercises: [
        {
          id: 'u2_l3_e1',
          type: 'choice',
          prompt: 'Du verdoppelst die angehängte Masse m sowohl bei einem Fadenpendel als auch bei einem Federpendel. Was passiert mit den Periodendauern T?',
          options: [
            'Fadenpendel: T bleibt gleich · Federpendel: T wird um den Faktor √2 größer',
            'Beide Periodendauern werden doppelt so groß',
            'Fadenpendel: T wird √2-mal größer · Federpendel: T bleibt gleich',
            'Beide Periodendauern bleiben unverändert'
          ],
          correct: 0,
          hint: 'In T<sub>Faden</sub> = 2π√(l/g) kommt m gar nicht vor; in T<sub>Feder</sub> = 2π√(m/k) steht m unter der Wurzel!',
          explanation: 'Beim Fadenpendel heben sich schwere und träge Masse auf (T unabhängig von m). Beim Federpendel gilt T ~ √m, also vergrößert sich T bei doppelter Masse auf √2 · T ≈ 1,41 · T.'
        },
        {
          id: 'u2_l3_e2',
          type: 'numeric',
          prompt: 'Übung zur Klausur Q2 (Brücke, S. 74): Soldaten marschieren im Gleichschritt mit 2 Schritten/s (f = 2 Hz ⇒ ω = 4π ≈ 12,57 s⁻¹) über eine Brücke. Bei t = 0 ist x = 0, bei t = 0,1 s ist x = 20 cm. Berechne die Amplitude x̂ in cm!',
          context: 'Achtung Bogenmaß (RAD)!! x(t) = x̂ · sin(ω · t) ⇒ x̂ = 20 cm / sin(12,57 · 0,1).',
          prefix: 'x̂ =',
          unit: 'cm',
          answer: 21.0,
          tolerance: 0.5,
          hint: '12,57 · 0,1 = 1,257 rad (das sind ca. 72°). sin(1,257 rad) ≈ 0,951!',
          explanation: 'Im Bogenmaß ist sin(0,4π) = sin(1,257 rad) ≈ 0,9511. Damit ist x̂ = 20 cm / 0,9511 ≈ 21,0 cm. Wer hier vergisst auf RAD zu stellen, bekommt 912 cm — klassische Klausur-Falle!'
        },
        {
          id: 'u2_l3_e3',
          type: 'match',
          prompt: 'Ordne die drei Dämpfungsfälle (aus deinen Notizen S. 68) ihrer Bedingung und ihrem Verhalten zu!',
          pairs: [
            { left: 'δ² < D / m', right: 'Schwingfall (Amplitude nimmt exponentiell ab)' },
            { left: 'δ² = D / m', right: 'Aperiodischer Grenzfall (schnellste Rückkehr ohne Überschwingen)' },
            { left: 'δ² > D / m', right: 'Kriechfall (sehr langsame Rückkehr, starke Dämpfung)' },
            { left: 'U(t) = U₀ · cos(ωt) · e<sup>−δt</sup>', right: 'Gedämpfte Schwingung mit Einhüllender e<sup>−δt</sup>' }
          ],
          hint: 'Je größer die Dämpfungskonstante δ im Vergleich zu √(D/m), desto weniger schwingt das System.',
          explanation: 'Schwache Dämpfung (δ² < D/m) ⇒ Schwingfall; exakt auf der Grenze (δ² = D/m) ⇒ aperiodischer Grenzfall (z. B. Stoßdämpfer); starke Dämpfung (δ² > D/m) ⇒ Kriechfall.'
        },
        {
          id: 'u2_l3_e4',
          type: 'numeric',
          prompt: 'Federpendel (aus deinen Notizen S. 67): Ein Schwinger hat k = 29,6 N/m und Amplitude x̂ = 4,0 cm. Berechne die gesamte Schwingungsenergie E<sub>ges</sub> in mJ!',
          context: 'E<sub>ges</sub> = ½ · k · x̂². Achtung: 4,0 cm = 0,04 m, und 1 J = 1000 mJ!',
          prefix: 'E<sub>ges</sub> =',
          unit: 'mJ',
          answer: 23.7,
          tolerance: 0.6,
          hint: 'E<sub>ges</sub> = 0,5 · 29,6 · (0,04)² = 0,02368 J.',
          explanation: 'E<sub>ges</sub> = ½ · 29,6 N/m · (0,04 m)² = 0,02368 J ≈ 23,7 mJ (in deinen Notizen auf 0,024 J gerundet).'
        },
        {
          id: 'u2_l3_e5',
          type: 'choice',
          prompt: 'Wann tritt bei einer erzwungenen Schwingung (z. B. Brücke oder Schwingkreis) RESONANZ auf?',
          options: [
            'Wenn die Erregerfrequenz f<sub>E</sub> genau gleich der Eigenfrequenz f₀ des schwingfähigen Systems ist',
            'Wenn die Dämpfung unendlich groß ist',
            'Wenn f<sub>E</sub> doppelt so groß ist wie f₀',
            'Wenn dem System keine Energie zugeführt wird'
          ],
          correct: 0,
          hint: 'Denke an das Anschubsen auf einer Schaukel im richtigen Takt!',
          explanation: 'Bei f<sub>E</sub> = f₀ (Resonanz) erfolgt die Energieübertragung im perfekten Takt zur Eigenschwingung ⇒ die Amplitude wird maximal (bei geringer Dämpfung droht Resonanzkatastrophe!).'
        },
        {
          id: 'u2_l3_e6',
          type: 'choice',
          prompt: 'In welcher Position hat ein ungedämpftes Federpendel 100 % kinetische Energie und 0 % potentielle Energie?',
          options: [
            'Beim Durchgang durch die Ruhelage (x = 0)',
            'Am oberen Umkehrpunkt (x = +x̂)',
            'Am unteren Umkehrpunkt (x = −x̂)',
            'Bei halber Amplitude (x = 0,5·x̂)'
          ],
          correct: 0,
          hint: 'Setze x = 0 in E<sub>pot</sub> = ½·k·x² ein.',
          explanation: 'In der Ruhelage (x = 0) ist E<sub>pot</sub> = 0 und die Geschwindigkeit v maximal ⇒ 100 % E<sub>kin</sub>. An den Umkehrpunkten ist v = 0 ⇒ 100 % E<sub>pot</sub>.'
        }
      ]
    },
    {
      id: 'u2_l4',
      title: 'Elektromagnetischer Schwingkreis',
      subtitle: 'Energieumwandlung, Thomsonsche Gleichung, Verstimmung & S-Bahn-Taster',
      icon: '📻',
      briefing: {
        lead: 'Das Herzstück der Berlin-Abi-Aufgabe B (2020): Im LC-Schwingkreis pendelt Energie periodisch zwischen dem elektrischen Feld des Kondensators und dem Magnetfeld der Spule.',
        cards: [
          { formula: 'f₀ = 1 / (2π · √(L · C))', desc: 'Thomsonsche Schwingungsgleichung (T = 2π·√(L·C))' },
          { formula: 'E<sub>ges</sub> = ½·C·U² + ½·L·I²', desc: 'Umwandlung E<sub>el</sub> ↔ E<sub>mag</sub> (U und I um π/2 phasenverschoben!)' },
          { formula: 'Herleitung über X<sub>L</sub> = X<sub>C</sub>', desc: '2π·f₀·L = 1 / (2π·f₀·C) ⇒ f₀ = 1 / (2π·√(L·C))' },
          { formula: 'δ = R / (2·L)', desc: 'Dämpfungskonstante im realen RLC-Schwingkreis' }
        ]
      },
      exercises: [
        {
          id: 'u2_l4_e1',
          type: 'order',
          prompt: 'Abi 2020 B (Aufgabe 2): Bringe die Vorgänge im ungedämpften Schwingkreis für eine HALBE Periode (Start: voll geladener Kondensator) in die richtige Reihenfolge!',
          steps: [
            't = 0: Gesamte Energie im E-Feld des Kondensators (U = U<sub>max</sub>, I = 0)',
            'Kondensator entlädt sich durch Spule ⇒ Strom I und Magnetfeld bauen sich auf (Selbstinduktion bremst Anstieg)',
            't = T/4: Kondensator entladen (U = 0), Strom I und Magnetfeld maximal (100 % E<sub>mag</sub>)',
            'Magnetfeld bricht zusammen ⇒ Selbstinduktion treibt Strom in gleicher Richtung weiter, lädt Kondensator umgekehrt auf',
            't = T/2: Kondensator mit umgekehrter Polung voll geladen (U = −U<sub>max</sub>, I = 0)'
          ],
          hint: 'Verfolge die Energie: E<sub>el</sub> → gemischt → E<sub>mag</sub> → gemischt → E<sub>el</sub> (umgepolt)!',
          explanation: 'Perfekt! Beachte das entscheidende Detail für 10 BE im Abi: Zwischen T/4 und T/2 fließt der Strom wegen der Selbstinduktion in derselben Richtung weiter und lädt den Kondensator umgekehrt auf!'
        },
        {
          id: 'u2_l4_e2',
          type: 'numeric',
          prompt: 'Abi 2020 B (Aufgabe 3): Ein Schwingkreis besteht aus C = 1,0 µF und L = 35 mH. Berechne die Eigenfrequenz f₀ in Hz!',
          context: 'Nutze f₀ = 1 / (2π · √(L · C)) mit L = 0,035 H und C = 1,0 · 10⁻⁶ F.',
          prefix: 'f₀ =',
          unit: 'Hz',
          answer: 851,
          tolerance: 12,
          hint: 'L · C = 3,5 · 10⁻⁸ s², √(L·C) ≈ 1,871 · 10⁻⁴ s.',
          explanation: 'f₀ = 1 / (2π · 1,8708·10⁻⁴ s) ≈ 850,7 Hz ≈ 851 Hz. Verdoppelt man C auf 2,0 µF, sinkt f₀ um den Faktor 1/√2 auf 851 / 1,414 ≈ 601 Hz (≈ 600 Hz — genau Teilaufgabe 3c im Abi 2020)!'
        },
        {
          id: 'u2_l4_e3',
          type: 'choice',
          conceptTag: '🧰 Tafelwerk-Wahl',
          svg: `<svg viewBox="0 0 320 120" width="320" height="120">
            <rect width="320" height="120" rx="12" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
            <line x1="35" y1="100" x2="295" y2="100" stroke="#334155" stroke-width="2"/>
            <line x1="35" y1="18" x2="35" y2="100" stroke="#334155" stroke-width="2"/>
            <line x1="35" y1="100" x2="275" y2="24" stroke="#7e22ce" stroke-width="2.5"/>
            <path d="M 48 22 Q 95 74, 280 94" fill="none" stroke="#0284c7" stroke-width="2.5"/>
            <circle cx="118" cy="74" r="5.5" fill="#16a34a"/>
            <line x1="118" y1="74" x2="118" y2="100" stroke="#16a34a" stroke-width="2" stroke-dasharray="3 2"/>
            <text x="118" y="114" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">f₀ (Resonanz!)</text>
            <text x="235" y="34" font-size="10.5" font-weight="bold" fill="#7e22ce">X_L ↑</text>
            <text x="235" y="86" font-size="10.5" font-weight="bold" fill="#0284c7">X_C ↓</text>
          </svg>`,
          prompt: 'System-Zusammenhang (Abi 2020 B): Die Spule sperrt hohe Frequenzen (X<sub>L</sub> steigt), der Kondensator sperrt niedrige Frequenzen (X<sub>C</sub> fällt). Was passiert genau am Schnittpunkt X<sub>L</sub> = X<sub>C</sub>?',
          options: [
            'Beide Blindwiderstände heben sich gegenphasig auf ⇒ genau dort liegt die Resonanz- / Eigenfrequenz f₀ = 1/(2π·√(L·C)) mit maximalem Strom!',
            'Der Strom im Schwingkreis wird genau Null',
            'Die Spule verliert ihre Induktivität',
            'Es entsteht Gleichstrom'
          ],
          correct: 0,
          hint: 'Schau auf den grünen Schnittpunkt in der Skizze: Links dominiert der Kondensator, rechts die Spule — genau in der Mitte schwingt das System perfekt!',
          explanation: 'Diese eine Skizze erklärt die ganze Herleitung der Thomsonschen Gleichung: Setzt man X<sub>L</sub> = X<sub>C</sub> (beide Formeln stehen im Tafelwerk!), erhält man sofort f₀ = 1/(2π·√(L·C))!'
        },
        {
          id: 'u2_l4_e4',
          type: 'numeric',
          prompt: 'Rechenübung Schwingkreis (aus deinen Notizen S. 70): C = 22 nF, L = 5,2 H, maximale Spannung U<sub>max</sub> = 3,8 V. Berechne die maximale Stromstärke I<sub>max</sub> in mA!',
          context: 'Energieerhaltung: ½·C·U<sub>max</sub>² = ½·L·I<sub>max</sub>² ⇒ I<sub>max</sub> = U<sub>max</sub> · √(C / L).',
          prefix: 'I<sub>max</sub> =',
          unit: 'mA',
          answer: 0.247,
          tolerance: 0.015,
          hint: 'C = 22·10⁻⁹ F. √(22·10⁻⁹ / 5,2) ≈ 6,50·10⁻⁵. Mal 3,8 V gibt A, mal 1000 gibt mA.',
          explanation: 'I<sub>max</sub> = 3,8 · √(22·10⁻⁹ / 5,2) = 2,47 · 10⁻⁴ A = 0,247 mA — exakt das Ergebnis aus deinen Notizen!'
        },
        {
          id: 'u2_l4_e5',
          type: 'choice',
          prompt: 'Abi 2020 B (Aufgabe 4): Ein S-Bahn-Taster wird im Resonanzfall (f<sub>E</sub> = f₀) betrieben. Nun nähert sich ein Finger dem kapazitiven Sensor. Was passiert mit der Stromstärke im Erregerstromkreis?',
          svg: `<svg viewBox="0 0 320 150" width="320" height="150">
            <line x1="35" y1="125" x2="295" y2="125" stroke="#334155" stroke-width="2"/>
            <line x1="35" y1="15" x2="35" y2="125" stroke="#334155" stroke-width="2"/>
            <path d="M 45 120 Q 130 115, 165 25 Q 200 115, 285 120" fill="none" stroke="#1cb0f6" stroke-width="3.5"/>
            <line x1="165" y1="25" x2="165" y2="125" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 3"/>
            <circle cx="165" cy="25" r="5" fill="#16a34a"/>
            <text x="148" y="142" font-size="11" font-weight="bold" fill="#16a34a">f₀ (alt)</text>
            <text x="12" y="25" font-size="12" font-weight="bold" fill="#334155">I</text>
            <text x="285" y="142" font-size="12" font-weight="bold" fill="#334155">f</text>
          </svg>`,
          options: [
            'C steigt ⇒ f₀ sinkt ⇒ f<sub>E</sub> ≠ f₀ (keine Resonanz mehr) ⇒ Stromstärke sinkt deutlich ab und löst den Schalter aus',
            'C sinkt ⇒ f₀ steigt ⇒ Stromstärke wird unendlich groß',
            'C bleibt gleich ⇒ Stromstärke ändert sich nicht',
            'Die Induktivität L des Fingers verdoppelt die Resonanzfrequenz'
          ],
          correct: 0,
          hint: 'Verfolge die Kausalkette: Finger (Wasser ε<sub>r</sub>≈80) → C↑ → f₀ = 1/(2π√(LC)) ↓ → weg vom Resonanzpeak!',
          explanation: 'Die 4-Schritt-Kausalkette für volle 5 BE: 1) Finger erhöht ε<sub>r</sub> ⇒ C steigt. 2) Nach f₀ = 1/(2π√(LC)) sinkt f₀. 3) Da f<sub>E</sub> konstant bleibt, liegt keine Resonanz mehr vor. 4) Die Stromstärke sinkt spürbar ab ⇒ Elektronik öffnet die Tür!'
        },
        {
          id: 'u2_l4_e6',
          type: 'numeric',
          prompt: 'Verstimmung (aus deinen Notizen S. 77): Eine Spule hat L = 300 µH, C = 55 nF. Durch ein Metallstück ändert sich L um ΔL/L = −0,06 (also −6 % auf L₁ = 282 µH). Berechne die neue Frequenz f₁ in kHz!',
          context: 'Nutze f₁ = 1 / (2π · √(L₁ · C)) mit L₁ = 282 · 10⁻⁶ H und C = 55 · 10⁻⁹ F.',
          prefix: 'f₁ =',
          unit: 'kHz',
          answer: 40.4,
          tolerance: 0.6,
          hint: 'L₁ = 300 µH − 18 µH = 282 µH = 2,82 · 10⁻⁴ H. (Kleiner Rechencheck: 300 − 18 = 282, nicht 284!)',
          explanation: 'L₁ = 300 µH · 0,94 = 282 µH. Damit ist f₁ = 1 / (2π · √(2,82·10⁻⁴ · 55·10⁻⁹)) ≈ 40 412 Hz ≈ 40,4 kHz (vorher: 39,2 kHz). Weil L kleiner wird, steigt die Frequenz!'
        }
      ]
    },
    {
      id: 'u2_l5',
      title: 'Grafikauswertung & Linearisierung',
      subtitle: 'Achsen anpassen, Steigung auswerten & systematische Messfehler',
      icon: '📊',
      briefing: {
        lead: 'In fast jeder Physik-LK-Klausur musst du Messwerte so umformen, dass eine Gerade entsteht — und aus ihrer Steigung eine Natur- oder Gerätekonstante bestimmen!',
        cards: [
          { formula: 'f = (1/(2π))·√(D/m)  ⇒  1/f² = (4π²/D)·m', desc: 'Feder-Masse-Schwinger: y = 1/f² über x = m auftragen!' },
          { formula: 'ΔT = E / (m·c)  ⇒  1/ΔT = (c/E)·m', desc: 'Umgekehrt proportional: Kehrwert auftragen ⇒ Gerade!' },
          { formula: 'y = m<sub>Steigung</sub> · x + b', desc: 'Steigungsdreieck möglichst groß wählen (nicht nur 2 Messpunkte!)' },
          { formula: 'Protokoll-Fehlerbetrachtung', desc: 'Systematisch (z. B. Wärme/Widerstand) vs. zufällig (Ablesefehler)' }
        ]
      },
      exercises: [
        {
          id: 'u2_l5_e1',
          type: 'choice',
          prompt: 'Grafikauswertung (aus deinen Notizen): Für einen Feder-Masse-Schwinger gilt f = (1 / 2π) · √(D / m). Du misst f für verschiedene Massen m. Was musst du auf die y-Achse (über x = m) auftragen, um eine Ursprungsgerade zu erhalten?',
          options: [
            '1 / f² (dann ist die Steigung 4π² / D)',
            'f (f über m ist bereits linear)',
            'f² (dann ist die Steigung D / 4π²)',
            '√f'
          ],
          correct: 0,
          hint: 'Quadriere beide Seiten: f² = D / (4π² · m), und bilde dann den Kehrwert!',
          explanation: 'Aus f² = D / (4π²·m) wird durch Kehrwertbildung 1/f² = (4π²/D) · m. Trägt man y = 1/f² über x = m auf, entsteht eine Ursprungsgerade mit Steigung k = 4π²/D ⇒ D = 4π² / k!'
        },
        {
          id: 'u2_l5_e2',
          type: 'choice',
          prompt: 'Bei der Auswertung einer Messreihe für f(m) in kHz und g: Warum muss man bei der Berechnung der Federkonstante D aus der Steigung k = Δ(1/f²) / Δm besonders auf die Einheiten achten?',
          options: [
            'Weil (1 kHz)² = 10⁶ Hz² (also 1/(kHz)² = 10⁻⁶ s²) und 1 g = 10⁻³ kg ist — ohne SI-Umrechnung liegt D um Zehnerpotenzen daneben!',
            'Weil kHz und g sich automatisch zu N/m kürzen',
            'Weil die Einheit von D immer Hz/kg ist',
            'Weil 4π² die Einheit m/s hat'
          ],
          correct: 0,
          hint: 'Achte auf das Quadrat bei kHz: (10³ Hz)² = 10⁶ s⁻²!',
          explanation: 'Mega-Klausur-Falle! In deinen Notizen wurde Δf in kHz statt Δ(1/f²) in s² gerechnet. Korrekt gilt: [1/f²] = s², [m] = kg ⇒ [Steigung] = s²/kg ⇒ [D] = [4π² / Steigung] = kg/s² = N/m!'
        },
        {
          id: 'u2_l5_e3',
          type: 'choice',
          prompt: 'In einem Experiment wird der Zusammenhang T = 2π·√(L·C) mit festem L und variablem C untersucht. Welche Achsenwahl liefert eine Ursprungsgerade?',
          options: [
            'T² auf der y-Achse und C auf der x-Achse (Steigung = 4π²·L)',
            'T auf der y-Achse und C auf der x-Achse',
            'T auf der y-Achse und C² auf der x-Achse',
            '1/T auf der y-Achse und C auf der x-Achse'
          ],
          correct: 0,
          hint: 'Quadriere T = 2π·√(L·C), um die Wurzel loszuwerden.',
          explanation: 'Quadrieren liefert T² = 4π²·L · C. Das ist eine lineare Funktion y = m·x mit y = T², x = C und Steigung m = 4π²·L ⇒ L = m / (4π²)!'
        },
        {
          id: 'u2_l5_e4',
          type: 'choice',
          prompt: 'In eurer Auswertung (S. 79) wich die gemessene Induktivität L um ca. 20 % von der Herstellerangabe ab. Welche Begründung ist physikalisch besonders überzeugend?',
          options: [
            'Die reale Spule erwärmt sich (ohmscher Widerstand R ⇒ Energieverlust/Dämpfung), zudem verursachen das Ablesen des Resonanzmaximums und Eigenkapazitäten der Kabel Abweichungen',
            'Die Thomsonsche Formel gilt nur im Vakuum',
            'Pi (π) ist keine exakte Zahl',
            'Der Strom fließt bei 2,3 kHz schneller als das Licht'
          ],
          correct: 0,
          hint: 'Nenne immer konkrete physikalische Effekte des Aufbaus (Widerstand/Dämpfung, Ablesefehler am Peak, Toleranz der Bauteile).',
          explanation: 'Bei der Fehlerdiskussion im LK immer unterscheiden: 1) Systematische Fehler (ohmscher Spulenwiderstand/Erwärmung, Streufeld, Bauteil-Toleranzen) und 2) Zufällige Fehler (flaches Resonanzmaximum schwer genau abzulesen).'
        },
        {
          id: 'u2_l5_e5',
          type: 'numeric',
          prompt: 'Du bestimmst die Steigung einer T²-über-C-Geraden zu m = Δ(T²) / ΔC = 0,20 s²/F. Berechne daraus die Induktivität L der Spule in mH!',
          context: 'Es gilt T² = 4π²·L · C, also Steigung m = 4π²·L ⇒ L = m / (4π²).',
          prefix: 'L =',
          unit: 'mH',
          answer: 5.07,
          tolerance: 0.15,
          hint: '4π² ≈ 39,478. Rechne 0,20 / 39,478 in H und multipliziere mit 1000 für mH.',
          explanation: 'L = 0,20 / (4π²) = 0,005066 H ≈ 5,07 mH.'
        }
      ]
    }
  ]
});
