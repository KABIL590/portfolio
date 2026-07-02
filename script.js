/* ═══════════════════════════════════════
   KABIL K — ME PORTFOLIO SCRIPTS
═══════════════════════════════════════ */

/* ── Preloader ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('preloader').classList.add('hidden');
  }, 900);
});

/* ── Footer year ── */
document.getElementById('fyear').textContent = new Date().getFullYear();

/* ── Navbar scroll ── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
  updateActiveNav();
});

/* ── Mobile nav ── */
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const s = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    s[0].style.transform = 'rotate(45deg) translate(5px,5px)';
    s[1].style.opacity = '0';
    s[2].style.transform = 'rotate(-45deg) translate(5px,-5px)';
  } else {
    s[0].style.transform = s[1].style.opacity = s[2].style.transform = '';
  }
});
document.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
  navLinks.classList.remove('open');
  const s = hamburger.querySelectorAll('span');
  s[0].style.transform = s[1].style.opacity = s[2].style.transform = '';
}));

/* ── Active nav ── */
function updateActiveNav() {
  const sections = ['hero','about','skills','experience','projects','education','contact'];
  let cur = 'hero';
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 160) cur = id;
  });
  document.querySelectorAll('.nav-link').forEach(l =>
    l.classList.toggle('active', l.dataset.section === cur));
}

/* ── Typewriter ── */
const words = ['FEA Simulation Specialist', 'CAD Designer (SolidWorks)', 'Mechanical Design Innovator', 'Manufacturing Trainee'];
let wi = 0, ci = 0, del = false;
const tw = document.getElementById('roleType');
function type() {
  const w = words[wi];
  tw.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
  if (!del && ci === w.length) { del = true; setTimeout(type, 1800); return; }
  if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
  setTimeout(type, del ? 50 : 90);
}
type();

/* ── Engineering Canvas (animated gear particles) ── */
(function() {
  const canvas = document.getElementById('engineCanvas');
  const ctx = canvas.getContext('2d');
  let W, H;
  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);

  class Gear {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 60;
      this.size = Math.random() * 18 + 8;
      this.rot = Math.random() * Math.PI * 2;
      this.speed = (Math.random() * 0.3 + 0.1) * (Math.random() > 0.5 ? 1 : -1);
      this.vy = -(Math.random() * 0.3 + 0.1);
      this.vx = (Math.random() - 0.5) * 0.2;
      this.alpha = Math.random() * 0.12 + 0.04;
      this.teeth = Math.floor(Math.random() * 4) + 5;
      this.color = Math.random() > 0.5 ? '37,99,235' : '2,132,199';
    }
    drawGear() {
      const teeth = this.teeth, outer = this.size, inner = this.size * 0.7, hub = this.size * 0.25;
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.rot);
      ctx.strokeStyle = `rgba(${this.color},${this.alpha})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let i = 0; i < teeth; i++) {
        const a1 = (i / teeth) * Math.PI * 2;
        const a2 = ((i + 0.4) / teeth) * Math.PI * 2;
        const a3 = ((i + 0.6) / teeth) * Math.PI * 2;
        const a4 = ((i + 1) / teeth) * Math.PI * 2;
        if (i === 0) ctx.moveTo(Math.cos(a1) * inner, Math.sin(a1) * inner);
        ctx.lineTo(Math.cos(a2) * inner, Math.sin(a2) * inner);
        ctx.lineTo(Math.cos(a2) * outer, Math.sin(a2) * outer);
        ctx.lineTo(Math.cos(a3) * outer, Math.sin(a3) * outer);
        ctx.lineTo(Math.cos(a3) * inner, Math.sin(a3) * inner);
        ctx.lineTo(Math.cos(a4) * inner, Math.sin(a4) * inner);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, hub, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    update() {
      this.rot += this.speed * 0.02;
      this.x += this.vx; this.y += this.vy;
      if (this.y < -60) this.reset();
    }
  }

  const gears = Array.from({ length: 25 }, () => new Gear());

  function animate() {
    ctx.clearRect(0, 0, W, H);
    gears.forEach(g => { g.update(); g.drawGear(); });
    requestAnimationFrame(animate);
  }
  animate();
})();

/* ── Skill Bars ── */
function animateSkillBars(container) {
  container.querySelectorAll('.skill-bar').forEach(bar => {
    const w = bar.getAttribute('data-w');
    bar.style.width = w + '%';
  });
}

/* ── Scroll Reveal (IntersectionObserver) ── */
const revealTargets = [
  ...document.querySelectorAll('.stat-card'),
  ...document.querySelectorAll('.skill-group'),
  ...document.querySelectorAll('.exp-card'),
  ...document.querySelectorAll('.proj-card'),
  ...document.querySelectorAll('.tl-item'),
  ...document.querySelectorAll('.cert-item'),
  ...document.querySelectorAll('.activity-card'),
  ...document.querySelectorAll('.contact-card'),
  ...document.querySelectorAll('.contact-form'),
  ...document.querySelectorAll('.sec-head'),
];
revealTargets.forEach(el => el.classList.add('scroll-reveal'));

const observer = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      const delay = e.target.classList.contains('stat-card')   ? i * 80
                  : e.target.classList.contains('proj-card')    ? i * 100
                  : e.target.classList.contains('cert-item')    ? i * 70
                  : e.target.classList.contains('activity-card') ? i * 80
                  : 0;
      setTimeout(() => {
        e.target.classList.add('visible');
        // animate skill bars when their group becomes visible
        if (e.target.classList.contains('skill-group')) animateSkillBars(e.target);
      }, delay);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

revealTargets.forEach(el => observer.observe(el));

/* Timeline reveal */
const tlObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 200);
      tlObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll('.tl-item').forEach(el => tlObserver.observe(el));

/* ── Contact Form ── */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('formSubmitBtn');
  const txt = document.getElementById('formBtnTxt');
  const ok  = document.getElementById('formOk');
  btn.disabled = true;
  txt.textContent = 'Sending...';
  setTimeout(() => {
    btn.disabled = false;
    txt.textContent = 'Send Message 🚀';
    ok.classList.add('show');
    e.target.reset();
    setTimeout(() => ok.classList.remove('show'), 5000);
  }, 1400);
}

/* ── Smooth hover on project cards (cursor glow) ── */
document.querySelectorAll('.proj-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.querySelector('.proj-glow').style.background =
      `radial-gradient(circle at ${x}px ${y}px, rgba(37,99,235,.1), transparent 60%)`;
  });
  card.addEventListener('mouseleave', () => {
    card.querySelector('.proj-glow').style.background = '';
  });
});

/* ── Initial nav update ── */
updateActiveNav();
