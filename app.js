/**
 * Quizquake Application Controller
 * --------------------------------
 * Manages screen transitions, category setup, shuffled quiz sessions,
 * single-interval countdown timing, live accessibility announcements,
 * localStorage personal bests, and score/review rendering.
 */
(function () {
  'use strict';

  const STORAGE_KEY = 'quizquake_best_scores_v1';
  const DEFAULT_QUESTION_TIME_SECONDS = 20;
  const CHOICE_LETTERS = ['A', 'B', 'C', 'D'];
  const RING_CIRCUMFERENCE = 2 * Math.PI * 56; // r = 56 in index.html SVG

  // Inline SVG icons per category (stroke/fill use currentColor; zero external dependencies)
  const CATEGORY_ICONS = {
    code: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    brain: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 3a3.5 3.5 0 0 0-3.4 4.3A3.5 3.5 0 0 0 4 10.5a3.5 3.5 0 0 0 1.4 2.8A3.5 3.5 0 0 0 8.5 19H11V3H9.5z"/><path d="M14.5 3a3.5 3.5 0 0 1 3.4 4.3A3.5 3.5 0 0 1 20 10.5a3.5 3.5 0 0 1-1.4 2.8A3.5 3.5 0 0 1 15.5 19H13V3h1.5z"/></svg>',
    globe: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 0 0 18 13.5 13.5 0 0 0 0-18z"/></svg>',
    planet: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5.5"/><ellipse cx="12" cy="12" rx="10.5" ry="4" transform="rotate(-24 12 12)"/></svg>',
    chart: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><polyline points="7 15 11 11 14 14 20 7"/><polyline points="16 7 20 7 20 11"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7.5-4.7-9.2-9.2C1.7 7.8 3.8 4.5 7 4.5c1.9 0 3.6 1 5 2.7 1.4-1.7 3.1-2.7 5-2.7 3.2 0 5.3 3.3 4.2 6.3C19.5 15.3 12 20 12 20z"/></svg>',
    flask: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v5.5L4.8 18.1A2 2 0 0 0 6.6 21h10.8a2 2 0 0 0 1.8-2.9L14 8.5V3"/><path d="M7.5 15h9"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 4 14 11 14 10 22 20 10 13 10 13 2"/></svg>',
    compass: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6 15.5 8.5"/></svg>',
    nodes: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M10.8 7.2L7.2 15.8M13.2 7.2l3.6 8.6M8.5 18h7"/></svg>',
    scale: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v17M6 20h12M4 7h16"/><path d="M6 7l-3 6h6l-3-6zM18 7l-3 6h6l-3-6z"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 4C11 4 5 9.5 5 17c0 1.1.9 2 2 2 7.5 0 13-6 13-14 0-.6-.4-1-1-1z"/><path d="M5 19l8-8"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22V5.5z"/><path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2V5.5z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/></svg>',
    chip: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="7" width="10" height="10" rx="2"/><path d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>'
  };

  // Application State
  const state = {
    categories: [],
    dataValid: false,
    currentScreen: 'intro',
    selectedCategoryId: null,
    setup: {
      questionCount: 10,
      timerMode: 'timed', // 'timed' | 'relaxed'
      secondsPerQuestion: DEFAULT_QUESTION_TIME_SECONDS
    },
    session: null,
    timerId: null,
    lowTimeAnnouncedForIndex: -1,
    activeModal: null,
    lastFocusedBeforeModal: null,
    confirmAction: null,
    reviewExpanded: true
  };

  // Cached DOM references
  const dom = {};

  function cacheDom() {
    dom.srAnnouncer = document.getElementById('sr-announcer');

    dom.screens = {
      intro: document.getElementById('screen-intro'),
      categories: document.getElementById('screen-categories'),
      setup: document.getElementById('screen-setup'),
      quiz: document.getElementById('screen-quiz'),
      results: document.getElementById('screen-results')
    };

    // Intro
    dom.btnStartIntro = document.getElementById('btn-start-intro');
    dom.btnHowToPlay = document.getElementById('btn-how-to-play');

    // Categories
    dom.btnCatHome = document.getElementById('btn-cat-home');
    dom.btnCatHow = document.getElementById('btn-cat-how');
    dom.btnClearBests = document.getElementById('btn-clear-bests');
    dom.categoriesGrid = document.getElementById('categories-grid');
    dom.categoriesError = document.getElementById('categories-error');
    dom.btnReloadPage = document.getElementById('btn-reload-page');
    dom.btnErrorHome = document.getElementById('btn-error-home');

    // Setup
    dom.btnSetupBack = document.getElementById('btn-setup-back');
    dom.btnSetupBackBottom = document.getElementById('btn-setup-back-bottom');
    dom.btnSetupHome = document.getElementById('btn-setup-home');
    dom.setupCatIcon = document.getElementById('setup-cat-icon');
    dom.setupCatNumber = document.getElementById('setup-cat-number');
    dom.setupCatCount = document.getElementById('setup-cat-count');
    dom.setupCatBest = document.getElementById('setup-cat-best');
    dom.setupHeading = document.getElementById('setup-heading');
    dom.setupCatDesc = document.getElementById('setup-cat-desc');
    dom.setupCountButtons = Array.from(document.querySelectorAll('[data-setup-count]'));
    dom.setupModeButtons = Array.from(document.querySelectorAll('[data-setup-mode]'));
    dom.setupModeTimedBtn = document.getElementById('btn-setup-mode-timed');
    dom.setupTimerLimitGroup = document.getElementById('setup-timer-limit-group');
    dom.setupSecondsButtons = Array.from(document.querySelectorAll('[data-setup-seconds]'));
    dom.setupModeNote = document.getElementById('setup-mode-note');
    dom.btnLaunchQuiz = document.getElementById('btn-launch-quiz');

    // Quiz
    dom.btnQuizHome = document.getElementById('btn-quiz-home');
    dom.btnQuizCategories = document.getElementById('btn-quiz-categories');
    dom.btnQuizRestart = document.getElementById('btn-quiz-restart');
    dom.quizCategoryHeading = document.getElementById('quiz-category-heading');
    dom.quizScorePill = document.getElementById('quiz-score-pill');
    dom.quizProgressText = document.getElementById('quiz-progress-text');
    dom.quizAnsweredText = document.getElementById('quiz-answered-text');
    dom.quizProgressBar = document.getElementById('quiz-progress-bar');
    dom.quizProgressFill = document.getElementById('quiz-progress-fill');
    dom.quizTimerBlock = document.getElementById('quiz-timer-block');
    dom.quizTimerLabel = document.getElementById('quiz-timer-label');
    dom.quizTimerValue = document.getElementById('quiz-timer-value');
    dom.quizTimerBar = document.getElementById('quiz-timer-bar');
    dom.quizTimerFill = document.getElementById('quiz-timer-fill');
    dom.quizRelaxedBadge = document.getElementById('quiz-relaxed-badge');
    dom.quizCard = document.getElementById('quiz-card');
    dom.quizQuestionMarker = document.getElementById('quiz-question-marker');
    dom.quizDifficultyBadge = document.getElementById('quiz-difficulty-badge');
    dom.quizQuestionText = document.getElementById('quiz-question-text');
    dom.quizChoicesList = document.getElementById('quiz-choices-list');
    dom.quizFeedbackPanel = document.getElementById('quiz-feedback-panel');
    dom.quizFeedbackBadge = document.getElementById('quiz-feedback-badge');
    dom.quizFeedbackTitle = document.getElementById('quiz-feedback-title');
    dom.quizFeedbackExplanation = document.getElementById('quiz-feedback-explanation');
    dom.btnFeedbackContinue = document.getElementById('btn-feedback-continue');
    dom.btnPrevQuestion = document.getElementById('btn-prev-question');
    dom.btnNextQuestion = document.getElementById('btn-next-question');
    dom.btnNextLabel = document.getElementById('btn-next-label');
    dom.quizNavHint = document.getElementById('quiz-nav-hint');

    // Results
    dom.resultsConfetti = document.getElementById('results-confetti');
    dom.resultsMeta = document.getElementById('results-meta');
    dom.resultsBestBadge = document.getElementById('results-best-badge');
    dom.resultsHeading = document.getElementById('results-heading');
    dom.resultsMessage = document.getElementById('results-message');
    dom.resultsRing = document.getElementById('results-ring');
    dom.resultsRingProgress = document.getElementById('results-ring-progress');
    dom.resultsPercent = document.getElementById('results-percent');
    dom.resultsPoints = document.getElementById('results-points');
    dom.resultsCorrect = document.getElementById('results-correct');
    dom.resultsMissed = document.getElementById('results-missed');
    dom.btnTryAgain = document.getElementById('btn-try-again');
    dom.btnChooseAnother = document.getElementById('btn-choose-another');
    dom.btnResultsHome = document.getElementById('btn-results-home');
    dom.btnResultsHomeTop = document.getElementById('btn-results-home-top');
    dom.btnResultsCategoriesTop = document.getElementById('btn-results-categories-top');
    dom.btnToggleReview = document.getElementById('btn-toggle-review');
    dom.resultsReviewList = document.getElementById('results-review-list');

    // Modals
    dom.modalHow = document.getElementById('modal-how-to-play');
    dom.btnCloseHow = document.getElementById('btn-close-how');
    dom.btnGotItHow = document.getElementById('btn-got-it-how');

    dom.modalConfirm = document.getElementById('modal-confirm');
    dom.confirmModalTitle = document.getElementById('confirm-modal-title');
    dom.confirmModalDesc = document.getElementById('confirm-modal-desc');
    dom.btnCloseConfirm = document.getElementById('btn-close-confirm');
    dom.btnConfirmCancel = document.getElementById('btn-confirm-cancel');
    dom.btnConfirmProceed = document.getElementById('btn-confirm-proceed');
  }

  /* ========================================================================
     Utilities
     ======================================================================== */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function announce(message) {
    if (!dom.srAnnouncer) return;
    dom.srAnnouncer.textContent = '';
    window.setTimeout(function () {
      dom.srAnnouncer.textContent = message;
    }, 30);
  }

  /**
   * Renders plain text with inline `code` spans safely via text nodes.
   */
  function renderFormattedText(element, text) {
    element.textContent = '';
    const str = String(text || '');
    const parts = str.split(/(`[^`]+`)/g);
    parts.forEach(function (part) {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        const codeEl = document.createElement('code');
        codeEl.className = 'inline-code';
        codeEl.textContent = part.slice(1, -1);
        element.appendChild(codeEl);
      } else if (part.length > 0) {
        element.appendChild(document.createTextNode(part));
      }
    });
  }

  function shuffleArray(source) {
    const arr = source.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function loadBestScores() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_err) {
      return {};
    }
  }

  function saveBestScores(map) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (_err) {
      // Ignore storage failures in private browsing or restricted contexts
    }
  }

  function recordCategoryBest(categoryId, points, total, percent) {
    const scores = loadBestScores();
    const prev = scores[categoryId];
    const isNewBest = !prev || percent > prev.percent || (percent === prev.percent && points > prev.points);
    if (isNewBest) {
      scores[categoryId] = { percent: percent, points: points, total: total };
      saveBestScores(scores);
    }
    return isNewBest;
  }

  function clearAllBestScores() {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch (_err) {
      // Ignore
    }
    renderCategories();
    announce('Cleared saved personal best scores.');
  }

  function validateDataset() {
    const raw = window.QUIZQUAKE_DATA;
    if (!raw || !Array.isArray(raw.categories) || raw.categories.length === 0) {
      return false;
    }

    const valid = raw.categories.every(function (cat) {
      if (!cat || !cat.id || !cat.name || !Array.isArray(cat.questions) || cat.questions.length === 0) {
        return false;
      }
      return cat.questions.every(function (q) {
        return (
          q &&
          typeof q.question === 'string' &&
          Array.isArray(q.choices) &&
          q.choices.length === 4 &&
          typeof q.correctIndex === 'number' &&
          q.correctIndex >= 0 &&
          q.correctIndex < 4 &&
          typeof q.explanation === 'string'
        );
      });
    });

    if (valid) {
      state.categories = raw.categories;
    }
    return valid;
  }

  function getCategoryById(id) {
    return state.categories.find(function (cat) {
      return cat.id === id;
    }) || null;
  }

  /* ========================================================================
     Screen Navigation
     ======================================================================== */
  function showScreen(name) {
    Object.keys(dom.screens).forEach(function (key) {
      const el = dom.screens[key];
      const isTarget = key === name;
      el.hidden = !isTarget;
      el.classList.toggle('screen-active', isTarget);
    });
    state.currentScreen = name;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }

  /* ========================================================================
     Modals & Focus Trap
     ======================================================================== */
  function getFocusableElements(container) {
    return Array.from(
      container.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return !el.hidden && el.offsetParent !== null;
    });
  }

  function openModal(modalEl, triggerEl) {
    if (state.activeModal) {
      closeActiveModal(false);
    }
    state.lastFocusedBeforeModal = triggerEl || document.activeElement;
    state.activeModal = modalEl;
    modalEl.hidden = false;

    const focusables = getFocusableElements(modalEl);
    if (focusables.length > 0) {
      focusables[0].focus();
    }
  }

  function closeActiveModal(restoreFocus) {
    if (!state.activeModal) return;
    const modal = state.activeModal;
    modal.hidden = true;
    state.activeModal = null;

    const shouldRestore = restoreFocus !== false;
    if (shouldRestore && state.lastFocusedBeforeModal && typeof state.lastFocusedBeforeModal.focus === 'function') {
      state.lastFocusedBeforeModal.focus();
    }
    state.lastFocusedBeforeModal = null;
  }

  function openHowToPlay(triggerEl) {
    openModal(dom.modalHow, triggerEl);
  }

  function openConfirmModal(options, triggerEl) {
    // Pause countdown while player decides whether to leave or restart
    stopTimer();
    dom.confirmModalTitle.textContent = options.title;
    dom.confirmModalDesc.textContent = options.description;
    dom.btnConfirmProceed.textContent = options.proceedLabel;
    state.confirmAction = options.onConfirm;
    openModal(dom.modalConfirm, triggerEl);
  }

  function cancelConfirmModal() {
    state.confirmAction = null;
    closeActiveModal(true);
    // Resume timer if quiz is still active on an unanswered question
    if (state.currentScreen === 'quiz') {
      startTimerForCurrentQuestion();
    }
  }

  function handleGlobalKeydown(event) {
    if (state.activeModal) {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (state.activeModal === dom.modalConfirm) {
          cancelConfirmModal();
        } else {
          closeActiveModal(true);
        }
        return;
      }

      if (event.key === 'Tab') {
        const focusables = getFocusableElements(state.activeModal);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
      return;
    }

    // Ergonomic keyboard shortcuts during active quiz (no modifier keys)
    if (
      state.currentScreen === 'quiz' &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.altKey &&
      !event.repeat
    ) {
      const key = event.key.toUpperCase();
      const map = { '1': 0, '2': 1, '3': 2, '4': 3, A: 0, B: 1, C: 2, D: 3 };
      if (Object.prototype.hasOwnProperty.call(map, key)) {
        event.preventDefault();
        selectChoice(map[key]);
      }
    }
  }

  /* ========================================================================
     Category Selection & Setup
     ======================================================================== */
  function renderCategories() {
    dom.categoriesGrid.textContent = '';

    if (!state.dataValid) {
      dom.categoriesError.hidden = false;
      dom.categoriesGrid.hidden = true;
      dom.btnClearBests.hidden = true;
      return;
    }

    dom.categoriesError.hidden = true;
    dom.categoriesGrid.hidden = false;

    const bestScores = loadBestScores();
    const hasAnyBests = Object.keys(bestScores).length > 0;
    dom.btnClearBests.hidden = !hasAnyBests;

    state.categories.forEach(function (cat) {
      const li = document.createElement('li');
      li.className = 'category-card-item';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'category-card';
      btn.setAttribute('data-accent', cat.accent || 'orange');
      btn.setAttribute('data-category-id', cat.id);
      if (state.selectedCategoryId === cat.id) {
        btn.classList.add('is-selected');
      }

      const topRow = document.createElement('div');
      topRow.className = 'category-card-top';

      const iconBox = document.createElement('span');
      iconBox.className = 'category-icon-box';
      iconBox.setAttribute('aria-hidden', 'true');
      iconBox.innerHTML = CATEGORY_ICONS[cat.icon] || CATEGORY_ICONS.sparkles;

      const numTag = document.createElement('span');
      numTag.className = 'category-number-tag';
      numTag.textContent = '#' + String(cat.number).padStart(2, '0');

      topRow.appendChild(iconBox);
      topRow.appendChild(numTag);

      const title = document.createElement('h2');
      title.className = 'category-card-title';
      title.textContent = cat.name;

      const desc = document.createElement('p');
      desc.className = 'category-card-desc';
      desc.textContent = cat.description;

      const footer = document.createElement('div');
      footer.className = 'category-card-footer';

      const countSpan = document.createElement('span');
      countSpan.className = 'category-count-label';
      countSpan.textContent = cat.questions.length + ' questions';
      footer.appendChild(countSpan);

      const best = bestScores[cat.id];
      if (best) {
        const bestSpan = document.createElement('span');
        bestSpan.className = 'category-best-label';
        bestSpan.textContent = 'Best: ' + best.percent + '%';
        footer.appendChild(bestSpan);
      }

      btn.appendChild(topRow);
      btn.appendChild(title);
      btn.appendChild(desc);
      btn.appendChild(footer);

      btn.addEventListener('click', function () {
        openCategorySetup(cat.id);
      });

      li.appendChild(btn);
      dom.categoriesGrid.appendChild(li);
    });
  }

  function openCategorySetup(categoryId) {
    const category = getCategoryById(categoryId);
    if (!category) return;

    state.selectedCategoryId = categoryId;
    const bestScores = loadBestScores();
    const best = bestScores[categoryId];

    dom.setupCatIcon.innerHTML = CATEGORY_ICONS[category.icon] || CATEGORY_ICONS.sparkles;
    dom.setupCatIcon.style.background = getAccentColor(category.accent);
    dom.setupCatNumber.textContent = 'Arena #' + category.number;
    dom.setupCatCount.textContent = category.questions.length + ' questions available';
    dom.setupHeading.textContent = category.name;
    dom.setupCatDesc.textContent = category.description;

    if (best) {
      dom.setupCatBest.textContent = 'Personal Best: ' + best.percent + '% (' + best.points + '/' + best.total + ')';
      dom.setupCatBest.hidden = false;
    } else {
      dom.setupCatBest.hidden = true;
    }

    syncSetupControlsUI();
    showScreen('setup');
    announce('Selected ' + category.name + '. Choose question count and timer mode.');
  }

  function getAccentColor(accent) {
    const map = {
      orange: 'var(--orange-500)',
      cyan: 'var(--cyan-500)',
      lime: 'var(--lime-500)',
      coral: 'var(--coral-500)',
      amber: 'var(--amber-500)'
    };
    return map[accent] || 'var(--orange-500)';
  }

  function syncSetupControlsUI() {
    dom.setupCountButtons.forEach(function (btn) {
      const val = Number(btn.getAttribute('data-setup-count'));
      const active = val === state.setup.questionCount;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    dom.setupModeButtons.forEach(function (btn) {
      const mode = btn.getAttribute('data-setup-mode');
      const active = mode === state.setup.timerMode;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    if (dom.setupModeTimedBtn) {
      const mainLabel = dom.setupModeTimedBtn.querySelector('.tile-main');
      if (mainLabel) {
        mainLabel.textContent = 'Timed (' + state.setup.secondsPerQuestion + 's)';
      }
    }

    dom.setupSecondsButtons.forEach(function (btn) {
      const secs = Number(btn.getAttribute('data-setup-seconds'));
      const active = secs === state.setup.secondsPerQuestion;
      btn.classList.toggle('is-selected', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    const isTimed = state.setup.timerMode === 'timed';
    dom.setupTimerLimitGroup.hidden = !isTimed;

    if (isTimed) {
      dom.setupModeNote.textContent =
        'Timed mode gives ' +
        state.setup.secondsPerQuestion +
        ' seconds per question and automatically pauses while you view answer feedback.';
    } else {
      dom.setupModeNote.textContent =
        'Relaxed mode hides the countdown timer and lets you think through every question at your own pace.';
    }
  }

  /* ========================================================================
     Quiz Session Lifecycle
     ======================================================================== */
  function prepareSessionQuestions(category, requestedCount, secondsPerQuestion) {
    const shuffledQuestions = shuffleArray(category.questions);
    const chosen = shuffledQuestions.slice(0, Math.min(requestedCount, shuffledQuestions.length));

    return chosen.map(function (q) {
      const taggedChoices = q.choices.map(function (choiceText, idx) {
        return {
          text: choiceText,
          isCorrect: idx === q.correctIndex
        };
      });
      const shuffledChoices = shuffleArray(taggedChoices);
      const newCorrectIndex = shuffledChoices.findIndex(function (item) {
        return item.isCorrect;
      });

      return {
        id: q.id,
        difficulty: q.difficulty || 'Mixed',
        question: q.question,
        choices: shuffledChoices.map(function (item) {
          return item.text;
        }),
        correctIndex: newCorrectIndex,
        explanation: q.explanation,
        selectedIndex: null,
        timedOut: false,
        timeLeft: secondsPerQuestion
      };
    });
  }

  function startQuizSession(categoryId, count, timerMode, secondsPerQuestion) {
    const category = getCategoryById(categoryId);
    if (!category) return;

    const timeLimit = Number(secondsPerQuestion) || DEFAULT_QUESTION_TIME_SECONDS;
    stopTimer();
    const sessionQuestions = prepareSessionQuestions(category, count, timeLimit);

    state.session = {
      categoryId: category.id,
      categoryName: category.name,
      categoryAccent: category.accent,
      questionCount: sessionQuestions.length,
      timerMode: timerMode,
      secondsPerQuestion: timeLimit,
      questions: sessionQuestions,
      currentIndex: 0
    };
    state.lowTimeAnnouncedForIndex = -1;

    dom.quizCategoryHeading.textContent = category.name;
    showScreen('quiz');
    renderQuizView(true);
    startTimerForCurrentQuestion();
    announce(
      'Started ' +
        category.name +
        ' quiz with ' +
        sessionQuestions.length +
        ' questions in ' +
        (timerMode === 'timed' ? 'Timed (' + timeLimit + ' seconds)' : 'Relaxed') +
        ' mode.'
    );
  }

  function computeScore() {
    if (!state.session) return 0;
    return state.session.questions.reduce(function (sum, q) {
      return sum + (q.selectedIndex === q.correctIndex ? 1 : 0);
    }, 0);
  }

  function countResolvedQuestions() {
    if (!state.session) return 0;
    return state.session.questions.filter(function (q) {
      return q.selectedIndex !== null || q.timedOut;
    }).length;
  }

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function getTimerThresholds(maxSeconds) {
    if (maxSeconds <= 10) {
      return { warning: 4, critical: 2 };
    }
    return {
      warning: Math.min(8, Math.floor(maxSeconds * 0.4)),
      critical: Math.min(5, Math.floor(maxSeconds * 0.25))
    };
  }

  function startTimerForCurrentQuestion() {
    stopTimer();
    if (!state.session || state.currentScreen !== 'quiz') return;
    if (state.session.timerMode !== 'timed') return;

    const currentQ = state.session.questions[state.session.currentIndex];
    if (!currentQ || currentQ.timedOut || currentQ.selectedIndex !== null) {
      updateTimerUI();
      return;
    }

    const thresholds = getTimerThresholds(state.session.secondsPerQuestion);
    updateTimerUI();

    state.timerId = window.setInterval(function () {
      if (!state.session || state.currentScreen !== 'quiz') {
        stopTimer();
        return;
      }

      const activeQ = state.session.questions[state.session.currentIndex];
      if (!activeQ || activeQ.timedOut || activeQ.selectedIndex !== null) {
        stopTimer();
        return;
      }

      activeQ.timeLeft = Math.max(0, activeQ.timeLeft - 1);
      updateTimerUI();

      if (
        activeQ.timeLeft === thresholds.critical &&
        state.lowTimeAnnouncedForIndex !== state.session.currentIndex
      ) {
        state.lowTimeAnnouncedForIndex = state.session.currentIndex;
        announce(thresholds.critical + ' seconds remaining.');
      }

      if (activeQ.timeLeft <= 0) {
        handleQuestionTimeout(activeQ);
      }
    }, 1000);
  }

  function handleQuestionTimeout(questionItem) {
    stopTimer();
    questionItem.timedOut = true;
    questionItem.timeLeft = 0;

    renderQuizView(false);
    const correctLetter = CHOICE_LETTERS[questionItem.correctIndex];
    const correctText = questionItem.choices[questionItem.correctIndex];
    announce(
      "Time's up! Correct answer is " +
        correctLetter +
        ': ' +
        correctText +
        '. ' +
        questionItem.explanation
    );
  }

  function updateTimerUI() {
    if (!state.session) return;
    const isTimed = state.session.timerMode === 'timed';
    dom.quizTimerBlock.hidden = !isTimed;
    dom.quizRelaxedBadge.hidden = isTimed;

    if (!isTimed) return;

    const maxSeconds = state.session.secondsPerQuestion || DEFAULT_QUESTION_TIME_SECONDS;
    const thresholds = getTimerThresholds(maxSeconds);
    const q = state.session.questions[state.session.currentIndex];
    const secs = q.timeLeft;
    const pct = Math.max(0, Math.min(100, (secs / maxSeconds) * 100));

    dom.quizTimerValue.textContent = secs + 's';
    dom.quizTimerBar.setAttribute('aria-valuemax', String(maxSeconds));
    dom.quizTimerBar.setAttribute('aria-valuenow', String(secs));
    dom.quizTimerFill.style.width = pct + '%';

    dom.quizTimerBlock.classList.remove('timer-warning', 'timer-critical');
    dom.quizTimerFill.classList.remove('meter-fill-cyan', 'meter-fill-orange', 'meter-fill-coral');

    if (q.selectedIndex !== null) {
      dom.quizTimerLabel.textContent = 'Timer Paused';
      dom.quizTimerFill.classList.add('meter-fill-cyan');
    } else if (q.timedOut || secs === 0) {
      dom.quizTimerLabel.textContent = "Time's Up";
      dom.quizTimerBlock.classList.add('timer-critical');
      dom.quizTimerFill.classList.add('meter-fill-coral');
    } else if (secs <= thresholds.critical) {
      dom.quizTimerLabel.textContent = 'Hurry · Low Time';
      dom.quizTimerBlock.classList.add('timer-critical');
      dom.quizTimerFill.classList.add('meter-fill-coral');
    } else if (secs <= thresholds.warning) {
      dom.quizTimerLabel.textContent = 'Time Running Low';
      dom.quizTimerBlock.classList.add('timer-warning');
      dom.quizTimerFill.classList.add('meter-fill-orange');
    } else {
      dom.quizTimerLabel.textContent = 'Time Left';
      dom.quizTimerFill.classList.add('meter-fill-cyan');
    }
  }

  function renderQuizView(animateQuestionChange) {
    if (!state.session) return;

    const session = state.session;
    const idx = session.currentIndex;
    const total = session.questionCount;
    const q = session.questions[idx];
    const isLast = idx === total - 1;
    const isResolved = q.selectedIndex !== null || q.timedOut;
    const score = computeScore();
    const resolvedCount = countResolvedQuestions();

    // Update top status & HUD
    dom.quizScorePill.textContent = 'Score: ' + score + ' / ' + total;
    dom.quizProgressText.textContent = 'Question ' + (idx + 1) + ' of ' + total;
    dom.quizAnsweredText.textContent = resolvedCount + ' of ' + total + ' answered';
    dom.quizProgressBar.setAttribute('aria-valuemax', String(total));
    dom.quizProgressBar.setAttribute('aria-valuenow', String(idx + 1));
    dom.quizProgressFill.style.width = ((idx + 1) / total) * 100 + '%';

    // Update Question Card
    if (animateQuestionChange) {
      dom.quizCard.classList.remove('question-transition');
      void dom.quizCard.offsetWidth; // trigger reflow for smooth fade-in
      dom.quizCard.classList.add('question-transition');
    }

    dom.quizQuestionMarker.textContent = 'Question ' + (idx + 1);
    dom.quizDifficultyBadge.textContent = q.difficulty;
    renderFormattedText(dom.quizQuestionText, q.question);

    // Render 4 Choice Buttons
    dom.quizChoicesList.textContent = '';
    q.choices.forEach(function (choiceText, cIdx) {
      const li = document.createElement('li');
      li.className = 'choice-item';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-btn';
      btn.setAttribute('data-choice-index', String(cIdx));

      const isSelected = q.selectedIndex === cIdx;
      const isCorrectChoice = cIdx === q.correctIndex;

      if (isResolved) {
        btn.disabled = true;
      }

      const keySpan = document.createElement('span');
      keySpan.className = 'choice-key';
      keySpan.textContent = CHOICE_LETTERS[cIdx];

      const textSpan = document.createElement('span');
      textSpan.className = 'choice-text';
      renderFormattedText(textSpan, choiceText);

      btn.appendChild(keySpan);
      btn.appendChild(textSpan);

      if (isResolved) {
        btn.classList.add('is-muted');

        if (isSelected && isCorrectChoice) {
          btn.classList.add('is-selected', 'is-correct');
          btn.setAttribute('aria-pressed', 'true');
          const statusSpan = document.createElement('span');
          statusSpan.className = 'choice-status';
          statusSpan.textContent = '✓ Your Pick · Correct';
          btn.appendChild(statusSpan);
        } else if (isSelected && !isCorrectChoice) {
          btn.classList.add('is-selected', 'is-incorrect');
          btn.setAttribute('aria-pressed', 'true');
          const statusSpan = document.createElement('span');
          statusSpan.className = 'choice-status';
          statusSpan.textContent = '✕ Your Pick';
          btn.appendChild(statusSpan);
        } else if (!isSelected && isCorrectChoice) {
          btn.classList.add('is-revealed-correct');
          btn.setAttribute('aria-pressed', 'false');
          const statusSpan = document.createElement('span');
          statusSpan.className = 'choice-status';
          statusSpan.textContent = '✓ Correct Answer';
          btn.appendChild(statusSpan);
        } else {
          btn.setAttribute('aria-pressed', 'false');
        }
      } else {
        btn.setAttribute('aria-pressed', 'false');
      }

      btn.addEventListener('click', function () {
        selectChoice(cIdx);
      });

      li.appendChild(btn);
      dom.quizChoicesList.appendChild(li);
    });

    // Update Feedback Panel
    dom.quizFeedbackPanel.classList.remove('feedback-idle', 'feedback-correct', 'feedback-incorrect');

    if (!isResolved) {
      dom.quizFeedbackPanel.classList.add('feedback-idle');
      dom.quizFeedbackBadge.textContent = 'Ready';
      dom.quizFeedbackTitle.textContent = 'Pick an option A–D (or keys 1–4) to check your answer.';
      dom.quizFeedbackExplanation.textContent =
        'Immediate feedback and a brief explanation will appear right here once you choose.';
      dom.btnFeedbackContinue.hidden = true;
      dom.btnFeedbackContinue.textContent = 'Continue';
    } else if (q.timedOut) {
      const correctLetter = CHOICE_LETTERS[q.correctIndex];
      dom.quizFeedbackPanel.classList.add('feedback-incorrect');
      dom.quizFeedbackBadge.textContent = "⏱ Time's Up";
      dom.quizFeedbackTitle.textContent = 'Out of time — Correct answer: ' + correctLetter;
      renderFormattedText(dom.quizFeedbackExplanation, q.explanation);
      dom.btnFeedbackContinue.hidden = false;
      dom.btnFeedbackContinue.textContent = isLast ? 'Finish Quiz →' : 'Continue →';
    } else if (q.selectedIndex === q.correctIndex) {
      dom.quizFeedbackPanel.classList.add('feedback-correct');
      dom.quizFeedbackBadge.textContent = '✓ Correct';
      dom.quizFeedbackTitle.textContent = 'Spot on! +1 point for this question.';
      renderFormattedText(dom.quizFeedbackExplanation, q.explanation);
      dom.btnFeedbackContinue.hidden = false;
      dom.btnFeedbackContinue.textContent = isLast ? 'Finish Quiz →' : 'Continue →';
    } else {
      const correctLetter = CHOICE_LETTERS[q.correctIndex];
      dom.quizFeedbackPanel.classList.add('feedback-incorrect');
      dom.quizFeedbackBadge.textContent = '✕ Incorrect';
      dom.quizFeedbackTitle.textContent = 'Not quite — Correct answer: ' + correctLetter + '.';
      renderFormattedText(dom.quizFeedbackExplanation, q.explanation);
      dom.btnFeedbackContinue.hidden = false;
      dom.btnFeedbackContinue.textContent = isLast ? 'Finish Quiz →' : 'Continue →';
    }

    // Navigation controls
    dom.btnPrevQuestion.disabled = idx === 0;
    dom.btnNextQuestion.disabled = !isResolved;
    dom.btnNextLabel.textContent = isLast ? 'Finish Quiz' : 'Next';

    if (!isResolved) {
      dom.quizNavHint.textContent = 'Select an answer to continue';
    } else if (isLast) {
      dom.quizNavHint.textContent = 'Final question answered — finish to see your score!';
    } else {
      dom.quizNavHint.textContent = 'Ready for the next question';
    }

    updateTimerUI();
  }

  function selectChoice(choiceIndex) {
    if (!state.session || state.currentScreen !== 'quiz') return;
    const q = state.session.questions[state.session.currentIndex];
    if (!q || q.timedOut || q.selectedIndex !== null) return;

    q.selectedIndex = choiceIndex;
    stopTimer();
    renderQuizView(false);

    const correctLetter = CHOICE_LETTERS[q.correctIndex];
    const correctText = q.choices[q.correctIndex];
    if (choiceIndex === q.correctIndex) {
      announce('Correct! ' + q.explanation);
    } else {
      announce(
        'Incorrect. The correct answer is ' +
          correctLetter +
          ': ' +
          correctText +
          '. ' +
          q.explanation
      );
    }
  }

  function goToQuestion(targetIndex) {
    if (!state.session) return;
    const clamped = Math.max(0, Math.min(state.session.questionCount - 1, targetIndex));
    if (clamped === state.session.currentIndex) return;

    stopTimer();
    state.session.currentIndex = clamped;
    renderQuizView(true);
    startTimerForCurrentQuestion();

    dom.quizQuestionText.focus({ preventScroll: true });
    announce(
      'Question ' +
        (clamped + 1) +
        ' of ' +
        state.session.questionCount +
        ': ' +
        state.session.questions[clamped].question
    );
  }

  function handleContinueOrNext() {
    if (!state.session) return;
    const q = state.session.questions[state.session.currentIndex];
    if (q.selectedIndex === null && !q.timedOut) return;

    if (state.session.currentIndex < state.session.questionCount - 1) {
      goToQuestion(state.session.currentIndex + 1);
    } else {
      finishQuiz();
    }
  }

  /* ========================================================================
     Results & Celebration
     ======================================================================== */
  function getEncouragingMessage(percent) {
    if (percent >= 90) {
      return 'Seismic mastery! You powered through with outstanding accuracy.';
    }
    if (percent >= 75) {
      return 'Great momentum! You know this arena well and nailed most challenges.';
    }
    if (percent >= 50) {
      return 'Solid effort! Review the missed explanations below and your next run will soar.';
    }
    return 'Nice warm-up! Every explanation below adds to your toolkit—give it another spin!';
  }

  function spawnConfettiBurst() {
    dom.resultsConfetti.textContent = '';
    if (prefersReducedMotion()) return;

    const palette = ['var(--orange-500)', 'var(--lime-500)', 'var(--cyan-500)', 'var(--amber-500)'];
    const pieceCount = 26;

    for (let i = 0; i < pieceCount; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = Math.round(4 + (i / pieceCount) * 92) + '%';
      piece.style.backgroundColor = palette[i % palette.length];
      piece.style.animationDelay = (i % 7) * 45 + 'ms';
      dom.resultsConfetti.appendChild(piece);
    }

    window.setTimeout(function () {
      if (dom.resultsConfetti) {
        dom.resultsConfetti.textContent = '';
      }
    }, 2000);
  }

  function animateScoreDisplay(targetPercent) {
    const offset = RING_CIRCUMFERENCE * (1 - targetPercent / 100);
    dom.resultsRingProgress.classList.remove('band-mid', 'band-low');
    if (targetPercent < 50) {
      dom.resultsRingProgress.classList.add('band-low');
    } else if (targetPercent < 80) {
      dom.resultsRingProgress.classList.add('band-mid');
    }

    if (prefersReducedMotion()) {
      dom.resultsRingProgress.style.strokeDashoffset = String(offset);
      dom.resultsPercent.textContent = targetPercent + '%';
      return;
    }

    // Reset ring before transitioning to final offset
    dom.resultsRingProgress.style.strokeDashoffset = String(RING_CIRCUMFERENCE);
    dom.resultsPercent.textContent = '0%';

    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        dom.resultsRingProgress.style.strokeDashoffset = String(offset);
      });
    });

    const duration = 650;
    const start = window.performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      dom.resultsPercent.textContent = Math.round(targetPercent * eased) + '%';
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        dom.resultsPercent.textContent = targetPercent + '%';
      }
    }
    window.requestAnimationFrame(step);
  }

  function renderReviewList(questions) {
    dom.resultsReviewList.textContent = '';

    questions.forEach(function (q, idx) {
      const isCorrect = q.selectedIndex === q.correctIndex;
      const li = document.createElement('li');
      li.className = 'review-item ' + (isCorrect ? 'review-correct' : 'review-incorrect');

      const head = document.createElement('div');
      head.className = 'review-item-head';

      const numSpan = document.createElement('span');
      numSpan.className = 'review-q-num';
      numSpan.textContent = 'Question ' + (idx + 1) + ' • ' + q.difficulty;

      const statusSpan = document.createElement('span');
      statusSpan.className = 'review-status-pill';
      if (isCorrect) {
        statusSpan.textContent = '✓ Correct';
      } else if (q.timedOut) {
        statusSpan.textContent = '⏱ Timed Out';
      } else {
        statusSpan.textContent = '✕ Missed';
      }

      head.appendChild(numSpan);
      head.appendChild(statusSpan);

      const qTitle = document.createElement('p');
      qTitle.className = 'review-q-text';
      renderFormattedText(qTitle, q.question);

      const answersBox = document.createElement('div');
      answersBox.className = 'review-answers';

      const yourLine = document.createElement('div');
      const yourStrong = document.createElement('strong');
      yourStrong.textContent = 'Your answer: ';
      yourLine.appendChild(yourStrong);
      if (q.timedOut || q.selectedIndex === null) {
        yourLine.appendChild(document.createTextNode('No answer (timed out)'));
      } else {
        const chosenStr = CHOICE_LETTERS[q.selectedIndex] + '. ' + q.choices[q.selectedIndex];
        const span = document.createElement('span');
        renderFormattedText(span, chosenStr);
        yourLine.appendChild(span);
      }
      answersBox.appendChild(yourLine);

      if (!isCorrect) {
        const rightLine = document.createElement('div');
        const rightStrong = document.createElement('strong');
        rightStrong.textContent = 'Correct answer: ';
        rightLine.appendChild(rightStrong);
        const rightSpan = document.createElement('span');
        renderFormattedText(rightSpan, CHOICE_LETTERS[q.correctIndex] + '. ' + q.choices[q.correctIndex]);
        rightLine.appendChild(rightSpan);
        answersBox.appendChild(rightLine);
      }

      const exp = document.createElement('p');
      exp.className = 'review-explanation';
      renderFormattedText(exp, q.explanation);

      li.appendChild(head);
      li.appendChild(qTitle);
      li.appendChild(answersBox);
      li.appendChild(exp);
      dom.resultsReviewList.appendChild(li);
    });
  }

  function finishQuiz() {
    if (!state.session) return;
    stopTimer();

    const session = state.session;
    const total = session.questionCount;
    const correct = computeScore();
    const timedOutCount = session.questions.filter(function (q) {
      return q.timedOut;
    }).length;
    const missed = total - correct;
    const percent = Math.round((correct / total) * 100);
    const isNewBest = recordCategoryBest(session.categoryId, correct, total, percent);

    const modeLabel =
      session.timerMode === 'timed' ? 'Timed (' + session.secondsPerQuestion + 's)' : 'Relaxed';
    dom.resultsMeta.textContent = session.categoryName + ' • ' + total + ' Questions • ' + modeLabel;
    dom.resultsBestBadge.hidden = !isNewBest;

    dom.resultsHeading.textContent =
      percent >= 80 ? 'Awesome Finish!' : percent >= 50 ? 'Quiz Complete!' : 'Round Finished!';
    dom.resultsMessage.textContent = getEncouragingMessage(percent);

    dom.resultsPoints.textContent = correct + ' / ' + total + ' pts';
    dom.resultsCorrect.textContent = String(correct);
    dom.resultsMissed.textContent =
      timedOutCount > 0 ? missed + ' (' + timedOutCount + ' timed out)' : String(missed);

    dom.resultsRing.setAttribute(
      'aria-label',
      'Score ring: ' + correct + ' out of ' + total + ' points, ' + percent + ' percent'
    );

    renderReviewList(session.questions);
    state.reviewExpanded = true;
    dom.resultsReviewList.hidden = false;
    dom.btnToggleReview.setAttribute('aria-expanded', 'true');
    dom.btnToggleReview.textContent = 'Hide Review';

    showScreen('results');
    animateScoreDisplay(percent);
    spawnConfettiBurst();

    dom.resultsHeading.focus({ preventScroll: true });
    announce(
      'Quiz complete! You scored ' +
        correct +
        ' out of ' +
        total +
        ' points, ' +
        percent +
        ' percent.'
    );
  }

  /* ========================================================================
     Exit / Restart Guards
     ======================================================================== */
  function confirmLeaveTo(destination, triggerEl) {
    const label = destination === 'intro' ? 'Return Home' : 'Change Category';
    openConfirmModal(
      {
        title: destination === 'intro' ? 'Return to Home screen?' : 'Switch category?',
        description:
          'Leaving this active quiz will discard your current answers and score for this round.',
        proceedLabel: label,
        onConfirm: function () {
          stopTimer();
          state.session = null;
          if (destination === 'intro') {
            showScreen('intro');
            announce('Returned to Home screen.');
          } else {
            renderCategories();
            showScreen('categories');
            announce('Returned to category selection.');
          }
        }
      },
      triggerEl
    );
  }

  function confirmRestartQuiz(triggerEl) {
    if (!state.session) return;
    openConfirmModal(
      {
        title: 'Restart this quiz?',
        description:
          'Restarting will clear your current score and deal a freshly shuffled round in ' +
          state.session.categoryName +
          '.',
        proceedLabel: 'Restart Quiz',
        onConfirm: function () {
          const catId = state.session.categoryId;
          const count = state.session.questionCount;
          const mode = state.session.timerMode;
          const secs = state.session.secondsPerQuestion;
          startQuizSession(catId, count, mode, secs);
        }
      },
      triggerEl
    );
  }

  /* ========================================================================
     Event Wiring
     ======================================================================== */
  function bindEvents() {
    // Intro
    dom.btnStartIntro.addEventListener('click', function () {
      renderCategories();
      showScreen('categories');
      announce('Choose your quiz arena.');
    });

    dom.btnHowToPlay.addEventListener('click', function () {
      openHowToPlay(dom.btnHowToPlay);
    });

    // Categories
    dom.btnCatHome.addEventListener('click', function () {
      showScreen('intro');
    });

    dom.btnCatHow.addEventListener('click', function () {
      openHowToPlay(dom.btnCatHow);
    });

    dom.btnClearBests.addEventListener('click', clearAllBestScores);

    dom.btnReloadPage.addEventListener('click', function () {
      window.location.reload();
    });

    dom.btnErrorHome.addEventListener('click', function () {
      showScreen('intro');
    });

    // Setup
    dom.btnSetupBack.addEventListener('click', function () {
      renderCategories();
      showScreen('categories');
    });

    dom.btnSetupBackBottom.addEventListener('click', function () {
      renderCategories();
      showScreen('categories');
    });

    dom.btnSetupHome.addEventListener('click', function () {
      showScreen('intro');
    });

    dom.setupCountButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.setup.questionCount = Number(btn.getAttribute('data-setup-count'));
        syncSetupControlsUI();
      });
    });

    dom.setupModeButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.setup.timerMode = btn.getAttribute('data-setup-mode');
        syncSetupControlsUI();
      });
    });

    dom.setupSecondsButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.setup.secondsPerQuestion = Number(btn.getAttribute('data-setup-seconds'));
        syncSetupControlsUI();
      });
    });

    dom.btnLaunchQuiz.addEventListener('click', function () {
      if (!state.selectedCategoryId) return;
      startQuizSession(
        state.selectedCategoryId,
        state.setup.questionCount,
        state.setup.timerMode,
        state.setup.secondsPerQuestion
      );
    });

    // Quiz screen
    dom.btnQuizHome.addEventListener('click', function () {
      confirmLeaveTo('intro', dom.btnQuizHome);
    });

    dom.btnQuizCategories.addEventListener('click', function () {
      confirmLeaveTo('categories', dom.btnQuizCategories);
    });

    dom.btnQuizRestart.addEventListener('click', function () {
      confirmRestartQuiz(dom.btnQuizRestart);
    });

    dom.btnPrevQuestion.addEventListener('click', function () {
      if (!state.session || state.session.currentIndex === 0) return;
      goToQuestion(state.session.currentIndex - 1);
    });

    dom.btnNextQuestion.addEventListener('click', handleContinueOrNext);
    dom.btnFeedbackContinue.addEventListener('click', handleContinueOrNext);

    // Results screen
    dom.btnTryAgain.addEventListener('click', function () {
      if (!state.session) return;
      startQuizSession(
        state.session.categoryId,
        state.session.questionCount,
        state.session.timerMode,
        state.session.secondsPerQuestion
      );
    });

    dom.btnChooseAnother.addEventListener('click', function () {
      state.session = null;
      renderCategories();
      showScreen('categories');
      announce('Returned to category selection.');
    });

    dom.btnResultsCategoriesTop.addEventListener('click', function () {
      state.session = null;
      renderCategories();
      showScreen('categories');
      announce('Returned to category selection.');
    });

    dom.btnResultsHome.addEventListener('click', function () {
      state.session = null;
      showScreen('intro');
    });

    dom.btnResultsHomeTop.addEventListener('click', function () {
      state.session = null;
      showScreen('intro');
    });

    dom.btnToggleReview.addEventListener('click', function () {
      state.reviewExpanded = !state.reviewExpanded;
      dom.resultsReviewList.hidden = !state.reviewExpanded;
      dom.btnToggleReview.setAttribute('aria-expanded', state.reviewExpanded ? 'true' : 'false');
      dom.btnToggleReview.textContent = state.reviewExpanded ? 'Hide Review' : 'Show Review';
    });

    // Modals
    dom.btnCloseHow.addEventListener('click', function () {
      closeActiveModal(true);
    });

    dom.btnGotItHow.addEventListener('click', function () {
      closeActiveModal(true);
    });

    dom.modalHow.addEventListener('click', function (event) {
      if (event.target === dom.modalHow) {
        closeActiveModal(true);
      }
    });

    dom.btnCloseConfirm.addEventListener('click', cancelConfirmModal);
    dom.btnConfirmCancel.addEventListener('click', cancelConfirmModal);

    dom.btnConfirmProceed.addEventListener('click', function () {
      const fn = state.confirmAction;
      state.confirmAction = null;
      closeActiveModal(false);
      if (typeof fn === 'function') {
        fn();
      }
    });

    dom.modalConfirm.addEventListener('click', function (event) {
      if (event.target === dom.modalConfirm) {
        cancelConfirmModal();
      }
    });

    document.addEventListener('keydown', handleGlobalKeydown);
  }

  function init() {
    cacheDom();
    state.dataValid = validateDataset();
    bindEvents();
    showScreen('intro');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
