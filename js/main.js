/* ============================================================
   TRADE & TRANSACTION REGULATORY REPORTING — MAIN JS
   AxiomSL / Nasdaq T&T Educational Website
   ============================================================ */

'use strict';

// ============================================================
// NAVBAR: Scroll effect + hamburger
// ============================================================
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const mobileNav = document.querySelector('.mobile-nav');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 20);
    }, { passive: true });
  }

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      const spans = hamburger.querySelectorAll('span');
      const isOpen = mobileNav.classList.contains('open');
      if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
      }
    });

    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
        hamburger.querySelectorAll('span').forEach(s => {
          s.style.transform = ''; s.style.opacity = '';
        });
      }
    });
  }
})();

// ============================================================
// READING PROGRESS BAR
// ============================================================
(function initReadingProgress() {
  const bar = document.querySelector('.reading-progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docH > 0 ? (window.scrollY / docH) * 100 : 0;
    bar.style.width = Math.min(progress, 100) + '%';
  }, { passive: true });
})();

// ============================================================
// SCROLL ANIMATIONS (IntersectionObserver)
// ============================================================
(function initScrollAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  els.forEach(el => observer.observe(el));
})();

// ============================================================
// SMOOTH ANCHOR LINKS
// ============================================================
(function initSmoothLinks() {
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        const offset = 90; // navbar height + buffer
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });
})();

// ============================================================
// ACTIVE SIDEBAR LINK (highlight on scroll)
// ============================================================
(function initActiveSidebarLink() {
  const sidebarLinks = document.querySelectorAll('.sidebar-nav a[href^="#"]');
  if (!sidebarLinks.length) return;

  const sectionIds = Array.from(sidebarLinks).map(a => a.getAttribute('href').slice(1));
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const activeId = entry.target.id;
        sidebarLinks.forEach(a => {
          a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
        });
      }
    });
  }, { threshold: 0.3, rootMargin: '-80px 0px -60% 0px' });

  sections.forEach(sec => observer.observe(sec));
})();

// ============================================================
// TABS
// ============================================================
(function initTabs() {
  document.querySelectorAll('.tabs').forEach(tabContainer => {
    const buttons = tabContainer.querySelectorAll('.tab-btn');
    const panels  = tabContainer.querySelectorAll('.tab-panel');

    buttons.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b, j) => {
          b.classList.toggle('active', i === j);
          panels[j] && panels[j].classList.toggle('active', i === j);
        });
      });
    });

    // Activate first tab by default
    if (buttons.length) {
      buttons[0].classList.add('active');
      panels[0] && panels[0].classList.add('active');
    }
  });
})();

// ============================================================
// ACCORDION
// ============================================================
(function initAccordion() {
  document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
      const item = header.closest('.accordion-item');
      const isOpen = item.classList.contains('open');
      // Close all in same accordion
      item.closest('.accordion').querySelectorAll('.accordion-item').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });
})();

// ============================================================
// GLOSSARY FILTER
// ============================================================
(function initGlossaryFilter() {
  const searchInput = document.getElementById('glossary-search');
  const items = document.querySelectorAll('.glossary-item');
  const alphaBtns = document.querySelectorAll('.alpha-btn');

  if (searchInput) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase();
      items.forEach(item => {
        const text = item.textContent.toLowerCase();
        item.style.display = text.includes(query) ? '' : 'none';
      });
    });
  }

  if (alphaBtns.length) {
    alphaBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const letter = btn.dataset.letter;
        alphaBtns.forEach(b => b.classList.toggle('active', b === btn));
        items.forEach(item => {
          const term = item.querySelector('.glossary-term');
          if (!term) return;
          const firstChar = term.textContent.trim().charAt(0).toUpperCase();
          item.style.display = (letter === 'ALL' || firstChar === letter) ? '' : 'none';
        });
      });
    });
  }
})();

// ============================================================
// ANIMATED COUNTERS (stats)
// ============================================================
(function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.count, 10);
      const suffix = el.dataset.suffix || '';
      const duration = 1500;
      const start = performance.now();

      function update(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(update);
      }

      requestAnimationFrame(update);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();

// ============================================================
// SVG WORKFLOW ANIMATION: stagger node + arrow reveals
// ============================================================
(function initWorkflowAnimations() {
  const svgs = document.querySelectorAll('.workflow-svg');

  svgs.forEach(svg => {
    const nodes  = svg.querySelectorAll('.flow-node');
    const arrows = svg.querySelectorAll('.flow-arrow');

    const observer = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;

      nodes.forEach((node, i) => {
        node.style.animationDelay = (i * 0.12) + 's';
        node.style.opacity = '0';
        node.style.animation = 'none';
        requestAnimationFrame(() => {
          node.style.animation = '';
        });
      });

      arrows.forEach((arrow, i) => {
        arrow.style.animationDelay = (i * 0.15 + 0.1) + 's';
      });

      observer.unobserve(svg);
    }, { threshold: 0.2 });

    observer.observe(svg);
  });
})();

