/* =============================================
   AI LAPTOP RECOMMENDATION — script.js v2
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* ========================= */
  /* THEME TOGGLE              */
  /* ========================= */

  const toggle = document.querySelector('.theme-toggle');
  const knob   = document.querySelector('.theme-toggle-knob');

  // Restore saved preference
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.body.classList.add('light');
    if (knob) knob.textContent = '☀️';
  } else {
    if (knob) knob.textContent = '🌙';
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      document.body.classList.toggle('light');
      const isLight = document.body.classList.contains('light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      if (knob) knob.textContent = isLight ? '☀️' : '🌙';
    });
  }

  /* ========================= */
  /* HERO: accent word in H1   */
  /* ========================= */

  const heroH1 = document.querySelector('.hero-content h1');
  if (heroH1) {
    heroH1.innerHTML = heroH1.textContent.replace(
      /^AI/,
      '<span class="accent-word">AI</span>'
    );
  }

  /* ========================= */
  /* HERO: floating SVG laptop */
  /* ========================= */

  const hero = document.querySelector('.hero');
  if (hero) {
    // Laptop SVG illustration
    const ill = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    ill.setAttribute('class', 'hero-illustration');
    ill.setAttribute('viewBox', '0 0 400 280');
    ill.setAttribute('fill', 'none');
    ill.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    ill.innerHTML = `
      <!-- Screen body -->
      <rect x="40" y="20" width="320" height="200" rx="14" fill="#e0282a" opacity="0.85"/>
      <rect x="55" y="34" width="290" height="172" rx="8" fill="#0d0d14"/>
      <!-- Screen content lines -->
      <rect x="75" y="56" width="120" height="8" rx="4" fill="#e0282a" opacity="0.7"/>
      <rect x="75" y="74" width="200" height="5" rx="2.5" fill="#ffffff" opacity="0.12"/>
      <rect x="75" y="88" width="170" height="5" rx="2.5" fill="#ffffff" opacity="0.09"/>
      <rect x="75" y="102" width="190" height="5" rx="2.5" fill="#ffffff" opacity="0.09"/>
      <rect x="75" y="116" width="150" height="5" rx="2.5" fill="#ffffff" opacity="0.07"/>
      <!-- Mini chart bars -->
      <rect x="200" y="140" width="16" height="40" rx="3" fill="#e0282a" opacity="0.5"/>
      <rect x="222" y="120" width="16" height="60" rx="3" fill="#e0282a" opacity="0.65"/>
      <rect x="244" y="130" width="16" height="50" rx="3" fill="#e0282a" opacity="0.55"/>
      <rect x="266" y="108" width="16" height="72" rx="3" fill="#e0282a" opacity="0.8"/>
      <rect x="288" y="118" width="16" height="62" rx="3" fill="#e0282a" opacity="0.6"/>
      <!-- Chart base line -->
      <line x1="195" y1="182" x2="310" y2="182" stroke="#ffffff" stroke-width="1" opacity="0.1"/>
      <!-- AI dot indicator -->
      <circle cx="300" cy="52" r="5" fill="#e0282a" opacity="0.9"/>
      <circle cx="300" cy="52" r="9" fill="#e0282a" opacity="0.2"/>
      <!-- Base / hinge -->
      <rect x="20" y="218" width="360" height="12" rx="4" fill="#e0282a" opacity="0.5"/>
      <!-- Keyboard area -->
      <rect x="20" y="228" width="360" height="40" rx="6" fill="#e0282a" opacity="0.3"/>
      <!-- Keyboard keys rows -->
      <rect x="40" y="238" width="24" height="8" rx="2" fill="#ffffff" opacity="0.1"/>
      <rect x="70" y="238" width="24" height="8" rx="2" fill="#ffffff" opacity="0.1"/>
      <rect x="100" y="238" width="24" height="8" rx="2" fill="#ffffff" opacity="0.1"/>
      <rect x="130" y="238" width="24" height="8" rx="2" fill="#ffffff" opacity="0.1"/>
      <rect x="160" y="238" width="80" height="8" rx="2" fill="#ffffff" opacity="0.14"/>
      <rect x="246" y="238" width="24" height="8" rx="2" fill="#ffffff" opacity="0.1"/>
      <rect x="276" y="238" width="24" height="8" rx="2" fill="#ffffff" opacity="0.1"/>
      <rect x="306" y="238" width="24" height="8" rx="2" fill="#ffffff" opacity="0.1"/>
      <!-- Touchpad -->
      <rect x="160" y="252" width="80" height="12" rx="3" fill="#ffffff" opacity="0.07"/>
      <!-- Corner accent circles (decorative) -->
      <circle cx="20" cy="20" r="60" fill="#e0282a" opacity="0.04"/>
      <circle cx="380" cy="260" r="80" fill="#e0282a" opacity="0.04"/>
    `;
    hero.appendChild(ill);

    // Scroll hint
    const hint = document.createElement('div');
    hint.className = 'hero-scroll-hint';
    hint.textContent = 'Scroll';
    hero.appendChild(hint);
  }

  /* ========================= */
  /* HERO: eyebrow badge       */
  /* ========================= */

  const heroContent = document.querySelector('.hero-content');
  if (heroContent) {
    const eyebrow = document.createElement('div');
    eyebrow.className = 'hero-eyebrow';
    eyebrow.innerHTML = '<span class="hero-eyebrow-dot"></span> Powered by Machine Learning';
    heroContent.insertBefore(eyebrow, heroContent.firstChild);
  }

  /* ========================= */
  /* SECTION EYEBROWS          */
  /* ========================= */

  const recSection = document.querySelector('.recommendation-section');
  if (recSection) {
    const h2 = recSection.querySelector('h2');
    if (h2) {
      const wrap = document.createElement('div');
      wrap.className = 'section-header';
      const eyebrow = document.createElement('span');
      eyebrow.className = 'section-eyebrow';
      eyebrow.textContent = 'Konfigurasi';
      h2.parentNode.insertBefore(wrap, h2);
      wrap.appendChild(eyebrow);
      wrap.appendChild(h2);
    }
  }

  const resSection = document.querySelector('.result-section');
  if (resSection) {
    const h2 = resSection.querySelector('h2');
    if (h2) {
      const wrap = document.createElement('div');
      wrap.className = 'section-header';
      const eyebrow = document.createElement('span');
      eyebrow.className = 'section-eyebrow';
      eyebrow.textContent = 'Hasil AI';
      h2.parentNode.insertBefore(wrap, h2);
      wrap.appendChild(eyebrow);
      wrap.appendChild(h2);
    }
  }

  /* ========================= */
  /* PRICE BUTTON: wrap text   */
  /* ========================= */

  document.querySelectorAll('.price-button').forEach(btn => {
    if (!btn.querySelector('span')) {
      btn.innerHTML = `<span>${btn.textContent.trim()}</span>`;
    }
  });

  /* ========================= */
  /* FORM: submit loading      */
  /* ========================= */

  const form      = document.querySelector('form');
  const btnSearch = document.querySelector('.btn-search');

  if (form && btnSearch) {
    form.addEventListener('submit', () => {
      btnSearch.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="animation:spin 0.9s linear infinite">
          <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
        </svg>
        Mencari...
      `;
      btnSearch.disabled = true;
      btnSearch.style.opacity = '0.75';
    });

    // Ripple on click
    btnSearch.addEventListener('click', function (e) {
      const r = document.createElement('span');
      r.className = 'ripple';
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
      this.appendChild(r);
      setTimeout(() => r.remove(), 600);
    });
  }

  /* ========================= */
  /* CARDS: stagger reveal     */
  /* ========================= */

  const cards = document.querySelectorAll('.laptop-card');

  if (cards.length > 0) {
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const card  = entry.target;
        const index = Array.from(cards).indexOf(card);
        setTimeout(() => {
          card.style.transition = 'opacity 0.55s var(--ease), transform 0.55s var(--ease), border-color 0.25s, box-shadow 0.25s, background 0.4s';
          card.style.opacity    = '1';
          card.style.transform  = 'translateY(0)';
        }, index * 90);
        observer.unobserve(card);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    cards.forEach(card => observer.observe(card));

    // Scroll to results
    const resultSection = document.querySelector('.result-section');
    if (resultSection) {
      setTimeout(() => {
        resultSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 350);
    }
  }

  /* ========================= */
  /* MATCH SCORE: count-up     */
  /* ========================= */

  document.querySelectorAll('.match-score').forEach(el => {
    const target = parseInt(el.textContent.trim(), 10);
    if (isNaN(target)) return;

    el.textContent = '0%';

    const so = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        let cur = 0;
        const steps    = 45;
        const duration = 900;
        const timer = setInterval(() => {
          cur += target / steps;
          if (cur >= target) { cur = target; clearInterval(timer); }
          el.textContent = Math.round(cur) + '%';
        }, duration / steps);
        so.unobserve(e.target);
      });
    }, { threshold: 0.5 });

    so.observe(el);
  });

  /* ========================= */
  /* SELECT: flash border      */
  /* ========================= */

  document.querySelectorAll('select').forEach(sel => {
    sel.addEventListener('change', () => {
      sel.style.borderColor = 'var(--accent)';
      setTimeout(() => { sel.style.borderColor = ''; }, 1000);
    });
  });

});
