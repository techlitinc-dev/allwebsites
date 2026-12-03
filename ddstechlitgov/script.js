/**
 * DD's TechLIT AI Solutions — Static Website Scripts
 * Vanilla JavaScript (Zero frameworks, zero dependencies)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const header = document.getElementById('navbar');
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');
  const backToTopBtn = document.getElementById('back-to-top');
  const contactForm = document.getElementById('contact-form');
  const thankYouBox = document.getElementById('thank-you-box');
  const resetFormBtn = document.getElementById('reset-form-btn');
  const submittedEmailEcho = document.getElementById('submitted-email-echo');

  /* ------------------------------------------------------------------------
     1. Sticky Navbar & Header Scroll State
     ------------------------------------------------------------------------ */
  function handleNavbarScroll() {
    if (window.scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });
  handleNavbarScroll(); // Initial check

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Menu Toggle
     ------------------------------------------------------------------------ */
  function toggleMobileMenu() {
    const isOpen = navMenu.classList.toggle('is-open');
    hamburgerBtn.classList.toggle('is-active', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  }

  function closeMobileMenu() {
    navMenu.classList.remove('is-open');
    hamburgerBtn.classList.remove('is-active');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
  }

  // Close mobile menu when a nav link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', (e) => {
    if (navMenu.classList.contains('is-open') &&
        !navMenu.contains(e.target) &&
        !hamburgerBtn.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Close mobile menu on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('is-open')) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     3. Active Nav Link on Scroll (ScrollSpy)
     ------------------------------------------------------------------------ */
  const sections = document.querySelectorAll('section[id]');

  function highlightActiveNavLink() {
    const scrollPos = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightActiveNavLink, { passive: true });

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Animations (Intersection Observer)
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.12
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     5. Back to Top Button
     ------------------------------------------------------------------------ */
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Front-End Contact Form Handling
     ------------------------------------------------------------------------ */
  if (contactForm) {
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');
    const submitBtn = document.getElementById('form-submit-btn');

    // Email validation helper
    function isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }

    // Input blur clear error
    [nameInput, emailInput, messageInput].forEach(input => {
      if (!input) return;
      input.addEventListener('input', () => {
        input.parentElement.classList.remove('has-error');
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let hasError = false;

      // Validate Name
      if (!nameInput.value.trim()) {
        nameInput.parentElement.classList.add('has-error');
        hasError = true;
      } else {
        nameInput.parentElement.classList.remove('has-error');
      }

      // Validate Email
      if (!emailInput.value.trim() || !isValidEmail(emailInput.value.trim())) {
        emailInput.parentElement.classList.add('has-error');
        hasError = true;
      } else {
        emailInput.parentElement.classList.remove('has-error');
      }

      // Validate Message
      if (!messageInput.value.trim()) {
        messageInput.parentElement.classList.add('has-error');
        hasError = true;
      } else {
        messageInput.parentElement.classList.remove('has-error');
      }

      if (hasError) return;

      // Simulate loading state
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending Message...</span>';

      setTimeout(() => {
        const submittedEmail = emailInput.value.trim();
        if (submittedEmailEcho) {
          submittedEmailEcho.textContent = submittedEmail;
        }

        // Hide form and show Thank You box
        contactForm.style.display = 'none';
        thankYouBox.style.display = 'block';

        // Reset submit button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;

        // Reset form inputs
        contactForm.reset();
      }, 600);
    });

    // Reset button to send another message
    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        thankYouBox.style.display = 'none';
        contactForm.style.display = 'flex';
        nameInput.focus();
      });
    }
  }
});
