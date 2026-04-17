/* ==========================================
   RAJ CARBON — GLOBAL JS (main.js)
   Enhanced with scroll animations & reveal system
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Scroll Progress Bar ---------- */
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress';
  document.body.prepend(progressBar);

  /* ---------- Top Bar Hide + Progress on Scroll ---------- */
  const topbar = document.querySelector('.topbar');
  const navbar = document.querySelector('.navbar');
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        const y = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (y / docHeight) * 100 : 0;
        progressBar.style.width = progress + '%';

        if (topbar) {
          if (y > 80) topbar.classList.add('hidden');
          else topbar.classList.remove('hidden');
        }
        if (navbar) {
          if (y > 80) navbar.classList.add('scrolled');
          else navbar.classList.remove('scrolled');
        }
        ticking = false;
      });
      ticking = true;
    }
  });

  /* ---------- Hamburger Menu ---------- */
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- Active Nav Link ---------- */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ---------- Typewriter Effect ---------- */
  const twEl = document.querySelector('.typewriter');
  if (twEl) {
    const text = twEl.dataset.text || 'An Activated Carbon Manufacturing Company';
    twEl.innerHTML = '<span class="cursor"></span>';
    let i = 0;
    const span = document.createElement('span');
    twEl.prepend(span);
    function typeChar() {
      if (i < text.length) {
        span.textContent += text.charAt(i);
        i++;
        setTimeout(typeChar, 50);
      }
    }
    setTimeout(typeChar, 1200);
  }

  /* ---------- Letter-by-letter Hero H1 ---------- */
  const heroH1 = document.querySelector('.hero-h1');
  if (heroH1) {
    const text = heroH1.textContent;
    heroH1.innerHTML = '';
    [...text].forEach((char, idx) => {
      const span = document.createElement('span');
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.style.animationDelay = `${idx * 0.06}s`;
      heroH1.appendChild(span);
    });
  }

  /* ---------- CountUp with IntersectionObserver ---------- */
  const statNumbers = document.querySelectorAll('.stat-number');
  if (statNumbers.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.dataset.counted) {
          entry.target.dataset.counted = 'true';
          const target = parseInt(entry.target.dataset.target);
          const suffix = entry.target.dataset.suffix || '';
          const duration = 2000;
          const startTime = performance.now();
          function animate(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.floor(eased * target);
            entry.target.textContent = current.toLocaleString() + suffix;
            if (progress < 1) requestAnimationFrame(animate);
          }
          requestAnimationFrame(animate);
        }
      });
    }, { threshold: 0.3 });
    statNumbers.forEach(el => observer.observe(el));
  }

  /* ==============================================
     CUSTOM REVEAL ANIMATION SYSTEM
     ============================================== */

  // Inject reveal classes onto animatable elements
  function injectRevealClasses() {
    // Section headings & eyebrows
    document.querySelectorAll('.section-heading, .eyebrow, .section-subtext').forEach(el => {
      if (!el.closest('.hero-content') && !el.closest('.page-hero')) {
        el.classList.add('reveal-ready');
      }
    });

    // Cards with staggered delays
    const cardGroups = [
      '.awards-grid .award-card',
      '.facility-grid .facility-card',
      '.group-grid .group-card',
      '.packing-grid .packing-card',
      '.quality-grid .quality-card',
      '.export-grid .export-item',
      '.process-grid .process-step',
      '.stats-grid .stat-item',
    ];
    cardGroups.forEach(selector => {
      document.querySelectorAll(selector).forEach((card, idx) => {
        card.classList.add('reveal-ready');
        card.setAttribute('data-delay', Math.min(idx + 1, 6));
      });
    });

    // Feature pills
    document.querySelectorAll('.feature-pill').forEach((pill, idx) => {
      pill.classList.add('reveal-scale');
      pill.setAttribute('data-delay', Math.min(idx + 1, 4));
    });

    // 2-col layouts: left slides left, right slides right
    document.querySelectorAll('.about-snapshot .grid-2').forEach(grid => {
      const children = grid.children;
      if (children[0]) children[0].classList.add('reveal-left');
      if (children[1]) children[1].classList.add('reveal-right');
    });

    // Timeline items alternate
    document.querySelectorAll('.timeline-item').forEach((item, idx) => {
      item.classList.add(idx % 2 === 0 ? 'reveal-left' : 'reveal-right');
    });

    // Management card
    document.querySelectorAll('.mgmt-card').forEach(el => el.classList.add('reveal-scale'));

    // Brochure section children
    document.querySelectorAll('.brochure-section > .container > *').forEach((el, idx) => {
      el.classList.add('reveal-ready');
      el.setAttribute('data-delay', Math.min(idx + 1, 4));
    });

    // Contact grid halves
    document.querySelectorAll('.contact-grid > *').forEach((el, idx) => {
      el.classList.add(idx === 0 ? 'reveal-left' : 'reveal-right');
    });

    // Image wrappers
    document.querySelectorAll('.image-wrapper').forEach(el => {
      el.classList.add('img-reveal');
    });

    // Motto strip
    document.querySelectorAll('.motto-strip h2, .motto-strip p').forEach(el => {
      el.classList.add('reveal-scale');
    });

    // Region flags
    document.querySelectorAll('.region-flags span').forEach((el, idx) => {
      el.classList.add('reveal-ready');
      el.setAttribute('data-delay', Math.min(idx + 1, 6));
    });

    // Footer columns
    document.querySelectorAll('.footer-col').forEach((el, idx) => {
      el.classList.add('reveal-ready');
      el.setAttribute('data-delay', Math.min(idx + 1, 4));
    });

    // Section dividers (add them dynamically after headings)
    document.querySelectorAll('.section .section-heading').forEach(heading => {
      if (!heading.nextElementSibling || !heading.nextElementSibling.classList.contains('section-divider')) {
        const divider = document.createElement('div');
        divider.className = 'section-divider';
        heading.insertAdjacentElement('afterend', divider);
      }
    });
  }

  // Observe and reveal
  function setupRevealObserver() {
    const revealables = document.querySelectorAll('.reveal-ready, .reveal-left, .reveal-right, .reveal-scale, .img-reveal, .section-divider');

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealables.forEach(el => observer.observe(el));
  }

  injectRevealClasses();
  // Small delay to let DOM settle, then start observing
  requestAnimationFrame(() => {
    setupRevealObserver();
  });

  /* ---------- ScrollReveal Initialization (supplementary) ---------- */
  if (typeof ScrollReveal !== 'undefined') {
    const sr = ScrollReveal({
      origin: 'bottom',
      distance: '40px',
      duration: 700,
      delay: 80,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      reset: false,
      mobile: true,
      viewFactor: 0.1
    });

    // Product cards (dynamically rendered, need SR)
    sr.reveal('.product-card', { delay: 60, interval: 60 });

    // Page hero content
    sr.reveal('.page-hero .eyebrow', { delay: 100, distance: '30px' });
    sr.reveal('.page-hero h1', { delay: 200, distance: '30px' });
    sr.reveal('.page-hero .breadcrumb', { delay: 300, distance: '20px' });

    // World map
    sr.reveal('.world-map-container', { delay: 200, distance: '40px' });

    // Pulse dots stagger
    sr.reveal('.pulse-dot', { delay: 100, interval: 150, distance: '0px', scale: 0.5 });
  }

  /* ---------- Parallax (About image) ---------- */
  const parallaxEls = document.querySelectorAll('[data-parallax]');
  if (parallaxEls.length) {
    window.addEventListener('scroll', () => {
      if (!ticking) return; // Reuse ticking from scroll handler
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const offset = (window.scrollY - el.offsetTop) * speed;
          el.style.transform = `translateY(${offset}px)`;
        }
      });
    });
  }

  /* ---------- Scroll Indicator Click ---------- */
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', () => {
      const hero = document.querySelector('.hero');
      if (hero && hero.nextElementSibling) {
        hero.nextElementSibling.scrollIntoView({ behavior: 'smooth' });
      }
    });
    scrollIndicator.style.cursor = 'pointer';
  }

  /* ---------- Smooth Scroll for Anchor Links ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId && targetId !== '#') {
        e.preventDefault();
        const target = document.querySelector(targetId);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

  /* ---------- UNIQUE SCROLL EFFECT: Tilt Cards on Scroll ---------- */
  const tiltCards = document.querySelectorAll('.facility-card, .award-card, .group-card, .packing-card');
  if (tiltCards.length) {
    window.addEventListener('scroll', () => {
      tiltCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const centerY = rect.top + rect.height / 2;
          const viewCenter = window.innerHeight / 2;
          const offset = (centerY - viewCenter) / viewCenter;
          card.style.transform = `perspective(800px) rotateX(${offset * 3}deg)`;
        }
      });
    });
  }

  /* ---------- UNIQUE SCROLL EFFECT: Parallax Speed Layers ---------- */
  const sections = document.querySelectorAll('.section, .section-alt');
  if (sections.length) {
    window.addEventListener('scroll', () => {
      sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = 1 - (rect.top / window.innerHeight);
          const headings = section.querySelectorAll('.section-heading');
          headings.forEach(h => {
            h.style.transform = `translateY(${(1 - progress) * 15}px)`;
          });
        }
      });
    });
  }

  /* ---------- UNIQUE SCROLL EFFECT: Image Zoom on Scroll ---------- */
  const zoomImages = document.querySelectorAll('.image-wrapper img, .step-img img, .award-img img');
  if (zoomImages.length) {
    window.addEventListener('scroll', () => {
      zoomImages.forEach(img => {
        const rect = img.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          const progress = Math.max(0, Math.min(1, 1 - rect.top / window.innerHeight));
          const scale = 1 + progress * 0.05;
          img.style.transform = `scale(${scale})`;
          img.style.transition = 'transform 0.3s ease-out';
        }
      });
    });
  }

  /* ---------- UNIQUE SCROLL EFFECT: Navbar shadow intensity ---------- */
  if (navbar) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      const shadow = Math.min(y / 300, 1);
      navbar.style.boxShadow = `0 ${2 + shadow * 6}px ${8 + shadow * 20}px rgba(0,0,0,${0.03 + shadow * 0.07})`;
    });
  }

});

