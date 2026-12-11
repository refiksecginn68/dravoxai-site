// sonder-studio/src/script.js — Lenis smooth scroll + GSAP reveals
import './styles.css';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ─── Lenis smooth scroll ─────────────────────────────────────────
const lenis = new Lenis({
  duration:    1.2,
  smoothWheel: true,
  smoothTouch: false,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
});

lenis.on('scroll', () => ScrollTrigger.update());

// Drive Lenis in its own RAF loop
function lenisRaf(time) {
  lenis.raf(time);
  requestAnimationFrame(lenisRaf);
}
requestAnimationFrame(lenisRaf);

// ─── GSAP reveals — enhanced with stagger ─────────────────────────
function initReveals() {
  const ctx = gsap.context(() => {
    // 1. Section labels — slide from left
    gsap.utils.toArray('.section__label.reveal-text').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, x: -28 },
        { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 87%', once: true } }
      );
    });

    // 2. Section headings — rise up
    gsap.utils.toArray('.section__heading.reveal-text').forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 1.4, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true } }
      );
    });

    // 3. Service cards — stagger scale+fade
    const svcCards = gsap.utils.toArray('.svc-grid .svc-card.reveal-text');
    if (svcCards.length) {
      gsap.fromTo(svcCards,
        { opacity: 0, y: 64, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out', stagger: 0.12,
          scrollTrigger: { trigger: '.svc-grid', start: 'top 82%', once: true } }
      );
    }

    // 4. Feature cards — stagger
    const fCards = gsap.utils.toArray('.features-grid .feature-card.reveal-text');
    if (fCards.length) {
      gsap.fromTo(fCards,
        { opacity: 0, y: 56, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out', stagger: 0.09,
          scrollTrigger: { trigger: '.features-grid', start: 'top 82%', once: true } }
      );
    }

    // 5. Project grid items — stagger
    const fieldItems = gsap.utils.toArray('.field__grid .field__item.reveal-text');
    if (fieldItems.length) {
      gsap.fromTo(fieldItems,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08,
          scrollTrigger: { trigger: '.field__grid', start: 'top 84%', once: true } }
      );
    }

    // 6. Approach steps — stagger
    const steps = gsap.utils.toArray('.approach__step.reveal-text');
    if (steps.length) {
      gsap.fromTo(steps,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.15,
          scrollTrigger: { trigger: '.approach__steps', start: 'top 82%', once: true } }
      );
    }

    // 7. All remaining reveal-text elements not handled above
    gsap.utils.toArray('.reveal-text').forEach((el) => {
      if (
        el.classList.contains('section__label') ||
        el.classList.contains('section__heading') ||
        el.closest('.svc-grid') ||
        el.closest('.features-grid') ||
        el.closest('.field__grid') ||
        el.closest('.approach__steps')
      ) return;

      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none', once: true } }
      );
    });

    // 8. Stats row
    const statsRow = document.querySelector('.stats-row');
    if (statsRow) {
      gsap.fromTo(statsRow,
        { opacity: 0, y: 32 },
        { opacity: 1, y: 0, duration: 1.0, ease: 'power3.out',
          scrollTrigger: { trigger: statsRow, start: 'top 86%', once: true } }
      );
    }
  });

  if (import.meta.hot) {
    import.meta.hot.dispose(() => ctx.revert());
  }
}

window.addEventListener('load', () => ScrollTrigger.refresh());

// ─── Contact form ─────────────────────────────────────────────────
function initContactForm() {
  const form   = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('.cform__submit');

    btn.disabled = true;
    btn.querySelector('span').textContent = 'Gönderiliyor…';
    status.textContent = '';
    status.className   = 'cform__status';

    try {
      const res = await fetch('/', {
        method:  'POST',
        body:    new FormData(form),
        headers: { Accept: 'application/json' },
      });

      if (res.ok) {
        form.reset();
        status.textContent = '✓ Mesajınız alındı. En kısa sürede dönüyoruz.';
        status.classList.add('success');
        btn.querySelector('span').textContent = 'Gönderildi ✓';
      } else {
        throw new Error();
      }
    } catch {
      status.textContent = '✕ Bir hata oluştu. info@dravoxai.com adresine doğrudan yazabilirsiniz.';
      status.classList.add('error');
      btn.disabled = false;
      btn.querySelector('span').textContent = 'Tekrar Dene';
    }
  });
}

function initVidReveal() {
  const inner = document.querySelector('.vid-section__inner');
  if (!inner) return;
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('vid-section__inner--visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.08 });
  obs.observe(inner);
}

// ─── Nav hide/show & Smooth Scroll ────────────────────────────────
function initNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  let lastY  = window.scrollY;
  let hidden = false;

  window.addEventListener('scroll', () => {
    const y    = window.scrollY;
    const diff = y - lastY;

    if (diff > 4 && y > 80 && !hidden) {
      nav.classList.add('nav--hidden');
      hidden = true;
    } else if (diff < -4 && hidden) {
      nav.classList.remove('nav--hidden');
      hidden = false;
    }

    lastY = y;
  }, { passive: true });

  // Intercept homepage anchor links starting with # for smooth scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: -80, duration: 1.2 });
      }
    });
  });

  // Handle incoming hash in the URL on initial page load (e.g. landing from other pages)
  if (window.location.hash) {
    const hash = window.location.hash;
    setTimeout(() => {
      const targetEl = document.querySelector(hash);
      if (targetEl) {
        lenis.scrollTo(targetEl, { offset: -80, duration: 1.2, immediate: false });
      }
    }, 600); // 600ms buffer to allow Three.js canvas and scroll height animations to stabilize
  }
}

