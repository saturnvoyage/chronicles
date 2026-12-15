import './styles/theme.css';
import './styles/cover.css';
import './styles/reader.css';
import { BOOK_META, chapters } from './data/chapters.js';
import { createCoverMap } from './components/CoverMap.js';
import { createReader } from './components/Reader.js';

const app = document.querySelector('#app');
const mapUrl = `${import.meta.env.BASE_URL}map-gb.webp`;
let cleanupView = null;

function getTheme() {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
}

function syncThemeColor(theme) {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#191a1c' : '#f6f4ee');
  }
}

function setTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  syncThemeColor(theme);
  localStorage.setItem('bc-theme', theme);
  const btn = document.querySelector('.theme-toggle');
  if (btn) btn.textContent = theme === 'dark' ? '纸' : '墨';
}

syncThemeColor(getTheme());

function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark');
}

function getSize() {
  return document.documentElement.getAttribute('data-size') === 'large' ? 'large' : 'standard';
}

function setSize(size) {
  if (size === 'large') {
    document.documentElement.setAttribute('data-size', 'large');
  } else {
    document.documentElement.removeAttribute('data-size');
  }
  localStorage.setItem('bc-size', size);
}

function navigateTo(hash) {
  window.location.hash = hash;
}

function renderCover() {
  document.title = `${BOOK_META.title} — ${BOOK_META.author}`;
  app.innerHTML = '';

  const shell = document.createElement('div');
  shell.className = 'cover-shell';

  const topbar = document.createElement('div');
  topbar.className = 'cover-topbar';
  const themeBtn = document.createElement('button');
  themeBtn.type = 'button';
  themeBtn.className = 'theme-toggle';
  themeBtn.setAttribute('aria-label', '切换日夜模式');
  themeBtn.textContent = getTheme() === 'dark' ? '纸' : '墨';
  themeBtn.addEventListener('click', toggleTheme);
  topbar.appendChild(themeBtn);
  shell.appendChild(topbar);

  const grid = document.createElement('main');
  grid.className = 'cover-grid';

  const left = document.createElement('section');
  left.className = 'cover-left';

  const header = document.createElement('header');
  header.className = 'cover-header';
  header.innerHTML = `
    <h1 class="book-title">${BOOK_META.title}</h1>
    <p class="book-byline">by ${BOOK_META.author} · ${BOOK_META.year}</p>
  `;
  left.appendChild(header);

  const tocList = document.createElement('ol');
  tocList.className = 'toc-list';

  const tocItems = [];
  let coverMap = null;

  function setHoverRegion(regionId) {
    tocList.classList.toggle('has-active', Boolean(regionId));
    for (const { el, chapter } of tocItems) {
      const match =
        regionId === 'all'
          ? chapter.region === 'all'
          : Boolean(regionId) && chapter.region === regionId;
      el.classList.toggle('is-active', match);
    }
    if (coverMap) coverMap.setActiveRegion(regionId);
  }

  for (const chapter of chapters) {
    const li = document.createElement('li');
    li.className = `toc-item${chapter.region === 'all' ? ' is-postscript' : ''}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'toc-link';
    btn.innerHTML = `
      <span class="toc-index">${chapter.index}</span>
      <span class="toc-title">${chapter.title}</span>
      <span class="toc-date">${chapter.date}</span>
    `;

    btn.addEventListener('mouseenter', () => setHoverRegion(chapter.region));
    btn.addEventListener('mouseleave', () => setHoverRegion(null));
    btn.addEventListener('focus', () => setHoverRegion(chapter.region));
    btn.addEventListener('blur', () => setHoverRegion(null));
    btn.addEventListener('click', () => navigateTo(`#/${chapter.id}`));

    li.appendChild(btn);
    tocList.appendChild(li);
    tocItems.push({ el: li, chapter });
  }

  left.appendChild(tocList);
  grid.appendChild(left);

  coverMap = createCoverMap({
    mapUrl,
    onHoverRegion: setHoverRegion,
    onSelectRegion: (chapterId) => navigateTo(`#/${chapterId}`),
  });
  grid.appendChild(coverMap.element);

  shell.appendChild(grid);

  const colophon = document.createElement('footer');
  colophon.className = 'cover-colophon';
  colophon.textContent = BOOK_META.copyright;
  shell.appendChild(colophon);

  app.appendChild(shell);
  window.scrollTo(0, 0);
}

function renderReader(chapter) {
  document.title = `${chapter.title} · ${BOOK_META.title}`;
  app.innerHTML = '';

  const reader = createReader({
    chapter,
    getTheme,
    setTheme,
    getSize,
    setSize,
    onNavigate: navigateTo,
  });

  app.appendChild(reader.element);
  cleanupView = reader.destroy;
  window.scrollTo(0, 0);
}

function handleRoute() {
  if (cleanupView) {
    cleanupView();
    cleanupView = null;
  }
  const hash = window.location.hash.replace(/^#\/?/, '');
  const chapter = chapters.find((c) => c.id === hash);
  if (chapter) {
    renderReader(chapter);
  } else {
    renderCover();
  }
}

window.addEventListener('hashchange', handleRoute);
handleRoute();
