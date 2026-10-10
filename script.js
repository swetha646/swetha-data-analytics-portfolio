/**
 * ==============================================================================
 * PORTFOLIO JAVASCRIPT - SWETHA P
 * Features: Typewriter animation, navbar scroll effects, mobile auto-collapse,
 * form validation with user feedback, dynamic year.
 * Beginner-friendly and well-documented.
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. TYPEWRITER EFFECT FOR HERO SECTION
     Cycles through different roles to showcase versatility.
     Students: You can edit or add roles in the `roles` array below!
     -------------------------------------------------------------------------- */
  const typewriterElement = document.getElementById('typewriterRole');
  
  if (typewriterElement) {
    const roles = [
      'DATA ANALYST',
      'BI SPECIALIST',
      'PYTHON ENTHUSIAST',
      'SQL & EDA EXPERT'
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;    // Milliseconds per character typed
    const deletingSpeed = 60;   // Milliseconds per character deleted
    const delayBetweenWords = 1800; // Pause before erasing word

    function typeEffect() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        // Remove characters
        typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
      } else {
        // Add characters
        typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
      }

      // Check state transitions
      if (!isDeleting && charIndex === currentRole.length) {
        // Finished typing word, wait before deleting
        isDeleting = true;
        setTimeout(typeEffect, delayBetweenWords);
        return;
      } else if (isDeleting && charIndex === 0) {
        // Finished deleting, move to next role
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeEffect, 400);
        return;
      }

      const nextSpeed = isDeleting ? deletingSpeed : typingSpeed;
      setTimeout(typeEffect, nextSpeed);
    }

    // Initialize typing
    typeEffect();
  }

  /* --------------------------------------------------------------------------
     2. NAVBAR SCROLL EFFECT
     Adds a subtle shadow and darkens background when scrolled.
     -------------------------------------------------------------------------- */
  const navbar = document.getElementById('mainNavbar');
  const scrollTopBtn = document.querySelector('.scroll-top-btn');

  function handleScroll() {
    if (window.scrollY > 50) {
      navbar?.classList.add('scrolled');
      if (scrollTopBtn) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.pointerEvents = 'auto';
      }
    } else {
      navbar?.classList.remove('scrolled');
      if (scrollTopBtn) {
        scrollTopBtn.style.opacity = '0.7';
      }
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Trigger check on load

  /* --------------------------------------------------------------------------
     3. MOBILE NAVBAR AUTO-CLOSE ON LINK CLICK
     Collapses the mobile menu once a visitor clicks on a navigation link.
     -------------------------------------------------------------------------- */
  const navLinks = document.querySelectorAll('.custom-navbar .nav-link, .custom-navbar .btn');
  const navbarCollapse = document.getElementById('navbarContent');

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Check if bootstrap collapse is open on mobile
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      }
    });
  });

  /* --------------------------------------------------------------------------
     4. CONTACT FORM VALIDATION & INTERACTIVE FEEDBACK
     Beginner Workshop Note:
     This script performs frontend validation and simulates a smooth submission.
     To forward emails to your personal inbox:
     1. Sign up at https://formspree.io
     2. Replace the form action with your unique Formspree URL:
        <form action="https://formspree.io/f/YOUR_ID" method="POST">
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');
  const btnSpinner = document.getElementById('btnSpinner');

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      event.stopPropagation();

      // Native HTML5 validation check
      if (!contactForm.checkValidity()) {
        contactForm.classList.add('was-validated');
        showAlert('Please fill in all required fields with valid information.', 'warning');
        return;
      }

      // Collect form field values
      const senderName = document.getElementById('senderName')?.value.trim() || 'Visitor';
      const senderEmail = document.getElementById('senderEmail')?.value.trim() || '';
      const subject = document.getElementById('subject')?.value.trim() || '';
      const message = document.getElementById('message')?.value.trim() || '';

      // Simulate sending with loading spinner
      toggleLoading(true);

      setTimeout(() => {
        toggleLoading(false);
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // Show friendly success confirmation alert
        showAlert(
          `🎉 Thank you, <strong>${senderName}</strong>! Your message about "<em>${escapeHTML(subject)}</em>" has been submitted successfully.<br><small class="d-block mt-1">Note: Form validation succeeded! Integrate Formspree or EmailJS when hosting to receive real inbox emails.</small>`,
          'success'
        );
      }, 1000);
    });
  }

  function toggleLoading(isLoading) {
    if (!submitBtn || !btnText || !btnSpinner) return;

    if (isLoading) {
      submitBtn.disabled = true;
      btnText.classList.add('d-none');
      btnSpinner.classList.remove('d-none');
    } else {
      submitBtn.disabled = false;
      btnText.classList.remove('d-none');
      btnSpinner.classList.add('d-none');
    }
  }

  function showAlert(message, type) {
    if (!formAlert) return;

    formAlert.className = `alert alert-${type === 'success' ? 'success' : 'danger'} alert-dismissible fade show mb-4`;
    formAlert.innerHTML = `
      <div class="d-flex align-items-center">
        <i class="fa-solid ${type === 'success' ? 'fa-circle-check text-success' : 'fa-circle-exclamation text-danger'} me-2 fs-5"></i>
        <div>${message}</div>
      </div>
      <button type="button" class="btn-close ${type === 'success' ? '' : 'btn-close-white'}" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    formAlert.classList.remove('d-none');
  }

  // Helper function to sanitize user input for HTML display
  function escapeHTML(str) {
    const p = document.createElement('p');
    p.appendChild(document.createTextNode(str));
    return p.innerHTML;
  }

  /* --------------------------------------------------------------------------
     5. DYNAMIC CURRENT YEAR IN FOOTER
     -------------------------------------------------------------------------- */
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  console.log('Swetha P Portfolio initialized successfully with Bootstrap 5.');
});
