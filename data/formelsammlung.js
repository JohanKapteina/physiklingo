window.PHYSIK_FORMULAS = [
  {
    title: '🌌 Wichtige Naturkonstanten (Q1 & Q2)',
    rows: [
      ['Lichtgeschwindigkeit im Vakuum', 'c = 2,998 · 10⁸ m/s ≈ 3,00 · 10⁸ m/s', 'Relativität: Grenze für v'],
      ['Elementarladung', 'e = 1,602 · 10⁻¹⁹ C', '1 eV = 1,602 · 10⁻¹⁹ J'],
      ['Elektronenmasse', 'm<sub>e</sub> = 9,109 · 10⁻³¹ kg', 'e/m<sub>e</sub> = 1,759 · 10¹¹ C/kg'],
      ['Gravitationskonstante', 'G = 6,674 · 10⁻¹¹ m³/(kg·s²)', '1 AE = 1,496 · 10¹¹ m'],
      ['Elektrische Feldkonstante', 'ε₀ = 8,854 · 10⁻¹² F/m (= As/(Vm))', 'Luft: ε<sub>r</sub> ≈ 1 · Wasser: ε<sub>r</sub> ≈ 80'],
      ['Magnetische Feldkonstante', 'μ₀ = 4π · 10⁻⁷ N/A² ≈ 1,257 · 10⁻⁶ Vs/(Am)', 'Luft: μ<sub>r</sub> ≈ 1 · Eisen: μ<sub>r</sub> ≫ 1'],
      ['Erdbeschleunigung / Erde', 'g = 9,81 m/s²', 'r<sub>E</sub> = 6371 km · M<sub>E</sub> = 5,97·10²⁴ kg']
    ]
  },
  {
    title: '🟢 Q1 · Teil 1: Gravitation & Elektrisches Feld',
    rows: [
      ['Gravitationsgesetz & Radialkraft', 'F<sub>G</sub> = G·M·m / r²   ·   F<sub>R</sub> = m·v² / r', 'Kreisbahn: v = √(G·M/r) ~ 1/√r'],
      ['3. Keplersches Gesetz', 'T₁² / a₁³ = T₂² / a₂³ = 4π² / (G·M)', 'Drehimpuls: v₁·r₁ = v₂·r₂'],
      ['Hubarbeit im Radialfeld', 'ΔW = G·M·m · (1/r<sub>A</sub> − 1/r<sub>E</sub>)', 'r<sub>A</sub>: Start · r<sub>E</sub>: Ziel'],
      ['Coulombkraft & Feldstärke', 'F<sub>C</sub> = (q₁·q₂) / (4πε₀·r²)   ·   E = F/q', 'Plattenkondensator: E = U / d'],
      ['Kapazität & Feldenergie', 'C = Q/U = ε₀·ε<sub>r</sub>·A/d   ·   W = ½·C·U²', 'Parallel: C₁+C₂ · Reihe: 1/C₁+1/C₂'],
      ['RC-Entladung & Linearisierung', 'U(t) = U₀·e<sup>−t/(RC)</sup>   ·   τ = R·C', 'ln(U(t)) = ln(U₀) − (1/(RC))·t']
    ]
  },
  {
    title: '🟣 Q1 · Teil 2: Magnetfeld & Teilchen in Feldern',
    rows: [
      ['Magnetfeld (Spule / Leiter)', 'B<sub>Spule</sub> = μ₀·μ<sub>r</sub>·I·N / l   ·   B<sub>Leiter</sub> = μ₀·μ<sub>r</sub>·I / (2πr)', 'Einheit: [B] = Tesla (T)'],
      ['Lorentzkraft', 'F<sub>L</sub> = q·v·B   bzw.   F<sub>L</sub> = I·l·B', 'Linke Hand (−) / Rechte Hand (+)'],
      ['Elektronenkanone & Parabelbahn', 'v₀ = √(2qU<sub>B</sub>/m)   ·   y(x) = (U / (4dU<sub>B</sub>))·x²', 'Im E-Feld: y = q·E·t² / (2m)'],
      ['Fadenstrahlrohr / Massenspektro.', 'r = m·v / (q·B)   ·   e/m = 2U<sub>B</sub> / (r²·B²)', 'm<sub>e</sub> = e·B²·r² / (2U<sub>B</sub>)'],
      ['Wien-Filter & Hall-Effekt', 'Wien: v = E / B   ·   Hall: U<sub>H</sub> = v·B·h', 'Kräftegleichgewicht F<sub>E</sub> = F<sub>L</sub>']
    ]
  },
  {
    title: '🔵 Q2 · Teil 1: Induktion, Generator & Transformator',
    rows: [
      ['Magnetischer Fluss', 'Φ = B · A · cos(φ)', '[Φ] = Wb = T·m² (φ zw. Normale & B)'],
      ['Induktionsgesetz (Faraday)', 'U<sub>ind</sub> = −N · dΦ/dt', 'Minus = Lenzsche Regel'],
      ['Generator (rotierende Spule)', 'U<sub>ind</sub>(t) = N·ω·A·B · sin(ωt)', 'U<sub>max</sub> = N·ω·A·B (maximal bei Φ=0!)'],
      ['Induktionsspule in Feldspule', '|U<sub>ind</sub>| = (μ₀·N₁·N₂·A₂·ΔI₁) / (l₁·Δt)', 'Stromänderung ΔI₁ erzeugt ΔB'],
      ['Selbstinduktion & Induktivität', 'L = μ₀·μ<sub>r</sub>·N²·A / l   ·   U<sub>ind</sub> = −L·ΔI/Δt', '[L] = Henry (H = Vs/A)'],
      ['Idealer Transformator (nur AC!)', 'U<sub>p</sub>/U<sub>s</sub> = N<sub>p</sub>/N<sub>s</sub> = I<sub>s</sub>/I<sub>p</sub>', 'Energieerhaltung: P<sub>p</sub> = P<sub>s</sub>'],
      ['Wechselstromwiderstände', 'X<sub>L</sub> = 2π·f·L   ·   X<sub>C</sub> = 1/(2π·f·C)', 'Reale Spule: Z = √(R² + X<sub>L</sub>²)']
    ]
  },
  {
    title: '🟠 Q2 · Teil 2: Schwingungen, Schwingkreis & Auswertung',
    rows: [
      ['Mechanische Pendel', 'T<sub>Faden</sub> = 2π·√(l/g)   ·   T<sub>Feder</sub> = 2π·√(m/k)', 'Fadenpendel unabhängig von m!'],
      ['Harmonische Schwingung', 'x(t) = x̂·sin(ωt + φ)   ·   ω = 2π·f = 2π/T', 'Taschenrechner auf RAD!'],
      ['Schwingungsenergie & Dämpfung', 'E<sub>ges</sub> = ½k·x̂² = ½m·v<sub>max</sub>²   ·   e<sup>−δt</sup>', 'δ² <, =, > D/m (Schwing-/Grenz-/Kriechfall)'],
      ['Thomsonsche Schwingungsgleichung', 'T = 2π·√(L·C)   ·   f₀ = 1 / (2π·√(L·C))', 'Herleitung über X<sub>L</sub> = X<sub>C</sub>'],
      ['Schwingkreis-Energie & Dämpfung', '½C·U<sub>max</sub>² = ½L·I<sub>max</sub>²   ·   δ = R / (2L)', 'S-Bahn-Taster: Finger → C↑ → f₀↓'],
      ['Linearisierung (Auswertung)', 'T² = 4π²L·C   ·   1/f² = (4π²/D)·m', 'Geradensteigung liefert Konstante!']
    ]
  }
];
