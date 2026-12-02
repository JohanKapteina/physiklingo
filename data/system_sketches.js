// ==================== VISUAL SYSTEM SKETCHES (12 Q1/Q2 LEKTIONEN) ====================
window.PHYSIK_SKETCHES = {
  // Q1.1: Gravitation & E-Feld
  u1_l1: `<svg viewBox="0 0 460 170" width="460" height="170">
    <rect width="460" height="170" rx="14" fill="#0f172a"/>
    <circle cx="155" cy="85" r="24" fill="#facc15"/>
    <text x="155" y="90" text-anchor="middle" font-size="11" font-weight="bold" fill="#713f12">Stern M</text>
    <ellipse cx="220" cy="85" rx="145" ry="62" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="6 4"/>
    <line x1="75" y1="85" x2="365" y2="85" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="220" y="160" text-anchor="middle" font-size="11" fill="#94a3b8">Große Halbachse a · Perihel (nah &amp; schnell) ↔ Aphel (fern &amp; langsam)</text>
    <circle cx="75" cy="85" r="8" fill="#4ade80"/>
    <line x1="75" y1="77" x2="75" y2="38" stroke="#4ade80" stroke-width="2.5"/>
    <polygon points="75,32 70,42 80,42" fill="#4ade80"/>
    <text x="42" y="54" font-size="11" font-weight="bold" fill="#4ade80">v groß</text>
    <line x1="83" y1="85" x2="124" y2="85" stroke="#f87171" stroke-width="2.5"/>
    <polygon points="129,85 119,80 119,90" fill="#f87171"/>
    <text x="104" y="76" text-anchor="middle" font-size="10" font-weight="bold" fill="#f87171">F_G = F_R</text>
    <circle cx="365" cy="85" r="8" fill="#60a5fa"/>
    <line x1="365" y1="93" x2="365" y2="115" stroke="#60a5fa" stroke-width="2.5"/>
    <polygon points="365,121 360,111 370,111" fill="#60a5fa"/>
    <text x="378" y="112" font-size="11" font-weight="bold" fill="#60a5fa">v klein</text>
    <text x="365" y="68" text-anchor="middle" font-size="10" fill="#cbd5e1">Aphel</text>
    <text x="45" y="102" font-size="10" fill="#cbd5e1">Perihel</text>
  </svg>`,

  u1_l2: `<svg viewBox="0 0 460 170" width="460" height="170">
    <rect width="460" height="170" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="75" y="25" width="14" height="115" rx="4" fill="#ef4444"/>
    <text x="82" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#dc2626">+ Q</text>
    <rect x="265" y="25" width="14" height="115" rx="4" fill="#2563eb"/>
    <text x="272" y="18" text-anchor="middle" font-size="13" font-weight="bold" fill="#1d4ed8">− Q</text>
    <g stroke="#0284c7" stroke-width="2">
      <line x1="92" y1="45" x2="258" y2="45"/><polygon points="262,45 253,40 253,50" fill="#0284c7"/>
      <line x1="92" y1="82" x2="258" y2="82"/><polygon points="262,82 253,77 253,87" fill="#0284c7"/>
      <line x1="92" y1="120" x2="258" y2="120"/><polygon points="262,120 253,115 253,125" fill="#0284c7"/>
    </g>
    <g stroke="#f97316" stroke-width="2" stroke-dasharray="5 4">
      <line x1="138" y1="28" x2="138" y2="138"/>
      <line x1="177" y1="28" x2="177" y2="138"/>
      <line x1="216" y1="28" x2="216" y2="138"/>
    </g>
    <text x="177" y="156" text-anchor="middle" font-size="11" font-weight="bold" fill="#334155">Abstand d · Homogenes E-Feld (blau) ⊥ Äquipotentiallinien (orange)</text>
    <rect x="300" y="30" width="144" height="105" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="312" y="52" font-size="11" font-weight="bold" fill="#0f172a">System-Logik:</text>
    <text x="312" y="72" font-size="10.5" fill="#334155">• Größere Fläche A → C↑</text>
    <text x="312" y="90" font-size="10.5" fill="#334155">• Kleinerer Abstand d → C↑</text>
    <text x="312" y="108" font-size="10.5" fill="#334155">• Dielektrikum (ε_r↑) → C↑</text>
    <text x="312" y="126" font-size="10.5" fill="#0284c7" font-weight="bold">• Feldlinien: + → −</text>
  </svg>`,

  u1_l3: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <line x1="35" y1="130" x2="205" y2="130" stroke="#334155" stroke-width="2"/>
    <line x1="35" y1="22" x2="35" y2="130" stroke="#334155" stroke-width="2"/>
    <path d="M 35 32 Q 78 102, 198 126" fill="none" stroke="#1cb0f6" stroke-width="3"/>
    <line x1="88" y1="93" x2="88" y2="130" stroke="#f97316" stroke-width="1.8" stroke-dasharray="4 3"/>
    <line x1="35" y1="93" x2="88" y2="93" stroke="#f97316" stroke-width="1.8" stroke-dasharray="4 3"/>
    <circle cx="88" cy="93" r="4.5" fill="#f97316"/>
    <text x="12" y="35" font-size="10" font-weight="bold" fill="#334155">U₀</text>
    <text x="6" y="96" font-size="10" font-weight="bold" fill="#ea580c">37%</text>
    <text x="82" y="145" font-size="10" font-weight="bold" fill="#ea580c">τ = R·C</text>
    <text x="120" y="26" font-size="11" font-weight="bold" fill="#0369a1">Entladekurve U(t)</text>
    <text x="228" y="82" text-anchor="middle" font-size="18" font-weight="bold" fill="#64748b">⇒</text>
    <text x="228" y="99" text-anchor="middle" font-size="10" font-weight="bold" fill="#64748b">ln(...)</text>
    <line x1="268" y1="100" x2="438" y2="100" stroke="#334155" stroke-width="2"/>
    <line x1="268" y1="22" x2="268" y2="145" stroke="#334155" stroke-width="2"/>
    <line x1="268" y1="34" x2="428" y2="136" stroke="#16a34a" stroke-width="3"/>
    <text x="355" y="26" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">Gerade: ln(U) über t</text>
    <text x="355" y="75" font-size="10.5" font-weight="bold" fill="#15803d">Steigung m = −1/(R·C)</text>
    <text x="430" y="114" font-size="10" font-weight="bold" fill="#334155">t</text>
  </svg>`,

  // Q1.2: Magnetfeld & Teilchen in Feldern
  u1_l4: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <g fill="none" stroke="#94a3b8" stroke-width="1.8">
      <circle cx="80" cy="48" r="10"/><path d="M74 42 L86 54 M86 42 L74 54"/>
      <circle cx="145" cy="48" r="10"/><path d="M139 42 L151 54 M151 42 L139 54"/>
      <circle cx="80" cy="112" r="10"/><path d="M74 106 L86 118 M86 106 L74 118"/>
      <circle cx="145" cy="112" r="10"/><path d="M139 106 L151 118 M151 106 L139 118"/>
    </g>
    <text x="112" y="24" text-anchor="middle" font-size="11" font-weight="bold" fill="#475569">B-Feld ins Blatt (⊗)</text>
    <path d="M 22 80 L 75 80 Q 130 82, 165 135" fill="none" stroke="#2563eb" stroke-width="3.5"/>
    <polygon points="168,140 156,133 167,126" fill="#2563eb"/>
    <circle cx="95" cy="82" r="6" fill="#2563eb"/>
    <text x="22" y="70" font-size="11" font-weight="bold" fill="#2563eb">e⁻ (v →)</text>
    <line x1="95" y1="88" x2="95" y2="122" stroke="#ef4444" stroke-width="2.5"/>
    <polygon points="95,128 90,118 100,118" fill="#ef4444"/>
    <text x="104" y="114" font-size="11" font-weight="bold" fill="#dc2626">F_L ↓</text>
    <rect x="210" y="20" width="234" height="125" rx="12" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="224" y="42" font-size="12" font-weight="bold" fill="#0f172a">Dreifinger-System (immer 90°!):</text>
    <text x="224" y="64" font-size="11" fill="#334155">👍 Daumen = Bewegungsrichtung / Strom</text>
    <text x="224" y="83" font-size="11" fill="#334155">☝️ Zeigefinger = B-Feld (Nord → Süd)</text>
    <text x="224" y="102" font-size="11" fill="#dc2626" font-weight="bold">🖕 Mittelfinger = Lorentzkraft F_L</text>
    <text x="224" y="128" font-size="10.5" fill="#0369a1" font-weight="bold">Linke Hand = e⁻ (−) · Rechte Hand = + / I_tech</text>
  </svg>`,

  u1_l5: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="16" y="42" width="76" height="80" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
    <text x="54" y="34" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#b45309">1. Beschleunigen</text>
    <text x="54" y="78" text-anchor="middle" font-size="11" font-weight="bold" fill="#92400e">U_B</text>
    <text x="54" y="96" text-anchor="middle" font-size="9.5" fill="#78350f">E_el → E_kin</text>
    <rect x="112" y="42" width="110" height="80" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
    <text x="167" y="34" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0369a1">2. Quer-E-Feld</text>
    <path d="M 92 68 L 112 68 Q 170 72, 222 102" fill="none" stroke="#0284c7" stroke-width="3"/>
    <text x="167" y="114" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">Parabelbahn</text>
    <rect x="242" y="20" width="202" height="126" rx="8" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2"/>
    <text x="343" y="37" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#6b21a8">3. Homogenes B-Feld (Kreisbahn)</text>
    <path d="M 222 102 Q 290 132, 345 65" fill="none" stroke="#dc2626" stroke-width="3"/>
    <path d="M 222 102 Q 330 142, 420 55" fill="none" stroke="#16a34a" stroke-width="3"/>
    <text x="342" y="57" font-size="10" font-weight="bold" fill="#dc2626">leicht (kleines r)</text>
    <text x="366" y="102" font-size="10" font-weight="bold" fill="#15803d">schwer (großes r)</text>
    <text x="230" y="158" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Im B-Feld wirkt F_L ⊥ v ⇒ Betrag von v bleibt konstant, nur Richtung ändert sich!</text>
  </svg>`,

  u1_l6: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <g text-anchor="middle">
      <rect x="14" y="20" width="136" height="124" rx="12" fill="#ecfccb" stroke="#65a30d" stroke-width="2"/>
      <text x="82" y="42" font-size="11.5" font-weight="bold" fill="#3f6212">🪐 Gravitationsfeld</text>
      <text x="82" y="64" font-size="10.5" fill="#334155">Wirkt auf: Masse m</text>
      <text x="82" y="83" font-size="10.5" fill="#334155">Nur anziehend!</text>
      <text x="82" y="102" font-size="10.5" fill="#334155">Feldlinien: auf M zu</text>
      <text x="82" y="124" font-size="10" font-weight="bold" fill="#3f6212">Arbeit: ja (E_pot ↔ E_kin)</text>

      <rect x="162" y="20" width="136" height="124" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="230" y="42" font-size="11.5" font-weight="bold" fill="#0369a1">⚡ Elektrisches Feld</text>
      <text x="230" y="64" font-size="10.5" fill="#334155">Wirkt auf: Ladung q</text>
      <text x="230" y="83" font-size="10.5" fill="#334155">Anziehend &amp; abstoßend</text>
      <text x="230" y="102" font-size="10.5" fill="#334155">Feldlinien: + → −</text>
      <text x="230" y="124" font-size="10" font-weight="bold" fill="#0369a1">Querfeld ⇒ Parabel!</text>

      <rect x="310" y="20" width="136" height="124" rx="12" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2"/>
      <text x="378" y="42" font-size="11.5" font-weight="bold" fill="#6b21a8">🧲 Magnetisches Feld</text>
      <text x="378" y="64" font-size="10.5" fill="#334155">Nur BEWEGTE Ladung!</text>
      <text x="378" y="83" font-size="10.5" fill="#334155">Geschlossene Feldlinien</text>
      <text x="378" y="102" font-size="10.5" fill="#334155">F_L immer ⊥ v &amp; B</text>
      <text x="378" y="124" font-size="10" font-weight="bold" fill="#6b21a8">Keine Arbeit ⇒ Kreis!</text>
    </g>
  </svg>`,

  // Q2.1: Induktion, Trafo & Generator
  u2_l1: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="26" y="60" width="45" height="36" fill="#22c55e" rx="4"/>
    <rect x="71" y="60" width="45" height="36" fill="#ef4444" rx="4"/>
    <text x="48" y="83" text-anchor="middle" font-size="13" font-weight="bold" fill="#fff">S</text>
    <text x="94" y="83" text-anchor="middle" font-size="13" font-weight="bold" fill="#fff">N</text>
    <line x1="124" y1="78" x2="156" y2="78" stroke="#0f172a" stroke-width="3"/>
    <polygon points="163,78 153,72 153,84" fill="#0f172a"/>
    <text x="140" y="66" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">Bewegung</text>
    <ellipse cx="195" cy="78" rx="14" ry="38" fill="none" stroke="#0284c7" stroke-width="3"/>
    <ellipse cx="215" cy="78" rx="14" ry="38" fill="none" stroke="#0284c7" stroke-width="3"/>
    <ellipse cx="235" cy="78" rx="14" ry="38" fill="none" stroke="#0284c7" stroke-width="3"/>
    <text x="180" y="132" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">N (Abstoßung!)</text>
    <text x="246" y="132" text-anchor="middle" font-size="11" font-weight="bold" fill="#16a34a">S</text>
    <rect x="275" y="20" width="170" height="122" rx="12" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="287" y="42" font-size="11.5" font-weight="bold" fill="#0369a1">Kernprinzip Induktion:</text>
    <text x="287" y="63" font-size="10.5" fill="#334155">1) Nur ÄNDERUNG von Φ</text>
    <text x="287" y="78" font-size="10.5" fill="#334155">   erzeugt Spannung!</text>
    <text x="287" y="99" font-size="10.5" fill="#334155">2) Schneller ⇒ höheres U</text>
    <text x="287" y="120" font-size="10.5" fill="#dc2626" font-weight="bold">3) Lenz: wirkt GEGEN Ursache</text>
  </svg>`,

  u2_l2: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <rect x="110" y="26" width="160" height="112" rx="8" fill="none" stroke="#64748b" stroke-width="18"/>
    <text x="190" y="155" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#475569">Geschlossener Eisenkern (bündelt Φ!)</text>
    <g stroke="#ef4444" stroke-width="4">
      <line x1="94" y1="54" x2="126" y2="54"/><line x1="94" y1="72" x2="126" y2="72"/>
      <line x1="94" y1="90" x2="126" y2="90"/><line x1="94" y1="108" x2="126" y2="108"/>
    </g>
    <text x="50" y="76" text-anchor="middle" font-size="11" font-weight="bold" fill="#dc2626">Primär</text>
    <text x="50" y="92" text-anchor="middle" font-size="10" fill="#dc2626">~ AC (N_p)</text>
    <g stroke="#2563eb" stroke-width="4">
      <line x1="254" y1="48" x2="286" y2="48"/><line x1="254" y1="62" x2="286" y2="62"/>
      <line x1="254" y1="76" x2="286" y2="76"/><line x1="254" y1="90" x2="286" y2="90"/>
      <line x1="254" y1="104" x2="286" y2="104"/><line x1="254" y1="118" x2="286" y2="118"/>
    </g>
    <rect x="305" y="24" width="140" height="116" rx="10" fill="#ffffff" stroke="#cbd5e1"/>
    <text x="315" y="45" font-size="11" font-weight="bold" fill="#0f172a">System-Check:</text>
    <text x="315" y="66" font-size="10.5" fill="#15803d" font-weight="bold">✓ Nur Wechselstrom!</text>
    <text x="315" y="85" font-size="10.5" fill="#334155">• N verdoppelt → U · 2</text>
    <text x="315" y="103" font-size="10.5" fill="#334155">• Strom dafür → I / 2</text>
    <text x="315" y="124" font-size="10" fill="#64748b">(Energie P = U·I bleibt!)</text>
  </svg>`,

  u2_l6: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <!-- Loop entering, inside, leaving B-field -->
    <rect x="135" y="24" width="175" height="62" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
    <text x="222" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">Homogenes B-Feld (⊗)</text>
    <rect x="115" y="45" width="36" height="32" fill="none" stroke="#dc2626" stroke-width="3"/>
    <rect x="205" y="45" width="36" height="32" fill="none" stroke="#94a3b8" stroke-width="3"/>
    <rect x="292" y="45" width="36" height="32" fill="none" stroke="#16a34a" stroke-width="3"/>
    <text x="133" y="104" text-anchor="middle" font-size="10" font-weight="bold" fill="#dc2626">1. Eintauchen</text>
    <text x="133" y="118" text-anchor="middle" font-size="10" fill="#dc2626">Φ↑ ⇒ U &lt; 0</text>
    <text x="223" y="104" text-anchor="middle" font-size="10" font-weight="bold" fill="#64748b">2. Komplett drin</text>
    <text x="223" y="118" text-anchor="middle" font-size="10" fill="#64748b">Φ = const ⇒ U = 0!</text>
    <text x="310" y="104" text-anchor="middle" font-size="10" font-weight="bold" fill="#15803d">3. Austreten</text>
    <text x="310" y="118" text-anchor="middle" font-size="10" fill="#15803d">Φ↓ ⇒ U &gt; 0</text>
    <text x="230" y="150" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">U_ind(t) ist immer die NEGATIVE Steigung von Φ(t): kein Flusswechsel = keine Spannung!</text>
  </svg>`,

  // Q2.2: Schwingungen, Schwingkreis & Auswertung
  u2_l3: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <line x1="45" y1="22" x2="185" y2="22" stroke="#334155" stroke-width="4"/>
    <line x1="115" y1="22" x2="65" y2="115" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
    <line x1="115" y1="22" x2="115" y2="128" stroke="#0284c7" stroke-width="2.5"/>
    <line x1="115" y1="22" x2="165" y2="115" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
    <circle cx="65" cy="115" r="10" fill="#f97316"/>
    <circle cx="115" cy="128" r="11" fill="#0284c7"/>
    <circle cx="165" cy="115" r="10" fill="#f97316"/>
    <text x="58" y="146" text-anchor="middle" font-size="10" font-weight="bold" fill="#ea580c">100% E_pot</text>
    <text x="115" y="156" text-anchor="middle" font-size="10" font-weight="bold" fill="#0369a1">100% E_kin</text>
    <text x="172" y="146" text-anchor="middle" font-size="10" font-weight="bold" fill="#ea580c">100% E_pot</text>
    <line x1="230" y1="88" x2="438" y2="88" stroke="#334155" stroke-width="1.8"/>
    <path d="M 230 35 Q 252 135, 276 52 Q 300 120, 326 65 Q 352 108, 378 75 Q 402 98, 430 85" fill="none" stroke="#16a34a" stroke-width="2.8"/>
    <path d="M 230 35 Q 315 58, 430 80" fill="none" stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3"/>
    <text x="334" y="25" text-anchor="middle" font-size="11" font-weight="bold" fill="#15803d">Gedämpfter Schwingfall (e⁻ᵟᵗ)</text>
    <text x="334" y="148" text-anchor="middle" font-size="10" fill="#475569">Resonanz: Erregerfrequenz f_E = Eigenfrequenz f₀</text>
  </svg>`,

  u2_l4: `<svg viewBox="0 0 460 165" width="460" height="165">
    <rect width="460" height="165" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <g font-size="10" text-anchor="middle">
      <rect x="14" y="28" width="98" height="106" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
      <text x="63" y="48" font-weight="bold" fill="#0369a1">t = 0</text>
      <text x="63" y="72" font-size="18">⚡</text>
      <text x="63" y="96" font-weight="bold" fill="#0f172a">100% E_el</text>
      <text x="63" y="114" fill="#475569">U = +U_max, I = 0</text>

      <rect x="125" y="28" width="98" height="106" rx="10" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2"/>
      <text x="174" y="48" font-weight="bold" fill="#6b21a8">t = T/4</text>
      <text x="174" y="72" font-size="18">🧲</text>
      <text x="174" y="96" font-weight="bold" fill="#0f172a">100% E_mag</text>
      <text x="174" y="114" fill="#475569">U = 0, I = I_max</text>

      <rect x="236" y="28" width="98" height="106" rx="10" fill="#ffedd5" stroke="#ea580c" stroke-width="2"/>
      <text x="285" y="48" font-weight="bold" fill="#c2410c">t = T/2</text>
      <text x="285" y="72" font-size="18">⚡</text>
      <text x="285" y="96" font-weight="bold" fill="#0f172a">100% E_el</text>
      <text x="285" y="114" fill="#475569">U = −U_max, I = 0</text>

      <rect x="347" y="28" width="98" height="106" rx="10" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2"/>
      <text x="396" y="48" font-weight="bold" fill="#6b21a8">t = 3T/4</text>
      <text x="396" y="72" font-size="18">🧲</text>
      <text x="396" y="96" font-weight="bold" fill="#0f172a">100% E_mag</text>
      <text x="396" y="114" fill="#475569">U = 0, I = −I_max</text>
    </g>
    <text x="230" y="153" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#334155">Energie pendelt wie beim Pendel: Kondensator (E_el) ↔ Spule (E_mag) · Selbstinduktion lädt umgekehrt auf!</text>
  </svg>`,

  u2_l5: `<svg viewBox="0 0 460 160" width="460" height="160">
    <rect width="460" height="160" rx="14" fill="#f8fafc" stroke="#e2e8f0" stroke-width="2"/>
    <line x1="35" y1="125" x2="185" y2="125" stroke="#334155" stroke-width="2"/>
    <line x1="35" y1="24" x2="35" y2="125" stroke="#334155" stroke-width="2"/>
    <path d="M 42 35 Q 75 105, 178 118" fill="none" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="4 3"/>
    <circle cx="52" cy="56" r="4" fill="#ef4444"/><circle cx="88" cy="95" r="4" fill="#ef4444"/><circle cx="145" cy="113" r="4" fill="#ef4444"/>
    <text x="110" y="145" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#dc2626">Rohdaten (Kurve: schwer prüfbar)</text>
    <text x="220" y="80" text-anchor="middle" font-size="18" font-weight="bold" fill="#0284c7">⇒</text>
    <text x="220" y="98" text-anchor="middle" font-size="10" font-weight="bold" fill="#0284c7">Achsen</text>
    <text x="220" y="111" text-anchor="middle" font-size="10" font-weight="bold" fill="#0284c7">anpassen</text>
    <line x1="262" y1="125" x2="430" y2="125" stroke="#334155" stroke-width="2"/>
    <line x1="262" y1="24" x2="262" y2="125" stroke="#334155" stroke-width="2"/>
    <line x1="262" y1="125" x2="420" y2="30" stroke="#16a34a" stroke-width="3"/>
    <circle cx="295" cy="105" r="4" fill="#16a34a"/><circle cx="342" cy="77" r="4" fill="#16a34a"/><circle cx="395" cy="45" r="4" fill="#16a34a"/>
    <polygon points="310,96 380,96 380,54" fill="rgba(22,163,74,0.14)" stroke="#16a34a" stroke-dasharray="3 2"/>
    <text x="348" y="145" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#15803d">Ursprungsgerade ⇒ Konstante aus Steigung!</text>
  </svg>`
};

