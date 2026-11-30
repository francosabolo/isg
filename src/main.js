import { cases, exampleCase, gallery, projects, provinces } from './data.js';

const CONTACT_EMAIL = 'hugo@isg.com.ar';
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Año actual
document.getElementById('yearSpan').textContent = new Date().getFullYear();

// Header: transparente sobre el hero, sólido al hacer scroll
const header = document.getElementById('siteHeader');
const hero = document.getElementById('inicio');
const waFloat = document.getElementById('waFloat');
new IntersectionObserver(([e]) => {
  header.dataset.scrolled = String(!e.isIntersecting);
  waFloat.dataset.visible = String(!e.isIntersecting);
}, { rootMargin: '-80px 0px 0px 0px', threshold: 0.02 }).observe(hero.querySelector('h1'));

// Menú móvil
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const setMenu = (open) => {
  mobileMenu.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', String(open));
  if (open) header.dataset.scrolled = 'true';
};
menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

// Contador de m² instalados
const counter = document.getElementById('m2Counter');
const fmt = new Intl.NumberFormat('es-AR');
if (counter && !reduceMotion) {
  const target = Number(counter.dataset.target);
  const duration = 2200;
  const start = performance.now() + 900;
  counter.textContent = '0';
  const tick = (now) => {
    const t = Math.min(1, Math.max(0, (now - start) / duration));
    const eased = 1 - Math.pow(1 - t, 4);
    counter.textContent = fmt.format(Math.round(target * eased));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

// Videos: sólo se reproducen cuando están en pantalla
const videos = [document.getElementById('heroVideo'), document.getElementById('qualityVideo')].filter(Boolean);
if (reduceMotion) {
  videos.forEach((v) => {
    v.removeAttribute('autoplay');
    v.pause();
  });
} else {
  const vio = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) target.play().catch(() => {});
      else target.pause();
    });
  }, { threshold: 0.15 });
  videos.forEach((v) => vio.observe(v));
}

// Galería de obras: mosaico + lightbox
const SPANS = [
  'col-span-2 row-span-2',
  '',
  '',
  'row-span-2',
  '',
  'col-span-2 lg:col-span-1',
  '',
  'col-span-2',
  '',
  '',
  'col-span-2 lg:col-span-1',
  'col-span-2 lg:col-span-4',
];
const galleryGrid = document.getElementById('galleryGrid');
galleryGrid.innerHTML = gallery
  .map(
    (g, i) => `
    <button type="button" data-index="${i}" class="group relative overflow-hidden bg-petroleo-900 text-left cursor-zoom-in rounded-sm ${SPANS[i] || ''}">
      <img src="/img/${g.file}" alt="${escapeHtml(g.title)}" loading="lazy" class="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]" />
      <span class="absolute inset-0 bg-gradient-to-t from-petroleo-950/85 via-petroleo-950/10 to-transparent"></span>
      <span class="absolute left-4 right-4 bottom-3.5 text-white text-sm sm:text-base font-bold wide leading-tight">${escapeHtml(g.title)}</span>
    </button>`
  )
  .join('');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
galleryGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-index]');
  if (!btn) return;
  const g = gallery[Number(btn.dataset.index)];
  lightboxImg.src = `/img/${g.file}`;
  lightboxImg.alt = g.title;
  lightboxCaption.textContent = g.title;
  lightbox.showModal();
});
document.getElementById('lightboxClose').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.close();
});

