/* ======================================================
   SARA RAMÍREZ — PORTFOLIO
   JavaScript Vanilla — interacciones
   ====================================================== */

(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none)').matches;

  /* ---------------------------------------------------
     1. CUSTOM CURSOR
  --------------------------------------------------- */
  if (!isTouch) {
    const dot = document.getElementById('cursorDot');
    const star = document.getElementById('cursorStar');
    let mouseX = innerWidth / 2, mouseY = innerHeight / 2;
    let starX = mouseX, starY = mouseY;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.left = mouseX + 'px';
      dot.style.top = mouseY + 'px';
    });

    function animateCursor() {
      starX += (mouseX - starX) * 0.18;
      starY += (mouseY - starY) * 0.18;
      star.style.left = starX + 'px';
      star.style.top = starY + 'px';
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // grow the star cursor over interactive elements
    document.querySelectorAll('a, button, .tag, .sticker-chip, .polaroid, input, textarea').forEach(el => {
      el.addEventListener('mouseenter', () => star.classList.add('big'));
      el.addEventListener('mouseleave', () => star.classList.remove('big'));
    });

    // hide native-looking cursor visuals when leaving window
    document.addEventListener('mouseleave', () => {
      dot.style.opacity = '0';
      star.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
      dot.style.opacity = '1';
      star.style.opacity = '1';
    });
  }

  /* ---------------------------------------------------
     2. NAVBAR — scroll state + mobile toggle
  --------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navToggle.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ---------------------------------------------------
     3. FLOATING DECORATIVE ELEMENTS IN HERO
  --------------------------------------------------- */
  const floaterEmojis = ['✦', '🌸', '⭐', '☁️', '🌷', '✿', '💫'];
  const floaterContainer = document.getElementById('heroFloaters');

  if (floaterContainer && !prefersReducedMotion) {
    const count = isTouch ? 6 : 10;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('span');
      el.className = 'floater-item';
      el.textContent = floaterEmojis[i % floaterEmojis.length];
      el.style.left = Math.random() * 96 + '%';
      el.style.top = Math.random() * 90 + '%';
      el.style.fontSize = (0.9 + Math.random() * 0.9) + 'rem';
      el.style.animationDuration = (5 + Math.random() * 6) + 's';
      el.style.animationDelay = (Math.random() * 4) + 's';
      floaterContainer.appendChild(el);
    }
  }

  /* ---------------------------------------------------
     4. MOUSE PARALLAX ON HERO BLOBS
  --------------------------------------------------- */
  const hero = document.getElementById('hero');
  const parallaxEls = document.querySelectorAll('.blob');

  if (hero && !isTouch && !prefersReducedMotion) {
    hero.addEventListener('mousemove', (e) => {
      const { innerWidth: w, innerHeight: h } = window;
      const relX = (e.clientX - w / 2) / w;
      const relY = (e.clientY - h / 2) / h;

      parallaxEls.forEach(el => {
        const depth = parseFloat(el.dataset.depth || 0.03);
        const moveX = relX * depth * 600;
        const moveY = relY * depth * 600;
        el.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });
    });
  }

  /* ---------------------------------------------------
     5. SCROLL REVEAL (IntersectionObserver)
  --------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------------------------------------------------
     6. CONTACT FORM — friendly inline feedback
  --------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.querySelector('[name="name"]').value.trim();

      status.textContent = `¡Gracias${name ? ', ' + name.split(' ')[0] : ''}! Tu mensaje voló directo a mi bandeja ✨`;
      form.reset();

      setTimeout(() => { status.textContent = ''; }, 6000);
    });
  }

  /* ---------------------------------------------------
     7. SMOOTH ANCHOR SCROLL (fallback safety for older browsers)
  --------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

})();
