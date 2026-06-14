/* ============================================================
   Akash Panchal — Portfolio JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- PAGE LOADER ---------- */
  const loader = document.getElementById('pageLoader');
  window.addEventListener('load', () => {
    setTimeout(() => loader && loader.classList.add('loaded'), 600);
  });

  /* ---------- CUSTOM CURSOR ---------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  if (cursorDot && cursorRing && window.matchMedia('(hover: hover)').matches) {
    let ringX = 0, ringY = 0, mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });
    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = `${ringX}px`;
      cursorRing.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    animateRing();

    const hoverables = document.querySelectorAll('a, button, .skill-card, .project-card, .contact-link, input, textarea');
    hoverables.forEach(el => {
      el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
      el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
    });
  }

  /* ---------- NAVBAR SCROLL STATE ---------- */
  const nav = document.getElementById('mainNav');
  const onScrollNav = () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav);

  /* ---------- ACTIVE NAV LINK ON SCROLL ---------- */
  const navLinks = document.querySelectorAll('.nav-pill');
  const sections = Array.from(navLinks).map(link => document.querySelector(link.getAttribute('href')));
  const setActiveLink = () => {
    let current = sections[0];
    const scrollPos = window.scrollY + window.innerHeight * 0.35;
    sections.forEach(sec => {
      if (sec && sec.offsetTop <= scrollPos) current = sec;
    });
    navLinks.forEach(link => {
      const target = document.querySelector(link.getAttribute('href'));
      link.classList.toggle('active', target === current);
    });
  };
  setActiveLink();
  window.addEventListener('scroll', setActiveLink);

  /* close mobile nav on link click */
  const navMenu = document.getElementById('navMenu');
  navLinks.forEach(link => link.addEventListener('click', () => {
    if (navMenu.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
    }
  }));

  /* ---------- TYPED ROLE TEXT ---------- */
  const typedEl = document.getElementById('typedText');
  if (typedEl) {
    const roles = [
      'Java Backend Developer',
      'Spring Boot Engineer',
      'REST API Developer',
      'Full Stack Enthusiast'
    ];
    let roleIndex = 0, charIndex = 0, deleting = false;

    function typeLoop() {
      const word = roles[roleIndex];
      if (!deleting) {
        charIndex++;
        typedEl.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          setTimeout(typeLoop, 1500);
          return;
        }
      } else {
        charIndex--;
        typedEl.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      }
      setTimeout(typeLoop, deleting ? 45 : 80);
    }
    typeLoop();
  }

  /* ---------- SCROLL REVEAL ---------- */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => entry.target.classList.add('in-view'), delay);
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ---------- STAT COUNTERS ---------- */
  const counters = document.querySelectorAll('.stat-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count, 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 40));
        const tick = () => {
          current += step;
          if (current >= target) { el.textContent = target; return; }
          el.textContent = current;
          requestAnimationFrame(tick);
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(el => counterObserver.observe(el));

  /* ---------- SKILL BARS ---------- */
  const skillBars = document.querySelectorAll('.skill-bar');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target.querySelector('.skill-fill');
        const width = entry.target.dataset.width;
        requestAnimationFrame(() => { fill.style.width = `${width}%`; });
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skillBars.forEach(el => skillObserver.observe(el));

  /* ---------- SKILL CARD MOUSE GLOW ---------- */
  document.querySelectorAll('.skill-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  /* ---------- BACK TO TOP ---------- */
  const backTop = document.getElementById('backTop');
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 600);
  });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- CONTACT FORM (demo only) ---------- */
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btnText = document.getElementById('btnText');
      const btnLoader = document.getElementById('btnLoader');
      const formMsg = document.getElementById('formMsg');

      btnText.style.display = 'none';
      btnLoader.style.display = 'inline-flex';

      setTimeout(() => {
        btnText.style.display = 'inline-flex';
        btnLoader.style.display = 'none';
        formMsg.style.display = 'block';
        formMsg.className = 'form-message mt-3 success';
        formMsg.textContent = 'Thanks for reaching out! I\'ll get back to you soon.';
        form.reset();
        setTimeout(() => { formMsg.style.display = 'none'; }, 4000);
      }, 1100);
    });
  }

  /* ---------- HERO PARTICLE NETWORK ---------- */
  const canvas = document.getElementById('heroCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height, nodes = [];
    const colors = ['rgba(255,201,60,', 'rgba(94,200,242,', 'rgba(92,224,176,'];

    function resize() {
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      const count = Math.min(70, Math.floor((width * height) / 18000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = n.color + '0.85)';
        ctx.fill();
      });
      const maxDist = 140;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j];
          const dx = a.x - b.x, dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(148,163,184,${0.12 * (1 - dist / maxDist)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(step);
    }

    resize();
    step();
    window.addEventListener('resize', () => resize());
  }

});


// /* ============================================================
//    AKASH PANCHAL — PORTFOLIO JS
//    Canvas Particles | Typed Text | Scroll Reveal | Counter
// ============================================================ */

// // ===== PAGE LOADER =====
// window.addEventListener('load', () => {
//   setTimeout(() => {
//     const loader = document.getElementById('pageLoader');
//     if (loader) loader.classList.add('hide');
//   }, 2000);
// });