// Casos de obra: se muestran sólo si hay datos (en desarrollo, una ficha de ejemplo)
const caseList = cases.length ? cases : import.meta.env.DEV ? [exampleCase] : [];
if (caseList.length) {
  const SPEC = [
    ['Cliente', 'client'],
    ['Ubicación', 'location'],
    ['Año', 'year'],
    ['Material', 'material'],
    ['Altura', 'altitude'],
    ['Plazo', 'duration'],
    ['Alcance', 'scope'],
  ];
  document.getElementById('casos').classList.remove('hidden');
  document.querySelectorAll('[data-cases-link]').forEach((a) => {
    a.classList.remove('hidden');
    if (a.closest('#mobileMenu')) a.classList.add('block');
  });
  document.getElementById('casesList').innerHTML = caseList
    .map(
      (c) => `
      <article class="grid lg:grid-cols-12 gap-8 lg:gap-14 py-10 lg:py-14 border-b border-petroleo-950/15">
        <div class="lg:col-span-6 relative overflow-hidden rounded-sm bg-petroleo-900 aspect-[16/10]">
          <img src="${escapeHtml(c.image)}" alt="${escapeHtml(c.title)}" loading="lazy" class="absolute inset-0 w-full h-full object-cover" />
          ${c.area ? `<div class="absolute left-0 bottom-0 bg-petroleo-950 text-white px-5 py-4"><span class="display-num text-2xl sm:text-3xl text-ambar-400">${escapeHtml(c.area)}</span></div>` : ''}
        </div>
        <div class="lg:col-span-6 flex flex-col">
          <h3 class="display text-2xl sm:text-3xl">${escapeHtml(c.title)}</h3>
          ${c.highlight ? `<p class="text-petroleo-700 text-lg leading-relaxed mt-4 max-w-[60ch]">${escapeHtml(c.highlight)}</p>` : ''}
          <dl class="grid grid-cols-2 gap-x-8 mt-8 border-t border-petroleo-950/15">
            ${SPEC.filter(([, k]) => c[k])
              .map(
                ([label, k]) => `
              <div class="py-3.5 border-b border-petroleo-950/15">
                <dt class="text-xs font-semibold text-salmuera-600">${label}</dt>
                <dd class="font-bold wide mt-0.5">${escapeHtml(c[k])}</dd>
              </div>`
              )
              .join('')}
          </dl>
        </div>
      </article>`
    )
    .join('');
}

// Clientes por provincia: registro de obras
const filters = document.getElementById('provinceFilters');
const projectsGrid = document.getElementById('projectsGrid');
const BTN = 'px-4 py-2 rounded-full text-sm transition-colors cursor-pointer border';
const BTN_ON = 'bg-petroleo-950 border-petroleo-950 text-white font-semibold';
const BTN_OFF = 'border-petroleo-950/20 text-petroleo-800 hover:border-petroleo-950 font-medium';
const countBy = (p) => projects.filter((x) => x.province === p).length;
let selected = 'Todas';

filters.innerHTML = ['Todas', ...provinces]
  .map((p) => {
    const n = p === 'Todas' ? projects.length : countBy(p);
    const on = p === selected;
    return `<button type="button" data-prov="${p}" aria-pressed="${on}" class="${BTN} ${on ? BTN_ON : BTN_OFF}">${p} <span class="opacity-50 tabular-nums">${n}</span></button>`;
  })
  .join('');

function renderProjects() {
  const list = selected === 'Todas' ? projects : projects.filter((p) => p.province === selected);
  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <div class="py-5 border-b border-petroleo-950/15 flex items-baseline justify-between gap-4">
        <div>
          <h3 class="font-bold text-lg wide leading-snug">${escapeHtml(p.client)}</h3>
          ${p.detail ? `<p class="text-sm text-petroleo-700 mt-0.5">${escapeHtml(p.detail)}</p>` : ''}
        </div>
        <span class="text-xs font-semibold text-salmuera-600 whitespace-nowrap">${escapeHtml(p.province)}</span>
      </div>`
    )
    .join('');
}

filters.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-prov]');
  if (!btn) return;
  selected = btn.dataset.prov;
  filters.querySelectorAll('button').forEach((b) => {
    const on = b === btn;
    b.setAttribute('aria-pressed', String(on));
    b.className = `${BTN} ${on ? BTN_ON : BTN_OFF}`;
  });
  renderProjects();
});
renderProjects();

// Formulario: envía a /api/contact (Resend). Si falla, ofrece el email directo.
const form = document.getElementById('quoteForm');
const feedback = document.getElementById('formFeedback');
const submitBtn = form.querySelector('button[type="submit"]');
const OK_CLS = 'p-4 text-sm font-medium bg-salmuera-300/20 text-petroleo-950 border-l-4 border-salmuera-600';
const ERR_CLS = 'p-4 text-sm font-medium bg-red-50 text-red-900 border-l-4 border-isg-rojo';

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.reportValidity()) return;
  const d = Object.fromEntries(new FormData(form));
  submitBtn.disabled = true;
  submitBtn.textContent = 'Enviando…';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(d),
    });
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(out.error || 'No se pudo enviar la consulta.');
    feedback.className = OK_CLS;
    feedback.textContent = `Gracias, ${d.nombre}. Recibimos su consulta y le responderemos a la brevedad.`;
    form.reset();
  } catch (err) {
    feedback.className = ERR_CLS;
    feedback.innerHTML = `${escapeHtml(err.message)} También puede escribirnos a <a class="underline font-bold" href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a>.`;
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Enviar consulta';
  }
});
