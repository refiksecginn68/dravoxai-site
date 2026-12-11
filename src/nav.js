// sonder-studio/src/nav.js — shared nav dropdowns + mobile hamburger (site-wide)

export function initNavDropdowns() {
  const wraps = document.querySelectorAll('.nav__dropdown-wrap');
  wraps.forEach(wrap => {
    const btn = wrap.querySelector('.nav__dropdown-toggle');
    let closeTimer = null;

    const open = () => {
      clearTimeout(closeTimer);
      wrap.classList.add('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    };
    const scheduleClose = () => {
      clearTimeout(closeTimer);
      closeTimer = setTimeout(() => {
        wrap.classList.remove('is-open');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }, 250);
    };

    wrap.addEventListener('mouseenter', open);
    wrap.addEventListener('mouseleave', scheduleClose);
    wrap.addEventListener('focusin', open);
    wrap.addEventListener('focusout', e => {
      if (!wrap.contains(e.relatedTarget)) scheduleClose();
    });
  });
}

export function initHamburger() {
  const btn     = document.getElementById('hamburgerBtn');
  const overlay = document.getElementById('mobileNav');
  if (!btn || !overlay) return;

  const open = () => {
    btn.setAttribute('aria-expanded', 'true');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    btn.setAttribute('aria-expanded', 'false');
    overlay.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  btn.addEventListener('click', () => {
    btn.getAttribute('aria-expanded') === 'true' ? close() : open();
  });

  overlay.querySelectorAll('a').forEach(a => a.addEventListener('click', close));

  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

initNavDropdowns();
initHamburger();