// // ===== CURSOR =====
// const cursorDot = document.getElementById('cursorDot');
// const cursorRing = document.getElementById('cursorRing');
// let mouseX = 0, mouseY = 0;
// let ringX = 0, ringY = 0;

// document.addEventListener('mousemove', (e) => {
//   mouseX = e.clientX;
//   mouseY = e.clientY;
//   cursorDot.style.left = mouseX + 'px';
//   cursorDot.style.top = mouseY + 'px';
// });

// (function animateRing() {
//   ringX += (mouseX - ringX) * 0.12;
//   ringY += (mouseY - ringY) * 0.12;
//   cursorRing.style.left = ringX + 'px';
//   cursorRing.style.top = ringY + 'px';
//   requestAnimationFrame(animateRing);
// })();

// document.querySelectorAll('a, button, .skill-card, .project-card').forEach(el => {
//   el.addEventListener('mouseenter', () => cursorRing.classList.add('active'));
//   el.addEventListener('mouseleave', () => cursorRing.classList.remove('active'));
// });

// // ===== CANVAS PARTICLE NETWORK =====
// const canvas = document.getElementById('heroCanvas');
// const ctx = canvas.getContext('2d');
// let particles = [];
// let animId;

// function resizeCanvas() {
//   canvas.width = window.innerWidth;
//   canvas.height = window.innerHeight;
// }
// resizeCanvas();
// window.addEventListener('resize', () => { resizeCanvas(); initParticles(); });

// class Particle {
//   constructor() { this.reset(); }
//   reset() {
//     this.x = Math.random() * canvas.width;
//     this.y = Math.random() * canvas.height;
//     this.vx = (Math.random() - 0.5) * 0.5;
//     this.vy = (Math.random() - 0.5) * 0.5;
//     this.size = Math.random() * 1.5 + 0.5;
//     this.opacity = Math.random() * 0.5 + 0.1;
//     this.color = Math.random() > 0.6 ? '255,214,0' : '59,130,246';
//   }
//   update() {
//     this.x += this.vx;
//     this.y += this.vy;
//     if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) this.reset();
//   }
//   draw() {
//     ctx.beginPath();
//     ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//     ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
//     ctx.fill();
//   }
// }

// function initParticles() {
//   const count = Math.floor((canvas.width * canvas.height) / 8000);
//   particles = Array.from({ length: Math.min(count, 120) }, () => new Particle());
// }

// function drawConnections() {
//   const maxDist = 130;
//   for (let i = 0; i < particles.length; i++) {
//     for (let j = i + 1; j < particles.length; j++) {
//       const dx = particles[i].x - particles[j].x;
//       const dy = particles[i].y - particles[j].y;
//       const dist = Math.sqrt(dx * dx + dy * dy);
//       if (dist < maxDist) {
//         const alpha = (1 - dist / maxDist) * 0.15;
//         ctx.beginPath();
//         ctx.moveTo(particles[i].x, particles[i].y);
//         ctx.lineTo(particles[j].x, particles[j].y);
//         ctx.strokeStyle = `rgba(255,214,0,${alpha})`;
//         ctx.lineWidth = 0.5;
//         ctx.stroke();
//       }
//     }
//   }
// }

// function animateParticles() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   particles.forEach(p => { p.update(); p.draw(); });
//   drawConnections();
//   animId = requestAnimationFrame(animateParticles);
// }

// initParticles();
// animateParticles();

// // ===== TYPED TEXT =====
// const phrases = [
//   'Java Backend Developer',
//   'Spring Boot Engineer',
//   'REST API Architect',
//   'Full Stack Developer',
//   'Problem Solver'
// ];
// let phraseIndex = 0, charIndex = 0, isDeleting = false;
// const typedEl = document.getElementById('typedText');

// function type() {
//   const current = phrases[phraseIndex];
//   if (!isDeleting) {
//     typedEl.textContent = current.substring(0, charIndex + 1);
//     charIndex++;
//     if (charIndex === current.length) {
//       isDeleting = true;
//       setTimeout(type, 1800);
//       return;
//     }
//   } else {
//     typedEl.textContent = current.substring(0, charIndex - 1);
//     charIndex--;
//     if (charIndex === 0) {
//       isDeleting = false;
//       phraseIndex = (phraseIndex + 1) % phrases.length;
//     }
//   }
//   setTimeout(type, isDeleting ? 50 : 80);
// }
// setTimeout(type, 1000);

// // ===== NAVBAR SCROLL =====
// const mainNav = document.getElementById('mainNav');
// const navLinks = document.querySelectorAll('.nav-pill');

// function onScroll() {
//   if (window.scrollY > 50) mainNav.classList.add('scrolled');
//   else mainNav.classList.remove('scrolled');

//   const sections = document.querySelectorAll('section[id]');
//   let current = '';
//   sections.forEach(sec => {
//     if (window.scrollY >= sec.offsetTop - 100) current = sec.id;
//   });
//   navLinks.forEach(link => {
//     link.classList.remove('active');
//     if (link.getAttribute('href') === '#' + current) link.classList.add('active');
//   });

