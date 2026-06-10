// ============================================
//  QUADIX SUPPORT — Main JavaScript
// ============================================

document.addEventListener('DOMContentLoaded', () => {

  // ---- Navbar scroll effect ----
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  // ---- Mobile menu ----
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('open');
    });
  }

  // ---- Active nav link ----
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(link => {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('active');
    }
  });

  // ---- FAQ accordion ----
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-item').forEach(i => {
        i.classList.remove('open');
        i.querySelector('.faq-answer').classList.remove('open');
      });

      // Open clicked if was closed
      if (!isOpen) {
        item.classList.add('open');
        answer.classList.add('open');
      }
    });
  });

  // ---- Dispatch console animation ----
  const rows = document.querySelectorAll('.dispatch-row');
  if (rows.length) {
    let i = 0;
    setInterval(() => {
      rows.forEach(r => r.classList.remove('active'));
      rows[i % rows.length].classList.add('active');
      i++;
    }, 1800);
  }

  // ---- Counter animation ----
  const counters = document.querySelectorAll('[data-count]');
  const observerOpts = { threshold: 0.5 };
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      let current = 0;
      const increment = target / 60;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current) + suffix;
      }, 16);
      countObserver.unobserve(el);
    });
  }, observerOpts);
  counters.forEach(el => countObserver.observe(el));

  // ---- Scroll reveal ----
  const reveals = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  reveals.forEach(el => revealObserver.observe(el));

  // ---- Tab navigation ----
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('[data-tab-group]');
      if (!group) return;
      const target = btn.getAttribute('data-tab');

      group.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      group.querySelectorAll('[data-tab-panel]').forEach(panel => {
        panel.style.display = panel.getAttribute('data-tab-panel') === target ? 'block' : 'none';
      });
    });
  });

  // ---- Contact form ----
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.submit-btn');
      btn.textContent = 'Sending…';
      btn.disabled = true;

      setTimeout(() => {
        contactForm.style.display = 'none';
        const success = document.getElementById('form-success');
        if (success) success.classList.add('show');
      }, 1200);
    });
  }

  // ---- Pricing toggle ----
  const pricingToggle = document.getElementById('pricing-toggle');
  if (pricingToggle) {
    pricingToggle.addEventListener('change', () => {
      const monthly = document.querySelectorAll('.price-monthly');
      const annual = document.querySelectorAll('.price-annual');
      if (pricingToggle.checked) {
        monthly.forEach(el => el.style.display = 'none');
        annual.forEach(el => el.style.display = 'inline');
      } else {
        monthly.forEach(el => el.style.display = 'inline');
        annual.forEach(el => el.style.display = 'none');
      }
    });
  }

});
