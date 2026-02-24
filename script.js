// ========== Navbar scroll: transparent → frosted glass ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ========== Hamburger menu ==========
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

// ========== Smooth scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      const offset = 80;
      window.scrollTo({ top: target.offsetTop - offset, behavior: 'smooth' });
    }
  });
});

// ========== Scroll reveal animations ==========
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));

// ========== Counter animation ==========
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = +el.dataset.count;
    const duration = 1500;
    const start = performance.now();
    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(target * ease);
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { animateCounters(); statsObserver.unobserve(entry.target); }
  });
}, { threshold: 0.5 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObserver.observe(statsEl);

// ========== Hero Slideshow ==========
const slides = document.querySelectorAll('.hero-slideshow .slide');
const dots = document.querySelectorAll('.slide-indicators .dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(idx) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = idx % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() {
  goToSlide(currentSlide + 1);
}

function startSlideshow() {
  slideInterval = setInterval(nextSlide, 5000);
}

// Dot click navigation
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    clearInterval(slideInterval);
    goToSlide(+dot.dataset.slide);
    startSlideshow();
  });
});

if (slides.length > 0) startSlideshow();

// ========== Map Modal ==========
const mapModal = document.getElementById('mapModal');
const openMapBtn = document.getElementById('openMapBtn');
const closeMapBtn = document.getElementById('closeMapBtn');

openMapBtn?.addEventListener('click', () => mapModal.classList.add('active'));
closeMapBtn?.addEventListener('click', () => mapModal.classList.remove('active'));
mapModal?.addEventListener('click', e => {
  if (e.target === mapModal) mapModal.classList.remove('active');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mapModal?.classList.contains('active')) {
    mapModal.classList.remove('active');
  }
});

// ========== Contact form → LINE OA @598nosnm ==========
document.getElementById('contactForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');

  // Collect form data
  const name = document.getElementById('cfName').value.trim();
  const phone = document.getElementById('cfPhone').value.trim();
  const size = document.getElementById('cfSize')?.value.trim() || '-';
  const detail = document.getElementById('cfDetail').value.trim();

  // Build LINE message
  const message = `📋 สอบถามจากเว็บ JPSIGN
━━━━━━━━━━━━━━
👤 ชื่อ: ${name}
📞 เบอร์โทร: ${phone}
📐 ขนาด: ${size}
━━━━━━━━━━━━━━
📝 รายละเอียด:
${detail}`;

  // Animate button
  btn.textContent = 'กำลังเปิด LINE...';
  btn.disabled = true;

  // Open LINE OA with pre-filled message
  const lineURL = `https://line.me/R/oaMessage/@598nosnm/?${encodeURIComponent(message)}`;
  
  setTimeout(() => {
    window.open(lineURL, '_blank');
    btn.textContent = '✓ เปิด LINE แล้ว!';
    btn.style.background = '#06C755';
    setTimeout(() => {
      e.target.reset();
      btn.textContent = 'ส่งข้อความ';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 500);
});

// ========== Service card click → detail page ==========
document.querySelectorAll('.service-card[data-href], .sticky-card[data-href]').forEach(card => {
  card.style.cursor = 'pointer';
  card.addEventListener('click', () => {
    window.location.href = card.dataset.href;
  });
});
