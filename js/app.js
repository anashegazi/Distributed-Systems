/**
 * Distributed Systems (CCE4131) — Complete Study App Engine
 * 3 Primary Modes:
 *   1. Lessons (#lesson-ch1-1..#lesson-ch6-2) with embedded Per-Lesson Arrow Carousel
 *   2. Official Exams (#exams) — 33 Official Essay Qs (Final 15/06/2026 & Final 26/12/2026)
 *   3. 50-Question Expected Essay Bank (#bank50) — 100% Essay & Solved Problems
 * Bilingual Instant Search (Ctrl+K), KaTeX math, LocalStorage progress & practiced tracking.
 */

import { CHAPTERS } from '../data/chapters.js';
import { OFFICIAL_EXAMS } from '../data/exams_official.js';
import { ESSAY_BANK_50 } from '../data/essay_bank_50.js';

const STORAGE_DONE_KEY = 'ds_cce4131_done_v1';
const STORAGE_PRACTICED_KEY = 'ds_cce4131_practiced_v1';

const ALL_LESSONS = [];
const LESSON_MAP = new Map();
for (const ch of CHAPTERS) {
  for (const les of ch.lessons) {
    const entry = { ...les, chapterId: ch.id, chapterCode: ch.code, chapterTitle: ch.title };
    ALL_LESSONS.push(entry);
    LESSON_MAP.set(les.id, entry);
  }
}

// Unified Question Records for Carousels & Search
const ALL_OFFICIAL = OFFICIAL_EXAMS.map(q => ({ ...q, source: 'official' }));
const ALL_BANK = ESSAY_BANK_50.map(q => ({ ...q, source: 'bank50' }));
const ALL_QUESTIONS = [...ALL_OFFICIAL, ...ALL_BANK];

const CATEGORY_LABELS = {
  problem: { label: '🧮 مسألة / تتبع', cls: 'badge-amber' },
  compare: { label: '⚖️ مقارنة', cls: 'badge-blue' },
  theory: { label: '📚 شرح وتعداد', cls: 'badge-violet' }
};

let doneMap = loadJson(STORAGE_DONE_KEY);
let practicedMap = loadJson(STORAGE_PRACTICED_KEY);

// App Navigation State
let activeMode = 'lessons'; // 'lessons' | 'exams' | 'bank50'
let activeLessonId = ALL_LESSONS[0].id;

// Per-lesson Carousel State (preserved per lessonId)
const carouselState = new Map(); // lessonId -> { filter: 'all'|'official'|'bank50', index: 0, showAns: false }

// Official Exams View State
const examsState = {
  examFilter: 'all', // 'all' | 'jun2026' | 'dec2026'
  chapterFilter: 'all',
  openAnswers: new Set(),
  showAll: false
};

// 50-Q Essay Bank View State
const bankState = {
  chapterFilter: 'all',
  categoryFilter: 'all', // 'all' | 'problem' | 'compare' | 'theory'
  query: '',
  openAnswers: new Set(),
  showAll: false
};

function loadJson(key) {
  try { return JSON.parse(localStorage.getItem(key) || '{}'); }
  catch { return {}; }
}
function saveJson(key, obj) {
  try { localStorage.setItem(key, JSON.stringify(obj)); }
  catch {}
}

function normalize(str = '') {
  return String(str).toLowerCase()
    .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F]/g, '');
}

let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
}

function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons({ attrs: { 'stroke-width': 1.8 } });
  }
}

function renderMath(el) {
  if (!el || typeof window.renderMathInElement !== 'function') return;
  try {
    window.renderMathInElement(el, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
        { left: '\\[', right: '\\]', display: true }
      ],
      throwOnError: false
    });
  } catch {}
}

function updateGlobalProgress() {
  const count = ALL_LESSONS.filter(l => doneMap[l.id]).length;
  const el = document.getElementById('global-progress-text');
  if (el) el.textContent = `${count} / ${ALL_LESSONS.length} ✓`;
}

function getLessonQuestions(lessonId, filter = 'all') {
  const off = ALL_OFFICIAL.filter(q => q.lessonId === lessonId);
  const b50 = ALL_BANK.filter(q => q.lessonId === lessonId);
  if (filter === 'official') return off;
  if (filter === 'bank50') return b50;
  return [...off, ...b50];
}

function getCarouselState(lessonId) {
  if (!carouselState.has(lessonId)) {
    carouselState.set(lessonId, { filter: 'all', index: 0, showAns: false });
  }
  return carouselState.get(lessonId);
}