// ─── Entegrasyon Flow Connectors (Dynamic Path Calculations) ───
function updateFlowLines() {
  const container = document.querySelector('.flow-container');
  const svg = document.getElementById('flow-connections');
  if (!container || !svg) return;

  // On mobile (max-width: 900px), lines are hidden, don't waste performance
  if (window.innerWidth <= 900) {
    svg.removeAttribute('viewBox');
    return;
  }

  const containerRect = container.getBoundingClientRect();
  const w = containerRect.width;
  const h = containerRect.height;
  
  // Set dimensions dynamically to map 1:1 with pixels
  svg.setAttribute('width', w);
  svg.setAttribute('height', h);
  svg.setAttribute('viewBox', `0 0 ${w} ${h}`);

  const brain = document.querySelector('.flow-brain-node');
  if (!brain) return;
  const brainRect = brain.getBoundingClientRect();

  // Find exact center coordinates of brain-core relative to flow-container
  const brainWidth = 120; // width of brain-core in px
  const brainLeftX = brainRect.left - containerRect.left + (brainRect.width - brainWidth) / 2;
  const brainRightX = brainLeftX + brainWidth;
  const brainCenterY = brainRect.top - containerRect.top + brainRect.height / 2;

  // 1. Left nodes (inputs)
  const leftNodes = document.querySelectorAll('.flow-column--left .flow-node');
  leftNodes.forEach((node, index) => {
    const nodeRect = node.getBoundingClientRect();
    // Connect from right edge of left node card
    const startX = nodeRect.right - containerRect.left;
    const startY = nodeRect.top - containerRect.top + nodeRect.height / 2;

    // Curved Cubic Bezier curve paths
    const cp1x = startX + (brainLeftX - startX) * 0.45;
    const cp1y = startY;
    const cp2x = startX + (brainLeftX - startX) * 0.55;
    const cp2y = brainCenterY;

    const d = `M ${startX},${startY} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${brainLeftX},${brainCenterY}`;

    const path = document.getElementById(`line-left-${index}`);
    if (path) {
      path.setAttribute('d', d);
    }
  });

  // 2. Right nodes (outputs)
  const rightNodes = document.querySelectorAll('.flow-column--right .flow-node');
  rightNodes.forEach((node, index) => {
    const nodeRect = node.getBoundingClientRect();
    // Connect to left edge of right node card
    const endX = nodeRect.left - containerRect.left;
    const endY = nodeRect.top - containerRect.top + nodeRect.height / 2;

    // Curved Cubic Bezier curve paths
    const cp1x = brainRightX + (endX - brainRightX) * 0.45;
    const cp1y = brainCenterY;
    const cp2x = brainRightX + (endX - brainRightX) * 0.55;
    const cp2y = endY;

    const d = `M ${brainRightX},${brainCenterY} C ${cp1x},${cp1y} ${cp2x},${cp2y} ${endX},${endY}`;

    const path = document.getElementById(`line-right-${index}`);
    if (path) {
      path.setAttribute('d', d);
    }
  });
}

function initFlowLines() {
  updateFlowLines();
  window.addEventListener('resize', updateFlowLines);
  
  // Refresh on ScrollTrigger layout updates and font loads
  if (typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.addEventListener('refresh', updateFlowLines);
  }
  
  if (document.fonts) {
    document.fonts.ready.then(updateFlowLines);
  }
}

// ─── Cursor ambient glow ─────────────────────────────────────────
function initCursorGlow() {
  if (window.innerWidth < 768) return;
  const glow = document.createElement('div');
  glow.className = 'cursor-glow';
  document.body.appendChild(glow);

  let mx = -999, my = -999, cx = -999, cy = -999;

  document.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; });

  (function loop() {
    cx += (mx - cx) * 0.08;
    cy += (my - cy) * 0.08;
    glow.style.left = cx + 'px';
    glow.style.top  = cy + 'px';
    requestAnimationFrame(loop);
  })();
}

// ─── Counter animation ────────────────────────────────────────────
function initCounters() {
  const counters = document.querySelectorAll('.stat-item__number[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el     = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur    = 1800;
      const t0     = performance.now();

      (function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        const e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(e * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(performance.now());

      observer.unobserve(el);
    });
  }, { threshold: 0.6 });

  counters.forEach(el => observer.observe(el));
}

// ─── About stat counters (data-count on .about-stat__num) ────────
function initAboutCounters() {
  const els = document.querySelectorAll('.about-stat__num[data-count]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const dur = 1600;
      const t0 = performance.now();
      (function tick(now) {
        const p = Math.min((now - t0) / dur, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(ease * target) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      })(performance.now());
      io.unobserve(el);
    });
  }, { threshold: 0.5 });
  els.forEach(el => io.observe(el));
}

// Nav dropdowns + hamburger are shared site-wide via nav.js (self-initializing)

// ─── Boot ─────────────────────────────────────────────────────────
// Defer WebGL setup so hero headline registers as LCP first
const boot = () => {
  initReveals();
  initNav();
  initContactForm();
  initVidReveal();
  initCursorGlow();
  initCounters();
  initAboutCounters();

  const footerYear = document.getElementById('footerYear');
  if (footerYear) footerYear.textContent = new Date().getFullYear();
};

if (typeof requestIdleCallback !== 'undefined') {
  requestIdleCallback(boot, { timeout: 1500 });
} else {
  requestAnimationFrame(() => requestAnimationFrame(boot));
}
