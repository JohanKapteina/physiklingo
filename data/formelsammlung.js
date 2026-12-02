window.PHYSIK_FORMULAS = [
  {
    title: '🌌 Naturkonstanten (Q1 & Q2)',
    items: [
      { name: 'Gravitationskonstante', latex: String.raw`G = 6{,}674 \cdot 10^{-11}\,\frac{\text{m}^3}{\text{kg}\cdot\text{s}^2}`, when: 'Planeten, Satelliten, Kepler, Hubarbeit, PLATO', tags: 'gravitation planet kepler stern masse' },
      { name: 'Elementarladung & Elektronenmasse', latex: String.raw`e = 1{,}602 \cdot 10^{-19}\,\text{C} \quad\cdot\quad m_e = 9{,}109 \cdot 10^{-31}\,\text{kg}`, when: 'Elektronenkanone, Fadenstrahlrohr, Massenspektrometer', tags: 'elektron ion ladung masse' },
      { name: 'Elektrische Feldkonstante', latex: String.raw`\varepsilon_0 = 8{,}854 \cdot 10^{-12}\,\frac{\text{F}}{\text{m}}`, when: 'Plattenkondensator-Kapazität (Luft $\\varepsilon_r \\approx 1$, Wasser/Finger $\\varepsilon_r \\approx 80$)', tags: 'kondensator dielektrikum finger wasser' },
      { name: 'Magnetische Feldkonstante', latex: String.raw`\mu_0 = 4\pi \cdot 10^{-7}\,\frac{\text{N}}{\text{A}^2} \approx 1{,}257 \cdot 10^{-6}\,\frac{\text{V}\cdot\text{s}}{\text{A}\cdot\text{m}}`, when: 'Magnetfeld einer Spule/Leiter, Induktivität $L$', tags: 'spule magnetfeld induktivität leiter' },
      { name: 'Lichtgeschwindigkeit & Erdbeschleunigung', latex: String.raw`c = 3{,}00 \cdot 10^8\,\frac{\text{m}}{\text{s}} \quad\cdot\quad g = 9{,}81\,\frac{\text{m}}{\text{s}^2}`, when: 'Relativitäts-Check ($v < 0{,}1\\,c$?), Fadenpendel, Erde ($r_E = 6371\\,\\text{km}$)', tags: 'relativität erde pendel' }
    ]
  },
  {
    title: '🟢 Q1 · Gravitation & Elektrisches Feld',
    items: [
      { name: 'Gravitations- & Radialkraft', latex: String.raw`F_G = G\cdot\frac{M\cdot m}{r^2} = m\cdot\frac{v^2}{r} \;\Longrightarrow\; v = \sqrt{\frac{G\cdot M}{r}}`, when: 'Sobald ein Körper auf einer Kreisbahn um einen Stern/Planeten fliegt', tags: 'kreisbahn satellit planet kepler geschwindigkeit' },
      { name: '3. Keplersches Gesetz', latex: String.raw`\frac{T_1^2}{a_1^3} = \frac{T_2^2}{a_2^3} = \frac{4\pi^2}{G \cdot M}`, when: 'Umlaufzeit $T$ und Bahngröße $a$ verknüpfen ODER Sternmasse $M$ bestimmen!', tags: 'kepler komet halley exoplanet umlaufzeit sternmasse' },
      { name: 'Hubarbeit im Radialfeld', latex: String.raw`\Delta W = G \cdot M \cdot m \cdot \left(\frac{1}{r_A} - \frac{1}{r_E}\right)`, when: 'Rakete/Satellit weit weg von der Erde heben (wo $g$ nicht mehr konstant $9{,}81$ ist!)', tags: 'hubarbeit mars mond rakete energie' },
      { name: 'Transitmethode (Exoplaneten)', latex: String.raw`\frac{\Delta S}{S_0} = \frac{r_{\text{Planet}}^2}{r_{\text{Stern}}^2}`, when: 'Helligkeitsabfall beim Vorbeiziehen eines Planeten vor seinem Stern', tags: 'transit exoplanet kepler-90 helligkeit radius' },
      { name: 'Plattenkondensator (E & C)', latex: String.raw`E = \frac{U}{d} \qquad\cdot\qquad C = \frac{Q}{U} = \varepsilon_0 \cdot \varepsilon_r \cdot \frac{A}{d}`, when: 'Homogenes E-Feld, Gewitter-Durchschlag, S-Bahn-Taster (Finger $\\Rightarrow \\varepsilon_r\\uparrow \\Rightarrow C\\uparrow$)', tags: 'kondensator feldstärke kapazität gewitter blitz finger' },
      { name: 'Kondensator-Energie & Schaltungen', latex: String.raw`W = \frac{1}{2} C U^2 \quad\cdot\quad C_{\parallel} = C_1 + C_2 \quad\cdot\quad \frac{1}{C_{\text{Reihe}}} = \frac{1}{C_1} + \frac{1}{C_2}`, when: 'Gespeicherte Energie oder mehrere Kondensatoren kombinieren', tags: 'energie parallel reihe schaltung' },
      { name: 'RC-Entladung & Linearisierung', latex: String.raw`U(t) = U_0 \cdot e^{-\frac{t}{R \cdot C}} \quad\Longleftrightarrow\quad \ln\!\bigl(U(t)\bigr) = \ln(U_0) - \frac{1}{R \cdot C}\cdot t`, when: 'Entladekurve, Zeitkonstante $\\tau = R\\cdot C$ (37 %), oder Steigung $m = -\\frac{1}{R\\cdot C}$ auswerten!', tags: 'entladung tau linearisierung steigung logarithmieren' }
    ]
  },
  {
    title: '🟣 Q1 · Magnetfeld & Teilchen in Feldern',
    items: [
      { name: 'Magnetfeld (Spule & gerader Leiter)', latex: String.raw`B_{\text{Spule}} = \mu_0 \cdot \mu_r \cdot \frac{I \cdot N}{l} \qquad\cdot\qquad B_{\text{Leiter}} = \mu_0 \cdot \mu_r \cdot \frac{I}{2\pi \cdot r}`, when: 'Magnetfeldstärke in langer Spule oder neben Stromkabel berechnen', tags: 'spule leiter magnetfeld strom' },
      { name: 'Lorentzkraft', latex: String.raw`F_L = q \cdot v \cdot B \qquad\text{bzw.}\qquad F_L = I \cdot l \cdot B`, when: 'Bewegte Ladung oder stromdurchflossener Leiter (Leiterschaukel) senkrecht zum B-Feld', tags: 'lorentzkraft leiterschaukel parallele leiter handregel' },
      { name: 'Elektronenkanone', latex: String.raw`v_0 = \sqrt{\frac{2 \cdot q \cdot U_B}{m}}`, when: 'Startgeschwindigkeit eines Teilchens nach Beschleunigungsspannung $U_B$', tags: 'kanone beschleunigung geschwindigkeit energie' },
      { name: 'Parabelbahn im Quer-E-Feld', latex: String.raw`y(x) = \frac{U}{4 \cdot d \cdot U_B} \cdot x^2 \qquad\text{bzw.}\qquad y = \frac{q \cdot E}{2 \cdot m} \cdot t^2`, when: 'Ablenkung im Plattenkondensator (Braunsche Röhre, Massenspektrometer-Eingang)', tags: 'parabel ablenkung querfeld kondensator spektrometer' },
      { name: 'Kreisbahn im B-Feld & Fadenstrahlrohr', latex: String.raw`r = \frac{m \cdot v}{q \cdot B} \qquad\cdot\qquad \frac{e}{m} = \frac{2 \cdot U_B}{r^2 \cdot B^2}`, when: 'Isotope trennen (Argon-38/40), Zyklotron, Elektronenmasse $m_e$ bestimmen', tags: 'kreisbahn radius fadenstrahlrohr massenspektrometer argon zyklotron' },
      { name: 'Wien-Filter & Hall-Effekt', latex: String.raw`v = \frac{E}{B} \qquad\cdot\qquad U_H = v \cdot B \cdot h`, when: 'Gekreuzte E- & B-Felder im Kräftegleichgewicht $F_E = F_L$ (geradliniger Flug)', tags: 'wien filter hall geschwindigkeitsfilter' }
    ]
  },
  {
    title: '🔵 Q2 · Induktion, Generator & Transformator',
    items: [
      { name: 'Magnetischer Fluss & Induktionsgesetz', latex: String.raw`\Phi = B \cdot A \cdot \cos(\varphi) \qquad\cdot\qquad U_{\text{ind}} = -N \cdot \frac{\mathrm{d}\Phi}{\mathrm{d}t}`, when: 'Immer wenn sich $B$, $A$ oder Winkel $\\varphi$ zeitlich ändert! ($B \\perp$ Fläche $\\Rightarrow \\varphi = 0^\\circ$)', tags: 'fluss faraday induktion lenz winkel' },
      { name: 'Generator (rotierende Spule)', latex: String.raw`U_{\text{ind}}(t) = N \cdot \omega \cdot A \cdot B \cdot \sin(\omega t)`, when: 'Spule dreht sich im Magnetfeld ($U_{\\max}$ maximal bei $\\Phi = 0$; doppeltes $\\omega \\Rightarrow$ doppeltes $U_{\\max}$!)', tags: 'generator wechselspannung dynamo scheitelspannung' },
      { name: 'Induktionsspule in Feldspule', latex: String.raw`\left|U_{\text{ind}}\right| = \frac{\mu_0 \cdot N_1 \cdot N_2 \cdot A_2 \cdot \Delta I_1}{l_1 \cdot \Delta t}`, when: 'Strom $I_1$ in äußerer Feldspule ändert sich linear und induziert Spannung in innerer Spule', tags: 'feldspule induktionsspule stromänderung' },
      { name: 'Selbstinduktion & Induktivität L', latex: String.raw`L = \mu_0 \cdot \mu_r \cdot \frac{N^2 \cdot A}{l} \qquad\cdot\qquad U_{\text{ind}} = -L \cdot \frac{\Delta I}{\Delta t}`, when: 'Spuleneigenschaft $L$ berechnen oder Ausschalt-Spannungsspitze erklären', tags: 'induktivität henry selbstinduktion spule' },
      { name: 'Idealer Transformator (nur AC!)', latex: String.raw`\frac{U_p}{U_s} = \frac{N_p}{N_s} = \frac{I_s}{I_p}`, when: 'Wechselspannung hoch-/runtertransformieren (Energie $P_p = P_s$ bleibt!)', tags: 'transformator trafo windungen wechselstrom' },
      { name: 'Reale Spule im Wechselstromkreis', latex: String.raw`Z = \sqrt{R^2 + X_L^2} \qquad\text{mit}\qquad X_L = 2\pi \cdot f \cdot L`, when: 'Spule hat sowohl Drahtwiderstand $R$ (DC) als auch induktiven Widerstand $X_L$ (AC)', tags: 'scheinwiderstand reale spule pythagoras wechselstrom' }
    ]
  },
  {
    title: '🟠 Q2 · Schwingungen, Schwingkreis & Auswertung',
    items: [
      { name: 'Faden- & Federpendel', latex: String.raw`T_{\text{Faden}} = 2\pi \cdot \sqrt{\frac{l}{g}} \qquad\cdot\qquad T_{\text{Feder}} = 2\pi \cdot \sqrt{\frac{m}{k}}`, when: 'Mechanische Periodendauer (Fadenpendel unabhängig von $m$!; Taschenrechner auf RAD bei $\\sin(\\omega t)$!)', tags: 'pendel faden feder periode schwingung rad' },
      { name: 'Thomsonsche Schwingungsgleichung', latex: String.raw`T = 2\pi \cdot \sqrt{L \cdot C} \qquad\cdot\qquad f_0 = \frac{1}{2\pi \cdot \sqrt{L \cdot C}}`, when: 'Eigenfrequenz jedes LC-Schwingkreises (S-Bahn-Taster, Metalldetektor, Ampelschleife!)', tags: 'thomson schwingkreis resonanz eigenfrequenz sbahn' },
      { name: 'Blindwiderstände (Resonanz-Herleitung)', latex: String.raw`X_L = 2\pi \cdot f \cdot L \qquad\cdot\qquad X_C = \frac{1}{2\pi \cdot f \cdot C}`, when: 'Herleitung der Thomsonschen Gleichung über $X_L = X_C$!', tags: 'herleitung blindwiderstand resonanz' },
      { name: 'Schwingkreis-Energie & Dämpfung', latex: String.raw`\frac{1}{2} C U_{\max}^2 = \frac{1}{2} L I_{\max}^2 \qquad\cdot\qquad \delta = \frac{R}{2 \cdot L}`, when: 'Maximalstrom $I_{\\max}$ aus $U_{\\max}$ berechnen ODER gedämpfte Schwingung $U(t) = U_0 \\cos(\\omega t) e^{-\\delta t}$', tags: 'energie maximalstrom dämpfung kriechfall schwingfall' },
      { name: 'Linearisierungs-Rezepte', latex: String.raw`T^2 = 4\pi^2 L \cdot C \quad\cdot\quad \frac{1}{f^2} = \frac{4\pi^2}{D} \cdot m \quad\cdot\quad \ln(U) = \ln(U_0) - \frac{1}{R C}\,t`, when: 'Messreihe in eine Gerade verwandeln, um $L$, $D$, $C$ oder $g$ aus der Steigung zu bestimmen!', tags: 'linearisierung gerade steigung auswertung grafik' }
    ]
  },
  {
    title: '🌹 Q3 · Wellen, Optik & Interferenz',
    items: [
      { name: 'Wellengleichung & Ausbreitung', latex: String.raw`v = \lambda \cdot f \qquad\cdot\qquad y(x,t) = y_{\max} \cdot \sin\!\left(2\pi\left(\frac{t}{T} - \frac{x}{\lambda}\right)\right)`, when: 'Fortschreitende harmonische Welle (Energie wandert ohne Materietransport; $y$-$x$- vs. $y$-$t$-Diagramm)', tags: 'welle wellengleichung frequenz wellenlänge ausbreitung' },
      { name: 'Brechungsgesetz & Totalreflexion', latex: String.raw`\frac{\sin(\alpha)}{\sin(\beta)} = \frac{v_1}{v_2} = \frac{\lambda_1}{\lambda_2} \qquad\cdot\qquad \sin(\alpha_g) = \frac{v_1}{v_2}`, when: 'Medienwechsel ($f$ bleibt konstant! Schall im dichteren Medium schneller, Licht langsamer!)', tags: 'brechung snellius totalreflexion glasfaser schall licht' },
      { name: 'Schwebung & Dopplereffekt', latex: String.raw`f_{\text{Schweb}} = \left|f_1 - f_2\right| \qquad\cdot\qquad f_B = \frac{f_0}{1 \pm \frac{v_Q}{v}}`, when: 'Zwei ähnliche Frequenzen oder bewegte Quelle (Minus im Nenner bei Annäherung $\\Rightarrow f_B$ höher!)', tags: 'schwebung doppler sirene krankenwagen ultraschall' },
      { name: 'Stehende Welle & EM-Wellen', latex: String.raw`\Delta x = \frac{\lambda}{2} \;\Longrightarrow\; \lambda = 2\cdot\Delta x \qquad\cdot\qquad c = \lambda \cdot f`, when: 'Abstand zweier Maxima/Knoten vor Metallplatte (Mikrowellen, Bluetooth/WLAN, Hertzscher Dipol)', tags: 'stehende welle metallplatte mikrowelle bluetooth dipol' },
      { name: 'Interferenz (Konstruktiv / Destruktiv)', latex: String.raw`\text{Max: }\Delta s = n\cdot\lambda \qquad\cdot\qquad \text{Min: }\Delta s = \left(n + \frac{1}{2}\right)\lambda`, when: 'Phasendifferenz $\\Delta\\varphi = \\frac{2\\pi}{\\lambda}\\Delta s$: ganze Vielfache verstärken, halbzahlige löschen aus!', tags: 'interferenz konstruktiv destruktiv gangunterschied phase' },
      { name: 'Doppelspalt & Optisches Gitter', latex: String.raw`\sin(\alpha) = \frac{n \cdot \lambda}{d} \qquad\cdot\qquad \tan(\alpha) = \frac{a}{e} \qquad\cdot\qquad d = \frac{n \cdot \lambda}{\sin(\alpha)}`, when: 'Wellenlänge $\\lambda$ oder CD-/DVD-Gitterkonstante $d$ bestimmen (GETEILT durch $\\sin\\alpha$, nicht mal!)', tags: 'gitter doppelspalt cd spaltabstand beugung spektrum' }
    ]
  }
];
