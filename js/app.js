(function () {
  const cfg = window.EGE_CONFIG || {};
  const catalog = window.EGE_CATALOG || [];
  const allTasks = window.EGE_TASKS || {};

  const params = new URLSearchParams(window.location.search);
  const urlTask = parseInt(params.get('task'), 10);
  const urlMode = params.get('mode');

  const tg = window.Telegram && window.Telegram.WebApp ? window.Telegram.WebApp : null;
  if (tg) {
    try {
      tg.ready();
      tg.expand();
    } catch (_) {}
  }

  // Автоматическая светлая/тёмная тема (Telegram + система)
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
  }
  const initialTheme = (tg && tg.colorScheme)
    || (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(initialTheme);
  if (tg && tg.onEvent) {
    try {
      tg.onEvent('themeChanged', () => applyTheme(tg.colorScheme));
    } catch (_) {}
  }

  // Поддержка прямых ссылок Telegram Mini App: ?startapp=8_exam или ?startapp=8
  const startParam = (tg && tg.initDataUnsafe && tg.initDataUnsafe.start_param)
    || params.get('tgWebAppStartParam')
    || params.get('startapp')
    || '';
  const startMatch = startParam.match(/^(\d+)(?:_(exam|practice))?$/i);
  const startTask = startMatch ? parseInt(startMatch[1], 10) : NaN;
  const startMode = startMatch && startMatch[2] ? startMatch[2].toLowerCase() : null;

  const STORAGE_KEY = 'ege_trainer_state_v1';
  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (!parsed.flags) parsed.flags = {};
        return parsed;
      }
    } catch (_) {}
    return { answers: {}, submitted: {}, flags: {}, studentName: '' };
  }

  const hasCloudStorage = !!(tg && tg.CloudStorage && tg.isVersionAtLeast && tg.isVersionAtLeast('6.9'));

  function saveState() {
    const raw = JSON.stringify(state);
    try {
      localStorage.setItem(STORAGE_KEY, raw);
    } catch (_) {}
    if (hasCloudStorage) {
      try {
        tg.CloudStorage.setItem(STORAGE_KEY, raw);
      } catch (_) {}
    }
  }

  if (hasCloudStorage) {
    try {
      tg.CloudStorage.getItem(STORAGE_KEY, (err, cloudRaw) => {
        if (!err && cloudRaw) {
          try {
            const cloudState = JSON.parse(cloudRaw);
            const hasLocal = Object.keys(state.answers || {}).length > 0;
            if (!hasLocal && cloudState && cloudState.answers) {
              state = Object.assign({ flags: {} }, cloudState);
              if (studentInput && !studentInput.value && state.studentName) {
                studentInput.value = state.studentName;
              }
              renderAll();
            }
          } catch (_) {}
        }
      });
    } catch (_) {}
  }

  const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user : null;
  const tgDisplayName = tgUser
    ? [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ') + (tgUser.username ? ` (@${tgUser.username})` : '')
    : '';

  if (params.get('student')) {
    state.studentName = params.get('student');
  } else if (tgDisplayName && !state.studentName) {
    state.studentName = tgDisplayName;
  }

  const CHUNK_SIZE = 10;
  let currentTaskNum = (urlTask >= 1 && urlTask <= 12)
    ? urlTask
    : ((startTask >= 1 && startTask <= 12) ? startTask : (cfg.defaultTask || 1));
  let currentMode = (urlMode === 'exam' || urlMode === 'practice')
    ? urlMode
    : (startMode || cfg.defaultMode || 'exam');
  let currentTopic = 'all';
  let currentChunk = 0;
  let viewMode = 'list'; // 'list' (по 10) | 'focus' (по 1)
  let focusIndex = 0;
  let onlyErrors = false;
  let mapFilter = 'all';
  let taskStartedAt = Date.now();

  // DOM refs
  const taskSwitcherEl = document.getElementById('taskSwitcher');
  const taskTitleEl = document.getElementById('taskTitle');
  const taskDescEl = document.getElementById('taskDesc');
  const scoreEl = document.getElementById('score');
  const totalCountEl = document.getElementById('totalCount');
  const progressTrackEl = document.getElementById('progressTrack');
  const chunkRailEl = document.getElementById('chunkRail');
  const filtersEl = document.getElementById('filters');
  const tasksEl = document.getElementById('tasks');
  const studentInput = document.getElementById('studentNameInput');
  const modeToggleBtn = document.getElementById('modeToggleBtn');
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const viewModeBtn = document.getElementById('viewModeBtn');
  const openMapBtn = document.getElementById('openMapBtn');
  const checkAllBtn = document.getElementById('checkAllBtn');
  const finishBtn = document.getElementById('finishBtn');
  const resetBtn = document.getElementById('resetTaskBtn');
  const focusNavEl = document.getElementById('focusNav');
  const prevTaskBtn = document.getElementById('prevTaskBtn');
  const nextTaskBtn = document.getElementById('nextTaskBtn');
  const focusCounterEl = document.getElementById('focusCounter');
  const reportBox = document.getElementById('reportBox');
  const reportSummary = document.getElementById('reportSummary');
  const reportDetails = document.getElementById('reportDetails');
  const onlyErrorsBtn = document.getElementById('onlyErrorsBtn');
  const copyReportBtn = document.getElementById('copyReportBtn');
  const sendTgBtn = document.getElementById('sendTgBtn');
  const webhookStatus = document.getElementById('webhookStatus');
  const mapModal = document.getElementById('mapModal');
  const closeMapBtn = document.getElementById('closeMapBtn');
  const mapFiltersEl = document.getElementById('mapFilters');
  const mapGridEl = document.getElementById('mapGrid');

  if (studentInput) {
    studentInput.value = state.studentName || '';
    if (tgDisplayName) {
      studentInput.readOnly = true;
      studentInput.title = 'Определено автоматически из Telegram';
    }
    studentInput.addEventListener('input', () => {
      state.studentName = studentInput.value.trim();
      saveState();
    });
  }

  function normalize(val) {
    return String(val || '')
      .trim()
      .toLowerCase()
      .replace(/\./g, ',')
      .replace(/−/g, '-')
      .replace(/\s+/g, '');
  }

  function getTaskItems(num) {
    return allTasks[num] || [];
  }

  function getTaskAnswers(num) {
    if (!state.answers[num]) state.answers[num] = {};
    return state.answers[num];
  }

  function getTaskFlags(num) {
    if (!state.flags[num]) state.flags[num] = {};
    return state.flags[num];
  }

  function isExamLocked(num) {
    return currentMode === 'exam' && !state.submitted[num];
  }

  function isAnswered(num, id) {
    return normalize(getTaskAnswers(num)[id]) !== '';
  }

  function isCorrect(num, item) {
    return normalize(getTaskAnswers(num)[item.id]) === normalize(item.answer);
  }

  function countCorrectForTask(num) {
    return getTaskItems(num).filter(item => isCorrect(num, item)).length;
  }

  function getFilteredItems() {
    const items = getTaskItems(currentTaskNum);
    let list = currentTopic === 'all' ? items : items.filter(t => (t.topic || 'main') === currentTopic);
    if (onlyErrors && !isExamLocked(currentTaskNum)) {
      list = list.filter(t => !isCorrect(currentTaskNum, t));
    }
    return list;
  }

  function renderTaskSwitcher() {
    if (!taskSwitcherEl) return;
    taskSwitcherEl.innerHTML = catalog.map(c => {
      const items = getTaskItems(c.num);
      const active = c.num === currentTaskNum;
      const doneCount = countCorrectForTask(c.num);
      const locked = isExamLocked(c.num);
      const answeredCount = items.filter(it => isAnswered(c.num, it.id)).length;
      const countText = locked
        ? `${answeredCount}/${items.length}`
        : `${doneCount}/${items.length}`;
      return `<button data-task="${c.num}" class="task-pill ${active ? 'active' : ''}">
        <span>${c.short}</span>
        <span class="pill-count">${countText}</span>
      </button>`;
    }).join('');

    taskSwitcherEl.querySelectorAll('.task-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const num = parseInt(btn.dataset.task, 10);
        if (num !== currentTaskNum) {
          currentTaskNum = num;
          currentTopic = 'all';
          currentChunk = 0;
          focusIndex = 0;
          onlyErrors = false;
          taskStartedAt = Date.now();
          if (reportBox) reportBox.classList.add('hidden');
          renderAll();
        }
      });
    });
  }

  function renderProgressTrack() {
    if (!progressTrackEl) return;
    const items = getTaskItems(currentTaskNum);
    if (items.length === 0) {
      progressTrackEl.innerHTML = '';
      return;
    }
    const locked = isExamLocked(currentTaskNum);
    const numChunks = Math.ceil(items.length / CHUNK_SIZE);
    let html = '';
    for (let i = 0; i < numChunks; i++) {
      const slice = items.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
      const filled = slice.filter(it => locked ? isAnswered(currentTaskNum, it.id) : isCorrect(currentTaskNum, it)).length;
      const pct = Math.round((filled / slice.length) * 100);
      html += `<div class="progress-seg"><div class="progress-seg-fill" style="width:${pct}%"></div></div>`;
    }
    progressTrackEl.innerHTML = html;
  }

  function renderHeader() {
    const meta = catalog.find(c => c.num === currentTaskNum) || { num: currentTaskNum, title: `Задание ${currentTaskNum}`, desc: '' };
    const items = getTaskItems(currentTaskNum);
    if (taskTitleEl) taskTitleEl.textContent = `ЕГЭ Профиль · Задание ${meta.num} (${meta.title})`;
    if (taskDescEl) taskDescEl.textContent = `${meta.desc}. Задач в разделе: ${items.length}.`;

    const locked = isExamLocked(currentTaskNum);
    if (totalCountEl) totalCountEl.textContent = items.length;
    if (scoreEl) scoreEl.textContent = locked ? '?' : countCorrectForTask(currentTaskNum);

    if (modeToggleBtn) {
      const canSwitchMode = cfg.allowModeSwitch === true || params.get('tutor') === '1';
      modeToggleBtn.classList.toggle('hidden', !canSwitchMode);
      modeToggleBtn.textContent = currentMode === 'exam' ? 'Режим: ДЗ' : 'Режим: Тренировка';
    }

    if (checkAllBtn) {
      checkAllBtn.classList.toggle('hidden', locked);
    }

    if (viewModeBtn) {
      viewModeBtn.textContent = viewMode === 'focus' ? 'Вид: По 1' : `Вид: По ${CHUNK_SIZE}`;
    }

    renderProgressTrack();
  }

  function renderChunkRail(filtered) {
    if (!chunkRailEl) return;
    if (viewMode === 'focus' || filtered.length <= CHUNK_SIZE) {
      chunkRailEl.innerHTML = '';
      return;
    }
    const numChunks = Math.ceil(filtered.length / CHUNK_SIZE);
    if (currentChunk >= numChunks) currentChunk = 0;

    const locked = isExamLocked(currentTaskNum);
    let html = '';
    for (let i = 0; i < numChunks; i++) {
      const start = i * CHUNK_SIZE + 1;
      const end = Math.min((i + 1) * CHUNK_SIZE, filtered.length);
      const slice = filtered.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE);
      const done = slice.filter(it => locked ? isAnswered(currentTaskNum, it.id) : isCorrect(currentTaskNum, it)).length;
      const allDone = done === slice.length && slice.length > 0;
      html += `<button data-chunk="${i}" class="chunk-btn ${i === currentChunk ? 'active' : ''} ${allDone ? 'done' : ''}">${start}–${end} · ${done}/${slice.length}</button>`;
    }
    chunkRailEl.innerHTML = html;

    chunkRailEl.querySelectorAll('.chunk-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentChunk = parseInt(btn.dataset.chunk, 10);
        renderTasks();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function renderFilters() {
    if (!filtersEl) return;
    const items = getTaskItems(currentTaskNum);
    const topicsMap = new Map();
    for (const t of items) {
      const key = t.topic || 'main';
      const label = t.topicLabel || 'Основное';
      if (!topicsMap.has(key)) topicsMap.set(key, { key, label, count: 0 });
      topicsMap.get(key).count++;
    }

    if (topicsMap.size <= 1) {
      filtersEl.innerHTML = '';
      return;
    }

    const pills = [
      { key: 'all', label: 'Все', count: items.length },
      ...Array.from(topicsMap.values())
    ];

    filtersEl.innerHTML = pills.map(p => {
      const active = p.key === currentTopic && !onlyErrors;
      return `<button data-topic="${p.key}" class="filter-pill ${active ? 'active' : ''}">${p.label} (${p.count})</button>`;
    }).join('');

    filtersEl.querySelectorAll('.filter-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTopic = btn.dataset.topic;
        onlyErrors = false;
        currentChunk = 0;
        focusIndex = 0;
        renderFilters();
        renderTasks();
      });
    });
  }

  function renderTasks() {
    const filtered = getFilteredItems();
    renderChunkRail(filtered);

    if (filtered.length === 0) {
      tasksEl.innerHTML = `<div class="task-card" style="color:var(--fg-muted);">В этом фильтре нет задач.</div>`;
      if (focusNavEl) focusNavEl.classList.add('hidden');
      return;
    }

    let visible;
    if (viewMode === 'focus') {
      if (focusIndex >= filtered.length) focusIndex = filtered.length - 1;
      if (focusIndex < 0) focusIndex = 0;
      visible = [filtered[focusIndex]];
      if (focusNavEl) {
        focusNavEl.classList.remove('hidden');
        focusCounterEl.textContent = `${focusIndex + 1} / ${filtered.length}`;
        prevTaskBtn.disabled = focusIndex === 0;
        nextTaskBtn.disabled = focusIndex === filtered.length - 1;
      }
    } else {
      if (focusNavEl) focusNavEl.classList.add('hidden');
      const numChunks = Math.ceil(filtered.length / CHUNK_SIZE);
      if (currentChunk >= numChunks) currentChunk = 0;
      visible = filtered.slice(currentChunk * CHUNK_SIZE, (currentChunk + 1) * CHUNK_SIZE);
    }

    const ans = getTaskAnswers(currentTaskNum);
    const flags = getTaskFlags(currentTaskNum);
    const locked = isExamLocked(currentTaskNum);

    tasksEl.innerHTML = visible.map(t => {
      const hasGraphic = typeof t.svg === 'function';
      const isFlagged = !!flags[t.id];
      return `
        <article class="task-card" data-id="${t.id}" data-answer="${t.answer}">
          <div class="task-layout">
            <div class="task-body">
              <div class="task-meta">
                <div class="task-badges">
                  <span class="badge-num">Задача ${t.id}</span>
                  ${t.topicLabel ? `<span class="badge-topic">${t.topicLabel}</span>` : ''}
                </div>
                <button class="flag-btn ${isFlagged ? 'flagged' : ''}" data-flag="${t.id}">${isFlagged ? '⚑ Вернуться' : '⚐ Отложить'}</button>
              </div>
              <p class="task-text">${t.text}</p>
              <div class="task-actions">
                <input type="text" value="${escapeHtml(ans[t.id] || '')}" placeholder="Ответ..." class="input-field ans-input" />
                ${locked ? '' : `
                  <button class="btn btn-soft btn-sm check-btn">Проверить</button>
                  <button class="btn btn-sm btn-ghost sol-btn">Решение</button>
                `}
                <span class="status-msg"></span>
              </div>
              ${locked ? '' : `
                <div class="sol-box hidden">
                  <strong>Решение:</strong> ${t.solution} <strong>Ответ: ${t.answer}.</strong>
                </div>
              `}
            </div>
            ${hasGraphic ? `<div class="task-graphic">${t.svg()}</div>` : ''}
          </div>
        </article>
      `;
    }).join('');

    attachTaskEvents();
  }

  function escapeHtml(str) {
    return String(str).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function checkCard(card, showStatus = true) {
    const id = card.dataset.id;
    const expected = normalize(card.dataset.answer);
    const input = card.querySelector('.ans-input');
    const status = card.querySelector('.status-msg');
    const ans = getTaskAnswers(currentTaskNum);
    ans[id] = input.value;
    saveState();

    const val = normalize(input.value);
    card.classList.remove('is-correct', 'is-wrong');
    if (!showStatus || !val) {
      if (status) status.textContent = '';
      return val === expected && val !== '';
    }
    if (val === expected) {
      status.textContent = '✓ Верно';
      status.style.color = 'var(--success)';
      card.classList.add('is-correct');
      return true;
    } else {
      status.textContent = '✗ Неверно';
      status.style.color = 'var(--error)';
      card.classList.add('is-wrong');
      return false;
    }
  }

  function attachTaskEvents() {
    const locked = isExamLocked(currentTaskNum);
    const ans = getTaskAnswers(currentTaskNum);
    const flags = getTaskFlags(currentTaskNum);

    document.querySelectorAll('.task-card').forEach(card => {
      const id = card.dataset.id;
      const input = card.querySelector('.ans-input');

      if (!locked && ans[id]) {
        checkCard(card, true);
      }

      input.addEventListener('input', () => {
        ans[id] = input.value;
        saveState();
        renderProgressTrack();
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !locked) {
          checkCard(card, true);
          renderHeader();
          renderTaskSwitcher();
          renderChunkRail(getFilteredItems());
        }
      });

      const flagBtn = card.querySelector('.flag-btn');
      if (flagBtn) {
        flagBtn.addEventListener('click', () => {
          flags[id] = !flags[id];
          if (!flags[id]) delete flags[id];
          saveState();
          flagBtn.classList.toggle('flagged', !!flags[id]);
          flagBtn.textContent = flags[id] ? '⚑ Вернуться' : '⚐ Отложить';
        });
      }

      const checkBtn = card.querySelector('.check-btn');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          checkCard(card, true);
          renderHeader();
          renderTaskSwitcher();
          renderChunkRail(getFilteredItems());
        });
      }

      const solBtn = card.querySelector('.sol-btn');
      if (solBtn) {
        solBtn.addEventListener('click', () => {
          card.querySelector('.sol-box').classList.toggle('hidden');
        });
      }
    });
  }

  // Карта задач (1..100)
  function renderMapModal() {
    if (!mapGridEl || !mapFiltersEl) return;
    const items = getTaskItems(currentTaskNum);
    const flags = getTaskFlags(currentTaskNum);
    const locked = isExamLocked(currentTaskNum);

    const filterDefs = [
      { key: 'all', label: 'Все' },
      { key: 'blank', label: 'Нерешённые' },
      { key: 'flagged', label: 'С флажком' }
    ];
    if (!locked) {
      filterDefs.push({ key: 'wrong', label: 'Ошибки' });
    }

    mapFiltersEl.innerHTML = filterDefs.map(f =>
      `<button data-mf="${f.key}" class="filter-pill ${mapFilter === f.key ? 'active' : ''}">${f.label}</button>`
    ).join('');

    mapFiltersEl.querySelectorAll('[data-mf]').forEach(btn => {
      btn.addEventListener('click', () => {
        mapFilter = btn.dataset.mf;
        renderMapModal();
      });
    });

    const filteredForJump = getFilteredItems();
    const currentId = viewMode === 'focus' && filteredForJump[focusIndex] ? filteredForJump[focusIndex].id : null;

    const cells = items.map((item, idx) => {
      const answered = isAnswered(currentTaskNum, item.id);
      const correct = !locked && answered && isCorrect(currentTaskNum, item);
      const wrong = !locked && !correct && (answered || state.submitted[currentTaskNum]);
      const flagged = !!flags[item.id];

      if (mapFilter === 'blank' && answered) return '';
      if (mapFilter === 'flagged' && !flagged) return '';
      if (mapFilter === 'wrong' && !wrong) return '';

      let cls = 'map-cell';
      if (!locked && correct) cls += ' correct';
      else if (!locked && wrong) cls += ' wrong';
      else if (answered) cls += ' answered';
      if (flagged) cls += ' flagged';
      if (currentId === item.id) cls += ' current';

      return `<button class="${cls}" data-jump-idx="${idx}">${item.id}</button>`;
    }).filter(Boolean);

    mapGridEl.innerHTML = cells.length > 0
      ? cells.join('')
      : `<div style="grid-column:1/-1; font-size:13px; color:var(--fg-muted);">Нет задач по этому фильтру.</div>`;

    mapGridEl.querySelectorAll('[data-jump-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.jumpIdx, 10);
        currentTopic = 'all';
        onlyErrors = false;
        currentChunk = Math.floor(idx / CHUNK_SIZE);
        focusIndex = idx;
        mapModal.classList.add('hidden');
        renderFilters();
        renderTasks();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  function buildReport() {
    const items = getTaskItems(currentTaskNum);
    const ans = getTaskAnswers(currentTaskNum);
    const meta = catalog.find(c => c.num === currentTaskNum) || { title: '' };
    const wrongIds = [];
    let correct = 0;

    for (const item of items) {
      const userVal = ans[item.id] || '';
      if (normalize(userVal) === normalize(item.answer)) {
        correct++;
      } else {
        wrongIds.push(item.id);
      }
    }

    const total = items.length;
    const percent = total > 0 ? Math.round((correct / total) * 100) : 0;
    const durationSec = Math.max(1, Math.round((Date.now() - taskStartedAt) / 1000));
    const studentName = (studentInput ? studentInput.value.trim() : state.studentName) || 'Без имени';

    const payload = {
      studentName,
      telegramId: tgUser ? tgUser.id : null,
      telegramUsername: tgUser ? tgUser.username || '' : '',
      taskNumber: currentTaskNum,
      taskTitle: meta.title,
      mode: currentMode,
      correct,
      total,
      percent,
      durationSec,
      wrongIds,
      answers: ans,
      timestamp: new Date().toISOString()
    };

    const wrongText = wrongIds.length > 0 ? `Ошибки/пропуски: №${wrongIds.join(', №')}` : 'Все задачи решены верно!';
    const textReport =
      `📊 Отчёт ЕГЭ Профиль\n` +
      `Ученик: ${studentName}\n` +
      `Задание ${currentTaskNum} (${meta.title})\n` +
      `Результат: ${correct} из ${total} (${percent}%)\n` +
      `${wrongText}\n` +
      `Время: ${Math.floor(durationSec / 60)} мин ${durationSec % 60} сек`;

    return { payload, textReport };
  }

  async function submitToWebhook(payload) {
    if (!cfg.webhookUrl) return false;
    try {
      await fetch(cfg.webhookUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  function renderAll() {
    renderTaskSwitcher();
    renderHeader();
    renderFilters();
    renderTasks();
  }

  // Events
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme');
      applyTheme(cur === 'dark' ? 'light' : 'dark');
    });
  }

  if (modeToggleBtn) {
    modeToggleBtn.addEventListener('click', () => {
      currentMode = currentMode === 'exam' ? 'practice' : 'exam';
      renderAll();
    });
  }

  if (viewModeBtn) {
    viewModeBtn.addEventListener('click', () => {
      viewMode = viewMode === 'list' ? 'focus' : 'list';
      if (viewMode === 'focus') focusIndex = currentChunk * CHUNK_SIZE;
      else currentChunk = Math.floor(focusIndex / CHUNK_SIZE);
      renderHeader();
      renderTasks();
    });
  }

  if (prevTaskBtn) {
    prevTaskBtn.addEventListener('click', () => {
      if (focusIndex > 0) {
        focusIndex--;
        renderTasks();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  if (nextTaskBtn) {
    nextTaskBtn.addEventListener('click', () => {
      const filtered = getFilteredItems();
      if (focusIndex < filtered.length - 1) {
        focusIndex++;
        renderTasks();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  if (openMapBtn && mapModal) {
    openMapBtn.addEventListener('click', () => {
      mapFilter = 'all';
      renderMapModal();
      mapModal.classList.remove('hidden');
    });
  }

  if (closeMapBtn && mapModal) {
    closeMapBtn.addEventListener('click', () => mapModal.classList.add('hidden'));
    mapModal.addEventListener('click', (e) => {
      if (e.target === mapModal) mapModal.classList.add('hidden');
    });
  }

  if (checkAllBtn) {
    checkAllBtn.addEventListener('click', () => {
      document.querySelectorAll('.task-card').forEach(c => checkCard(c, true));
      renderHeader();
      renderTaskSwitcher();
      renderChunkRail(getFilteredItems());
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.answers[currentTaskNum] = {};
      delete state.submitted[currentTaskNum];
      delete state.flags[currentTaskNum];
      saveState();
      onlyErrors = false;
      currentChunk = 0;
      focusIndex = 0;
      taskStartedAt = Date.now();
      if (reportBox) reportBox.classList.add('hidden');
      renderAll();
    });
  }

  if (onlyErrorsBtn) {
    onlyErrorsBtn.addEventListener('click', () => {
      onlyErrors = !onlyErrors;
      currentChunk = 0;
      focusIndex = 0;
      onlyErrorsBtn.textContent = onlyErrors ? 'Показать все задачи' : 'Показать только ошибки';
      renderFilters();
      renderTasks();
    });
  }

  if (finishBtn) {
    finishBtn.addEventListener('click', async () => {
      state.submitted[currentTaskNum] = true;
      saveState();

      renderAll();
      document.querySelectorAll('.task-card').forEach(c => checkCard(c, true));

      const { payload, textReport } = buildReport();

      if (reportBox && reportSummary && reportDetails) {
        reportSummary.textContent = `${payload.studentName}: ${payload.correct} / ${payload.total} (${payload.percent}%)`;
        reportDetails.textContent = payload.wrongIds.length > 0
          ? `Ошибки или пустые ответы в задачах: №${payload.wrongIds.join(', №')}. Теперь можно открыть кнопку «Решение» у каждой задачи для работы над ошибками.`
          : 'Отличная работа! Все задачи решены верно.';
        if (onlyErrorsBtn) {
          onlyErrorsBtn.classList.toggle('hidden', payload.wrongIds.length === 0);
          onlyErrorsBtn.textContent = 'Показать только ошибки';
        }
        reportBox.classList.remove('hidden');
        reportBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      if (webhookStatus) {
        if (cfg.webhookUrl) {
          webhookStatus.textContent = 'Отправка результата учителю...';
          const ok = await submitToWebhook(payload);
          webhookStatus.textContent = ok
            ? '✓ Результат автоматически отправлен учителю!'
            : 'Не удалось отправить автоматически — воспользуйтесь кнопками ниже.';
        } else {
          webhookStatus.textContent = 'Скопируйте отчёт или отправьте его учителю в Telegram.';
        }
      }

      if (copyReportBtn) {
        copyReportBtn.onclick = async () => {
          try {
            await navigator.clipboard.writeText(textReport);
            copyReportBtn.textContent = '✓ Скопировано!';
            setTimeout(() => { copyReportBtn.textContent = 'Скопировать отчёт'; }, 2000);
          } catch (_) {
            prompt('Скопируйте отчёт:', textReport);
          }
        };
      }

      if (sendTgBtn) {
        if (cfg.tutorTelegram) {
          sendTgBtn.classList.remove('hidden');
          sendTgBtn.onclick = () => {
            const url = `https://t.me/${cfg.tutorTelegram.replace('@', '')}?text=${encodeURIComponent(textReport)}`;
            if (tg && tg.openTelegramLink) {
              tg.openTelegramLink(url);
            } else {
              window.open(url, '_blank');
            }
          };
        } else {
          sendTgBtn.classList.add('hidden');
        }
      }
    });
  }

  renderAll();
})();
