window.PHYSIK_FORMULAS = [
  {
    title: '🌌 Naturkonstanten (Q1 & Q2)',
    items: [
      { name: 'Gravitationskonstante', expr: 'G = 6,674 · 10⁻¹¹ m³/(kg·s²)', when: 'Planeten, Satelliten, Kepler, Hubarbeit, PLATO', tags: 'gravitation planet kepler stern masse' },
      { name: 'Elementarladung & Elektronenmasse', expr: 'e = 1,602 · 10⁻¹⁹ C · m_e = 9,109 · 10⁻³¹ kg', when: 'Elektronenkanone, Fadenstrahlrohr, Massenspektrometer', tags: 'elektron ion ladung masse' },
      { name: 'Elektrische Feldkonstante', expr: 'ε₀ = 8,854 · 10⁻¹² F/m', when: 'Plattenkondensator-Kapazität (Luft ε_r ≈ 1, Wasser/Finger ε_r ≈ 80)', tags: 'kondensator dielektrikum finger wasser' },
      { name: 'Magnetische Feldkonstante', expr: 'μ₀ = 4π · 10⁻⁷ N/A² ≈ 1,257 · 10⁻⁶ Vs/(Am)', when: 'Magnetfeld einer Spule/Leiter, Induktivität L', tags: 'spule magnetfeld induktivität leiter' },
      { name: 'Lichtgeschwindigkeit & Erde', expr: 'c = 3,00 · 10⁸ m/s · g = 9,81 m/s²', when: 'Relativitäts-Check (v < 0,1c?), Fadenpendel, Erde (r = 6371 km)', tags: 'relativität erde pendel' }
    ]
  },
  {
    title: '🟢 Q1 · Gravitation & Elektrisches Feld',
    items: [
      { name: 'Gravitations- & Radialkraft', expr: 'F_G = G·M·m / r² = m·v² / r', when: 'Sobald ein Körper auf einer Kreisbahn um einen Stern/Planeten fliegt (⇒ v = √(GM/r))', tags: 'kreisbahn satellit planet kepler geschwindigkeit' },
      { name: '3. Keplersches Gesetz', expr: 'T₁² / a₁³ = T₂² / a₂³ = 4π² / (G·M)', when: 'Umlaufzeit T und Bahngröße a verknüpfen ODER Sternmasse M bestimmen!', tags: 'kepler komet halley exoplanet umlaufzeit sternmasse' },
      { name: 'Hubarbeit im Radialfeld', expr: 'ΔW = G·M·m · (1/r_A − 1/r_E)', when: 'Rakete/Satellit weit weg von der Erde heben (wo g nicht mehr konstant 9,81 ist!)', tags: 'hubarbeit mars mond rakete energie' },
      { name: 'Transitmethode (Exoplaneten)', expr: 'ΔS / S₀ = r_Planet² / r_Stern²', when: 'Helligkeitsabfall beim Vorbeiziehen eines Planeten vor seinem Stern', tags: 'transit exoplanet kepler-90 helligkeit radius' },
      { name: 'Plattenkondensator (E & C)', expr: 'E = U / d  ·  C = Q / U = ε₀·ε_r·A / d', when: 'Homogenes E-Feld, Gewitter-Durchschlag, S-Bahn-Taster (Finger ⇒ ε_r↑ ⇒ C↑)', tags: 'kondensator feldstärke kapazität gewitter blitz finger' },
      { name: 'Kondensator-Energie & Schaltungen', expr: 'W = ½·C·U²  ·  Parallel: C₁+C₂  ·  Reihe: 1/C₁+1/C₂', when: 'Gespeicherte Energie oder mehrere Kondensatoren kombinieren', tags: 'energie parallel reihe schaltung' },
      { name: 'RC-Entladung & Linearisierung', expr: 'U(t) = U₀·e^(−t/(RC))  ·  ln(U) = ln(U₀) − t/(RC)', when: 'Entladekurve, Zeitkonstante τ = R·C (37%), oder Steigung m = −1/(RC) auswerten!', tags: 'entladung tau linearisierung steigung logarithmieren' }
    ]
  },
  {
    title: '🟣 Q1 · Magnetfeld & Teilchen in Feldern',
    items: [
      { name: 'Magnetfeld (Spule & gerader Leiter)', expr: 'B_Spule = μ₀·μ_r·I·N / l  ·  B_Leiter = μ₀·μ_r·I / (2πr)', when: 'Magnetfeldstärke in langer Spule oder neben Stromkabel berechnen', tags: 'spule leiter magnetfeld strom' },
      { name: 'Lorentzkraft', expr: 'F_L = q·v·B  bzw.  F_L = I·l·B', when: 'Bewegte Ladung oder stromdurchflossener Leiter (Leiterschaukel) senkrecht zum B-Feld', tags: 'lorentzkraft leiterschaukel parallele leiter handregel' },
      { name: 'Elektronenkanone', expr: 'v₀ = √(2 · q · U_B / m)', when: 'Startgeschwindigkeit eines Teilchens nach Beschleunigungsspannung U_B', tags: 'kanone beschleunigung geschwindigkeit energie' },
      { name: 'Parabelbahn im Quer-E-Feld', expr: 'y(x) = (U / (4·d·U_B))·x²  bzw.  y = q·E·t² / (2m)', when: 'Ablenkung im Plattenkondensator (Braunsche Röhre, Massenspektrometer-Eingang)', tags: 'parabel ablenkung querfeld kondensator spektrometer' },
      { name: 'Kreisbahn im B-Feld & Fadenstrahlrohr', expr: 'r = m·v / (q·B)  ·  e/m = 2·U_B / (r²·B²)', when: 'Isotope trennen (Argon-38/40), Zyklotron, Elektronenmasse m_e bestimmen', tags: 'kreisbahn radius fadenstrahlrohr massenspektrometer argon zyklotron' },
      { name: 'Wien-Filter & Hall-Effekt', expr: 'Wien: v = E / B  ·  Hall: U_H = v · B · h', when: 'Gekreuzte E- & B-Felder im Kräftegleichgewicht F_E = F_L (geradliniger Flug)', tags: 'wien filter hall geschwindigkeitsfilter' }
    ]
  },
  {
    title: '🔵 Q2 · Induktion, Generator & Transformator',
    items: [
      { name: 'Magnetischer Fluss & Induktionsgesetz', expr: 'Φ = B·A·cos(φ)  ·  U_ind = −N · dΦ/dt', when: 'Immer wenn sich B, A oder Winkel φ zeitlich ändert! (B ⊥ Fläche ⇒ φ = 0° ⇒ cos = 1)', tags: 'fluss faraday induktion lenz winkel' },
      { name: 'Generator (rotierende Spule)', expr: 'U_ind(t) = N·ω·A·B · sin(ωt)', when: 'Spule dreht sich im Magnetfeld (U_max maximal bei Φ = 0; doppeltes ω ⇒ doppeltes U_max!)', tags: 'generator wechselspannung dynamo scheitelspannung' },
      { name: 'Induktionsspule in Feldspule', expr: '|U_ind| = (μ₀·N₁·N₂·A₂·ΔI₁) / (l₁·Δt)', when: 'Strom I₁ in äußerer Feldspule ändert sich linear und induziert Spannung in innerer Spule', tags: 'feldspule induktionsspule stromänderung' },
      { name: 'Selbstinduktion & Induktivität L', expr: 'L = μ₀·μ_r·N²·A / l  ·  U_ind = −L · ΔI/Δt', when: 'Spuleneigenschaft L berechnen oder Ausschalt-Spannungsspitze erklären', tags: 'induktivität henry selbstinduktion spule' },
      { name: 'Idealer Transformator (nur AC!)', expr: 'U_p / U_s = N_p / N_s = I_s / I_p', when: 'Wechselspannung hoch-/runtertransformieren (Energie P_p = P_s bleibt!)', tags: 'transformator trafo windungen wechselstrom' },
      { name: 'Reale Spule im Wechselstromkreis', expr: 'Z = √(R² + X_L²)  mit  X_L = 2π·f·L', when: 'Spule hat sowohl Drahtwiderstand R (DC) als auch induktiven Widerstand X_L (AC)', tags: 'scheinwiderstand reale spule pythagoras wechselstrom' }
    ]
  },
  {
    title: '🟠 Q2 · Schwingungen, Schwingkreis & Auswertung',
    items: [
      { name: 'Faden- & Federpendel', expr: 'T_Faden = 2π·√(l/g)  ·  T_Feder = 2π·√(m/k)', when: 'Mechanische Periodendauer (Fadenpendel unabhängig von m!; Taschenrechner auf RAD bei sin(ωt)!)', tags: 'pendel faden feder periode schwingung rad' },
      { name: 'Thomsonsche Schwingungsgleichung', expr: 'T = 2π·√(L·C)  ·  f₀ = 1 / (2π·√(L·C))', when: 'Eigenfrequenz jedes LC-Schwingkreises (S-Bahn-Taster, Metalldetektor, Ampelschleife!)', tags: 'thomson schwingkreis resonanz eigenfrequenz sbahn' },
      { name: 'Blindwiderstände (Resonanz-Herleitung)', expr: 'X_L = 2π·f·L  ·  X_C = 1 / (2π·f·C)', when: 'Herleitung der Thomsonschen Gleichung über X_L = X_C!', tags: 'herleitung blindwiderstand resonanz' },
      { name: 'Schwingkreis-Energie & Dämpfung', expr: '½C·U_max² = ½L·I_max²  ·  δ = R/(2L)', when: 'Maximalstrom I_max aus U_max berechnen ODER gedämpfte Schwingung U₀·cos(ωt)·e^(−δt)', tags: 'energie maximalstrom dämpfung kriechfall schwingfall' },
      { name: 'Linearisierungs-Rezepte', expr: 'T² = 4π²L·C  ·  1/f² = (4π²/D)·m  ·  ln(U) = ln(U₀) − t/(RC)', when: 'Messreihe in eine Ursprungsgerade verwandeln, um L, D, C oder g aus der Steigung zu bestimmen!', tags: 'linearisierung gerade steigung auswertung grafik' }
    ]
  }
];
