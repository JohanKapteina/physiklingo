// ==================== 6 ANIMATED FORMULA-ASSEMBLY CINEMAS (TRUE LATEX / KATEX!) ====================
window.FORMULA_CINEMAS = [
  {
    id: 'cinema-grav',
    chapterId: 'sec-q1-grav',
    kicker: '🎬 Formel-Kino 1 · Q1 Gravitation',
    title: 'Wie aus zwei Kräften Bahngeschwindigkeit & 3. Keplersches Gesetz entstehen',
    transferHint: 'Passt für: Planeten, Monde, GPS-Satelliten, Exoplaneten (Kepler-90) & Weltraumteleskope (PLATO).',
    beats: [
      {
        label: '1 · Zwei Kräfte',
        latex: String.raw`\color{#38bdf8}{F_G = G \cdot \frac{M \cdot m}{r^2}} \qquad \text{und} \qquad \color{#fbbf24}{F_R = m \cdot \frac{v^2}{r}}`,
        caption: '<strong>Der Startgedanke:</strong> Ein Planet oder Satellit bleibt nur auf einer Kreisbahn, weil die <strong>Gravitationskraft $F_G$</strong> exakt die nötige <strong>Radialkraft $F_R$</strong> liefert.'
      },
      {
        label: '2 · Gleichsetzen & Kürzen',
        latex: String.raw`G \cdot \frac{M \cdot \color{#fb7185}{\cancel{m}}}{r^{\color{#fb7185}{\cancel{2}}}} \;=\; \color{#fb7185}{\cancel{m}} \cdot \frac{v^2}{\color{#fb7185}{\cancel{r}}}`,
        caption: '<strong>Aha-Moment!</strong> Die Masse $\\color{#e11d48}{m}$ des Satelliten/Planeten steht links und rechts im Zähler — sie <strong>kürzt sich komplett weg</strong>! Auch ein $r$ im Nenner fällt weg.'
      },
      {
        label: '3 · Bahngeschwindigkeit',
        latex: String.raw`\color{#34d399}{v = \sqrt{\frac{G \cdot M}{r}}} \qquad \Longrightarrow \qquad v \propto \frac{1}{\sqrt{r}}`,
        isResult: true,
        caption: '<strong>Wurzel ziehen:</strong> Je größer der Bahnradius $r$ im Nenner unter der Wurzel ist, desto <strong>langsamer</strong> fliegt der Körper! Deshalb blieb das Kepler-Teleskop hinter der Erde zurück.'
      },
      {
        label: '4 · Umlaufzeit einsetzen',
        latex: String.raw`\frac{G \cdot M}{r} \;=\; \color{#a78bfa}{\left(\frac{2\pi \cdot r}{T}\right)^2} \;=\; \frac{4\pi^2 \cdot r^2}{T^2}`,
        caption: '<strong>Brücke zur Umlaufzeit $T$:</strong> Ein ganzer Kreis hat den Umfang $2\\pi r$, also gilt $v = \\frac{2\\pi r}{T}$. Setzen wir das in $v^2$ ein, verbinden sich Radius und Umlaufzeit!'
      },
      {
        label: '5 · 3. Keplersches Gesetz',
        latex: String.raw`\frac{r^3}{T^2} \;=\; \frac{G \cdot M}{4\pi^2} \;=\; \text{const.}`,
        isResult: true,
        caption: '<strong>Fertig!</strong> Auf der rechten Seite steht NUR noch die Sternmasse $M$ — für alle Planeten desselben Sterns ist $\\frac{r^3}{T^2}$ identisch. So wiegst du aus einem Planeten einen ganzen Stern!'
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
        latex: String.raw`\color{#38bdf8}{U(t)} \;=\; \color{#fbbf24}{U_0} \cdot \color{#a78bfa}{e^{-\frac{t}{R \cdot C}}}`,
        caption: '<strong>Das Problem im Labor:</strong> Beim Entladen fällt $U(t)$ exponentiell ab. An einer krummen Kurve lässt sich weder präzise prüfen, ob es eine $e$-Funktion ist, noch $R \\cdot C$ exakt ablesen.'
      },
      {
        label: '2 · ln anwenden',
        latex: String.raw`\color{#34d399}{\ln}\!\bigl(\color{#38bdf8}{U(t)}\bigr) \;=\; \color{#34d399}{\ln}\!\left(\color{#fbbf24}{U_0} \cdot \color{#a78bfa}{e^{-\frac{t}{R \cdot C}}}\right)`,
        caption: '<strong>Der Werkzeug-Trick:</strong> Der natürliche Logarithmus $\\ln$ ist der exakte Gegenspieler der $e$-Funktion — wir wenden ihn auf beide Seiten an.'
      },
      {
        label: '3 · ln & e heben sich auf!',
        latex: String.raw`\ln\!\bigl(U(t)\bigr) \;=\; \ln(U_0) \;+\; \color{#fb7185}{\cancel{\ln\bigl(e}}\color{#a78bfa}{^{-\frac{t}{R \cdot C}}}\color{#fb7185}{\cancel{\bigr)}}`,
        caption: '<strong>Magischer Schritt:</strong> Aus dem Produkt wird eine Summe ($\\ln(a \\cdot b) = \\ln a + \\ln b$) — und $\\ln$ und $e$ löschen sich gegenseitig aus! Der Bruch im Exponenten fällt einfach nach unten.'
      },
      {
        label: '4 · Geradengleichung!',
        latex: String.raw`\underbrace{\color{#38bdf8}{\ln\!\bigl(U(t)\bigr)}}_{y} \;=\; \underbrace{\color{#34d399}{-\frac{1}{R \cdot C}}}_{\text{Steigung } m} \cdot \underbrace{\color{#a78bfa}{t}}_{x} \;+\; \underbrace{\color{#fbbf24}{\ln(U_0)}}_{b}`,
        isResult: true,
        caption: '<strong>Die berühmte Klausur-Falle entschärft!</strong> Die Steigung der Geraden ist $m = -\\frac{1}{R \\cdot C}$ (NICHT $-R\\cdot C$!). Umgestellt erhältst du sofort $C = -\\frac{1}{m \\cdot R}$!'
      }
    ]
  },
  {
    id: 'cinema-schaltung',
    chapterId: 'sec-q1-cap',
    kicker: '🎬 Formel-Kino 2b · Q1 Parallel- & Reihenschaltung',
    title: 'Warum Kondensatoren sich GENAU UMGEKEHRT zu Widerständen addieren',
    transferHint: 'Passt für: Kondensator-Netzwerke, gemischte Schaltungen, Spannungsaufteilung & Vergleich zu Widerständen.',
    beats: [
      {
        label: '1 · Parallelschaltung (U gleich)',
        latex: String.raw`\color{#38bdf8}{Q_{\text{ges}} = Q_1 + Q_2} \quad \Longrightarrow \quad C_{\text{ges}} \cdot \color{#fb7185}{\cancel{U}} = C_1 \cdot \color{#fb7185}{\cancel{U}} + C_2 \cdot \color{#fb7185}{\cancel{U}}`,
        caption: '<strong>Parallelschaltung:</strong> Beide Kondensatoren hängen an derselben Spannung $U$ — die Ladungen addieren sich! Kürzt man $U$ weg, bleibt einfach $C_{\\parallel} = C_1 + C_2$ (wie größere Plattenfläche $A$!).'
      },
      {
        label: '2 · Reihenschaltung (Q gleich!)',
        latex: String.raw`\color{#fbbf24}{U_{\text{ges}} = U_1 + U_2} \quad \Longrightarrow \quad \frac{\color{#fb7185}{\cancel{Q}}}{C_{\text{ges}}} = \frac{\color{#fb7185}{\cancel{Q}}}{C_1} + \frac{\color{#fb7185}{\cancel{Q}}}{C_2}`,
        caption: '<strong>Reihenschaltung:</strong> Wegen der isolierten Mitte trägt jeder Kondensator per Influenz <strong>dieselbe Ladung $Q$</strong>, während sich die Spannung aufteilt! Kürzt man $Q$ heraus, entstehen die Kehrwerte!'
      },
      {
        label: '3 · Spannungs-Falle in Reihe',
        latex: String.raw`\frac{1}{C_{\text{Reihe}}} = \frac{1}{C_1} + \frac{1}{C_2} \;\Longrightarrow\; C_{\text{Reihe}} = \frac{C_1 \cdot C_2}{C_1 + C_2} \qquad\text{und}\qquad \frac{U_1}{U_2} = \frac{C_2}{C_1}`,
        caption: '<strong>Achtung Spannungsaufteilung!</strong> Weil $U = \\frac{Q}{C}$ gilt, fällt am <strong>KLEINEREN Kondensator die GRÖSSERE Spannung</strong> ab (umgekehrt proportional zu $C$!) — und $C_{\\text{ges}}$ ist immer kleiner als der kleinste Einzelkondensator!'
      },
      {
        label: '4 · Direkter Vergleich: C vs. R!',
        latex: String.raw`\color{#34d399}{C_{\parallel} = C_1 + C_2 \;,\;\; \frac{1}{C_{\text{Reihe}}} = \frac{1}{C_1} + \frac{1}{C_2}} \qquad \text{vs.} \qquad \color{#a78bfa}{R_{\text{Reihe}} = R_1 + R_2 \;,\;\; \frac{1}{R_{\parallel}} = \frac{1}{R_1} + \frac{1}{R_2}}`,
        isResult: true,
        caption: '<strong>Nie wieder verwechseln:</strong> Kondensator-Kapazitäten addieren sich <strong>PARALLEL</strong> (größere Fläche $A$), Widerstände addieren sich <strong>IN REIHE</strong> (längerer Draht)!'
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
        latex: String.raw`\color{#38bdf8}{e \cdot U_B} \;=\; \color{#fbbf24}{\frac{1}{2} \cdot m \cdot v_0^2} \quad \Longrightarrow \quad \color{#34d399}{v_0 = \sqrt{\frac{2 \cdot e \cdot U_B}{m}}}`,
        caption: '<strong>Stufe 1 (Elektronenkanone):</strong> Die gesamte elektrische Energie $e \\cdot U_B$ wird zu Bewegungsenergie $\\frac{1}{2} m v_0^2$. Damit kennen wir das Eintrittstempo $v_0$!'
      },
      {
        label: '2 · x und y trennen',
        latex: String.raw`\color{#38bdf8}{t = \frac{x}{v_0}} \qquad \text{und} \qquad \color{#a78bfa}{y = \frac{1}{2} \cdot a \cdot t^2 \quad \text{mit} \quad a = \frac{e \cdot U}{m \cdot d}}`,
        caption: '<strong>Stufe 2 (Waagerechter Wurf):</strong> Waagerecht ($x$) konstantes Tempo ($x = v_0 t$), senkrecht ($y$) konstante elektrische Beschleunigung $a = \\frac{F_{\\text{el}}}{m} = \\frac{e \\cdot U}{m \\cdot d}$.'
      },
      {
        label: '3 · Einsetzen & Kürzen!',
        latex: String.raw`y(x) \;=\; \frac{1}{2} \cdot \frac{\color{#fb7185}{\cancel{e}} \cdot U}{\color{#fb7185}{\cancel{m}} \cdot d} \cdot \frac{x^2}{\;\dfrac{2 \cdot \color{#fb7185}{\cancel{e}} \cdot U_B}{\color{#fb7185}{\cancel{m}}}\;}`,
        caption: '<strong>Wow-Moment!</strong> Setzen wir $t = \\frac{x}{v_0}$ und $v_0^2 = \\frac{2 e U_B}{m}$ in $y$ ein, kürzen sich sowohl die Ladung $\\color{#e11d48}{e}$ als auch die Masse $\\color{#e11d48}{m}$ komplett heraus!'
      },
      {
        label: '4 · Parabelbahn fertig!',
        latex: String.raw`y(x) \;=\; \frac{U}{4 \cdot d \cdot U_B} \cdot x^2`,
        isResult: true,
        caption: '<strong>Fertig!</strong> Wegen $y \\propto x^2$ ist die Bahn eine echte <strong>Parabel</strong>. Größeres $U$ lenkt stärker ab; größeres $U_B$ macht den Strahl schneller und „steifer“ (flachere Parabel)!'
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
        latex: String.raw`\color{#a78bfa}{F_L = q \cdot v \cdot B} \;=\; \color{#fbbf24}{F_R = \frac{m \cdot v^2}{r}}`,
        caption: '<strong>Warum ein Kreis?</strong> Die Lorentzkraft $F_L$ steht IMMER im $90^\\circ$-Winkel zur Flugrichtung $v$. Sie ändert nicht das Tempo, sondern zwingt das Teilchen als Radialkraft $F_R$ auf einen Kreis!'
      },
      {
        label: '2 · Ein v kürzt sich!',
        latex: String.raw`q \cdot \color{#fb7185}{\cancel{v}} \cdot B \;=\; \frac{m \cdot v^{\color{#fb7185}{\cancel{2}}}}{r} \quad \Longrightarrow \quad \color{#34d399}{r = \frac{m \cdot v}{q \cdot B}}`,
        isResult: true,
        caption: '<strong>Die Massenspektrometer-Formel!</strong> Sofort ablesbar: Schwereres Isotop ($m\\uparrow$) oder schnelleres Ion ($v\\uparrow$) ⇒ <strong>größerer Radius $r$</strong>. Stärkeres $B$ im Nenner ⇒ <strong>engerer Kreis</strong>!'
      },
      {
        label: '3 · Kanonen-Tempo einsetzen',
        latex: String.raw`r^2 \;=\; \frac{m^{\color{#fb7185}{\cancel{2}}}}{e^{\color{#fb7185}{\cancel{2}}} \cdot B^2} \cdot \color{#38bdf8}{\frac{2 \cdot \color{#fb7185}{\cancel{e}} \cdot U_B}{\color{#fb7185}{\cancel{m}}}} \;=\; \frac{2 \cdot m \cdot U_B}{e \cdot B^2}`,
        caption: '<strong>Für das Fadenstrahlrohr:</strong> Quadriere $r = \\frac{mv}{eB}$ und setze $v^2 = \\frac{2eU_B}{m}$ aus der Elektronenkanone ein — ein $e$ und ein $m$ kürzen sich sauber weg!'
      },
      {
        label: '4 · Spezifische Ladung e/m',
        latex: String.raw`\frac{e}{m} \;=\; \frac{2 \cdot U_B}{r^2 \cdot B^2} \qquad \Longleftrightarrow \qquad m_e \;=\; \frac{e \cdot B^2 \cdot r^2}{2 \cdot U_B}`,
        isResult: true,
        caption: '<strong>Genial!</strong> Mit nur drei messbaren Laborgrößen ($U_B$, $B$ und leuchtender Kreisradius $r$) wiegst du ein einzelnes Elektron auf $10^{-31}\\,\\text{kg}$ genau!'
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
        latex: String.raw`\color{#38bdf8}{\Phi(t)} \;=\; \color{#fbbf24}{B \cdot A} \cdot \color{#a78bfa}{\cos(\omega \cdot t)}`,
        caption: '<strong>Drehung im Magnetfeld:</strong> Während die Spule mit Winkelgeschwindigkeit $\\omega$ rotiert, ändert sich der Winkel $\\varphi = \\omega t$. Bei $\\varphi = 0^\\circ$ (senkrecht zum Feld) ist $\\cos(0^\\circ)=1$ ⇒ maximaler Fluss!'
      },
      {
        label: '2 · Faradaysches Gesetz',
        latex: String.raw`U_{\text{ind}}(t) \;=\; -N \cdot \color{#38bdf8}{\frac{\mathrm{d}\Phi}{\mathrm{d}t}} \;=\; -N \cdot \frac{\mathrm{d}}{\mathrm{d}t}\Bigl[B \cdot A \cdot \cos(\omega \cdot t)\Bigr]`,
        caption: '<strong>Induktion = Änderungsrate!</strong> Nicht der Fluss selbst, sondern seine zeitliche Ableitung $\\frac{\\mathrm{d}\\Phi}{\\mathrm{d}t}$ erzeugt Spannung. Das Minuszeichen ist die Lenzsche Regel.'
      },
      {
        label: '3 · Kettenregel & Vorzeichen',
        latex: String.raw`U_{\text{ind}}(t) \;=\; \color{#fb7185}{\cancel{-}}\, N \cdot B \cdot A \cdot \Bigl(\color{#fb7185}{\cancel{-}}\, \color{#34d399}{\omega} \cdot \sin(\omega \cdot t)\Bigr)`,
        caption: '<strong>Ableitung von $\\cos(\\omega t)$:</strong> Ergibt $-\\omega \\cdot \\sin(\\omega t)$. Die Winkelgeschwindigkeit $\\color{#059669}{\\omega}$ springt nach außen — und <strong>Minus mal Minus wird Plus</strong>!'
      },
      {
        label: '4 · Generator-Gleichung!',
        latex: String.raw`U_{\text{ind}}(t) \;=\; \underbrace{\color{#fbbf24}{N \cdot \omega \cdot A \cdot B}}_{U_{\max}} \cdot \color{#34d399}{\sin(\omega \cdot t)}`,
        isResult: true,
        caption: '<strong>Zwei riesige System-Folgen:</strong> 1) $\\Phi$ ist Kosinus, $U_{\\text{ind}}$ ist Sinus ⇒ <strong>$U_{\\text{ind}}$ ist maximal, wenn $\\Phi = 0$ ist!</strong> 2) Doppelte Drehzahl $\\omega$ verdoppelt Frequenz UND Scheitelspannung $U_{\\max}$!'
      }
    ]
  },
  {
    id: 'cinema-lc',
    chapterId: 'sec-q2-lc',
    kicker: '🎬 Formel-Kino 6 · Q2 Elektromagnetischer Schwingkreis',
    title: 'Wie aus Spule & Kondensator die Thomsonsche Schwingungsgleichung entsteht',
    transferHint: 'Passt für: S-Bahn-Sensortaster (Abi B), Radio-Empfänger, Metalldetektor (Verstimmung) & Ampelschleife.',
    beats: [
      {
        label: '1 · Zwei Gegenspieler',
        latex: String.raw`\color{#a78bfa}{X_L = 2\pi \cdot f \cdot L} \qquad \text{vs.} \qquad \color{#38bdf8}{X_C = \frac{1}{2\pi \cdot f \cdot C}}`,
        caption: '<strong>Gegensätzliches Verhalten bei Wechselstrom:</strong> Die Spule sperrt HOHE Frequenzen ($X_L \\uparrow$), der Kondensator sperrt NIEDRIGE Frequenzen ($X_C \\downarrow$).'
      },
      {
        label: '2 · Resonanz-Schnittpunkt',
        latex: String.raw`\color{#a78bfa}{2\pi \cdot f_0 \cdot L} \;=\; \color{#38bdf8}{\frac{1}{2\pi \cdot f_0 \cdot C}}`,
        caption: '<strong>Genau bei der Eigenfrequenz $f_0$</strong> sind beide Blindwiderstände gleich groß ($X_L = X_C$) und heben sich gegenphasig auf — der Strom wird maximal!'
      },
      {
        label: '3 · Nach f₀² umstellen',
        latex: String.raw`\left(2\pi \cdot f_0\right)^2 \;=\; \frac{1}{L \cdot C} \qquad \Longrightarrow \qquad f_0^2 \;=\; \frac{1}{4\pi^2 \cdot L \cdot C}`,
        caption: '<strong>Über Kreuz umstellen:</strong> $2\\pi f_0$ wandert nach links (wird zum Quadrat), und $L$ wandert in den Nenner nach rechts.'
      },
      {
        label: '4 · Thomsonsche Gleichung!',
        latex: String.raw`f_0 \;=\; \frac{1}{2\pi \cdot \sqrt{L \cdot C}} \qquad \Longleftrightarrow \qquad T \;=\; 2\pi \cdot \sqrt{L \cdot C}`,
        isResult: true,
        caption: '<strong>Wurzel ziehen — fertig!</strong> Direkt ablesbar für jedes Gerät: Finger am S-Bahn-Taster ⇒ $C\\uparrow$ im Nenner ⇒ <strong>$f_0$ sinkt</strong>! Metallstück senkt $L$ ⇒ <strong>$f_0$ steigt</strong>!'
      }
    ]
  },
  {
    id: 'cinema-waves',
    chapterId: 'sec-q3-waves',
    kicker: '🎬 Formel-Kino 7 · Q3 Mechanische Wellen & Brechung',
    title: 'Wie aus einer einfachen Schwingung die Wellengleichung y(x,t) & das Brechungsgesetz entstehen',
    transferHint: 'Passt für: Schall-, Wasser-, Seil- und Erdbebenwellen, Brechung an Grenzflächen & Totalreflexion (Glasfaser).',
    beats: [
      {
        label: '1 · Ein einzelner Oszillator',
        latex: String.raw`\color{#38bdf8}{y(t) = y_{\max} \cdot \sin(\omega \cdot t)} \qquad \text{und} \qquad \color{#fbbf24}{v = \lambda \cdot f}`,
        caption: '<strong>Start am Erreger ($x = 0$):</strong> Der erste Punkt schwingt harmonisch auf und ab. Die Welle breitet sich mit Geschwindigkeit $v = \\lambda \\cdot f$ nach rechts aus.'
      },
      {
        label: '2 · La-Ola-Verzögerung',
        latex: String.raw`y(x,t) \;=\; y_{\max} \cdot \sin\!\left(\omega \cdot \Bigl(t \;-\; \color{#a78bfa}{\frac{x}{v}}\Bigr)\right)`,
        caption: '<strong>Warum das Minus?</strong> Bis die Welle den Ort $x$ erreicht, vergeht die Laufzeit $\\Delta t = \\frac{x}{v}$! Deshalb schwingt ein weiter rechts liegender Punkt zeitlich verzögert.'
      },
      {
        label: '3 · ω & v einsetzen → f kürzt sich!',
        latex: String.raw`\omega \cdot \frac{x}{v} \;=\; \frac{2\pi \cdot \color{#fb7185}{\cancel{f}} \cdot x}{\lambda \cdot \color{#fb7185}{\cancel{f}}} \;=\; 2\pi \cdot \frac{x}{\lambda}`,
        caption: '<strong>Sauberes Kürzen!</strong> Setzen wir $\\omega = 2\\pi f$ und $v = \\lambda f$ ein, kürzt sich die Frequenz $f$ direkt heraus — übrig bleibt der räumliche Phasenanteil $2\\pi \\frac{x}{\\lambda}$!'
      },
      {
        label: '4 · Wellengleichung & Brechung!',
        latex: String.raw`y(x,t) = y_{\max}\cdot\sin\!\left(2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right) \qquad\cdot\qquad \frac{\sin\alpha}{\sin\beta} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2}`,
        isResult: true,
        caption: '<strong>Fertig!</strong> Und beim Medienwechsel (Brechung) bleibt $f$ konstant — also kürzt sich $f$ auch in $\\frac{v_1}{v_2} = \\frac{\\lambda_1 \\cdot f}{\\lambda_2 \\cdot f}$ heraus!'
      }
    ]
  },
  {
    id: 'cinema-light',
    chapterId: 'sec-q3-light',
    kicker: '🎬 Formel-Kino 8 · Q3 Doppelspalt & Optisches Gitter',
    title: 'Wie am Doppelspalt & Gitter aus dem Gangunterschied Δs alle Maxima, Minima & CD-Spurabstände folgen',
    transferHint: 'Passt für: Young-Doppelspalt (Maxima & Minima), Kleinwinkelnäherung, Optisches Gitter & CD/DVD/Blu-ray.',
    beats: [
      {
        label: '1 · Gangunterschied Δs am Doppelspalt',
        latex: String.raw`\color{#fbbf24}{\Delta s = d \cdot \sin(\alpha)} \qquad \Longrightarrow \qquad \begin{cases} \color{#34d399}{\Delta s = n \cdot \lambda} & \text{(Maximum)} \\ \color{#fb7185}{\Delta s = \bigl(n + \tfrac{1}{2}\bigr)\lambda} & \text{(Minimum)} \end{cases}`,
        caption: '<strong>Der Kern von Doppelspalt &amp; Gitter:</strong> Der untere Strahl läuft um $\\Delta s = d\\sin\\alpha$ weiter. Passt da eine ganze Zahl von Wellenlängen rein $\\Rightarrow$ <strong>helles Maximum</strong>; eine halbzahlige ($\\frac{1}{2}\\lambda, \\frac{3}{2}\\lambda$) $\\Rightarrow$ <strong>dunkles Minimum</strong>!'
      },
      {
        label: '2 · Exakte Gleichung (Doppelspalt & Gitter)',
        latex: String.raw`\sin(\alpha_n) \;=\; \frac{n \cdot \lambda}{d} \qquad \text{mit} \qquad \tan(\alpha_n) \;=\; \frac{a_n}{e}`,
        caption: '<strong>Winkel aus dem Schirmbild:</strong> Misst du Abstand $a_n$ vom $0.$ Maximum sowie Schirmabstand $e$, liefert $\\alpha_n = \\arctan\\!\\left(\\frac{a_n}{e}\\right)$ den genauen Winkel — gilt exakt für <strong>Doppelspalt UND Gitter</strong>!'
      },
      {
        label: '3 · Kleinwinkelnäherung am Doppelspalt',
        latex: String.raw`\alpha < 10^\circ:\; \sin(\alpha) \approx \tan(\alpha) \;\Longrightarrow\; \frac{n\cdot\lambda}{d} \approx \frac{a_n}{e} \;\Longrightarrow\; \color{#38bdf8}{a_n \approx \frac{n \cdot \lambda \cdot e}{d}}`,
        caption: '<strong>Doppelspalt-Spezialtrick:</strong> Beim Doppelspalt ist $d$ oft größer ($\\sim 50\\,\\mu\\text{m}$) $\\Rightarrow$ Winkel sind klein! Dann liegen alle Maxima fast <strong>äquidistant</strong> mit Abstand $\\Delta a = \\frac{\\lambda \\cdot e}{d}$ — doppeltes $d$ halbiert den Streifenabstand!'
      },
      {
        label: '4 · Nach λ umstellen (Laser vermessen)',
        latex: String.raw`\lambda \;=\; \frac{d \cdot \sin(\alpha)}{n} \qquad \Bigl(\text{bzw. kleinwinklig: }\; \lambda \approx \frac{a_n \cdot d}{n \cdot e}\Bigr)`,
        caption: '<strong>Lichtfarbe bestimmen:</strong> Kennst du den Spaltabstand $d$ (z. B. $570$ Spalte/mm $\\Rightarrow d = \\frac{1}{570}\\,\\text{mm}$), liefert diese Formel direkt die Wellenlänge $\\lambda$!'
      },
      {
        label: '5 · Nach d umstellen (CD-Falle!)',
        latex: String.raw`d \;=\; \frac{n \cdot \lambda}{\sin(\alpha)} \qquad \Bigl(\text{GETEILT durch }\sin\alpha\text{, nicht mal!}\Bigr)`,
        isResult: true,
        caption: '<strong>Klausur-Falle entschärft!</strong> Beim Auflösen nach $d$ wandert $\\sin\\alpha$ in den <strong>Nenner</strong> — und bei großen Winkeln (CD: $25{,}54^\\circ$) immer die exakte $\\sin$/$\\tan$-Formel nutzen ($d \\approx 1{,}51\\,\\mu\\text{m}$), nie die Kleinwinkelnäherung!'
      }
    ]
  }
];
