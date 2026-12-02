(() => {
  'use strict';

  const STORAGE_KEY = 'physik_studio_q1q2_v3';
  const CHAPTERS = window.SCRIPT_CHAPTERS || [];
  const CINEMAS = window.FORMULA_CINEMAS || [];
  const FORMULAS = window.PHYSIK_FORMULAS || [];
  const KLAUSUR = window.PHYSIK_KLAUSUR;

  // Global KaTeX math renderer (true fractions, roots, cancellations!)
  window.renderPhysicsMath = function renderPhysicsMath(el) {
    if (!el || typeof window.renderMathInElement !== 'function') return;
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ],
      throwOnError: false,
      strict: false
    });
  };

  function renderLatexString(latex, displayMode = true) {
    if (typeof window.katex !== 'undefined') {
      try {
        return window.katex.renderToString(latex, { displayMode, throwOnError: false, strict: false });
      } catch {
        return latex;
      }
    }
    return latex;
  }

  let explored = loadExplored();

  function loadExplored() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function markExplored(chapterId) {
    if (!chapterId || explored[chapterId]) return;
    explored[chapterId] = true;
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(explored)); } catch {}
    updateOutlineProgress();
  }

  function updateOutlineProgress() {
    const count = CHAPTERS.filter(c => explored[c.id]).length;
    const total = CHAPTERS.length;
    const countEl = document.getElementById('script-explored-count');
    const barEl = document.getElementById('script-explored-bar');
    if (countEl) countEl.textContent = `${count} / ${total}`;
    if (barEl) barEl.style.width = `${Math.round((count / Math.max(1, total)) * 100)}%`;

    document.querySelectorAll('.outline-link').forEach(a => {
      a.classList.toggle('done', !!explored[a.dataset.sec]);
    });
  }

  // ==================== COMPONENT 1: ANIMATED FORMULA CINEMA ====================
  const cinemaTimers = new Map();

  function mountFormulaCinema(cinema, container, onInteract) {
    let beatIdx = 0;
    let playing = false;
    const uid = `${cinema.id}_${Math.random().toString(36).slice(2, 7)}`;

    container.innerHTML = `
      <div class="cinema-box">
        <div class="cinema-top">
          <div>
            <div class="cinema-badge">${cinema.kicker}</div>
            <h4 class="cinema-title">${cinema.title}</h4>
          </div>
          <div class="cinema-controls">
            <button class="c-btn" data-act="prev">← Zurück</button>
            <button class="c-btn primary" data-act="play">▶ Abspielen</button>
            <button class="c-btn" data-act="next">Weiter →</button>
          </div>
        </div>
        <div class="cinema-stage" data-el="stage"></div>
        <div class="cinema-caption">
          <span class="beat-pill" data-el="pill"></span>
          <div class="cinema-caption-text" data-el="caption"></div>
        </div>
        <div style="margin-top:10px; font-size:0.79rem; color:#94A3B8; display:flex; align-items:center; gap:6px;">
          <span>🧭</span><span><strong>Transfer:</strong> ${cinema.transferHint}</span>
        </div>
        <div class="cinema-dots" data-el="dots"></div>
      </div>
    `;

    window.renderPhysicsMath(container);

    const stage = container.querySelector('[data-el="stage"]');
    const pill = container.querySelector('[data-el="pill"]');
    const caption = container.querySelector('[data-el="caption"]');
    const dotsWrap = container.querySelector('[data-el="dots"]');
    const btnPrev = container.querySelector('[data-act="prev"]');
    const btnPlay = container.querySelector('[data-act="play"]');
    const btnNext = container.querySelector('[data-act="next"]');

    function stopPlay() {
      playing = false;
      btnPlay.textContent = '▶ Abspielen';
      if (cinemaTimers.has(uid)) {
        clearInterval(cinemaTimers.get(uid));
        cinemaTimers.delete(uid);
      }
    }

    function renderBeat() {
      const b = cinema.beats[beatIdx];
      stage.innerHTML = `
        <div class="cinema-math-stage${b.isResult ? ' is-result' : ''}">
          ${renderLatexString(b.latex, true)}
        </div>
      `;
      pill.textContent = b.label;
      caption.innerHTML = b.caption;
      window.renderPhysicsMath(caption);

      btnPrev.disabled = beatIdx === 0;
      btnNext.textContent = beatIdx === cinema.beats.length - 1 ? '↺ Von vorn' : 'Weiter →';

      dotsWrap.innerHTML = cinema.beats.map((_, i) => `
        <button class="cinema-dot ${i === beatIdx ? 'active' : i < beatIdx ? 'past' : ''}" data-i="${i}" aria-label="Schritt ${i + 1}"></button>
      `).join('');

      dotsWrap.querySelectorAll('.cinema-dot').forEach(d => {
        d.addEventListener('click', () => {
          stopPlay();
          beatIdx = Number(d.dataset.i);
          renderBeat();
          if (onInteract) onInteract();
        });
      });
    }

    btnPrev.addEventListener('click', () => {
      stopPlay();
      if (beatIdx > 0) beatIdx--;
      renderBeat();
      if (onInteract) onInteract();
    });

    btnNext.addEventListener('click', () => {
      stopPlay();
      beatIdx = (beatIdx + 1) % cinema.beats.length;
      renderBeat();
      if (onInteract) onInteract();
    });

    btnPlay.addEventListener('click', () => {
      if (onInteract) onInteract();
      if (playing) {
        stopPlay();
        return;
      }
      playing = true;
      btnPlay.textContent = '⏸ Pause';
      if (beatIdx === cinema.beats.length - 1) {
        beatIdx = 0;
        renderBeat();
      }
      const timer = setInterval(() => {
        if (!document.body.contains(container)) {
          stopPlay();
          return;
        }
        if (beatIdx < cinema.beats.length - 1) {
          beatIdx++;
          renderBeat();
        } else {
          stopPlay();
        }
      }, 3300);
      cinemaTimers.set(uid, timer);
    });

    renderBeat();
  }

  // ==================== COMPONENT 2: ANIMATED DOMINO CAUSE-EFFECT FLOW ====================
  function mountCauseFlow(flow, container, onInteract) {
    let showAlt = false;
    let activeIdx = 0;
    let playing = false;
    let playTimer = null;

    function stopCascade() {
      playing = false;
      if (playTimer) {
        clearInterval(playTimer);
        playTimer = null;
      }
    }

    function startCascade() {
      const nodes = showAlt ? flow.alt : flow.normal;
      stopCascade();
      playing = true;
      activeIdx = 0;
      render();
      if (onInteract) onInteract();

      playTimer = setInterval(() => {
        if (!document.body.contains(container)) {
          stopCascade();
          return;
        }
        if (activeIdx < nodes.length - 1) {
          activeIdx++;
          render();
        } else {
          stopCascade();
          render();
        }
      }, 950);
    }

    function render() {
      const nodes = showAlt ? flow.alt : flow.normal;
      const cur = nodes[activeIdx] || nodes[0];
      const isLast = activeIdx >= nodes.length - 1;

      container.innerHTML = `
        <div class="cause-flow ${showAlt ? 'is-alt' : ''}">
          <div class="cause-head">
            <div>
              <div class="kicker-sm">Wirkungskette · Domino-Kaskade</div>
              <h4>${flow.title}</h4>
            </div>
            <div class="cause-branch-pill" role="tablist">
              <button class="cause-branch-btn ${!showAlt ? 'active' : ''}" data-alt="0">${flow.normalLabel}</button>
              <button class="cause-branch-btn alt-branch ${showAlt ? 'active' : ''}" data-alt="1">🔀 ${flow.altLabel}</button>
            </div>
          </div>

          <div class="cause-pipeline">
            ${nodes.map((n, idx) => {
              const isReached = idx <= activeIdx;
              const isActive = idx === activeIdx;
              const dirClass = n.dir ? `dir-${n.dir}` : 'dir-const';
              const symHtml = n.sym ? `<div class="cause-sym-badge ${dirClass}">${n.sym}</div>` : '';
              const arrowHtml = idx < nodes.length - 1 ? `
                <div class="cause-arrow ${idx < activeIdx ? 'lit' : ''}" aria-hidden="true">
                  <div class="cause-arrow-line"></div>
                  <span class="cause-arrow-head">▶</span>
                </div>
              ` : '';
              return `
                <button type="button" class="cause-node-btn ${isReached ? 'reached' : ''} ${isActive ? 'active' : ''}" data-idx="${idx}">
                  <span class="cause-step-num">${n.k}</span>
                  ${symHtml}
                  <span class="cause-node-title">${n.t}</span>
                </button>
                ${arrowHtml}
              `;
            }).join('')}
          </div>

          <div class="cause-spotlight">
            <div class="cause-spot-main">
              <div class="cause-spot-kicker">${cur.k} · Stufe ${activeIdx + 1} von ${nodes.length} ${showAlt ? '· Alternativ-Szenario' : '· Standardszenario'}</div>
              <div class="cause-spot-title">${cur.t}</div>
              <p class="cause-spot-desc">${cur.d}</p>
            </div>
            <div class="cause-spot-actions">
              <button type="button" class="btn btn-subtle" data-act="play" style="padding:8px 13px; font-size:0.82rem;">
                ${playing ? '⏸ Stopp' : '▶ Kette abspielen'}
              </button>
              <button type="button" class="btn btn-primary" data-act="next" style="padding:8px 14px; font-size:0.82rem;">
                ${isLast ? '↺ Von vorn' : 'Weiter →'}
              </button>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll('.cause-branch-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const nextAlt = btn.dataset.alt === '1';
          if (nextAlt !== showAlt) {
            showAlt = nextAlt;
            startCascade();
          }
        });
      });

      container.querySelectorAll('.cause-node-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          stopCascade();
          activeIdx = Number(btn.dataset.idx);
          render();
          if (onInteract) onInteract();
        });
      });

      const playBtn = container.querySelector('[data-act="play"]');
      if (playBtn) {
        playBtn.addEventListener('click', () => {
          if (playing) {
            stopCascade();
            render();
          } else {
            startCascade();
          }
        });
      }

      const nextBtn = container.querySelector('[data-act="next"]');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          stopCascade();
          activeIdx = (activeIdx + 1) % nodes.length;
          render();
          if (onInteract) onInteract();
        });
      }

      window.renderPhysicsMath(container);
    }

    render();
  }

  // ==================== COMPONENT 3: ZERO-FRICTION TRANSFER PLAYBOOK ====================
  function mountPlaybook(pb, container, onComplete) {
    let stepIdx = 0;
    const solved = {}; // stepIdx -> true
    let lastFeedback = null;

    function render() {
      const step = pb.steps[stepIdx];
      const allDone = Object.keys(solved).length === pb.steps.length;

      container.innerHTML = `
        <div class="playbook-card">
          <div class="playbook-head">
            <div>
              <div class="kicker-sm" style="color:var(--apple-blue);">${pb.badge}</div>
              <h4 style="margin:3px 0 0; font-size:1.08rem; font-weight:800;">${pb.title}</h4>
            </div>
            ${allDone ? '<span style="background:var(--emerald-soft); color:#047857; font-weight:800; font-size:0.78rem; padding:5px 11px; border-radius:999px;">✓ Transfer gemeistert</span>' : ''}
          </div>
          <div class="playbook-scenario">${pb.scenario}</div>

          <div class="playbook-step-bar">
            ${pb.steps.map((_, i) => `
              <button class="pb-step-pill ${i === stepIdx ? 'current' : solved[i] ? 'done' : ''}" data-go="${i}" style="border:none; cursor:pointer;">
                ${solved[i] ? '✓ ' : ''}Schritt ${i + 1}
              </button>
            `).join('')}
          </div>

          <div style="font-weight:800; font-size:0.95rem; margin-bottom:10px;">${step.q}</div>

          <div class="pb-options">
            ${step.options.map((opt, idx) => `
              <button class="pb-opt ${solved[stepIdx] && opt.ok ? 'ok' : ''}" data-opt="${idx}">
                ${opt.text}
              </button>
            `).join('')}
          </div>

          ${lastFeedback ? `
            <div class="pb-feedback ${lastFeedback.ok ? 'ok' : 'hint'}">
              <strong>${lastFeedback.ok ? '✅ Genau richtig!' : '💡 Kurzer Denkanstoß:'}</strong> ${lastFeedback.text}
              ${lastFeedback.ok && stepIdx < pb.steps.length - 1 ? `
                <div style="margin-top:10px;">
                  <button class="btn btn-primary" id="pb-next-step">Nächster Schritt →</button>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>
      `;

      container.querySelectorAll('.pb-step-pill').forEach(p => {
        p.addEventListener('click', () => {
          stepIdx = Number(p.dataset.go);
          lastFeedback = null;
          render();
        });
      });

      container.querySelectorAll('.pb-opt').forEach(btn => {
        btn.addEventListener('click', () => {
          const opt = step.options[Number(btn.dataset.opt)];
          if (opt.ok) {
            solved[stepIdx] = true;
            lastFeedback = { ok: true, text: opt.fb };
            if (Object.keys(solved).length === pb.steps.length && onComplete) onComplete();
            render();
          } else {
            btn.classList.add('try-again');
            lastFeedback = { ok: false, text: opt.fb };
            render();
          }
        });
      });

      const nextBtn = container.querySelector('#pb-next-step');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          stepIdx++;
          lastFeedback = null;
          render();
        });
      }
      window.renderPhysicsMath(container);
    }

    render();
  }

  // ==================== TAB 1: LONG-FORM INTERACTIVE VISUAL SCRIPT ====================
  function renderScriptTab() {
    const stream = document.getElementById('script-stream');
    stream.innerHTML = `
      <div class="hero-editorial">
        <span class="hero-badge">⚛️ Physik Leistungskurs · Q1, Q2 &amp; Q3</span>
        <h1>Systeme wirklich verstehen — statt Formeln stumpf auswendig lernen.</h1>
        <p>In der Klausur liegt die Formelsammlung neben dir. Dieses interaktive Skript zeigt dir mit <strong>8 animierten Formel-Kinos</strong>, <strong>8 Echtzeit-Laboren</strong>, <strong>interaktiven Domino-Wirkungsketten</strong> und <strong>Transfer-Playbooks</strong>, wie Q1 (Felder &amp; Teilchen), Q2 (Induktion &amp; Schwingkreis) und Q3 (Wellen &amp; Optik) im Kern funktionieren — damit du sie mühelos auf jedes unbekannte Problem anwenden kannst.</p>
        <div class="hero-pillars">
          <div class="hero-pillar">
            <strong>🎬 8 Formel-Kinos</strong>
            <span>Schau live zu, wie sich Grundgesetze zusammensetzen, kürzen und verwandeln.</span>
          </div>
          <div class="hero-pillar">
            <strong>🔬 8 Echtzeit-Labore</strong>
            <span>Ionen, Spulen, Schwingkreise, Brechung, Doppler &amp; optisches Gitter live steuern.</span>
          </div>
          <div class="hero-pillar">
            <strong>🔗 Domino-Wirkungsketten</strong>
            <span>Sieh visuell mit Symbol-Kaskaden, wie eine Änderung das ganze System kippt.</span>
          </div>
        </div>
      </div>
    `;

    CHAPTERS.forEach(ch => {
      const sec = document.createElement('article');
      sec.className = 'chapter-section apple-card';
      sec.id = ch.id;

      sec.innerHTML = `
        <header class="chapter-header">
          <div>
            <span class="chapter-pill ${ch.pillClass}">${ch.pill}</span>
            <h2>${ch.title}</h2>
            <p class="chapter-aha">${ch.aha}</p>
          </div>
        </header>
        <div class="chapter-body">
          <div class="intuition-strip">
            ${ch.intuitions.map(it => `
              <div class="intuition-tile">
                <div class="tile-icon">${it.icon}</div>
                <strong>${it.title}</strong>
                <p>${it.text}</p>
              </div>
            `).join('')}
          </div>
          <div class="slot-lab"></div>
          ${ch.secondCinemaId ? '<div class="slot-cinema-2"></div>' : ''}
          ${ch.cinemaId ? '<div class="slot-cinema"></div>' : ''}
          <div class="slot-cause"></div>
          <div class="slot-playbook"></div>
        </div>
      `;

      stream.appendChild(sec);

      // Mount Live Lab
      window.LABS_ENGINE.mount(ch.labId, sec.querySelector('.slot-lab'));

      // Mount Formula Cinemas
      if (ch.secondCinemaId) {
        const c2 = CINEMAS.find(x => x.id === ch.secondCinemaId);
        if (c2) mountFormulaCinema(c2, sec.querySelector('.slot-cinema-2'), () => markExplored(ch.id));
      }
      if (ch.cinemaId) {
        const c1 = CINEMAS.find(x => x.id === ch.cinemaId);
        if (c1) mountFormulaCinema(c1, sec.querySelector('.slot-cinema'), () => markExplored(ch.id));
      }

      // Mount Cause-Effect Flow
      mountCauseFlow(ch.causeFlow, sec.querySelector('.slot-cause'), () => markExplored(ch.id));

      // Mount Transfer Playbook
      mountPlaybook(ch.playbook, sec.querySelector('.slot-playbook'), () => markExplored(ch.id));
      window.renderPhysicsMath(sec.querySelector('.chapter-header'));
      window.renderPhysicsMath(sec.querySelector('.intuition-strip'));
    });

    updateOutlineProgress();
  }

  // ==================== TAB 2: FORMULA CINEMAS HUB ====================
  function renderCinemasHub() {
    const hub = document.getElementById('cinemas-hub');
    hub.innerHTML = `
      <div style="margin-bottom:22px;">
        <div class="kicker-sm" style="color:var(--apple-blue);">Alle 8 animierten Herleitungen auf einer Seite</div>
        <h2 class="font-display" style="margin:4px 0 8px; font-size:1.85rem;">🎬 Formel-Kino (Q1, Q2 &amp; Q3)</h2>
        <p style="margin:0; color:var(--ink-secondary); max-width:720px;">Drücke bei jeder Herleitung einfach auf <strong>▶ Abspielen</strong> und beobachte Schritt für Schritt mit echten Bruchstrichen &amp; Wurzeln, welche Größen sich wegkürzen, was eingesetzt wird und welches Muster hinter jeder Formel steckt.</p>
      </div>
      <div id="cinemas-list" style="display:flex; flex-direction:column; gap:20px;"></div>
    `;
    const list = hub.querySelector('#cinemas-list');
    CINEMAS.forEach(c => {
      const wrap = document.createElement('div');
      list.appendChild(wrap);
      mountFormulaCinema(c, wrap, () => markExplored(c.chapterId));
    });
  }

  // ==================== TAB 3: TRANSFER WORKBENCH ====================
  function renderTransferHub() {
    const hub = document.getElementById('transfer-hub');
    hub.innerHTML = `
      <div style="margin-bottom:22px;">
        <div class="kicker-sm" style="color:var(--emerald);">Vom Lehrbuch auf unbekannte Klausur-Geräte (Q1, Q2 &amp; Q3)</div>
        <h2 class="font-display" style="margin:4px 0 8px; font-size:1.85rem;">🧭 Transfer-Werkstatt: 8 neue Probleme knacken</h2>
        <p style="margin:0; color:var(--ink-secondary); max-width:740px;">In der Klausur bekommst du selten das identische Schulbeispiel — sondern ein <strong>neues Gerät</strong> (Zyklotron, Regensensor, Induktionsherd, Glasfaserkabel, Noise-Cancelling, Blu-ray). Trainiere hier völlig entspannt die 3-Schritt-Strategie: <em>1. System erkennen → 2. Tafelwerk-Formel wählen → 3. Folgen vorhersagen!</em></p>
      </div>
      <div id="transfer-list" style="display:flex; flex-direction:column; gap:20px;"></div>
    `;
    const list = hub.querySelector('#transfer-list');
    CHAPTERS.forEach(ch => {
      const wrap = document.createElement('div');
      list.appendChild(wrap);
      mountPlaybook(ch.playbook, wrap, () => markExplored(ch.id));
    });
  }

  // ==================== TAB 4: 300-MIN KLAUSUR SIMULATOR (Q1 & Q2) ====================
  let exam = {
    phase: 'select',
    selectedIds: ['exam_A', 'exam_B'],
    durationMin: 300,
    remainingSec: 300 * 60,
    paused: false,
    timerHandle: null,
    numericAnswers: {},
    textAnswers: {},
    selfBE: {}
  };

  function parseGermanNumber(str) {
    if (typeof str !== 'string') return NaN;
    const c = str.trim().replace(/\s+/g, '').replace(',', '.');
    return c ? Number(c) : NaN;
  }

  function formatHMS(sec) {
    const s = Math.max(0, sec);
    return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map(v => String(v).padStart(2, '0')).join(':');
  }

  function berlinNP(pct) {
    if (pct >= 95) return 15; if (pct >= 90) return 14; if (pct >= 85) return 13;
    if (pct >= 80) return 12; if (pct >= 75) return 11; if (pct >= 70) return 10;
    if (pct >= 65) return 9; if (pct >= 60) return 8; if (pct >= 55) return 7;
    if (pct >= 50) return 6; if (pct >= 45) return 5; if (pct >= 40) return 4;
    if (pct >= 33) return 3; if (pct >= 27) return 2; if (pct >= 20) return 1;
    return 0;
  }

  function stopExamTimer() {
    if (exam.timerHandle) { clearInterval(exam.timerHandle); exam.timerHandle = null; }
  }

  function renderKlausurTab() {
    const hub = document.getElementById('klausur-hub');
    if (exam.phase === 'select') {
      stopExamTimer();
      const canStart = exam.selectedIds.length === 2;
      hub.innerHTML = `
        <div class="hero-editorial" style="margin-bottom:22px;">
          <span class="hero-badge">⏱️ Berlin LK Original-Format · Q1, Q2 &amp; Q3</span>
          <h1 style="font-size:1.9rem;">300-Minuten Klausur-Simulator (2 Aufgaben wählen)</h1>
          <p>Genau wie in deiner echten 300-Minuten-Klausur: Du bearbeitest genau <strong>2 Aufgabenstellungen</strong> (je 50 BE → 100 BE gesamt). Hier stehen dir <strong>4 komplette Aufgabenstellungen aus Q1, Q2 &amp; Q3</strong> zur Wahl, inklusive Musterlösung &amp; Berliner Abitur-Notenpunkten (0–15 NP).</p>
          <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
            <label style="font-size:0.84rem; font-weight:700; color:#CBD5E1;">Zeitrahmen:</label>
            <select id="exam-dur" class="apple-input" style="width:auto; padding:7px 12px; font-weight:700;">
              <option value="300" ${exam.durationMin === 300 ? 'selected' : ''}>300 Min (Original-Klausur)</option>
              <option value="180" ${exam.durationMin === 180 ? 'selected' : ''}>180 Min (Kompakt)</option>
              <option value="90" ${exam.durationMin === 90 ? 'selected' : ''}>90 Min (Schnell-Check)</option>
            </select>
          </div>
        </div>

        <h3 style="margin:0 0 8px; font-weight:800;">Wähle genau 2 der ${KLAUSUR.tasks.length} Aufgabenstellungen (${exam.selectedIds.length}/2 gewählt):</h3>
        <div class="exam-grid-3">
          ${KLAUSUR.tasks.map(t => {
            const sel = exam.selectedIds.includes(t.id);
            return `
              <div class="apple-card exam-card ${sel ? 'selected' : ''}" data-tid="${t.id}">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span style="font-size:0.75rem; font-weight:800; color:${sel ? 'var(--apple-blue)' : 'var(--ink-muted)'};">${sel ? '✓ ' : ''}${t.code}</span>
                  <span style="font-size:0.76rem; font-weight:800; color:var(--ink-muted);">${t.totalBE} BE</span>
                </div>
                <h4 style="margin:2px 0; font-size:1.05rem; font-weight:800;">${t.title}</h4>
                <p style="margin:0; font-size:0.84rem; color:var(--ink-secondary);">${t.subtitle}</p>
                <div class="chip-row" style="margin-top:auto; padding-top:8px;">
                  ${t.topics.map(tp => `<span style="font-size:0.72rem; font-weight:700; padding:3px 8px; border-radius:7px; background:var(--surface-subtle); color:var(--ink-secondary);">${tp}</span>`).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <div style="display:flex; justify-content:flex-end;">
          <button class="btn btn-primary" id="start-exam-btn" ${canStart ? '' : 'disabled'} style="padding:13px 26px; font-size:0.96rem;">
            Klausur starten (${exam.durationMin} Min) →
          </button>
        </div>
      `;

      hub.querySelector('#exam-dur').addEventListener('change', (e) => {
        exam.durationMin = Number(e.target.value);
        renderKlausurTab();
      });
      hub.querySelectorAll('.exam-card').forEach(c => {
        c.addEventListener('click', () => {
          const id = c.dataset.tid;
          if (exam.selectedIds.includes(id)) exam.selectedIds = exam.selectedIds.filter(x => x !== id);
          else if (exam.selectedIds.length < 2) exam.selectedIds.push(id);
          else exam.selectedIds = [exam.selectedIds[1], id];
          renderKlausurTab();
        });
      });
      hub.querySelector('#start-exam-btn').addEventListener('click', () => {
        exam.phase = 'active';
        exam.remainingSec = exam.durationMin * 60;
        exam.paused = false;
        exam.numericAnswers = {};
        exam.textAnswers = {};
        exam.selfBE = {};
        stopExamTimer();
        exam.timerHandle = setInterval(() => {
          if (exam.paused || exam.phase !== 'active') return;
          exam.remainingSec = Math.max(0, exam.remainingSec - 1);
          const ck = document.getElementById('exam-clock');
          if (ck) ck.textContent = formatHMS(exam.remainingSec);
          if (exam.remainingSec === 0) finishExam();
        }, 1000);
        renderKlausurTab();
      });
    } else if (exam.phase === 'active') {
      const chosen = KLAUSUR.tasks.filter(t => exam.selectedIds.includes(t.id));
      hub.innerHTML = `
        <div class="exam-sticky">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="font-size:0.84rem; color:#94A3B8; font-weight:700;">Restzeit</span>
            <span class="exam-clock" id="exam-clock">${formatHMS(exam.remainingSec)}</span>
          </div>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button class="c-btn" id="ex-pause">${exam.paused ? '▶ Weiter' : '⏸ Pause'}</button>
            <button class="c-btn" id="ex-formulas">📐 Tafelwerk</button>
            <button class="btn btn-emerald" id="ex-submit" style="padding:7px 14px; font-size:0.82rem;">Abgeben &amp; Auswerten ✓</button>
            <button class="btn btn-rose" id="ex-abort" style="padding:7px 14px; font-size:0.82rem;">Abbrechen</button>
          </div>
        </div>
        ${chosen.map(task => `
          <div class="apple-card exam-paper">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; margin-bottom:16px;">
              <div>
                <div class="kicker-sm" style="color:var(--apple-blue);">${task.code}</div>
                <h3 style="margin:3px 0 2px; font-size:1.3rem; font-weight:800;">${task.title}</h3>
                <div style="font-size:0.86rem; color:var(--ink-secondary);">${task.subtitle}</div>
              </div>
              <span style="background:var(--violet-soft); color:var(--violet); font-weight:800; font-size:0.8rem; padding:5px 11px; border-radius:999px;">${task.totalBE} BE</span>
            </div>
            ${task.materials.map(m => `<div class="exam-mat"><strong>📄 ${m.title}</strong><div style="margin-top:4px;">${m.body}</div></div>`).join('')}
            ${task.subtasks.map(st => `
              <div class="exam-sub">
                <div style="display:flex; justify-content:space-between; gap:10px; margin-bottom:8px;">
                  <div style="font-weight:700; font-size:0.94rem;"><span style="color:var(--apple-blue);">${st.num}</span> ${st.prompt}</div>
                  <span style="font-size:0.78rem; font-weight:800; color:var(--ink-muted); white-space:nowrap;">${st.be} BE</span>
                </div>
                ${st.numericCheck ? `
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin:8px 0; background:var(--surface-subtle); padding:8px 12px; border-radius:10px;">
                    <span style="font-size:0.84rem; font-weight:700;">Ergebnis (${st.numericCheck.label}):</span>
                    <input type="text" inputmode="decimal" class="apple-input ex-num" data-st="${st.id}" style="width:130px; padding:6px 10px;" value="${exam.numericAnswers[st.id] || ''}" placeholder="Wert..." />
                    <span style="font-weight:800; font-size:0.86rem; color:var(--apple-blue);">${st.numericCheck.unit}</span>
                  </div>
                ` : ''}
                <textarea class="apple-input ex-txt" data-st="${st.id}" rows="3" placeholder="Notiere Ansatz, System-Begründung oder Rechenweg...">${exam.textAnswers[st.id] || ''}</textarea>
              </div>
            `).join('')}
          </div>
        `).join('')}
      `;
      hub.querySelectorAll('.ex-num').forEach(i => i.addEventListener('input', () => { exam.numericAnswers[i.dataset.st] = i.value; }));
      hub.querySelectorAll('.ex-txt').forEach(t => t.addEventListener('input', () => { exam.textAnswers[t.dataset.st] = t.value; }));
      hub.querySelector('#ex-pause').addEventListener('click', (e) => { exam.paused = !exam.paused; e.target.textContent = exam.paused ? '▶ Weiter' : '⏸ Pause'; });
      hub.querySelector('#ex-formulas').addEventListener('click', openDrawer);
      hub.querySelector('#ex-submit').addEventListener('click', finishExam);
      hub.querySelector('#ex-abort').addEventListener('click', () => { stopExamTimer(); exam.phase = 'select'; renderKlausurTab(); });
    } else {
      const chosen = KLAUSUR.tasks.filter(t => exam.selectedIds.includes(t.id));
      function refreshGrade() {
        let e = 0, m = 0;
        chosen.forEach(t => t.subtasks.forEach(st => { m += st.be; e += Math.min(st.be, Math.max(0, Number(exam.selfBE[st.id] || 0))); }));
        const pct = m ? Math.round((e / m) * 100) : 0;
        document.getElementById('np-big').textContent = `${berlinNP(pct)} Notenpunkte`;
        document.getElementById('np-sub').textContent = `${e} von ${m} BE (${pct} %) · Berliner Abitur-Skala`;
      }
      hub.innerHTML = `
        <div class="apple-card" style="padding:26px; text-align:center; margin-bottom:22px; background:linear-gradient(135deg,#ECFDF5,#EFF6FF);">
          <div class="kicker-sm" style="color:#047857;">Selbstauswertung mit Erwartungshorizont</div>
          <div id="np-big" style="font-size:2.6rem; font-weight:900; letter-spacing:-0.03em; color:#065F46; margin:4px 0;">—</div>
          <div id="np-sub" style="font-weight:700; color:var(--ink-secondary); margin-bottom:14px;"></div>
          <button class="btn btn-primary" id="ex-new">Neue Aufgaben-Auswahl starten</button>
        </div>
        ${chosen.map(task => `
          <div class="apple-card exam-paper">
            <h3 style="margin:0 0 14px; font-weight:800;">${task.code}: ${task.title}</h3>
            ${task.subtasks.map(st => {
              let numNote = '';
              if (st.numericCheck) {
                const raw = exam.numericAnswers[st.id] || '';
                const v = parseGermanNumber(raw);
                const ok = !Number.isNaN(v) && Math.abs(v - st.numericCheck.answer) <= st.numericCheck.tolerance;
                numNote = ok
                  ? `<div style="margin-top:6px; color:#047857; font-weight:800; font-size:0.86rem;">✅ Rechenwert korrekt (${raw} ${st.numericCheck.unit})</div>`
                  : `<div style="margin-top:6px; color:var(--rose); font-weight:700; font-size:0.86rem;">⚠️ Eingabe: ${raw || '—'} · Soll: ${String(st.numericCheck.answer).replace('.', ',')} ${st.numericCheck.unit}</div>`;
              }
              return `
                <div class="exam-sub">
                  <div style="font-weight:700; font-size:0.93rem;">${st.num} ${st.prompt}</div>
                  ${numNote}
                  <div class="exam-sol">
                    <strong>✅ Musterlösung:</strong><br>${st.solution}
                    <div style="margin-top:10px; display:flex; align-items:center; gap:8px;">
                      <strong style="font-size:0.84rem;">Erreichte BE:</strong>
                      <input type="number" min="0" max="${st.be}" class="apple-input ex-be" data-st="${st.id}" style="width:74px; padding:5px 8px; text-align:center; font-weight:800;" value="${exam.selfBE[st.id] ?? 0}" />
                      <span style="font-weight:700;">/ ${st.be} BE</span>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        `).join('')}
      `;
      hub.querySelectorAll('.ex-be').forEach(i => i.addEventListener('input', () => { exam.selfBE[i.dataset.st] = Number(i.value); refreshGrade(); }));
      hub.querySelector('#ex-new').addEventListener('click', () => { exam.phase = 'select'; renderKlausurTab(); });
      refreshGrade();
    }
    window.renderPhysicsMath(hub);
  }

  function finishExam() {
    stopExamTimer();
    exam.phase = 'review';
    const chosen = KLAUSUR.tasks.filter(t => exam.selectedIds.includes(t.id));
    chosen.forEach(t => t.subtasks.forEach(st => {
      if (st.numericCheck) {
        const v = parseGermanNumber(exam.numericAnswers[st.id] || '');
        exam.selfBE[st.id] = (!Number.isNaN(v) && Math.abs(v - st.numericCheck.answer) <= st.numericCheck.tolerance) ? st.be : 0;
      } else {
        exam.selfBE[st.id] = (exam.textAnswers[st.id] || '').trim().length > 20 ? Math.round(st.be * 0.7) : 0;
      }
    }));
    renderKlausurTab();
  }

  // ==================== TAB 5 & DRAWER: TAFELWERK FINDER ====================
  function buildFormulaListHTML(query = '') {
    const q = query.trim().toLowerCase();
    const sections = FORMULAS.map(sec => {
      const items = sec.items.filter(it =>
        !q || it.name.toLowerCase().includes(q) || it.when.toLowerCase().includes(q) || it.tags.includes(q) || (it.latex || '').toLowerCase().includes(q)
      );
      if (items.length === 0) return '';
      return `
        <div style="margin-bottom:20px;">
          <h3 style="margin:0 0 10px; font-size:1.05rem; font-weight:800;">${sec.title}</h3>
          ${items.map(it => `
            <div class="formula-card-item">
              <div>
                <div style="font-weight:800; font-size:0.93rem;">${it.name}</div>
                <div style="font-size:0.83rem; color:var(--ink-secondary); margin-top:2px;"><strong>Wann nutzen?</strong> ${it.when}</div>
              </div>
              <div class="formula-expr">${renderLatexString(it.latex, true)}</div>
            </div>
          `).join('')}
        </div>
      `;
    }).join('');
    return sections || `<div class="apple-card" style="padding:24px; text-align:center; color:var(--ink-muted);">Kein Eintrag für „${query}“ gefunden.</div>`;
  }

  function renderFormulasTab() {
    const hub = document.getElementById('formulas-hub');
    hub.innerHTML = `
      <div style="margin-bottom:18px;">
        <div class="kicker-sm" style="color:var(--apple-blue);">Dein Wegweiser für die echte Formelsammlung</div>
        <h2 class="font-display" style="margin:4px 0 8px; font-size:1.85rem;">📐 Q1, Q2 &amp; Q3 Tafelwerk-Wegweiser</h2>
        <p style="margin:0 0 14px; color:var(--ink-secondary);">Tippe einfach ein Stichwort aus einer Aufgabe ein (z. B. <em>Finger, Kreisbahn, Trafo, Steigung, Gitter, CD, Totalreflexion, Doppler, Mikrowelle</em>) — und du siehst sofort die echte Formel mit Bruchstrichen &amp; Wurzeln und wann du sie einsetzt!</p>
        <input type="search" id="main-formula-search" class="apple-input" placeholder="Stichwort suchen (z. B. Kreisbahn, Trafo, Gitter, CD, Doppler, Totalreflexion)..." />
      </div>
      <div id="main-formula-list">${buildFormulaListHTML()}</div>
    `;
    const listEl = hub.querySelector('#main-formula-list');
    window.renderPhysicsMath(listEl);
    hub.querySelector('#main-formula-search').addEventListener('input', (e) => {
      listEl.innerHTML = buildFormulaListHTML(e.target.value);
      window.renderPhysicsMath(listEl);
    });
  }

  // Drawer
  const drawer = document.getElementById('formula-drawer');
  const drawerBody = document.getElementById('drawer-body');
  const drawerSearch = document.getElementById('drawer-search');

  function openDrawer() {
    drawerBody.innerHTML = buildFormulaListHTML(drawerSearch.value);
    window.renderPhysicsMath(drawerBody);
    drawer.classList.remove('hidden');
  }
  function closeDrawer() {
    drawer.classList.add('hidden');
  }

  document.getElementById('open-formula-drawer-btn').addEventListener('click', openDrawer);
  document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
  drawerSearch.addEventListener('input', (e) => {
    drawerBody.innerHTML = buildFormulaListHTML(e.target.value);
    window.renderPhysicsMath(drawerBody);
  });

  // ==================== TAB NAVIGATION & SCROLL SPY ====================
  let renderedTabs = { script: false, cinemas: false, transfer: false, klausur: false, formulas: false };

  function switchTab(tabName) {
    document.querySelectorAll('.seg-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabName));
    document.querySelectorAll('.tab-view').forEach(v => v.classList.toggle('active', v.id === `tab-${tabName}`));

    if (tabName === 'cinemas' && !renderedTabs.cinemas) { renderCinemasHub(); renderedTabs.cinemas = true; }
    if (tabName === 'transfer' && !renderedTabs.transfer) { renderTransferHub(); renderedTabs.transfer = true; }
    if (tabName === 'klausur' && !renderedTabs.klausur) { renderKlausurTab(); renderedTabs.klausur = true; }
    if (tabName === 'formulas' && !renderedTabs.formulas) { renderFormulasTab(); renderedTabs.formulas = true; }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  document.querySelectorAll('.seg-btn').forEach(b => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  document.getElementById('brand-home').addEventListener('click', () => switchTab('script'));

  // Scroll progress bar & active chapter outline spy
  window.addEventListener('scroll', () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const pct = h > 0 ? Math.min(100, Math.max(0, (window.scrollY / h) * 100)) : 0;
    const bar = document.getElementById('scroll-progress-bar');
    if (bar) bar.style.width = `${pct}%`;

    const links = document.querySelectorAll('.outline-link');
    let currentId = CHAPTERS[0] ? CHAPTERS[0].id : '';
    CHAPTERS.forEach(ch => {
      const el = document.getElementById(ch.id);
      if (el && el.getBoundingClientRect().top <= 160) currentId = ch.id;
    });
    links.forEach(a => a.classList.toggle('active', a.dataset.sec === currentId));
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDrawer();
  });

  // ==================== BOOT ====================
  renderScriptTab();
  renderedTabs.script = true;
})();
