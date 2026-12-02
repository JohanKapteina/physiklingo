(() => {
  'use strict';

  const STORAGE_KEY = 'physiklingo_state_v1';

  const defaultState = {
    xp: 0,
    streak: 0,
    completedLessons: {}, // { lessonId: { bestAccuracy, count } }
    mistakes: [], // array of exerciseIds
    understandingOnly: false,
    zenMode: false,
    soundOn: true
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      return { ...defaultState, ...JSON.parse(raw) };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }

  // ==================== AUDIO ENGINE (Web Audio API) ====================
  let audioCtx = null;
  function getAudio() {
    if (!state.soundOn) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (Ctx) audioCtx = new Ctx();
      }
      if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch {
      return null;
    }
  }

  function playTone(freq, duration, type = 'sine', delay = 0, vol = 0.09) {
    const ctx = getAudio();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function sfxCorrect() {
    playTone(523.25, 0.14, 'triangle', 0);
    playTone(659.25, 0.22, 'triangle', 0.09);
  }

  function sfxWrong() {
    playTone(230, 0.18, 'sawtooth', 0, 0.06);
    playTone(180, 0.24, 'sawtooth', 0.12, 0.06);
  }

  function sfxComplete() {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
      playTone(f, 0.25, 'triangle', idx * 0.1, 0.1);
    });
  }

  // ==================== HELPERS ====================
  const UNITS = window.PHYSIK_UNITS || [];
  const ALL_LESSONS = UNITS.flatMap(u => u.lessons.map(l => ({ ...l, unitId: u.id, unitTheme: u.theme, unitTitle: u.title })));
  const EXERCISE_MAP = new Map();
  ALL_LESSONS.forEach(lesson => {
    lesson.exercises.forEach(ex => {
      EXERCISE_MAP.set(ex.id, { ...ex, lessonId: lesson.id, lessonTitle: lesson.title });
    });
  });

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function parseGermanNumber(str) {
    if (typeof str !== 'string') return NaN;
    const cleaned = str.trim().replace(/\s+/g, '').replace(',', '.');
    if (!cleaned) return NaN;
    return Number(cleaned);
  }

  function formatGermanNumber(num) {
    return String(num).replace('.', ',');
  }

  function berlinGradePoints(percent) {
    if (percent >= 95) return 15;
    if (percent >= 90) return 14;
    if (percent >= 85) return 13;
    if (percent >= 80) return 12;
    if (percent >= 75) return 11;
    if (percent >= 70) return 10;
    if (percent >= 65) return 9;
    if (percent >= 60) return 8;
    if (percent >= 55) return 7;
    if (percent >= 50) return 6;
    if (percent >= 45) return 5;
    if (percent >= 40) return 4;
    if (percent >= 33) return 3;
    if (percent >= 27) return 2;
    if (percent >= 20) return 1;
    return 0;
  }

  // ==================== DOM ELEMENTS ====================
  const els = {
    sidebar: document.getElementById('sidebar'),
    mobileMenuBtn: document.getElementById('mobile-menu-btn'),
    navItems: document.querySelectorAll('.nav-item'),
    views: document.querySelectorAll('.view'),
    statStreak: document.getElementById('stat-streak'),
    statXp: document.getElementById('stat-xp'),
    statDone: document.getElementById('stat-done'),
    readinessPct: document.getElementById('readiness-pct'),
    readinessFill: document.getElementById('readiness-fill'),
    readinessHint: document.getElementById('readiness-hint'),
    mistakesBadge: document.getElementById('mistakes-badge'),
    understandingToggle: document.getElementById('understanding-only-toggle'),
    zenToggle: document.getElementById('zen-mode-toggle'),
    soundToggle: document.getElementById('sound-toggle'),
    pathContainer: document.getElementById('path-container'),
    atlasContainer: document.getElementById('atlas-container'),
    openAtlasRailBtn: document.getElementById('open-atlas-rail-btn'),
    unitProgressList: document.getElementById('unit-progress-list'),
    nextLessonBtn: document.getElementById('next-lesson-btn'),
    resetProgressBtn: document.getElementById('reset-progress-btn'),
    practiceContainer: document.getElementById('practice-container'),
    klausurContainer: document.getElementById('klausur-container'),
    formulasContainer: document.getElementById('formulas-container'),
    drawerBackdrop: document.getElementById('formula-drawer-backdrop'),
    drawerContent: document.getElementById('drawer-formula-content'),
    quickFormulaBtn: document.getElementById('quick-formula-btn'),
    lessonFormulaBtn: document.getElementById('lesson-formula-btn'),
    closeDrawerBtn: document.getElementById('close-drawer-btn'),

    // Lesson overlay
    lessonOverlay: document.getElementById('lesson-overlay'),
    closeLessonBtn: document.getElementById('close-lesson-btn'),
    lessonProgressFill: document.getElementById('lesson-progress-fill'),
    lessonHearts: document.getElementById('lesson-hearts'),
    lessonStage: document.getElementById('lesson-stage'),
    lessonFooter: document.getElementById('lesson-footer'),
    feedbackBanner: document.getElementById('feedback-banner'),
    feedbackIcon: document.getElementById('feedback-icon'),
    feedbackTitle: document.getElementById('feedback-title'),
    feedbackDetail: document.getElementById('feedback-detail'),
    hintBtn: document.getElementById('hint-btn'),
    checkBtn: document.getElementById('check-btn'),
    continueBtn: document.getElementById('continue-btn')
  };

  // ==================== HEADER & STATS ====================
  function updateStatsUI() {
    const validLessonIds = new Set(ALL_LESSONS.map(l => l.id));
    const doneCount = Object.keys(state.completedLessons).filter(id => validLessonIds.has(id)).length;
    const totalCount = ALL_LESSONS.length;
    const pct = totalCount ? Math.round((doneCount / totalCount) * 100) : 0;

    els.statStreak.textContent = state.streak;
    els.statXp.textContent = state.xp;
    els.statDone.textContent = `${doneCount}/${totalCount}`;
    els.readinessPct.textContent = `${pct}%`;
    els.readinessFill.style.width = `${pct}%`;
    els.readinessHint.textContent = `${doneCount} von ${totalCount} Q1/Q2-Lektionen gemeistert`;

    const validMistakes = state.mistakes.filter(id => EXERCISE_MAP.has(id));
    if (validMistakes.length > 0) {
      els.mistakesBadge.textContent = validMistakes.length;
      els.mistakesBadge.classList.remove('hidden');
    } else {
      els.mistakesBadge.classList.add('hidden');
    }

    if (els.understandingToggle) els.understandingToggle.checked = !!state.understandingOnly;
    els.zenToggle.checked = !!state.zenMode;
    els.soundToggle.checked = !!state.soundOn;
  }

  // ==================== LEARNING PATH VIEW ====================
  function getNextLesson() {
    return ALL_LESSONS.find(l => !state.completedLessons[l.id]) || ALL_LESSONS[0];
  }

  function renderPath() {
    const nextLesson = getNextLesson();
    els.pathContainer.innerHTML = '';

    UNITS.forEach(unit => {
      const doneInUnit = unit.lessons.filter(l => state.completedLessons[l.id]).length;
      const unitEl = document.createElement('div');
      unitEl.className = `unit-block theme-${unit.theme}`;

      unitEl.innerHTML = `
        <div class="unit-banner theme-${unit.theme}">
          <div>
            <div class="unit-kicker">Themenblock ${unit.number}</div>
            <h2>${unit.title}</h2>
            <p>${unit.subtitle}</p>
          </div>
          <div class="unit-badge-count">${doneInUnit} / ${unit.lessons.length} ✓</div>
        </div>
        <div class="unit-nodes"></div>
      `;

      const nodesWrap = unitEl.querySelector('.unit-nodes');

      unit.lessons.forEach((lesson, idx) => {
        const comp = state.completedLessons[lesson.id];
        const isCurrent = nextLesson && nextLesson.id === lesson.id && !comp;
        const btn = document.createElement('button');
        btn.className = `lesson-node-wrap${comp ? ' completed' : ''}${isCurrent ? ' current' : ''}`;
        btn.innerHTML = `
          <div class="node-circle">
            <span>${lesson.icon}</span>
            ${comp ? '<span class="node-check">✓</span>' : ''}
          </div>
          <div class="node-info">
            <h3 class="node-title">${idx + 1}. ${lesson.title}</h3>
            <p class="node-sub">${lesson.subtitle}</p>
            <div class="node-meta">
              <span class="meta-pill">${state.understandingOnly ? `${lesson.exercises.filter(e => e.type !== 'numeric').length} System-Übungen` : `${lesson.exercises.length} Übungen`}</span>
              ${comp ? `<span class="meta-pill done">Gemeistert · ${comp.bestAccuracy}%</span>` : ''}
              ${isCurrent ? '<span class="meta-pill next">Empfohlen als Nächstes</span>' : ''}
            </div>
          </div>
          <span class="node-cta">${comp ? 'Wiederholen' : isCurrent ? 'Starten →' : 'Üben'}</span>
        `;
        btn.addEventListener('click', () => startLesson(lesson.id));
        nodesWrap.appendChild(btn);
      });

      els.pathContainer.appendChild(unitEl);
    });

    // Right rail unit progress
    const themeColors = {
      green: '#58cc02',
      blue: '#1cb0f6',
      purple: '#a855f7',
      orange: '#ff9600'
    };

    els.unitProgressList.innerHTML = UNITS.map(u => {
      const done = u.lessons.filter(l => state.completedLessons[l.id]).length;
      const pct = Math.round((done / u.lessons.length) * 100);
      return `
        <li class="unit-progress-item">
          <div class="unit-progress-row">
            <span>${u.title}</span>
            <span>${done}/${u.lessons.length}</span>
          </div>
          <div class="mini-bar">
            <div class="mini-bar-fill" style="width:${pct}%; background:${themeColors[u.theme]}"></div>
          </div>
        </li>
      `;
    }).join('');

    if (nextLesson) {
      const validLessonIds = new Set(ALL_LESSONS.map(l => l.id));
      const doneValid = Object.keys(state.completedLessons).filter(id => validLessonIds.has(id)).length;
      const allDone = doneValid === ALL_LESSONS.length;
      els.nextLessonBtn.textContent = allDone
        ? '🏆 Alle geschafft! Ab zur 300-Min Klausur →'
        : `Weiter: ${nextLesson.title} →`;
      els.nextLessonBtn.onclick = () => {
        if (allDone) switchView('klausur');
        else startLesson(nextLesson.id);
      };
    }
  }

  // ==================== LESSON PLAYER ENGINE ====================
  let session = null;

  function buildLessonQueue(lesson, understandingOnly) {
    const filtered = understandingOnly
      ? lesson.exercises.filter(ex => ex.type !== 'numeric')
      : lesson.exercises;
    const list = filtered.length > 0 ? filtered : lesson.exercises;
    return list.map(ex => ({ ex, isRetry: false }));
  }

  function startLesson(lessonId) {
    const lesson = ALL_LESSONS.find(l => l.id === lessonId);
    if (!lesson) return;
    const queue = buildLessonQueue(lesson, state.understandingOnly);
    session = {
      mode: 'lesson',
      lesson,
      showingIntro: true,
      understandingOnly: !!state.understandingOnly,
      queue,
      index: 0,
      totalInitial: queue.length,
      firstTryCorrect: 0,
      hearts: 5,
      xpEarned: 0,
      answered: false,
      currentWidget: null
    };
    openLessonOverlay();
    renderLessonIntro();
  }

  function startMistakePractice() {
    const validIds = state.mistakes.filter(id => EXERCISE_MAP.has(id));
    if (validIds.length === 0) return;
    const picked = shuffle(validIds).slice(0, 10).map(id => EXERCISE_MAP.get(id));
    session = {
      mode: 'practice',
      lesson: { id: 'practice', title: 'Fehler-Training', icon: '🎯' },
      showingIntro: false,
      queue: picked.map(ex => ({ ex, isRetry: false })),
      index: 0,
      totalInitial: picked.length,
      firstTryCorrect: 0,
      hearts: 5,
      xpEarned: 0,
      answered: false,
      currentWidget: null
    };
    openLessonOverlay();
    renderCurrentExercise();
  }

  function openLessonOverlay() {
    els.lessonOverlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    updateLessonChrome();
  }

  function closeLessonOverlay() {
    els.lessonOverlay.classList.add('hidden');
    document.body.style.overflow = '';
    session = null;
    updateStatsUI();
    renderPath();
    renderPracticeView();
  }

  function updateLessonChrome() {
    if (!session) return;
    const completedSteps = session.showingIntro ? 0 : Math.min(session.index, session.queue.length);
    const total = Math.max(1, session.queue.length);
    els.lessonProgressFill.style.width = `${Math.round((completedSteps / total) * 100)}%`;

    if (state.zenMode) {
      els.lessonHearts.innerHTML = '∞ ❤️';
    } else {
      els.lessonHearts.innerHTML = '❤️'.repeat(Math.max(0, session.hearts)) + '🤍'.repeat(Math.max(0, 5 - session.hearts));
    }
  }

  function renderLessonIntro() {
    const { lesson } = session;
    els.lessonFooter.classList.add('hidden');
    updateLessonChrome();

    const sketchSVG = (window.PHYSIK_SKETCHES && window.PHYSIK_SKETCHES[lesson.id]) || '';
    const conceptCount = lesson.exercises.filter(ex => ex.type !== 'numeric').length;
    const totalCount = lesson.exercises.length;

    els.lessonStage.innerHTML = `
      <div class="intro-card">
        <span class="intro-badge">${lesson.icon} System-Überblick · ${lesson.unitTitle || 'Physik LK'}</span>
        <h2>${lesson.title}</h2>
        <p class="intro-lead">${lesson.briefing.lead}</p>
        ${sketchSVG ? `<div class="intro-sketch-box">${sketchSVG}</div>` : ''}
        <details class="intro-tools-details">
          <summary>
            <span>🧰 Welche Formeln existieren dazu im Tafelwerk? (${lesson.briefing.cards.length} Werkzeuge)</span>
            <span style="color:var(--blue-dark); font-size:0.82rem;">Aufklappen ▾</span>
          </summary>
          <p style="margin:0 0 10px; font-size:0.84rem; color:var(--text-muted);">
            Du musst diese Formeln <strong>nicht auswendig pauken</strong> — wichtig ist nur zu wissen, <em>dass</em> sie im Tafelwerk existieren und <em>wofür</em> man sie nutzt:
          </p>
          <div class="briefing-grid" style="margin-bottom:0;">
            ${lesson.briefing.cards.map(c => `
              <div class="briefing-item">
                <div class="formula-box">${c.formula}</div>
                <div class="formula-desc">${c.desc}</div>
              </div>
            `).join('')}
          </div>
        </details>

        <div class="intro-mode-pills">
          <button class="mode-pill-btn${session.understandingOnly ? ' active' : ''}" id="intro-mode-concept">
            🧠 Fokus: System &amp; Skizzen (${conceptCount} Übungen, ohne Rechnen)
          </button>
          <button class="mode-pill-btn${!session.understandingOnly ? ' active' : ''}" id="intro-mode-all">
            🎓 Komplett inkl. Rechnen (${totalCount} Übungen)
          </button>
        </div>

        <div style="display:flex; gap:12px; flex-wrap:wrap; align-items:center;">
          <button class="btn btn-primary btn-lg" id="start-exercises-btn">Übungen starten →</button>
          <span style="font-size:0.86rem; color:var(--text-muted); font-weight:700;">Tipp: 📐 Tafelwerk ist jederzeit oben rechts verfügbar.</span>
        </div>
      </div>
    `;

    document.getElementById('intro-mode-concept').addEventListener('click', () => {
      session.understandingOnly = true;
      state.understandingOnly = true;
      session.queue = buildLessonQueue(lesson, true);
      session.totalInitial = session.queue.length;
      saveState();
      updateStatsUI();
      renderLessonIntro();
    });

    document.getElementById('intro-mode-all').addEventListener('click', () => {
      session.understandingOnly = false;
      state.understandingOnly = false;
      session.queue = buildLessonQueue(lesson, false);
      session.totalInitial = session.queue.length;
      saveState();
      updateStatsUI();
      renderLessonIntro();
    });

    document.getElementById('start-exercises-btn').addEventListener('click', () => {
      session.showingIntro = false;
      els.lessonFooter.classList.remove('hidden');
      renderCurrentExercise();
    });
  }

  function renderCurrentExercise() {
    if (!session) return;
    if (session.index >= session.queue.length) {
      renderLessonSummary();
      return;
    }

    if (!state.zenMode && session.hearts <= 0) {
      renderOutOfHearts();
      return;
    }

    const item = session.queue[session.index];
    const ex = item.ex;
    session.answered = false;
    session.currentWidget = null;

    updateLessonChrome();
    els.lessonFooter.classList.remove('hidden');
    els.feedbackBanner.classList.add('hidden');
    els.feedbackBanner.className = 'feedback-banner hidden';
    els.checkBtn.classList.remove('hidden');
    els.checkBtn.disabled = true;
    els.continueBtn.classList.add('hidden');
    els.hintBtn.classList.toggle('hidden', !ex.hint);
    els.hintBtn.disabled = false;

    const typeLabels = {
      choice: '🧠 System & Verständnis',
      numeric: '🧮 Anwenden mit Tafelwerk',
      formula_build: '🧰 Formel-Baukasten',
      match: '🔗 Zusammenhänge zuordnen',
      order: '🔄 Ablauf & Kausalkette'
    };

    const wrap = document.createElement('div');
    wrap.className = 'exercise-wrap';
    wrap.innerHTML = `
      <div class="exercise-kicker">
        <span class="type-tag">${ex.conceptTag || typeLabels[ex.type] || 'Übung'}</span>
        ${item.isRetry ? '<span class="retry-tag">🔄 Wiederholung</span>' : ''}
        <span style="margin-left:auto; font-size:0.82rem; font-weight:800; color:var(--text-muted);">
          Aufgabe ${session.index + 1} / ${session.queue.length}
        </span>
      </div>
      <h2 class="exercise-prompt">${ex.prompt}</h2>
      ${ex.context ? `<div class="exercise-context">${ex.context}</div>` : ''}
      ${ex.svg ? `<div class="exercise-svg">${ex.svg}</div>` : ''}
      <div id="exercise-body"></div>
      <div class="hint-box hidden" id="exercise-hint-box">💡 <strong>Hinweis:</strong> ${ex.hint || ''}</div>
    `;

    els.lessonStage.innerHTML = '';
    els.lessonStage.appendChild(wrap);
    const body = wrap.querySelector('#exercise-body');

    if (ex.type === 'choice') mountChoiceExercise(ex, body);
    else if (ex.type === 'numeric') mountNumericExercise(ex, body);
    else if (ex.type === 'formula_build') mountFormulaBuildExercise(ex, body);
    else if (ex.type === 'match') mountMatchExercise(ex, body);
    else if (ex.type === 'order') mountOrderExercise(ex, body);
  }

  // --- Type 1: Multiple Choice ---
  function mountChoiceExercise(ex, container) {
    const indexed = ex.options.map((text, origIdx) => ({ text, isCorrect: origIdx === ex.correct }));
    const shuffled = shuffle(indexed);
    let selectedIdx = null;

    const isLong = shuffled.some(o => o.text.length > 55);
    const grid = document.createElement('div');
    grid.className = `choice-grid${isLong ? ' single-col' : ''}`;

    const cards = shuffled.map((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'choice-card';
      btn.innerHTML = `<span class="choice-key">${idx + 1}</span><span>${opt.text}</span>`;
      btn.addEventListener('click', () => {
        if (session.answered) return;
        selectedIdx = idx;
        cards.forEach((c, i) => c.classList.toggle('selected', i === idx));
        els.checkBtn.disabled = false;
      });
      grid.appendChild(btn);
      return btn;
    });

    container.appendChild(grid);

    session.currentWidget = {
      selectByKey: (num) => {
        if (num >= 1 && num <= cards.length && !session.answered) cards[num - 1].click();
      },
      check: () => {
        if (selectedIdx === null) return null;
        const ok = shuffled[selectedIdx].isCorrect;
        cards.forEach((c, i) => {
          c.disabled = true;
          if (shuffled[i].isCorrect) c.classList.add('correct');
          else if (i === selectedIdx) c.classList.add('wrong');
        });
        return {
          ok,
          correctDisplay: shuffled.find(o => o.isCorrect).text
        };
      }
    };
  }

  // --- Type 2: Numeric Calculation ---
  function mountNumericExercise(ex, container) {
    container.innerHTML = `
      <div class="numeric-box">
        ${ex.prefix ? `<span class="numeric-prefix">${ex.prefix}</span>` : ''}
        <input type="text" inputmode="decimal" class="numeric-input" id="num-answer-input" placeholder="Zahl eingeben (z. B. 17,9)" autocomplete="off" />
        ${ex.unit ? `<span class="numeric-unit">${ex.unit}</span>` : ''}
        <p class="numeric-note">Komma oder Punkt sind beide erlaubt · kleine Rundungsabweichungen werden automatisch toleriert.</p>
      </div>
    `;
    const input = container.querySelector('#num-answer-input');
    input.focus();
    input.addEventListener('input', () => {
      els.checkBtn.disabled = input.value.trim().length === 0;
    });

    session.currentWidget = {
      check: () => {
        const val = parseGermanNumber(input.value);
        input.disabled = true;
        if (Number.isNaN(val)) {
          return { ok: false, correctDisplay: `${formatGermanNumber(ex.answer)} ${ex.unit || ''}` };
        }
        const ok = Math.abs(val - ex.answer) <= ex.tolerance;
        return {
          ok,
          correctDisplay: `${formatGermanNumber(ex.answer)} ${ex.unit || ''} (Toleranz ±${formatGermanNumber(ex.tolerance)})`
        };
      }
    };
  }

  // --- Type 3: Formula Builder ---
  function mountFormulaBuildExercise(ex, container) {
    const bankTokens = shuffle(ex.tokens.map((label, id) => ({ id, label })));
    const placed = [];

    const slotsEl = document.createElement('div');
    slotsEl.className = 'formula-slots';
    const bankEl = document.createElement('div');
    bankEl.className = 'token-bank';

    function renderBuilder() {
      slotsEl.classList.toggle('has-items', placed.length > 0);
      if (placed.length === 0) {
        slotsEl.innerHTML = '<span class="formula-placeholder">Klicke unten auf die Bausteine, um die Formel zusammenzusetzen ...</span>';
      } else {
        slotsEl.innerHTML = '';
        placed.forEach((tok, idx) => {
          const btn = document.createElement('button');
          btn.className = 'token-chip placed';
          btn.innerHTML = tok.label;
          btn.disabled = session.answered;
          btn.addEventListener('click', () => {
            if (session.answered) return;
            placed.splice(idx, 1);
            renderBuilder();
          });
          slotsEl.appendChild(btn);
        });
      }

      bankEl.innerHTML = '';
      bankTokens.forEach(tok => {
        const isUsed = placed.some(p => p.id === tok.id);
        const btn = document.createElement('button');
        btn.className = `token-chip${isUsed ? ' used' : ''}`;
        btn.innerHTML = tok.label;
        btn.disabled = session.answered || isUsed;
        btn.addEventListener('click', () => {
          if (session.answered || isUsed) return;
          placed.push(tok);
          renderBuilder();
        });
        bankEl.appendChild(btn);
      });

      els.checkBtn.disabled = placed.length === 0;
    }

    container.appendChild(slotsEl);
    container.appendChild(bankEl);
    renderBuilder();

    session.currentWidget = {
      check: () => {
        const userSeq = placed.map(p => p.label);
        const ok = userSeq.length === ex.answer.length && userSeq.every((v, i) => v === ex.answer[i]);
        renderBuilder();
        return {
          ok,
          correctDisplay: ex.answer.join(' ')
        };
      }
    };
  }

  // --- Type 4: Match Pairs ---
  function mountMatchExercise(ex, container) {
    const leftItems = shuffle(ex.pairs.map((p, idx) => ({ idx, text: p.left })));
    const rightItems = shuffle(ex.pairs.map((p, idx) => ({ idx, text: p.right })));

    let selLeft = null;
    let selRight = null;
    let matchedCount = 0;
    let hadError = false;

    const grid = document.createElement('div');
    grid.className = 'match-grid';
    const colL = document.createElement('div');
    colL.className = 'match-col';
    const colR = document.createElement('div');
    colR.className = 'match-col';

    const leftBtns = new Map();
    const rightBtns = new Map();

    function tryPair() {
      if (selLeft === null || selRight === null) return;
      const bL = leftBtns.get(selLeft);
      const bR = rightBtns.get(selRight);
      if (selLeft === selRight) {
        sfxCorrect();
        bL.classList.remove('selected');
        bR.classList.remove('selected');
        bL.classList.add('matched');
        bR.classList.add('matched');
        bL.disabled = true;
        bR.disabled = true;
        matchedCount++;
        selLeft = null;
        selRight = null;
        if (matchedCount === ex.pairs.length) {
          finishExerciseEvaluation(!hadError, ex.explanation, null);
        }
      } else {
        sfxWrong();
        hadError = true;
        if (!state.zenMode) {
          session.hearts = Math.max(0, session.hearts - 1);
          updateLessonChrome();
        }
        bL.classList.remove('selected');
        bR.classList.remove('selected');
        bL.classList.add('shake');
        bR.classList.add('shake');
        setTimeout(() => {
          bL.classList.remove('shake');
          bR.classList.remove('shake');
          if (!state.zenMode && session.hearts <= 0) {
            renderOutOfHearts();
          }
        }, 380);
        selLeft = null;
        selRight = null;
      }
    }

    leftItems.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'match-btn';
      btn.innerHTML = item.text;
      btn.addEventListener('click', () => {
        if (btn.disabled || session.answered) return;
        leftBtns.forEach(b => b.classList.remove('selected'));
        selLeft = item.idx;
        btn.classList.add('selected');
        tryPair();
      });
      leftBtns.set(item.idx, btn);
      colL.appendChild(btn);
    });

    rightItems.forEach(item => {
      const btn = document.createElement('button');
      btn.className = 'match-btn';
      btn.innerHTML = item.text;
      btn.addEventListener('click', () => {
        if (btn.disabled || session.answered) return;
        rightBtns.forEach(b => b.classList.remove('selected'));
        selRight = item.idx;
        btn.classList.add('selected');
        tryPair();
      });
      rightBtns.set(item.idx, btn);
      colR.appendChild(btn);
    });

    grid.appendChild(colL);
    grid.appendChild(colR);
    container.appendChild(grid);

    // Match exercises auto-validate as pairs are tapped
    els.checkBtn.classList.add('hidden');
  }

  // --- Type 5: Order Steps ---
  function mountOrderExercise(ex, container) {
    let items = ex.steps.map((text, correctIdx) => ({ text, correctIdx }));
    // Ensure shuffled order differs from solution
    let tries = 0;
    do {
      items = shuffle(items);
      tries++;
    } while (tries < 10 && items.every((it, idx) => it.correctIdx === idx));

    const listEl = document.createElement('div');
    listEl.className = 'order-list';

    function renderOrder() {
      listEl.innerHTML = '';
      items.forEach((item, idx) => {
        const row = document.createElement('div');
        row.className = 'order-item';
        row.innerHTML = `
          <span class="order-num">${idx + 1}</span>
          <span class="order-text">${item.text}</span>
          <div class="order-controls">
            <button class="order-arrow" data-dir="-1" ${idx === 0 || session.answered ? 'disabled' : ''} title="Nach oben">↑</button>
            <button class="order-arrow" data-dir="1" ${idx === items.length - 1 || session.answered ? 'disabled' : ''} title="Nach unten">↓</button>
          </div>
        `;
        row.querySelectorAll('.order-arrow').forEach(btn => {
          btn.addEventListener('click', () => {
            if (session.answered) return;
            const dir = Number(btn.dataset.dir);
            const target = idx + dir;
            if (target < 0 || target >= items.length) return;
            [items[idx], items[target]] = [items[target], items[idx]];
            renderOrder();
          });
        });
        listEl.appendChild(row);
      });
    }

    container.appendChild(listEl);
    renderOrder();
    els.checkBtn.disabled = false;

    session.currentWidget = {
      check: () => {
        const ok = items.every((it, idx) => it.correctIdx === idx);
        renderOrder();
        return {
          ok,
          correctDisplay: ex.steps.map((s, i) => `${i + 1}. ${s}`).join('<br>')
        };
      }
    };
  }

  // --- Evaluation & Feedback ---
  function handleCheck() {
    if (!session || session.answered || !session.currentWidget) return;
    const result = session.currentWidget.check();
    if (!result) return;
    const item = session.queue[session.index];
    finishExerciseEvaluation(result.ok, item.ex.explanation, result.correctDisplay);
  }

  function finishExerciseEvaluation(ok, explanation, correctDisplay) {
    const item = session.queue[session.index];
    const ex = item.ex;
    session.answered = true;

    if (ok) {
      sfxCorrect();
      state.streak++;
      const gain = item.isRetry ? 5 : 10;
      session.xpEarned += gain;
      state.xp += gain;
      if (!item.isRetry) {
        session.firstTryCorrect++;
        // Remove from mistakes if mastered on first try!
        state.mistakes = state.mistakes.filter(id => id !== ex.id);
      }

      els.feedbackBanner.className = 'feedback-banner correct';
      els.feedbackIcon.textContent = '🎉';
      els.feedbackTitle.textContent = item.isRetry ? 'Stark verbessert! (+5 XP)' : 'Richtig! (+10 XP)';
      els.feedbackDetail.innerHTML = explanation;
    } else {
      sfxWrong();
      state.streak = 0;
      if (!state.zenMode && ex.type !== 'match') {
        session.hearts = Math.max(0, session.hearts - 1);
      }
      if (!state.mistakes.includes(ex.id)) {
        state.mistakes.push(ex.id);
      }
      // Re-queue for mastery (Duolingo style!)
      session.queue.push({ ex, isRetry: true });

      els.feedbackBanner.className = 'feedback-banner wrong';
      els.feedbackIcon.textContent = '💡';
      els.feedbackTitle.textContent = 'Noch nicht ganz — kommt gleich nochmal dran!';
      els.feedbackDetail.innerHTML = `
        ${correctDisplay ? `<div style="margin-bottom:6px;"><strong>Richtige Lösung:</strong> ${correctDisplay}</div>` : ''}
        <div>${explanation}</div>
      `;
    }

    saveState();
    updateStatsUI();
    updateLessonChrome();

    els.feedbackBanner.classList.remove('hidden');
    els.checkBtn.classList.add('hidden');
    els.hintBtn.classList.add('hidden');
    els.continueBtn.classList.remove('hidden');
    els.continueBtn.focus();
  }

  function handleContinue() {
    if (!session || !session.answered) return;
    session.index++;
    renderCurrentExercise();
  }

  function renderOutOfHearts() {
    els.lessonFooter.classList.add('hidden');
    els.lessonStage.innerHTML = `
      <div class="summary-card">
        <div class="summary-trophy">💔</div>
        <h2>Alle 5 Herzen aufgebraucht!</h2>
        <p style="color:var(--text-muted); max-width:480px; margin:0 auto 22px;">
          Kein Stress — genau aus den Fehlern lernt man vor der Klausur am meisten. Du kannst einfach entspannt ohne Herzverlust weitermachen!
        </p>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          <button class="btn btn-primary btn-lg" id="continue-zen-btn">🧘 Mit ∞ Herzen weitermachen</button>
          <button class="btn btn-ghost btn-lg" id="restart-lesson-btn">🔄 Lektion neu starten</button>
        </div>
      </div>
    `;
    document.getElementById('continue-zen-btn').addEventListener('click', () => {
      state.zenMode = true;
      saveState();
      updateStatsUI();
      renderCurrentExercise();
    });
    document.getElementById('restart-lesson-btn').addEventListener('click', () => {
      if (session.mode === 'lesson') startLesson(session.lesson.id);
      else startMistakePractice();
    });
  }

  function renderLessonSummary() {
    sfxComplete();
    els.lessonFooter.classList.add('hidden');
    els.lessonProgressFill.style.width = '100%';

    const accuracy = Math.round((session.firstTryCorrect / Math.max(1, session.totalInitial)) * 100);
    const bonusXp = 25;
    session.xpEarned += bonusXp;
    state.xp += bonusXp;

    if (session.mode === 'lesson') {
      const prev = state.completedLessons[session.lesson.id];
      state.completedLessons[session.lesson.id] = {
        bestAccuracy: Math.max(prev ? prev.bestAccuracy : 0, accuracy),
        count: (prev ? prev.count : 0) + 1
      };
    }

    saveState();
    updateStatsUI();

    const nextLesson = getNextLesson();
    const hasNext = session.mode === 'lesson' && nextLesson && !state.completedLessons[nextLesson.id];

    els.lessonStage.innerHTML = `
      <div class="summary-card">
        <div class="summary-trophy">🏆</div>
        <h2>${session.lesson.title} gemeistert!</h2>
        <p style="color:var(--text-muted); margin:0;">+25 XP Abschluss-Bonus für deine Klausurvorbereitung!</p>
        <div class="summary-stats">
          <div class="summary-stat-box">
            <strong style="color:#ca8a04;">+${session.xpEarned} XP</strong>
            <span>Gesammelt</span>
          </div>
          <div class="summary-stat-box">
            <strong style="color:var(--green-dark);">${accuracy}%</strong>
            <span>Erstversuch-Quote</span>
          </div>
          <div class="summary-stat-box">
            <strong style="color:#ea580c;">🔥 ${state.streak}</strong>
            <span>Aktuelle Serie</span>
          </div>
        </div>
        <div style="display:flex; gap:12px; justify-content:center; flex-wrap:wrap;">
          ${hasNext ? `<button class="btn btn-primary btn-lg" id="summary-next-btn">Nächste: ${nextLesson.title} →</button>` : ''}
          <button class="btn ${hasNext ? 'btn-ghost' : 'btn-primary'} btn-lg" id="summary-close-btn">Zurück zum Lernpfad</button>
        </div>
      </div>
    `;

    const nextBtn = document.getElementById('summary-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', () => startLesson(nextLesson.id));
    document.getElementById('summary-close-btn').addEventListener('click', closeLessonOverlay);
  }

  // ==================== PRACTICE MISTAKES VIEW ====================
  function renderPracticeView() {
    const valid = state.mistakes.filter(id => EXERCISE_MAP.has(id));
    if (valid.length === 0) {
      els.practiceContainer.innerHTML = `
        <div style="font-size:3.2rem; margin-bottom:10px;">✨</div>
        <h2 style="margin:0 0 8px;">Keine offenen Fehler!</h2>
        <p style="color:var(--text-muted); margin:0 0 22px;">
          Sobald du in einer Lektion eine Aufgabe im ersten Versuch nicht triffst, landet sie automatisch hier zum gezielten Wiederholen.
        </p>
        <button class="btn btn-primary btn-lg" id="go-path-from-practice">Zurück zum Lernpfad</button>
      `;
      document.getElementById('go-path-from-practice').addEventListener('click', () => switchView('path'));
    } else {
      const previewItems = valid.slice(0, 6).map(id => {
        const ex = EXERCISE_MAP.get(id);
        return `<li style="text-align:left; margin-bottom:6px;"><strong>${ex.lessonTitle}:</strong> ${ex.prompt.slice(0, 85)}${ex.prompt.length > 85 ? '…' : ''}</li>`;
      }).join('');

      els.practiceContainer.innerHTML = `
        <div style="font-size:3.2rem; margin-bottom:10px;">🎯</div>
        <h2 style="margin:0 0 8px;">${valid.length} ${valid.length === 1 ? 'Aufgabe' : 'Aufgaben'} zum Wiederholen</h2>
        <p style="color:var(--text-muted); margin:0 0 18px;">
          Meistere jede dieser Aufgaben im ersten Versuch, um sie aus deiner Fehlerliste zu streichen!
        </p>
        <ul style="background:var(--bg); border:2px solid var(--border); border-radius:14px; padding:16px 18px 10px 32px; margin:0 0 22px; font-size:0.88rem; color:var(--text-muted);">
          ${previewItems}
        </ul>
        <button class="btn btn-primary btn-lg" id="start-mistake-btn">Fehler-Training starten →</button>
      `;
      document.getElementById('start-mistake-btn').addEventListener('click', startMistakePractice);
    }
  }

  // ==================== 300-MINUTE KLAUSUR SIMULATOR ====================
  const KLAUSUR = window.PHYSIK_KLAUSUR;
  let exam = {
    phase: 'select', // 'select' | 'active' | 'review'
    selectedIds: ['exam_A', 'exam_B'],
    durationMin: 300,
    remainingSec: 300 * 60,
    paused: false,
    timerHandle: null,
    numericAnswers: {},
    textAnswers: {},
    selfBE: {}
  };

  function stopExamTimer() {
    if (exam.timerHandle) {
      clearInterval(exam.timerHandle);
      exam.timerHandle = null;
    }
  }

  function formatHMS(totalSec) {
    const s = Math.max(0, totalSec);
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return [h, m, sec].map(v => String(v).padStart(2, '0')).join(':');
  }

  function renderKlausur() {
    if (exam.phase === 'select') renderKlausurSelect();
    else if (exam.phase === 'active') renderKlausurActive();
    else renderKlausurReview();
  }

  function renderKlausurSelect() {
    stopExamTimer();
    const canStart = exam.selectedIds.length === KLAUSUR.requiredCount;

    els.klausurContainer.innerHTML = `
      <div class="klausur-hero">
        <div>
          <h2>⏱️ Physik LK Klausur-Simulator (300 Minuten)</h2>
          <p>Genau wie in deiner echten Klausur: Du hast <strong>3 Aufgabenstellungen zur Auswahl</strong> (je 50 BE) und musst genau <strong>2 davon bearbeiten</strong> (gesamt 100 BE). Danach wertest du mit Musterlösung & Berliner Notenpunkten (0–15 NP) aus!</p>
        </div>
        <div>
          <label style="display:block; font-size:0.8rem; font-weight:800; opacity:0.85; margin-bottom:4px;">Bearbeitungszeit:</label>
          <select id="exam-duration-select" style="padding:8px 12px; border-radius:10px; font-weight:800; border:none;">
            <option value="300" ${exam.durationMin === 300 ? 'selected' : ''}>300 Min (Original-Klausur)</option>
            <option value="180" ${exam.durationMin === 180 ? 'selected' : ''}>180 Min (Kompakt)</option>
            <option value="90" ${exam.durationMin === 90 ? 'selected' : ''}>90 Min (Schnell-Check)</option>
          </select>
        </div>
      </div>

      <h3 style="margin:0 0 12px; font-size:1.1rem; font-weight:900;">
        Schritt 1: Wähle genau 2 der 3 Aufgabenstellungen aus (${exam.selectedIds.length}/2 gewählt)
      </h3>

      <div class="exam-choice-grid" id="exam-choice-grid">
        ${KLAUSUR.tasks.map(t => {
          const isSel = exam.selectedIds.includes(t.id);
          return `
            <div class="exam-option-card${isSel ? ' selected' : ''}" data-id="${t.id}">
              <div class="exam-option-top">
                <span class="exam-code">${isSel ? '✓ ' : ''}${t.code}</span>
                <span class="exam-be">${t.totalBE} BE</span>
              </div>
              <h3>${t.title}</h3>
              <p>${t.subtitle}</p>
              <div class="exam-topics">
                ${t.topics.map(tp => `<span class="exam-topic-tag">${tp}</span>`).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
        <span style="color:var(--text-muted); font-weight:700; font-size:0.9rem;">
          Hilfsmittel erlaubt: Taschenrechner & 📐 Tafelwerk (oben rechts jederzeit öffnebar).
        </span>
        <button class="btn btn-primary btn-lg" id="start-exam-btn" ${canStart ? '' : 'disabled'}>
          Klausur starten (${exam.durationMin} Min) →
        </button>
      </div>
    `;

    document.getElementById('exam-duration-select').addEventListener('change', (e) => {
      exam.durationMin = Number(e.target.value);
      renderKlausurSelect();
    });

    document.querySelectorAll('.exam-option-card').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.id;
        if (exam.selectedIds.includes(id)) {
          exam.selectedIds = exam.selectedIds.filter(x => x !== id);
        } else if (exam.selectedIds.length < 2) {
          exam.selectedIds.push(id);
        } else {
          // Replace oldest selection
          exam.selectedIds = [exam.selectedIds[1], id];
        }
        renderKlausurSelect();
      });
    });

    document.getElementById('start-exam-btn').addEventListener('click', () => {
      exam.phase = 'active';
      exam.remainingSec = exam.durationMin * 60;
      exam.paused = false;
      exam.numericAnswers = {};
      exam.textAnswers = {};
      exam.selfBE = {};
      startExamTimer();
      renderKlausurActive();
    });
  }

  function startExamTimer() {
    stopExamTimer();
    exam.timerHandle = setInterval(() => {
      if (exam.paused || exam.phase !== 'active') return;
      exam.remainingSec = Math.max(0, exam.remainingSec - 1);
      const timerEl = document.getElementById('exam-timer-display');
      if (timerEl) {
        timerEl.textContent = formatHMS(exam.remainingSec);
        timerEl.className = 'exam-timer' + (exam.remainingSec < 900 ? ' danger' : exam.remainingSec < 2700 ? ' warn' : '');
      }
      if (exam.remainingSec === 0) {
        stopExamTimer();
        submitExam();
      }
    }, 1000);
  }

  function renderKlausurActive() {
    const chosen = KLAUSUR.tasks.filter(t => exam.selectedIds.includes(t.id));

    els.klausurContainer.innerHTML = `
      <div class="exam-sticky-bar">
        <div style="display:flex; align-items:center; gap:14px;">
          <span style="font-weight:800; opacity:0.85;">Restzeit:</span>
          <span class="exam-timer" id="exam-timer-display">${formatHMS(exam.remainingSec)}</span>
        </div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-ghost btn-sm" id="exam-pause-btn">${exam.paused ? '▶ Weiter' : '⏸ Pause'}</button>
          <button class="btn btn-ghost btn-sm" id="exam-formula-btn">📐 Tafelwerk</button>
          <button class="btn btn-primary btn-sm" id="exam-submit-btn">Abgeben & Auswerten ✓</button>
          <button class="btn btn-danger btn-sm" id="exam-abort-btn">Abbrechen</button>
        </div>
      </div>

      ${chosen.map(task => `
        <div class="exam-paper">
          <div class="exam-paper-header">
            <div>
              <span class="exam-code" style="background:var(--blue-soft); color:var(--blue-dark);">${task.code}</span>
              <h2 style="margin:8px 0 4px;">${task.title}</h2>
              <p style="margin:0; color:var(--text-muted);">${task.subtitle}</p>
            </div>
            <span class="be-pill">${task.totalBE} BE</span>
          </div>

          ${task.materials.map(m => `
            <div class="exam-material">
              <h4>📄 ${m.title}</h4>
              <div>${m.body}</div>
            </div>
          `).join('')}

          ${task.subtasks.map(st => `
            <div class="exam-subtask">
              <div class="exam-subtask-head">
                <div style="font-weight:800; font-size:0.98rem;">
                  <span style="color:var(--blue-dark);">${st.num}</span> ${st.prompt}
                </div>
                <span class="be-pill">${st.be} BE</span>
              </div>
              ${st.numericCheck ? `
                <div style="display:flex; align-items:center; gap:10px; flex-wrap:wrap; margin:10px 0 6px; background:var(--bg); padding:10px 14px; border-radius:12px;">
                  <span style="font-weight:800; font-size:0.88rem;">Rechenergebnis (${st.numericCheck.label}):</span>
                  <input type="text" inputmode="decimal" class="numeric-input exam-num-input" data-st="${st.id}" style="max-width:150px; padding:8px 12px; font-size:1rem;" value="${exam.numericAnswers[st.id] || ''}" placeholder="Wert..." />
                  <span class="numeric-unit" style="padding:6px 12px; font-size:0.95rem;">${st.numericCheck.unit}</span>
                </div>
              ` : ''}
              <textarea class="exam-textarea exam-txt-input" data-st="${st.id}" placeholder="Notiere hier deinen Rechenweg, Herleitungen oder Begründungen (oder rechne auf Papier und trage dein Endergebnis ein)...">${exam.textAnswers[st.id] || ''}</textarea>
            </div>
          `).join('')}
        </div>
      `).join('')}
    `;

    document.querySelectorAll('.exam-num-input').forEach(inp => {
      inp.addEventListener('input', () => { exam.numericAnswers[inp.dataset.st] = inp.value; });
    });
    document.querySelectorAll('.exam-txt-input').forEach(ta => {
      ta.addEventListener('input', () => { exam.textAnswers[ta.dataset.st] = ta.value; });
    });

    document.getElementById('exam-pause-btn').addEventListener('click', () => {
      exam.paused = !exam.paused;
      document.getElementById('exam-pause-btn').textContent = exam.paused ? '▶ Weiter' : '⏸ Pause';
    });
    document.getElementById('exam-formula-btn').addEventListener('click', openFormulaDrawer);
    document.getElementById('exam-submit-btn').addEventListener('click', submitExam);
    document.getElementById('exam-abort-btn').addEventListener('click', () => {
      if (confirm('Klausur-Simulation wirklich abbrechen und zur Auswahl zurückkehren?')) {
        exam.phase = 'select';
        renderKlausur();
      }
    });
  }

  function submitExam() {
    stopExamTimer();
    exam.phase = 'review';

    // Pre-fill smart BE suggestions for numeric checks
    const chosen = KLAUSUR.tasks.filter(t => exam.selectedIds.includes(t.id));
    chosen.forEach(task => {
      task.subtasks.forEach(st => {
        if (st.numericCheck) {
          const val = parseGermanNumber(exam.numericAnswers[st.id] || '');
          const isOk = !Number.isNaN(val) && Math.abs(val - st.numericCheck.answer) <= st.numericCheck.tolerance;
          exam.selfBE[st.id] = isOk ? st.be : 0;
        } else {
          exam.selfBE[st.id] = (exam.textAnswers[st.id] || '').trim().length > 25 ? Math.round(st.be * 0.7) : 0;
        }
      });
    });

    sfxComplete();
    renderKlausurReview();
  }

  function renderKlausurReview() {
    const chosen = KLAUSUR.tasks.filter(t => exam.selectedIds.includes(t.id));

    function updateGradeDisplay() {
      let earned = 0;
      let max = 0;
      chosen.forEach(t => t.subtasks.forEach(st => {
        max += st.be;
        earned += Math.min(st.be, Math.max(0, Number(exam.selfBE[st.id] || 0)));
      }));
      const pct = max ? Math.round((earned / max) * 100) : 0;
      const np = berlinGradePoints(pct);
      const big = document.getElementById('grade-np-big');
      const det = document.getElementById('grade-np-detail');
      if (big) big.textContent = `${np} Notenpunkte`;
      if (det) det.textContent = `${earned} von ${max} BE (${pct}%) · Berliner Abitur-Bewertungsskala`;
    }

    els.klausurContainer.innerHTML = `
      <div class="grade-result-card" style="margin-top:0; margin-bottom:24px;">
        <div style="font-size:0.85rem; font-weight:900; text-transform:uppercase; color:var(--green-dark); letter-spacing:0.06em;">
          Klausur-Auswertung (Selbstkontrolle)
        </div>
        <div class="grade-points-big" id="grade-np-big">—</div>
        <p id="grade-np-detail" style="margin:6px 0 18px; font-weight:800; color:var(--text-muted);"></p>
        <p style="margin:0 0 16px; font-size:0.88rem; color:var(--text-muted);">
          Vergleiche unten deine Antworten mit dem Erwartungshorizont und passe die erreichten BE pro Teilaufgabe an!
        </p>
        <button class="btn btn-primary" id="new-exam-btn">Neue Klausur-Auswahl starten</button>
      </div>

      ${chosen.map(task => `
        <div class="exam-paper">
          <div class="exam-paper-header">
            <div>
              <span class="exam-code" style="background:var(--green-soft); color:var(--green-dark);">${task.code}</span>
              <h2 style="margin:8px 0 0;">${task.title}</h2>
            </div>
            <span class="be-pill">${task.totalBE} BE</span>
          </div>

          ${task.subtasks.map(st => {
            let numBadge = '';
            if (st.numericCheck) {
              const raw = exam.numericAnswers[st.id] || '';
              const val = parseGermanNumber(raw);
              const isOk = !Number.isNaN(val) && Math.abs(val - st.numericCheck.answer) <= st.numericCheck.tolerance;
              numBadge = isOk
                ? `<div style="margin-top:8px; color:var(--green-dark); font-weight:900;">✅ Rechenwert korrekt (${raw} ${st.numericCheck.unit})</div>`
                : `<div style="margin-top:8px; color:var(--red-dark); font-weight:800;">⚠️ Deine Eingabe: ${raw || '—'} · Sollwert: ${formatGermanNumber(st.numericCheck.answer)} ${st.numericCheck.unit}</div>`;
            }
            return `
              <div class="exam-subtask">
                <div class="exam-subtask-head">
                  <div style="font-weight:800;">${st.num} ${st.prompt}</div>
                  <span class="be-pill">${st.be} BE</span>
                </div>
                ${numBadge}
                ${(exam.textAnswers[st.id] || '').trim() ? `<div style="margin-top:8px; background:var(--bg); padding:10px 12px; border-radius:10px; font-size:0.88rem;"><strong>Deine Notiz:</strong> ${exam.textAnswers[st.id].replace(/</g, '&lt;')}</div>` : ''}
                <div class="exam-solution-box">
                  <div style="font-weight:900; color:#14532d; margin-bottom:4px;">✅ Musterlösung & Erwartungshorizont:</div>
                  <div>${st.solution}</div>
                  <div class="self-grade-row">
                    <strong style="font-size:0.86rem;">Deine erreichten BE:</strong>
                    <input type="number" min="0" max="${st.be}" step="1" class="self-grade-input" data-st="${st.id}" value="${exam.selfBE[st.id] ?? 0}" />
                    <span style="font-weight:800; color:var(--text-muted);">/ ${st.be} BE</span>
                  </div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `).join('')}
    `;

    document.querySelectorAll('.self-grade-input').forEach(inp => {
      inp.addEventListener('input', () => {
        exam.selfBE[inp.dataset.st] = Number(inp.value);
        updateGradeDisplay();
      });
    });

    document.getElementById('new-exam-btn').addEventListener('click', () => {
      exam.phase = 'select';
      renderKlausur();
    });

    updateGradeDisplay();
  }

  // ==================== FORMULAS VIEW & DRAWER ====================
  function buildFormulasHTML() {
    return (window.PHYSIK_FORMULAS || []).map(sec => `
      <div class="formula-section">
        <h3>${sec.title}</h3>
        <table class="formula-table">
          <thead>
            <tr>
              <th>Thema / Größe</th>
              <th>Formel / Wert</th>
              <th>Hinweis</th>
            </tr>
          </thead>
          <tbody>
            ${sec.rows.map(r => `
              <tr>
                <td><strong>${r[0]}</strong></td>
                <td style="font-weight:800; color:#0f172a;">${r[1]}</td>
                <td style="color:var(--text-muted);">${r[2]}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `).join('');
  }

  function renderFormulas() {
    const html = buildFormulasHTML();
    els.formulasContainer.innerHTML = `
      <div style="margin-bottom:18px;">
        <h2 style="margin:0 0 4px; font-size:1.5rem; font-weight:900;">📐 Physik LK Formelsammlung (Q1 &amp; Q2)</h2>
        <p style="margin:0; color:var(--text-muted);">Alle Naturkonstanten &amp; Werkzeuge für Q1 (Felder &amp; Teilchen) und Q2 (Induktion, Schwingungen &amp; Schwingkreis) — zum Nachschlagen statt Auswendiglernen!</p>
      </div>
      ${html}
    `;
    els.drawerContent.innerHTML = html;
  }

  function openFormulaDrawer() {
    els.drawerBackdrop.classList.remove('hidden');
  }

  function closeFormulaDrawer() {
    els.drawerBackdrop.classList.add('hidden');
  }

  // ==================== NAVIGATION & EVENTS ====================
  function switchView(viewName) {
    els.navItems.forEach(b => b.classList.toggle('active', b.dataset.view === viewName));
    els.views.forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    els.sidebar.classList.remove('open');

    if (viewName !== 'atlas' && window.PHYSIK_ATLAS && window.PHYSIK_ATLAS.clearTimers) {
      window.PHYSIK_ATLAS.clearTimers();
    }
    if (viewName === 'path') renderPath();
    if (viewName === 'atlas' && window.PHYSIK_ATLAS) window.PHYSIK_ATLAS.renderInto(els.atlasContainer);
    if (viewName === 'practice') renderPracticeView();
    if (viewName === 'klausur') renderKlausur();
  }

  els.navItems.forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  if (els.openAtlasRailBtn) {
    els.openAtlasRailBtn.addEventListener('click', () => switchView('atlas'));
  }

  els.mobileMenuBtn.addEventListener('click', () => {
    els.sidebar.classList.toggle('open');
  });

  if (els.understandingToggle) {
    els.understandingToggle.addEventListener('change', () => {
      state.understandingOnly = els.understandingToggle.checked;
      saveState();
      renderPath();
    });
  }

  els.zenToggle.addEventListener('change', () => {
    state.zenMode = els.zenToggle.checked;
    saveState();
    updateLessonChrome();
  });

  els.soundToggle.addEventListener('change', () => {
    state.soundOn = els.soundToggle.checked;
    saveState();
  });

  els.quickFormulaBtn.addEventListener('click', openFormulaDrawer);
  els.lessonFormulaBtn.addEventListener('click', openFormulaDrawer);
  els.closeDrawerBtn.addEventListener('click', closeFormulaDrawer);
  els.drawerBackdrop.addEventListener('click', (e) => {
    if (e.target === els.drawerBackdrop) closeFormulaDrawer();
  });

  els.closeLessonBtn.addEventListener('click', () => {
    if (!session || session.showingIntro || session.index >= session.queue.length || confirm('Lektion wirklich verlassen? Dein bisheriger Fortschritt in dieser Runde geht verloren.')) {
      closeLessonOverlay();
    }
  });

  els.hintBtn.addEventListener('click', () => {
    const box = document.getElementById('exercise-hint-box');
    if (box) box.classList.remove('hidden');
    els.hintBtn.disabled = true;
  });

  els.checkBtn.addEventListener('click', handleCheck);
  els.continueBtn.addEventListener('click', handleContinue);

  els.resetProgressBtn.addEventListener('click', () => {
    if (confirm('Möchtest du wirklich alle XP, abgeschlossenen Lektionen und Fehler zurücksetzen?')) {
      state = { ...defaultState };
      saveState();
      updateStatsUI();
      renderPath();
      renderPracticeView();
    }
  });

  // Keyboard shortcuts inside Lesson Overlay
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!els.drawerBackdrop.classList.contains('hidden')) {
        closeFormulaDrawer();
      }
      return;
    }

    if (!session || els.lessonOverlay.classList.contains('hidden')) return;
    if (session.showingIntro) {
      if (e.key === 'Enter') {
        const startBtn = document.getElementById('start-exercises-btn');
        if (startBtn) startBtn.click();
      }
      return;
    }

    if (e.key === 'Enter') {
      e.preventDefault();
      if (session.answered && !els.continueBtn.classList.contains('hidden')) {
        handleContinue();
      } else if (!session.answered && !els.checkBtn.disabled && !els.checkBtn.classList.contains('hidden')) {
        handleCheck();
      }
      return;
    }

    if (['1', '2', '3', '4'].includes(e.key) && session.currentWidget && session.currentWidget.selectByKey) {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      session.currentWidget.selectByKey(Number(e.key));
    }
  });

  // ==================== BOOTSTRAP ====================
  updateStatsUI();
  renderFormulas();
  renderPath();
  renderPracticeView();
  renderKlausur();
})();