// ==================== INTERACTIVE Q1 & Q2 SYSTEM-ATLAS (4 LIVE-SIMULATIONEN) ====================
window.PHYSIK_ATLAS = {
  _timers: [],
  clearTimers() {
    this._timers.forEach(t => clearInterval(t));
    this._timers = [];
  },

  renderInto(container) {
    this.clearTimers();
    container.innerHTML = `
      <div class="atlas-header-card">
        <div>
          <span class="atlas-kicker">🧠 Q1 &amp; Q2 Systemverständnis statt Formelpauken</span>
          <h2>Interaktiver Physik-System-Atlas (Q1 &amp; Q2)</h2>
          <p>In deiner Klausur liegt das Tafelwerk neben dir — entscheidend ist, dass du <strong>die Systeme aus Q1 (Felder &amp; Teilchen) und Q2 (Induktion &amp; Schwingkreis)</strong> wirklich durchschaust. Drehe an den Reglern und sieh live, was passiert!</p>
        </div>
      </div>

      <!-- SIM 1 (Q1.1): PLATTENKONDENSATOR & S-BAHN-SENSOR -->
      <div class="atlas-card theme-border-green">
        <div class="atlas-card-head">
          <span class="atlas-badge green">Q1 · Elektrisches Feld &amp; Kondensator</span>
          <h3>⚡ Live-Modell: Plattenkondensator (Batterie dran vs. abgetrennt!)</h3>
          <p>Einer der häufigsten Q1-Klausurklassiker: Ändere <strong>Plattenabstand d</strong> und <strong>Dielektrikum (Luft / Glas / Finger-Wasser)</strong> und schalte um zwischen <em>Batterie angeschlossen (U = const)</em> und <em>abgetrennt (Q = const)</em>!</p>
        </div>
        <div class="atlas-grid">
          <div class="atlas-canvas-box" id="sim-cap-svg"></div>
          <div class="atlas-controls">
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <button class="mode-pill-btn active" id="cap-mode-conn">🔋 Batterie dran (U = const)</button>
              <button class="mode-pill-btn" id="cap-mode-iso">✂️ Abgetrennt (Q = const)</button>
            </div>
            <label class="slider-row">
              <span>Plattenabstand <strong>d</strong>: <strong id="val-cap-d">5,0 mm</strong></span>
              <input type="range" id="sim-cap-d" min="2" max="10" step="0.5" value="5"/>
            </label>
            <label class="slider-row">
              <span>Dielektrikum <strong>ε<sub>r</sub></strong>: <strong id="val-cap-er">Luft (ε_r = 1)</strong></span>
              <input type="range" id="sim-cap-er" min="1" max="3" step="1" value="1"/>
            </label>
            <div class="atlas-insight" id="sim-cap-insight"></div>
            <div class="atlas-tools">
              <strong>📐 Im Tafelwerk existieren dazu:</strong>
              Kapazität <em>C = ε₀·εᵣ·A / d = Q / U</em> · Feldstärke <em>E = U / d</em> · Energie <em>W = ½·C·U²</em>
            </div>
          </div>
        </div>
      </div>

      <!-- SIM 2 (Q1.2): MASSENSPEKTROMETER / TEILCHEN IN FELDERN -->
      <div class="atlas-card theme-border-purple">
        <div class="atlas-card-head">
          <span class="atlas-badge purple">Q1 · Magnetfeld &amp; Teilchen in Feldern</span>
          <h3>🔬 Live-Modell: Teilchen im E- und B-Feld (Massenspektrometer)</h3>
          <p>Beobachte wie im Berlin-Abi (Aufgabe C), wie Ionen erst im Quer-E-Feld eine <strong>Parabelbahn</strong> und danach im B-Feld eine <strong>Kreisbahn</strong> beschreiben.</p>
        </div>
        <div class="atlas-grid">
          <div class="atlas-canvas-box" id="sim-fields-svg"></div>
          <div class="atlas-controls">
            <label class="slider-row">
              <span>Elektrisches Querfeld <strong>E</strong>: <strong id="val-sim-E">1,5 kV/m</strong></span>
              <input type="range" id="sim-E" min="0.5" max="3.0" step="0.1" value="1.5"/>
            </label>
            <label class="slider-row">
              <span>Magnetfeld <strong>B</strong>: <strong id="val-sim-B">0,50 T</strong></span>
              <input type="range" id="sim-B" min="0.25" max="0.90" step="0.05" value="0.50"/>
            </label>
            <label class="slider-row">
              <span>Teilchenmasse <strong>m</strong> (Isotop): <strong id="val-sim-m">Argon-40</strong></span>
              <input type="range" id="sim-m" min="36" max="44" step="2" value="40"/>
            </label>
            <label class="slider-row">
              <span>Geschwindigkeit <strong>v</strong>: <strong id="val-sim-v">2,0 · 10⁵ m/s</strong></span>
              <input type="range" id="sim-v" min="1.2" max="3.0" step="0.1" value="2.0"/>
            </label>
            <div class="atlas-insight" id="sim-fields-insight"></div>
            <div class="atlas-tools">
              <strong>📐 Im Tafelwerk existieren dazu:</strong>
              E-Feld-Parabel <em>y ~ E / (m·v²)</em> · Kreisbahn <em>r = m·v / (q·B)</em> · Wien-Filter <em>v = E / B</em>
            </div>
          </div>
        </div>
      </div>

      <!-- SIM 3 (Q2.1): INDUKTION & GENERATOR -->
      <div class="atlas-card theme-border-blue">
        <div class="atlas-card-head">
          <span class="atlas-badge blue">Q2 · Elektromagnetische Induktion</span>
          <h3>🌀 Live-Modell: Induktionsgesetz &amp; Generator (Φ(t) vs. U<sub>ind</sub>(t))</h3>
          <p>Drehe die Spule im Magnetfeld (oder starte die Animation) und sieh den wichtigsten Q2-Zusammenhang direkt: <strong>U<sub>ind</sub> ist dort maximal, wo Φ = 0 ist (steilste Änderung)!</strong></p>
        </div>
        <div class="atlas-grid">
          <div class="atlas-canvas-box" id="sim-gen-svg"></div>
          <div class="atlas-controls">
            <div style="display:flex; gap:10px; align-items:center; margin-bottom:4px;">
              <button class="btn btn-blue btn-sm" id="sim-gen-play">▶ Spule drehen</button>
              <button class="btn btn-ghost btn-sm" id="sim-gen-step">+45° drehen</button>
            </div>
            <label class="slider-row">
              <span>Drehwinkel <strong>φ</strong> (Normale zu B): <strong id="val-gen-phi">0°</strong></span>
              <input type="range" id="sim-gen-phi" min="0" max="360" step="5" value="0"/>
            </label>
            <label class="slider-row">
              <span>Drehzahl / Frequenz <strong>f</strong>: <strong id="val-gen-w">1,0× (Standard)</strong></span>
              <input type="range" id="sim-gen-w" min="0.5" max="2.0" step="0.25" value="1.0"/>
            </label>
            <div class="atlas-insight" id="sim-gen-insight"></div>
            <div class="atlas-tools">
              <strong>📐 Im Tafelwerk existieren dazu:</strong>
              Fluss <em>Φ = B·A·cos(φ)</em> · Faraday <em>U_ind = −N·dΦ/dt</em> · Generator <em>U_max = N·ω·A·B</em>
            </div>
          </div>
        </div>
      </div>

      <!-- SIM 4 (Q2.2): ELEKTROMAGNETISCHER SCHWINGKREIS & S-BAHN-TASTER -->
      <div class="atlas-card theme-border-orange">
        <div class="atlas-card-head">
          <span class="atlas-badge orange">Q2 · Schwingkreis &amp; Resonanz (Abi-Klassiker)</span>
          <h3>📻 Live-Modell: LC-Schwingkreis &amp; Berliner S-Bahn-Taster</h3>
          <p>Sieh in Echtzeit, wie die Energie zwischen <strong>Kondensator (E<sub>el</sub>)</strong> und <strong>Spule (E<sub>mag</sub>)</strong> pendelt — und drücke den Finger-Button, um zu sehen, wie der S-Bahn-Taster die Resonanz verstimmt!</p>
        </div>
        <div class="atlas-grid">
          <div class="atlas-canvas-box" id="sim-lc-svg"></div>
          <div class="atlas-controls">
            <div style="display:flex; gap:8px; flex-wrap:wrap; align-items:center; margin-bottom:6px;">
              <button class="btn btn-orange btn-sm" id="sim-lc-play">▶ Schwingung starten</button>
              <button class="btn btn-ghost btn-sm" id="sim-lc-step">+T/8</button>
              <button class="mode-pill-btn" id="sim-lc-finger">👆 Finger an S-Bahn-Taster: AUS</button>
            </div>
            <label class="slider-row">
              <span>Phase / Zeit <strong>t</strong>: <strong id="val-sim-t">0,00 · T</strong></span>
              <input type="range" id="sim-t" min="0" max="100" step="1" value="0"/>
            </label>
            <div class="energy-bars">
              <div class="energy-bar-row">
                <span>⚡ Elektrische Energie E<sub>el</sub> (Kondensator)</span>
                <div class="ebar-track"><div class="ebar-fill e-el" id="ebar-el" style="width:100%"></div></div>
              </div>
              <div class="energy-bar-row">
                <span>🧲 Magnetische Energie E<sub>mag</sub> (Spule)</span>
                <div class="ebar-track"><div class="ebar-fill e-mag" id="ebar-mag" style="width:0%"></div></div>
              </div>
            </div>
            <div class="atlas-insight" id="sim-lc-insight"></div>
            <div class="atlas-tools">
              <strong>📐 Im Tafelwerk existieren dazu:</strong>
              Thomson <em>f₀ = 1/(2π√(LC))</em> · Energie <em>½CU² ↔ ½LI²</em> · Dämpfung <em>δ = R/(2L)</em>
            </div>
          </div>
        </div>
      </div>
    `;

    this.bindSimCap();
    this.bindSimFields();
    this.bindSimGen();
    this.bindSimLC();
  },

  bindSimCap() {
    const sD = document.getElementById('sim-cap-d');
    const sEr = document.getElementById('sim-cap-er');
    const btnConn = document.getElementById('cap-mode-conn');
    const btnIso = document.getElementById('cap-mode-iso');
    const svgBox = document.getElementById('sim-cap-svg');
    const insight = document.getElementById('sim-cap-insight');
    let connected = true;

    const erMap = {
      1: { val: 1, name: 'Luft (ε_r = 1)', fill: '#f8fafc' },
      2: { val: 5, name: 'Glas / Kunststoff (ε_r ≈ 5)', fill: '#bae6fd' },
      3: { val: 80, name: 'Finger / Wasser (ε_r ≈ 80)', fill: '#60a5fa' }
    };

    const update = () => {
      const d = Number(sD.value);
      const erInfo = erMap[Number(sEr.value)];
      document.getElementById('val-cap-d').textContent = `${d.toFixed(1).replace('.', ',')} mm`;
      document.getElementById('val-cap-er').textContent = erInfo.name;

      // Relative values compared to baseline d=5, er=1, U=10V
      const cRel = (5 / d) * erInfo.val;
      const uRel = connected ? 10 : (10 / cRel);
      const qRel = connected ? (cRel * 10) : 10;
      const eRel = uRel / (d / 5);

      const gap = Math.round(d * 14);
      const xL = 175 - Math.round(gap / 2);
      const xR = 175 + Math.round(gap / 2);
      const numLines = Math.min(7, Math.max(2, Math.round(eRel * 0.4) + 2));

      let linesSVG = '';
      for (let i = 0; i < numLines; i++) {
        const y = 42 + (i * (106 / Math.max(1, numLines - 1)));
        linesSVG += `<line x1="${xL + 12}" y1="${y.toFixed(1)}" x2="${xR - 6}" y2="${y.toFixed(1)}" stroke="#0284c7" stroke-width="2"/>
                     <polygon points="${xR - 2},${y.toFixed(1)} ${xR - 10},${(y - 4).toFixed(1)} ${xR - 10},${(y + 4).toFixed(1)}" fill="#0284c7"/>`;
      }

      svgBox.innerHTML = `<svg viewBox="0 0 360 190" width="360" height="190">
        <rect width="360" height="190" rx="10" fill="#ffffff"/>
        <!-- Dielectric slab -->
        <rect x="${xL + 12}" y="30" width="${Math.max(8, gap - 12)}" height="128" fill="${erInfo.fill}" opacity="0.55"/>
        <!-- Plates -->
        <rect x="${xL}" y="26" width="12" height="136" rx="3" fill="#ef4444"/>
        <rect x="${xR}" y="26" width="12" height="136" rx="3" fill="#2563eb"/>
        ${linesSVG}
        <text x="${xL + 6}" y="19" text-anchor="middle" font-size="12" font-weight="bold" fill="#dc2626">+</text>
        <text x="${xR + 6}" y="19" text-anchor="middle" font-size="12" font-weight="bold" fill="#1d4ed8">−</text>
        <!-- Status bar -->
        <rect x="14" y="168" width="332" height="18" rx="6" fill="#f1f5f9"/>
        <text x="180" y="181" text-anchor="middle" font-size="10.5" font-weight="bold" fill="#0f172a">
          C = ${cRel.toFixed(1).replace('.', ',')}× · U = ${uRel.toFixed(1).replace('.', ',')} V · Q = ${qRel.toFixed(1).replace('.', ',')} · (${connected ? 'Batterie AN' : 'Abgetrennt'})
        </text>
      </svg>`;

      if (connected) {
        insight.innerHTML = `<strong>Batterie dran (U = 10 V konstant):</strong> ${
          erInfo.val > 1 ? `Durch das Dielektrikum (${erInfo.name}) steigt C auf das <strong>${cRel.toFixed(0)}-Fache</strong> ⇒ es fließt viel mehr Ladung Q auf die Platten!`
          : d < 5 ? 'Kleinerer Abstand d ⇒ höhere Kapazität C und stärkeres E-Feld (E = U/d) ⇒ mehr Ladung Q gespeichert!'
          : d > 5 ? 'Größerer Abstand d ⇒ kleinere Kapazität C ⇒ Ladung fließt zurück in die Batterie.'
          : 'Ausgangszustand: Variiere Abstand d oder schiebe ein Dielektrikum (Finger!) dazwischen.'
        }`;
      } else {
        insight.innerHTML = `<strong>Abgetrennt (Q konstant gefangen!):</strong> ${
          d > 5 ? `Platten auseinandergezogen ⇒ C sinkt, aber Q kann nicht weg ⇒ <strong>Spannung U steigt auf ${uRel.toFixed(1).replace('.', ',')} V</strong> (deine Zugarbeit wird zu Feldenergie)!`
          : erInfo.val > 1 ? `Dielektrikum eingeschoben ⇒ C steigt massiv ⇒ <strong>Spannung U sinkt auf ${uRel.toFixed(2).replace('.', ',')} V</strong> (Platten ziehen das Dielektrikum hinein)!`
          : 'Bei abgetrennter Batterie bleibt Q konstant — jede Änderung von C ändert sofort die Spannung U = Q/C!'
        }`;
      }
    };

    btnConn.addEventListener('click', () => {
      connected = true;
      btnConn.classList.add('active');
      btnIso.classList.remove('active');
      update();
    });
    btnIso.addEventListener('click', () => {
      connected = false;
      btnIso.classList.add('active');
      btnConn.classList.remove('active');
      update();
    });
    [sD, sEr].forEach(el => el.addEventListener('input', update));
    update();
  },

  bindSimFields() {
    const sE = document.getElementById('sim-E');
    const sB = document.getElementById('sim-B');
    const sM = document.getElementById('sim-m');
    const sV = document.getElementById('sim-v');
    const svgBox = document.getElementById('sim-fields-svg');
    const insight = document.getElementById('sim-fields-insight');

    const update = () => {
      const E = Number(sE.value);
      const B = Number(sB.value);
      const m = Number(sM.value);
      const v = Number(sV.value);

      document.getElementById('val-sim-E').textContent = `${E.toFixed(1).replace('.', ',')} kV/m`;
      document.getElementById('val-sim-B').textContent = `${B.toFixed(2).replace('.', ',')} T`;
      document.getElementById('val-sim-m').textContent = `Argon-${m}`;
      document.getElementById('val-sim-v').textContent = `${v.toFixed(1).replace('.', ',')} · 10⁵ m/s`;

      const yDefl = Math.min(58, Math.max(6, (E / (m * v * v)) * 2200));
      const rScaled = Math.min(135, Math.max(36, (m * v / B) * 0.48));
      const entryY = 55 + yDefl;
      const hitX = Math.min(345, Math.max(185, 165 + rScaled * 1.15));

      svgBox.innerHTML = `<svg viewBox="0 0 370 195" width="370" height="195">
        <rect x="60" y="25" width="105" height="105" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="112" y="42" text-anchor="middle" font-size="11" font-weight="bold" fill="#0369a1">E-Feld ↓</text>
        <rect x="172" y="18" width="184" height="162" rx="8" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2"/>
        <text x="330" y="36" text-anchor="middle" font-size="11" font-weight="bold" fill="#6b21a8">B ⊙</text>
        <line x1="12" y1="55" x2="60" y2="55" stroke="#1e293b" stroke-width="3"/>
        <text x="14" y="45" font-size="10" font-weight="bold" fill="#334155">Ion</text>
        <path d="M 60 55 Q 118 55, 165 ${entryY.toFixed(1)}" fill="none" stroke="#0284c7" stroke-width="3.5"/>
        <path d="M 165 ${entryY.toFixed(1)} Q ${((165 + hitX) / 2 + 12).toFixed(1)} ${(entryY + 12).toFixed(1)}, ${hitX.toFixed(1)} 178" fill="none" stroke="#dc2626" stroke-width="3.5"/>
        <circle cx="${hitX.toFixed(1)}" cy="178" r="5.5" fill="#dc2626"/>
        <line x1="172" y1="178" x2="356" y2="178" stroke="#334155" stroke-width="4"/>
        <text x="264" y="192" text-anchor="middle" font-size="10" font-weight="bold" fill="#334155">Detektorplatte (trennt Isotope nach Masse &amp; Tempo!)</text>
      </svg>`;

      insight.innerHTML = `<strong>Was du siehst:</strong> ${
        yDefl > 26 ? 'Starke Parabel-Ablenkung im E-Feld (langsam/leicht oder hohes E).' : 'Flache Parabel im E-Feld (schnell/schwer oder schwaches E).'
      } Im B-Feld ergibt sich ein <strong>${
        rScaled > 85 ? 'großer Kreisradius' : rScaled < 55 ? 'enger Kreisradius' : 'mittlerer Kreisradius'
      }</strong> — schwere &amp; schnelle Ionen fliegen weiter, ein stärkeres B-Feld biegt enger!`;
    };

    [sE, sB, sM, sV].forEach(el => el.addEventListener('input', update));
    update();
  },

  bindSimGen() {
    const sPhi = document.getElementById('sim-gen-phi');
    const sW = document.getElementById('sim-gen-w');
    const playBtn = document.getElementById('sim-gen-play');
    const stepBtn = document.getElementById('sim-gen-step');
    const svgBox = document.getElementById('sim-gen-svg');
    const insight = document.getElementById('sim-gen-insight');
    let playing = false;
    let timer = null;

    const update = () => {
      const deg = Number(sPhi.value);
      const wMult = Number(sW.value);
      const rad = deg * Math.PI / 180;
      const phiVal = Math.cos(rad); // -1..1
      const uVal = Math.sin(rad) * wMult; // -2..2

      document.getElementById('val-gen-phi').textContent = `${deg}°`;
      document.getElementById('val-gen-w').textContent = `${wMult.toFixed(2).replace('.', ',')}×`;

      // Coil line tilted by deg (0° = vertical coil, normal horizontal along B)
      const cx = 68, cy = 96, r = 34;
      const dx = Math.sin(rad) * r;
      const dy = Math.cos(rad) * r;
      // Normal vector
      const nx = Math.cos(rad) * 24;
      const ny = -Math.sin(rad) * 24;

      // Graph x position for deg (0..360 -> 150..345)
      const gx = 150 + (deg / 360) * 195;
      const gPhiY = 96 - phiVal * 44;
      const gUY = 96 - (uVal / 2) * 58;

      // Build wave paths
      let phiPath = '', uPath = '';
      for (let d = 0; d <= 360; d += 10) {
        const x = 150 + (d / 360) * 195;
        const a = d * Math.PI / 180;
        const py = 96 - Math.cos(a) * 44;
        const uy = 96 - (Math.sin(a) * wMult / 2) * 58;
        phiPath += (d === 0 ? 'M ' : 'L ') + `${x.toFixed(1)} ${py.toFixed(1)} `;
        uPath += (d === 0 ? 'M ' : 'L ') + `${x.toFixed(1)} ${uy.toFixed(1)} `;
      }

      svgBox.innerHTML = `<svg viewBox="0 0 365 190" width="365" height="190">
        <rect width="365" height="190" rx="10" fill="#ffffff"/>
        <!-- Left: B-field & rotating coil -->
        <rect x="14" y="26" width="110" height="140" rx="10" fill="#f8fafc" stroke="#cbd5e1"/>
        <g stroke="#94a3b8" stroke-width="1.5">
          <line x1="24" y1="54" x2="114" y2="54"/><line x1="24" y1="96" x2="114" y2="96"/><line x1="24" y1="138" x2="114" y2="138"/>
        </g>
        <text x="69" y="42" text-anchor="middle" font-size="10" font-weight="bold" fill="#475569">B-Feld →</text>
        <!-- Coil cross-section -->
        <line x1="${(cx - dx).toFixed(1)}" y1="${(cy - dy).toFixed(1)}" x2="${(cx + dx).toFixed(1)}" y2="${(cy + dy).toFixed(1)}" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/>
        <!-- Normal arrow -->
        <line x1="${cx}" y1="${cy}" x2="${(cx + nx).toFixed(1)}" y2="${(cy + ny).toFixed(1)}" stroke="#0284c7" stroke-width="2.5"/>
        <circle cx="${cx}" cy="${cy}" r="4" fill="#0f172a"/>
        <text x="69" y="158" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">Spule (φ=${deg}°)</text>

        <!-- Right: coupled Phi(t) & U_ind(t) graphs -->
        <line x1="148" y1="96" x2="352" y2="96" stroke="#334155" stroke-width="1.5"/>
        <line x1="150" y1="24" x2="150" y2="168" stroke="#334155" stroke-width="1.5"/>
        <path d="${phiPath}" fill="none" stroke="#0284c7" stroke-width="2.2" stroke-dasharray="5 3"/>
        <path d="${uPath}" fill="none" stroke="#ef4444" stroke-width="3"/>
        <line x1="${gx.toFixed(1)}" y1="26" x2="${gx.toFixed(1)}" y2="166" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
        <circle cx="${gx.toFixed(1)}" cy="${gPhiY.toFixed(1)}" r="4.5" fill="#0284c7"/>
        <circle cx="${gx.toFixed(1)}" cy="${gUY.toFixed(1)}" r="5" fill="#ef4444"/>
        <text x="160" y="20" font-size="10.5" font-weight="bold" fill="#0284c7">--- Φ(t) (Fluss)</text>
        <text x="255" y="20" font-size="10.5" font-weight="bold" fill="#dc2626">━ U_ind(t)</text>
      </svg>`;

      if (Math.abs(phiVal) > 0.92) {
        insight.innerHTML = `<strong>Spule senkrecht zum B-Feld (φ = ${deg}°):</strong> Maximaler Fluss |Φ| — aber genau im Scheitelpunkt ist die Änderungsrate Null ⇒ <strong>U<sub>ind</sub> ≈ 0 V!</strong>`;
      } else if (Math.abs(phiVal) < 0.2) {
        insight.innerHTML = `<strong>Spule parallel zum B-Feld (φ = ${deg}°):</strong> Der Fluss Φ geht durch 0, ändert sich aber am SCHNELLSTEN ⇒ <strong>maximale Spannung |U<sub>ind</sub>| = ${Math.abs(uVal).toFixed(2).replace('.', ',')}×!</strong>`;
      } else {
        insight.innerHTML = `<strong>Zwischenlage (φ = ${deg}°):</strong> Φ ändert sich stetig ⇒ es wird Spannung induziert. Verdoppelst du die Drehzahl f, verdoppelt sich auch die Scheitelspannung U<sub>max</sub> = N·ω·A·B!`;
      }
    };

    sPhi.addEventListener('input', update);
    sW.addEventListener('input', update);
    stepBtn.addEventListener('click', () => {
      sPhi.value = (Number(sPhi.value) + 45) % 360;
      update();
    });
    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Pause' : '▶ Spule drehen';
      if (playing) {
        timer = setInterval(() => {
          if (!document.getElementById('sim-gen-phi')) { clearInterval(timer); return; }
          sPhi.value = (Number(sPhi.value) + Math.round(4 * Number(sW.value))) % 360;
          update();
        }, 55);
        this._timers.push(timer);
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    });
    update();
  },

  bindSimLC() {
    const sT = document.getElementById('sim-t');
    const playBtn = document.getElementById('sim-lc-play');
    const stepBtn = document.getElementById('sim-lc-step');
    const fingerBtn = document.getElementById('sim-lc-finger');
    const svgBox = document.getElementById('sim-lc-svg');
    const barEl = document.getElementById('ebar-el');
    const barMag = document.getElementById('ebar-mag');
    const insight = document.getElementById('sim-lc-insight');
    let playing = false;
    let fingerOn = false;
    let timer = null;

    const update = () => {
      const frac = Number(sT.value) / 100;
      const phi = frac * 2 * Math.PI;
      const uNorm = Math.cos(phi);
      const iNorm = Math.sin(phi);
      const eEl = Math.round(uNorm * uNorm * 100);
      const eMag = 100 - eEl;

      document.getElementById('val-sim-t').textContent = `${frac.toFixed(2).replace('.', ',')} · T`;
      barEl.style.width = `${eEl}%`;
      barMag.style.width = `${eMag}%`;

      const topPol = uNorm > 0.12 ? '+' : uNorm < -0.12 ? '−' : '0';
      const botPol = uNorm > 0.12 ? '−' : uNorm < -0.12 ? '+' : '0';
      const eOpacity = Math.abs(uNorm).toFixed(2);
      const bOpacity = Math.abs(iNorm).toFixed(2);
      const arrowDir = iNorm > 0.12 ? '→ Strom rechts' : iNorm < -0.12 ? '← Strom links' : 'I = 0';

      // Mini resonance peak shifted left when finger is on (C increases => f0 drops!)
      const peakX = fingerOn ? 115 : 185;
      const currentAtFe = fingerOn ? 168 : 134; // lower current at fixed f_E = 185!

      svgBox.innerHTML = `<svg viewBox="0 0 365 195" width="365" height="195">
        <rect width="365" height="195" rx="10" fill="#ffffff"/>
        <!-- Top half: Circuit -->
        <rect x="65" y="22" width="235" height="86" rx="10" fill="none" stroke="#334155" stroke-width="3"/>
        <rect x="44" y="48" width="42" height="34" fill="#ffffff"/>
        <line x1="42" y1="53" x2="88" y2="53" stroke="${topPol === '+' ? '#ef4444' : topPol === '−' ? '#2563eb' : '#64748b'}" stroke-width="5"/>
        <line x1="42" y1="77" x2="88" y2="77" stroke="${botPol === '+' ? '#ef4444' : botPol === '−' ? '#2563eb' : '#64748b'}" stroke-width="5"/>
        <rect x="46" y="56" width="38" height="18" fill="${fingerOn ? '#f97316' : '#38bdf8'}" opacity="${(Number(eOpacity) * 0.6 + (fingerOn ? 0.25 : 0)).toFixed(2)}"/>
        ${fingerOn ? '<text x="19" y="70" font-size="16">👆</text>' : ''}
        <text x="65" y="102" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">${fingerOn ? 'C ↑↑ (Finger!)' : 'C (Luft)'}</text>

        <rect x="284" y="34" width="32" height="62" fill="#ffffff"/>
        <ellipse cx="300" cy="65" rx="24" ry="32" fill="#c084fc" opacity="${(Number(bOpacity) * 0.5).toFixed(2)}"/>
        <path d="M 300 32 C 318 37, 318 45, 300 50 C 318 55, 318 63, 300 68 C 318 73, 318 81, 300 86 C 318 91, 318 96, 300 98" fill="none" stroke="#7e22ce" stroke-width="3"/>
        <text x="300" y="106" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#6b21a8">Spule L</text>

        <rect x="132" y="8" width="100" height="22" rx="7" fill="#f8fafc" stroke="#cbd5e1"/>
        <text x="182" y="23" text-anchor="middle" font-size="10" font-weight="bold" fill="#0f172a">${arrowDir}</text>

        <!-- Bottom half: Resonance curve for S-Bahn Taster -->
        <line x1="35" y1="176" x2="335" y2="176" stroke="#334155" stroke-width="1.5"/>
        <path d="M 45 174 Q ${peakX - 35} 172, ${peakX} 126 Q ${peakX + 35} 172, 325 174" fill="none" stroke="${fingerOn ? '#ea580c' : '#16a34a'}" stroke-width="3"/>
        <line x1="185" y1="122" x2="185" y2="176" stroke="#0284c7" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="185" cy="${currentAtFe}" r="5" fill="#dc2626"/>
        <text x="185" y="190" text-anchor="middle" font-size="9.5" font-weight="bold" fill="#0369a1">Erreger f_E (fest) · ${fingerOn ? 'Strom fällt ab ⇒ TÜR AUF!' : 'Resonanz (I maximal)'}</text>
      </svg>`;

      if (fingerOn) {
        insight.innerHTML = `<strong>👆 Finger am S-Bahn-Taster (Abi 2020 B!):</strong> Wasser (ε<sub>r</sub> ≈ 80) erhöht C ⇒ <strong>Eigenfrequenz f₀ sinkt nach links</strong> ⇒ f<sub>E</sub> trifft den Peak nicht mehr ⇒ Strom bricht ein ⇒ <strong>S-Bahn-Tür öffnet!</strong>`;
      } else if (frac < 0.08 || frac > 0.92) {
        insight.innerHTML = '<strong>t ≈ 0:</strong> 100 % Energie im elektrischen Feld des Kondensators (U = +U<sub>max</sub>, I = 0).';
      } else if (frac < 0.22) {
        insight.innerHTML = '<strong>0 → T/4 (Entladen):</strong> Kondensator treibt Strom durch Spule; Magnetfeld wächst (Selbstinduktion bremst!).';
      } else if (frac <= 0.28) {
        insight.innerHTML = '<strong>t ≈ T/4:</strong> Kondensator leer (U = 0), aber maximaler Strom &amp; 100 % magnetische Energie in der Spule!';
      } else if (frac < 0.46) {
        insight.innerHTML = '<strong>T/4 → T/2 (Umladen!):</strong> Magnetfeld bricht zusammen ⇒ Selbstinduktion treibt Strom WEITER und lädt Kondensator umgepolt auf!';
      } else if (frac <= 0.54) {
        insight.innerHTML = '<strong>t ≈ T/2 (Halbe Periode):</strong> Kondensator umgepolt voll geladen (U = −U<sub>max</sub>, I = 0). Jetzt schwingt alles rückwärts!';
      } else {
        insight.innerHTML = '<strong>T/2 → T (Rückschwung):</strong> Strom fließt entgegengesetzt und lädt den Kondensator zurück in die Ausgangspolung.';
      }
    };

    sT.addEventListener('input', update);
    stepBtn.addEventListener('click', () => { sT.value = (Number(sT.value) + 12.5) % 100; update(); });
    fingerBtn.addEventListener('click', () => {
      fingerOn = !fingerOn;
      fingerBtn.classList.toggle('active', fingerOn);
      fingerBtn.textContent = fingerOn ? '👆 Finger an S-Bahn-Taster: AN!' : '👆 Finger an S-Bahn-Taster: AUS';
      update();
    });
    playBtn.addEventListener('click', () => {
      playing = !playing;
      playBtn.textContent = playing ? '⏸ Pause' : '▶ Schwingung starten';
      if (playing) {
        timer = setInterval(() => {
          if (!document.getElementById('sim-t')) { clearInterval(timer); return; }
          sT.value = (Number(sT.value) + 1) % 100;
          update();
        }, 60);
        this._timers.push(timer);
      } else if (timer) {
        clearInterval(timer);
        timer = null;
      }
    });
    update();
  }
};
