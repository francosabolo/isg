import { gallery, projects, provinces } from './data.js';

const CONTACT_EMAIL = 'hugo@isg.com.ar';

const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Año actual
document.getElementById('yearSpan').textContent = new Date().getFullYear();

// Menú móvil
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const setMenu = (open) => {
  mobileMenu.classList.toggle('hidden', !open);
  menuBtn.setAttribute('aria-expanded', String(open));
};
menuBtn.addEventListener('click', () => setMenu(mobileMenu.classList.contains('hidden')));
mobileMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));

// Galería de obras + lightbox
const galleryGrid = document.getElementById('galleryGrid');
galleryGrid.innerHTML = gallery
  .map(
    (g, i) => `
    <button type="button" data-index="${i}" class="group relative aspect-[4/3] rounded-xl overflow-hidden bg-petroleo-900 text-left cursor-zoom-in">
      <img src="/img/${g.file}" alt="${escapeHtml(g.title)}" loading="lazy" class="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
      <span class="absolute inset-x-0 bottom-0 bg-petroleo-950/85 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider px-3 py-2.5">${escapeHtml(g.title)}</span>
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

// Clientes por provincia
const filters = document.getElementById('provinceFilters');
const projectsGrid = document.getElementById('projectsGrid');
const BTN_ON = 'bg-petroleo-950 text-white font-bold';
const BTN_OFF = 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 font-semibold';
let selected = 'Todas';

filters.innerHTML = ['Todas', ...provinces]
  .map((p) => {
    const label = p === 'Todas' ? `Todas (${projects.length})` : p;
    return `<button type="button" data-prov="${p}" aria-pressed="${p === selected}" class="px-3.5 py-2 rounded-lg text-xs sm:text-sm transition cursor-pointer ${p === selected ? BTN_ON : BTN_OFF}">${label}</button>`;
  })
  .join('');

function renderProjects() {
  const list = selected === 'Todas' ? projects : projects.filter((p) => p.province === selected);
  projectsGrid.innerHTML = list
    .map(
      (p) => `
      <div class="p-5 rounded-xl bg-white border border-slate-200/90 hover:border-petroleo-700/40 transition">
        <span class="inline-block px-2.5 py-0.5 rounded-md bg-petroleo-950 text-ambar-400 text-[11px] font-bold uppercase tracking-wider mb-2">${escapeHtml(p.province)}</span>
        <h3 class="font-bold text-petroleo-950 text-base">${escapeHtml(p.client)}</h3>
        ${p.detail ? `<p class="text-xs text-slate-600 leading-relaxed mt-1">${escapeHtml(p.detail)}</p>` : ''}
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
    b.className = `px-3.5 py-2 rounded-lg text-xs sm:text-sm transition cursor-pointer ${on ? BTN_ON : BTN_OFF}`;
  });
  renderProjects();
});
renderProjects();

// Formulario: envía a /api/contact (Resend). Si falla, ofrece el email directo.
const form = document.getElementById('quoteForm');
const feedback = document.getElementById('formFeedback');
const submitBtn = form.querySelector('button[type="submit"]');
const OK_CLS = 'rounded-xl p-4 text-sm font-medium bg-emerald-50 text-emerald-900 border border-emerald-200';
const ERR_CLS = 'rounded-xl p-4 text-sm font-medium bg-red-50 text-red-900 border border-red-200';

form.addEventListener('submit', async (e) => {
  e.preventDefault();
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
    if (!res.ok) throw new Error(out.error || 'Error al enviar');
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
