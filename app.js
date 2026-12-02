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
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function mountPlaybook(pb, container, onComplete) {
    let stepIdx = 0;
    const solved = {}; // stepIdx -> true
    const wrongClicked = {}; // stepIdx -> Set of option indices
    let lastFeedback = null;

    // Shuffle options once per mount so the correct answer is never predictably at the top!
    const shuffledOptionsByStep = pb.steps.map(st => shuffleArray(st.options));
    // Guarantee not all steps accidentally put the correct answer at index 0
    if (shuffledOptionsByStep.length > 1 && shuffledOptionsByStep.every(opts => opts[0] && opts[0].ok)) {
      const last = shuffledOptionsByStep[shuffledOptionsByStep.length - 1];
      if (last.length > 1) [last[0], last[last.length - 1]] = [last[last.length - 1], last[0]];
    }

    function render() {
      const step = pb.steps[stepIdx];
      const opts = shuffledOptionsByStep[stepIdx];
      const wrongSet = wrongClicked[stepIdx] || new Set();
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
            ${opts.map((opt, idx) => `
              <button class="pb-opt ${solved[stepIdx] && opt.ok ? 'ok' : wrongSet.has(idx) ? 'try-again' : ''}" data-opt="${idx}">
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
          const idx = Number(btn.dataset.opt);
          const opt = opts[idx];
          if (opt.ok) {
            solved[stepIdx] = true;
            lastFeedback = { ok: true, text: opt.fb };
            if (Object.keys(solved).length === pb.steps.length && onComplete) onComplete();
            render();
          } else {
            if (!wrongClicked[stepIdx]) wrongClicked[stepIdx] = new Set();
            wrongClicked[stepIdx].add(idx);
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
        <p>In der Klausur liegt die Formelsammlung neben dir. Dieses interaktive Skript zeigt dir mit <strong>9 animierten Formel-Kinos</strong>, <strong>8 Echtzeit-Laboren</strong>, <strong>interaktiven Domino-Wirkungsketten</strong> und <strong>Transfer-Playbooks</strong>, wie Q1 (Felder &amp; Teilchen), Q2 (Induktion &amp; Schwingkreis) und Q3 (Wellen &amp; Optik) im Kern funktionieren — damit du sie mühelos auf jedes unbekannte Problem anwenden kannst.</p>
        <div class="hero-pillars">
          <div class="hero-pillar">
            <strong>🎬 9 Formel-Kinos</strong>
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
        <div class="kicker-sm" style="color:var(--apple-blue);">Alle ${CINEMAS.length} animierten Herleitungen auf einer Seite</div>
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

  // ==================== TAB 3: TRANSFER WORKBENCH + 8 APPLICATION CHALLENGES ====================
  const PRACTICE_TASKS = window.PRACTICE_TASKS || [];
  const PRACTICE_STORAGE_KEY = 'physik_studio_practice_done_v1';
  let practiceDone = (() => {
    try { return JSON.parse(localStorage.getItem(PRACTICE_STORAGE_KEY) || '{}'); } catch { return {}; }
  })();
  let transferMode = 'practice'; // 'practice' | 'playbooks'

  function savePracticeDone() {
    try { localStorage.setItem(PRACTICE_STORAGE_KEY, JSON.stringify(practiceDone)); } catch {}
  }

  function mountPracticeTaskCard(task, container, onStatusChange) {
    const partState = {};
    task.parts.forEach(p => {
      partState[p.id] = { val: '', note: '', check: null, hintLevel: 0, showSol: false };
    });

    function render() {
      const isDone = !!practiceDone[task.id];
      container.innerHTML = `
        <div class="practice-card ${isDone ? 'is-done' : ''}">
          <div class="practice-card-head">
            <div>
              <span class="chapter-pill ${task.pillClass}" style="margin-bottom:5px;">Aufgabe ${task.num} · ${task.pill}</span>
              <h4 style="margin:2px 0 0; font-size:1.12rem; font-weight:800;">${task.title}</h4>
            </div>
            <div style="display:flex; gap:6px; flex-wrap:wrap; align-items:center;">
              <button type="button" class="f-mini-btn" data-act="open-tafel">📐 Tafelwerk</button>
              <button type="button" class="f-mini-btn" data-act="go-ch">📖 Kapitel →</button>
              <button type="button" class="f-mini-btn ${isDone ? 'open' : ''}" data-act="toggle-done">
                ${isDone ? '✓ Geschafft' : '○ Als geschafft markieren'}
              </button>
            </div>
          </div>

          <div class="playbook-scenario">${task.scenario}</div>

          ${task.parts.map(p => {
            const st = partState[p.id];
            return `
              <div class="practice-part" data-pid="${p.id}">
                <div class="practice-part-label">${p.label}</div>
                <div style="font-size:0.92rem; font-weight:600; color:var(--ink); line-height:1.48;">${p.prompt}</div>

                ${p.numeric ? `
                  <div class="practice-num-row">
                    <span style="font-size:0.83rem; font-weight:700;">${p.numeric.label}:</span>
                    <input type="text" inputmode="decimal" class="apple-input pt-num-in" data-pid="${p.id}" style="width:128px; padding:6px 10px; font-weight:700;" value="${st.val}" placeholder="Dein Wert..." />
                    <span style="font-weight:800; font-size:0.85rem; color:var(--apple-blue);">${p.numeric.unit}</span>
                    <button type="button" class="btn btn-primary pt-check-btn" data-pid="${p.id}" style="padding:6px 13px; font-size:0.8rem;">Prüfen ✓</button>
                    ${st.check === 'ok' ? `<span class="practice-check-badge ok">✅ Exakt richtig!</span>` : ''}
                    ${st.check === 'wrong' ? `<span class="practice-check-badge wrong">↺ Noch nicht ganz — schau in Tipp 1 oder prüfe die SI-Einheiten!</span>` : ''}
                  </div>
                ` : ''}

                <textarea class="apple-input pt-note-in" data-pid="${p.id}" rows="2" placeholder="Notiere hier deinen Formel-Ansatz, Rechenweg oder deine Begründung...">${st.note}</textarea>

                <div class="practice-btn-row">
                  <button type="button" class="f-mini-btn pt-hint-btn" data-pid="${p.id}">
                    ${st.hintLevel === 0 ? '💡 Tipp 1 (Formel-Idee)' : st.hintLevel === 1 ? '💡 Tipp 2 (Rechenansatz)' : '💡 Tipps ausblenden'}
                  </button>
                  <button type="button" class="f-mini-btn pt-sol-btn ${st.showSol ? 'open' : ''}" data-pid="${p.id}">
                    ${st.showSol ? '▴ Musterlösung ausblenden' : '✅ Musterlösung zeigen'}
                  </button>
                </div>

                ${st.hintLevel >= 1 ? `<div class="practice-hint-box"><strong>💡 Tipp 1:</strong> ${p.hint1}</div>` : ''}
                ${st.hintLevel >= 2 ? `<div class="practice-hint-box"><strong>💡 Tipp 2:</strong> ${p.hint2}</div>` : ''}
                ${st.showSol ? `<div class="practice-sol-box"><strong>✅ Musterlösung:</strong><br>${p.solution}</div>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;

      container.querySelector('[data-act="open-tafel"]').addEventListener('click', openDrawer);
      container.querySelector('[data-act="go-ch"]').addEventListener('click', () => jumpToChapter(task.chapterId));
      container.querySelector('[data-act="toggle-done"]').addEventListener('click', () => {
        if (practiceDone[task.id]) delete practiceDone[task.id];
        else practiceDone[task.id] = true;
        savePracticeDone();
        render();
        if (onStatusChange) onStatusChange();
      });

      container.querySelectorAll('.pt-num-in').forEach(inp => {
        inp.addEventListener('input', () => { partState[inp.dataset.pid].val = inp.value; });
        inp.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            const btn = container.querySelector(`.pt-check-btn[data-pid="${inp.dataset.pid}"]`);
            if (btn) btn.click();
          }
        });
      });

      container.querySelectorAll('.pt-note-in').forEach(ta => {
        ta.addEventListener('input', () => { partState[ta.dataset.pid].note = ta.value; });
      });

      container.querySelectorAll('.pt-check-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const pid = btn.dataset.pid;
          const part = task.parts.find(x => x.id === pid);
          const v = parseGermanNumber(partState[pid].val);
          const ok = !Number.isNaN(v) && Math.abs(v - part.numeric.answer) <= part.numeric.tolerance;
          partState[pid].check = ok ? 'ok' : 'wrong';
          // Auto-mark task done if all numeric parts are solved!
          const numParts = task.parts.filter(x => x.numeric);
          if (numParts.length > 0 && numParts.every(x => partState[x.id].check === 'ok')) {
            practiceDone[task.id] = true;
            savePracticeDone();
            if (onStatusChange) onStatusChange();
          }
          render();
        });
      });

      container.querySelectorAll('.pt-hint-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const st = partState[btn.dataset.pid];
          st.hintLevel = (st.hintLevel + 1) % 3;
          render();
        });
      });

      container.querySelectorAll('.pt-sol-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          const st = partState[btn.dataset.pid];
          st.showSol = !st.showSol;
          render();
        });
      });

      window.renderPhysicsMath(container);
    }

    render();
  }

  function renderTransferHub() {
    const hub = document.getElementById('transfer-hub');
    const doneCount = PRACTICE_TASKS.filter(t => practiceDone[t.id]).length;

    hub.innerHTML = `
      <div style="margin-bottom:18px;">
        <div class="kicker-sm" style="color:var(--emerald);">Anwenden, Umstellen &amp; Durchrechnen (Q1, Q2 &amp; Q3)</div>
        <div class="practice-header-bar" style="margin-bottom:8px;">
          <h2 class="font-display" style="margin:4px 0 0; font-size:1.85rem;">🧭 Transfer-Werkstatt &amp; 8 Übungsaufgaben</h2>
          <span class="practice-progress-pill" id="pt-progress-pill">✅ ${doneCount} / ${PRACTICE_TASKS.length} Anwendungsaufgaben geschafft</span>
        </div>
        <p style="margin:0 0 14px; color:var(--ink-secondary); max-width:760px;">Hier wendest du dein Systemwissen &amp; das Tafelwerk auf <strong>8 komplette, unbekannte Anwendungsaufgaben</strong> (mit Rechenwert-Check, 2-stufigen Tipps &amp; Musterlösung) oder in den <strong>8 geführten Transfer-Playbooks</strong> an.</p>
        <div class="ref-tool-tabs" style="margin-bottom:4px;">
          <button type="button" class="ref-tool-btn ${transferMode === 'practice' ? 'active' : ''}" data-tmode="practice">🔥 8 Anwendungsaufgaben (Selber rechnen &amp; begründen)</button>
          <button type="button" class="ref-tool-btn ${transferMode === 'playbooks' ? 'active' : ''}" data-tmode="playbooks">🧭 8 Geführte Transfer-Playbooks (Multiple-Choice)</button>
        </div>
      </div>
      <div id="transfer-list" style="display:flex; flex-direction:column; gap:20px;"></div>
    `;

    hub.querySelectorAll('[data-tmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        transferMode = btn.dataset.tmode;
        renderTransferHub();
      });
    });

    const list = hub.querySelector('#transfer-list');
    const updateProgressPill = () => {
      const el = hub.querySelector('#pt-progress-pill');
      const cnt = PRACTICE_TASKS.filter(t => practiceDone[t.id]).length;
      if (el) el.textContent = `✅ ${cnt} / ${PRACTICE_TASKS.length} Anwendungsaufgaben geschafft`;
    };

    if (transferMode === 'practice') {
      PRACTICE_TASKS.forEach(task => {
        const wrap = document.createElement('div');
        list.appendChild(wrap);
        mountPracticeTaskCard(task, wrap, updateProgressPill);
      });
    } else {
      CHAPTERS.forEach(ch => {
        const wrap = document.createElement('div');
        list.appendChild(wrap);
        mountPlaybook(ch.playbook, wrap, () => markExplored(ch.id));
      });
    }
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

  // ==================== TAB 5 & DRAWER: INTERAKTIVES TAFELWERK-NACHSCHLAGEWERK ====================
  const PIN_STORAGE_KEY = 'physik_studio_pinned_formulas_v1';
  const REF_TOOLS = window.PHYSIK_REFERENCE_TOOLS || { decisionTree: [], prefixes: [], cheatSheets: [] };

  let pinnedFormulas = loadPinned();
  const expandedFormulaIds = new Set();

  function loadPinned() {
    try {
      const raw = localStorage.getItem(PIN_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function savePinned() {
    try { localStorage.setItem(PIN_STORAGE_KEY, JSON.stringify(pinnedFormulas)); } catch {}
  }

  function countPinned() {
    return Object.keys(pinnedFormulas).filter(k => pinnedFormulas[k]).length;
  }

  function jumpToChapter(chapterId) {
    if (!chapterId) return;
    closeDrawer();
    switchTab('script');
    setTimeout(() => {
      const target = document.getElementById(chapterId);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }

  function formatSciDE(num) {
    if (!Number.isFinite(num)) return '—';
    if (num === 0) return '0';
    const abs = Math.abs(num);
    if (abs >= 0.01 && abs < 100000) {
      return Number(num.toPrecision(5)).toString().replace('.', ',');
    }
    const exp = Math.floor(Math.log10(abs));
    const mant = num / Math.pow(10, exp);
    return `${Number(mant.toPrecision(4)).toString().replace('.', ',')} · 10^${exp}`;
  }

  function convertUnitValue(val, mode) {
    if (Number.isNaN(val)) return 'Bitte Zahl eingeben';
    const map = {
      'G': { f: 1e9, u: 'SI-Basis (z. B. Hz, m)' },
      'M': { f: 1e6, u: 'SI-Basis (z. B. Hz, Ω)' },
      'k': { f: 1e3, u: 'SI-Basis (z. B. V, m, Ω)' },
      'c': { f: 1e-2, u: 'm' },
      'm': { f: 1e-3, u: 'SI-Basis (m, A, T, s)' },
      'u': { f: 1e-6, u: 'SI-Basis (m, F, A)' },
      'n': { f: 1e-9, u: 'm / F / s' },
      'p': { f: 1e-12, u: 'F / m' },
      'cm2_m2': { f: 1e-4, u: 'm²' },
      'mm2_m2': { f: 1e-6, u: 'm²' },
      'ev_j': { f: 1.6021766e-19, u: 'J' },
      'j_ev': { f: 1 / 1.6021766e-19, u: 'eV' },
      'u_kg': { f: 1.660539e-27, u: 'kg' },
      'deg_rad': { f: Math.PI / 180, u: 'rad' },
      'rad_deg': { f: 180 / Math.PI, u: '°' }
    };
    const cfg = map[mode];
    if (!cfg) return '—';
    return `${formatSciDE(val * cfg.f)} ${cfg.u}`;
  }

  function buildFormulaListHTML(opts = {}) {
    const query = (opts.query || '').trim().toLowerCase();
    const catId = opts.catId || 'all';
    const onlyIds = Array.isArray(opts.onlyIds) && opts.onlyIds.length ? new Set(opts.onlyIds) : null;
    const expandAll = !!opts.expandAll || !!onlyIds;

    let totalShown = 0;

    const sectionsHTML = FORMULAS.map(sec => {
      if (!onlyIds && catId !== 'all' && catId !== 'pinned' && sec.id !== catId) return '';

      const items = sec.items.filter(it => {
        if (onlyIds && !onlyIds.has(it.id)) return false;
        if (!onlyIds && catId === 'pinned' && !pinnedFormulas[it.id]) return false;
        if (!query) return true;
        const varsText = (it.vars || []).map(v => `${v.s} ${v.d}`).join(' ').toLowerCase();
        const pitText = (it.pitfall || '').toLowerCase();
        return (
          it.name.toLowerCase().includes(query) ||
          it.when.toLowerCase().includes(query) ||
          (it.tags || '').toLowerCase().includes(query) ||
          (it.latex || '').toLowerCase().includes(query) ||
          varsText.includes(query) ||
          pitText.includes(query)
        );
      });

      if (items.length === 0) return '';
      totalShown += items.length;

      return `
        <div style="margin-bottom:22px;">
          <h3 style="margin:0 0 10px; font-size:1.05rem; font-weight:800;">${sec.title}</h3>
          ${items.map(it => {
            const isPinned = !!pinnedFormulas[it.id];
            const isOpen = expandAll || expandedFormulaIds.has(it.id);
            const hasDetails = (it.vars && it.vars.length) || (it.rearranged && it.rearranged.length) || it.pitfall;
            return `
              <div class="formula-card-rich ${isPinned ? 'is-pinned' : ''}" data-fid="${it.id}">
                <div class="formula-card-top">
                  <div>
                    <div class="formula-head-meta">
                      <span class="formula-title">${it.name}</span>
                    </div>
                    <div class="formula-when"><strong>Wann nutzen?</strong> ${it.when}</div>
                    <div class="formula-actions-bar">
                      ${hasDetails ? `
                        <button type="button" class="f-mini-btn ${isOpen ? 'open' : ''}" data-act="toggle-detail" data-fid="${it.id}">
                          ${isOpen ? '▴ Details ausblenden' : '▾ Größen, Umstellen &amp; Falle'}
                        </button>
                      ` : ''}
                      <button type="button" class="f-mini-btn ${isPinned ? 'pinned' : ''}" data-act="toggle-pin" data-fid="${it.id}">
                        ${isPinned ? '★ Gemerkt' : '☆ Merken'}
                      </button>
                      ${it.chapterId ? `
                        <button type="button" class="f-mini-btn" data-act="jump-chapter" data-ch="${it.chapterId}">
                          📖 Zum Kapitel →
                        </button>
                      ` : ''}
                    </div>
                  </div>
                  <div class="formula-expr">${renderLatexString(it.latex, true)}</div>
                </div>

                ${hasDetails ? `
                  <div class="formula-details ${isOpen ? '' : 'hidden'}">
                    ${it.vars && it.vars.length ? `
                      <div>
                        <div class="f-sub-label">🔤 Formelzeichen &amp; SI-Einheiten</div>
                        <div class="f-vars-grid">
                          ${it.vars.map(v => `
                            <div class="f-var-item">
                              <span class="f-var-sym">${v.s}</span>
                              <span>${v.d}</span>
                            </div>
                          `).join('')}
                        </div>
                      </div>
                    ` : ''}

                    ${it.rearranged && it.rearranged.length ? `
                      <div>
                        <div class="f-sub-label">🔄 Fertig umgestellte Klausur-Varianten</div>
                        <div class="f-rearr-row">
                          ${it.rearranged.map(r => `<div class="f-rearr-pill">${renderLatexString(r, true)}</div>`).join('')}
                        </div>
                      </div>
                    ` : ''}

                    ${it.pitfall ? `
                      <div class="f-pitfall-box">
                        <strong>⚠️ Typische Klausur-Falle:</strong> ${it.pitfall}
                      </div>
                    ` : ''}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    }).join('');

    if (totalShown === 0) {
      if (catId === 'pinned') {
        return `<div class="apple-card" style="padding:26px; text-align:center; color:var(--ink-secondary);">Noch keine Formeln gemerkt. Klicke bei wichtigen Formeln auf <strong>☆ Merken</strong>, um dir deinen persönlichen Spickzettel zusammenzustellen!</div>`;
      }
      return `<div class="apple-card" style="padding:24px; text-align:center; color:var(--ink-muted);">Kein Eintrag für „${opts.query || ''}“ gefunden. Probiere z. B. <em>Kreisbahn, Finger, Steigung, Gitter, Doppler, Falle</em>.</div>`;
    }
    return sectionsHTML;
  }

  function wireFormulaCardEvents(container, rerenderFn) {
    container.querySelectorAll('[data-act="toggle-detail"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.fid;
        if (expandedFormulaIds.has(fid)) expandedFormulaIds.delete(fid);
        else expandedFormulaIds.add(fid);
        rerenderFn();
      });
    });

    container.querySelectorAll('[data-act="toggle-pin"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const fid = btn.dataset.fid;
        if (pinnedFormulas[fid]) delete pinnedFormulas[fid];
        else pinnedFormulas[fid] = true;
        savePinned();
        rerenderFn();
        // Keep the other view (tab or drawer) in sync if open
        if (!drawer.classList.contains('hidden')) renderDrawerContent();
        if (renderedTabs.formulas && container.id === 'drawer-body') refreshMainFormulasUI();
      });
    });

    container.querySelectorAll('[data-act="jump-chapter"]').forEach(btn => {
      btn.addEventListener('click', () => jumpToChapter(btn.dataset.ch));
    });
  }

  // State for Main Tafelwerk Tab
  let refState = {
    query: '',
    catId: 'all',
    activeTool: 'finder', // 'finder' | 'converter' | 'cheats' | null
    dtCatId: REF_TOOLS.decisionTree[0] ? REF_TOOLS.decisionTree[0].id : null,
    dtBranchLabel: null,
    dtFormulaIds: null,
    expandAll: false,
    convVal: '651',
    convMode: 'n'
  };

  function refreshMainFormulasUI() {
    const hub = document.getElementById('formulas-hub');
    if (!hub || !renderedTabs.formulas) return;

    // 1. Tool panel
    const toolHost = hub.querySelector('#ref-tool-host');
    if (toolHost) {
      hub.querySelectorAll('.ref-tool-btn').forEach(b => b.classList.toggle('active', b.dataset.tool === refState.activeTool));
      if (!refState.activeTool) {
        toolHost.innerHTML = '';
      } else if (refState.activeTool === 'finder') {
        const curCat = REF_TOOLS.decisionTree.find(c => c.id === refState.dtCatId) || REF_TOOLS.decisionTree[0];
        toolHost.innerHTML = `
          <div class="ref-tool-panel">
            <div style="font-size:0.82rem; font-weight:800; color:var(--ink-secondary); margin-bottom:10px;">
              1. Worum geht es in deiner Aufgabe? → 2. Wähle die konkrete Situation — passende Formeln &amp; Umstellungen klappen sofort auf!
            </div>
            <div class="dt-grid">
              ${REF_TOOLS.decisionTree.map(c => `
                <button type="button" class="dt-cat-btn ${curCat && curCat.id === c.id ? 'active' : ''}" data-dtcat="${c.id}">
                  <span class="dt-cat-icon">${c.icon}</span>
                  <div>
                    <strong>${c.title}</strong>
                    <span>${c.subtitle}</span>
                  </div>
                </button>
              `).join('')}
            </div>
            ${curCat ? `
              <div class="dt-branches">
                <span style="font-size:0.76rem; font-weight:800; color:var(--ink-muted); text-transform:uppercase; letter-spacing:0.05em;">Konkret:</span>
                ${curCat.branches.map((br, idx) => `
                  <button type="button" class="dt-branch-pill ${refState.dtBranchLabel === br.label ? 'active' : ''}" data-dtbr="${idx}">
                    ${br.label}
                  </button>
                `).join('')}
              </div>
            ` : ''}
          </div>
        `;
        toolHost.querySelectorAll('[data-dtcat]').forEach(btn => {
          btn.addEventListener('click', () => {
            refState.dtCatId = btn.dataset.dtcat;
            refreshMainFormulasUI();
          });
        });
        toolHost.querySelectorAll('[data-dtbr]').forEach(btn => {
          btn.addEventListener('click', () => {
            const br = curCat.branches[Number(btn.dataset.dtbr)];
            if (refState.dtBranchLabel === br.label) {
              refState.dtBranchLabel = null;
              refState.dtFormulaIds = null;
            } else {
              refState.dtBranchLabel = br.label;
              refState.dtFormulaIds = br.formulaIds;
              refState.catId = 'all';
            }
            refreshMainFormulasUI();
          });
        });
        window.renderPhysicsMath(toolHost);
      } else if (refState.activeTool === 'converter') {
        const parsed = parseGermanNumber(refState.convVal);
        toolHost.innerHTML = `
          <div class="ref-tool-panel">
            <div class="f-sub-label">⚡ SI-Vorsilben auf einen Blick</div>
            <div class="si-prefix-grid">
              ${REF_TOOLS.prefixes.map(p => `
                <div class="si-prefix-chip">
                  <strong>${p.sym}</strong>
                  <div>$${p.ex}$</div>
                  <span>${p.name}</span>
                </div>
              `).join('')}
            </div>
            <div class="f-sub-label">🔄 Live-Klausur-Umrechner (Einheiten-Fallen vermeiden!)</div>
            <div class="si-conv-row">
              <input type="text" inputmode="decimal" id="si-conv-in" class="apple-input" style="width:120px; padding:7px 10px; font-weight:700;" value="${refState.convVal}" />
              <select id="si-conv-mode" class="apple-input" style="width:auto; padding:7px 12px; font-weight:700;">
                <option value="n" ${refState.convMode === 'n' ? 'selected' : ''}>nm / nF / ns → SI (×10⁻⁹)</option>
                <option value="u" ${refState.convMode === 'u' ? 'selected' : ''}>µm / µF / µA → SI (×10⁻⁶)</option>
                <option value="m" ${refState.convMode === 'm' ? 'selected' : ''}>mm / mT / mA → SI (×10⁻³)</option>
                <option value="c" ${refState.convMode === 'c' ? 'selected' : ''}>cm → m (×10⁻²)</option>
                <option value="k" ${refState.convMode === 'k' ? 'selected' : ''}>kV / km / kHz → SI (×10³)</option>
                <option value="M" ${refState.convMode === 'M' ? 'selected' : ''}>MHz / MΩ → SI (×10⁶)</option>
                <option value="G" ${refState.convMode === 'G' ? 'selected' : ''}>GHz → Hz (×10⁹)</option>
                <option value="cm2_m2" ${refState.convMode === 'cm2_m2' ? 'selected' : ''}>cm² → m² (×10⁻⁴!)</option>
                <option value="mm2_m2" ${refState.convMode === 'mm2_m2' ? 'selected' : ''}>mm² → m² (×10⁻⁶!)</option>
                <option value="ev_j" ${refState.convMode === 'ev_j' ? 'selected' : ''}>eV → Joule (J)</option>
                <option value="j_ev" ${refState.convMode === 'j_ev' ? 'selected' : ''}>Joule (J) → eV</option>
                <option value="u_kg" ${refState.convMode === 'u_kg' ? 'selected' : ''}>Atommasse u → kg</option>
                <option value="deg_rad" ${refState.convMode === 'deg_rad' ? 'selected' : ''}>Grad (°) → Bogenmaß (rad)</option>
                <option value="rad_deg" ${refState.convMode === 'rad_deg' ? 'selected' : ''}>Bogenmaß (rad) → Grad (°)</option>
              </select>
              <span style="font-weight:900; color:var(--ink-muted);">=</span>
              <div class="si-conv-result" id="si-conv-out">${convertUnitValue(parsed, refState.convMode)}</div>
            </div>
          </div>
        `;
        window.renderPhysicsMath(toolHost);
        const inp = toolHost.querySelector('#si-conv-in');
        const sel = toolHost.querySelector('#si-conv-mode');
        const out = toolHost.querySelector('#si-conv-out');
        const updateConv = () => {
          refState.convVal = inp.value;
          refState.convMode = sel.value;
          out.textContent = convertUnitValue(parseGermanNumber(refState.convVal), refState.convMode);
        };
        inp.addEventListener('input', updateConv);
        sel.addEventListener('change', updateConv);
      } else if (refState.activeTool === 'cheats') {
        toolHost.innerHTML = `
          <div class="ref-tool-panel">
            <div class="cheat-grid">
              ${REF_TOOLS.cheatSheets.map(cs => `
                <div class="cheat-card">
                  <h4><span>${cs.icon}</span> ${cs.title}</h4>
                  <ul>
                    ${cs.items.map(li => `<li>${li}</li>`).join('')}
                  </ul>
                </div>
              `).join('')}
            </div>
          </div>
        `;
        window.renderPhysicsMath(toolHost);
      }
    }

    // 2. Category filter pills
    const filterBar = hub.querySelector('#ref-filter-bar');
    if (filterBar) {
      const pinCount = countPinned();
      filterBar.innerHTML = `
        <button type="button" class="ref-cat-pill ${refState.catId === 'all' && !refState.dtFormulaIds ? 'active' : ''}" data-cat="all">Alle (${FORMULAS.reduce((a, s) => a + s.items.length, 0)})</button>
        <button type="button" class="ref-cat-pill pin-pill ${refState.catId === 'pinned' ? 'active' : ''}" data-cat="pinned">★ Gemerkt (${pinCount})</button>
        ${FORMULAS.map(sec => `
          <button type="button" class="ref-cat-pill ${refState.catId === sec.id && !refState.dtFormulaIds ? 'active' : ''}" data-cat="${sec.id}">${sec.badge}</button>
        `).join('')}
      `;
      filterBar.querySelectorAll('[data-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
          refState.catId = btn.dataset.cat;
          refState.dtBranchLabel = null;
          refState.dtFormulaIds = null;
          refreshMainFormulasUI();
        });
      });
    }

    // 3. Active decision-tree filter banner
    const bannerEl = hub.querySelector('#ref-active-banner');
    if (bannerEl) {
      if (refState.dtFormulaIds) {
        bannerEl.innerHTML = `
          <div class="ref-active-banner">
            <span>🧭 Formelfinder aktiv: <strong>${refState.dtBranchLabel}</strong> (${refState.dtFormulaIds.length} passende Formeln — alle Umstellungen &amp; Fallen aufgeklappt!)</span>
            <button type="button" class="f-mini-btn" id="clear-dt-filter" style="background:#fff;">✕ Alle zeigen</button>
          </div>
        `;
        window.renderPhysicsMath(bannerEl);
        bannerEl.querySelector('#clear-dt-filter').addEventListener('click', () => {
          refState.dtBranchLabel = null;
          refState.dtFormulaIds = null;
          refreshMainFormulasUI();
        });
      } else {
        bannerEl.innerHTML = '';
      }
    }

    // 4. Expand-all toggle button label
    const expandBtn = hub.querySelector('#ref-expand-all-btn');
    if (expandBtn) {
      expandBtn.textContent = refState.expandAll ? '▴ Alle Details einklappen' : '▾ Alle Details aufklappen';
    }

    // 5. Formula Cards List
    const listEl = hub.querySelector('#main-formula-list');
    if (listEl) {
      listEl.innerHTML = buildFormulaListHTML({
        query: refState.query,
        catId: refState.catId,
        onlyIds: refState.dtFormulaIds,
        expandAll: refState.expandAll
      });
      wireFormulaCardEvents(listEl, refreshMainFormulasUI);
      window.renderPhysicsMath(listEl);
    }
  }

  function renderFormulasTab() {
    const hub = document.getElementById('formulas-hub');
    hub.innerHTML = `
      <div class="ref-toolbar">
        <div>
          <div class="kicker-sm" style="color:var(--apple-blue);">Interaktives Physik-LK Nachschlagewerk</div>
          <h2 class="font-display" style="margin:4px 0 8px; font-size:1.85rem;">📐 Q1, Q2 &amp; Q3 Tafelwerk-Wegweiser</h2>
          <p style="margin:0; color:var(--ink-secondary);">Finde in 2 Klicks die richtige Formel, sieh dir <strong>alle Formelzeichen, SI-Einheiten, fertigen Umstellungen &amp; Klausur-Fallen</strong> an und pinne dir deine persönliche Merkliste.</p>
        </div>

        <div class="ref-tool-tabs">
          <button type="button" class="ref-tool-btn active" data-tool="finder">🧭 2-Klick-Formelfinder</button>
          <button type="button" class="ref-tool-btn" data-tool="converter">⚡ SI-Vorsilben &amp; Umrechner</button>
          <button type="button" class="ref-tool-btn" data-tool="cheats">🆘 RAD/DEG, 3-Finger &amp; Operatoren</button>
        </div>

        <div id="ref-tool-host"></div>

        <div class="ref-search-row">
          <input type="search" id="main-formula-search" class="apple-input" placeholder="Durchsuche Formeln, Größen &amp; Klausur-Fallen (z. B. Kreisbahn, Finger, CD, Steigung, RAD, eV)..." value="${refState.query}" />
          <button type="button" class="btn btn-subtle" id="ref-expand-all-btn" style="padding:10px 14px; font-size:0.82rem; white-space:nowrap;">▾ Alle Details aufklappen</button>
        </div>

        <div class="ref-filter-bar" id="ref-filter-bar"></div>
      </div>
      <div id="ref-active-banner"></div>
      <div id="main-formula-list"></div>
    `;

    hub.querySelectorAll('.ref-tool-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = btn.dataset.tool;
        refState.activeTool = refState.activeTool === t ? null : t;
        refreshMainFormulasUI();
      });
    });

    hub.querySelector('#main-formula-search').addEventListener('input', (e) => {
      refState.query = e.target.value;
      if (refState.query.trim()) {
        refState.dtBranchLabel = null;
        refState.dtFormulaIds = null;
      }
      refreshMainFormulasUI();
    });

    hub.querySelector('#ref-expand-all-btn').addEventListener('click', () => {
      refState.expandAll = !refState.expandAll;
      refreshMainFormulasUI();
    });

    renderedTabs.formulas = true;
    refreshMainFormulasUI();
  }

  // Slide-over Drawer (accessible anytime, including during 300-min exam!)
  const drawer = document.getElementById('formula-drawer');
  const drawerBody = document.getElementById('drawer-body');
  const drawerSearch = document.getElementById('drawer-search');
  const drawerFilters = document.getElementById('drawer-filters');
  let drawerCatId = 'all';

  function renderDrawerContent() {
    if (drawerFilters) {
      const pinCount = countPinned();
      drawerFilters.innerHTML = `
        <button type="button" class="ref-cat-pill ${drawerCatId === 'all' ? 'active' : ''}" data-dcat="all">Alle</button>
        <button type="button" class="ref-cat-pill pin-pill ${drawerCatId === 'pinned' ? 'active' : ''}" data-dcat="pinned">★ (${pinCount})</button>
        ${FORMULAS.map(sec => `
          <button type="button" class="ref-cat-pill ${drawerCatId === sec.id ? 'active' : ''}" data-dcat="${sec.id}">${sec.badge}</button>
        `).join('')}
      `;
      drawerFilters.querySelectorAll('[data-dcat]').forEach(btn => {
        btn.addEventListener('click', () => {
          drawerCatId = btn.dataset.dcat;
          renderDrawerContent();
        });
      });
    }

    drawerBody.innerHTML = buildFormulaListHTML({
      query: drawerSearch.value,
      catId: drawerCatId
    });
    wireFormulaCardEvents(drawerBody, renderDrawerContent);
    window.renderPhysicsMath(drawerBody);
  }

  function openDrawer() {
    renderDrawerContent();
    drawer.classList.remove('hidden');
  }
  function closeDrawer() {
    drawer.classList.add('hidden');
  }

  document.getElementById('open-formula-drawer-btn').addEventListener('click', openDrawer);
  document.getElementById('close-drawer-btn').addEventListener('click', closeDrawer);
  drawer.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
  drawerSearch.addEventListener('input', () => renderDrawerContent());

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