// ============================================================
// COPY-TO-CLIPBOARD for code blocks
// ============================================================
(function initCodeCopy() {
  document.querySelectorAll('pre').forEach(pre => {
    const btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.style.cssText = 'position:absolute;top:0.75rem;right:0.75rem;background:rgba(99,102,241,0.2);border:1px solid rgba(99,102,241,0.3);color:#a5b4fc;padding:0.25rem 0.6rem;border-radius:6px;font-size:0.75rem;cursor:pointer;font-family:inherit;';
    btn.textContent = 'Copy';

    pre.style.position = 'relative';
    pre.appendChild(btn);

    btn.addEventListener('click', () => {
      const code = pre.querySelector('code');
      const text = code ? code.textContent : pre.textContent;
      navigator.clipboard.writeText(text).then(() => {
        btn.textContent = 'Copied!';
        btn.style.color = '#34d399';
        setTimeout(() => { btn.textContent = 'Copy'; btn.style.color = '#a5b4fc'; }, 2000);
      });
    });
  });
})();

// ============================================================
// TOOLTIP support
// ============================================================
(function initTooltips() {
  document.querySelectorAll('[data-tooltip]').forEach(el => {
    let tip = null;

    el.addEventListener('mouseenter', () => {
      tip = document.createElement('div');
      tip.style.cssText = 'position:fixed;background:rgba(13,18,37,0.97);border:1px solid rgba(99,102,241,0.3);color:#e2e8f0;padding:0.5rem 0.8rem;border-radius:8px;font-size:0.78rem;max-width:220px;z-index:9999;pointer-events:none;line-height:1.5;box-shadow:0 4px 20px rgba(0,0,0,0.4);';
      tip.textContent = el.dataset.tooltip;
      document.body.appendChild(tip);

      const rect = el.getBoundingClientRect();
      tip.style.top  = (rect.bottom + 8) + 'px';
      tip.style.left = (rect.left + rect.width / 2 - tip.offsetWidth / 2) + 'px';
    });

    el.addEventListener('mouseleave', () => {
      if (tip) { tip.remove(); tip = null; }
    });
  });
})();

// ============================================================
// TABLE ROW SEARCH (for large tables)
// ============================================================
(function initTableSearch() {
  document.querySelectorAll('[data-table-search]').forEach(input => {
    const tableId = input.dataset.tableSearch;
    const table = document.getElementById(tableId);
    if (!table) return;

    input.addEventListener('input', () => {
      const query = input.value.toLowerCase();
      table.querySelectorAll('tbody tr').forEach(row => {
        row.style.display = row.textContent.toLowerCase().includes(query) ? '' : 'none';
      });
    });
  });
})();

// ============================================================
// DARK MODE toggle (everything is dark by default, but
// this allows a light mode toggle to be added later)
// ============================================================
(function initTheme() {
  // Currently always dark. Future: toggle light theme.
  document.documentElement.setAttribute('data-theme', 'dark');
})();

// ============================================================
// BACK TO TOP BUTTON
// ============================================================
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 400 ? '1' : '0';
    btn.style.pointerEvents = window.scrollY > 400 ? 'auto' : 'none';
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ============================================================
// HERO FLOATING PARTICLES (canvas-based, index only)
// ============================================================
(function initParticleCanvas() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let particles = [];
  let raf;
  let W, H;

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }

  function Particle() {
    this.reset();
  }

  Particle.prototype.reset = function() {
    this.x    = Math.random() * W;
    this.y    = Math.random() * H;
    this.r    = Math.random() * 1.5 + 0.5;
    this.vx   = (Math.random() - 0.5) * 0.4;
    this.vy   = (Math.random() - 0.5) * 0.4;
    this.life = Math.random();
    this.maxLife = Math.random() * 0.5 + 0.3;
    const colors = ['#6366f1','#8b5cf6','#f59e0b','#06b6d4','#ffffff'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  };

  Particle.prototype.update = function() {
    this.x += this.vx;
    this.y += this.vy;
    this.life += 0.003;
    if (this.life > this.maxLife) this.reset();
    if (this.x < 0 || this.x > W) this.vx *= -1;
    if (this.y < 0 || this.y > H) this.vy *= -1;
  };

  Particle.prototype.draw = function() {
    const alpha = Math.sin((this.life / this.maxLife) * Math.PI) * 0.8;
    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  function init() {
    resize();
    particles = Array.from({ length: 120 }, () => new Particle());
    window.addEventListener('resize', resize);
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });

    // Draw connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 100) {
          ctx.save();
          ctx.globalAlpha = (1 - dist / 100) * 0.12;
          ctx.strokeStyle = '#6366f1';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }

    raf = requestAnimationFrame(animate);
  }

  init();
  animate();

  // Pause when tab is hidden for performance
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else animate();
  });
})();

// ============================================================
// REGIME CARDS: color from data-region attribute
// ============================================================
(function initRegimeCards() {
  const regionColors = {
    eu:     '#3b82f6',
    us:     '#ef4444',
    apac:   '#10b981',
    global: '#8b5cf6',
    energy: '#f59e0b',
    swiss:  '#e5e7eb',
  };

  document.querySelectorAll('.regime-card[data-region]').forEach(card => {
    const region = card.dataset.region;
    const color = regionColors[region] || regionColors.global;
    card.style.setProperty('--region-color', color);
  });
})();

// ============================================================
// PAGE INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  console.log('%c📊 T&T Regulatory Reporting — AxiomSL Nasdaq', 'color:#6366f1;font-weight:bold;font-size:14px;');
  console.log('%cBuilt for AxiomSL T&T Team | Educational Reference', 'color:#8b5cf6;font-size:11px;');
});
