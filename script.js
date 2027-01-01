/* =========================================
   Social Work Portfolio – MSW PORTFOLIO SCRIPTS
   Premium Edition · Particles · Typing · Counters
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

  // --- Page Loader ---
  const loader = document.getElementById('page-loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('loaded');
    }, 600);
  });
  // Fallback: hide after 3s even if load event doesn't fire
  setTimeout(() => loader.classList.add('loaded'), 3000);

  // --- Particle Background ---
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animId;
    const PARTICLE_COUNT = 50;

    function resizeCanvas() {
      const hero = document.getElementById('hero');
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    }

    function createParticles() {
      particles = [];
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: Math.random() * 2 + 0.5,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          opacity: Math.random() * 0.5 + 0.15,
        });
      }
    }

    function drawParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isDark = document.body.classList.contains('dark-mode');
      const color = isDark ? '79, 174, 203' : '46, 134, 171';

      particles.forEach((p, i) => {
        // Move
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        // Draw dot
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${color}, ${p.opacity})`;
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(${color}, ${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });
      animId = requestAnimationFrame(drawParticles);
    }

    resizeCanvas();
    createParticles();
    drawParticles();
    window.addEventListener('resize', () => {
      resizeCanvas();
      createParticles();
    });
  }

  // --- Typing Animation ---
  const typedOutput = document.getElementById('typed-output');
  if (typedOutput) {
    const phrases = [
      'MSW Student',
      'Family Social Work Practitioner',
      'Community Advocate',
      'Counseling Enthusiast'
    ];
    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let speed = 70;

    // Add cursor
    const cursor = document.createElement('span');
    cursor.className = 'typed-cursor';
    typedOutput.parentNode.insertBefore(cursor, typedOutput.nextSibling);

    function typeLoop() {
      const current = phrases[phraseIdx];
      if (!isDeleting) {
        typedOutput.textContent = current.substring(0, charIdx + 1);
        charIdx++;
        if (charIdx === current.length) {
          isDeleting = true;
          speed = 2000; // pause at end
        } else {
          speed = 60 + Math.random() * 40;
        }
      } else {
        typedOutput.textContent = current.substring(0, charIdx - 1);
        charIdx--;
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          speed = 400; // pause before next word
        } else {
          speed = 30;
        }
      }
      setTimeout(typeLoop, speed);
    }
    typeLoop();
  }

  // --- Animated Counters ---
  function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
      if (counter.dataset.animated) return;
      const target = parseInt(counter.dataset.target);
      const hasPlus = counter.innerHTML.includes('+') || counter.querySelector('span');
      const duration = 1500;
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        counter.textContent = current;
        if (hasPlus) counter.textContent += '+';
        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }
      counter.dataset.animated = 'true';
      requestAnimationFrame(updateCounter);
    });
  }

  // --- Scroll Progress Bar ---
  const scrollProgress = document.getElementById('scroll-progress');
  const updateProgress = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = pct + '%';
  };

  // --- Navbar scroll effect ---
  const navbar = document.getElementById('navbar');
  const handleNavScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  };

  // --- Active nav link highlight ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  const highlightNav = () => {
    const scrollY = window.scrollY + 140;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  // --- Back to top button ---
  const backToTop = document.getElementById('back-to-top');
  const handleBackToTop = () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  };
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Combined scroll handler ---
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        updateProgress();
        handleNavScroll();
        highlightNav();
        handleBackToTop();
        ticking = false;
      });
      ticking = true;
    }
  });

  // --- Hamburger menu ---
  const hamburger = document.getElementById('hamburger');
  const navLinksEl = document.getElementById('nav-links');
  hamburger.addEventListener('click', () => {
    navLinksEl.classList.toggle('open');
    const icon = hamburger.querySelector('i');
    icon.classList.toggle('fa-bars');
    icon.classList.toggle('fa-times');
  });
  // Close menu on link click (mobile)
  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksEl.classList.remove('open');
      const icon = hamburger.querySelector('i');
      icon.classList.add('fa-bars');
      icon.classList.remove('fa-times');
    });
  });

  // --- Dark mode toggle ---
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;
  const savedTheme = localStorage.getItem('vr-theme');
  if (savedTheme === 'dark') {
    body.classList.replace('light-mode', 'dark-mode');
    themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
  }
  themeToggle.addEventListener('click', () => {
    const icon = themeToggle.querySelector('i');
    if (body.classList.contains('light-mode')) {
      body.classList.replace('light-mode', 'dark-mode');
      icon.classList.replace('fa-moon', 'fa-sun');
      localStorage.setItem('vr-theme', 'dark');
    } else {
      body.classList.replace('dark-mode', 'light-mode');
      icon.classList.replace('fa-sun', 'fa-moon');
      localStorage.setItem('vr-theme', 'light');
    }
  });

  // --- Intersection Observer for reveal animations ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');

        // Trigger counter animation when stats bar is visible
        if (entry.target.closest('.stats-bar')) {
          animateCounters();
        }

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  revealElements.forEach(el => revealObserver.observe(el));

  // --- Smooth scroll for all anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;
      e.preventDefault();
      const target = document.querySelector(targetId);
      if (target) {
        const offset = navbar.offsetHeight + 12;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  });

  // --- Tilt effect on profile image ---
  const heroImage = document.querySelector('.hero-image');
  if (heroImage && window.innerWidth > 768) {
    heroImage.addEventListener('mousemove', (e) => {
      const rect = heroImage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      const ring = heroImage.querySelector('.profile-ring');
      ring.style.transform = `translateY(-14px) rotateY(${x * 15}deg) rotateX(${-y * 15}deg)`;
    });
    heroImage.addEventListener('mouseleave', () => {
      const ring = heroImage.querySelector('.profile-ring');
      ring.style.transform = 'translateY(0)';
    });
  }

  // Initial calls
  updateProgress();
  handleNavScroll();
  handleBackToTop();
});
