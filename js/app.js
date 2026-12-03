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
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { answers: {}, submitted: {}, studentName: '' };
  }

  function saveState() {
    const raw = JSON.stringify(state);
    try {
      localStorage.setItem(STORAGE_KEY, raw);
    } catch (_) {}
    if (tg && tg.CloudStorage && typeof tg.CloudStorage.setItem === 'function') {
      try {
        tg.CloudStorage.setItem(STORAGE_KEY, raw);
      } catch (_) {}
    }
  }

  // Подтягиваем прогресс из облака Telegram (если ученик зашёл с другого устройства или очистил кэш)
  if (tg && tg.CloudStorage && typeof tg.CloudStorage.getItem === 'function') {
    try {
      tg.CloudStorage.getItem(STORAGE_KEY, (err, cloudRaw) => {
        if (!err && cloudRaw) {
          try {
            const cloudState = JSON.parse(cloudRaw);
            const hasLocal = Object.keys(state.answers || {}).length > 0;
            if (!hasLocal && cloudState && cloudState.answers) {
              state = cloudState;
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

  // Определяем ученика из Telegram или из сохранения
  const tgUser = tg && tg.initDataUnsafe && tg.initDataUnsafe.user ? tg.initDataUnsafe.user : null;
  const tgDisplayName = tgUser
    ? [tgUser.first_name, tgUser.last_name].filter(Boolean).join(' ') + (tgUser.username ? ` (@${tgUser.username})` : '')
    : '';

  if (params.get('student')) {
    state.studentName = params.get('student');
  } else if (tgDisplayName && !state.studentName) {
    state.studentName = tgDisplayName;
  }

  let currentTaskNum = (urlTask >= 1 && urlTask <= 12)
    ? urlTask
    : ((startTask >= 1 && startTask <= 12) ? startTask : (cfg.defaultTask || 8));
  let currentMode = (urlMode === 'exam' || urlMode === 'practice')
    ? urlMode
    : (startMode || cfg.defaultMode || 'practice');
  let currentTopic = 'all';
  let taskStartedAt = Date.now();

  // DOM refs
  const taskSwitcherEl = document.getElementById('taskSwitcher');
  const taskTitleEl = document.getElementById('taskTitle');
  const taskDescEl = document.getElementById('taskDesc');
  const scoreEl = document.getElementById('score');
  const totalCountEl = document.getElementById('totalCount');
  const filtersEl = document.getElementById('filters');
  const tasksEl = document.getElementById('tasks');
  const studentInput = document.getElementById('studentNameInput');
  const modeToggleBtn = document.getElementById('modeToggleBtn');
  const checkAllBtn = document.getElementById('checkAllBtn');
  const finishBtn = document.getElementById('finishBtn');
  const resetBtn = document.getElementById('resetTaskBtn');
  const reportBox = document.getElementById('reportBox');
  const reportSummary = document.getElementById('reportSummary');
  const reportDetails = document.getElementById('reportDetails');
  const copyReportBtn = document.getElementById('copyReportBtn');
  const sendTgBtn = document.getElementById('sendTgBtn');
  const webhookStatus = document.getElementById('webhookStatus');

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

  function isExamLocked(num) {
    return currentMode === 'exam' && !state.submitted[num];
  }

  function countCorrectForTask(num) {
    const items = getTaskItems(num);
    const ans = getTaskAnswers(num);
    let correct = 0;
    for (const item of items) {
      if (normalize(ans[item.id]) === normalize(item.answer)) correct++;
    }
    return correct;
  }

  function renderTaskSwitcher() {
    if (!taskSwitcherEl) return;
    taskSwitcherEl.innerHTML = catalog.map(c => {
      const items = getTaskItems(c.num);
      const active = c.num === currentTaskNum;
      const doneCount = countCorrectForTask(c.num);
      const hasProgress = doneCount > 0 && !isExamLocked(c.num);
      const badge = items.length > 0
        ? (hasProgress ? ` <span class="opacity-80">(${doneCount}/${items.length})</span>` : ` <span class="opacity-65">(${items.length})</span>`)
        : '';
      return `<button data-task="${c.num}" class="task-tab px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] cursor-pointer transition ${
        active
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
          : 'bg-[var(--card)] text-[var(--foreground)]'
      }">${c.short}${badge}</button>`;
    }).join('');

    taskSwitcherEl.querySelectorAll('.task-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        const num = parseInt(btn.dataset.task, 10);
        if (num !== currentTaskNum) {
          currentTaskNum = num;
          currentTopic = 'all';
          taskStartedAt = Date.now();
          if (reportBox) reportBox.classList.add('hidden');
          renderAll();
        }
      });
    });
  }

  function renderHeader() {
    const meta = catalog.find(c => c.num === currentTaskNum) || { num: currentTaskNum, title: `Задание ${currentTaskNum}`, desc: '' };
    const items = getTaskItems(currentTaskNum);
    if (taskTitleEl) taskTitleEl.textContent = `ЕГЭ Профиль · Задание ${meta.num} (${meta.title})`;
    if (taskDescEl) taskDescEl.textContent = `${meta.desc}. Задач в разделе: ${items.length}.`;

    const locked = isExamLocked(currentTaskNum);
    if (totalCountEl) totalCountEl.textContent = items.length;
    if (scoreEl) {
      scoreEl.textContent = locked ? '?' : countCorrectForTask(currentTaskNum);
    }

    if (modeToggleBtn) {
      const canSwitchMode = cfg.allowModeSwitch === true || params.get('tutor') === '1';
      modeToggleBtn.classList.toggle('hidden', !canSwitchMode);
      modeToggleBtn.textContent = currentMode === 'exam' ? 'Режим: ДЗ (решения скрыты)' : 'Режим: Тренировка';
      modeToggleBtn.classList.toggle('bg-[var(--secondary)]', currentMode === 'exam');
      modeToggleBtn.classList.toggle('text-[var(--secondary-foreground)]', currentMode === 'exam');
      modeToggleBtn.classList.toggle('bg-[var(--card)]', currentMode !== 'exam');
      modeToggleBtn.classList.toggle('text-[var(--foreground)]', currentMode !== 'exam');
    }

    if (checkAllBtn) {
      checkAllBtn.classList.toggle('hidden', locked);
    }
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
      const active = p.key === currentTopic;
      return `<button data-topic="${p.key}" class="filter-btn px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] cursor-pointer ${
        active
          ? 'bg-[var(--primary)] text-[var(--primary-foreground)]'
          : 'bg-[var(--card)] text-[var(--foreground)]'
      }">${p.label} (${p.count})</button>`;
    }).join('');

    filtersEl.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        currentTopic = btn.dataset.topic;
        renderFilters();
        renderTasks();
      });
    });
  }

  function renderTasks() {
    const items = getTaskItems(currentTaskNum);
    const ans = getTaskAnswers(currentTaskNum);
    const locked = isExamLocked(currentTaskNum);
    const visible = currentTopic === 'all' ? items : items.filter(t => (t.topic || 'main') === currentTopic);

    if (visible.length === 0) {
      tasksEl.innerHTML = `<div class="bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 text-sm text-[var(--muted-foreground)]">В этом разделе пока нет задач.</div>`;
      return;
    }

    tasksEl.innerHTML = visible.map(t => {
      const hasGraphic = typeof t.svg === 'function';
      return `
        <article class="task-card bg-[var(--card)] border border-[var(--border)] rounded-xl p-5 transition" data-id="${t.id}" data-answer="${t.answer}">
          <div class="flex flex-col md:flex-row gap-5 items-start">
            <div class="flex-1 space-y-3 w-full">
              <div class="flex items-center gap-2 flex-wrap">
                <span class="px-2 py-0.5 rounded-md text-xs font-semibold bg-[var(--primary)] text-[var(--primary-foreground)]">Задача ${t.id}</span>
                ${t.topicLabel ? `<span class="px-2 py-0.5 rounded-md text-xs border border-[var(--border)] text-[var(--muted-foreground)]">${t.topicLabel}</span>` : ''}
              </div>
              <p class="text-sm leading-relaxed">${t.text}</p>
              <div class="flex flex-wrap items-center gap-2 pt-1">
                <input type="text" value="${escapeHtml(ans[t.id] || '')}" placeholder="Ответ..." class="ans-input w-36 px-3 py-1.5 text-sm rounded-lg border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)]" />
                ${locked ? '' : `
                  <button class="check-btn px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--secondary)] text-[var(--secondary-foreground)] cursor-pointer">Проверить</button>
                  <button class="sol-btn px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border)] text-[var(--muted-foreground)] cursor-pointer">Решение</button>
                `}
                <span class="status-msg text-xs font-semibold"></span>
              </div>
              ${locked ? '' : `
                <div class="sol-box hidden mt-2 p-3 rounded-lg bg-[var(--background)] border border-[var(--border)] text-xs leading-relaxed text-[var(--muted-foreground)]">
                  <strong class="text-[var(--foreground)]">Решение:</strong> ${t.solution} <span class="ml-1 font-semibold text-[var(--foreground)]">Ответ: ${t.answer}.</span>
                </div>
              `}
            </div>
            ${hasGraphic ? `<div class="shrink-0 w-full md:w-auto flex justify-center">${t.svg()}</div>` : ''}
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
    if (!showStatus || !val) {
      if (status) status.textContent = '';
      return val === expected && val !== '';
    }
    if (val === expected) {
      status.textContent = '✓ Верно';
      status.style.color = 'var(--success)';
      return true;
    } else {
      status.textContent = '✗ Неверно';
      status.style.color = 'var(--error)';
      return false;
    }
  }

  function attachTaskEvents() {
    const locked = isExamLocked(currentTaskNum);
    const ans = getTaskAnswers(currentTaskNum);

    document.querySelectorAll('.task-card').forEach(card => {
      const id = card.dataset.id;
      const input = card.querySelector('.ans-input');

      if (!locked && ans[id]) {
        checkCard(card, true);
      }

      input.addEventListener('input', () => {
        ans[id] = input.value;
        saveState();
      });

      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !locked) {
          checkCard(card, true);
          renderHeader();
          renderTaskSwitcher();
        }
      });

      const checkBtn = card.querySelector('.check-btn');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => {
          checkCard(card, true);
          renderHeader();
          renderTaskSwitcher();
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

  // Global buttons
  if (modeToggleBtn) {
    modeToggleBtn.addEventListener('click', () => {
      currentMode = currentMode === 'exam' ? 'practice' : 'exam';
      renderAll();
    });
  }

  if (checkAllBtn) {
    checkAllBtn.addEventListener('click', () => {
      document.querySelectorAll('.task-card').forEach(c => checkCard(c, true));
      renderHeader();
      renderTaskSwitcher();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      state.answers[currentTaskNum] = {};
      delete state.submitted[currentTaskNum];
      saveState();
      taskStartedAt = Date.now();
      if (reportBox) reportBox.classList.add('hidden');
      renderAll();
    });
  }

  if (finishBtn) {
    finishBtn.addEventListener('click', async () => {
      state.submitted[currentTaskNum] = true;
      saveState();

      // Re-render to unlock solutions & show statuses
      renderAll();
      document.querySelectorAll('.task-card').forEach(c => checkCard(c, true));

      const { payload, textReport } = buildReport();

      if (reportBox && reportSummary && reportDetails) {
        reportSummary.textContent = `${payload.studentName}: ${payload.correct} / ${payload.total} (${payload.percent}%)`;
        reportDetails.textContent = payload.wrongIds.length > 0
          ? `Ошибки или пустые ответы в задачах: №${payload.wrongIds.join(', №')}. Теперь можно открыть кнопку «Решение» у каждой задачи для работы над ошибками.`
          : 'Отличная работа! Все задачи решены верно.';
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
