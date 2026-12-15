import { BOOK_META, chapters } from '../data/chapters.js';

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function renderChapterBody(markdown) {
  const blocks = markdown.trim().split(/\n\n+/);
  let firstParagraphDone = false;

  return blocks
    .map((block) => {
      const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
      const isQuote = lines.every((l) => l.startsWith('>'));

      if (isQuote) {
        const rows = lines
          .map((l) => {
            const clean = l.replace(/^>\s?/, '').replace(/\s+$/, '');
            const parts = clean.split(' / ');
            if (parts.length === 2) {
              return `
                <div class="poem-line">
                  <span class="poem-en">${escapeHtml(parts[0].trim())}</span>
                  <span class="poem-zh">${escapeHtml(parts[1].trim())}</span>
                </div>`;
            }
            return `<div class="poem-line"><span class="poem-en">${escapeHtml(clean)}</span></div>`;
          })
          .join('');
        return `<blockquote class="poem-block">${rows}</blockquote>`;
      }

      const text = escapeHtml(lines.join(''));
      if (!firstParagraphDone && text.length > 0) {
        firstParagraphDone = true;
        const firstChar = Array.from(text)[0];
        const rest = text.slice(firstChar.length);
        return `<p class="has-drop-cap"><span class="drop-cap">${firstChar}</span>${rest}</p>`;
      }
      return `<p>${text}</p>`;
    })
    .join('');
}

const ESSAY_ORNAMENT = `
  <svg width="88" height="10" viewBox="0 0 88 10" aria-hidden="true">
    <line x1="0" y1="5" x2="36" y2="5" stroke="currentColor" stroke-width="0.75" />
    <polygon points="44,1.5 48,5 44,8.5 40,5" fill="none" stroke="currentColor" stroke-width="0.8" />
    <line x1="52" y1="5" x2="88" y2="5" stroke="currentColor" stroke-width="0.75" />
  </svg>
`;

const FINALE_ORNAMENT = `
  <svg width="132" height="14" viewBox="0 0 132 14" aria-hidden="true">
    <line x1="0" y1="7" x2="46" y2="7" stroke="currentColor" stroke-width="0.75" />
    <circle cx="53" cy="7" r="1.4" fill="currentColor" />
    <polygon points="66,2 72,7 66,12 60,7" fill="none" stroke="currentColor" stroke-width="0.85" />
    <circle cx="66" cy="7" r="1.3" fill="currentColor" />
    <circle cx="79" cy="7" r="1.4" fill="currentColor" />
    <line x1="86" y1="7" x2="132" y2="7" stroke="currentColor" stroke-width="0.75" />
  </svg>
`;

