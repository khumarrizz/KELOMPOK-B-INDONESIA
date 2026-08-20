// ===================================================
// style.js — Interactivity & Animations
// LHO Pisang — Neobrutalism Edition
// ===================================================

document.addEventListener('DOMContentLoaded', () => {

  // ===== ELEMENTS =====
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('.section');
  const navToggle = document.getElementById('navToggle');
  const navLinksContainer = document.getElementById('navLinks');

  // ===== ACTIVE NAV TRACKING =====
  function updateActiveNav() {
    const scrollY = window.scrollY + window.innerHeight / 3;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  // ===== SMOOTH SCROLL NAV =====
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const targetSection = document.getElementById(targetId);

      if (targetSection) {
        const offset = 90;
        window.scrollTo({
          top: targetSection.offsetTop - offset,
          behavior: 'smooth'
        });

        // Close mobile menu
        navLinksContainer.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ===== MOBILE NAV TOGGLE =====
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinksContainer.classList.toggle('open');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen.toString());
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        navLinksContainer.classList.remove('open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ===== NAVBAR HIDE/SHOW ON SCROLL =====
  let lastScrollY = window.scrollY;
  let navHidden = false;

  function handleNavVisibility() {
    // If mobile menu is expanded, do not hide navbar
    if (navLinksContainer && navLinksContainer.classList.contains('open')) {
      return;
    }

    const currentY = window.scrollY;
    const delta = currentY - lastScrollY;

    if (delta > 20 && currentY > 160 && !navHidden) {
      navbar.style.transform = 'translateX(-50%) translateY(-140%)';
      navbar.style.opacity = '0';
      navbar.style.pointerEvents = 'none';
      navHidden = true;
    } else if ((delta < -12 || currentY < 80) && navHidden) {
      navbar.style.transform = 'translateX(-50%) translateY(0)';
      navbar.style.opacity = '1';
      navbar.style.pointerEvents = 'auto';
      navHidden = false;
    }

    lastScrollY = currentY;
  }

  // ===== REVEAL ON SCROLL =====
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '50px 0px 50px 0px'
  });

  revealEls.forEach(el => revealObserver.observe(el));

  // ===== THROTTLED SCROLL =====
  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveNav();
        handleNavVisibility();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  // ===== TEAM CARD TILT (desktop) =====
  if (window.matchMedia('(hover: hover)').matches) {
    const teamCards = document.querySelectorAll('.team-card');
    teamCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const cx = rect.width / 2;
        const cy = rect.height / 2;
        const rx = ((y - cy) / cy) * -4;
        const ry = ((x - cx) / cx) * 4;
        card.style.transform = `translateY(-6px) perspective(500px) rotateX(${rx}deg) rotateY(${ry}deg) rotate(-1deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ===== BAGIAN ITEMS PARALLAX-LIKE SUBTLE EFFECT =====
  if (window.matchMedia('(hover: hover)').matches) {
    const bagianItems = document.querySelectorAll('.bagian-item');
    bagianItems.forEach(item => {
      const img = item.querySelector('.bagian-img-container');
      if (img) {
        item.addEventListener('mousemove', (e) => {
          const rect = item.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;
          img.style.transform = `rotate(-1deg) scale(1.02) translate(${x * 8}px, ${y * 8}px)`;
        });

        item.addEventListener('mouseleave', () => {
          img.style.transform = '';
        });
      }
    });
  }

  // ===== MANFAAT CARD HOVER WIGGLE =====
  const manfaatCards = document.querySelectorAll('.manfaat-card');
  manfaatCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.manfaat-card-icon');
      if (icon) {
        icon.style.animation = 'none';
        icon.offsetHeight; // reflow
        icon.style.animation = 'wiggle 0.5s ease';
      }
    });
  });

  // Add wiggle animation dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes wiggle {
      0% { transform: rotate(0deg); }
      25% { transform: rotate(-10deg); }
      50% { transform: rotate(10deg); }
      75% { transform: rotate(-5deg); }
      100% { transform: rotate(0deg); }
    }
  `;
  document.head.appendChild(style);

  // ===== HERO TAG CLICK FUN =====
  const heroTag = document.querySelector('.hero-tag');
  if (heroTag) {
    heroTag.addEventListener('click', () => {
      const r = (Math.random() - 0.5) * 12;
      heroTag.style.transform = `rotate(${r}deg) scale(1.1)`;
      setTimeout(() => {
        heroTag.style.transform = `rotate(${r}deg) scale(1)`;
      }, 300);
    });
  }

  // ===== KEYBOARD NAV =====
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const current = getCurrentSection();
      const arr = Array.from(sections);
      const idx = arr.indexOf(current);
      let target;

      if (e.key === 'ArrowDown') {
        target = Math.min(idx + 1, arr.length - 1);
      } else {
        target = Math.max(idx - 1, 0);
      }

      window.scrollTo({
        top: arr[target].offsetTop - 90,
        behavior: 'smooth'
      });
    }

    if (e.key === 'Escape') {
      navLinksContainer.classList.remove('open');
      navToggle.classList.remove('active');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });

  function getCurrentSection() {
    const scrollY = window.scrollY + window.innerHeight / 3;
    let current = sections[0];
    sections.forEach(s => {
      if (scrollY >= s.offsetTop) current = s;
    });
    return current;
  }

  // ===== INIT =====
  updateActiveNav();

  // ===== EASTER EGG =====
  console.log(
    '%c🍌 LHO Pisang — Neobrutalism Edition',
    'background: #ffe156; color: #1a1a2e; font-size: 16px; font-weight: bold; padding: 12px 24px; border: 3px solid #1a1a2e;'
  );

});