// ================= HASH ROUTING =================
function parseHash() {
  const raw = (window.location.hash || '').replace(/^#/, '');
  if (!raw) return { mode: 'lessons', lessonId: ALL_LESSONS[0].id };
  const [route, queryStr] = raw.split('?');
  const params = new URLSearchParams(queryStr || '');
  const qId = params.get('q');

  if (route === 'exams') return { mode: 'exams', qId };
  if (route === 'bank50') return { mode: 'bank50', qId };
  if (route.startsWith('lesson-')) {
    const id = route.replace(/^lesson-/, '');
    if (LESSON_MAP.has(id)) return { mode: 'lessons', lessonId: id };
  }
  return { mode: 'lessons', lessonId: ALL_LESSONS[0].id };
}

function setModeUI(mode) {
  activeMode = mode;
  document.querySelectorAll('#mode-tabs .mode-tab').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  const chBar = document.getElementById('chapter-bar-wrap');
  const lesWs = document.getElementById('lessons-workspace');
  const standalone = document.getElementById('standalone-root');
  const mobileBtn = document.getElementById('mobile-nav-btn');

  if (mode === 'lessons') {
    chBar?.classList.remove('hidden');
    lesWs?.classList.remove('hidden');
    standalone?.classList.add('hidden');
    if (mobileBtn) mobileBtn.style.visibility = '';
  } else {
    chBar?.classList.add('hidden');
    lesWs?.classList.add('hidden');
    standalone?.classList.remove('hidden');
    closeDrawer();
    if (mobileBtn) mobileBtn.style.visibility = 'hidden';
  }
}

// ================= SHARED ESSAY CARD HTML =================
function buildQuestionBadges(q) {
  const parts = [];
  if (q.source === 'official') {
    const examCls = q.examId === 'jun2026' ? 'badge-emerald' : 'badge-blue';
    parts.push(`<span class="badge ${examCls}" dir="ltr" style="font-family:'Inter',sans-serif;">${q.examLabel}</span>`);
    parts.push(`<span class="badge badge-amber" dir="ltr" style="font-family:'JetBrains Mono',monospace;">${q.qCode}</span>`);
  } else {
    parts.push(`<span class="badge badge-violet" dir="ltr" style="font-family:'JetBrains Mono',monospace;">سؤال #${String(q.num).padStart(2, '0')}</span>`);
    const cat = CATEGORY_LABELS[q.category] || CATEGORY_LABELS.theory;
    parts.push(`<span class="badge ${cat.cls}">${cat.label}</span>`);
    if (q.priority === 'high') {
      parts.push(`<span class="badge badge-rose">🔥 مهم جداً</span>`);
    }
  }
  if (q.marks) {
    parts.push(`<span class="badge" dir="ltr" style="font-family:'Inter',sans-serif;">${q.marks}</span>`);
  }
  return parts.join('');
}

function buildEssayCardHtml(q, { isOpen, showLessonLink = true, cardDomId = null } = {}) {
  const isPracticed = Boolean(practicedMap[q.id]);
  const les = LESSON_MAP.get(q.lessonId);
  const domIdAttr = cardDomId ? `id="${cardDomId}"` : '';

  return `
    <article ${domIdAttr} class="eq-card ${isPracticed ? 'is-practiced' : ''}" data-qid="${q.id}">
      <div class="eq-meta-row">
        <div class="eq-badges">
          ${buildQuestionBadges(q)}
        </div>
        ${showLessonLink && les ? `
          <button class="btn-link-lesson" data-jump-lesson="${les.id}" title="الانتقال لشرح الدرس">
            <span>📖 ${les.chapterCode} · راجع الشرح ←</span>
          </button>` : ''}
      </div>

      <div class="eq-question-box ltr-box">${q.question}</div>

      <div class="eq-actions-row">
        <div class="eq-actions-left">
          <button class="btn ${isOpen ? 'btn-emerald' : 'btn-primary'}" data-toggle-ans="${q.id}">
            <i data-lucide="${isOpen ? 'eye-off' : 'eye'}" style="width:15px;height:15px;"></i>
            <span>${isOpen ? 'إخفاء الحل النموذجي' : 'أظهر الحل النموذجي'}</span>
          </button>
          <button class="btn ${isPracticed ? 'btn-emerald' : ''}" data-toggle-practiced="${q.id}">
            <i data-lucide="check-circle-2" style="width:15px;height:15px;"></i>
            <span>${isPracticed ? 'تمت المراجعة ✓' : 'علّمه كمراجع'}</span>
          </button>
        </div>
      </div>

      <div class="eq-answer-box ${isOpen ? '' : 'hidden'}" data-ans-body="${q.id}">
        <div class="eq-answer-head">
          <span>✅ الحل النموذجي للامتحان (<span class="en" dir="ltr">Model Answer</span>)</span>
        </div>
        <div class="prose">${q.answer}</div>
        ${q.tip ? `<div class="eq-tip-box"><strong>💡 للحفظ السريع:</strong> ${q.tip}</div>` : ''}
      </div>
    </article>
  `;
}

// ================= LESSONS MODE =================
function renderChapterTabs(activeChapterId) {
  const nav = document.getElementById('chapter-tabs');
  if (!nav) return;
  nav.innerHTML = CHAPTERS.map(ch => {
    const chDone = ch.lessons.filter(l => doneMap[l.id]).length;
    return `
      <button class="ch-tab ${ch.id === activeChapterId ? 'active' : ''}" data-ch="${ch.id}">
        <span class="ch-tab-num">${ch.code}</span>
        <span>${ch.shortTitle}</span>
        <span style="font-size:0.7rem;opacity:0.75;font-family:'JetBrains Mono',monospace;">(${chDone}/${ch.lessons.length})</span>
      </button>`;
  }).join('');

  nav.querySelectorAll('[data-ch]').forEach(btn => {
    btn.addEventListener('click', () => {
      const ch = CHAPTERS.find(c => c.id === btn.dataset.ch);
      if (ch && ch.lessons[0]) goToLesson(ch.lessons[0].id);
    });
  });
}

function renderSidebar(ch, lesson) {
  const sb = document.getElementById('lesson-sidebar');
  if (!sb) return;

  const totalLessonQs = getLessonQuestions(lesson.id, 'all').length;

  const lessonsHtml = ch.lessons.map((l, idx) => {
    const isAct = l.id === lesson.id;
    const isDone = Boolean(doneMap[l.id]);
    const qCount = getLessonQuestions(l.id, 'all').length;
    return `
      <button class="lesson-nav-btn ${isAct ? 'active' : ''}" data-les="${l.id}">
        <div class="lesson-nav-row">
          <span class="lesson-nav-title">${idx + 1}. ${l.title}</span>
          ${isDone ? '<span class="badge badge-emerald" style="padding:0.05rem 0.35rem;">✓</span>' : ''}
        </div>
        <div class="lesson-nav-row">
          <span class="lesson-nav-slides">${l.slides}</span>
          <span class="badge badge-blue" style="padding:0.02rem 0.38rem;font-size:0.68rem;">${qCount} سؤال</span>
        </div>
      </button>`;
  }).join('');

  const tocHtml = (lesson.sections || []).map((sec, idx) => `
    <a class="toc-link" href="javascript:void(0)" data-scroll-sec="sec-${idx + 1}">
      ${idx + 1}. ${sec.tocTitle || sec.title}
    </a>
  `).join('');

  sb.innerHTML = `
    <div class="sidebar-ch-head">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <div class="sidebar-ch-code">${ch.code} · ${ch.lectures}</div>
        <button id="close-drawer-btn" class="icon-btn mobile-only" style="height:28px;padding:0 0.4rem;" aria-label="إغلاق">
          <i data-lucide="x" style="width:15px;height:15px;"></i>
        </button>
      </div>
      <div class="sidebar-ch-title">${ch.title}</div>
      <div class="sidebar-ch-slides">${ch.totalSlides} سلايد رسمي · تغطية شاملة 100%</div>
    </div>

    <div style="display:flex;flex-direction:column;gap:0.45rem;">
      ${lessonsHtml}
    </div>

    <div class="toc-box">
      <div class="toc-label">محتويات هذا الدرس (${lesson.sections.length} أقسام):</div>
      ${tocHtml}
      <a class="toc-link" href="javascript:void(0)" data-scroll-sec="lesson-quiz-carousel" style="color:#93c5fd;font-weight:700;margin-top:0.2rem;">
        📝 أسئلة الدرس المقالية (${totalLessonQs})
      </a>
    </div>
  `;

  sb.querySelectorAll('[data-les]').forEach(btn => {
    btn.addEventListener('click', () => {
      closeDrawer();
      goToLesson(btn.dataset.les);
    });
  });

  sb.querySelectorAll('[data-scroll-sec]').forEach(a => {
    a.addEventListener('click', () => {
      closeDrawer();
      const target = document.getElementById(a.dataset.scrollSec);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  sb.querySelector('#close-drawer-btn')?.addEventListener('click', closeDrawer);
}

function renderLessonCarousel(lessonId) {
  const container = document.getElementById('lesson-quiz-carousel');
  if (!container) return;

  const st = getCarouselState(lessonId);
  const allQs = getLessonQuestions(lessonId, 'all');
  const offCnt = getLessonQuestions(lessonId, 'official').length;
  const b50Cnt = getLessonQuestions(lessonId, 'bank50').length;
  const list = getLessonQuestions(lessonId, st.filter);

  if (st.index >= list.length) st.index = Math.max(0, list.length - 1);
  const currentQ = list[st.index] || null;

  const dotsHtml = list.map((q, i) => `
    <button class="carousel-dot ${i === st.index ? 'active' : ''} ${practicedMap[q.id] ? 'practiced' : ''}"
            data-car-idx="${i}" title="سؤال ${i + 1}">
      ${i + 1}
    </button>
  `).join('');

  container.innerHTML = `
    <div class="carousel-head">
      <div class="carousel-title">
        <i data-lucide="help-circle" style="width:20px;height:20px;color:#60a5fa;"></i>
        <span>الأسئلة المقالية الخاصة بهذا الدرس</span>
        <span class="badge badge-blue">${allQs.length} سؤال</span>
      </div>
      <div class="filter-pills">
        <button class="filter-pill ${st.filter === 'all' ? 'active' : ''}" data-car-filter="all">الكل (${allQs.length})</button>
        <button class="filter-pill ${st.filter === 'official' ? 'active' : ''}" data-car-filter="official">امتحانات رسمية (${offCnt})</button>
        <button class="filter-pill ${st.filter === 'bank50' ? 'active' : ''}" data-car-filter="bank50">بنك الـ 50 (${b50Cnt})</button>
      </div>
    </div>

    ${currentQ ? `
      <div class="carousel-nav-bar">
        <button class="carousel-arrow-btn" id="car-prev-btn" ${st.index === 0 ? 'disabled' : ''}>
          <span>→ السابق</span>
        </button>

        <div class="carousel-counter-group">
          <span class="carousel-counter">سؤال ${st.index + 1} من ${list.length}</span>
          <div class="carousel-dots">${dotsHtml}</div>
        </div>

        <button class="carousel-arrow-btn" id="car-next-btn" ${st.index >= list.length - 1 ? 'disabled' : ''}>
          <span>التالي ←</span>
        </button>
      </div>

      ${buildEssayCardHtml(currentQ, { isOpen: st.showAns, showLessonLink: false })}
    ` : `<div style="padding:1rem;text-align:center;color:#94a3b8;font-size:0.88rem;">لا توجد أسئلة ضمن هذا التصنيف في هذا الدرس.</div>`}
  `;

  // Bind carousel controls
  container.querySelectorAll('[data-car-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
      st.filter = btn.dataset.carFilter;
      st.index = 0;
      st.showAns = false;
      renderLessonCarousel(lessonId);
    });
  });

  container.querySelector('#car-prev-btn')?.addEventListener('click', () => {
    if (st.index > 0) {
      st.index--;
      st.showAns = false;
      renderLessonCarousel(lessonId);
    }
  });

  container.querySelector('#car-next-btn')?.addEventListener('click', () => {
    if (st.index < list.length - 1) {
      st.index++;
      st.showAns = false;
      renderLessonCarousel(lessonId);
    }
  });

  container.querySelectorAll('[data-car-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      st.index = Number(btn.dataset.carIdx);
      st.showAns = false;
      renderLessonCarousel(lessonId);
    });
  });

  container.querySelector('[data-toggle-ans]')?.addEventListener('click', () => {
    st.showAns = !st.showAns;
    renderLessonCarousel(lessonId);
  });

  container.querySelector('[data-toggle-practiced]')?.addEventListener('click', (e) => {
    const qid = e.currentTarget.dataset.togglePracticed;
    togglePracticed(qid);
    renderLessonCarousel(lessonId);
  });

  renderMath(container);
  initIcons();
}

