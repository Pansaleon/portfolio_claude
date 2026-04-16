/* ─── CURSOR ─────────────────────────────── */
const cursor      = document.getElementById('cursor');
const cursorTrail = document.getElementById('cursorTrail');

let mx = -100, my = -100;
let tx = -100, ty = -100;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

(function animateTrail() {
  tx += (mx - tx) * 0.14;
  ty += (my - ty) * 0.14;
  cursorTrail.style.left = tx + 'px';
  cursorTrail.style.top  = ty + 'px';
  requestAnimationFrame(animateTrail);
})();

document.addEventListener('mouseleave', () => {
  cursor.style.opacity = '0';
  cursorTrail.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  cursor.style.opacity = '1';
  cursorTrail.style.opacity = '1';
});

/* ─── NAVBAR ─────────────────────────────── */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const open = navLinks.classList.contains('open');
  hamburger.children[0].style.transform = open ? 'rotate(45deg) translate(5px, 5px)' : '';
  hamburger.children[1].style.transform = open ? 'rotate(-45deg) translate(5px, -5px)' : '';
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.children[0].style.transform = '';
    hamburger.children[1].style.transform = '';
  });
});

/* ─── SCROLL REVEAL ──────────────────────── */
const fadeEls = document.querySelectorAll(
  '.bento-card, .bento-col, .exp-item, .skill-card, .skill-feature-card, .cert-item, .contact-card, .section-heading, .contact-heading'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

fadeEls.forEach((el, i) => {
  el.classList.add('fade-in');
  el.style.transitionDelay = `${(i % 5) * 70}ms`;
  revealObserver.observe(el);
});

/* ─── ACTIVE NAV LINK ────────────────────── */
const sections   = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('#navLinks a[href^="#"]');

new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchors.forEach(a => a.style.color = '');
      const match = document.querySelector(`#navLinks a[href="#${e.target.id}"]`);
      if (match) match.style.color = 'var(--text)';
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' }).observe;

sections.forEach(s => {
  new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navAnchors.forEach(a => a.classList.remove('nav-active'));
        const match = document.querySelector(`#navLinks a[href="#${e.target.id}"]`);
        if (match) match.classList.add('nav-active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' }).observe(s);
});

/* ─── BENTO CARD TILT ────────────────────── */
document.querySelectorAll('.bento-card, .skill-card, .skill-feature-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const x      = (e.clientX - rect.left) / rect.width  - 0.5;
    const y      = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-3px) rotateX(${-y * 4}deg) rotateY(${x * 4}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
    setTimeout(() => card.style.transition = '', 500);
  });
});

/* ─── HERO PARALLAX ──────────────────────── */
const orbs = document.querySelectorAll('.orb');
document.addEventListener('mousemove', e => {
  const cx = (e.clientX / window.innerWidth  - 0.5);
  const cy = (e.clientY / window.innerHeight - 0.5);
  orbs.forEach((orb, i) => {
    const factor = (i + 1) * 18;
    orb.style.transform = `translate(${cx * factor}px, ${cy * factor}px)`;
  });
});
