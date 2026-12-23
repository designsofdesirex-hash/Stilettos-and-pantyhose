(function () {
  'use strict';
  const gate = document.querySelector('#age-gate');
  const key = 'stilettos_age_verified_v1';
  function verified() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && saved.expiry > Date.now()) return true;
    } catch (_) {}
    return document.cookie.split(';').some(x => x.trim() === key + '=1');
  }
  if (gate) {
    if (verified()) {
      document.documentElement.classList.add('age-verified');
      gate.hidden = true;
    }
    gate.querySelector('[data-age-enter]')?.addEventListener('click', () => {
      const expiry = Date.now() + 30 * 86400000;
      try { localStorage.setItem(key, JSON.stringify({expiry})); } catch (_) {}
      document.cookie = key + '=1; max-age=2592000; path=/; SameSite=Lax';
      document.documentElement.classList.add('age-verified');
      gate.hidden = true;
    });
    gate.querySelector('[data-age-exit]')?.addEventListener('click', () => { location.replace('about:blank'); });
  }
  const drawer = document.querySelector('#nav-drawer');
  function toggleDrawer(open) {
    drawer?.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  document.querySelector('[data-nav-open]')?.addEventListener('click', () => toggleDrawer(true));
  document.querySelector('[data-nav-close]')?.addEventListener('click', () => toggleDrawer(false));
  drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleDrawer(false); });
  const reveal = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.05});
    reveal.forEach(el => observer.observe(el));
  } else reveal.forEach(el => el.classList.add('is-revealed'));
  document.querySelector('#booking-form')?.addEventListener('submit', async e => {
    e.preventDefault();
    const value = id => document.getElementById(id)?.value || '';
    const request = [
      'Stilettos and pantyhose — Request',
      'Name: ' + value('book-name'),
      'Contact: ' + value('book-contact'),
      'Service: ' + value('book-service'),
      'Budget: ' + value('book-budget'),
      'Payment: ' + value('book-platform'),
      'Details: ' + value('book-details')
    ].join('\n');
    try {
      await navigator.clipboard.writeText(request);
      const banner = document.querySelector('#booking-success');
      banner?.classList.add('is-visible');
      if (banner) { banner.style.display = 'block'; banner.scrollIntoView({behavior:'smooth',block:'center'}); }
    } catch (_) {
      const box = document.createElement('textarea');
      box.value = request;
      box.readOnly = true;
      e.target.prepend(box);
      box.select();
    }
  });
})();
