/* ============================================================
   script.js — Aaron S Binu DevOps Portfolio
   ============================================================ */

'use strict';

/* ─── 1. NAVBAR — shrink on scroll + active link ──────────── */
(function initNavbar() {
  const navbar = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.neo-nav-link');
  const sections = document.querySelectorAll('section[id]');

  function onScroll() {
    // Shrink
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active section highlight
    let current = '';
    sections.forEach(section => {
      const sTop = section.offsetTop - 100;
      if (window.scrollY >= sTop) current = section.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();


/* ─── 2. TYPING ANIMATION ─────────────────────────────────── */
(function initTyping() {
  const el = document.getElementById('typingText');
  if (!el) return;

  const phrases = [
    'Cloud & DevOps Engineer',
    'CI/CD with Jenkins',
    'GitOps with Argo CD',
    'AWS infrastructure as code',
    'Monitoring with Grafana',
  ];

  let phraseIndex = 0;
  let charIndex   = 0;
  let deleting    = false;
  let paused      = false;

  function type() {
    if (paused) return;

    const current = phrases[phraseIndex];

    if (deleting) {
      el.textContent = current.substring(0, charIndex--);
      if (charIndex < 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        paused = true;
        setTimeout(() => { paused = false; requestAnimationFrame(tick); }, 400);
        return;
      }
    } else {
      el.textContent = current.substring(0, charIndex++);
      if (charIndex > current.length) {
        deleting = true;
        paused = true;
        setTimeout(() => { paused = false; requestAnimationFrame(tick); }, 2000);
        return;
      }
    }

    requestAnimationFrame(tick);
  }

  let lastTime = 0;
  function tick(timestamp = 0) {
    const delay = deleting ? 45 : 85;
    if (timestamp - lastTime >= delay) {
      lastTime = timestamp;
      type();
    } else {
      requestAnimationFrame(tick);
    }
  }

  // Start after short delay
  setTimeout(() => requestAnimationFrame(tick), 800);
})();


/* ─── 3. TERMINAL JSON ANIMATION ──────────────────────────── */
(function initTerminal() {
  const container = document.getElementById('terminalJson');
  if (!container) return;

  const profileData = [
    { key: 'name',       val: '"Aaron S Binu"' },
    { key: 'role',       val: '"Cloud & DevOps Engineer"' },
    { key: 'location',   val: '"Kerala, India"' },
    { key: 'cloud',      val: '["AWS", "Azure", "GCP"]' },
    { key: 'containers', val: '["Docker", "Kubernetes"]' },
    { key: 'cicd',       val: '["Jenkins", "Argo CD"]' },
    { key: 'monitoring', val: '["Prometheus", "Grafana"]' },
    { key: 'iac',        val: '["Terraform", "Ansible"]' },
    { key: 'scripting',  val: '["Python", "Bash", "Linux"]' },
    { key: 'status',     val: '"open_to_opportunities"' },
  ];

  let lineIndex = 0;

  function renderLine() {
    if (lineIndex === 0) {
      const open = document.createElement('div');
      open.className = 't-line';
      open.style.color = 'var(--text-muted)';
      open.textContent = '{';
      container.appendChild(open);
      lineIndex++;
      setTimeout(renderLine, 120);
      return;
    }

    if (lineIndex <= profileData.length) {
      const item = profileData[lineIndex - 1];
      const lineEl = document.createElement('div');
      lineEl.className = 't-line';
      const isLast = lineIndex === profileData.length;

      lineEl.innerHTML = `  <span class="t-key">"${item.key}"</span>` +
                         `<span style="color:var(--text-muted)">: </span>` +
                         `<span class="t-val">${item.val}</span>` +
                         (isLast ? '' : '<span style="color:var(--text-muted)">,</span>');

      // Typewriter per line
      lineEl.style.opacity = '0';
      container.appendChild(lineEl);
      lineEl.style.transition = 'opacity 0.3s ease';
      requestAnimationFrame(() => { lineEl.style.opacity = '1'; });

      lineIndex++;
      setTimeout(renderLine, 160);
      return;
    }

    // Closing brace
    const close = document.createElement('div');
    close.className = 't-line';
    close.style.color = 'var(--text-muted)';
    close.textContent = '}';
    container.appendChild(close);
  }

  setTimeout(renderLine, 500);
})();


/* ─── 4. SCROLL-TRIGGERED ANIMATIONS ──────────────────────── */
(function initScrollAnimations() {
  // Add fade-up class to elements we want to animate
  const targets = [
    '.skill-category-card',
    '.project-card',
    '.neo-card',
    '.edu-card',
    '.stat-chip',
    '.section-header',
    '.contact-link-item',
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.classList.add('fade-up');
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
})();


/* ─── 5. PROGRESS BAR ANIMATION ──────────────────────────── */
(function initProgressBars() {
  const bars = document.querySelectorAll('.neo-progress-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const targetWidth = bar.getAttribute('data-width') + '%';
        setTimeout(() => { bar.style.width = targetWidth; }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();


/* ─── 6. CONTACT FORM ─────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  const recipient = document.getElementById('email-link')?.getAttribute('href');
  if (!form || !recipient?.startsWith('mailto:')) return;

  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const subject = document.getElementById('contactSubject');
  const message = document.getElementById('contactMessage');
  const fallback = document.getElementById('draftFallback');
  const draftText = document.getElementById('draftText');

  form.addEventListener('input', event => {
    event.target.setCustomValidity('');
    fallback.hidden = true;
    fallback.open = false;
    draftText.value = '';
  });

  form.addEventListener('submit', event => {
    event.preventDefault();

    for (const field of [name, message]) {
      if (!field.value.trim()) {
        field.setCustomValidity(field === name ? 'Enter your name.' : 'Enter a message.');
        field.reportValidity();
        return;
      }
    }

    // Keep the recipient fixed and put visitor contact details in the body.
    const title = subject.value.trim() || `Portfolio enquiry from ${name.value.trim()}`;
    const body = [
      message.value.trim().replace(/\r?\n/g, '\r\n'),
      '',
      name.value.trim(),
      email.value.trim(),
    ].join('\r\n');

    // Browsers cannot confirm that a mail app opened. Preserve the form and
    // provide a plain-text fallback for visitors who use webmail.
    draftText.value = `To: ${recipient.slice(7)}\nSubject: ${title}\n\n${body}`;
    fallback.hidden = false;
    window.location.href = `${recipient}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`;
  });

  draftText.addEventListener('focus', () => draftText.select());
  form.hidden = false;
})();


/* ─── 7. SMOOTH ANCHOR CLOSE ON MOBILE ───────────────────── */
(function initMobileNav() {
  const navLinks = document.querySelectorAll('.neo-nav-link');
  const navCollapse = document.getElementById('navbarNav');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navCollapse && navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) bsCollapse.hide();
      }
    });
  });
})();


/* ─── 8. HERO PARALLAX SUBTLE ─────────────────────────────── */
(function initParallax() {
  const grid = document.querySelector('.hero-grid-bg');
  if (!grid) return;

  window.addEventListener('scroll', () => {
    const y = window.scrollY * 0.15;
    grid.style.transform = `translateY(${y}px)`;
  }, { passive: true });
})();


/* ─── 9. SKILL PILL HOVER RIPPLE ─────────────────────────── */
(function initRipple() {
  document.querySelectorAll('.skill-pill, .neo-btn-primary, .neo-btn-secondary, .neo-btn-outline').forEach(el => {
    el.addEventListener('click', function (e) {
      const rect = el.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        width: 60px; height: 60px;
        background: rgba(0,128,128,0.2);
        transform: translate(-50%, -50%) scale(0);
        animation: ripple-expand 0.5s ease forwards;
        left: ${e.clientX - rect.left}px;
        top: ${e.clientY - rect.top}px;
        pointer-events: none;
      `;
      el.style.position = 'relative';
      el.style.overflow = 'hidden';
      el.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Inject keyframes dynamically
  if (!document.getElementById('ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes ripple-expand {
        to { transform: translate(-50%, -50%) scale(6); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }
})();


/* ─── 10. CURRENT YEAR in footer (safety) ────────────────── */
(function updateYear() {
  const yearEls = document.querySelectorAll('.footer-year');
  yearEls.forEach(el => { el.textContent = new Date().getFullYear(); });
})();


/* ─── 11. STAGGER CARDS ──────────────────────────────────── */
(function staggerCards() {
  document.querySelectorAll('.row.g-4').forEach(row => {
    const cards = row.querySelectorAll('.skill-category-card, .edu-card, .neo-card, .contact-link-item');
    cards.forEach((card, i) => {
      card.style.transitionDelay = `${i * 0.07}s`;
    });
  });
})();
