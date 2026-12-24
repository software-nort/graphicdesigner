const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Mobile menu
const burger = $('.burger'), menu = $('#menu');
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', e => e.target.closest('a') && setMenu(false));
addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
addEventListener('scroll', () => $('#nav').classList.toggle('scrolled', scrollY > 10), { passive: true });

// Reveal on scroll
if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(list => list.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .08 });
  $$('.reveal').forEach(el => io.observe(el));
}

// Portfolio filter and lightbox
$$('.filters button').forEach(btn => btn.addEventListener('click', () => {
  $$('.filters button').forEach(b => b.setAttribute('aria-pressed', b === btn));
  $$('.shot').forEach(s => { s.hidden = btn.dataset.f !== 'all' && s.dataset.cat !== btn.dataset.f; });
}));
const box = $('#lightbox');
if (box) {
  $$('.shot').forEach(s => s.addEventListener('click', () => {
    const img = $('img', s);
    $('img', box).src = img.src; $('img', box).alt = img.alt; $('p', box).textContent = img.alt;
    box.showModal();
  }));
  box.addEventListener('click', e => (e.target === box || e.target.closest('button')) && box.close());
}
const form = $('#form');
if (form) {
const wanted = new URLSearchParams(location.search).get('service');
if (wanted) form.elements.service.value = wanted;
form.addEventListener('submit', async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  const text = `Hi GraphicDesignSpark! My name is ${d.name}.\nService: ${d.service}\n` +
    (d.deadline ? `Deadline: ${d.deadline}\n` : '') + `Project: ${d.details}`;
  const result = $('#result'), out = $('textarea', result);
  out.value = text; result.hidden = false;
  try {
    await navigator.clipboard.writeText(text);
    $('p', result).textContent = 'Message copied. Open Instagram, paste it and send.';
  } catch {
    out.select();
    $('p', result).textContent = 'Copy the message below, then paste it into an Instagram DM.';
  }
});
}
$('#year').textContent = new Date().getFullYear();

// Tabs (click and arrow keys)
$$('[role=tablist]').forEach(list => {
  const tabs = $$('[role=tab]', list);
  const pick = t => tabs.forEach(b => {
    b.setAttribute('aria-selected', b === t);
    document.getElementById(b.getAttribute('aria-controls')).hidden = b !== t;
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => pick(t));
    t.addEventListener('keydown', e => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (step) { const n = tabs[(i + step + tabs.length) % tabs.length]; pick(n); n.focus(); }
    });
  });
});
$('#pname')?.addEventListener('input', e => $$('.pv').forEach(p => p.textContent = e.target.value || 'Your Name'));
$$('#tone button').forEach(b => b.addEventListener('click', () => {
  $$('#tone button').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('.previews').classList.toggle('ink', b.dataset.t === 'ink');
}));
$('#q')?.addEventListener('input', e => {
  const term = e.target.value.trim().toLowerCase();
  let n = 0;
  $$('details').forEach(d => { d.hidden = !d.textContent.toLowerCase().includes(term); if (!d.hidden) n++; });
  $('#none').hidden = n > 0;
});
