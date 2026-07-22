// ---------- Header scroll state ----------
const header = document.getElementById('siteHeader');
const toTop = document.getElementById('toTop');
window.addEventListener('scroll', () => {
  if (header) header.classList.toggle('scrolled', window.scrollY > 40);
  if (toTop) toTop.classList.toggle('show', window.scrollY > 500);
});
if (toTop) toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

// ---------- Mobile menu ----------
const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');
if (burger && navLinks) {
  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    navLinks.classList.remove('open');
  }));
}

// ---------- Active nav link ----------
const sections = document.querySelectorAll('section[id]');
const navA = document.querySelectorAll('.nav-link');

// For standalone pages (Projects/Services/Blog) with no matching #section,
// mark the nav item whose plain href matches the current page as active.
(function setStaticActiveLink() {
  const path = location.pathname.split('/').pop() || 'index.html';
  navA.forEach(a => {
    const href = a.getAttribute('href');
    if (!href.includes('#') && href === path) a.classList.add('active');
  });
})();

if (sections.length && navA.length) {
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      const top = sec.offsetTop - 140;
      if (window.scrollY >= top) current = sec.getAttribute('id');
    });
    navA.forEach(a => {
      const hash = a.getAttribute('href').split('#')[1];
      if (hash) a.classList.toggle('active', hash === current);
    });
  });
}

// ---------- Reveal on scroll ----------
const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, {threshold:.15});
  revealEls.forEach(el => io.observe(el));
}

// ---------- Animated counters ----------
const stats = document.querySelectorAll('.stat .num');
if (stats.length) {
  const statIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.count, 10);
      const span = el.querySelector('span');
      let cur = 0;
      const step = Math.max(1, Math.round(target / 50));
      const tick = () => {
        cur += step;
        if (cur >= target) { span.textContent = target; return; }
        span.textContent = cur;
        requestAnimationFrame(tick);
      };
      tick();
      statIO.unobserve(el);
    });
  }, {threshold:.5});
  stats.forEach(s => statIO.observe(s));
}

// ---------- Typewriter hero role ----------
const typedEl = document.getElementById('typedRole');
if (typedEl) {
  const roles = [
    "Cybersecurity Student",
    "Digital Forensics Enthusiast",
    "Ethical Hacking Learner",
    "Penetration Testing Enthusiast",
    "Web Security Researcher"
];
  let ri = 0, ci = 0, deleting = false;
  function typeLoop() {
    const word = roles[ri];
    if (!deleting) {
      ci++;
      typedEl.textContent = word.slice(0, ci);
      if (ci === word.length) { deleting = true; setTimeout(typeLoop, 1400); return; }
    } else {
      ci--;
      typedEl.textContent = word.slice(0, ci);
      if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; }
    }
    setTimeout(typeLoop, deleting ? 40 : 80);
  }
  typeLoop();
}

// ---------- Testimonials carousel ----------
const slidesWrap = document.getElementById('testiSlides');
if (slidesWrap) {
  const slides = slidesWrap.children;
  const dotsWrap = document.getElementById('testiDots');
  let ti = 0;
  for (let i = 0; i < slides.length; i++) {
    const d = document.createElement('span');
    if (i === 0) d.classList.add('active');
    d.addEventListener('click', () => goTo(i));
    dotsWrap.appendChild(d);
  }
  function goTo(i) {
    ti = (i + slides.length) % slides.length;
    slidesWrap.style.transform = `translateX(-${ti * 100}%)`;
    [...dotsWrap.children].forEach((d, idx) => d.classList.toggle('active', idx === ti));
  }
  const prevBtn = document.getElementById('testiPrev');
  const nextBtn = document.getElementById('testiNext');
  if (prevBtn) prevBtn.addEventListener('click', () => goTo(ti - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => goTo(ti + 1));
  setInterval(() => goTo(ti + 1), 6000);
}

// ---------- FAQ accordion ----------
document.querySelectorAll('.faq-item').forEach(item => {
  const q = item.querySelector('.faq-q');
  const a = item.querySelector('.faq-a');
  q.addEventListener('click', () => {
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(o => {
      o.classList.remove('open');
      o.querySelector('.faq-a').style.maxHeight = null;
    });
    if (!isOpen) {
      item.classList.add('open');
      a.style.maxHeight = a.scrollHeight + 'px';
    }
  });
});

// ---------- Contact form (front-end only) ----------
const form = document.getElementById('contactForm');
if (form) {
  const formMsg = document.getElementById('formMsg');
  form.addEventListener('submit', () => {
    formMsg.textContent = "Thanks! Your message has been noted — I'll get back to you soon.";
    formMsg.classList.add('ok');
    form.reset();
    // NOTE: This form is front-end only. Connect it to a service like
    // Formspree, EmailJS, or your own backend to actually receive messages.
  });
}

// ---------- Download CV placeholder ----------
const cvBtn = document.getElementById('downloadCv');
if (cvBtn) {
  cvBtn.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Add your resume PDF and link it here (e.g. href="resume.pdf" download).');
  });
}

// ---------- Project filter (projects.html) ----------
const filterBtns = document.querySelectorAll('.filter-btn');
if (filterBtns.length) {
  const cards = document.querySelectorAll('.proj-card');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      cards.forEach(card => {
        const show = filter === 'all' || (card.dataset.tags || '').includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });
}

// ---------- Footer year ----------
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();




// ======================
// Dark / Light Mode Toggle
// ======================

const themeBtn = document.getElementById("theme-toggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
    themeBtn.textContent = "☀️";
} else {
    themeBtn.textContent = "🌙";
}

// Toggle theme
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙";
    }
});