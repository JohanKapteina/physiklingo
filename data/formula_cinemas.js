// ==================== 6 ANIMATED FORMULA-ASSEMBLY CINEMAS (Q1 & Q2) ====================
window.FORMULA_CINEMAS = [
  {
    id: 'cinema-grav',
    chapterId: 'sec-q1-grav',
    kicker: '🎬 Formel-Kino 1 · Q1 Gravitation',
    title: 'Wie aus zwei Kräften Bahngeschwindigkeit & 3. Keplersches Gesetz entstehen',
    transferHint: 'Passt für: Planeten, Monde, GPS-Satelliten, Exoplaneten (Kepler-90) & Weltraumteleskope (PLATO).',
    beats: [
      {
        label: '1 · Zwei Ideen',
        tokens: [
          { t: 'F<sub>G</sub> = G · M·m / r²', c: 'hl-blue' },
          { t: 'und', c: 'op' },
          { t: 'F<sub>R</sub> = m · v² / r', c: 'hl-amber' }
        ],
        caption: '<strong>Der Startgedanke:</strong> Ein Planet oder Satellit bleibt nur auf einer Kreisbahn, weil die <strong>Gravitation F<sub>G</sub></strong> genau die Rolle der nötigen <strong>Radialkraft F<sub>R</sub></strong> übernimmt.'
      },
      {
        label: '2 · Gleichsetzen',
        tokens: [
          { t: 'G · M', c: 'hl-blue' },
          { t: '·', c: 'op' },
          { t: 'm', c: 'cancel' },
          { t: '/', c: 'op' },
          { t: 'r²', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: 'm', c: 'cancel' },
          { t: '·', c: 'op' },
          { t: 'v²', c: 'hl-amber' },
          { t: '/', c: 'op' },
          { t: 'r', c: 'hl-amber' }
        ],
        caption: '<strong>Aha-Moment!</strong> Die eigene Masse <strong>m</strong> des Satelliten/Planeten steht auf beiden Seiten — sie <strong>kürzt sich weg</strong>! Deshalb fliegen eine 400-Tonnen-Raumstation und ein einzelner Astronaut auf derselben Bahn exakt gleich schnell.'
      },
      {
        label: '3 · Bahntempo v',
        tokens: [
          { t: 'v', c: 'hl-result' },
          { t: '=', c: 'op' },
          { t: '√( G · M / r )', c: 'hl-result' },
          { t: '⇒', c: 'op' },
          { t: 'v ~ 1 / √r', c: 'hl-green' }
        ],
        caption: '<strong>Kürze ein r und ziehe die Wurzel:</strong> Je weiter außen ein Körper kreist (größeres <strong>r</strong>), desto <strong>langsamer</strong> fliegt er! Genau deshalb blieb das Kepler-Teleskop hinter der Erde zurück.'
      },
      {
        label: '4 · Umlaufzeit einsetzen',
        tokens: [
          { t: 'G · M / r', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: '( 2π · r / T )²', c: 'hl-violet' }
        ],
        caption: '<strong>Brücke zur Umlaufzeit T:</strong> Auf einem Kreis der Länge 2π·r braucht man die Zeit T, also gilt <strong>v = 2π·r / T</strong>. Eingesetzt in v² entsteht die Verbindung von Bahnradius und Jahreslänge!'
      },
      {
        label: '5 · 3. Kepler fertig!',
        tokens: [
          { t: 'r³ / T²', c: 'hl-result' },
          { t: '=', c: 'op' },
          { t: 'G · M / (4π²)', c: 'hl-result' },
          { t: '= const.', c: 'hl-green' }
        ],
        caption: '<strong>Fertig zusammengesetzt!</strong> Rechts steht NUR noch die Masse <strong>M</strong> des Sterns — für ALLE Planeten desselben Sterns ist r³/T² gleich! So wiegst du aus einem einzigen Exoplaneten (z. B. Kepler-90d) sofort einen ganzen Stern.'
      }
    ]
  },
  {
    id: 'cinema-rc',
    chapterId: 'sec-q1-cap',
    kicker: '🎬 Formel-Kino 2 · Q1 Kondensator & RC-Entladung',
    title: 'Wie aus der gebogenen Entladekurve eine gerade Linie wird (Linearisierung)',
    transferHint: 'Passt für: Kondensator-Entladung, Herzschrittmacher-RC, radioaktiven Zerfall & gedämpfte Einhüllende.',
    beats: [
      {
        label: '1 · Gebogene Kurve',
        tokens: [
          { t: 'U(t)', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: 'U₀', c: 'hl-amber' },
          { t: '·', c: 'op' },
          { t: 'e<sup>−t / (R·C)</sup>', c: 'hl-violet' }
        ],
        caption: '<strong>Das Problem im Labor:</strong> Beim Entladen fällt U(t) exponentiell ab. Mit bloßem Auge kann man an einer gekrümmten Kurve kaum prüfen, ob es wirklich eine e-Funktion ist — und R·C nicht genau ablesen.'
      },
      {
        label: '2 · ln auf beide Seiten',
        tokens: [
          { t: 'ln(', c: 'hl-green' },
          { t: 'U(t)', c: 'hl-blue' },
          { t: ')', c: 'hl-green' },
          { t: '=', c: 'op' },
          { t: 'ln(', c: 'hl-green' },
          { t: 'U₀ · e<sup>−t/(R·C)</sup>', c: 'hl-violet' },
          { t: ')', c: 'hl-green' }
        ],
        caption: '<strong>Der Werkzeug-Trick:</strong> Der natürliche Logarithmus <strong>ln</strong> ist der exakte Gegenspieler der e-Funktion — wir wenden ihn auf beide Seiten an.'
      },
      {
        label: '3 · ln und e heben sich auf!',
        tokens: [
          { t: 'ln(U(t))', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: 'ln(U₀)', c: 'hl-amber' },
          { t: '+', c: 'op' },
          { t: 'ln( e', c: 'cancel' },
          { t: '−t / (R·C)', c: 'hl-violet' },
          { t: ')', c: 'cancel' }
        ],
        caption: '<strong>Magischer Schritt:</strong> Aus dem Produkt wird eine Summe (Logarithmusgesetz) — und <strong>ln</strong> und <strong>e</strong> löschen sich gegenseitig aus! Der Exponent fällt einfach nach unten.'
      },
      {
        label: '4 · Geradengleichung!',
        tokens: [
          { t: 'ln(U(t)) [y]', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: '−1/(R·C) [Steigung m]', c: 'hl-result' },
          { t: '·', c: 'op' },
          { t: 't [x]', c: 'hl-green' },
          { t: '+', c: 'op' },
          { t: 'ln(U₀) [b]', c: 'hl-amber' }
        ],
        caption: '<strong>Die berühmte Klausur-Falle entschärft!</strong> Trägst du ln(U) über t auf, entsteht eine GERADE mit Steigung <strong>m = −1 / (R·C)</strong> (NICHT −R·C!). Daraus folgt sofort <strong>C = −1 / (m · R)</strong>.'
      }
    ]
  },
  {
    id: 'cinema-parabel',
    chapterId: 'sec-q1-mag',
    kicker: '🎬 Formel-Kino 3 · Q1 Teilchen im Quer-E-Feld',
    title: 'Warum Elektronen im Plattenkondensator eine Parabel fliegen — unabhängig von m & e!',
    transferHint: 'Passt für: Braunsche Röhre, Oszilloskop, Massenspektrometer-Eingang (Abi C) & Tintenstrahldrucker.',
    beats: [
      {
        label: '1 · Tempo aus Kanone',
        tokens: [
          { t: 'e · U<sub>B</sub>', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: '½ · m · v₀²', c: 'hl-amber' },
          { t: '⇒', c: 'op' },
          { t: 'v₀² = 2·e·U<sub>B</sub> / m', c: 'hl-green' }
        ],
        caption: '<strong>Stufe 1 (Elektronenkanone):</strong> Die gesamte elektrische Energie e·U<sub>B</sub> wird zu Bewegungsenergie ½·m·v₀². Damit kennen wir v₀² beim Eintritt ins Querfeld.'
      },
      {
        label: '2 · x und y trennen',
        tokens: [
          { t: 'x = v₀ · t ⇒ t = x / v₀', c: 'hl-blue' },
          { t: 'und', c: 'op' },
          { t: 'y = ½ · a · t²', c: 'hl-violet' }
        ],
        caption: '<strong>Stufe 2 (Unabhängigkeitsprinzip):</strong> Waagerecht (x) wirkt KEINE Kraft → konstantes Tempo. Senkrecht (y) zieht das E-Feld mit konstanter Beschleunigung <strong>a = F/m = (e·U)/(m·d)</strong> → exakt wie ein waagerechter Wurf!'
      },
      {
        label: '3 · Einsetzen & Kürzen!',
        tokens: [
          { t: 'y =', c: 'op' },
          { t: '½ ·', c: 'op' },
          { t: 'e', c: 'cancel' },
          { t: '· U / (', c: 'hl-violet' },
          { t: 'm', c: 'cancel' },
          { t: '· d ) · x² / ( 2 ·', c: 'hl-violet' },
          { t: 'e', c: 'cancel' },
          { t: '· U<sub>B</sub> /', c: 'hl-green' },
          { t: 'm', c: 'cancel' },
          { t: ')', c: 'op' }
        ],
        caption: '<strong>Wow-Moment!</strong> Setzen wir t = x/v₀ und v₀² ein, kürzen sich sowohl die Ladung <strong>e</strong> als auch die Masse <strong>m</strong> komplett heraus!'
      },
      {
        label: '4 · Parabelbahn fertig!',
        tokens: [
          { t: 'y(x)', c: 'hl-result' },
          { t: '=', c: 'op' },
          { t: '( U / (4 · d · U<sub>B</sub>) ) · x²', c: 'hl-result' }
        ],
        caption: '<strong>Fertig!</strong> Weil x im Quadrat steht (y ~ x²), ist die Bahn eine echte <strong>Parabel</strong>. Und: Ein größeres U lenkt stärker ab, eine höhere Kanonenspannung U<sub>B</sub> macht den Strahl „steifer“ (flachere Parabel)!'
      }
    ]
  },
  {
    id: 'cinema-kreis',
    chapterId: 'sec-q1-mag',
    kicker: '🎬 Formel-Kino 4 · Q1 Fadenstrahlrohr & Massenspektrometer',
    title: 'Wie man im Magnetfeld unsichtbare Teilchen wiegt (r & e/m)',
    transferHint: 'Passt für: Fadenstrahlrohr, Massenspektrometer (Argon-38/40), Zyklotron & Teilchendetektoren (CERN).',
    beats: [
      {
        label: '1 · Kraft immer 90°',
        tokens: [
          { t: 'F<sub>L</sub> = q · v · B', c: 'hl-violet' },
          { t: '=', c: 'op' },
          { t: 'F<sub>R</sub> = m · v² / r', c: 'hl-amber' }
        ],
        caption: '<strong>Warum ein Kreis?</strong> Die Lorentzkraft steht IMMER senkrecht zur Flugrichtung v. Sie beschleunigt das Teilchen nicht, sondern biegt es ständig um die Kurve → reine Radialkraft F<sub>R</sub>!'
      },
      {
        label: '2 · Ein v kürzt sich!',
        tokens: [
          { t: 'q ·', c: 'hl-violet' },
          { t: 'v', c: 'cancel' },
          { t: '· B', c: 'hl-violet' },
          { t: '=', c: 'op' },
          { t: 'm · v', c: 'hl-amber' },
          { t: '²', c: 'cancel' },
          { t: '/ r', c: 'hl-amber' },
          { t: '⇒', c: 'op' },
          { t: 'r = m·v / (q·B)', c: 'hl-result' }
        ],
        caption: '<strong>Die Massenspektrometer-Formel!</strong> Sofort ablesbar: Schwereres Isotop (m↑) oder schnelleres Teilchen (v↑) ⇒ <strong>größerer Radius r</strong>. Stärkeres Magnetfeld (B↑) ⇒ <strong>engerer Radius r</strong>!'
      },
      {
        label: '3 · Kanone einsetzen',
        tokens: [
          { t: 'r²', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: '(m² / (e²·B²))', c: 'hl-violet' },
          { t: '·', c: 'op' },
          { t: '(2·e·U<sub>B</sub> / m)', c: 'hl-green' }
        ],
        caption: '<strong>Für das Fadenstrahlrohr:</strong> Man kennt v oft nicht direkt, sondern nur die Beschleunigungsspannung U<sub>B</sub>. Also quadrieren wir r und setzen v² = 2·e·U<sub>B</sub>/m ein!'
      },
      {
        label: '4 · Spezifische Ladung e/m',
        tokens: [
          { t: 'e / m', c: 'hl-result' },
          { t: '=', c: 'op' },
          { t: '2 · U<sub>B</sub> / ( r² · B² )', c: 'hl-result' }
        ],
        caption: '<strong>Ein e und ein m kürzen sich weg!</strong> Mit drei einfach messbaren Größen (Spannung U<sub>B</sub>, Magnetfeld B und leuchtender Kreisradius r) bestimmst du die Masse eines Elektrons auf 10⁻³¹ kg genau!'
      }
    ]
  },
  {
    id: 'cinema-ind',
    chapterId: 'sec-q2-ind',
    kicker: '🎬 Formel-Kino 5 · Q2 Induktion & Generator',
    title: 'Wie aus einer drehenden Spule sinusförmige Wechselspannung wird',
    transferHint: 'Passt für: Fahrrad-Dynamo, Kraftwerks-Generator, Induktionsspule & Phasenverschiebung Φ ↔ U_ind.',
    beats: [
      {
        label: '1 · Fluss durch Spule',
        tokens: [
          { t: 'Φ(t)', c: 'hl-blue' },
          { t: '=', c: 'op' },
          { t: 'B · A', c: 'hl-amber' },
          { t: '·', c: 'op' },
          { t: 'cos(ω · t)', c: 'hl-violet' }
        ],
        caption: '<strong>Drehung im Magnetfeld:</strong> Während die Spule sich mit Winkelgeschwindigkeit ω dreht, wechselt der Winkel φ = ω·t ständig. Bei φ = 0° (senkrecht zum Feld) ist cos(0°) = 1 → maximaler Fluss!'
      },
      {
        label: '2 · Faraday greift zu',
        tokens: [
          { t: 'U<sub>ind</sub>(t)', c: 'hl-green' },
          { t: '=', c: 'op' },
          { t: '−N', c: 'hl-amber' },
          { t: '·', c: 'op' },
          { t: 'd/dt [ B·A·cos(ω·t) ]', c: 'hl-blue' }
        ],
        caption: '<strong>Induktion heißt Änderungsrate!</strong> Nicht der Fluss selbst, sondern wie SCHNELL sich Φ(t) ändert (die Ableitung nach der Zeit t), erzeugt die Spannung. Das Minus ist die Lenzsche Regel.'
      },
      {
        label: '3 · Kettenregel & Vorzeichen!',
        tokens: [
          { t: 'U<sub>ind</sub>(t) =', c: 'op' },
          { t: '−', c: 'cancel' },
          { t: 'N · B · A · (', c: 'hl-amber' },
          { t: '−', c: 'cancel' },
          { t: 'ω · sin(ω·t) )', c: 'hl-violet' }
        ],
        caption: '<strong>Ableitung von cos(ω·t):</strong> Wird zu −ω·sin(ω·t). Der Faktor <strong>ω</strong> springt nach außen (Kettenregel!) — und <strong>Minus mal Minus wird Plus</strong>!'
      },
      {
        label: '4 · Generator-Gleichung!',
        tokens: [
          { t: 'U<sub>ind</sub>(t)', c: 'hl-result' },
          { t: '=', c: 'op' },
          { t: 'N · ω · A · B', c: 'hl-amber' },
          { t: '·', c: 'op' },
          { t: 'sin(ω · t)', c: 'hl-result' }
        ],
        caption: '<strong>Zwei riesige System-Folgen:</strong> 1) Weil Φ ein Kosinus und U<sub>ind</sub> ein Sinus ist, ist <strong>U<sub>ind</sub> maximal, wenn Φ = 0 ist</strong>! 2) Drehst du doppelt so schnell (ω · 2), verdoppelt sich die Scheitelspannung U<sub>max</sub> = N·ω·A·B!'
      }
    ]
  },
  {
    id: 'cinema-lc',
    chapterId: 'sec-q2-lc',
    kicker: '🎬 Formel-Kino 6 · Q2 Elektromagnetischer Schwingkreis',
    title: 'Wie aus Spule & Kondensator die Thomsonsche Schwingungsgleichung entsteht',
    transferHint: 'Passt für: S-Bahn-Sensortaster (Abi B), Radio-Empfänger, Metalldetektor (Verstimmung) & RFID-Chip.',
    beats: [
      {
        label: '1 · Zwei Gegenspieler',
        tokens: [
          { t: 'Spule: X<sub>L</sub> = 2π·f·L', c: 'hl-violet' },
          { t: 'vs.', c: 'op' },
          { t: 'Kondensator: X<sub>C</sub> = 1 / (2π·f·C)', c: 'hl-blue' }
        ],
        caption: '<strong>Gegensätzliches Verhalten bei Wechselstrom:</strong> Eine Spule bremst HOHE Frequenzen (X<sub>L</sub> ↑), ein Kondensator bremst NIEDRIGE Frequenzen (X<sub>C</sub> ↓). Beide wirken exakt gegenphasig!'
      },
      {
        label: '2 · Resonanz-Schnittpunkt',
        tokens: [
          { t: '2π · f₀ · L', c: 'hl-violet' },
          { t: '=', c: 'op' },
          { t: '1 / ( 2π · f₀ · C )', c: 'hl-blue' }
        ],
        caption: '<strong>Genau bei der Eigenfrequenz f₀</strong> sind beide Blindwiderstände gleich groß und heben sich gegenseitig auf — der Strom im Schwingkreis schaukelt sich maximal auf (Resonanz)!'
      },
      {
        label: '3 · Nach f₀² umstellen',
        tokens: [
          { t: '( 2π · f₀ )²', c: 'hl-amber' },
          { t: '=', c: 'op' },
          { t: '1 / ( L · C )', c: 'hl-green' }
        ],
        caption: '<strong>Einfach über Kreuz:</strong> 2π·f₀ wandert nach links (wird zum Quadrat), und L wandert in den Nenner nach rechts.'
      },
      {
        label: '4 · Thomsonsche Gleichung!',
        tokens: [
          { t: 'f₀', c: 'hl-result' },
          { t: '=', c: 'op' },
          { t: '1 / ( 2π · √(L · C) )', c: 'hl-result' }
        ],
        caption: '<strong>Wurzel ziehen — fertig!</strong> Sofort ablesbar für JEDES neue Gerät: Erhöht ein Finger (S-Bahn-Taster) C ⇒ Nenner größer ⇒ <strong>f₀ sinkt</strong>! Verringert ein Metallstück L (Metalldetektor) ⇒ Nenner kleiner ⇒ <strong>f₀ steigt</strong>!'
      }
    ]
  }
];
