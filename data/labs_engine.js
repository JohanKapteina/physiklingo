// ==================== 6 REAL-TIME 60FPS ANIMATED Q1 & Q2 PHYSICS LABS ====================
window.LABS_ENGINE = (() => {
  'use strict';

  const activeLoops = [];

  function registerLoop(canvas, drawFn) {
    let running = true;
    const loop = {
      stop() { running = false; }
    };
    activeLoops.push(loop);

    function frame(ts) {
      if (!running || !document.body.contains(canvas)) return;
      // Only draw if canvas is visible (offsetParent !== null)
      if (canvas.offsetParent !== null) {
        drawFn(ts / 1000);
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function setupHiDPI(canvas, w, h) {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.aspectRatio = `${w} / ${h}`;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function drawArrow(ctx, x1, y1, x2, y2, color, width = 2.4) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 2) return;
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(ang - 0.42), y2 - 8 * Math.sin(ang - 0.42));
    ctx.lineTo(x2 - 8 * Math.cos(ang + 0.42), y2 - 8 * Math.sin(ang + 0.42));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // -------------------- LAB 1: GRAVITATION, KEPLER & TRANSIT --------------------
  function mountLabGrav(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 1 · Q1 Gravitation</div>
            <h3>🪐 Planetenbahn, 3. Kepler &amp; Exoplaneten-Transit</h3>
          </div>
          <div class="chip-row" id="grav-modes">
            <button class="y-chip active" data-mode="orbit">Kreisbahn (v ~ 1/√r)</button>
            <button class="y-chip" data-mode="ellipse">Ellipse (Perihel/Aphel)</button>
            <button class="y-chip" data-mode="transit">Transit-Kurve (Kepler-90)</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap"><canvas id="cvs-grav"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span>Bahnradius Planet 2 (r)</span><span class="val" id="val-grav-r">1,40 AE</span></div>
              <input type="range" class="yuno-slider" id="sld-grav-r" min="0.55" max="1.80" step="0.05" value="1.40"/>
            </div>
            <div class="slider-block">
              <div class="slider-label"><span>Planetengröße (Transit)</span><span class="val" id="val-grav-rp">1,0× Jupiter</span></div>
              <input type="range" class="yuno-slider" id="sld-grav-rp" min="0.4" max="1.8" step="0.1" value="1.0"/>
            </div>
            <div class="live-readout" id="readout-grav"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-grav');
    const ctx = setupHiDPI(canvas, 460, 270);
    const sR = root.querySelector('#sld-grav-r');
    const sRp = root.querySelector('#sld-grav-rp');
    const readout = root.querySelector('#readout-grav');
    let mode = 'orbit';

    root.querySelectorAll('#grav-modes .y-chip').forEach(b => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#grav-modes .y-chip').forEach(x => x.classList.toggle('active', x === b));
        updateText();
      });
    });

    function updateText() {
      const r = Number(sR.value);
      const rp = Number(sRp.value);
      const vRel = 1 / Math.sqrt(r);
      const tRel = Math.pow(r, 1.5);
      const dip = (0.0075 * rp * rp * 100).toFixed(2).replace('.', ',');
      root.querySelector('#val-grav-r').textContent = `${r.toFixed(2).replace('.', ',')} AE`;
      root.querySelector('#val-grav-rp').textContent = `${rp.toFixed(1).replace('.', ',')}× Jupiter`;

      if (mode === 'orbit') {
        readout.innerHTML = `<strong>Direkt sichtbar:</strong> Bei <strong>$r = ${r.toFixed(2).replace('.', ',')}\\,\\text{AE}$</strong> läuft der grüne Planet mit <strong>${(vRel * 100).toFixed(0)} %</strong> des Erdtempos ($v \\propto \\frac{1}{\\sqrt{r}}$) und braucht <strong>${tRel.toFixed(2).replace('.', ',')} Jahre</strong> pro Umlauf ($T = \\sqrt{r^3}$).`;
      } else if (mode === 'ellipse') {
        readout.innerHTML = `<strong>Drehimpulserhaltung ($v_1 \\cdot r_1 = v_2 \\cdot r_2$):</strong> Nah am Stern (Perihel) zieht die Gravitation maximal $\\Rightarrow$ der Komet rast vorbei! Ganz außen (Aphel) kriecht er langsam herum.`;
      } else {
        readout.innerHTML = `<strong>Transitmethode (Abi 2020 A):</strong> Der Planet blockiert die Fläche $\\pi r_P^2$ $\\Rightarrow$ Helligkeit fällt um $\\frac{\\Delta S}{S_0} = \\frac{r_P^2}{r_S^2} \\approx ${dip}\\,\\%$!`;
      }
      if (window.renderPhysicsMath) window.renderPhysicsMath(readout);
    }
    sR.addEventListener('input', updateText);
    sRp.addEventListener('input', updateText);
    updateText();

    let ellAngle = 0;
    let lastT = 0;
    registerLoop(canvas, (t) => {
      const dt = Math.min(0.05, lastT ? t - lastT : 0.016);
      lastT = t;
      const r = Number(sR.value);
      const rp = Number(sRp.value);

      ctx.clearRect(0, 0, 460, 270);
      ctx.fillStyle = '#0B1220';
      ctx.fillRect(0, 0, 460, 270);

      // Subtle starfield
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (let i = 0; i < 24; i++) {
        ctx.fillRect((i * 73) % 455, (i * 47) % 260, 1.5, 1.5);
      }

      if (mode === 'orbit') {
        const cx = 230, cy = 136;
        // Star glow
        const grad = ctx.createRadialGradient(cx, cy, 4, cx, cy, 34);
        grad.addColorStop(0, '#FEF08A');
        grad.addColorStop(0.5, '#F59E0B');
        grad.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(cx, cy, 34, 0, Math.PI * 2); ctx.fill();

        // Earth reference orbit (r=1 -> 66px)
        const r1 = 66;
        ctx.strokeStyle = 'rgba(56,189,248,0.35)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.arc(cx, cy, r1, 0, Math.PI * 2); ctx.stroke();

        // Planet 2 orbit
        const r2 = r * 66;
        ctx.strokeStyle = 'rgba(52,211,153,0.45)';
        ctx.beginPath(); ctx.arc(cx, cy, r2, 0, Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);

        // Earth moving (omega = 1.2)
        const a1 = t * 1.15;
        const ex = cx + Math.cos(a1) * r1;
        const ey = cy + Math.sin(a1) * r1;
        ctx.fillStyle = '#38BDF8';
        ctx.beginPath(); ctx.arc(ex, ey, 6.5, 0, Math.PI * 2); ctx.fill();

        // Planet 2 moving (Kepler: omega ~ r^(-1.5))
        const a2 = t * (1.15 / Math.pow(r, 1.5));
        const px = cx + Math.cos(a2) * r2;
        const py = cy + Math.sin(a2) * r2;
        ctx.fillStyle = '#34D399';
        ctx.beginPath(); ctx.arc(px, py, 8, 0, Math.PI * 2); ctx.fill();

        // Force & Velocity arrows on Planet 2
        const fLen = Math.min(48, 28 / (r * r) + 12);
        drawArrow(ctx, px, py, px - Math.cos(a2) * fLen, py - Math.sin(a2) * fLen, '#FB7185', 2.4);
        const vLen = 36 / Math.sqrt(r);
        drawArrow(ctx, px, py, px - Math.sin(a2) * vLen, py + Math.cos(a2) * vLen, '#34D399', 2.4);

        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 11px -apple-system, sans-serif';
        ctx.fillText('● Blau: Erde (1 AE) · ● Grün: Planet 2 · Rot: F_G = F_R', 14, 254);
      } else if (mode === 'ellipse') {
        const cx = 250, cy = 132, a = 155, b = 82;
        const f = Math.sqrt(a * a - b * b); // focal offset
        const sx = cx - f, sy = cy;

        // Orbit ellipse
        ctx.strokeStyle = 'rgba(56,189,248,0.45)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(cx, cy, a, b, 0, 0, Math.PI * 2); ctx.stroke();

        // Star at left focus
        const grad = ctx.createRadialGradient(sx, sy, 3, sx, sy, 28);
        grad.addColorStop(0, '#FEF08A'); grad.addColorStop(0.5, '#F59E0B'); grad.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(sx, sy, 28, 0, Math.PI * 2); ctx.fill();

        // Advance angle inversely proportional to distance^2 (Kepler's 2nd law!)
        const curX = cx + a * Math.cos(ellAngle);
        const curY = cy + b * Math.sin(ellAngle);
        const dist = Math.hypot(curX - sx, curY - sy);
        const speed = 26000 / (dist * dist + 1400);
        ellAngle += dt * speed;

        const px = cx + a * Math.cos(ellAngle);
        const py = cy + b * Math.sin(ellAngle);
        const tx = -a * Math.sin(ellAngle), ty = b * Math.cos(ellAngle);
        const tNorm = Math.hypot(tx, ty);
        const vVis = Math.min(62, 5200 / (dist + 30));

        ctx.fillStyle = '#38BDF8';
        ctx.beginPath(); ctx.arc(px, py, 7.5, 0, Math.PI * 2); ctx.fill();
        drawArrow(ctx, px, py, px + (tx / tNorm) * vVis, py + (ty / tNorm) * vVis, '#34D399', 2.6);
        const dx = sx - px, dy = sy - py, dN = Math.hypot(dx, dy);
        drawArrow(ctx, px, py, px + (dx / dN) * Math.min(48, 3200 / dist), py + (dy / dN) * Math.min(48, 3200 / dist), '#FB7185', 2.2);

        ctx.fillStyle = '#94A3B8';
        ctx.font = 'bold 11px -apple-system, sans-serif';
        ctx.fillText('Perihel (schnell!)', 40, 136);
        ctx.fillText('Aphel (langsam)', 350, 136);
      } else {
        // Transit mode
        const sx = 230, sy = 88, sr = 54;
        const grad = ctx.createRadialGradient(sx, sy, 10, sx, sy, sr + 14);
        grad.addColorStop(0, '#FEF9C3'); grad.addColorStop(0.75, '#F59E0B'); grad.addColorStop(1, 'rgba(245,158,11,0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(sx, sy, sr + 14, 0, Math.PI * 2); ctx.fill();

        const phase = (t * 0.28) % 1; // 0..1 across screen
        const px = 45 + phase * 370;
        const pRad = 8 * rp;

        // Planet silhouette
        ctx.fillStyle = '#0F172A';
        ctx.strokeStyle = '#38BDF8';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(px, sy, pRad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        // Light curve box at bottom
        ctx.fillStyle = 'rgba(255,255,255,0.06)';
        ctx.fillRect(30, 174, 400, 78);
        ctx.strokeStyle = '#64748B';
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(45, 240); ctx.lineTo(415, 240); ctx.stroke();

        const dipPx = Math.min(46, 16 * rp * rp);
        ctx.strokeStyle = '#34D399';
        ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = 45; x <= 415; x += 3) {
          const dist = Math.abs(x - sx);
          let drop = 0;
          if (dist < sr - pRad) drop = dipPx;
          else if (dist < sr + pRad) drop = dipPx * (1 - (dist - (sr - pRad)) / (2 * pRad));
          const y = 190 + drop;
          if (x === 45) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Current readout dot
        const curDist = Math.abs(px - sx);
        let curDrop = 0;
        if (curDist < sr - pRad) curDrop = dipPx;
        else if (curDist < sr + pRad) curDrop = dipPx * (1 - (curDist - (sr - pRad)) / (2 * pRad));
        ctx.fillStyle = '#FBBF24';
        ctx.beginPath(); ctx.arc(px, 190 + curDrop, 5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'bold 11px -apple-system, sans-serif';
        ctx.fillText('Relative Sternhelligkeit S / S₀ (Transit-Delle ~ r_Planet²)', 48, 168);
      }
    });
  }

  // -------------------- LAB 2: PLATTENKONDENSATOR, SCHALTUNGEN & RC-ENTLADUNG --------------------
  function mountLabCap(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 2 · Q1 Elektrisches Feld &amp; Schaltungen</div>
            <h3>⚡ Plattenkondensator, Parallel- &amp; Reihenschaltung &amp; RC-Entladung</h3>
          </div>
          <div class="chip-row" id="cap-modes">
            <button class="y-chip active" data-mode="conn">🔋 Batterie AN</button>
            <button class="y-chip" data-mode="iso">✂️ Abgetrennt</button>
            <button class="y-chip" data-mode="par">🔀 Parallel</button>
            <button class="y-chip" data-mode="ser">⛓️ Reihe</button>
            <button class="y-chip" data-mode="rc">📉 RC-Entladung</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap light"><canvas id="cvs-cap"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span id="lbl-cap-1">Plattenabstand d</span><span class="val" id="val-cap-d">5,0 mm</span></div>
              <input type="range" class="yuno-slider" id="sld-cap-d" min="2.5" max="10" step="0.5" value="5"/>
            </div>
            <div class="slider-block">
              <div class="slider-label"><span id="lbl-cap-2">Dielektrikum (ε_r)</span><span class="val" id="val-cap-er">Luft (ε_r = 1)</span></div>
              <input type="range" class="yuno-slider" id="sld-cap-er" min="1" max="3" step="1" value="1"/>
            </div>
            <div class="slider-block">
              <div class="slider-label"><span id="lbl-cap-3">Widerstand R (für RC)</span><span class="val" id="val-cap-r">2,0 kΩ</span></div>
              <input type="range" class="yuno-slider" id="sld-cap-r" min="0.5" max="5.0" step="0.5" value="2.0"/>
            </div>
            <div class="live-readout" id="readout-cap"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-cap');
    const ctx = setupHiDPI(canvas, 460, 265);
    const sD = root.querySelector('#sld-cap-d');
    const sEr = root.querySelector('#sld-cap-er');
    const sR = root.querySelector('#sld-cap-r');
    const lbl1 = root.querySelector('#lbl-cap-1');
    const lbl2 = root.querySelector('#lbl-cap-2');
    const lbl3 = root.querySelector('#lbl-cap-3');
    const readout = root.querySelector('#readout-cap');
    let mode = 'conn';

    const erMap = {
      1: { val: 1, name: 'Luft (ε_r = 1)', fill: 'rgba(241,245,249,0.5)' },
      2: { val: 5, name: 'Glas (ε_r = 5)', fill: 'rgba(186,230,253,0.55)' },
      3: { val: 80, name: 'Finger/Wasser (ε_r = 80)', fill: 'rgba(59,130,246,0.28)' }
    };

    function getCircuitParams() {
      // Map the 3 sliders cleanly to C1 (1..8 µF), C2 (2..8 µF), U_ges (6..24 V)
      const c1 = Math.round(((Number(sD.value) - 2.5) / 7.5) * 7 + 1); // 1..8 µF
      const c2Map = { 1: 2, 2: 4, 3: 6 };
      const c2 = c2Map[Number(sEr.value)] || 4; // 2, 4, 6 µF
      const uGes = Math.round(Number(sR.value) * 6); // 3..30 V (default 12 V)
      return { c1, c2, uGes };
    }

    root.querySelectorAll('#cap-modes .y-chip').forEach(b => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#cap-modes .y-chip').forEach(x => x.classList.toggle('active', x === b));
        updateText();
      });
    });

    function updateText() {
      if (mode === 'par' || mode === 'ser') {
        const { c1, c2, uGes } = getCircuitParams();
        lbl1.textContent = 'Kondensator C₁';
        lbl2.textContent = 'Kondensator C₂';
        lbl3.textContent = 'Gesamtspannung U_ges';
        root.querySelector('#val-cap-d').textContent = `${c1} µF`;
        root.querySelector('#val-cap-er').textContent = `${c2} µF`;
        root.querySelector('#val-cap-r').textContent = `${uGes} V`;

        if (mode === 'par') {
          const cGes = c1 + c2;
          const q1 = c1 * uGes;
          const q2 = c2 * uGes;
          const qGes = q1 + q2;
          readout.innerHTML = `<strong>Parallelschaltung ($U_1 = U_2 = ${uGes}\\,\\text{V}$):</strong> $C_{\\text{ges}} = C_1 + C_2 = ${cGes}\\,\\mu\\text{F}$! Wie eine <strong>größere Plattenfläche $A_{\\text{ges}}$</strong>: Ladungen addieren sich ($Q_{\\text{ges}} = ${q1} + ${q2} = ${qGes}\\,\\mu\\text{C}$)!`;
        } else {
          const cGes = (c1 * c2) / (c1 + c2);
          const qGes = cGes * uGes;
          const u1 = qGes / c1;
          const u2 = qGes / c2;
          readout.innerHTML = `<strong>Reihenschaltung ($Q_1 = Q_2 = ${qGes.toFixed(1).replace('.', ',')}\\,\\mu\\text{C}$):</strong> $C_{\\text{ges}} = \\frac{C_1\\cdot C_2}{C_1+C_2} = ${cGes.toFixed(2).replace('.', ',')}\\,\\mu\\text{F}$ (kleiner als jeder Einzelkondensator!). Spannungen teilen sich umgekehrt auf: $U_1 = ${u1.toFixed(1).replace('.', ',')}\\,\\text{V}$, $U_2 = ${u2.toFixed(1).replace('.', ',')}\\,\\text{V}$ — am <strong>kleineren $C$</strong> liegt die <strong>größere Spannung</strong>!`;
        }
        if (window.renderPhysicsMath) window.renderPhysicsMath(readout);
        return;
      }

      lbl1.textContent = 'Plattenabstand d';
      lbl2.textContent = 'Dielektrikum (ε_r)';
      lbl3.textContent = 'Widerstand R (für RC)';

      const d = Number(sD.value);
      const er = erMap[Number(sEr.value)];
      const R = Number(sR.value);
      const cRel = (5 / d) * er.val;
      const uRel = mode === 'iso' ? (10 / cRel) : 10;
      const qRel = mode === 'iso' ? 10 : (10 * cRel);
      const tau = (R * (5 / d)).toFixed(1).replace('.', ',');

      root.querySelector('#val-cap-d').textContent = `${d.toFixed(1).replace('.', ',')} mm`;
      root.querySelector('#val-cap-er').textContent = er.name;
      root.querySelector('#val-cap-r').textContent = `${R.toFixed(1).replace('.', ',')} kΩ`;

      if (mode === 'conn') {
        readout.innerHTML = `<strong>Batterie AN ($U = 10\\,\\text{V}$ fest):</strong> Kapazität <strong>$C = ${cRel.toFixed(1).replace('.', ',')}\\times$</strong> $\\Rightarrow$ Gespeicherte Ladung <strong>$Q = ${qRel.toFixed(1).replace('.', ',')}\\times$</strong>. ${er.val > 1 ? 'Das Dielektrikum polarisiert sich und zieht extra Ladung auf die Platten!' : 'Kleineres $d$ zieht mehr Ladung an!'}`;
      } else if (mode === 'iso') {
        readout.innerHTML = `<strong>Abgetrennt ($Q$ fest gefangen!):</strong> $C = ${cRel.toFixed(1).replace('.', ',')}\\times \\Rightarrow$ Spannung springt auf <strong>$U = ${uRel.toFixed(2).replace('.', ',')}\\,\\text{V}$</strong>! Ziehst du die Platten auseinander ($d\\uparrow$), leistest du Arbeit $\\Rightarrow U$ steigt!`;
      } else {
        readout.innerHTML = `<strong>RC-Entladung:</strong> Zeitkonstante <strong>$\\tau = R\\cdot C \\approx ${tau}\\,\\text{s}$</strong>. Nach exakt einer Zeitkonstante $\\tau$ sind noch <strong>$36{,}8\\,\\%$</strong> von $U_0$ übrig — größeres $R$ oder $C$ dehnt die Kurve!`;
      }
      if (window.renderPhysicsMath) window.renderPhysicsMath(readout);
    }
    [sD, sEr, sR].forEach(el => el.addEventListener('input', updateText));
    updateText();

    registerLoop(canvas, (t) => {
      const d = Number(sD.value);
      const er = erMap[Number(sEr.value)];
      const R = Number(sR.value);
      ctx.clearRect(0, 0, 460, 265);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 460, 265);

      if (mode === 'par') {
        const { c1, c2, uGes } = getCircuitParams();
        const cGes = c1 + c2;
        const q1 = c1 * uGes, q2 = c2 * uGes;

        // Battery on left
        ctx.fillStyle = '#10B981'; ctx.fillRect(22, 95, 58, 46);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(`U = ${uGes} V`, 28, 122);

        // Top & bottom parallel bus wires
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(51, 95); ctx.lineTo(51, 40); ctx.lineTo(355, 40);
        ctx.moveTo(51, 141); ctx.lineTo(51, 198); ctx.lineTo(355, 198);
        // Branch 1 (x = 185)
        ctx.moveTo(185, 40); ctx.lineTo(185, 98);
        ctx.moveTo(185, 134); ctx.lineTo(185, 198);
        // Branch 2 (x = 355)
        ctx.moveTo(355, 40); ctx.lineTo(355, 98);
        ctx.moveTo(355, 134); ctx.lineTo(355, 198);
        ctx.stroke();

        // Junction dots
        ctx.fillStyle = '#0F172A';
        [[185, 40], [185, 198]].forEach(([jx, jy]) => {
          ctx.beginPath(); ctx.arc(jx, jy, 4, 0, Math.PI * 2); ctx.fill();
        });

        // Capacitor 1 & 2 plates (plate width scales visually with C1/C2!)
        const w1 = 24 + c1 * 5.5;
        const w2 = 24 + c2 * 5.5;
        [
          { x: 185, w: w1, label: `C₁ = ${c1} µF`, q: q1, col: '#EF4444' },
          { x: 355, w: w2, label: `C₂ = ${c2} µF`, q: q2, col: '#2563EB' }
        ].forEach(cap => {
          ctx.fillStyle = '#EF4444'; ctx.fillRect(cap.x - cap.w / 2, 98, cap.w, 8);
          ctx.fillStyle = '#2563EB'; ctx.fillRect(cap.x - cap.w / 2, 126, cap.w, 8);
          // Electric field arrows between plates
          for (let k = -1; k <= 1; k++) {
            drawArrow(ctx, cap.x + k * (cap.w * 0.28), 107, cap.x + k * (cap.w * 0.28), 125, 'rgba(0,113,227,0.65)', 1.5);
          }
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px sans-serif';
          ctx.fillText(cap.label, cap.x - 28, 86);
          ctx.fillStyle = '#047857'; ctx.font = 'bold 10.5px sans-serif';
          ctx.fillText(`U = ${uGes} V · Q = ${cap.q} µC`, cap.x - 52, 154);
        });

        // Animated charge pulses splitting into BOTH branches
        const p = (t * 0.65) % 1;
        ctx.fillStyle = '#F59E0B';
        ctx.beginPath(); ctx.arc(51 + p * 134, 40, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(185 + p * 170, 40, 4, 0, Math.PI * 2); ctx.fill();

        // Bottom summary banner
        ctx.fillStyle = '#ECFDF5'; ctx.fillRect(14, 214, 432, 40);
        ctx.strokeStyle = '#10B981'; ctx.lineWidth = 1.5; ctx.strokeRect(14, 214, 432, 40);
        ctx.fillStyle = '#065F46'; ctx.font = 'bold 11.5px -apple-system, sans-serif';
        ctx.fillText(`Parallel = größere Gesamtfläche A ⇒ C_ges = C₁ + C₂ = ${cGes} µF`, 36, 231);
        ctx.font = '600 10.5px -apple-system, sans-serif';
        ctx.fillText(`Gleiche Spannung U₁ = U₂ = ${uGes} V  |  Ladung teilt sich: Q_ges = ${q1 + q2} µC`, 52, 247);
      } else if (mode === 'ser') {
        const { c1, c2, uGes } = getCircuitParams();
        const cGes = (c1 * c2) / (c1 + c2);
        const qGes = cGes * uGes;
        const u1 = qGes / c1;
        const u2 = qGes / c2;

        // Battery on left
        ctx.fillStyle = '#10B981'; ctx.fillRect(16, 86, 56, 46);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(`U = ${uGes} V`, 22, 113);

        // Single series loop (wire meets plate centers at y = 82)!
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(44, 86); ctx.lineTo(44, 82); ctx.lineTo(160, 82); // to C1 left
        ctx.moveTo(192, 82); ctx.lineTo(286, 82); // ISOLATED MIDDLE WIRE!
        ctx.moveTo(318, 82); ctx.lineTo(422, 82); ctx.lineTo(422, 186); ctx.lineTo(44, 186); ctx.lineTo(44, 132);
        ctx.stroke();

        // Highlight the ISOLATED middle section (reason why Q1 = Q2!)
        ctx.fillStyle = 'rgba(245, 158, 11, 0.14)';
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 1.6; ctx.setLineDash([5, 4]);
        ctx.fillRect(184, 18, 110, 124);
        ctx.strokeRect(184, 18, 110, 124);
        ctx.setLineDash([]);
        ctx.fillStyle = '#B45309'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText('Isolierte Mitte', 202, 33);
        ctx.fillText('⇒ Influenz: Q₁ = Q₂!', 190, 136);

        // Capacitor 1 (x = 160..192) & Capacitor 2 (x = 286..318)
        const h1 = 36 + c1 * 4.5;
        const h2 = 36 + c2 * 4.5;
        [
          { xl: 160, xr: 192, h: h1, label: `C₁ = ${c1} µF`, u: u1 },
          { xl: 286, xr: 318, h: h2, label: `C₂ = ${c2} µF`, u: u2 }
        ].forEach(cap => {
          const yTop = 82 - cap.h / 2;
          ctx.fillStyle = '#EF4444'; ctx.fillRect(cap.xl, yTop, 7, cap.h);
          ctx.fillStyle = '#2563EB'; ctx.fillRect(cap.xr - 7, yTop, 7, cap.h);
          ctx.fillStyle = '#0F172A'; ctx.font = 'bold 10.5px sans-serif';
          ctx.fillText(cap.label, cap.xl - 6, yTop - 6);
          ctx.fillStyle = '#E11D48'; ctx.font = 'bold 11px sans-serif';
          ctx.fillText(`U = ${cap.u.toFixed(1).replace('.', ',')} V`, cap.xl - 8, yTop + cap.h + 15);
        });

        // Voltage split visual bar!
        const barX = 94, barW = 310, barY = 152;
        const wU1 = barW * (u1 / uGes);
        ctx.fillStyle = '#EF4444'; ctx.fillRect(barX, barY, wU1, 14);
        ctx.fillStyle = '#2563EB'; ctx.fillRect(barX + wU1, barY, barW - wU1, 14);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 9.5px sans-serif';
        if (wU1 > 44) ctx.fillText(`U₁=${u1.toFixed(1).replace('.', ',')}V`, barX + 6, barY + 10.5);
        if (barW - wU1 > 44) ctx.fillText(`U₂=${u2.toFixed(1).replace('.', ',')}V`, barX + wU1 + 6, barY + 10.5);

        // Bottom summary banner
        ctx.fillStyle = '#FFF1F2'; ctx.fillRect(14, 214, 432, 40);
        ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 1.5; ctx.strokeRect(14, 214, 432, 40);
        ctx.fillStyle = '#9F1239'; ctx.font = 'bold 11.5px -apple-system, sans-serif';
        ctx.fillText(`Reihe = größerer Abstand d ⇒ C_ges = ${cGes.toFixed(2).replace('.', ',')} µF (kleiner als C₁ & C₂!)`, 28, 231);
        ctx.font = '600 10.5px -apple-system, sans-serif';
        ctx.fillText(`Gleiche Ladung Q₁ = Q₂ = ${qGes.toFixed(1).replace('.', ',')} µC  |  Spannung teilt sich: U₁ + U₂ = ${uGes} V`, 40, 247);
      } else if (mode !== 'rc') {
        const gap = d * 21;
        const xL = 230 - gap / 2;
        const xR = 230 + gap / 2;
        const cRel = (5 / d) * er.val;
        const uRel = mode === 'iso' ? 10 / cRel : 10;
        const eStrength = uRel / (d / 5);

        // Dielectric fill & animated dipoles
        ctx.fillStyle = er.fill;
        ctx.fillRect(xL + 14, 42, gap - 14, 165);
        if (er.val > 1) {
          const cols = Math.max(2, Math.floor((gap - 30) / 36));
          for (let c = 0; c < cols; c++) {
            for (let row = 0; row < 4; row++) {
              const dx = xL + 30 + c * ((gap - 46) / Math.max(1, cols - 1));
              const dy = 66 + row * 38;
              const wiggle = Math.sin(t * 3 + c + row) * 0.08;
              ctx.save();
              ctx.translate(dx, dy);
              ctx.rotate(wiggle);
              ctx.fillStyle = '#2563EB';
              ctx.beginPath(); ctx.arc(-6, 0, 5, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#EF4444';
              ctx.beginPath(); ctx.arc(6, 0, 5, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#fff'; ctx.font = 'bold 8px sans-serif';
              ctx.fillText('−', -8.5, 2.8); ctx.fillText('+', 3.5, 2.8);
              ctx.restore();
            }
          }
        }

        // Field lines with animated pulse
        const lines = Math.min(7, Math.max(2, Math.round(eStrength * 0.35) + 2));
        for (let i = 0; i < lines; i++) {
          const y = 58 + i * (134 / Math.max(1, lines - 1));
          drawArrow(ctx, xL + 18, y, xR - 8, y, 'rgba(0,113,227,0.72)', 2);
          // Moving test charge dot along line
          const prog = (t * 0.55 + i * 0.17) % 1;
          ctx.fillStyle = '#0071E3';
          ctx.beginPath();
          ctx.arc(xL + 18 + prog * (gap - 30), y, 3, 0, Math.PI * 2);
          ctx.fill();
        }

        // Plates
        ctx.fillStyle = '#EF4444';
        ctx.fillRect(xL, 38, 14, 174);
        ctx.fillStyle = '#2563EB';
        ctx.fillRect(xR, 38, 14, 174);

        // Battery / open switch wire top
        ctx.strokeStyle = '#334155';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(xL + 7, 38); ctx.lineTo(xL + 7, 18); ctx.lineTo(198, 18);
        ctx.moveTo(xR + 7, 38); ctx.lineTo(xR + 7, 18); ctx.lineTo(262, 18);
        ctx.stroke();

        if (mode === 'conn') {
          ctx.fillStyle = '#10B981';
          ctx.fillRect(198, 8, 64, 20);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif';
          ctx.fillText('U = 10 V', 209, 22);
        } else {
          ctx.strokeStyle = '#E11D48'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(205, 18); ctx.lineTo(248, 7); ctx.stroke();
          ctx.fillStyle = '#E11D48'; ctx.font = 'bold 10px sans-serif';
          ctx.fillText('Offen (Q fest)', 202, 34);
        }

        // Bottom metric pills
        ctx.fillStyle = '#F2F2F7';
        ctx.fillRect(18, 226, 424, 28);
        ctx.fillStyle = '#1D1D1F';
        ctx.font = 'bold 11.5px -apple-system, sans-serif';
        ctx.fillText(`C = ${cRel.toFixed(1).replace('.', ',')}×   |   U = ${uRel.toFixed(2).replace('.', ',')} V   |   E = ${(eStrength).toFixed(1).replace('.', ',')}×`, 78, 244);
      } else {
        // Live animated RC discharge curve
        const tau = R * (5 / d);
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(46, 26); ctx.lineTo(46, 222); ctx.lineTo(435, 222); ctx.stroke();

        ctx.strokeStyle = '#0071E3'; ctx.lineWidth = 3.2;
        ctx.beginPath();
        for (let px = 46; px <= 430; px += 3) {
          const sec = ((px - 46) / 384) * 10;
          const u = Math.exp(-sec / tau);
          const py = 222 - u * 180;
          if (px === 46) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();

        // Mark tau
        const tauX = 46 + (tau / 10) * 384;
        if (tauX < 425) {
          const tauY = 222 - Math.exp(-1) * 180;
          ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 4]);
          ctx.beginPath(); ctx.moveTo(tauX, tauY); ctx.lineTo(tauX, 222); ctx.moveTo(46, tauY); ctx.lineTo(tauX, tauY); ctx.stroke();
          ctx.setLineDash([]);
          ctx.fillStyle = '#D97706';
          ctx.beginPath(); ctx.arc(tauX, tauY, 5, 0, Math.PI * 2); ctx.fill();
          ctx.font = 'bold 11px sans-serif';
          ctx.fillText(`τ = ${tau.toFixed(1).replace('.', ',')} s (37%)`, Math.min(315, tauX + 8), tauY - 8);
        }

        // Moving dot
        const curSec = (t * 1.8) % 10;
        const dotX = 46 + (curSec / 10) * 384;
        const dotY = 222 - Math.exp(-curSec / tau) * 180;
        ctx.fillStyle = '#10B981';
        ctx.beginPath(); ctx.arc(dotX, dotY, 6.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#515154'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('U(t)', 14, 34);
        ctx.fillText('Zeit t (0 bis 10 s)', 335, 245);
      }
    });
  }

  // -------------------- LAB 3: MASSENSPEKTROMETER & WIEN-FILTER --------------------
  function mountLabMag(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 3 · Q1 Magnetfeld &amp; Teilchen</div>
            <h3>🔬 Fliegende Ionen: Massenspektrometer (Abi C) &amp; Wien-Filter</h3>
          </div>
          <div class="chip-row" id="mag-modes">
            <button class="y-chip active" data-mode="spectro">🔬 Massenspektrometer (4 Ionen)</button>
            <button class="y-chip" data-mode="wien">⚖️ Wien-Filter (E ⊥ B)</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap"><canvas id="cvs-mag"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span>Elektrisches Feld E</span><span class="val" id="val-mag-e">1,5 kV/m</span></div>
              <input type="range" class="yuno-slider" id="sld-mag-e" min="0.6" max="2.8" step="0.1" value="1.5"/>
            </div>
            <div class="slider-block">
              <div class="slider-label"><span>Magnetfeld B</span><span class="val" id="val-mag-b">0,50 T</span></div>
              <input type="range" class="yuno-slider" id="sld-mag-b" min="0.25" max="0.90" step="0.05" value="0.50"/>
            </div>
            <div class="live-readout" id="readout-mag"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-mag');
    const ctx = setupHiDPI(canvas, 460, 270);
    const sE = root.querySelector('#sld-mag-e');
    const sB = root.querySelector('#sld-mag-b');
    const readout = root.querySelector('#readout-mag');
    let mode = 'spectro';

    root.querySelectorAll('#mag-modes .y-chip').forEach(b => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#mag-modes .y-chip').forEach(x => x.classList.toggle('active', x === b));
        updateText();
      });
    });

    function updateText() {
      const E = Number(sE.value);
      const B = Number(sB.value);
      root.querySelector('#val-mag-e').textContent = `${E.toFixed(1).replace('.', ',')} kV/m`;
      root.querySelector('#val-mag-b').textContent = `${B.toFixed(2).replace('.', ',')} T`;
      if (mode === 'spectro') {
        readout.innerHTML = `<strong>Alle 4 Argon-Bahnen live (Abi 2020 C):</strong> <span style="color:#E11D48;font-weight:800;">● Rot (Ar-40 schnell)</span> fliegt am weitesten außen ($r = \\frac{m v}{q B}$ groß); <span style="color:#0284C7;font-weight:800;">● Blau (Ar-38 langsam)</span> wird im E-Feld am stärksten abgelenkt und biegt am engsten ein!`;
      } else {
        const vFilt = (E / B).toFixed(1).replace('.', ',');
        readout.innerHTML = `<strong>Wien-Filter ($v = \\frac{E}{B} = ${vFilt}$):</strong> Nur die <span style="color:#059669;font-weight:800;">grünen Teilchen</span> erfüllen $F_E = F_L$ und treffen die Blende! Zu schnelle zieht $F_L$ weg, zu langsame $F_E$.`;
      }
      if (window.renderPhysicsMath) window.renderPhysicsMath(readout);
    }
    [sE, sB].forEach(el => el.addEventListener('input', updateText));
    updateText();

    const ions = [
      { label: 'Ar-40 schnell', m: 40, v: 2.4, color: '#FB7185' },
      { label: 'Ar-38 schnell', m: 38, v: 2.3, color: '#FBBF24' },
      { label: 'Ar-40 langsam', m: 40, v: 1.75, color: '#34D399' },
      { label: 'Ar-38 langsam', m: 38, v: 1.65, color: '#38BDF8' }
    ];

    registerLoop(canvas, (t) => {
      const E = Number(sE.value);
      const B = Number(sB.value);
      ctx.clearRect(0, 0, 460, 270);
      ctx.fillStyle = '#0B1220';
      ctx.fillRect(0, 0, 460, 270);

      if (mode === 'spectro') {
        // E-field box
        ctx.fillStyle = 'rgba(56,189,248,0.12)';
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.5;
        ctx.fillRect(62, 30, 128, 122); ctx.strokeRect(62, 30, 128, 122);
        ctx.fillStyle = '#7DD3FC'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('E-Feld ↓ (Parabel)', 78, 48);

        // B-field box
        ctx.fillStyle = 'rgba(167,139,250,0.11)';
        ctx.strokeStyle = '#A78BFA';
        ctx.fillRect(202, 22, 238, 212); ctx.strokeRect(202, 22, 238, 212);
        ctx.fillStyle = '#DDD6FE';
        ctx.fillText('B-Feld ⊙ (Kreis)', 330, 42);

        // Detector line
        ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(202, 234); ctx.lineTo(440, 234); ctx.stroke();

        // Beam entry
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(14, 72); ctx.lineTo(62, 72); ctx.stroke();

        ions.forEach((ion, idx) => {
          const yDefl = Math.min(72, (E / (ion.m * ion.v * ion.v)) * 4200);
          const rVis = Math.min(185, Math.max(40, (ion.m * ion.v / B) * 0.72));
          const xExit = 190, yExit = 72 + yDefl;
          const xHit = Math.min(432, Math.max(214, 202 + rVis * 1.15));

          // Draw path
          ctx.strokeStyle = ion.color;
          ctx.lineWidth = 2.2;
          ctx.globalAlpha = 0.75;
          ctx.beginPath();
          ctx.moveTo(62, 72);
          ctx.quadraticCurveTo(135, 72, xExit, yExit);
          ctx.quadraticCurveTo((xExit + xHit) / 2 + 18, yExit + 16, xHit, 234);
          ctx.stroke();
          ctx.globalAlpha = 1;

          // Flying glowing particle along the path!
          const p = (t * 0.42 * (ion.v / 2) + idx * 0.25) % 1;
          let px, py;
          if (p < 0.42) {
            const u = p / 0.42;
            px = 62 + u * (xExit - 62);
            py = 72 + u * u * yDefl;
          } else {
            const u = (p - 0.42) / 0.58;
            const cpx = (xExit + xHit) / 2 + 18, cpy = yExit + 16;
            px = (1 - u) * (1 - u) * xExit + 2 * (1 - u) * u * cpx + u * u * xHit;
            py = (1 - u) * (1 - u) * yExit + 2 * (1 - u) * u * cpy + u * u * 234;
          }
          ctx.fillStyle = ion.color;
          ctx.beginPath(); ctx.arc(px, py, 5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = ion.color;
          ctx.beginPath(); ctx.arc(xHit, 234, 4, 0, Math.PI * 2); ctx.fill();
        });

        ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('Detektorplatte · Links: eng (Ar-38 langsam) — Rechts: weit (Ar-40 schnell)', 36, 256);
      } else {
        // Wien Filter
        ctx.fillStyle = 'rgba(251,191,36,0.1)';
        ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 1.5;
        ctx.fillRect(72, 34, 240, 194); ctx.strokeRect(72, 34, 240, 194);
        ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Gekreuztes E-Feld (↑) & B-Feld (↓)', 106, 54);

        // Aperture slit
        ctx.fillStyle = '#64748B';
        ctx.fillRect(352, 24, 14, 92);
        ctx.fillRect(352, 146, 14, 98);
        ctx.fillStyle = '#34D399'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('Blende', 372, 134);

        const vTarget = E / B;
        const beams = [
          { v: vTarget * 0.65, color: '#FB7185', label: 'zu langsam (F_E siegt)' },
          { v: vTarget, color: '#34D399', label: 'v = E/B (geradeaus!)' },
          { v: vTarget * 1.38, color: '#38BDF8', label: 'zu schnell (F_L siegt)' }
        ];

        beams.forEach((bm, idx) => {
          const diff = (bm.v - vTarget) / vTarget; // 0 for match, >0 down, <0 up
          ctx.strokeStyle = bm.color; ctx.lineWidth = 2.4; ctx.globalAlpha = 0.7;
          ctx.beginPath(); ctx.moveTo(20, 131); ctx.lineTo(72, 131);
          const endX = Math.abs(diff) < 0.02 ? 435 : 352;
          const endY = 131 + diff * 185;
          ctx.quadraticCurveTo(210, 131, endX, endY);
          ctx.stroke();
          ctx.globalAlpha = 1;

          const u = (t * 0.55 + idx * 0.3) % 1;
          const px = 72 + u * (endX - 72);
          const py = 131 + u * u * (endY - 131);
          ctx.fillStyle = bm.color;
          ctx.beginPath(); ctx.arc(px, py, 5.2, 0, Math.PI * 2); ctx.fill();
        });

        ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('● Rot: zu langsam (oben) · ● Grün: v = E/B (durch!) · ● Blau: zu schnell (unten)', 18, 256);
      }
    });
  }

  // -------------------- LAB 4: INDUKTION, GENERATOR & TRAFO --------------------
  function mountLabInd(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 4 · Q2 Induktion</div>
            <h3>🌀 Generator, Leiterschleife &amp; Transformator (AC vs. DC)</h3>
          </div>
          <div class="chip-row" id="ind-modes">
            <button class="y-chip active" data-mode="gen">🌀 Generator (Φ &amp; U_ind)</button>
            <button class="y-chip" data-mode="loop">📦 Schleife durch B-Feld</button>
            <button class="y-chip" data-mode="trafo">🔌 Trafo: AC vs. DC</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap"><canvas id="cvs-ind"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span>Drehzahl / Tempo (ω)</span><span class="val" id="val-ind-w">1,0×</span></div>
              <input type="range" class="yuno-slider" id="sld-ind-w" min="0.4" max="2.2" step="0.1" value="1.0"/>
            </div>
            <div class="chip-row" id="trafo-acdc" style="display:none;">
              <button class="y-chip active" id="btn-trafo-ac">〜 Wechselstrom (AC)</button>
              <button class="y-chip" id="btn-trafo-dc">⎓ Gleichstrom (DC)</button>
            </div>
            <div class="live-readout" id="readout-ind"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-ind');
    const ctx = setupHiDPI(canvas, 460, 265);
    const sW = root.querySelector('#sld-ind-w');
    const readout = root.querySelector('#readout-ind');
    const trafoRow = root.querySelector('#trafo-acdc');
    let mode = 'gen';
    let isAC = true;

    root.querySelectorAll('#ind-modes .y-chip').forEach(b => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#ind-modes .y-chip').forEach(x => x.classList.toggle('active', x === b));
        trafoRow.style.display = mode === 'trafo' ? 'flex' : 'none';
        updateText();
      });
    });

    root.querySelector('#btn-trafo-ac').addEventListener('click', (e) => {
      isAC = true;
      e.target.classList.add('active');
      root.querySelector('#btn-trafo-dc').classList.remove('active');
      updateText();
    });
    root.querySelector('#btn-trafo-dc').addEventListener('click', (e) => {
      isAC = false;
      e.target.classList.add('active');
      root.querySelector('#btn-trafo-ac').classList.remove('active');
      updateText();
    });

    function updateText() {
      const w = Number(sW.value);
      root.querySelector('#val-ind-w').textContent = `${w.toFixed(1).replace('.', ',')}×`;
      if (mode === 'gen') {
        readout.innerHTML = `<strong>Live-Oszilloskop:</strong> <span style="color:#38BDF8;font-weight:800;">Blau = Fluss Φ(t)</span>, <span style="color:#FB7185;font-weight:800;">Rot = Spannung U<sub>ind</sub>(t)</span>. Erhöhe ω auf 2,0×: Sowohl Frequenz als auch Amplitude U<sub>max</sub> verdoppeln sich sofort!`;
      } else if (mode === 'loop') {
        readout.innerHTML = `<strong>Klausur-Klassiker!</strong> Beim Eintauchen: negativer Puls. <strong>Komplett im homogenen Feld: U<sub>ind</sub> = 0 V!</strong> Beim Austreten: positiver Puls (Vorzeichenwechsel!).`;
      } else {
        readout.innerHTML = isAC
          ? `<strong>Wechselstrom (AC):</strong> Das Magnetfeld im Eisenkern pulsiert ständig (dΦ/dt ≠ 0) ⇒ Induktion in der Sekundärspule ⇒ <strong>Lampe leuchtet hell!</strong>`
          : `<strong>Gleichstrom (DC):</strong> Das Magnetfeld im Eisenkern bleibt starr &amp; konstant (dΦ/dt = 0) ⇒ keine Induktion ⇒ <strong>Lampe bleibt komplett AUS!</strong>`;
      }
    }
    sW.addEventListener('input', updateText);
    updateText();

    let angle = 0, lastT = 0;
    registerLoop(canvas, (t) => {
      const dt = Math.min(0.05, lastT ? t - lastT : 0.016);
      lastT = t;
      const w = Number(sW.value);
      angle += dt * 1.9 * w;

      ctx.clearRect(0, 0, 460, 265);
      ctx.fillStyle = '#0B1220';
      ctx.fillRect(0, 0, 460, 265);

      if (mode === 'gen') {
        // Left: Rotating coil in B field
        const cx = 86, cy = 132;
        ctx.strokeStyle = 'rgba(148,163,184,0.35)'; ctx.lineWidth = 1.5;
        for (let y = 70; y <= 194; y += 31) drawArrow(ctx, 20, y, 152, y, 'rgba(148,163,184,0.45)', 1.5);
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('B-Feld →', 60, 52);

        const r = 46;
        const dx = Math.sin(angle) * r, dy = Math.cos(angle) * r;
        ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = 5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(cx - dx, cy - dy); ctx.lineTo(cx + dx, cy + dy); ctx.stroke();
        // Normal vector
        drawArrow(ctx, cx, cy, cx + Math.cos(angle) * 32, cy - Math.sin(angle) * 32, '#38BDF8', 2.4);

        // Right: Scrolling oscilloscope
        const gx0 = 180, gx1 = 444, gy = 132;
        ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(gx0, gy); ctx.lineTo(gx1, gy); ctx.stroke();

        // Phi(t) = cos
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
        ctx.beginPath();
        for (let x = gx0; x <= gx1; x += 3) {
          const ph = angle - (gx1 - x) * 0.032 * w;
          const py = gy - Math.cos(ph) * 44;
          if (x === gx0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke(); ctx.setLineDash([]);

        // U_ind(t) = w * sin
        ctx.strokeStyle = '#FB7185'; ctx.lineWidth = 3;
        ctx.beginPath();
        for (let x = gx0; x <= gx1; x += 3) {
          const ph = angle - (gx1 - x) * 0.032 * w;
          const py = gy - Math.sin(ph) * Math.min(82, 38 * w);
          if (x === gx0) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke();

        // Live dots at right edge
        ctx.fillStyle = '#38BDF8'; ctx.beginPath(); ctx.arc(gx1, gy - Math.cos(angle) * 44, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FB7185'; ctx.beginPath(); ctx.arc(gx1, gy - Math.sin(angle) * Math.min(82, 38 * w), 5.5, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#7DD3FC'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('--- Φ(t) (Fluss)', 190, 28);
        ctx.fillStyle = '#FDA4AF'; ctx.fillText('━ U_ind(t) (Spannung)', 305, 28);
      } else if (mode === 'loop') {
        // B field zone from x=150 to x=310
        ctx.fillStyle = 'rgba(56,189,248,0.14)'; ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 1.5;
        ctx.fillRect(150, 28, 160, 90); ctx.strokeRect(150, 28, 160, 90);
        ctx.fillStyle = '#7DD3FC'; ctx.font = 'bold 11px sans-serif'; ctx.fillText('Homogenes B-Feld (⊗)', 168, 46);

        const pos = ((t * 58 * w) % 410) + 15; // loop left edge
        const lw = 56;
        let u = 0;
        if (pos + lw > 150 && pos < 150) u = -1; // entering
        else if (pos + lw > 310 && pos < 310) u = +1; // leaving

        ctx.strokeStyle = u < 0 ? '#FB7185' : u > 0 ? '#34D399' : '#E2E8F0';
        ctx.lineWidth = 3.5;
        ctx.strokeRect(pos, 56, lw, 46);

        // Voltage trace below
        const baseY = 195;
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(25, baseY); ctx.lineTo(435, baseY); ctx.stroke();

        // Ideal pulse profile along x
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(25, baseY);
        ctx.lineTo(150 - lw, baseY); ctx.lineTo(150 - lw, baseY + 38); ctx.lineTo(150, baseY + 38); ctx.lineTo(150, baseY);
        ctx.lineTo(310 - lw, baseY); ctx.lineTo(310 - lw, baseY - 38); ctx.lineTo(310, baseY - 38); ctx.lineTo(310, baseY);
        ctx.lineTo(435, baseY);
        ctx.stroke();

        // Current position marker
        const curY = baseY - u * 38;
        ctx.fillStyle = u === 0 ? '#94A3B8' : (u < 0 ? '#FB7185' : '#34D399');
        ctx.beginPath(); ctx.arc(Math.min(430, Math.max(25, pos)), curY, 6, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(u < 0 ? 'Eintauchen: Φ steigt ⇒ U_ind < 0' : u > 0 ? 'Austreten: Φ sinkt ⇒ U_ind > 0' : 'Konstanter Fluss ⇒ U_ind = 0 V!', 120, 252);
      } else {
        // Transformer AC vs DC
        const pulse = isAC ? Math.sin(angle * 1.4) : 1;
        const induced = isAC ? Math.abs(Math.cos(angle * 1.4)) : 0;

        // Iron core
        ctx.strokeStyle = '#64748B'; ctx.lineWidth = 22;
        ctx.strokeRect(128, 52, 200, 148);
        // Animated magnetic flux line inside core
        ctx.strokeStyle = isAC ? `rgba(56,189,248,${(0.35 + 0.6 * Math.abs(pulse)).toFixed(2)})` : 'rgba(148,163,184,0.45)';
        ctx.lineWidth = 3.5;
        ctx.setLineDash([10, 8]);
        ctx.lineDashOffset = isAC ? -Math.sin(angle * 1.4) * 35 : 0;
        ctx.strokeRect(128, 52, 200, 148);
        ctx.setLineDash([]);

        // Primary coil (red)
        ctx.strokeStyle = '#FB7185'; ctx.lineWidth = 4;
        for (let y = 84; y <= 164; y += 20) {
          ctx.beginPath(); ctx.moveTo(110, y); ctx.lineTo(146, y); ctx.stroke();
        }
        // Secondary coil (blue)
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 4;
        for (let y = 76; y <= 172; y += 16) {
          ctx.beginPath(); ctx.moveTo(310, y); ctx.lineTo(346, y); ctx.stroke();
        }

        // Bulb on right
        const bx = 408, by = 124;
        if (induced > 0.05) {
          const g = ctx.createRadialGradient(bx, by, 4, bx, by, 38);
          g.addColorStop(0, `rgba(253,224,71,${(0.4 + 0.6 * induced).toFixed(2)})`);
          g.addColorStop(1, 'rgba(253,224,71,0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(bx, by, 38, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = induced > 0.05 ? '#FDE047' : '#334155';
        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#F8FAFC'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(isAC ? 'Primär: ~ AC' : 'Primär: ⎓ DC', 22, 128);
        ctx.fillText(isAC ? 'Lampe AN!' : 'Lampe AUS', 376, 162);
        ctx.fillStyle = '#94A3B8';
        ctx.fillText('Geschlossener Eisenkern (bündelt Φ)', 124, 238);
      }
    });
  }

  // -------------------- LAB 5: LC-SCHWINGKREIS, DÄMPFUNG & S-BAHN-TASTER --------------------
  function mountLabLC(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 5 · Q2 Schwingkreis &amp; Resonanz</div>
            <h3>📻 Lebendiger LC-Schwingkreis, Dämpfung &amp; Berliner S-Bahn-Taster</h3>
          </div>
          <div class="chip-row">
            <button class="y-chip" id="lc-finger-btn">👆 Finger an S-Bahn-Taster: AUS</button>
            <button class="y-chip" id="lc-reset-btn">↺ Neu anstoßen</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap"><canvas id="cvs-lc"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span>Dämpfung / Widerstand R</span><span class="val" id="val-lc-r">0,0 Ω (ungedämpft)</span></div>
              <input type="range" class="yuno-slider" id="sld-lc-r" min="0" max="10" step="1" value="0"/>
            </div>
            <div class="slider-block">
              <div class="slider-label"><span>Induktivität L</span><span class="val" id="val-lc-l">35 mH</span></div>
              <input type="range" class="yuno-slider" id="sld-lc-l" min="15" max="75" step="5" value="35"/>
            </div>
            <div class="live-readout" id="readout-lc"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-lc');
    const ctx = setupHiDPI(canvas, 460, 275);
    const sR = root.querySelector('#sld-lc-r');
    const sL = root.querySelector('#sld-lc-l');
    const fingerBtn = root.querySelector('#lc-finger-btn');
    const readout = root.querySelector('#readout-lc');

    let fingerOn = false;
    let tStart = performance.now() / 1000;

    fingerBtn.addEventListener('click', () => {
      fingerOn = !fingerOn;
      fingerBtn.classList.toggle('warn-active', fingerOn);
      fingerBtn.textContent = fingerOn ? '👆 Finger an S-Bahn-Taster: AN! (🚪 TÜR AUF)' : '👆 Finger an S-Bahn-Taster: AUS';
      updateText();
    });
    root.querySelector('#lc-reset-btn').addEventListener('click', () => {
      tStart = performance.now() / 1000;
    });

    function updateText() {
      const R = Number(sR.value);
      const L = Number(sL.value);
      const C = fingerOn ? 2.0 : 1.0; // uF
      const f0 = Math.round(1 / (2 * Math.PI * Math.sqrt((L * 1e-3) * (C * 1e-6))));
      const dampLabel = R === 0 ? '0 Ω (ungedämpft)' : R < 6 ? `${R} Ω (Schwingfall)` : R < 9 ? `${R} Ω (Grenzfall)` : `${R} Ω (Kriechfall)`;
      root.querySelector('#val-lc-r').textContent = dampLabel;
      root.querySelector('#val-lc-l').textContent = `${L} mH`;

      if (fingerOn) {
        readout.innerHTML = `<strong>👆 S-Bahn-Schaltvorgang live:</strong> Finger (Wasser ε<sub>r</sub>≈80) erhöht C ⇒ Eigenfrequenz sinkt auf <strong>f₀ = ${f0} Hz</strong> ⇒ Resonanzkurve rutscht nach links ⇒ Strom bricht ein ⇒ <strong>🚪 Tür öffnet!</strong>`;
      } else {
        readout.innerHTML = `<strong>Eigenfrequenz f₀ = ${f0} Hz:</strong> Beobachte die weißen Elektronenpunkte! ${
          R === 0 ? 'Die Energie pendelt verlustfrei zwischen Kondensator (E_el) und Spule (E_mag).' :
          R < 6 ? 'Ohmscher Widerstand wandelt pro Schwingung Energie in Wärme um ⇒ Amplitude schrumpft exponentiell (e⁻ᵟᵗ)!' :
          'Starke Dämpfung: Die Energie wird verheizt, bevor das System überschwingen kann!'
        }`;
      }
    }
    [sR, sL].forEach(el => el.addEventListener('input', updateText));
    updateText();

    let electronShift = 0;
    let lastT = 0;
    registerLoop(canvas, (t) => {
      const dt = Math.min(0.05, lastT ? t - lastT : 0.016);
      lastT = t;
      const R = Number(sR.value);
      const L = Number(sL.value);
      const C = fingerOn ? 2.0 : 1.0;
      const elapsed = t - tStart;
      const omega = 3.2 * Math.sqrt(35 / (L * C));
      const delta = R * 0.14;
      const env = R === 0 ? 1 : Math.exp(-delta * elapsed);
      const uNorm = R >= 8 ? Math.exp(-elapsed * 1.1) : env * Math.cos(omega * elapsed);
      const iNorm = R >= 8 ? Math.exp(-elapsed * 1.1) * 0.25 : env * Math.sin(omega * elapsed);

      electronShift += iNorm * dt * 45;

      ctx.clearRect(0, 0, 460, 275);
      ctx.fillStyle = '#0B1220';
      ctx.fillRect(0, 0, 460, 275);

      // Circuit rectangle (top half)
      const x1 = 72, y1 = 28, x2 = 246, y2 = 138;
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 3;
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

      // Animated electron dots along perimeter!
      const perim = 2 * ((x2 - x1) + (y2 - y1));
      ctx.fillStyle = '#FDE047';
      for (let k = 0; k < 14; k++) {
        let s = ((k / 14) * perim + electronShift) % perim;
        if (s < 0) s += perim;
        let px, py;
        if (s < (x2 - x1)) { px = x1 + s; py = y1; }
        else if (s < (x2 - x1) + (y2 - y1)) { px = x2; py = y1 + (s - (x2 - x1)); }
        else if (s < 2 * (x2 - x1) + (y2 - y1)) { px = x2 - (s - (x2 - x1) - (y2 - y1)); py = y2; }
        else { px = x1; py = y2 - (s - 2 * (x2 - x1) - (y2 - y1)); }
        ctx.beginPath(); ctx.arc(px, py, 3.2, 0, Math.PI * 2); ctx.fill();
      }

      // Capacitor left
      ctx.fillStyle = '#0B1220'; ctx.fillRect(x1 - 24, 64, 48, 38);
      ctx.fillStyle = fingerOn ? `rgba(251,146,60,${(0.25 + 0.55 * Math.abs(uNorm)).toFixed(2)})` : `rgba(56,189,248,${(0.15 + 0.7 * Math.abs(uNorm)).toFixed(2)})`;
      ctx.fillRect(x1 - 20, 70, 40, 26);
      ctx.strokeStyle = uNorm >= 0 ? '#FB7185' : '#38BDF8'; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(x1 - 22, 68); ctx.lineTo(x1 + 22, 68); ctx.stroke();
      ctx.strokeStyle = uNorm >= 0 ? '#38BDF8' : '#FB7185';
      ctx.beginPath(); ctx.moveTo(x1 - 22, 98); ctx.lineTo(x1 + 22, 98); ctx.stroke();
      ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 10px sans-serif';
      ctx.fillText(fingerOn ? 'C↑ (Finger)' : 'C', x1 - 14, 154);

      // Coil right
      ctx.fillStyle = '#0B1220'; ctx.fillRect(x2 - 14, 48, 28, 70);
      ctx.fillStyle = `rgba(167,139,250,${(0.1 + 0.65 * Math.abs(iNorm)).toFixed(2)})`;
      ctx.beginPath(); ctx.ellipse(x2, 83, 26, 40, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#C084FC'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        const cy = 54 + i * 18;
        ctx.moveTo(x2, cy);
        ctx.bezierCurveTo(x2 + 18, cy + 4, x2 + 18, cy + 14, x2, cy + 18);
      }
      ctx.stroke();
      ctx.fillStyle = '#DDD6FE'; ctx.fillText('Spule L', x2 - 18, 154);

      // Right side: Live Energy Bars (E_el vs E_mag)
      const eEl = Math.min(1, uNorm * uNorm);
      const eMag = Math.min(1, iNorm * iNorm);
      ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 11px sans-serif';
      ctx.fillText('⚡ E_el (Kondensator)', 294, 44);
      ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(294, 52, 146, 16);
      ctx.fillStyle = '#38BDF8'; ctx.fillRect(294, 52, 146 * eEl, 16);

      ctx.fillStyle = '#CBD5E1'; ctx.fillText('🧲 E_mag (Spule)', 294, 94);
      ctx.fillStyle = 'rgba(255,255,255,0.1)'; ctx.fillRect(294, 102, 146, 16);
      ctx.fillStyle = '#A78BFA'; ctx.fillRect(294, 102, 146 * eMag, 16);

      // Bottom half: Resonance curve (S-Bahn Taster) OR Damped wave
      ctx.fillStyle = 'rgba(255,255,255,0.04)'; ctx.fillRect(20, 170, 420, 90);
      if (R > 0) {
        // Draw damped U(t) wave
        ctx.strokeStyle = '#34D399'; ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = 28; x <= 432; x += 3) {
          const tt = ((x - 28) / 404) * 6;
          const yv = R >= 8 ? Math.exp(-tt * 1.1) : Math.exp(-delta * tt) * Math.cos(omega * tt);
          const py = 215 - yv * 34;
          if (x === 28) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke();
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('Gedämpfter Spannungsverlauf U(t) = U₀·cos(ωt)·e⁻ᵟᵗ', 32, 185);
      } else {
        // Draw resonance curve with fixed f_E line
        const peakX = fingerOn ? 156 : 238;
        ctx.strokeStyle = fingerOn ? '#FB923C' : '#34D399'; ctx.lineWidth = 2.8;
        ctx.beginPath();
        for (let x = 35; x <= 425; x += 4) {
          const dX = (x - peakX) / 42;
          const h = 60 / (1 + dX * dX * 1.9);
          const py = 248 - h;
          if (x === 35) ctx.moveTo(x, py); else ctx.lineTo(x, py);
        }
        ctx.stroke();
        // Fixed f_E vertical line at x=238
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(238, 178); ctx.lineTo(238, 252); ctx.stroke(); ctx.setLineDash([]);
        const dFe = (238 - peakX) / 42;
        const curY = 248 - 60 / (1 + dFe * dFe * 1.9);
        ctx.fillStyle = '#FB7185'; ctx.beginPath(); ctx.arc(238, curY, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = fingerOn ? '#FDBA74' : '#86EFAC'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText(fingerOn ? 'Resonanz verschoben ⇒ Strom fällt ab ⇒ 🚪 S-Bahn-Tür AUF!' : 'Resonanzkurve: f_E = f₀ ⇒ maximaler Strom I', 32, 185);
      }
    });
  }

  // -------------------- LAB 6: LINEARISIERUNGS-STUDIO --------------------
  function mountLabLin(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 6 · Q1 &amp; Q2 Grafikauswertung</div>
            <h3>📈 Linearisierungs-Studio: Wie eine Kurve zur Geraden schnappt</h3>
          </div>
          <div class="chip-row" id="lin-modes">
            <button class="y-chip active" data-mode="rc">RC: U(t) → ln(U)</button>
            <button class="y-chip" data-mode="lc">Schwingkreis: T(C) → T²(C)</button>
            <button class="y-chip" data-mode="spring">Feder: f(m) → 1/f²(m)</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap light"><canvas id="cvs-lin"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span>Transformation (Kurve → Gerade)</span><span class="val" id="val-lin-m">0 %</span></div>
              <input type="range" class="yuno-slider" id="sld-lin-m" min="0" max="100" step="1" value="0"/>
            </div>
            <button class="btn btn-primary" id="btn-lin-anim">✨ Automatisch linearisieren</button>
            <div class="live-readout" id="readout-lin"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-lin');
    const ctx = setupHiDPI(canvas, 460, 260);
    const sM = root.querySelector('#sld-lin-m');
    const readout = root.querySelector('#readout-lin');
    let mode = 'rc';

    const datasets = {
      rc: {
        xLabel: 'Zeit t',
        yRaw: 'Spannung U(t)',
        yLin: 'ln(U(t))',
        slopeText: 'Steigung $m = -\\frac{1}{R \\cdot C} \\;\\Longrightarrow\\; C = -\\frac{1}{m \\cdot R}$',
        pts: [
          { x: 0.05, y0: 0.94, y1: 0.90 },
          { x: 0.25, y0: 0.62, y1: 0.72 },
          { x: 0.45, y0: 0.41, y1: 0.54 },
          { x: 0.68, y0: 0.24, y1: 0.33 },
          { x: 0.90, y0: 0.13, y1: 0.13 }
        ]
      },
      lc: {
        xLabel: 'Kapazität C',
        yRaw: 'Periodendauer T',
        yLin: 'T² (quadriert!)',
        slopeText: 'Steigung $m = 4\\pi^2 \\cdot L \\;\\Longrightarrow\\; L = \\frac{m}{4\\pi^2}$',
        pts: [
          { x: 0.10, y0: 0.32, y1: 0.12 },
          { x: 0.30, y0: 0.55, y1: 0.31 },
          { x: 0.50, y0: 0.71, y1: 0.50 },
          { x: 0.72, y0: 0.85, y1: 0.71 },
          { x: 0.92, y0: 0.96, y1: 0.90 }
        ]
      },
      spring: {
        xLabel: 'Masse m',
        yRaw: 'Frequenz f',
        yLin: '1 / f²',
        slopeText: 'Steigung $m = \\frac{4\\pi^2}{D} \\;\\Longrightarrow\\; D = \\frac{4\\pi^2}{m}$',
        pts: [
          { x: 0.12, y0: 0.92, y1: 0.14 },
          { x: 0.30, y0: 0.63, y1: 0.31 },
          { x: 0.50, y0: 0.47, y1: 0.50 },
          { x: 0.72, y0: 0.37, y1: 0.71 },
          { x: 0.92, y0: 0.31, y1: 0.90 }
        ]
      }
    };

    root.querySelectorAll('#lin-modes .y-chip').forEach(b => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#lin-modes .y-chip').forEach(x => x.classList.toggle('active', x === b));
        updateText();
      });
    });

    root.querySelector('#btn-lin-anim').addEventListener('click', () => {
      const target = Number(sM.value) > 50 ? 0 : 100;
      const start = Number(sM.value);
      const t0 = performance.now();
      function step(now) {
        const p = Math.min(1, (now - t0) / 850);
        const eased = 1 - Math.pow(1 - p, 3);
        sM.value = Math.round(start + (target - start) * eased);
        updateText();
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });

    function updateText() {
      const m = Number(sM.value);
      const ds = datasets[mode];
      root.querySelector('#val-lin-m').textContent = `${m} %`;
      readout.innerHTML = m < 50
        ? `<strong>Rohdaten (${ds.yRaw} über ${ds.xLabel}):</strong> Gekrümmte Kurve — schwer mit dem Lineal auszuwerten! Ziehe den Regler auf 100 %, um die y-Achse anzupassen.`
        : `<strong>Perfekte Gerade (${ds.yLin} über ${ds.xLabel})!</strong> ${ds.slopeText}`;
      if (window.renderPhysicsMath) window.renderPhysicsMath(readout);
    }
    sM.addEventListener('input', updateText);
    updateText();

    registerLoop(canvas, () => {
      const morph = Number(sM.value) / 100;
      const ds = datasets[mode];
      ctx.clearRect(0, 0, 460, 260);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 460, 260);

      // Grid
      ctx.strokeStyle = '#F1F5F9'; ctx.lineWidth = 1;
      for (let x = 54; x < 430; x += 38) { ctx.beginPath(); ctx.moveTo(x, 24); ctx.lineTo(x, 220); ctx.stroke(); }
      for (let y = 30; y < 220; y += 38) { ctx.beginPath(); ctx.moveTo(54, y); ctx.lineTo(430, y); ctx.stroke(); }

      // Axes
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(54, 22); ctx.lineTo(54, 220); ctx.lineTo(434, 220); ctx.stroke();

      const coords = ds.pts.map(p => ({
        x: 54 + p.x * 365,
        y: 220 - (p.y0 * (1 - morph) + p.y1 * morph) * 182
      }));

      // Connecting curve/line
      ctx.strokeStyle = morph > 0.85 ? '#10B981' : '#0071E3';
      ctx.lineWidth = 3;
      ctx.beginPath();
      coords.forEach((c, i) => { if (i === 0) ctx.moveTo(c.x, c.y); else ctx.lineTo(c.x, c.y); });
      ctx.stroke();

      // Slope triangle fades in near 100%
      if (morph > 0.65) {
        const alpha = (morph - 0.65) / 0.35;
        const p1 = coords[1], p2 = coords[3];
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = 'rgba(16,185,129,0.14)';
        ctx.strokeStyle = '#10B981'; ctx.lineWidth = 2; ctx.setLineDash([4, 3]);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = '#047857'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Steigungsdreieck Δy/Δx', Math.min(p1.x, p2.x) + 8, Math.max(p1.y, p2.y) + 15);
        ctx.restore();
      }

      // Data points
      coords.forEach(c => {
        ctx.fillStyle = morph > 0.85 ? '#059669' : '#0071E3';
        ctx.beginPath(); ctx.arc(c.x, c.y, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
      });

      // Labels
      ctx.fillStyle = '#1D1D1F'; ctx.font = 'bold 12px -apple-system, sans-serif';
      ctx.fillText(morph > 0.5 ? ds.yLin : ds.yRaw, 62, 22);
      ctx.fillText(ds.xLabel, 370, 244);
    });
  }

  // -------------------- LAB 7 (Q3): WELLEN, BRECHUNG & DOPPLEREFFEKT --------------------
  function mountLabWaves(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 7 · Q3 Wellen, Brechung &amp; Doppler</div>
            <h3>🌊 Fortschreitende Welle, Totalreflexion &amp; Dopplereffekt</h3>
          </div>
          <div class="chip-row" id="wav-modes">
            <button class="y-chip active" data-mode="wave">🌊 Welle y(x,t)</button>
            <button class="y-chip" data-mode="refract">📐 Brechung &amp; Totalreflexion</button>
            <button class="y-chip" data-mode="doppler">🚑 Dopplereffekt</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap"><canvas id="cvs-wav"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span id="lbl-wav-p1">Wellenlänge λ</span><span class="val" id="val-wav-p1">4,0 m</span></div>
              <input type="range" class="yuno-slider" id="sld-wav-p1" min="1" max="100" step="1" value="50"/>
            </div>
            <div class="slider-block">
              <div class="slider-label"><span id="lbl-wav-p2">Frequenz f</span><span class="val" id="val-wav-p2">0,8 Hz</span></div>
              <input type="range" class="yuno-slider" id="sld-wav-p2" min="1" max="100" step="1" value="40"/>
            </div>
            <div class="chip-row" id="ref-sub" style="display:none;">
              <button class="y-chip active" id="btn-ref-light">💡 Licht: Glas → Luft</button>
              <button class="y-chip" id="btn-ref-sound">🔊 Schall: Luft → Wasser</button>
            </div>
            <div class="live-readout" id="readout-wav"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-wav');
    const ctx = setupHiDPI(canvas, 460, 265);
    const s1 = root.querySelector('#sld-wav-p1');
    const s2 = root.querySelector('#sld-wav-p2');
    const lbl1 = root.querySelector('#lbl-wav-p1');
    const lbl2 = root.querySelector('#lbl-wav-p2');
    const val1 = root.querySelector('#val-wav-p1');
    const val2 = root.querySelector('#val-wav-p2');
    const refSub = root.querySelector('#ref-sub');
    const readout = root.querySelector('#readout-wav');
    let mode = 'wave';
    let refType = 'light'; // light (glass->air) vs sound (air->water)

    root.querySelectorAll('#wav-modes .y-chip').forEach(b => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#wav-modes .y-chip').forEach(x => x.classList.toggle('active', x === b));
        refSub.style.display = mode === 'refract' ? 'flex' : 'none';
        updateText();
      });
    });

    root.querySelector('#btn-ref-light').addEventListener('click', (e) => {
      refType = 'light';
      e.target.classList.add('active');
      root.querySelector('#btn-ref-sound').classList.remove('active');
      updateText();
    });
    root.querySelector('#btn-ref-sound').addEventListener('click', (e) => {
      refType = 'sound';
      e.target.classList.add('active');
      root.querySelector('#btn-ref-light').classList.remove('active');
      updateText();
    });

    function updateText() {
      const p1 = Number(s1.value);
      const p2 = Number(s2.value);
      if (mode === 'wave') {
        const lam = (1.5 + (p1 / 100) * 5.0);
        const f = (0.3 + (p2 / 100) * 1.7);
        lbl1.textContent = 'Wellenlänge λ';
        lbl2.textContent = 'Frequenz f';
        val1.textContent = `${lam.toFixed(1).replace('.', ',')} m`;
        val2.textContent = `${f.toFixed(2).replace('.', ',')} Hz`;
        readout.innerHTML = `<strong>Schau auf den roten Punkt:</strong> Er bewegt sich <strong>nur auf und ab</strong> — kein Materietransport! Die Welle läuft mit $v = \\lambda \\cdot f = ${(lam * f).toFixed(1).replace('.', ',')}\\,\\frac{\\text{m}}{\\text{s}}$ nach rechts.`;
      } else if (mode === 'refract') {
        const alpha = Math.round(5 + (p1 / 100) * 70);
        lbl1.textContent = 'Einfallswinkel α';
        lbl2.textContent = 'Brechungsverhältnis';
        val1.textContent = `${alpha}°`;
        const ratio = refType === 'light' ? 1.5 : 4.3; // v2 / v1
        val2.textContent = refType === 'light' ? 'v₂ = 1,5 · v₁' : 'v₂ = 4,3 · v₁';
        const sinB = ratio * Math.sin(alpha * Math.PI / 180);
        const alphaG = (Math.asin(1 / ratio) * 180 / Math.PI).toFixed(1).replace('.', ',');
        if (sinB >= 1) {
          readout.innerHTML = `<strong>✨ TOTALREFLEXION!</strong> Bei $\\alpha = ${alpha}^\\circ > \\alpha_g = ${alphaG}^\\circ$ existiert kein Brechungswinkel mehr — 100 % der Welle wird zurückgespiegelt (Glasfaser-Prinzip)!`;
        } else {
          const beta = (Math.asin(sinB) * 180 / Math.PI).toFixed(1).replace('.', ',');
          readout.innerHTML = `<strong>Brechung vom Lot weg ($v_2 > v_1$):</strong> $\\beta = ${beta}^\\circ > \\alpha = ${alpha}^\\circ$. Wichtig: Die <strong>Frequenz $f$ bleibt konstant</strong>! Grenzwinkel: $\\alpha_g = ${alphaG}^\\circ$.`;
        }
      } else {
        const vqRatio = (p1 / 100) * 0.72; // v_Q / v
        lbl1.textContent = 'Tempo der Quelle (v_Q / v)';
        lbl2.textContent = 'Sendefrequenz f₀';
        val1.textContent = `${Math.round(vqRatio * 100)} % von v`;
        val2.textContent = '440 Hz';
        const fFront = Math.round(440 / (1 - vqRatio));
        const fBack = Math.round(440 / (1 + vqRatio));
        readout.innerHTML = `<strong>Dopplereffekt live:</strong> Vor dem Fahrzeug stauchen sich die Wellenfronten $\\Rightarrow f_{\\text{vorne}} = \\frac{f_0}{1 - v_Q/v} = ${fFront}\\,\\text{Hz}$ (höher!). Dahinter dehnen sie sich $\\Rightarrow f_{\\text{hinten}} = ${fBack}\\,\\text{Hz}$ (tiefer!).`;
      }
      if (window.renderPhysicsMath) window.renderPhysicsMath(readout);
    }
    [s1, s2].forEach(el => el.addEventListener('input', updateText));
    updateText();

    const rings = [];
    let lastEmit = 0;
    registerLoop(canvas, (t) => {
      const p1 = Number(s1.value);
      const p2 = Number(s2.value);
      ctx.clearRect(0, 0, 460, 265);
      ctx.fillStyle = '#0B1220';
      ctx.fillRect(0, 0, 460, 265);

      if (mode === 'wave') {
        const lamPx = 65 + (p1 / 100) * 155;
        const freq = 0.4 + (p2 / 100) * 1.5;
        const midY = 132, amp = 54;

        ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(20, midY); ctx.lineTo(440, midY); ctx.stroke();

        // Wave curve
        ctx.strokeStyle = '#38BDF8'; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 24; x <= 436; x += 3) {
          const y = midY - amp * Math.sin(2 * Math.PI * (freq * t - (x - 24) / lamPx));
          if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Highlight one fixed particle moving ONLY vertically
        const fx = 190;
        const fy = midY - amp * Math.sin(2 * Math.PI * (freq * t - (fx - 24) / lamPx));
        ctx.strokeStyle = 'rgba(251,113,133,0.4)'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(fx, midY - amp - 10); ctx.lineTo(fx, midY + amp + 10); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#FB7185';
        ctx.beginPath(); ctx.arc(fx, fy, 7.5, 0, Math.PI * 2); ctx.fill();

        // Lambda bracket
        ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(60, 46); ctx.lineTo(60 + lamPx, 46);
        ctx.moveTo(60, 40); ctx.lineTo(60, 52); ctx.moveTo(60 + lamPx, 40); ctx.lineTo(60 + lamPx, 52); ctx.stroke();
        ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Wellenlänge λ', 60 + lamPx / 2 - 36, 36);
        ctx.fillStyle = '#FDA4AF';
        ctx.fillText('● Teilchen schwingt nur hoch/runter!', 110, 245);
      } else if (mode === 'refract') {
        const alpha = (5 + (p1 / 100) * 70) * Math.PI / 180;
        const ratio = refType === 'light' ? 1.5 : 4.3;
        const sinB = ratio * Math.sin(alpha);
        const cx = 230, cy = 132;

        // Top medium (dense/slow) vs Bottom medium (fast)
        ctx.fillStyle = refType === 'light' ? 'rgba(56,189,248,0.16)' : 'rgba(148,163,184,0.12)';
        ctx.fillRect(0, 0, 460, cy);
        ctx.fillStyle = refType === 'light' ? 'rgba(15,23,42,0.8)' : 'rgba(37,99,235,0.22)';
        ctx.fillRect(0, cy, 460, 265 - cy);

        // Interface & normal
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(460, cy); ctx.stroke();
        ctx.setLineDash([5, 4]); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(cx, 16); ctx.lineTo(cx, 250); ctx.stroke(); ctx.setLineDash([]);

        // Incoming ray
        const inX = cx - Math.sin(alpha) * 125, inY = cy - Math.cos(alpha) * 125;
        drawArrow(ctx, inX, inY, cx, cy, '#FBBF24', 3.2);

        if (sinB >= 1) {
          // Total internal reflection!
          const rX = cx + Math.sin(alpha) * 125, rY = cy - Math.cos(alpha) * 125;
          drawArrow(ctx, cx, cy, rX, rY, '#FB7185', 3.4);
          ctx.fillStyle = '#FDA4AF'; ctx.font = 'bold 12px sans-serif';
          ctx.fillText('100 % Totalreflexion!', 290, 52);
        } else {
          const beta = Math.asin(sinB);
          const outX = cx + Math.sin(beta) * 125, outY = cy + Math.cos(beta) * 125;
          drawArrow(ctx, cx, cy, outX, outY, '#34D399', 3.4);
          // Weak reflected ray
          const rX = cx + Math.sin(alpha) * 90, rY = cy - Math.cos(alpha) * 90;
          drawArrow(ctx, cx, cy, rX, rY, 'rgba(251,191,36,0.3)', 1.5);
        }

        ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText(refType === 'light' ? 'Medium 1: Glas (Licht langsamer)' : 'Medium 1: Luft (Schall 343 m/s)', 14, 24);
        ctx.fillText(refType === 'light' ? 'Medium 2: Luft (Licht schneller)' : 'Medium 2: Wasser (Schall 1480 m/s!)', 14, 250);
      } else {
        // Doppler expanding circles
        const vRatio = (p1 / 100) * 0.72;
        const cSpeed = 72; // px/s
        const srcX = 70 + ((t * cSpeed * vRatio) % 330);
        const srcY = 132;

        if (t - lastEmit > 0.32 || t < lastEmit) {
          rings.push({ x: srcX, y: srcY, t0: t });
          lastEmit = t;
          if (rings.length > 14) rings.shift();
        }

        rings.forEach(rg => {
          const r = (t - rg.t0) * cSpeed;
          if (r > 0 && r < 280) {
            ctx.strokeStyle = `rgba(56,189,248,${Math.max(0.08, 1 - r / 260).toFixed(2)})`;
            ctx.lineWidth = 2;
            ctx.beginPath(); ctx.arc(rg.x, rg.y, r, 0, Math.PI * 2); ctx.stroke();
          }
        });

        // Source dot
        ctx.fillStyle = '#FB7185';
        ctx.beginPath(); ctx.arc(srcX, srcY, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('🚑', srcX - 6, srcY + 3.5);

        ctx.fillStyle = '#86EFAC'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('Vorne: λ kurz ⇒ Ton HÖHER', 265, 248);
        ctx.fillStyle = '#FDBA74';
        ctx.fillText('Hinten: λ lang ⇒ Ton TIEFER', 16, 248);
      }
    });
  }

  // -------------------- LAB 8 (Q3): DOPPELSPALT, OPTISCHES GITTER & STEHENDE WELLE --------------------
  function mountLabLight(root) {
    root.innerHTML = `
      <div class="lab-card">
        <div class="lab-head">
          <div>
            <div class="kicker-sm">Live-Labor 8 · Q3 Doppelspalt, Gitter &amp; Stehende Welle</div>
            <h3>🔬 Doppelspalt vs. Optisches Gitter (Huygens) &amp; Stehende Mikrowelle</h3>
          </div>
          <div class="chip-row" id="lgt-modes">
            <button class="y-chip active" data-mode="double">🔬 Doppelspalt (2 Spalte)</button>
            <button class="y-chip" data-mode="grating">🌈 Optisches Gitter / CD</button>
            <button class="y-chip" data-mode="standing">📡 Stehende Mikrowelle (Δx = λ/2)</button>
          </div>
        </div>
        <div class="lab-grid">
          <div class="lab-canvas-wrap"><canvas id="cvs-lgt"></canvas></div>
          <div class="lab-controls">
            <div class="slider-block">
              <div class="slider-label"><span id="lbl-lgt-1">Wellenlänge λ (Lichtfarbe)</span><span class="val" id="val-lgt-1">530 nm</span></div>
              <input type="range" class="yuno-slider" id="sld-lgt-1" min="400" max="700" step="5" value="530"/>
            </div>
            <div class="slider-block">
              <div class="slider-label"><span id="lbl-lgt-2">Spaltabstand d</span><span class="val" id="val-lgt-2">1,60 µm</span></div>
              <input type="range" class="yuno-slider" id="sld-lgt-2" min="10" max="30" step="1" value="16"/>
            </div>
            <div class="live-readout" id="readout-lgt"></div>
          </div>
        </div>
      </div>
    `;

    const canvas = root.querySelector('#cvs-lgt');
    const ctx = setupHiDPI(canvas, 460, 265);
    const s1 = root.querySelector('#sld-lgt-1');
    const s2 = root.querySelector('#sld-lgt-2');
    const lbl1 = root.querySelector('#lbl-lgt-1');
    const lbl2 = root.querySelector('#lbl-lgt-2');
    const val1 = root.querySelector('#val-lgt-1');
    const val2 = root.querySelector('#val-lgt-2');
    const readout = root.querySelector('#readout-lgt');
    let mode = 'double';

    function lamColor(nm) {
      if (nm < 440) return { hex: '#8B5CF6', name: 'Violett' };
      if (nm < 490) return { hex: '#3B82F6', name: 'Blau' };
      if (nm < 525) return { hex: '#06B6D4', name: 'Cyan' };
      if (nm < 565) return { hex: '#22C55E', name: 'Grün' };
      if (nm < 595) return { hex: '#EAB308', name: 'Gelb' };
      if (nm < 625) return { hex: '#F97316', name: 'Orange' };
      return { hex: '#EF4444', name: 'Rot' };
    }

    root.querySelectorAll('#lgt-modes .y-chip').forEach(b => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        root.querySelectorAll('#lgt-modes .y-chip').forEach(x => x.classList.toggle('active', x === b));
        updateText();
      });
    });

    function updateText() {
      const lam = Number(s1.value);
      const d = Number(s2.value) / 10; // 1.0 .. 3.0 um
      if (mode === 'double') {
        const col = lamColor(lam);
        const dSlit = d * 10; // 10 .. 30 µm (typical double-slit scale)
        const sinMax1 = (lam / 1000) / dSlit;
        const aMax1 = (Math.tan(Math.asin(Math.min(0.95, sinMax1))) * 100).toFixed(2).replace('.', ','); // cm at e=1m
        const aMin1 = (Math.tan(Math.asin(Math.min(0.95, sinMax1 * 0.5))) * 100).toFixed(2).replace('.', ',');
        lbl1.textContent = 'Wellenlänge λ (Lichtfarbe)';
        lbl2.textContent = 'Spaltmittenabstand d';
        val1.textContent = `${lam} nm (${col.name})`;
        val2.textContent = `${dSlit.toFixed(0)} µm`;
        readout.innerHTML = `<strong>Doppelspalt ($e = 1\\,\\text{m}$):</strong> 1. Maximum bei $a_1 \\approx ${aMax1}\\,\\text{cm}$ ($\\Delta s = 1\\lambda$), 1. Minimum genau dazwischen bei $${aMin1}\\,\\text{cm}$ ($\\Delta s = \\frac{1}{2}\\lambda$). Weiche $\\cos^2$-Streifen — vergleiche rechts direkt mit dem <strong>Gitter</strong>!`;
      } else if (mode === 'grating') {
        const col = lamColor(lam);
        const alpha1 = (Math.asin(Math.min(0.99, (lam / 1000) / d)) * 180 / Math.PI).toFixed(1).replace('.', ',');
        lbl1.textContent = 'Wellenlänge λ (Lichtfarbe)';
        lbl2.textContent = 'Gitterkonstante d';
        val1.textContent = `${lam} nm (${col.name})`;
        val2.textContent = `${d.toFixed(2).replace('.', ',')} µm${Math.abs(d - 1.6) < 0.05 ? ' (CD)' : ''}`;
        readout.innerHTML = `<strong>Optisches Gitter ($\\alpha_1 = ${alpha1}^\\circ$):</strong> Gleiche Formel $\\sin\\alpha = \\frac{n \\cdot \\lambda}{d}$ wie beim Doppelspalt — aber durch hunderte Spalte werden die Maxima <strong>messerscharf &amp; extrem hell</strong> mit breiter Dunkelheit dazwischen!`;
      } else {
        const refl = Math.round(((Number(s2.value) - 10) / 20) * 60 + 40); // 40..100%
        lbl1.textContent = 'Wellenlänge λ (Mikrowelle)';
        lbl2.textContent = 'Stärke reflektierte Welle';
        val1.textContent = `${(lam / 40).toFixed(1).replace('.', ',')} cm`;
        val2.textContent = `${refl} %`;
        readout.innerHTML = `<strong>Stehende Welle:</strong> Zwei benachbarte Bäuche liegen genau $\\Delta x = \\frac{\\lambda}{2}$ auseinander! ${
          refl < 95 ? `Weil die reflektierte Welle nur ${refl} % stark ist, bleiben die Minima <strong>&gt; 0</strong> (keine perfekte Auslöschung)!` : 'Bei 100 % Reflexion entstehen perfekte Nullstellen (Knoten)!'
        }`;
      }
      if (window.renderPhysicsMath) window.renderPhysicsMath(readout);
    }
    [s1, s2].forEach(el => el.addEventListener('input', updateText));
    updateText();

    registerLoop(canvas, (t) => {
      const lam = Number(s1.value);
      const d = Number(s2.value) / 10;
      ctx.clearRect(0, 0, 460, 265);
      ctx.fillStyle = '#0B1220';
      ctx.fillRect(0, 0, 460, 265);

      if (mode === 'double') {
        const col = lamColor(lam);
        const gx = 96, sx = 365, midY = 132;
        const slitSep = 16 + (d - 1.0) * 14; // visual separation 16..44 px
        const s1y = midY - slitSep / 2;
        const s2y = midY + slitSep / 2;

        // Incoming planar laser wavefronts
        ctx.strokeStyle = col.hex; ctx.lineWidth = 2;
        for (let k = 0; k < 4; k++) {
          const wx = 12 + ((t * 42 + k * 21) % (gx - 18));
          ctx.globalAlpha = 0.6;
          ctx.beginPath(); ctx.moveTo(wx, midY - 46); ctx.lineTo(wx, midY + 46); ctx.stroke();
        }
        ctx.globalAlpha = 1;

        // Opaque barrier with EXACTLY TWO slits S1 & S2
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(gx - 3, 20, 6, s1y - 4 - 20);
        ctx.fillRect(gx - 3, s1y + 4, 6, (s2y - 4) - (s1y + 4));
        ctx.fillRect(gx - 3, s2y + 4, 6, 244 - (s2y + 4));

        // Labels S1, S2 & d
        ctx.fillStyle = '#E2E8F0'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText('S₁', gx - 20, s1y + 3);
        ctx.fillText('S₂', gx - 20, s2y + 3);

        // Two coherent expanding Huygens wavelets
        const waveStep = (lam / 400) * 15;
        ctx.lineWidth = 1.25;
        [s1y, s2y].forEach(sy => {
          for (let k = 0; k < 10; k++) {
            const r = ((t * 38 + k * waveStep) % 235);
            ctx.strokeStyle = col.hex;
            ctx.globalAlpha = Math.max(0.04, 0.42 * (1 - r / 235));
            ctx.beginPath(); ctx.arc(gx, sy, r, -Math.PI / 2, Math.PI / 2); ctx.stroke();
          }
        });
        ctx.globalAlpha = 1;

        // Visual ray pair to 1st Maximum (top) showing path difference Δs = 1·λ!
        const fringePx = (lam / 530) * (1.6 / d) * 34; // spacing between maxima on screen
        const targetY = Math.max(28, midY - fringePx);
        ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.3; ctx.setLineDash([4, 4]);
        ctx.beginPath(); ctx.moveTo(gx, s1y); ctx.lineTo(sx, targetY); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(gx, s2y); ctx.lineTo(sx, targetY); ctx.stroke();
        ctx.setLineDash([]);

        // Highlight path difference Δs segment at lower slit S2
        const dx = sx - gx, dy = targetY - s2y;
        const len = Math.hypot(dx, dy);
        const ux = dx / len, uy = dy / len;
        const dsLen = Math.min(26, Math.max(10, (s2y - s1y) * Math.abs(targetY - midY) / len * 1.4));
        ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 3.2;
        ctx.beginPath(); ctx.moveTo(gx, s2y); ctx.lineTo(gx + ux * dsLen, s2y + uy * dsLen); ctx.stroke();
        ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText('Δs = d·sin α', gx + 12, s2y + 18);

        // Smooth cos² double-slit intensity pattern on screen + Intensity graph on right!
        for (let y = 20; y <= 244; y += 2) {
          const u = (y - midY) / fringePx; // integer = max, half-integer = min
          const envelope = Math.exp(-0.045 * u * u); // gentle single-slit envelope
          const I = Math.pow(Math.cos(Math.PI * u), 2) * envelope;
          ctx.fillStyle = col.hex;
          ctx.globalAlpha = Math.max(0.04, I);
          ctx.fillRect(sx - 6, y, 12, 2.5);
        }
        ctx.globalAlpha = 1;

        // Screen border
        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sx - 6, 18); ctx.lineTo(sx - 6, 246); ctx.stroke();

        // cos² Intensity curve right next to the screen!
        ctx.strokeStyle = '#F8FAFC'; ctx.lineWidth = 2;
        ctx.beginPath();
        for (let y = 20; y <= 244; y += 2) {
          const u = (y - midY) / fringePx;
          const envelope = Math.exp(-0.045 * u * u);
          const I = Math.pow(Math.cos(Math.PI * u), 2) * envelope;
          const px = sx + 12 + I * 54;
          if (y === 20) ctx.moveTo(px, y); else ctx.lineTo(px, y);
        }
        ctx.stroke();

        // Annotations for 0. Max, 1. Min, 1. Max
        ctx.fillStyle = '#E2E8F0'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText('I(α) ∝ cos²', sx + 12, 16);
        ctx.fillText('0. Max', sx + 14, midY + 3);
        if (midY - fringePx > 26) {
          ctx.fillStyle = '#86EFAC';
          ctx.fillText('1. Max (Δs=λ)', sx + 14, midY - fringePx + 3);
        }
        if (midY - fringePx * 0.5 > 26) {
          ctx.fillStyle = '#FDA4AF';
          ctx.fillText('1. Min (λ/2)', sx + 14, midY - fringePx * 0.5 + 3);
        }
        ctx.fillStyle = '#94A3B8'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText('2 kohärente Spalte ⇒ breite, weiche Interferenzstreifen', 16, 255);
      } else if (mode === 'grating') {
        const col = lamColor(lam);
        const gx = 105, sx = 396, midY = 132;

        // Incoming animated laser wave
        ctx.strokeStyle = col.hex; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(14, midY); ctx.lineTo(gx, midY); ctx.stroke();

        // Grating slits
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 5;
        ctx.setLineDash([12, 8]);
        ctx.beginPath(); ctx.moveTo(gx, 24); ctx.lineTo(gx, 240); ctx.stroke();
        ctx.setLineDash([]);

        // Expanding Huygens wavelets from 3 slits!
        const slitYs = [midY - 24, midY, midY + 24];
        const waveStep = (lam / 400) * 18;
        ctx.lineWidth = 1.2;
        slitYs.forEach(sy => {
          for (let k = 0; k < 6; k++) {
            const r = ((t * 36 + k * waveStep) % 145);
            ctx.strokeStyle = col.hex;
            ctx.globalAlpha = Math.max(0.05, 0.35 * (1 - r / 145));
            ctx.beginPath(); ctx.arc(gx, sy, r, -Math.PI / 2, Math.PI / 2); ctx.stroke();
          }
        });
        ctx.globalAlpha = 1;

        // Interference rays & bright screen spots
        const sin1 = (lam / 1000) / d;
        const a1 = Math.asin(Math.min(0.95, sin1));
        const y1 = Math.min(106, Math.tan(a1) * 145);

        const orders = [0, y1, -y1];
        const sin2 = (2 * lam / 1000) / d;
        if (sin2 < 0.88) {
          const y2 = Math.tan(Math.asin(sin2)) * 145;
          if (y2 < 114) orders.push(y2, -y2);
        }

        orders.forEach((dy, idx) => {
          ctx.strokeStyle = col.hex;
          ctx.lineWidth = idx === 0 ? 3 : idx <= 2 ? 2.2 : 1.5;
          ctx.globalAlpha = idx === 0 ? 0.95 : idx <= 2 ? 0.82 : 0.55;
          ctx.beginPath(); ctx.moveTo(gx, midY); ctx.lineTo(sx, midY + dy); ctx.stroke();
          ctx.globalAlpha = 1;
          // Glow spot on screen
          const g = ctx.createRadialGradient(sx, midY + dy, 2, sx, midY + dy, idx === 0 ? 14 : 10);
          g.addColorStop(0, '#FFFFFF'); g.addColorStop(0.4, col.hex); g.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = g;
          ctx.beginPath(); ctx.arc(sx, midY + dy, idx === 0 ? 14 : 10, 0, Math.PI * 2); ctx.fill();
        });

        // Screen bar
        ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(sx, 16); ctx.lineTo(sx, 248); ctx.stroke();
        ctx.fillStyle = '#E2E8F0'; ctx.font = 'bold 11px sans-serif';
        ctx.fillText('0.', sx + 12, midY + 4);
        ctx.fillText('1.', sx + 12, midY - y1 + 4);
        ctx.fillText('1.', sx + 12, midY + y1 + 4);
      } else {
        // Standing wave before metal plate!
        const lamPx = 90 + ((lam - 400) / 300) * 110;
        const reflAmp = ((Number(s2.value) - 10) / 20) * 0.6 + 0.4; // 0.4 .. 1.0
        const midY = 132, amp = 34;
        const plateX = 415;

        // Metal plate
        ctx.fillStyle = '#94A3B8'; ctx.fillRect(plateX, 34, 12, 196);
        ctx.fillStyle = '#CBD5E1'; ctx.font = 'bold 10px sans-serif'; ctx.fillText('Metall', plateX - 8, 26);

        ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(24, midY); ctx.lineTo(plateX, midY); ctx.stroke();

        // Forward wave (red thin)
        ctx.strokeStyle = 'rgba(251,113,133,0.45)'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 24; x <= plateX; x += 3) {
          const y = midY - amp * Math.sin(2 * Math.PI * (t * 0.9 - (x - 24) / lamPx));
          if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Reflected wave (blue thin)
        ctx.strokeStyle = 'rgba(56,189,248,0.45)'; ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 24; x <= plateX; x += 3) {
          const dPlate = plateX - x;
          const phaseAtPlate = 2 * Math.PI * (t * 0.9 - (plateX - 24) / lamPx);
          const y = midY + (amp * reflAmp) * Math.sin(phaseAtPlate - 2 * Math.PI * (dPlate / lamPx));
          if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();

        // Sum wave (bright emerald!)
        ctx.strokeStyle = '#34D399'; ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 24; x <= plateX; x += 3) {
          const y1 = -amp * Math.sin(2 * Math.PI * (t * 0.9 - (x - 24) / lamPx));
          const dPlate = plateX - x;
          const phaseAtPlate = 2 * Math.PI * (t * 0.9 - (plateX - 24) / lamPx);
          const y2 = (amp * reflAmp) * Math.sin(phaseAtPlate - 2 * Math.PI * (dPlate / lamPx));
          if (x === 24) ctx.moveTo(x, midY + y1 + y2); else ctx.lineTo(x, midY + y1 + y2);
        }
        ctx.stroke();

        // Bracket showing Δx = λ/2 between adjacent antinodes
        const b1 = plateX - lamPx * 0.75, b2 = plateX - lamPx * 0.25;
        if (b1 > 30) {
          ctx.strokeStyle = '#FBBF24'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(b1, 224); ctx.lineTo(b2, 224);
          ctx.moveTo(b1, 218); ctx.lineTo(b1, 230); ctx.moveTo(b2, 218); ctx.lineTo(b2, 230); ctx.stroke();
          ctx.fillStyle = '#FDE68A'; ctx.font = 'bold 11px sans-serif';
          ctx.fillText('Abstand Maxima: Δx = λ/2', b1 - 24, 246);
        }
        ctx.fillStyle = '#86EFAC'; ctx.font = 'bold 10.5px sans-serif';
        ctx.fillText('━ Grün: Überlagerung (Stehende Welle) · Rot/Blau: Hin & Zurück', 24, 24);
      }
    });
  }

  return {
    stopAll() {
      activeLoops.forEach(l => l.stop());
      activeLoops.length = 0;
    },
    mount(id, root) {
      if (id === 'lab-grav') mountLabGrav(root);
      else if (id === 'lab-cap') mountLabCap(root);
      else if (id === 'lab-mag') mountLabMag(root);
      else if (id === 'lab-ind') mountLabInd(root);
      else if (id === 'lab-lc') mountLabLC(root);
      else if (id === 'lab-lin') mountLabLin(root);
      else if (id === 'lab-waves') mountLabWaves(root);
      else if (id === 'lab-light') mountLabLight(root);
    }
  };
})();