//   // Back to top
//   const btn = document.getElementById('backTop');
//   if (window.scrollY > 400) btn.classList.add('visible');
//   else btn.classList.remove('visible');
// }
// window.addEventListener('scroll', onScroll, { passive: true });

// // ===== BACK TO TOP =====
// document.getElementById('backTop').addEventListener('click', () => {
//   window.scrollTo({ top: 0, behavior: 'smooth' });
// });

// // ===== SCROLL REVEAL =====
// const revealObserver = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       const delay = entry.target.dataset.delay || 0;
//       setTimeout(() => {
//         entry.target.classList.add('visible');
//       }, parseInt(delay));
//       revealObserver.unobserve(entry.target);

//       // Trigger skill bars if inside visible section
//       const bars = entry.target.querySelectorAll('.skill-fill');
//       bars.forEach(bar => {
//         const pct = bar.parentElement.dataset.width;
//         setTimeout(() => { bar.style.width = pct + '%'; }, parseInt(delay) + 200);
//       });
//     }
//   });
// }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

// document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
//   revealObserver.observe(el);
// });

// // Skill bars not inside reveal cards (direct)
// const skillBarObserver = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       const fill = entry.target.querySelector('.skill-fill');
//       if (fill) {
//         const pct = entry.target.dataset.width;
//         setTimeout(() => { fill.style.width = pct + '%'; }, 300);
//       }
//       skillBarObserver.unobserve(entry.target);
//     }
//   });
// }, { threshold: 0.3 });

// document.querySelectorAll('.skill-bar').forEach(el => skillBarObserver.observe(el));

// // ===== COUNTER ANIMATION =====
// const counterObserver = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if (entry.isIntersecting) {
//       animateCounter(entry.target);
//       counterObserver.unobserve(entry.target);
//     }
//   });
// }, { threshold: 0.5 });

// document.querySelectorAll('.stat-num').forEach(el => counterObserver.observe(el));

// function animateCounter(el) {
//   const target = parseInt(el.dataset.count);
//   let current = 0;
//   const step = target / 30;
//   const timer = setInterval(() => {
//     current += step;
//     if (current >= target) { el.textContent = target; clearInterval(timer); }
//     else el.textContent = Math.floor(current);
//   }, 40);
// }

// // ===== CONTACT FORM =====
// document.getElementById('contactForm').addEventListener('submit', function(e) {
//   e.preventDefault();
//   const name = document.getElementById('fname').value.trim();
//   const email = document.getElementById('femail').value.trim();
//   const message = document.getElementById('fmessage').value.trim();
//   const formMsg = document.getElementById('formMsg');
//   const btnText = document.getElementById('btnText');
//   const btnLoader = document.getElementById('btnLoader');

//   if (!name || !email || !message) {
//     formMsg.style.display = 'block';
//     formMsg.className = 'form-message error';
//     formMsg.textContent = '⚠ Please fill in all required fields.';
//     return;
//   }
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//     formMsg.style.display = 'block';
//     formMsg.className = 'form-message error';
//     formMsg.textContent = '⚠ Please enter a valid email address.';
//     return;
//   }

//   btnText.style.display = 'none';
//   btnLoader.style.display = 'inline-flex';

//   // Simulate send
//   setTimeout(() => {
//     btnText.style.display = 'inline-flex';
//     btnLoader.style.display = 'none';
//     formMsg.style.display = 'block';
//     formMsg.className = 'form-message success';
//     formMsg.textContent = '✓ Message sent! Akash will get back to you soon.';
//     document.getElementById('contactForm').reset();
//     setTimeout(() => { formMsg.style.display = 'none'; }, 4000);
//   }, 1600);
// });

// // ===== SMOOTH SCROLL FOR NAV LINKS =====
// document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//   anchor.addEventListener('click', function(e) {
//     const target = document.querySelector(this.getAttribute('href'));
//     if (target) {
//       e.preventDefault();
//       target.scrollIntoView({ behavior: 'smooth', block: 'start' });
//       // Close mobile nav
//       const bsCollapse = document.getElementById('navMenu');
//       if (bsCollapse.classList.contains('show')) {
//         bootstrap.Collapse.getInstance(bsCollapse)?.hide();
//       }
//     }
//   });
// });

// // ===== TILT EFFECT ON PROJECT CARDS =====
// document.querySelectorAll('.project-card, .skill-card').forEach(card => {
//   card.addEventListener('mousemove', (e) => {
//     const rect = card.getBoundingClientRect();
//     const cx = rect.left + rect.width / 2;
//     const cy = rect.top + rect.height / 2;
//     const dx = (e.clientX - cx) / (rect.width / 2);
//     const dy = (e.clientY - cy) / (rect.height / 2);
//     card.style.transform = `perspective(800px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg) translateY(-4px)`;
//   });
//   card.addEventListener('mouseleave', () => {
//     card.style.transform = '';
//   });
// });

// // ===== REDUCED MOTION =====
// if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
//   document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach(el => {
//     el.classList.add('visible');
//   });
//   cancelAnimationFrame(animId);
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
// }