function renderLesson(lessonId) {
  setModeUI('lessons');
  const idx = ALL_LESSONS.findIndex(l => l.id === lessonId);
  const lesson = ALL_LESSONS[idx >= 0 ? idx : 0];
  const ch = CHAPTERS.find(c => c.id === lesson.chapterId);
  const prev = idx > 0 ? ALL_LESSONS[idx - 1] : null;
  const next = idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;
  const isDone = Boolean(doneMap[lesson.id]);
  const lessonQCount = getLessonQuestions(lesson.id, 'all').length;

  renderChapterTabs(ch.id);
  renderSidebar(ch, lesson);
  updateGlobalProgress();

  const root = document.getElementById('lesson-root');
  if (!root) return;

  const sectionsHtml = lesson.sections.map((sec, sIdx) => `
    <section id="sec-${sIdx + 1}" class="sec-card">
      <div class="sec-head">
        <h3 class="sec-title">
          <span class="sec-num">${sIdx + 1}</span>
          <span>${sec.title}</span>
        </h3>
        <span class="badge badge-blue" dir="ltr" style="font-family:'Inter',sans-serif;">${sec.slides}</span>
      </div>
      <div class="prose">${sec.html}</div>
    </section>
  `).join('');

  root.innerHTML = `
    <header class="lesson-hero">
      <div class="lesson-hero-top">
        <div style="display:flex;flex-wrap:wrap;gap:0.4rem;align-items:center;">
          <span class="badge badge-amber">${ch.code} · ${ch.title}</span>
          <span class="badge badge-blue" dir="ltr" style="font-family:'Inter',sans-serif;">${lesson.slides}</span>
          <span class="badge badge-emerald">تغطية 100% للسلايدات</span>
          <button id="jump-carousel-btn" class="badge badge-violet" style="cursor:pointer;">📝 ${lessonQCount} أسئلة مقالية بالأسفل ↓</button>
        </div>
        <button id="toggle-done-btn" class="btn ${isDone ? 'btn-emerald' : ''}">
          <i data-lucide="check-circle-2" style="width:15px;height:15px;"></i>
          <span>${isDone ? 'تم إنهاء الدرس ✓' : 'علّم الدرس كمكتمل'}</span>
        </button>
      </div>
      <h2>${lesson.title}</h2>
      <p class="lesson-hero-sub">${lesson.overview}</p>
    </header>

    ${sectionsHtml}

    <!-- Embedded Per-Lesson Arrow-Navigated Essay Questions Carousel -->
    <section id="lesson-quiz-carousel" class="carousel-card" aria-label="الأسئلة المقالية الخاصة بالدرس"></section>

    <nav class="lesson-footer-nav" aria-label="التنقل بين الدروس">
      ${prev
        ? `<button class="btn" id="prev-lesson-btn">→ السابق: ${prev.chapterCode} · ${prev.title}</button>`
        : '<span></span>'}
      ${next
        ? `<button class="btn btn-primary" id="next-lesson-btn">التالي: ${next.chapterCode} · ${next.title} ←</button>`
        : `<span class="badge badge-emerald" style="padding:0.45rem 0.85rem;font-size:0.84rem;">🎉 وصلت لنهاية المنهج الكامل (260 سلايد)!</span>`}
    </nav>
  `;

  root.querySelector('#toggle-done-btn')?.addEventListener('click', () => {
    if (doneMap[lesson.id]) {
      delete doneMap[lesson.id];
      showToast('تم إلغاء علامة الإكمال');
    } else {
      doneMap[lesson.id] = Date.now();
      showToast('✓ أحسنت! تم تسجيل الدرس كمكتمل');
    }
    saveJson(STORAGE_DONE_KEY, doneMap);
    renderLesson(lesson.id);
  });

  root.querySelector('#jump-carousel-btn')?.addEventListener('click', () => {
    document.getElementById('lesson-quiz-carousel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  root.querySelector('#prev-lesson-btn')?.addEventListener('click', () => goToLesson(prev.id));
  root.querySelector('#next-lesson-btn')?.addEventListener('click', () => goToLesson(next.id));

  renderLessonCarousel(lesson.id);
  renderMath(root);
  initIcons();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

// ================= DEDICATED OFFICIAL EXAMS VIEW (#exams) =================
function renderExamsView(focusQId = null) {
  setModeUI('exams');
  updateGlobalProgress();

  if (focusQId) {
    examsState.examFilter = 'all';
    examsState.chapterFilter = 'all';
    examsState.openAnswers.add(focusQId);
  }

  const root = document.getElementById('standalone-root');
  if (!root) return;

  const juneCount = ALL_OFFICIAL.filter(q => q.examId === 'jun2026').length;
  const decCount = ALL_OFFICIAL.filter(q => q.examId === 'dec2026').length;
  const practicedOfficial = ALL_OFFICIAL.filter(q => practicedMap[q.id]).length;

  const filtered = ALL_OFFICIAL.filter(q => {
    if (examsState.examFilter !== 'all' && q.examId !== examsState.examFilter) return false;
    if (examsState.chapterFilter !== 'all' && q.chapterId !== examsState.chapterFilter) return false;
    return true;
  });

  const chPills = CHAPTERS.map(ch => {
    const cnt = ALL_OFFICIAL.filter(q =>
      (examsState.examFilter === 'all' || q.examId === examsState.examFilter) && q.chapterId === ch.id
    ).length;
    return `<button class="filter-pill ${examsState.chapterFilter === ch.id ? 'active' : ''}" data-ex-ch="${ch.id}">${ch.code} (${cnt})</button>`;
  }).join('');

  const cardsHtml = filtered.map(q =>
    buildEssayCardHtml(q, {
      isOpen: examsState.showAll || examsState.openAnswers.has(q.id),
      showLessonLink: true,
      cardDomId: `card-${q.id}`
    })
  ).join('');

  root.innerHTML = `
    <header class="view-hero">
      <div class="view-stats-row">
        <span class="badge badge-emerald">الامتحانات الرسمية · د. أسماء علي حجر</span>
        <span class="badge badge-blue">إجمالي ${ALL_OFFICIAL.length} سؤال مقالي</span>
        <span class="badge badge-amber">تمت مراجعة ${practicedOfficial} / ${ALL_OFFICIAL.length}</span>
      </div>
      <h2>📝 الامتحانات النهائية الرسمية (محلولة بالكامل)</h2>
      <p>يضم هذا القسم <strong>امتحاني الفاينال الرسميين للدكتورة أسماء علي حجر</strong> (15/06/2026 لـ <span class="en">CCE 313</span> + 26/12/2026 لـ <span class="en">CCE 351/AI</span>) بجميع أسئلتهم المقالية الـ 33 مع الحل النموذجي المنظّم ونقاط الحفظ السريع، وكل سؤال مربوط مباشرةً بدرس الشرح الخاص به.</p>
    </header>

    <section class="filter-toolbar">
      <div class="filter-row">
        <div class="filter-pills">
          <span class="filter-label">الامتحان:</span>
          <button class="filter-pill ${examsState.examFilter === 'all' ? 'active' : ''}" data-ex-id="all">كل الامتحانات (${ALL_OFFICIAL.length})</button>
          <button class="filter-pill ${examsState.examFilter === 'jun2026' ? 'active' : ''}" data-ex-id="jun2026">Final 15/06/2026 · 50 Marks (${juneCount})</button>
          <button class="filter-pill ${examsState.examFilter === 'dec2026' ? 'active' : ''}" data-ex-id="dec2026">Final 26/12/2026 · 40 Marks (${decCount})</button>
        </div>
        <button id="ex-toggle-all-btn" class="btn ${examsState.showAll ? 'btn-emerald' : ''}">
          <i data-lucide="${examsState.showAll ? 'eye-off' : 'eye'}" style="width:15px;height:15px;"></i>
          <span>${examsState.showAll ? 'إخفاء جميع الحلول' : 'إظهار جميع الحلول'}</span>
        </button>
      </div>

      <div class="filter-row">
        <div class="filter-pills">
          <span class="filter-label">الشابتر:</span>
          <button class="filter-pill ${examsState.chapterFilter === 'all' ? 'active' : ''}" data-ex-ch="all">الكل</button>
          ${chPills}
        </div>
        <span style="font-size:0.78rem;color:#94a3b8;">المعروض حالياً: <strong>${filtered.length}</strong> سؤال</span>
      </div>
    </section>

    <section class="eq-list">
      ${cardsHtml || '<div class="sec-card" style="text-align:center;color:#94a3b8;">لا توجد أسئلة مطابقة لهذا الفلتر.</div>'}
    </section>
  `;

  root.querySelectorAll('[data-ex-id]').forEach(btn => {
    btn.addEventListener('click', () => {
      examsState.examFilter = btn.dataset.exId;
      renderExamsView();
    });
  });

  root.querySelectorAll('[data-ex-ch]').forEach(btn => {
    btn.addEventListener('click', () => {
      examsState.chapterFilter = btn.dataset.exCh;
      renderExamsView();
    });
  });

  root.querySelector('#ex-toggle-all-btn')?.addEventListener('click', () => {
    examsState.showAll = !examsState.showAll;
    if (!examsState.showAll) examsState.openAnswers.clear();
    renderExamsView();
  });

  bindCardEvents(root, examsState.openAnswers, () => renderExamsView());
  renderMath(root);
  initIcons();

  if (focusQId) {
    scrollToCard(`card-${focusQId}`);
  } else {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

// ================= DEDICATED 50-Q ESSAY BANK VIEW (#bank50) =================
function renderBank50View(focusQId = null) {
  setModeUI('bank50');
  updateGlobalProgress();

  if (focusQId) {
    bankState.chapterFilter = 'all';
    bankState.categoryFilter = 'all';
    bankState.query = '';
    bankState.openAnswers.add(focusQId);
  }

  const root = document.getElementById('standalone-root');
  if (!root) return;

  const probCnt = ALL_BANK.filter(q => q.category === 'problem').length;
  const cmpCnt = ALL_BANK.filter(q => q.category === 'compare').length;
  const thCnt = ALL_BANK.filter(q => q.category === 'theory').length;
  const practicedBank = ALL_BANK.filter(q => practicedMap[q.id]).length;

  const qNorm = normalize(bankState.query).trim();
  const tokens = qNorm ? qNorm.split(/\s+/).filter(Boolean) : [];

  const filtered = ALL_BANK.filter(q => {
    if (bankState.chapterFilter !== 'all' && q.chapterId !== bankState.chapterFilter) return false;
    if (bankState.categoryFilter !== 'all' && q.category !== bankState.categoryFilter) return false;
    if (tokens.length) {
      const hay = normalize(`${q.question} ${q.answer.replace(/<[^>]+>/g, ' ')} ${q.tip || ''}`);
      if (!tokens.every(t => hay.includes(t))) return false;
    }
    return true;
  });

  const chPills = CHAPTERS.map(ch => {
    const cnt = ALL_BANK.filter(q => q.chapterId === ch.id).length;
    return `<button class="filter-pill ${bankState.chapterFilter === ch.id ? 'active' : ''}" data-bk-ch="${ch.id}">${ch.code} (${cnt})</button>`;
  }).join('');

  const cardsHtml = filtered.map(q =>
    buildEssayCardHtml(q, {
      isOpen: bankState.showAll || bankState.openAnswers.has(q.id),
      showLessonLink: true,
      cardDomId: `card-${q.id}`
    })
  ).join('');

  root.innerHTML = `
    <header class="view-hero bank-hero">
      <div class="view-stats-row">
        <span class="badge badge-violet">بنك الأسئلة المتوقعة · 100% مقالي (بدون MCQ)</span>
        <span class="badge badge-amber">🧮 ${probCnt} مسائل وحسابات</span>
        <span class="badge badge-blue">⚖️ ${cmpCnt} مقارنات</span>
        <span class="badge badge-emerald">تمت مراجعة ${practicedBank} / ${ALL_BANK.length}</span>
      </div>
      <h2>🎯 بنك الـ 50 سؤال مقالي متوقع (بنفس أسلوب د. أسماء)</h2>
      <p>50 سؤالاً مقالياً ومسائل محلولة مصممة تماماً على نفس نسق الدكتورة أسماء علي حجر (<code>Compare / Differentiate / Explain / List / Calculate / Trace</code>)، وتغطي جميع موضوعات الشباتر الـ 6 التي لم ترد بعد في الفاينالين مع الـ 7 مسائل الرياضية والتتبعية الأهم في المنهج.</p>
    </header>

    <section class="filter-toolbar">
      <div class="filter-row">
        <div class="filter-pills">
          <span class="filter-label">النوع:</span>
          <button class="filter-pill ${bankState.categoryFilter === 'all' ? 'active' : ''}" data-bk-cat="all">الكل (${ALL_BANK.length})</button>
          <button class="filter-pill ${bankState.categoryFilter === 'problem' ? 'active' : ''}" data-bk-cat="problem">🧮 مسائل وحسابات (${probCnt})</button>
          <button class="filter-pill ${bankState.categoryFilter === 'compare' ? 'active' : ''}" data-bk-cat="compare">⚖️ مقارنات (${cmpCnt})</button>
          <button class="filter-pill ${bankState.categoryFilter === 'theory' ? 'active' : ''}" data-bk-cat="theory">📚 شرح وتعداد (${thCnt})</button>
        </div>
        <button id="bk-toggle-all-btn" class="btn ${bankState.showAll ? 'btn-emerald' : ''}">
          <i data-lucide="${bankState.showAll ? 'eye-off' : 'eye'}" style="width:15px;height:15px;"></i>
          <span>${bankState.showAll ? 'إخفاء جميع الحلول' : 'إظهار جميع الحلول'}</span>
        </button>
      </div>

      <div class="filter-row">
        <div class="filter-pills">
          <span class="filter-label">الشابتر:</span>
          <button class="filter-pill ${bankState.chapterFilter === 'all' ? 'active' : ''}" data-bk-ch="all">الكل</button>
          ${chPills}
        </div>
        <input id="bk-search-input" class="inline-search-input" type="text" value="${bankState.query.replace(/"/g, '&quot;')}" placeholder="فلترة سريعة داخل الـ 50 سؤال... (Amdahl, SIMD, Napster, Bully)"/>
      </div>
    </section>

    <section class="eq-list" id="bk-list-container">
      ${cardsHtml || '<div class="sec-card" style="text-align:center;color:#94a3b8;">لا توجد أسئلة مطابقة لبحثك.</div>'}
    </section>
  `;

  root.querySelectorAll('[data-bk-cat]').forEach(btn => {
    btn.addEventListener('click', () => {
      bankState.categoryFilter = btn.dataset.bkCat;
      renderBank50View();
    });
  });

  root.querySelectorAll('[data-bk-ch]').forEach(btn => {
    btn.addEventListener('click', () => {
      bankState.chapterFilter = btn.dataset.bkCh;
      renderBank50View();
    });
  });

  root.querySelector('#bk-toggle-all-btn')?.addEventListener('click', () => {
    bankState.showAll = !bankState.showAll;
    if (!bankState.showAll) bankState.openAnswers.clear();
    renderBank50View();
  });

  const searchInp = root.querySelector('#bk-search-input');
  searchInp?.addEventListener('input', (e) => {
    bankState.query = e.target.value;
    const pos = e.target.selectionStart;
    renderBank50View();
    const newInp = document.getElementById('bk-search-input');
    if (newInp) {
      newInp.focus();
      newInp.setSelectionRange(pos, pos);
    }
  });

  bindCardEvents(root, bankState.openAnswers, () => renderBank50View());
  renderMath(root);
  initIcons();

  if (focusQId) {
    scrollToCard(`card-${focusQId}`);
  } else if (!bankState.query) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
}

function bindCardEvents(container, openSet, rerenderFn) {
  container.querySelectorAll('[data-toggle-ans]').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.toggleAns;
      const body = container.querySelector(`[data-ans-body="${qid}"]`);
      const isNowOpen = body?.classList.contains('hidden');
      if (isNowOpen) {
        openSet.add(qid);
        body.classList.remove('hidden');
        btn.classList.remove('btn-primary');
        btn.classList.add('btn-emerald');
        btn.innerHTML = `<i data-lucide="eye-off" style="width:15px;height:15px;"></i><span>إخفاء الحل النموذجي</span>`;
        renderMath(body);
        initIcons();
      } else {
        openSet.delete(qid);
        body?.classList.add('hidden');
        btn.classList.remove('btn-emerald');
        btn.classList.add('btn-primary');
        btn.innerHTML = `<i data-lucide="eye" style="width:15px;height:15px;"></i><span>أظهر الحل النموذجي</span>`;
        initIcons();
      }
    });
  });

  container.querySelectorAll('[data-toggle-practiced]').forEach(btn => {
    btn.addEventListener('click', () => {
      togglePracticed(btn.dataset.togglePracticed);
      rerenderFn();
    });
  });

  container.querySelectorAll('[data-jump-lesson]').forEach(btn => {
    btn.addEventListener('click', () => {
      goToLesson(btn.dataset.jumpLesson);
    });
  });
}

function togglePracticed(qid) {
  if (practicedMap[qid]) {
    delete practicedMap[qid];
    showToast('تم إلغاء علامة المراجعة');
  } else {
    practicedMap[qid] = Date.now();
    showToast('✓ ممتاز! تم تسجيل السؤال كمراجع');
  }
  saveJson(STORAGE_PRACTICED_KEY, practicedMap);
}

function scrollToCard(domId) {
  setTimeout(() => {
    const el = document.getElementById(domId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      el.classList.add('highlight-pulse');
      setTimeout(() => el.classList.remove('highlight-pulse'), 2200);
    }
  }, 60);
}

// ================= NAVIGATION HELPERS =================
function goToLesson(lessonId, secAnchor = null) {
  activeLessonId = lessonId;
  const targetHash = `#lesson-${lessonId}`;
  if (window.location.hash !== targetHash) {
    history.replaceState(null, '', targetHash);
  }
  renderLesson(lessonId);
  if (secAnchor) {
    setTimeout(() => {
      const el = document.getElementById(secAnchor);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  }
}

function goToExams(focusQId = null) {
  const targetHash = focusQId ? `#exams?q=${focusQId}` : '#exams';
  if (window.location.hash !== targetHash) {
    history.replaceState(null, '', targetHash);
  }
  renderExamsView(focusQId);
}

function goToBank50(focusQId = null) {
  const targetHash = focusQId ? `#bank50?q=${focusQId}` : '#bank50';
  if (window.location.hash !== targetHash) {
    history.replaceState(null, '', targetHash);
  }
  renderBank50View(focusQId);
}

function applyRoute() {
  const r = parseHash();
  if (r.mode === 'exams') renderExamsView(r.qId || null);
  else if (r.mode === 'bank50') renderBank50View(r.qId || null);
  else {
    activeLessonId = r.lessonId || activeLessonId;
    renderLesson(activeLessonId);
  }
}

// ================= MOBILE DRAWER =================
function openDrawer() {
  document.getElementById('lesson-sidebar')?.classList.add('open');
  document.getElementById('drawer-backdrop')?.classList.add('open');
}
function closeDrawer() {
  document.getElementById('lesson-sidebar')?.classList.remove('open');
  document.getElementById('drawer-backdrop')?.classList.remove('open');
}

// ================= GLOBAL BILINGUAL SEARCH (SECTIONS + EXAMS + BANK 50) =================
const SEARCH_INDEX = [];
for (const l of ALL_LESSONS) {
  l.sections.forEach((sec, idx) => {
    const plain = sec.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    SEARCH_INDEX.push({
      kind: 'lesson',
      lessonId: l.id,
      secId: `sec-${idx + 1}`,
      badgeText: l.chapterCode,
      badgeCls: 'badge-blue',
      title: sec.title,
      sub: `شرح · ${l.chapterCode} · ${l.title}`,
      haystack: normalize(`${l.chapterCode} ${l.title} ${sec.title} ${sec.slides} ${plain}`)
    });
  });
}
for (const q of ALL_OFFICIAL) {
  const plain = q.answer.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  SEARCH_INDEX.push({
    kind: 'official',
    qId: q.id,
    badgeText: q.qCode,
    badgeCls: 'badge-emerald',
    title: q.question,
    sub: `امتحان رسمي · ${q.examLabel} · ${q.marks}`,
    haystack: normalize(`${q.examLabel} ${q.qCode} ${q.chapterId} ${q.question} ${plain} ${q.tip || ''}`)
  });
}
for (const q of ALL_BANK) {
  const plain = q.answer.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  SEARCH_INDEX.push({
    kind: 'bank50',
    qId: q.id,
    badgeText: `#${q.num}`,
    badgeCls: 'badge-violet',
    title: q.question,
    sub: `بنك 50 مقالي · ${q.chapterId.toUpperCase()} · ${q.marks}`,
    haystack: normalize(`${q.chapterId} ${q.category} ${q.question} ${plain} ${q.tip || ''}`)
  });
}

function setupSearch() {
  const modal = document.getElementById('search-modal');
  const input = document.getElementById('search-input');
  const results = document.getElementById('search-results');

  function renderHits(raw) {
    const q = normalize(raw).trim();
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const hits = tokens.length
      ? SEARCH_INDEX.filter(item => tokens.every(t => item.haystack.includes(t))).slice(0, 20)
      : SEARCH_INDEX.slice(0, 12);

    if (!hits.length) {
      results.innerHTML = `<div style="padding:1.5rem;text-align:center;color:#94a3b8;font-size:0.88rem;">لا توجد نتائج مطابقة — جرّب كلمة مثل <span class="en" dir="ltr">Amdahl</span> أو <span class="en" dir="ltr">Lamport</span> أو <span class="en" dir="ltr">Bully</span> أو «تزامن».</div>`;
      return;
    }

    results.innerHTML = hits.map((h, i) => `
      <div class="search-hit" data-hit-idx="${i}">
        <div style="min-width:0;">
          <div style="font-size:0.86rem;font-weight:700;color:#f1f5f9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${h.title}</div>
          <div style="font-size:0.75rem;color:#94a3b8;">${h.sub}</div>
        </div>
        <span class="badge ${h.badgeCls}" style="flex-shrink:0;">${h.badgeText}</span>
      </div>`).join('');

    results.querySelectorAll('[data-hit-idx]').forEach(el => {
      el.addEventListener('click', () => {
        const hit = hits[Number(el.dataset.hitIdx)];
        closeSearch();
        if (hit.kind === 'lesson') goToLesson(hit.lessonId, hit.secId);
        else if (hit.kind === 'official') goToExams(hit.qId);
        else if (hit.kind === 'bank50') goToBank50(hit.qId);
      });
    });
  }

  function openSearch() {
    modal.classList.remove('hidden');
    input.value = '';
    renderHits('');
    setTimeout(() => input.focus(), 20);
  }
  function closeSearch() { modal.classList.add('hidden'); }

  document.getElementById('open-search-btn')?.addEventListener('click', openSearch);
  input?.addEventListener('input', () => renderHits(input.value));
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeSearch(); });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) openSearch();
      else closeSearch();
    } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeSearch();
    }
  });
}

// ================= BOOTSTRAP =================
document.querySelectorAll('#mode-tabs .mode-tab').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    if (mode === 'lessons') goToLesson(activeLessonId);
    else if (mode === 'exams') goToExams();
    else if (mode === 'bank50') goToBank50();
  });
});

document.getElementById('mobile-nav-btn')?.addEventListener('click', openDrawer);
document.getElementById('drawer-backdrop')?.addEventListener('click', closeDrawer);
window.addEventListener('hashchange', applyRoute);

setupSearch();
window.addEventListener('DOMContentLoaded', applyRoute);
window.addEventListener('load', () => {
  renderMath(document.getElementById('lesson-root'));
  renderMath(document.getElementById('standalone-root'));
  initIcons();
});
