import { MAP_REGIONS, MAP_VIEWBOX, JOURNEY_PATH } from '../data/regions.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

export function createCoverMap({ mapUrl, onHoverRegion, onSelectRegion }) {
  const wrap = document.createElement('div');
  wrap.className = 'cover-map-wrap';

  const img = document.createElement('img');
  img.className = 'map-base';
  img.src = mapUrl;
  img.alt = '大不列颠铜版水墨舆图';
  img.decoding = 'async';
  wrap.appendChild(img);

  const svg = el('svg', {
    class: 'map-overlay',
    viewBox: `0 0 ${MAP_VIEWBOX.width} ${MAP_VIEWBOX.height}`,
    role: 'img',
    'aria-label': '英伦十记地理区域图',
  });

  // Soft ink-wash blur filter
  const defs = el('defs');
  const filter = el('filter', {
    id: 'ink-wash-blur',
    x: '-40%',
    y: '-40%',
    width: '180%',
    height: '180%',
  });
  filter.appendChild(el('feGaussianBlur', { stdDeviation: '22' }));
  defs.appendChild(filter);
  svg.appendChild(defs);

  // Journey hairline path (visible on postscript hover)
  const journey = el('path', {
    class: 'journey-path',
    d: JOURNEY_PATH,
  });
  svg.appendChild(journey);

  const regionGroups = new Map();

  for (const r of MAP_REGIONS) {
    const g = el('g', {
      class: 'map-region',
      'data-region': r.id,
      tabindex: '0',
      role: 'button',
      'aria-label': `${r.cn} ${r.en}`,
    });

    // Organic blurred ink wash ellipses
    const washGroup = el('g', { filter: 'url(#ink-wash-blur)' });
    r.wash.forEach((w, idx) => {
      washGroup.appendChild(
        el('ellipse', {
          class: idx === 0 ? 'region-wash' : 'region-core',
          cx: w.cx,
          cy: w.cy,
          rx: w.rx,
          ry: w.ry,
          transform: `rotate(${w.rot} ${w.cx} ${w.cy})`,
        })
      );
    });
    g.appendChild(washGroup);

    // Transparent hit area
    const hit = el('ellipse', {
      cx: r.hit.cx,
      cy: r.hit.cy,
      rx: r.hit.rx,
      ry: r.hit.ry,
      transform: `rotate(${r.hit.rot} ${r.hit.cx} ${r.hit.cy})`,
      fill: 'transparent',
    });
    g.appendChild(hit);

    // Vermilion anchor dots
    for (const [dx, dy] of r.dots) {
      g.appendChild(
        el('circle', {
          class: 'region-dot-halo',
          cx: dx,
          cy: dy,
          r: 13,
        })
      );
      g.appendChild(
        el('circle', {
          class: 'region-dot',
          cx: dx,
          cy: dy,
          r: 5.5,
        })
      );
    }

    // Quiet bilingual label
    const labelCn = el('text', {
      class: 'region-label',
      x: r.label.x,
      y: r.label.y,
      'text-anchor': r.label.anchor,
    });
    labelCn.textContent = r.cn;
    g.appendChild(labelCn);

    const labelEn = el('text', {
      class: 'region-label-en',
      x: r.label.x,
      y: r.label.y + 28,
      'text-anchor': r.label.anchor,
    });
    labelEn.textContent = r.en;
    g.appendChild(labelEn);

    g.addEventListener('mouseenter', () => onHoverRegion(r.id));
    g.addEventListener('mouseleave', () => onHoverRegion(null));
    g.addEventListener('focus', () => onHoverRegion(r.id));
    g.addEventListener('blur', () => onHoverRegion(null));
    g.addEventListener('click', () => onSelectRegion(r.chapterId));
    g.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelectRegion(r.chapterId);
      }
    });

    svg.appendChild(g);
    regionGroups.set(r.id, g);
  }

  wrap.appendChild(svg);

  function setActiveRegion(regionId) {
    const isJourney = regionId === 'all';
    svg.classList.toggle('is-journey', isJourney);
    for (const [id, g] of regionGroups.entries()) {
      g.classList.toggle('is-active', !isJourney && id === regionId);
    }
  }

  return { element: wrap, setActiveRegion };
}
