// ========================
// AOS INIT
// ========================
AOS.init({
  duration: 600,
  easing: 'ease-out',
  once: true,
  offset: 60
});

// ========================
// TYPED.JS
// ========================
const typed = new Typed('#typed-text', {
  strings: ['Full Stack Developer', 'React Developer', 'Node.js Developer', 'Problem Solver'],
  typeSpeed: 60,
  backSpeed: 40,
  backDelay: 1800,
  loop: true,
  cursorChar: '|'
});

// ========================
// SWIPER
// ========================
const testimonialSwiper = new Swiper('.testimonial-swiper', {
  slidesPerView: 1,
  spaceBetween: 24,
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  autoplay: {
    delay: 4000,
    disableOnInteraction: false
  },
  loop: true
});

// ========================
// SCROLL SPY & ACTIVE NAV
// ========================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

function updateActiveNav() {
  const scrollY = window.scrollY + 80;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', updateActiveNav);

// ========================
// SMOOTH SCROLL
// ========================
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      // Close mobile menu
      const collapse = document.getElementById('navMenu');
      if (collapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(collapse);
        if (bsCollapse) bsCollapse.hide();
      }
    }
  });
});

// ========================
// SCROLL TO TOP
// ========================
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ========================
// ANIMATED PROGRESS BARS
// ========================
const progressBars = document.querySelectorAll('.progress-bar');

const animateProgressBars = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      const width = bar.style.width;
      bar.style.width = '0';
      setTimeout(() => {
        bar.style.width = width;
      }, 100);
      observer.unobserve(bar);
    }
  });
};

const progressObserver = new IntersectionObserver(animateProgressBars, {
  threshold: 0.3
});

progressBars.forEach(bar => {
  const originalWidth = bar.style.width;
  bar.setAttribute('data-width', originalWidth);
  bar.style.width = '0';
  progressObserver.observe(bar);
});

// Corrected: re-trigger stored widths
const progressObserver2 = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.getAttribute('data-width');
    }
  });
}, { threshold: 0.2 });

progressBars.forEach(bar => progressObserver2.observe(bar));

// ========================
// CONTACT FORM
// ========================
const sendBtn = document.querySelector('.btn-send');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const inputs = document.querySelectorAll('.contact-input');
    let valid = true;
    inputs.forEach(input => {
      if (!input.value.trim()) {
        input.style.borderColor = '#EF4444';
        valid = false;
      } else {
        input.style.borderColor = '';
      }
    });
    if (valid) {
      sendBtn.textContent = 'Message Sent!';
      sendBtn.style.background = '#22C55E';
      setTimeout(() => {
        sendBtn.innerHTML = '<i class="bi bi-send-fill me-2"></i>Send Message';
        sendBtn.style.background = '';
        inputs.forEach(input => input.value = '');
      }, 2500);
    }
  });
}

// ========================
// NAVBAR SCROLL SHADOW
// ========================
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.3)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});