export function createReader({
  chapter,
  getTheme,
  setTheme,
  getSize,
  setSize,
  onNavigate,
}) {
  const idx = chapters.findIndex((c) => c.id === chapter.id);
  const prevChapter = idx > 0 ? chapters[idx - 1] : null;
  const nextChapter = idx < chapters.length - 1 ? chapters[idx + 1] : null;
  const isPostscript = chapter.region === 'all';

  localStorage.setItem('bc-last-chapter', chapter.id);

  const shell = document.createElement('div');
  shell.className = 'reader-shell';

  const tocMarkup = chapters
    .map(
      (c) => `
      <li class="sidebar-item${c.id === chapter.id ? ' is-current' : ''}${
        c.region === 'all' ? ' is-postscript' : ''
      }">
        <button type="button" class="sidebar-link" data-target="${c.id}">
          <span class="sidebar-index">${c.index}</span>
          <span>${c.title}</span>
        </button>
      </li>`
    )
    .join('');

  shell.innerHTML = `
    <header class="reader-topbar">
      <div class="topbar-left">
        <button type="button" class="topbar-home" data-home>${BOOK_META.title}</button>
        <span class="topbar-sep">/</span>
        <button type="button" class="topbar-chapter-btn" data-open-drawer aria-label="打开目录">
          ${chapter.index} · ${chapter.title}
        </button>
      </div>
      <div class="topbar-right">
        <button type="button" class="aa-trigger" aria-expanded="false" aria-label="阅读设置">Aa</button>
        <div class="aa-popover" role="dialog" aria-label="字号与主题设置">
          <div class="aa-row">
            <span class="aa-label">字号</span>
            <div class="aa-group">
              <button type="button" class="aa-opt" data-size-opt="standard">标准</button>
              <button type="button" class="aa-opt" data-size-opt="large">大</button>
            </div>
          </div>
          <div class="aa-row">
            <span class="aa-label">纸墨</span>
            <div class="aa-group">
              <button type="button" class="aa-opt" data-theme-opt="light">纸</button>
              <button type="button" class="aa-opt" data-theme-opt="dark">墨</button>
            </div>
          </div>
        </div>
      </div>
    </header>

    <aside class="reader-sidebar" aria-label="章节目录">
      <ol class="sidebar-list">${tocMarkup}</ol>
    </aside>

    <div class="drawer-backdrop"></div>
    <nav class="reader-drawer" aria-label="移动端目录">
      <div class="drawer-header">
        <button type="button" class="drawer-title" data-home>${BOOK_META.title}</button>
        <button type="button" class="drawer-close" data-close-drawer>关闭</button>
      </div>
      <ol class="sidebar-list">${tocMarkup}</ol>
    </nav>

    <article class="reader-article">
      <header class="chapter-header">
        <p class="chapter-subtitle">${chapter.subtitle}</p>
        <h1 class="chapter-title">${chapter.title}</h1>
        <p class="chapter-date">${chapter.date}</p>
      </header>

      <div class="chapter-body">
        ${renderChapterBody(chapter.content)}
      </div>

      <div class="chapter-ornament">
        ${isPostscript ? FINALE_ORNAMENT : ESSAY_ORNAMENT}
      </div>

      ${
        isPostscript
          ? `<div class="postscript-closing">英伦十记　完<br />二〇二六年十二月四日</div>`
          : ''
      }

      <nav class="chapter-nav" aria-label="上下篇导航">
        <div>
          ${
            prevChapter
              ? `<button type="button" class="chapter-nav-btn" data-target="${prevChapter.id}">
                  <span class="nav-dir">← 上一篇</span>
                  <span class="nav-title">${prevChapter.title}</span>
                </button>`
              : `<button type="button" class="chapter-nav-btn" data-home>
                  <span class="nav-dir">← 返回</span>
                  <span class="nav-title">扉页</span>
                </button>`
          }
        </div>
        <div>
          ${
            nextChapter
              ? `<button type="button" class="chapter-nav-btn is-next" data-target="${nextChapter.id}">
                  <span class="nav-dir">下一篇 →</span>
                  <span class="nav-title">${nextChapter.title}</span>
                </button>`
              : `<button type="button" class="chapter-nav-btn is-next" data-home>
                  <span class="nav-dir">终章 →</span>
                  <span class="nav-title">返回扉页</span>
                </button>`
          }
        </div>
      </nav>

      <footer class="reader-colophon">${BOOK_META.copyright}</footer>
    </article>
  `;

  // Wire navigation buttons
  shell.querySelectorAll('[data-home]').forEach((btn) => {
    btn.addEventListener('click', () => onNavigate('#/'));
  });
  shell.querySelectorAll('[data-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeDrawer();
      onNavigate(`#/${btn.dataset.target}`);
    });
  });

  // Aa popover
  const aaTrigger = shell.querySelector('.aa-trigger');
  const aaPopover = shell.querySelector('.aa-popover');

  function syncAaState() {
    const curTheme = getTheme();
    const curSize = getSize();
    shell.querySelectorAll('[data-theme-opt]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.themeOpt === curTheme);
    });
    shell.querySelectorAll('[data-size-opt]').forEach((b) => {
      b.classList.toggle('is-selected', b.dataset.sizeOpt === curSize);
    });
  }
  syncAaState();

  function setPopover(open) {
    aaPopover.classList.toggle('is-open', open);
    aaTrigger.setAttribute('aria-expanded', String(open));
  }

  aaTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    setPopover(!aaPopover.classList.contains('is-open'));
  });

  shell.querySelectorAll('[data-theme-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setTheme(btn.dataset.themeOpt);
      syncAaState();
    });
  });

  shell.querySelectorAll('[data-size-opt]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setSize(btn.dataset.sizeOpt);
      syncAaState();
    });
  });

  const onDocClick = (e) => {
    if (!aaPopover.contains(e.target) && e.target !== aaTrigger) {
      setPopover(false);
    }
  };
  document.addEventListener('click', onDocClick);

  // Mobile drawer
  const drawer = shell.querySelector('.reader-drawer');
  const backdrop = shell.querySelector('.drawer-backdrop');

  function openDrawer() {
    drawer.classList.add('is-open');
    backdrop.classList.add('is-open');
  }

  function closeDrawer() {
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
  }

  shell.querySelector('[data-open-drawer]').addEventListener('click', openDrawer);
  shell.querySelector('[data-close-drawer]').addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  // Scroll behavior: quiet sidebar fade + auto-hide topbar
  const topbar = shell.querySelector('.reader-topbar');
  const sidebar = shell.querySelector('.reader-sidebar');
  let lastY = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    sidebar.classList.toggle('is-dimmed', y > 120);

    if (y > 140 && y > lastY + 8) {
      topbar.classList.add('is-hidden');
      setPopover(false);
    } else if (y < lastY - 8 || y <= 80) {
      topbar.classList.remove('is-hidden');
    }
    lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  // Keyboard shortcuts: Left / Right / Escape
  const onKeyDown = (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape') {
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      } else if (aaPopover.classList.contains('is-open')) {
        setPopover(false);
      } else {
        onNavigate('#/');
      }
    } else if (e.key === 'ArrowLeft' && prevChapter) {
      onNavigate(`#/${prevChapter.id}`);
    } else if (e.key === 'ArrowRight' && nextChapter) {
      onNavigate(`#/${nextChapter.id}`);
    }
  };
  window.addEventListener('keydown', onKeyDown);

  function destroy() {
    document.removeEventListener('click', onDocClick);
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('keydown', onKeyDown);
  }

  return { element: shell, destroy };
}
