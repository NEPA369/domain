document.addEventListener('DOMContentLoaded', () => {
  const revealItems = document.querySelectorAll(
    '.page-title, .hero, .about-section, .skill-card, .project-card, .gallery-item, .blog-list, .blog-post, .contact-form'
  );
  if ('IntersectionObserver' in window && revealItems.length) {
    revealItems.forEach((item) => item.classList.add('reveal-item'));
    document.body.classList.add('motion-enabled');

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => revealObserver.observe(item));
  }

  // Highlight the active nav link
  const pageName = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul a').forEach((link) => {
    if (link.getAttribute('href') === pageName) {
      link.classList.add('active');
    }
  });

  // Mobile menu toggle
  const navToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('nav ul');
  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('nav-open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('nav-open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Auto-fill current year in footer
  const yearText = document.querySelector('[data-year]');
  if (yearText) {
    yearText.textContent = new Date().getFullYear();
  }

  // Expand/collapse project details
  document.querySelectorAll('.project-toggle').forEach((button) => {
    button.setAttribute('aria-expanded', 'false');
    button.addEventListener('click', () => {
      const projectBox = button.parentElement.querySelector('.project-details');
      const isVisible = projectBox.classList.contains('show');
      document.querySelectorAll('.project-details').forEach((box) => box.classList.remove('show'));
      document.querySelectorAll('.project-toggle').forEach((toggle) => {
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = 'View Details';
      });
      if (!isVisible) {
        projectBox.classList.add('show');
        button.setAttribute('aria-expanded', 'true');
        button.textContent = 'Hide Details';
      }
    });
  });

  document.querySelectorAll('.blog-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const details = document.getElementById(button.getAttribute('aria-controls'));
      const isVisible = details.classList.toggle('show');
      button.setAttribute('aria-expanded', String(isVisible));
      button.textContent = isVisible ? 'Show Less' : 'Read More';
    });
  });

  // Contact form: client-side validation and status messages
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    const statusBox = document.createElement('div');
    statusBox.className = 'form-status';
    statusBox.setAttribute('role', 'status');
    contactForm.prepend(statusBox);

    const showStatus = (text, type) => {
      statusBox.textContent = text;
      statusBox.className = `form-status ${type}`;
    };

    // The form service redirects back to contact.html?sent=1 after a successful send
    if (new URLSearchParams(window.location.search).get('sent') === '1') {
      showStatus("Your message has been sent successfully! I'll get back to you soon.", 'success');
    }

    contactForm.addEventListener('submit', (event) => {
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !subject || !message) {
        event.preventDefault();
        showStatus('Please fill in all fields.', 'error');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        event.preventDefault();
        showStatus('Please enter a valid email address.', 'error');
      }
    });
  }
});
