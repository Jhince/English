/* ==========================================================================
   LexiconPrep — Application Controller (Multi-Variant + Rapid Blitz Edition)
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.EXAM_DATA;
  const VARIANTS = window.EXAM_VARIANTS;
  const STORAGE_KEY = "lexiconprep_state_v1";

  // Mock Exam Form blueprints (each maps 5 sections to variant keys)
  const EXAM_FORMS = {
    formA: {
      label: "Form A — Original Prep Test",
      desc: "Your lecturer's exact prep test (69 points total).",
      map: {
        exam1a: { family: "task1A", variantId: "1a-orig" },
        exam1b: { family: "task1B", variantId: "1b-orig" },
        exam2: { family: "task2", variantId: "t2-orig" },
        exam3: { family: "task3", variantId: "t3-orig" },
        exam4: { family: "task4", variantId: "t4-orig" }
      }
    },
    formB: {
      label: "Form B — Unseen Exam Variant",
      desc: "Brand-new sentences, campus phrasal verbs, concise definitions & Prof. Alvarez lecture (68 points).",
      map: {
        exam1a: { family: "task1A", variantId: "1a-varB" },
        exam1b: { family: "task1B", variantId: "1b-varB" },
        exam2: { family: "task2", variantId: "t2-varB" },
        exam3: { family: "task3", variantId: "t3-varB" },
        exam4: { family: "task4", variantId: "t4-varB" }
      }
    },
    formC: {
      label: "Form C — Advanced + Word-List Extras",
      desc: "Includes untested word-list items, scenario matching & Dr. Okafor AI lecture (67 points).",
      map: {
        exam1a: { family: "task1A", variantId: "1a-varC" },
        exam1b: { family: "task1B", variantId: "1b-varC" },
        exam2: { family: "task2", variantId: "t2-varC" },
        exam3: { family: "task3", variantId: "t3-varC" },
        exam4: { family: "task4", variantId: "t4-varC" }
      }
    }
  };

  // --------------------------------------------------------------------------
  // Persistent State
  // --------------------------------------------------------------------------
  const defaultSaved = {
    theme: "light",
    masteredVocab: [],
    weakVocab: [],
    bestScores: {}
  };

  function loadSaved() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultSaved);
      const parsed = JSON.parse(raw);
      return {
        theme: parsed.theme === "dark" ? "dark" : "light",
        masteredVocab: Array.isArray(parsed.masteredVocab) ? parsed.masteredVocab : [],
        weakVocab: Array.isArray(parsed.weakVocab) ? parsed.weakVocab : [],
        bestScores: parsed.bestScores && typeof parsed.bestScores === "object" ? parsed.bestScores : {}
      };
    } catch {
      return structuredClone(defaultSaved);
    }
  }

  let saved = loadSaved();

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Ignore quota errors
    }
    updateGlobalChrome();
  }

  // Runtime UI state
  const ui = {
    view: "dashboard",
    task1Sub: "1a", // "1a" | "1b"
    activeVariants: {
      task1A: "1a-orig",
      task1B: "1b-orig",
      task2: "t2-orig",
      task3: "t3-orig",
      task4: "t4-orig"
    },
    flashView: "cards",
    flashFilter: "all",
    flashSearch: "",
    flashIndex: 0,
    flashFlipped: false,
    sessions: {},
    blitz: {
      active: false,
      roundSize: 10,
      questions: [],
      index: 0,
      selected: null,
      score: 0,
      finished: false
    },
    mockExam: {
      status: "setup", // "setup" | "running" | "submitted"
      formId: "formA",
      durationMin: 35,
      mode: "dnd",
      secondsLeft: 0,
      timerId: null,
      sections: null,
      results: null
    }
  };

  // --------------------------------------------------------------------------
  // Utility Helpers
  // --------------------------------------------------------------------------
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function normalize(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/[’']/g, "'")
      .replace(/\s+/g, " ");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isAnswerCorrect(userVal, item) {
    const normUser = normalize(userVal);
    if (!normUser) return false;
    if (normUser === normalize(item.answer)) return true;
    if (Array.isArray(item.aliases)) {
      return item.aliases.some((a) => normalize(a) === normUser);
    }
    return false;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function addWeakVocab(vocabId) {
    if (!vocabId) return;
    if (!saved.weakVocab.includes(vocabId)) {
      saved.weakVocab.push(vocabId);
    }
    saved.masteredVocab = saved.masteredVocab.filter((id) => id !== vocabId);
  }

  function markMastered(vocabId) {
    if (!vocabId) return;
    if (!saved.masteredVocab.includes(vocabId)) {
      saved.masteredVocab.push(vocabId);
    }
    saved.weakVocab = saved.weakVocab.filter((id) => id !== vocabId);
    persist();
  }

  function recordBestScore(key, score, total) {
    const pct = total > 0 ? Math.round((score / total) * 100) : 0;
    const prev = saved.bestScores[key];
    if (!prev || pct >= prev.pct) {
      saved.bestScores[key] = { score, total, pct };
    }
    persist();
  }

  function getVocabById(id) {
    return DATA.vocabulary.find((v) => v.id === id);
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function getGradeBand(pct) {
    if (pct >= 90) return "A+ / First-Class Distinction";
    if (pct >= 80) return "A / First-Class Honours";
    if (pct >= 70) return "B+ / Upper Second (2:1)";
    if (pct >= 60) return "B / Second Class";
    if (pct >= 50) return "C / Pass — Keep Drilling";
    return "Needs Focused Review";
  }

  // --------------------------------------------------------------------------
  // Generalized Exercise Session Factory (Supports Every Task & Variant)
  // --------------------------------------------------------------------------
  function getVariantConfig(family, variantId) {
    return VARIANTS[family]?.[variantId];
  }

  function extractBlanksFromVariant(family, variantCfg) {
    if (!variantCfg) return [];
    if (family === "task1A") {
      return variantCfg.segments.filter((s) => s.type === "blank");
    }
    if (family === "task4") {
      const blanks = [];
      variantCfg.paragraphs.forEach((p) => {
        p.forEach((seg) => {
          if (seg.type === "blank") blanks.push(seg);
        });
      });
      return blanks;
    }
    return variantCfg.items || [];
  }

  function buildChipsForVariant(sessionKey, variantCfg, blanks) {
    const labels = blanks.map((b) => b.answer);
    if (Array.isArray(variantCfg.extraWords)) {
      labels.push(...variantCfg.extraWords);
    }
    return shuffle(
      labels.map((label, idx) => ({
        chipId: `${sessionKey}-chip-${idx}`,
        label
      }))
    );
  }

  function createVariantSession(family, variantId, options = {}) {
    const cfg = getVariantConfig(family, variantId);
    const sessionKey = options.sessionKey || `${family}:${variantId}`;
    const blanks = extractBlanksFromVariant(family, cfg);
    const itemOrder =
      family === "task3" ? shuffle(blanks.map((b) => b.id)) : blanks.map((b) => b.id);

    return {
      sessionKey,
      family,
      variantId,
      mode: options.mode || "dnd",
      blanks,
      itemOrder,
      chips: buildChipsForVariant(sessionKey, cfg, blanks),
      dndValues: {},
      typeValues: {},
      selectedChipId: null,
      checked: false,
      results: {},
      score: 0,
      total: blanks.length
    };
  }

  function getVariantSession(family, variantId) {
    const key = `${family}:${variantId}`;
    if (!ui.sessions[key]) {
      ui.sessions[key] = createVariantSession(family, variantId, { sessionKey: key });
    }
    return ui.sessions[key];
  }

  function resetSessionByKey(sessionKey) {
    const existing = ui.sessions[sessionKey];
    if (!existing) return;
    ui.sessions[sessionKey] = createVariantSession(existing.family, existing.variantId, {
      sessionKey,
      mode: existing.mode
    });
  }

  function sessionUsedChipIds(session) {
    const set = new Set();
    Object.values(session.dndValues).forEach((entry) => {
      if (entry && entry.chipId) set.add(entry.chipId);
    });
    return set;
  }

  function placeChipInBlank(session, chipId, blankId) {
    if (session.checked) return;
    const chip = session.chips.find((c) => c.chipId === chipId);
    if (!chip) return;

    for (const [bId, val] of Object.entries(session.dndValues)) {
      if (val && val.chipId === chipId) {
        delete session.dndValues[bId];
      }
    }
    session.dndValues[blankId] = { chipId: chip.chipId, text: chip.label };
    session.selectedChipId = null;
  }

  function clearBlank(session, blankId) {
    if (session.checked) return;
    delete session.dndValues[blankId];
  }

  function checkSession(session, scoreKey, recordWeak = true) {
    let correct = 0;
    session.results = {};
    session.blanks.forEach((item) => {
      const val =
        session.mode === "dnd"
          ? session.dndValues[item.id]?.text || ""
          : session.typeValues[item.id] || "";
      const ok = isAnswerCorrect(val, item);
      session.results[item.id] = ok;
      if (ok) {
        correct++;
      } else if (recordWeak && item.vocabId) {
        addWeakVocab(item.vocabId);
      }
    });
    session.checked = true;
    session.score = correct;
    session.selectedChipId = null;
    if (scoreKey) {
      recordBestScore(scoreKey, correct, session.total);
    } else {
      persist();
    }
    return { score: correct, total: session.total };
  }

  function retryWrongOnly(session) {
    session.blanks.forEach((item) => {
      if (!session.results[item.id]) {
        delete session.dndValues[item.id];
        session.typeValues[item.id] = "";
      }
    });
    session.checked = false;
    session.results = {};
    session.selectedChipId = null;
  }

  function revealAnswers(session) {
    session.blanks.forEach((item) => {
      if (session.mode === "type") {
        session.typeValues[item.id] = item.answer;
      } else {
        const used = sessionUsedChipIds(session);
        const match =
          session.chips.find(
            (c) => normalize(c.label) === normalize(item.answer) && !used.has(c.chipId)
          ) || session.chips.find((c) => normalize(c.label) === normalize(item.answer));
        if (match) {
          session.dndValues[item.id] = { chipId: match.chipId, text: match.label };
        }
      }
      session.results[item.id] = true;
    });
    session.checked = true;
    session.score = session.total;
  }

  // --------------------------------------------------------------------------
  // Rendering Helpers
  // --------------------------------------------------------------------------
  function renderVariantBar(family) {
    const entries = Object.entries(VARIANTS[family]);
    const activeId = ui.activeVariants[family];
    return `
      <div class="variant-bar" role="group" aria-label="Choose exercise variant">
        <span class="variant-bar-label">Variant:</span>
        ${entries
          .map(([vId, cfg]) => {
            const scoreKey = `${family}:${vId}`;
            const rec = saved.bestScores[scoreKey];
            return `<button
              type="button"
              class="variant-pill ${activeId === vId ? "active" : ""}"
              data-action="select-variant"
              data-family="${family}"
              data-variant="${vId}"
            >
              <span>${escapeHtml(cfg.label)}</span>
              ${rec ? `<span class="variant-score">${rec.pct}%</span>` : ""}
            </button>`;
          })
          .join("")}
      </div>
    `;
  }

  function renderWordBank(session, sessionKey, extraNote = "") {
    if (session.mode !== "dnd") return "";
    const used = sessionUsedChipIds(session);
    const remaining = session.chips.length - used.size;
    return `
      <div class="word-bank-wrap" data-session="${sessionKey}">
        <div class="word-bank-head">
          <span><strong>Word Bank</strong> — Drag a word into a blank, or click a word then click a blank. ${extraNote}</span>
          <span class="pill">${remaining} left</span>
        </div>
        <div class="word-bank">
          ${session.chips
            .map((chip) => {
              const isUsed = used.has(chip.chipId);
              const isSelected = session.selectedChipId === chip.chipId;
              return `<button
                type="button"
                class="word-chip ${isUsed ? "used" : ""} ${isSelected ? "selected" : ""}"
                draggable="${!isUsed && !session.checked}"
                data-chip-id="${chip.chipId}"
                data-session="${sessionKey}"
                ${isUsed || session.checked ? "disabled" : ""}
              >${escapeHtml(chip.label)}</button>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderBlankControl(session, sessionKey, item) {
    const isChecked = session.checked;
    const isOk = isChecked ? !!session.results[item.id] : null;
    const statusCls = isChecked ? (isOk ? "correct" : "incorrect") : "";

    let controlHtml = "";
    if (session.mode === "dnd") {
      const entry = session.dndValues[item.id];
      const filledCls = entry ? "filled" : "";
      const readyCls = !entry && session.selectedChipId ? "target-ready" : "";
      const label = entry ? escapeHtml(entry.text) : "drop word";
      controlHtml = `<button
        type="button"
        class="drop-blank ${filledCls} ${readyCls} ${statusCls}"
        data-blank-id="${item.id}"
        data-session="${sessionKey}"
        title="${entry ? "Click to remove word" : "Drop or click to place selected word"}"
      >${label}</button>`;
    } else {
      const val = session.typeValues[item.id] || "";
      controlHtml = `<input
        type="text"
        class="type-blank ${statusCls}"
        data-blank-id="${item.id}"
        data-session="${sessionKey}"
        value="${escapeHtml(val)}"
        placeholder="type answer..."
        autocomplete="off"
        spellcheck="false"
        ${isChecked ? "readonly" : ""}
      />`;
    }

    if (isChecked && !isOk) {
      controlHtml += `<span class="correction-badge">✓ ${escapeHtml(item.answer)}</span>`;
    }
    return controlHtml;
  }

  function renderScoreBanner(session, sessionKey, label = "Result") {
    if (!session.checked) return "";
    const pct = Math.round((session.score / session.total) * 100);
    const tone = pct >= 85 ? "good" : pct >= 60 ? "mid" : "low";
    const wrongCount = session.total - session.score;
    return `
      <div class="score-banner ${tone}">
        <div>
          <strong>${label}: ${session.score} / ${session.total} (${pct}%)</strong>
          <div class="muted" style="font-size:13.5px; margin-top:2px;">
            ${
              wrongCount === 0
                ? "Perfect score! Ready to try another variant or switch to Type Mode."
                : `${wrongCount} item${wrongCount > 1 ? "s" : ""} missed and added to your Weak Words Drill.`
            }
          </div>
        </div>
        <div class="toolbar-group">
          ${
            wrongCount > 0
              ? `<button class="primary-btn" data-action="retry-wrong" data-session="${sessionKey}">Retry ${wrongCount} Wrong Only</button>`
              : ""
          }
          <button class="secondary-btn" data-action="reset-session" data-session="${sessionKey}">Practice Again</button>
        </div>
      </div>
    `;
  }

  function renderExerciseToolbar(session, sessionKey) {
    return `
      <div class="exercise-toolbar">
        <div class="toolbar-group">
          <div class="segmented-tabs" role="group" aria-label="Input mode">
            <button class="seg-btn ${session.mode === "dnd" ? "active" : ""}" data-action="set-mode" data-mode="dnd" data-session="${sessionKey}">Drag &amp; Drop</button>
            <button class="seg-btn ${session.mode === "type" ? "active" : ""}" data-action="set-mode" data-mode="type" data-session="${sessionKey}">Type Mode (Hard)</button>
          </div>
        </div>
        <div class="toolbar-group">
          <button class="secondary-btn" data-action="reset-session" data-session="${sessionKey}">↻ Shuffle &amp; Reset</button>
          <button class="ghost-btn" data-action="reveal-answers" data-session="${sessionKey}">Reveal Key</button>
        </div>
      </div>
    `;
  }

  function bestPctForFamily(family) {
    const ids = Object.keys(VARIANTS[family]);
    let best = null;
    ids.forEach((vId) => {
      const rec = saved.bestScores[`${family}:${vId}`];
      if (rec && (best === null || rec.pct > best)) best = rec.pct;
    });
    return best;
  }

  function completedVariantsCount(family) {
    return Object.keys(VARIANTS[family]).filter((vId) => saved.bestScores[`${family}:${vId}`]).length;
  }

  // --------------------------------------------------------------------------
  // View 1: Dashboard
  // --------------------------------------------------------------------------
  function computeReadiness() {
    const vocabPct = (saved.masteredVocab.length / DATA.vocabulary.length) * 100;
    const families = ["task1A", "task1B", "task2", "task3", "task4"];
    const taskAvg =
      families.reduce((sum, fam) => sum + (bestPctForFamily(fam) || 0), 0) / families.length;
    return Math.round(vocabPct * 0.35 + taskAvg * 0.65);
  }

  function renderDashboard() {
    const totalVocab = DATA.vocabulary.length;
    const masteredCount = saved.masteredVocab.length;
    const weakCount = saved.weakVocab.length;
    const readiness = computeReadiness();
    const examBest =
      ["mockExam:formA", "mockExam:formB", "mockExam:formC", "mockExam"]
        .map((k) => saved.bestScores[k])
        .filter(Boolean)
        .sort((a, b) => b.pct - a.pct)[0] || null;

    const familyPill = (family, variantCount) => {
      const best = bestPctForFamily(family);
      const done = completedVariantsCount(family);
      if (best === null) return `<span class="pill">${variantCount} variants</span>`;
      const cls = best >= 85 ? "success" : best >= 60 ? "warn" : "error";
      return `<span class="pill ${cls}">Best ${best}% · ${done}/${variantCount} tried</span>`;
    };

    return `
      <section class="hero-banner">
        <div>
          <h2>University English Final Prep</h2>
          <p>Now with <strong>3+ variants per task</strong>, <strong>200+ fresh practice blanks</strong>, a <strong>24-question Rapid MCQ Blitz</strong>, and <strong>3 full Mock Exam forms</strong> covering 100% of your lecturer's word list.</p>
        </div>
        <div class="hero-actions">
          <button class="hero-btn-light" data-nav="mock-exam">Start Full Mock Exam</button>
          <button class="hero-btn-outline" data-nav="blitz">⚡ Rapid MCQ Blitz</button>
          <button class="hero-btn-outline" data-nav="flashcards">Word List (${totalVocab})</button>
        </div>
      </section>

      <div class="grid-4" style="margin-bottom:22px;">
        <div class="stat-card">
          <div class="stat-label">Exam Readiness</div>
          <div class="stat-value">${readiness}%</div>
          <div class="stat-sub">Vocab + all 4 task types</div>
          <div class="progress-track"><div class="progress-fill" style="width:${readiness}%"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Words Mastered</div>
          <div class="stat-value">${masteredCount}<span style="font-size:18px; color:var(--text-soft)">/${totalVocab}</span></div>
          <div class="stat-sub">Includes Word List Extras</div>
          <div class="progress-track"><div class="progress-fill" style="width:${Math.round((masteredCount / totalVocab) * 100)}%"></div></div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Weak Words</div>
          <div class="stat-value" style="color:${weakCount > 0 ? "var(--warn)" : "var(--success)"}">${weakCount}</div>
          <div class="stat-sub">${weakCount > 0 ? "Ready for targeted drill" : "Clean slate — nice!"}</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Best Mock Exam</div>
          <div class="stat-value">${examBest ? `${examBest.pct}%` : "—"}</div>
          <div class="stat-sub">${examBest ? `${examBest.score}/${examBest.total} points` : "3 full exam forms ready"}</div>
        </div>
      </div>

      <h3 style="font-size:21px; margin-bottom:14px;">Multi-Variant Practice Sections</h3>
      <div class="grid-2" style="margin-bottom:22px;">
        <div class="task-launch-card" data-nav="task1">
          <div class="task-launch-top">
            <span class="pill primary">Task 1</span>
            ${familyPill("task1B", 4)}
          </div>
          <h3>Academic Register &amp; Sentences</h3>
          <p class="muted" style="font-size:14px;"><strong>3 paragraph variants</strong> (Braithwaite, Energy Policy, Neuroscience + Extras) &amp; <strong>4 sentence sets</strong> (58 sentences total) covering every academic word.</p>
        </div>

        <div class="task-launch-card" data-nav="task2">
          <div class="task-launch-top">
            <span class="pill primary">Task 2</span>
            ${familyPill("task2", 3)}
          </div>
          <h3>Phrasal Verbs in Context</h3>
          <p class="muted" style="font-size:14px;"><strong>3 variants (39 sentences)</strong> — Original Prep Test, Campus &amp; Research Life, and Career Grammar Shifts (past tense, gerunds, reflexive forms).</p>
        </div>

        <div class="task-launch-card" data-nav="task3">
          <div class="task-launch-top">
            <span class="pill primary">Task 3</span>
            ${familyPill("task3", 3)}
          </div>
          <h3>Academic Verbs — Definitions &amp; Scenarios</h3>
          <p class="muted" style="font-size:14px;"><strong>3 variants (39 matches)</strong> — Full Lecturer Definitions, Concise Paraphrases, and Real Academic Writing Scenarios.</p>
        </div>

        <div class="task-launch-card" data-nav="task4">
          <div class="task-launch-top">
            <span class="pill primary">Task 4</span>
            ${familyPill("task4", 3)}
          </div>
          <h3>Active Vocabulary Reading Cloze</h3>
          <p class="muted" style="font-size:14px;"><strong>3 complete 4-paragraph essays</strong> — Dr. Langston (Philosophy), Prof. Alvarez (Resilient Cities), and Dr. Okafor (AI Ethics).</p>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:14px;">
          <div>
            <h3 style="font-size:19px; margin-bottom:4px;">⚡ New: Rapid MCQ Blitz (Confusable Pairs &amp; Exam Traps)</h3>
            <p class="muted" style="font-size:14px;">Test yourself on 24 randomized multiple-choice questions targeting <strong>deduce vs. infer</strong>, <strong>overlap vs. complement</strong>, <strong>whereby vs. thereby</strong>, <strong>comprise vs. subsume</strong>, <strong>account for</strong> (both meanings), and all Word-List Extras.</p>
          </div>
          <button class="primary-btn" data-nav="blitz">Launch Rapid Blitz →</button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // View 2: Word List & Interactive Flashcards
  // --------------------------------------------------------------------------
  function getFilteredVocab() {
    let list = DATA.vocabulary.slice();
    if (ui.flashFilter === "academic") list = list.filter((v) => v.category === "academic");
    else if (ui.flashFilter === "phrasal") list = list.filter((v) => v.category === "phrasal");
    else if (ui.flashFilter === "verbs") list = list.filter((v) => v.category === "verbs");
    else if (ui.flashFilter === "extras") list = list.filter((v) => v.wordListExtra);
    else if (ui.flashFilter === "weak") list = list.filter((v) => saved.weakVocab.includes(v.id));

    const q = normalize(ui.flashSearch);
    if (q) {
      list = list.filter(
        (v) =>
          normalize(v.term).includes(q) ||
          normalize(v.plain).includes(q) ||
          normalize(v.definition).includes(q) ||
          normalize(v.example).includes(q)
      );
    }
    return list;
  }

  function renderFlashcardsView() {
    const filtered = getFilteredVocab();
    if (ui.flashIndex >= filtered.length) ui.flashIndex = 0;

    const categoryLabel = (cat) =>
      cat === "academic" ? "Academic Vocab" : cat === "phrasal" ? "Phrasal Verb" : "Academic Verb";

    let bodyHtml = "";
    if (filtered.length === 0) {
      bodyHtml = `
        <div class="card" style="text-align:center; padding:42px;">
          <h3 style="margin-bottom:8px;">No matching words</h3>
          <p class="muted">Try clearing your search or switching category filters.</p>
        </div>
      `;
    } else if (ui.flashView === "cards") {
      const card = filtered[ui.flashIndex];
      const isMastered = saved.masteredVocab.includes(card.id);
      const isWeak = saved.weakVocab.includes(card.id);
      bodyHtml = `
        <div class="flashcard-stage">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="muted" style="font-size:13.5px; font-weight:600;">Card ${ui.flashIndex + 1} of ${filtered.length}</span>
            <div class="toolbar-group">
              ${isMastered ? `<span class="pill success">✓ Mastered</span>` : ""}
              ${isWeak ? `<span class="pill warn">Needs Review</span>` : ""}
              ${card.wordListExtra ? `<span class="pill primary">Word List Extra</span>` : ""}
            </div>
          </div>

          <div class="flashcard-scene" id="flashcardScene">
            <div class="flashcard-inner ${ui.flashFlipped ? "flipped" : ""}">
              <div class="flashcard-face flashcard-front">
                <div style="display:flex; justify-content:space-between; align-items:center;">
                  <span class="pill primary">${categoryLabel(card.category)}</span>
                  <span class="muted" style="font-size:12.5px;">${escapeHtml(card.pos)}</span>
                </div>
                <div class="flashcard-term">${escapeHtml(card.term)}</div>
                <div style="text-align:center; font-size:13px;" class="muted">Click card or press <kbd>Space</kbd> to flip</div>
              </div>

              <div class="flashcard-face flashcard-back">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <strong style="font-family:var(--font-serif); font-size:21px;">${escapeHtml(card.term)}</strong>
                    <span class="pill">${categoryLabel(card.category)}</span>
                  </div>
                  <div class="flashcard-plain">Plain meaning: ${escapeHtml(card.plain)}</div>
                  <div class="flashcard-def">${escapeHtml(card.definition)}</div>
                  <div class="flashcard-example">"${escapeHtml(card.example)}"</div>
                  ${card.note ? `<div class="flashcard-note"><strong>Exam Note:</strong> ${escapeHtml(card.note)}</div>` : ""}
                </div>
              </div>
            </div>
          </div>

          <div class="flashcard-controls">
            <button class="secondary-btn" data-action="fc-prev">← Previous</button>
            <div class="toolbar-group">
              <button class="secondary-btn" style="border-color:var(--warn-border); color:var(--warn);" data-action="fc-weak">Need Practice (1)</button>
              <button class="primary-btn" style="background:var(--success);" data-action="fc-master">Got It ✓ (2)</button>
            </div>
            <button class="secondary-btn" data-action="fc-next">Next →</button>
          </div>
          <div class="kbd-hints">
            Shortcuts: <kbd>Space</kbd> flip &nbsp;·&nbsp; <kbd>←</kbd> / <kbd>→</kbd> navigate &nbsp;·&nbsp; <kbd>1</kbd> Need Practice &nbsp;·&nbsp; <kbd>2</kbd> Got It
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="glossary-table-wrap">
          <table class="glossary-table">
            <thead>
              <tr>
                <th style="width:20%;">Term</th>
                <th style="width:14%;">Category</th>
                <th style="width:36%;">Definition &amp; Plain Meaning</th>
                <th style="width:22%;">Example</th>
                <th style="width:8%;">Status</th>
              </tr>
            </thead>
            <tbody>
              ${filtered
                .map((v) => {
                  const mastered = saved.masteredVocab.includes(v.id);
                  const weak = saved.weakVocab.includes(v.id);
                  return `
                    <tr>
                      <td>
                        <strong>${escapeHtml(v.term)}</strong>
                        <div class="muted" style="font-size:12px;">${escapeHtml(v.pos)}</div>
                        ${v.wordListExtra ? `<span class="pill primary" style="margin-top:4px;">Word List Extra</span>` : ""}
                      </td>
                      <td><span class="pill">${categoryLabel(v.category)}</span></td>
                      <td>
                        <div style="font-weight:600; color:var(--primary); font-size:13px; margin-bottom:3px;">${escapeHtml(v.plain)}</div>
                        <div>${escapeHtml(v.definition)}</div>
                        ${v.note ? `<div class="flashcard-note" style="margin-top:6px;">${escapeHtml(v.note)}</div>` : ""}
                      </td>
                      <td style="font-family:var(--font-serif); font-style:italic; font-size:14.5px;">"${escapeHtml(v.example)}"</td>
                      <td>
                        <button
                          type="button"
                          class="pill ${mastered ? "success" : weak ? "warn" : ""}"
                          style="cursor:pointer; border:none;"
                          data-action="toggle-mastered"
                          data-vocab-id="${v.id}"
                          title="Click to toggle mastered"
                        >${mastered ? "✓ Done" : weak ? "Review" : "Study"}</button>
                      </td>
                    </tr>
                  `;
                })
                .join("")}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <h2>Complete Lecturer Word List</h2>
          <p>All ${DATA.vocabulary.length} exam terms — academic vocabulary, phrasal verbs, academic verbs, and extra word-list items.</p>
        </div>
        <div class="segmented-tabs">
          <button class="seg-btn ${ui.flashView === "cards" ? "active" : ""}" data-action="set-flash-view" data-val="cards">Flashcards</button>
          <button class="seg-btn ${ui.flashView === "table" ? "active" : ""}" data-action="set-flash-view" data-val="table">Glossary Table</button>
        </div>
      </div>

      <div class="filter-bar">
        <input type="search" id="vocabSearchInput" class="search-input" placeholder="Search word, meaning, or example..." value="${escapeHtml(ui.flashSearch)}" />
        <div class="segmented-tabs">
          <button class="seg-btn ${ui.flashFilter === "all" ? "active" : ""}" data-action="set-flash-filter" data-val="all">All (${DATA.vocabulary.length})</button>
          <button class="seg-btn ${ui.flashFilter === "academic" ? "active" : ""}" data-action="set-flash-filter" data-val="academic">Academic</button>
          <button class="seg-btn ${ui.flashFilter === "phrasal" ? "active" : ""}" data-action="set-flash-filter" data-val="phrasal">Phrasal Verbs</button>
          <button class="seg-btn ${ui.flashFilter === "verbs" ? "active" : ""}" data-action="set-flash-filter" data-val="verbs">Task 3 Verbs</button>
          <button class="seg-btn ${ui.flashFilter === "extras" ? "active" : ""}" data-action="set-flash-filter" data-val="extras">Word List Extras (${DATA.vocabulary.filter((v) => v.wordListExtra).length})</button>
          <button class="seg-btn ${ui.flashFilter === "weak" ? "active" : ""}" data-action="set-flash-filter" data-val="weak">Needs Review (${saved.weakVocab.length})</button>
        </div>
      </div>

      ${bodyHtml}
    `;
  }

  // --------------------------------------------------------------------------
  // View 3: Task 1 (Part 1A: 3 Paragraph Variants | Part 1B: 4 Sentence Variants)
  // --------------------------------------------------------------------------
  function renderTask1View() {
    const is1A = ui.task1Sub === "1a";
    const family = is1A ? "task1A" : "task1B";
    const variantId = ui.activeVariants[family];
    const cfg = getVariantConfig(family, variantId);
    const session = getVariantSession(family, variantId);
    const sessionKey = session.sessionKey;

    let bodyHtml = "";
    if (is1A) {
      const proseHtml = cfg.segments
        .map((seg) => {
          if (seg.type === "text") return escapeHtml(seg.value);
          if (seg.type === "clue") return `<span class="clue-tag">${escapeHtml(seg.value)}</span>`;
          if (seg.type === "blank") return renderBlankControl(session, sessionKey, seg);
          return "";
        })
        .join("");

      bodyHtml = `
        ${renderVariantBar("task1A")}
        ${renderExerciseToolbar(session, sessionKey)}
        ${renderScoreBanner(session, sessionKey, cfg.label)}
        ${renderWordBank(session, sessionKey, "(Includes 1 extra distractor word)")}
        <div class="card">
          <div class="prose-block">${proseHtml}</div>
          <div class="action-footer">
            <button class="primary-btn" data-action="check-session" data-session="${sessionKey}" data-score-key="${sessionKey}">Check Answers</button>
            <button class="secondary-btn" data-action="set-task1-sub" data-val="1b">Switch to Part 1B (Sentences) →</button>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        ${renderVariantBar("task1B")}
        ${renderExerciseToolbar(session, sessionKey)}
        ${renderScoreBanner(session, sessionKey, cfg.label)}
        ${renderWordBank(session, sessionKey, "(Includes 1 extra distractor word)")}
        <div class="sentence-list">
          ${cfg.items
            .map((item, idx) => {
              const cls = session.checked
                ? session.results[item.id]
                  ? "is-correct"
                  : "is-incorrect"
                : "";
              return `
                <div class="sentence-item ${cls}">
                  <div class="sentence-num">${idx + 1}</div>
                  <div class="sentence-body">
                    ${escapeHtml(item.before)}${renderBlankControl(session, sessionKey, item)}${escapeHtml(item.after)}
                    ${
                      session.checked
                        ? `<div class="sentence-explanation"><strong>Why:</strong> ${escapeHtml(item.explanation)}</div>`
                        : ""
                    }
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
        <div class="action-footer">
          <button class="primary-btn" data-action="check-session" data-session="${sessionKey}" data-score-key="${sessionKey}">Check Answers</button>
          <button class="secondary-btn" data-nav="task2">Go to Task 2: Phrasal Verbs →</button>
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <h2>Task 1 — Academic Register</h2>
          <p>${escapeHtml(cfg.instruction)}</p>
        </div>
        <div class="segmented-tabs">
          <button class="seg-btn ${is1A ? "active" : ""}" data-action="set-task1-sub" data-val="1a">1A: Paragraphs (3 Variants)</button>
          <button class="seg-btn ${!is1A ? "active" : ""}" data-action="set-task1-sub" data-val="1b">1B: Sentences (4 Sets)</button>
        </div>
      </div>
      ${bodyHtml}
    `;
  }

  // --------------------------------------------------------------------------
  // View 4: Task 2 (Phrasal Verbs — 3 Variants)
  // --------------------------------------------------------------------------
  function renderTask2View() {
    const family = "task2";
    const variantId = ui.activeVariants[family];
    const cfg = getVariantConfig(family, variantId);
    const session = getVariantSession(family, variantId);
    const sessionKey = session.sessionKey;

    return `
      <div class="page-header">
        <div>
          <h2>Task 2 — Phrasal Verbs</h2>
          <p>${escapeHtml(cfg.instruction)}</p>
        </div>
      </div>
      ${renderVariantBar("task2")}
      ${renderExerciseToolbar(session, sessionKey)}
      ${renderScoreBanner(session, sessionKey, cfg.label)}
      ${renderWordBank(session, sessionKey)}
      <div class="sentence-list">
        ${cfg.items
          .map((item, idx) => {
            const cls = session.checked
              ? session.results[item.id]
                ? "is-correct"
                : "is-incorrect"
              : "";
            return `
              <div class="sentence-item ${cls}">
                <div class="sentence-num">${idx + 1}</div>
                <div class="sentence-body">
                  ${escapeHtml(item.before)}${renderBlankControl(session, sessionKey, item)}${escapeHtml(item.after)}
                  ${
                    session.checked
                      ? `<div class="sentence-explanation"><strong>Meaning:</strong> ${escapeHtml(item.explanation)}</div>`
                      : ""
                  }
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
      <div class="action-footer">
        <button class="primary-btn" data-action="check-session" data-session="${sessionKey}" data-score-key="${sessionKey}">Check Answers</button>
        <button class="secondary-btn" data-nav="task3">Next: Task 3 Definitions →</button>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // View 5: Task 3 (Academic Verbs Definitions & Scenarios — 3 Variants)
  // --------------------------------------------------------------------------
  function renderTask3View() {
    const family = "task3";
    const variantId = ui.activeVariants[family];
    const cfg = getVariantConfig(family, variantId);
    const session = getVariantSession(family, variantId);
    const sessionKey = session.sessionKey;
    const itemsById = Object.fromEntries(cfg.items.map((it) => [it.id, it]));
    const orderedItems = session.itemOrder.map((id) => itemsById[id]);

    return `
      <div class="page-header">
        <div>
          <h2>Task 3 — Academic Verbs &amp; Definitions</h2>
          <p>${escapeHtml(cfg.instruction)}</p>
        </div>
      </div>
      ${renderVariantBar("task3")}
      ${renderExerciseToolbar(session, sessionKey)}
      ${renderScoreBanner(session, sessionKey, cfg.label)}
      ${renderWordBank(session, sessionKey)}
      <div class="sentence-list">
        ${orderedItems
          .map((item, idx) => {
            const cls = session.checked
              ? session.results[item.id]
                ? "is-correct"
                : "is-incorrect"
              : "";
            return `
              <div class="def-card ${cls}">
                <div class="def-header">
                  <span class="sentence-num">${idx + 1}</span>
                  ${renderBlankControl(session, sessionKey, item)}
                </div>
                <div class="def-text">${escapeHtml(item.definition)}</div>
              </div>
            `;
          })
          .join("")}
      </div>
      <div class="action-footer">
        <button class="primary-btn" data-action="check-session" data-session="${sessionKey}" data-score-key="${sessionKey}">Check Answers</button>
        <button class="secondary-btn" data-nav="task4">Next: Task 4 Reading Cloze →</button>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // View 6: Task 4 (Active Vocabulary Reading Cloze — 3 Essays)
  // --------------------------------------------------------------------------
  function renderTask4View() {
    const family = "task4";
    const variantId = ui.activeVariants[family];
    const cfg = getVariantConfig(family, variantId);
    const session = getVariantSession(family, variantId);
    const sessionKey = session.sessionKey;

    const paragraphsHtml = cfg.paragraphs
      .map(
        (para) =>
          `<p>${para
            .map((seg) => {
              if (seg.type === "text") return escapeHtml(seg.value);
              if (seg.type === "blank") {
                return `<span class="blank-num">${seg.num}.</span>${renderBlankControl(
                  session,
                  sessionKey,
                  seg
                )}`;
              }
              return "";
            })
            .join("")}</p>`
      )
      .join("");

    const baseVerbRef =
      session.mode === "type"
        ? `
          <div class="word-bank-wrap">
            <div class="word-bank-head">
              <span><strong>Base Verbs Reference (from Task 3)</strong> — Conjugate into past tense, gerund, 3rd-person, or infinitive as needed.</span>
            </div>
            <div class="word-bank">
              ${cfg.baseVerbs
                .map((v) => `<span class="pill primary">${escapeHtml(v)}</span>`)
                .join("")}
            </div>
          </div>
        `
        : "";

    return `
      <div class="page-header">
        <div>
          <h2>Task 4 — Active Vocabulary Reading Cloze</h2>
          <p>${escapeHtml(cfg.instruction)}</p>
        </div>
      </div>
      ${renderVariantBar("task4")}
      ${renderExerciseToolbar(session, sessionKey)}
      ${renderScoreBanner(session, sessionKey, cfg.label)}
      ${renderWordBank(session, sessionKey, "(Exact grammatical forms — duplicate words have separate chips)")}
      ${baseVerbRef}
      <div class="card">
        <div class="prose-block">${paragraphsHtml}</div>
        <div class="action-footer">
          <button class="primary-btn" data-action="check-session" data-session="${sessionKey}" data-score-key="${sessionKey}">Check Answers</button>
          <button class="secondary-btn" data-nav="mock-exam">Take Full Timed Mock Exam →</button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // View 7: Rapid MCQ Blitz (Confusable Pairs & Subtle Usage)
  // --------------------------------------------------------------------------
  function startBlitz(roundSize) {
    const pool = shuffle(VARIANTS.blitzQuestions).slice(0, roundSize).map((q) => ({
      ...q,
      shuffledOptions: shuffle(q.options)
    }));
    ui.blitz = {
      active: true,
      roundSize,
      questions: pool,
      index: 0,
      selected: null,
      score: 0,
      finished: false
    };
    render();
  }

  function answerBlitz(choice) {
    const b = ui.blitz;
    if (!b.active || b.finished || b.selected !== null) return;
    const q = b.questions[b.index];
    b.selected = choice;
    if (choice === q.answer) {
      b.score++;
    } else if (q.vocabId) {
      addWeakVocab(q.vocabId);
      persist();
    }
    render();
  }

  function nextBlitz() {
    const b = ui.blitz;
    if (!b.active || b.selected === null) return;
    if (b.index + 1 >= b.questions.length) {
      b.finished = true;
      recordBestScore("blitz", b.score, b.questions.length);
    } else {
      b.index++;
      b.selected = null;
    }
    render();
  }

  function renderBlitzView() {
    const b = ui.blitz;
    const best = saved.bestScores.blitz;

    if (!b.active) {
      return `
        <div class="page-header">
          <div>
            <h2>⚡ Rapid MCQ Blitz</h2>
            <p>Fast multiple-choice drills targeting the trickiest exam traps: <em>deduce vs. infer</em>, <em>overlap vs. complement</em>, <em>whereby vs. thereby</em>, <em>comprise vs. subsume</em>, phrasal verb particles, and all Word-List Extras.</p>
          </div>
        </div>
        <div class="card blitz-stage">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <h3 style="font-size:22px;">Choose Round Length</h3>
            ${best ? `<span class="pill success">Best: ${best.score}/${best.total} (${best.pct}%)</span>` : ""}
          </div>
          <p class="muted" style="margin-bottom:20px;">Questions and answer choices are reshuffled every round. Missed words automatically join your Weak Words Drill.</p>
          <div class="toolbar-group">
            <button class="primary-btn" style="padding:11px 20px;" data-action="blitz-start" data-val="10">Quick 10-Question Round</button>
            <button class="secondary-btn" style="padding:11px 20px;" data-action="blitz-start" data-val="24">Full 24-Question Gauntlet</button>
          </div>
        </div>
      `;
    }

    if (b.finished) {
      const pct = Math.round((b.score / b.questions.length) * 100);
      const tone = pct >= 85 ? "good" : pct >= 60 ? "mid" : "low";
      return `
        <div class="page-header">
          <div>
            <h2>⚡ Rapid MCQ Blitz — Complete</h2>
            <p>Instant diagnostic across confusable pairs and academic usage.</p>
          </div>
        </div>
        <div class="blitz-stage">
          <div class="score-banner ${tone}">
            <div>
              <h3 style="font-size:26px; margin-bottom:4px;">${b.score} / ${b.questions.length} (${pct}%)</h3>
              <div style="font-weight:600;">${getGradeBand(pct)}</div>
            </div>
            <div class="toolbar-group">
              <button class="primary-btn" data-action="blitz-start" data-val="${b.roundSize}">New Shuffled Round</button>
              <button class="secondary-btn" data-nav="mistakes">Review Weak Words</button>
            </div>
          </div>
        </div>
      `;
    }

    const q = b.questions[b.index];
    const letters = ["A", "B", "C", "D"];
    const answered = b.selected !== null;
    const isRight = answered && b.selected === q.answer;
    const pctDone = Math.round(((b.index + (answered ? 1 : 0)) / b.questions.length) * 100);

    return `
      <div class="page-header">
        <div>
          <h2>⚡ Rapid MCQ Blitz</h2>
          <p>Question ${b.index + 1} of ${b.questions.length} · Score so far: <strong>${b.score}</strong></p>
        </div>
        <button class="ghost-btn" data-action="blitz-exit">End Round</button>
      </div>

      <div class="blitz-stage">
        <div class="progress-track" style="margin-bottom:18px; margin-top:0;">
          <div class="progress-fill" style="width:${pctDone}%"></div>
        </div>

        <div class="card">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <span class="pill primary">${escapeHtml(q.tag)}</span>
            <span class="muted" style="font-size:12.5px;">Keys <kbd>1</kbd>–<kbd>4</kbd> to answer · <kbd>Enter</kbd> next</span>
          </div>

          <div class="blitz-prompt">${escapeHtml(q.prompt)}</div>

          <div class="blitz-options">
            ${q.shuffledOptions
              .map((opt, idx) => {
                let cls = "";
                if (answered) {
                  if (opt === q.answer) cls = "correct";
                  else if (opt === b.selected) cls = "incorrect";
                }
                return `<button
                  type="button"
                  class="blitz-option ${cls}"
                  data-action="blitz-answer"
                  data-val="${escapeHtml(opt)}"
                  ${answered ? "disabled" : ""}
                >
                  <span class="blitz-letter">${letters[idx]}</span>
                  <span>${escapeHtml(opt)}</span>
                </button>`;
              })
              .join("")}
          </div>

          ${
            answered
              ? `
                <div class="blitz-feedback ${isRight ? "good" : "bad"}">
                  <strong>${isRight ? "✓ Correct!" : `✗ Not quite — correct answer: "${escapeHtml(q.answer)}"`}</strong>
                  <div style="margin-top:4px;">${escapeHtml(q.why)}</div>
                </div>
                <div class="action-footer">
                  <button class="primary-btn" data-action="blitz-next">
                    ${b.index + 1 >= b.questions.length ? "See Final Score →" : "Next Question →"}
                  </button>
                </div>
              `
              : ""
          }
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // View 8: Full Timed Mock Exam (3 Complete Exam Forms)
  // --------------------------------------------------------------------------
  function startMockExam() {
    stopMockTimer();
    const form = EXAM_FORMS[ui.mockExam.formId];
    const mode = ui.mockExam.mode;
    const sections = {};

    Object.entries(form.map).forEach(([secKey, ref]) => {
      sections[secKey] = createVariantSession(ref.family, ref.variantId, {
        sessionKey: secKey,
        mode
      });
    });

    ui.mockExam.sections = sections;
    ui.mockExam.status = "running";
    ui.mockExam.results = null;
    ui.mockExam.secondsLeft = ui.mockExam.durationMin * 60;

    if (ui.mockExam.durationMin > 0) {
      ui.mockExam.timerId = setInterval(() => {
        ui.mockExam.secondsLeft--;
        const timerEl = document.getElementById("examTimerVal");
        if (timerEl) {
          timerEl.textContent = formatTime(Math.max(0, ui.mockExam.secondsLeft));
          timerEl.classList.toggle("urgent", ui.mockExam.secondsLeft <= 180);
        }
        if (ui.mockExam.secondsLeft <= 0) {
          submitMockExam(true);
        }
      }, 1000);
    }
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stopMockTimer() {
    if (ui.mockExam.timerId) {
      clearInterval(ui.mockExam.timerId);
      ui.mockExam.timerId = null;
    }
  }

  function countMockAnswered() {
    if (!ui.mockExam.sections) return { answered: 0, total: 69 };
    let answered = 0;
    let total = 0;
    Object.values(ui.mockExam.sections).forEach((s) => {
      total += s.total;
      s.blanks.forEach((b) => {
        const val = s.mode === "dnd" ? s.dndValues[b.id]?.text : s.typeValues[b.id];
        if (val && String(val).trim()) answered++;
      });
    });
    return { answered, total };
  }

  function submitMockExam(timedOut = false) {
    stopMockTimer();
    const secs = ui.mockExam.sections;
    if (!secs) return;
    const breakdown = {};
    let totalScore = 0;
    let totalPossible = 0;

    Object.entries(secs).forEach(([k, s]) => {
      const r = checkSession(s, null, true);
      breakdown[k] = r;
      totalScore += r.score;
      totalPossible += r.total;
    });

    ui.mockExam.status = "submitted";
    ui.mockExam.results = {
      score: totalScore,
      total: totalPossible,
      pct: Math.round((totalScore / totalPossible) * 100),
      breakdown,
      timedOut
    };
    recordBestScore(`mockExam:${ui.mockExam.formId}`, totalScore, totalPossible);
    showToast(timedOut ? "Time's up! Exam graded." : `Exam graded: ${totalScore}/${totalPossible}`);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderMockExamView() {
    const me = ui.mockExam;

    if (me.status === "setup") {
      const form = EXAM_FORMS[me.formId];
      return `
        <div class="page-header">
          <div>
            <h2>Full Timed Mock Exam</h2>
            <p>Choose between 3 complete exam forms — your original prep test or two brand-new unseen exams using the exact same vocabulary.</p>
          </div>
        </div>

        <div class="card">
          <h3 style="font-size:21px; margin-bottom:14px;">1. Select Exam Form</h3>
          <div class="grid-3" style="margin-bottom:22px;">
            ${Object.entries(EXAM_FORMS)
              .map(([fId, f]) => {
                const best = saved.bestScores[`mockExam:${fId}`];
                const active = me.formId === fId;
                return `
                  <div class="task-launch-card" style="${active ? "border-color:var(--primary); background:var(--primary-soft);" : ""}" data-action="exam-set-form" data-val="${fId}">
                    <div class="task-launch-top">
                      <span class="pill ${active ? "primary" : ""}">${active ? "Selected" : fId.replace(/^form/, "Form ")}</span>
                      ${best ? `<span class="pill success">${best.pct}%</span>` : ""}
                    </div>
                    <h4 style="font-size:17px;">${escapeHtml(f.label)}</h4>
                    <p class="muted" style="font-size:13px;">${escapeHtml(f.desc)}</p>
                  </div>
                `;
              })
              .join("")}
          </div>

          <h3 style="font-size:21px; margin-bottom:14px;">2. Timer &amp; Difficulty</h3>
          <div class="grid-2" style="margin-bottom:22px;">
            <div>
              <div class="stat-label" style="margin-bottom:8px;">Timer Duration</div>
              <div class="segmented-tabs">
                ${[0, 25, 35, 45]
                  .map(
                    (m) =>
                      `<button class="seg-btn ${me.durationMin === m ? "active" : ""}" data-action="exam-set-time" data-val="${m}">${
                        m === 0 ? "Untimed" : `${m} min`
                      }</button>`
                  )
                  .join("")}
              </div>
            </div>
            <div>
              <div class="stat-label" style="margin-bottom:8px;">Answer Format</div>
              <div class="segmented-tabs">
                <button class="seg-btn ${me.mode === "dnd" ? "active" : ""}" data-action="exam-set-mode" data-val="dnd">Drag &amp; Drop (Standard)</button>
                <button class="seg-btn ${me.mode === "type" ? "active" : ""}" data-action="exam-set-mode" data-val="type">Type Mode (Hard)</button>
              </div>
            </div>
          </div>

          <button class="primary-btn" style="padding:12px 24px; font-size:15px;" data-action="exam-start">Begin ${escapeHtml(form.label)} →</button>
        </div>
      `;
    }

    const secs = me.sections;
    const form = EXAM_FORMS[me.formId];
    const progress = countMockAnswered();
    const res = me.results;

    const cfg1a = getVariantConfig("task1A", secs.exam1a.variantId);
    const cfg1b = getVariantConfig("task1B", secs.exam1b.variantId);
    const cfg2 = getVariantConfig("task2", secs.exam2.variantId);
    const cfg3 = getVariantConfig("task3", secs.exam3.variantId);
    const cfg4 = getVariantConfig("task4", secs.exam4.variantId);

    let topBarHtml = "";
    if (me.status === "running") {
      topBarHtml = `
        <div class="exam-sticky-bar">
          <div style="display:flex; align-items:center; gap:16px;">
            <div>
              <div class="stat-label">${escapeHtml(form.label)}</div>
              <div class="timer-display ${me.durationMin > 0 && me.secondsLeft <= 180 ? "urgent" : ""}" id="examTimerVal">
                ${me.durationMin > 0 ? formatTime(me.secondsLeft) : "Untimed"}
              </div>
            </div>
            <div>
              <div class="stat-label">Answered</div>
              <div style="font-weight:700; font-size:16px;" id="examProgressVal">${progress.answered} / ${progress.total}</div>
            </div>
          </div>
          <div class="toolbar-group">
            <button class="ghost-btn" data-action="exam-abort">Exit</button>
            <button class="primary-btn" data-action="exam-submit">Submit &amp; Grade Exam</button>
          </div>
        </div>
      `;
    } else if (res) {
      const tone = res.pct >= 80 ? "good" : res.pct >= 60 ? "mid" : "low";
      topBarHtml = `
        <div class="score-banner ${tone}">
          <div>
            <h3 style="font-size:24px; margin-bottom:4px;">${escapeHtml(form.label)}: ${res.score} / ${res.total} (${res.pct}%)</h3>
            <div style="font-weight:600;">${getGradeBand(res.pct)}</div>
            <div class="muted" style="font-size:13px; margin-top:4px;">
              1A: ${res.breakdown.exam1a.score}/${res.breakdown.exam1a.total} ·
              1B: ${res.breakdown.exam1b.score}/${res.breakdown.exam1b.total} ·
              Task 2: ${res.breakdown.exam2.score}/${res.breakdown.exam2.total} ·
              Task 3: ${res.breakdown.exam3.score}/${res.breakdown.exam3.total} ·
              Task 4: ${res.breakdown.exam4.score}/${res.breakdown.exam4.total}
            </div>
          </div>
          <div class="toolbar-group">
            <button class="secondary-btn" data-nav="mistakes">Drill Weak Words</button>
            <button class="primary-btn" data-action="exam-reset">Try Another Form</button>
          </div>
        </div>
      `;
    }

    const prose1A = cfg1a.segments
      .map((seg) => {
        if (seg.type === "text") return escapeHtml(seg.value);
        if (seg.type === "clue") return `<span class="clue-tag">${escapeHtml(seg.value)}</span>`;
        if (seg.type === "blank") return renderBlankControl(secs.exam1a, "exam1a", seg);
        return "";
      })
      .join("");

    const items3ById = Object.fromEntries(cfg3.items.map((it) => [it.id, it]));
    const ordered3 = secs.exam3.itemOrder.map((id) => items3ById[id]);

    const prose4 = cfg4.paragraphs
      .map(
        (para) =>
          `<p>${para
            .map((seg) => {
              if (seg.type === "text") return escapeHtml(seg.value);
              if (seg.type === "blank") {
                return `<span class="blank-num">${seg.num}.</span>${renderBlankControl(
                  secs.exam4,
                  "exam4",
                  seg
                )}`;
              }
              return "";
            })
            .join("")}</p>`
      )
      .join("");

    return `
      ${topBarHtml}

      <section class="exam-section">
        <div class="exam-section-heading">
          <h3>Section 1A — ${escapeHtml(cfg1a.label)}</h3>
          <span class="pill">${secs.exam1a.total} points · 1 extra word</span>
        </div>
        ${renderWordBank(secs.exam1a, "exam1a")}
        <div class="card"><div class="prose-block">${prose1A}</div></div>
      </section>

      <section class="exam-section">
        <div class="exam-section-heading">
          <h3>Section 1B — ${escapeHtml(cfg1b.label)}</h3>
          <span class="pill">${secs.exam1b.total} points · 1 extra word</span>
        </div>
        ${renderWordBank(secs.exam1b, "exam1b")}
        <div class="sentence-list">
          ${cfg1b.items
            .map(
              (item, idx) => `
              <div class="sentence-item ${secs.exam1b.checked ? (secs.exam1b.results[item.id] ? "is-correct" : "is-incorrect") : ""}">
                <div class="sentence-num">${idx + 1}</div>
                <div class="sentence-body">${escapeHtml(item.before)}${renderBlankControl(secs.exam1b, "exam1b", item)}${escapeHtml(item.after)}</div>
              </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="exam-section">
        <div class="exam-section-heading">
          <h3>Section 2 — ${escapeHtml(cfg2.label)}</h3>
          <span class="pill">${secs.exam2.total} points</span>
        </div>
        ${renderWordBank(secs.exam2, "exam2")}
        <div class="sentence-list">
          ${cfg2.items
            .map(
              (item, idx) => `
              <div class="sentence-item ${secs.exam2.checked ? (secs.exam2.results[item.id] ? "is-correct" : "is-incorrect") : ""}">
                <div class="sentence-num">${idx + 1}</div>
                <div class="sentence-body">${escapeHtml(item.before)}${renderBlankControl(secs.exam2, "exam2", item)}${escapeHtml(item.after)}</div>
              </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="exam-section">
        <div class="exam-section-heading">
          <h3>Section 3 — ${escapeHtml(cfg3.label)}</h3>
          <span class="pill">${secs.exam3.total} points</span>
        </div>
        ${renderWordBank(secs.exam3, "exam3")}
        <div class="sentence-list">
          ${ordered3
            .map(
              (item, idx) => `
              <div class="def-card ${secs.exam3.checked ? (secs.exam3.results[item.id] ? "is-correct" : "is-incorrect") : ""}">
                <div class="def-header"><span class="sentence-num">${idx + 1}</span>${renderBlankControl(secs.exam3, "exam3", item)}</div>
                <div class="def-text">${escapeHtml(item.definition)}</div>
              </div>`
            )
            .join("")}
        </div>
      </section>

      <section class="exam-section">
        <div class="exam-section-heading">
          <h3>Section 4 — ${escapeHtml(cfg4.label)}</h3>
          <span class="pill">${secs.exam4.total} points</span>
        </div>
        ${renderWordBank(secs.exam4, "exam4")}
        <div class="card"><div class="prose-block">${prose4}</div></div>
      </section>

      ${
        me.status === "running"
          ? `<div class="action-footer">
               <button class="primary-btn" style="padding:12px 24px;" data-action="exam-submit">Submit &amp; Grade Entire Exam</button>
             </div>`
          : ""
      }
    `;
  }

  // --------------------------------------------------------------------------
  // View 9: Weak Words Drill
  // --------------------------------------------------------------------------
  function renderMistakesView() {
    const weakItems = saved.weakVocab.map(getVocabById).filter(Boolean);

    if (weakItems.length === 0) {
      return `
        <div class="page-header">
          <div>
            <h2>Weak Words Drill</h2>
            <p>Words you miss in any variant, Blitz round, or mock exam appear here automatically for focused review.</p>
          </div>
        </div>
        <div class="card" style="text-align:center; padding:48px 24px;">
          <h3 style="font-size:24px; margin-bottom:8px;">No Weak Words Yet</h3>
          <p class="muted" style="max-width:460px; margin:0 auto 20px;">Great work! Try a fresh exercise variant or Rapid MCQ Blitz — anything you miss will automatically collect here.</p>
          <div class="toolbar-group" style="justify-content:center;">
            <button class="primary-btn" data-nav="blitz">⚡ Rapid MCQ Blitz</button>
            <button class="secondary-btn" data-nav="task1">Practice Task 1</button>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-header">
        <div>
          <h2>Weak Words Drill (${weakItems.length})</h2>
          <p>Review the definitions, exam notes, and examples for words you missed, then mark each as mastered once it sticks.</p>
        </div>
        <div class="toolbar-group">
          <button class="primary-btn" data-action="study-weak-cards">Practice as Flashcards →</button>
        </div>
      </div>

      <div class="sentence-list">
        ${weakItems
          .map(
            (v) => `
            <div class="card" style="margin-top:0;">
              <div style="display:flex; flex-wrap:wrap; justify-content:space-between; align-items:flex-start; gap:12px;">
                <div>
                  <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                    <h3 style="font-size:21px;">${escapeHtml(v.term)}</h3>
                    <span class="pill">${escapeHtml(v.pos)}</span>
                  </div>
                  <div style="color:var(--primary); font-weight:600; font-size:13.5px; margin-bottom:4px;">${escapeHtml(v.plain)}</div>
                  <p style="margin-bottom:10px;">${escapeHtml(v.definition)}</p>
                  <div class="flashcard-example">"${escapeHtml(v.example)}"</div>
                  ${v.note ? `<div class="flashcard-note"><strong>Exam Note:</strong> ${escapeHtml(v.note)}</div>` : ""}
                </div>
                <button class="primary-btn" style="background:var(--success);" data-action="clear-weak" data-vocab-id="${v.id}">Mark Mastered ✓</button>
              </div>
            </div>
          `
          )
          .join("")}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // Session Resolver
  // --------------------------------------------------------------------------
  function resolveSession(key) {
    if (key.startsWith("exam") && ui.mockExam.sections && ui.mockExam.sections[key]) {
      return ui.mockExam.sections[key];
    }
    if (ui.sessions[key]) return ui.sessions[key];
    const [family, variantId] = key.split(":");
    return getVariantSession(family, variantId);
  }

  // --------------------------------------------------------------------------
  // Main Render & Chrome Update
  // --------------------------------------------------------------------------
  const VIEW_TITLES = {
    dashboard: "Study Dashboard",
    flashcards: "Word List & Flashcards",
    task1: "Task 1 — Academic Register",
    task2: "Task 2 — Phrasal Verbs",
    task3: "Task 3 — Academic Verbs Definitions",
    task4: "Task 4 — Reading Cloze",
    blitz: "Rapid MCQ Blitz",
    "mock-exam": "Full Timed Mock Exam",
    mistakes: "Weak Words Drill"
  };

  function updateGlobalChrome() {
    document.documentElement.setAttribute("data-theme", saved.theme);
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");
    if (themeIcon && themeLabel) {
      themeIcon.textContent = saved.theme === "dark" ? "☀" : "☾";
      themeLabel.textContent = saved.theme === "dark" ? "Light" : "Dark";
    }

    document.getElementById("navVocabCount").textContent = DATA.vocabulary.length;
    document.getElementById("navWeakCount").textContent = saved.weakVocab.length;
    document.getElementById("readinessText").textContent = `${computeReadiness()}% Ready`;

    const setStatus = (elId, family) => {
      const el = document.getElementById(elId);
      if (!el) return;
      const best = bestPctForFamily(family);
      el.textContent = best !== null ? `${best}%` : "";
    };
    setStatus("status-task1", "task1B");
    setStatus("status-task2", "task2");
    setStatus("status-task3", "task3");
    setStatus("status-task4", "task4");

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.view === ui.view);
    });
    document.getElementById("topbarTitle").textContent = VIEW_TITLES[ui.view] || "LexiconPrep";
  }

  function render() {
    updateGlobalChrome();
    const main = document.getElementById("mainContent");
    if (ui.view === "dashboard") main.innerHTML = renderDashboard();
    else if (ui.view === "flashcards") main.innerHTML = renderFlashcardsView();
    else if (ui.view === "task1") main.innerHTML = renderTask1View();
    else if (ui.view === "task2") main.innerHTML = renderTask2View();
    else if (ui.view === "task3") main.innerHTML = renderTask3View();
    else if (ui.view === "task4") main.innerHTML = renderTask4View();
    else if (ui.view === "blitz") main.innerHTML = renderBlitzView();
    else if (ui.view === "mock-exam") main.innerHTML = renderMockExamView();
    else if (ui.view === "mistakes") main.innerHTML = renderMistakesView();
  }

  function navigate(view) {
    ui.view = view;
    closeMobileSidebar();
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // --------------------------------------------------------------------------
  // Confusables Modal & Mobile Sidebar
  // --------------------------------------------------------------------------
  function renderConfusablesModal() {
    const body = document.getElementById("confusablesBody");
    body.innerHTML = DATA.confusables
      .map(
        (c) => `
        <div class="confusable-card">
          <h3 style="font-size:18px; margin-bottom:3px;">${escapeHtml(c.pair)}</h3>
          <p class="muted" style="font-size:13.5px;">${escapeHtml(c.summary)}</p>
          <div class="confusable-grid">
            <div class="confusable-side">
              <strong>${escapeHtml(c.left.term)}</strong>
              <span>${escapeHtml(c.left.detail)}</span>
            </div>
            <div class="confusable-side">
              <strong>${escapeHtml(c.right.term)}</strong>
              <span>${escapeHtml(c.right.detail)}</span>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  function openMobileSidebar() {
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("sidebarBackdrop").classList.add("open");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  // --------------------------------------------------------------------------
  // Global Event Delegation
  // --------------------------------------------------------------------------
  document.addEventListener("click", (e) => {
    const navBtn = e.target.closest("[data-view]");
    if (navBtn) {
      navigate(navBtn.dataset.view);
      return;
    }

    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      navigate(navTrigger.dataset.nav);
      return;
    }

    const scene = e.target.closest("#flashcardScene");
    if (scene) {
      ui.flashFlipped = !ui.flashFlipped;
      render();
      return;
    }

    const chipEl = e.target.closest(".word-chip");
    if (chipEl && !chipEl.disabled) {
      const session = resolveSession(chipEl.dataset.session);
      const chipId = chipEl.dataset.chipId;
      session.selectedChipId = session.selectedChipId === chipId ? null : chipId;
      render();
      return;
    }

    const blankEl = e.target.closest(".drop-blank");
    if (blankEl) {
      const session = resolveSession(blankEl.dataset.session);
      if (session.checked) return;
      const blankId = blankEl.dataset.blankId;
      if (session.selectedChipId) {
        placeChipInBlank(session, session.selectedChipId, blankId);
        render();
      } else if (session.dndValues[blankId]) {
        clearBlank(session, blankId);
        render();
      } else {
        showToast("Tip: Click a word in the Word Bank first, or drag it here.");
      }
      return;
    }

    const actBtn = e.target.closest("[data-action]");
    if (!actBtn) return;
    const action = actBtn.dataset.action;

    if (action === "select-variant") {
      ui.activeVariants[actBtn.dataset.family] = actBtn.dataset.variant;
      render();
      return;
    }

    if (action === "set-task1-sub") {
      ui.task1Sub = actBtn.dataset.val;
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (action === "set-flash-view") {
      ui.flashView = actBtn.dataset.val;
      render();
      return;
    }

    if (action === "set-flash-filter") {
      ui.flashFilter = actBtn.dataset.val;
      ui.flashIndex = 0;
      ui.flashFlipped = false;
      render();
      return;
    }

    if (action === "fc-prev" || action === "fc-next") {
      const len = getFilteredVocab().length;
      if (len === 0) return;
      ui.flashIndex =
        action === "fc-next" ? (ui.flashIndex + 1) % len : (ui.flashIndex - 1 + len) % len;
      ui.flashFlipped = false;
      render();
      return;
    }

    if (action === "fc-master" || action === "fc-weak") {
      const list = getFilteredVocab();
      const card = list[ui.flashIndex];
      if (!card) return;
      if (action === "fc-master") {
        markMastered(card.id);
        showToast(`Marked "${card.term}" as mastered`);
      } else {
        addWeakVocab(card.id);
        persist();
        showToast(`Added "${card.term}" to Weak Words`);
      }
      const nextList = getFilteredVocab();
      ui.flashIndex = nextList.length ? (ui.flashIndex + 1) % nextList.length : 0;
      ui.flashFlipped = false;
      render();
      return;
    }

    if (action === "toggle-mastered") {
      const id = actBtn.dataset.vocabId;
      if (saved.masteredVocab.includes(id)) {
        saved.masteredVocab = saved.masteredVocab.filter((x) => x !== id);
        persist();
      } else {
        markMastered(id);
      }
      render();
      return;
    }

    if (action === "clear-weak") {
      markMastered(actBtn.dataset.vocabId);
      showToast("Moved word to Mastered!");
      render();
      return;
    }

    if (action === "study-weak-cards") {
      ui.flashView = "cards";
      ui.flashFilter = "weak";
      ui.flashIndex = 0;
      ui.flashFlipped = false;
      navigate("flashcards");
      return;
    }

    if (action === "set-mode") {
      const session = resolveSession(actBtn.dataset.session);
      session.mode = actBtn.dataset.mode;
      session.checked = false;
      session.results = {};
      session.selectedChipId = null;
      render();
      return;
    }

    if (action === "reset-session") {
      resetSessionByKey(actBtn.dataset.session);
      showToast("Reset & shuffled!");
      render();
      return;
    }

    if (action === "reveal-answers") {
      const session = resolveSession(actBtn.dataset.session);
      revealAnswers(session);
      render();
      return;
    }

    if (action === "check-session") {
      const session = resolveSession(actBtn.dataset.session);
      const r = checkSession(session, actBtn.dataset.scoreKey, true);
      showToast(`Score: ${r.score} / ${r.total}`);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    if (action === "retry-wrong") {
      const session = resolveSession(actBtn.dataset.session);
      retryWrongOnly(session);
      render();
      return;
    }

    // Blitz actions
    if (action === "blitz-start") {
      startBlitz(Number(actBtn.dataset.val));
      return;
    }
    if (action === "blitz-answer") {
      answerBlitz(actBtn.dataset.val);
      return;
    }
    if (action === "blitz-next") {
      nextBlitz();
      return;
    }
    if (action === "blitz-exit") {
      ui.blitz.active = false;
      render();
      return;
    }

    // Mock exam actions
    if (action === "exam-set-form") {
      ui.mockExam.formId = actBtn.dataset.val;
      render();
      return;
    }
    if (action === "exam-set-time") {
      ui.mockExam.durationMin = Number(actBtn.dataset.val);
      render();
      return;
    }
    if (action === "exam-set-mode") {
      ui.mockExam.mode = actBtn.dataset.val;
      render();
      return;
    }
    if (action === "exam-start") {
      startMockExam();
      return;
    }
    if (action === "exam-submit") {
      submitMockExam(false);
      return;
    }
    if (action === "exam-abort" || action === "exam-reset") {
      stopMockTimer();
      ui.mockExam.status = "setup";
      ui.mockExam.sections = null;
      ui.mockExam.results = null;
      render();
      return;
    }
  });

  // Live typing input handler
  document.addEventListener("input", (e) => {
    if (e.target.id === "vocabSearchInput") {
      ui.flashSearch = e.target.value;
      ui.flashIndex = 0;
      const pos = e.target.selectionStart;
      render();
      const fresh = document.getElementById("vocabSearchInput");
      if (fresh) {
        fresh.focus();
        fresh.setSelectionRange(pos, pos);
      }
      return;
    }

    if (e.target.classList.contains("type-blank")) {
      const session = resolveSession(e.target.dataset.session);
      session.typeValues[e.target.dataset.blankId] = e.target.value;
      if (ui.view === "mock-exam" && ui.mockExam.status === "running") {
        const progEl = document.getElementById("examProgressVal");
        if (progEl) {
          const p = countMockAnswered();
          progEl.textContent = `${p.answered} / ${p.total}`;
        }
      }
    }
  });

  // Native HTML5 Drag & Drop Support
  let dragPayload = null;

  document.addEventListener("dragstart", (e) => {
    const chipEl = e.target.closest(".word-chip");
    if (!chipEl || chipEl.disabled) return;
    dragPayload = {
      sessionKey: chipEl.dataset.session,
      chipId: chipEl.dataset.chipId
    };
    chipEl.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", chipEl.dataset.chipId);
  });

  document.addEventListener("dragend", () => {
    dragPayload = null;
    document.querySelectorAll(".word-chip.dragging").forEach((el) => el.classList.remove("dragging"));
    document.querySelectorAll(".drop-blank.drag-over").forEach((el) => el.classList.remove("drag-over"));
  });

  document.addEventListener("dragover", (e) => {
    const blankEl = e.target.closest(".drop-blank");
    if (!blankEl || !dragPayload) return;
    if (blankEl.dataset.session !== dragPayload.sessionKey) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    blankEl.classList.add("drag-over");
  });

  document.addEventListener("dragleave", (e) => {
    const blankEl = e.target.closest(".drop-blank");
    if (blankEl) blankEl.classList.remove("drag-over");
  });

  document.addEventListener("drop", (e) => {
    const blankEl = e.target.closest(".drop-blank");
    if (!blankEl || !dragPayload) return;
    e.preventDefault();
    blankEl.classList.remove("drag-over");
    if (blankEl.dataset.session !== dragPayload.sessionKey) return;
    const session = resolveSession(dragPayload.sessionKey);
    placeChipInBlank(session, dragPayload.chipId, blankEl.dataset.blankId);
    dragPayload = null;
    render();
  });

  // Keyboard shortcuts (Flashcards & Blitz)
  document.addEventListener("keydown", (e) => {
    const modal = document.getElementById("confusablesModal");
    if (e.key === "Escape" && !modal.hidden) {
      modal.hidden = true;
      return;
    }

    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName)) return;

    // Rapid Blitz keyboard controls
    if (ui.view === "blitz" && ui.blitz.active && !ui.blitz.finished) {
      const q = ui.blitz.questions[ui.blitz.index];
      if (["1", "2", "3", "4"].includes(e.key) && ui.blitz.selected === null) {
        const opt = q.shuffledOptions[Number(e.key) - 1];
        if (opt) answerBlitz(opt);
      } else if (e.key === "Enter" && ui.blitz.selected !== null) {
        nextBlitz();
      }
      return;
    }

    // Flashcards keyboard controls
    if (ui.view !== "flashcards" || ui.flashView !== "cards") return;
    const list = getFilteredVocab();
    if (list.length === 0) return;

    if (e.code === "Space") {
      e.preventDefault();
      ui.flashFlipped = !ui.flashFlipped;
      render();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      ui.flashIndex = (ui.flashIndex + 1) % list.length;
      ui.flashFlipped = false;
      render();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      ui.flashIndex = (ui.flashIndex - 1 + list.length) % list.length;
      ui.flashFlipped = false;
      render();
    } else if (e.key === "1") {
      const card = list[ui.flashIndex];
      if (card) {
        addWeakVocab(card.id);
        persist();
        showToast(`Added "${card.term}" to Weak Words`);
        const nextList = getFilteredVocab();
        ui.flashIndex = nextList.length ? (ui.flashIndex + 1) % nextList.length : 0;
        ui.flashFlipped = false;
        render();
      }
    } else if (e.key === "2") {
      const card = list[ui.flashIndex];
      if (card) {
        markMastered(card.id);
        showToast(`Marked "${card.term}" as mastered`);
        const nextList = getFilteredVocab();
        ui.flashIndex = nextList.length ? (ui.flashIndex + 1) % nextList.length : 0;
        ui.flashFlipped = false;
        render();
      }
    }
  });

  // Static Shell Controls
  document.getElementById("openSidebarBtn").addEventListener("click", openMobileSidebar);
  document.getElementById("closeSidebarBtn").addEventListener("click", closeMobileSidebar);
  document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);

  document.getElementById("themeToggleBtn").addEventListener("click", () => {
    saved.theme = saved.theme === "dark" ? "light" : "dark";
    persist();
  });

  document.getElementById("openConfusablesBtn").addEventListener("click", () => {
    renderConfusablesModal();
    document.getElementById("confusablesModal").hidden = false;
    closeMobileSidebar();
  });

  document.getElementById("closeConfusablesBtn").addEventListener("click", () => {
    document.getElementById("confusablesModal").hidden = true;
  });

  document.getElementById("confusablesModal").addEventListener("click", (e) => {
    if (e.target.id === "confusablesModal") {
      e.target.hidden = true;
    }
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (!confirm("Reset all saved mastery progress, weak words, and best scores?")) return;
    const keepTheme = saved.theme;
    saved = structuredClone(defaultSaved);
    saved.theme = keepTheme;
    ui.sessions = {};
    persist();
    showToast("Progress reset.");
    render();
  });

  // Initial Boot
  render();
})();
