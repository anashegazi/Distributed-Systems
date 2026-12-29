/**
 * Distributed Systems (CCE4131) — Complete Study App Engine
 * Hash routing (#lesson-ch1-1), Chapter Tabs, Lesson Sidebar + In-Lesson TOC,
 * Bilingual Instant Search (Ctrl+K), KaTeX math, and LocalStorage completion tracking.
 */

import { CHAPTERS } from '../data/chapters.js';

const STORAGE_KEY = 'ds_cce4131_done_v1';

const ALL_LESSONS = [];
for (const ch of CHAPTERS) {
  for (const les of ch.lessons) {
    ALL_LESSONS.push({ ...les, chapterId: ch.id, chapterCode: ch.code, chapterTitle: ch.title });
  }
}

let doneMap = loadDone();
let activeLessonId = parseHash() || ALL_LESSONS[0].id;

function loadDone() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
  catch { return {}; }
}

function saveDone() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(doneMap)); }
  catch {}
}

function parseHash() {
  const h = (window.location.hash || '').replace(/^#/, '');
  if (h.startsWith('lesson-')) {
    const id = h.replace(/^lesson-/, '');
    if (ALL_LESSONS.some(l => l.id === id)) return id;
  }
  return null;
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

  const lessonsHtml = ch.lessons.map((l, idx) => {
    const isAct = l.id === lesson.id;
    const isDone = Boolean(doneMap[l.id]);
    return `
      <button class="lesson-nav-btn ${isAct ? 'active' : ''}" data-les="${l.id}">
        <div class="lesson-nav-row">
          <span class="lesson-nav-title">${idx + 1}. ${l.title}</span>
          ${isDone ? '<span class="badge badge-emerald" style="padding:0.05rem 0.35rem;">✓</span>' : ''}
        </div>
        <span class="lesson-nav-slides">${l.slides}</span>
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

function renderLesson(lessonId) {
  const idx = ALL_LESSONS.findIndex(l => l.id === lessonId);
  const lesson = ALL_LESSONS[idx >= 0 ? idx : 0];
  const ch = CHAPTERS.find(c => c.id === lesson.chapterId);
  const prev = idx > 0 ? ALL_LESSONS[idx - 1] : null;
  const next = idx < ALL_LESSONS.length - 1 ? ALL_LESSONS[idx + 1] : null;
  const isDone = Boolean(doneMap[lesson.id]);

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
    saveDone();
    renderLesson(lesson.id);
  });

  root.querySelector('#prev-lesson-btn')?.addEventListener('click', () => goToLesson(prev.id));
  root.querySelector('#next-lesson-btn')?.addEventListener('click', () => goToLesson(next.id));

  renderMath(root);
  initIcons();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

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

// Mobile Drawer
function openDrawer() {
  document.getElementById('lesson-sidebar')?.classList.add('open');
  document.getElementById('drawer-backdrop')?.classList.add('open');
}
function closeDrawer() {
  document.getElementById('lesson-sidebar')?.classList.remove('open');
  document.getElementById('drawer-backdrop')?.classList.remove('open');
}

// Global Bilingual Search
const SEARCH_INDEX = [];
for (const l of ALL_LESSONS) {
  l.sections.forEach((sec, idx) => {
    const plain = sec.html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    SEARCH_INDEX.push({
      lessonId: l.id,
      secId: `sec-${idx + 1}`,
      chapterCode: l.chapterCode,
      lessonTitle: l.title,
      secTitle: sec.title,
      slides: sec.slides,
      snippet: plain.slice(0, 120) + '…',
      haystack: normalize(`${l.chapterCode} ${l.title} ${sec.title} ${sec.slides} ${plain}`)
    });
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
      ? SEARCH_INDEX.filter(item => tokens.every(t => item.haystack.includes(t))).slice(0, 18)
      : SEARCH_INDEX.slice(0, 10);

    if (!hits.length) {
      results.innerHTML = `<div style="padding:1.5rem;text-align:center;color:#94a3b8;font-size:0.88rem;">لا توجد نتائج مطابقة — جرّب كلمة أخرى مثل <span class="en" dir="ltr">Flynn</span> أو <span class="en" dir="ltr">Lamport</span> أو «شفافية».</div>`;
      return;
    }

    results.innerHTML = hits.map(h => `
      <div class="search-hit" data-hit-les="${h.lessonId}" data-hit-sec="${h.secId}">
        <div style="min-width:0;">
          <div style="font-size:0.88rem;font-weight:700;color:#f1f5f9;">${h.secTitle}</div>
          <div style="font-size:0.76rem;color:#94a3b8;">${h.chapterCode} · ${h.lessonTitle} · <span dir="ltr">${h.slides}</span></div>
        </div>
        <span class="badge badge-blue">${h.chapterCode}</span>
      </div>`).join('');

    results.querySelectorAll('[data-hit-les]').forEach(el => {
      el.addEventListener('click', () => {
        closeSearch();
        goToLesson(el.dataset.hitLes, el.dataset.hitSec);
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

document.getElementById('mobile-nav-btn')?.addEventListener('click', openDrawer);
document.getElementById('drawer-backdrop')?.addEventListener('click', closeDrawer);
window.addEventListener('hashchange', () => {
  const nextId = parseHash();
  if (nextId && nextId !== activeLessonId) {
    activeLessonId = nextId;
    renderLesson(activeLessonId);
  }
});

setupSearch();
window.addEventListener('DOMContentLoaded', () => renderLesson(activeLessonId));
window.addEventListener('load', () => {
  renderMath(document.getElementById('lesson-root'));
  initIcons();
});
