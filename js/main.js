/* ─── CURSOR ─── */
const cursor = document.createElement('div');
cursor.className = 'cursor';
const ring = document.createElement('div');
ring.className = 'cursor-ring';
document.body.append(cursor, ring);

let mx = 0, my = 0, rx = 0, ry = 0;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animateCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .skill-card, .project-card, .exp-card').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('hover'); ring.classList.add('hover'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('hover'); ring.classList.remove('hover'); });
});

/* ─── NAVBAR SCROLL ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

/* ─── BURGER MENU ─── */
const burger = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
burger.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
  const spans = burger.querySelectorAll('span');
  const isOpen = mobileMenu.classList.contains('open');
  spans[0].style.transform = isOpen ? 'rotate(45deg) translate(5px,5px)' : '';
  spans[1].style.opacity = isOpen ? '0' : '1';
  spans[2].style.transform = isOpen ? 'rotate(-45deg) translate(5px,-5px)' : '';
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

/* ─── SCROLL REVEAL ─── */
const reveals = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
  });
}, { threshold: 0.1 });
reveals.forEach(el => io.observe(el));

/* ─── ACTIVE NAV LINK ─── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');
const ioNav = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navLinks.forEach(a => a.style.color = '');
      const active = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (active) active.style.color = 'var(--cyan)';
    }
  });
}, { rootMargin: '-40% 0px -55%' });
sections.forEach(s => ioNav.observe(s));

/* ─── LANGUAGE TOGGLE ─── */
let lang = 'en';
const langBtn = document.getElementById('langBtn');

function applyLang(l) {
  document.querySelectorAll('[data-en]').forEach(el => {
    const text = el.getAttribute('data-' + l);
    if (!text) return;
    // If element contains child elements (like <br>), use innerHTML
    if (text.includes('<br>') || text.includes('<span>')) {
      el.innerHTML = text;
    } else {
      el.textContent = text;
    }
  });
  langBtn.textContent = l === 'en' ? 'EN / PT' : 'PT / EN';
  document.documentElement.lang = l === 'en' ? 'en' : 'pt-BR';
}

langBtn.addEventListener('click', () => {
  lang = lang === 'en' ? 'pt' : 'en';
  applyLang(lang);

  // Animate button
  langBtn.style.transform = 'scale(0.9)';
  setTimeout(() => langBtn.style.transform = '', 150);
});

/* ─── SMOOTH SECTION ENTRY STAGGER ─── */
// Stagger skill cards and exp cards on reveal
const ioStagger = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const children = entry.target.querySelectorAll('.skill-card, .exp-card, .project-card');
      children.forEach((el, i) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.5s ${i * 0.1}s, transform 0.5s ${i * 0.1}s`;
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'none';
        }, 50 + i * 100);
      });
      ioStagger.unobserve(entry.target);
    }
  });
}, { threshold: 0.05 });

document.querySelectorAll('.skills-grid, .timeline, .projects-grid').forEach(el => ioStagger.observe(el));
