// ===== NAVBAR SCROLL =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
mobileClose.addEventListener('click', () => mobileMenu.classList.remove('open'));
function closeMobile() { mobileMenu.classList.remove('open'); }

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      const offset = 80;
      const y = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    closeMobile();
  });
});

// ===== LIGHTBOX =====
function openLightbox(el) {
  const img = el.querySelector('img');
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// ===== BOOKING FORM =====
async function submitBooking(e) {
  e.preventDefault();
  const form = document.getElementById('bookingForm');
  const btn = document.getElementById('submitBtn');
  const success = document.getElementById('bookingSuccess');
  
  btn.textContent = 'Sending...';
  btn.disabled = true;
  btn.style.opacity = '0.6';

  try {
    const formData = new FormData(form);
    const response = await fetch('https://formsubmit.co/ajax/nolimits.autorepair@gmail.com', {
      method: 'POST',
      body: formData
    });
    const data = await response.json();
    
    if (data.success === 'true' || data.success === true || response.ok) {
      success.textContent = '▸ Thank you! Your quote request has been sent. We\'ll get back to you within 24 hours.';
      success.style.display = 'block';
      form.reset();
    } else {
      success.textContent = '▸ Something went wrong. Please call us at (301) 257-2315 instead.';
      success.style.background = 'rgba(230,57,70,0.15)';
      success.style.display = 'block';
    }
  } catch (err) {
    success.textContent = '▸ Something went wrong. Please call us at (301) 257-2315 instead.';
    success.style.background = 'rgba(230,57,70,0.15)';
    success.style.display = 'block';
  }

  btn.textContent = 'Submit Quote Request →';
  btn.disabled = false;
  btn.style.opacity = '1';
  setTimeout(() => success.style.display = 'none', 8000);
}

// Set min date to today
const dateInput = document.getElementById('bookDate');
if (dateInput) {
  dateInput.min = new Date().toISOString().split('T')[0];
}

// ===== SCROLL REVEAL =====
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ===== COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const isDecimal = target % 1 !== 0;
    let current = 0;
    const step = target / 40;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);
    }, 30);
  });
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsEl = document.querySelector('.hero-stats');
if (statsEl) counterObserver.observe(statsEl);
