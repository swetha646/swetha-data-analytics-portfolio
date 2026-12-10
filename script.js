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
      'Data Analyst',
      'BI Analyst',
      'Power BI Developer',
      'Python & SQL Developer',
      'AI & Analytics Explorer'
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
     4. CONTACT FORM VALIDATION
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formAlert = document.getElementById('formAlert');
  const contactResponseFrame = document.getElementById('contactFormResponseFrame');
  const contactConfirmationModal = document.getElementById('contactConfirmationModal');
  let contactSubmissionPending = false;

  if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
      if (contactSubmissionPending) {
        event.preventDefault();
        return;
      }

      if (!contactForm.checkValidity()) {
        event.preventDefault();
        contactForm.classList.add('was-validated');
        showAlert('Please fill in all required fields with valid information.', 'warning');
        return;
      }

      contactForm.classList.remove('was-validated');
      if (formAlert) {
        formAlert.classList.add('d-none');
      }
      contactSubmissionPending = true;
    });
  }

  if (contactForm && contactResponseFrame && contactConfirmationModal) {
    contactResponseFrame.addEventListener('load', () => {
      if (!contactSubmissionPending) return;

      contactSubmissionPending = false;
      contactForm.reset();
      bootstrap.Modal.getOrCreateInstance(contactConfirmationModal).show();
    });
  }

  function showAlert(message, type) {
    if (!formAlert) return;

    const icon = type === 'warning' ? 'fa-triangle-exclamation text-warning' : 'fa-circle-info text-info';
    formAlert.className = `alert alert-${type} alert-dismissible fade show mb-4`;
    formAlert.innerHTML = `
      <div class="d-flex align-items-center">
        <i class="fa-solid ${icon} me-2 fs-5"></i>
        <div>${message}</div>
      </div>
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;
    formAlert.classList.remove('d-none');
  }

  /* --------------------------------------------------------------------------
     5. DYNAMIC CURRENT YEAR IN FOOTER
     -------------------------------------------------------------------------- */
  const yearElement = document.getElementById('currentYear');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  /* --------------------------------------------------------------------------
     6. AWAAZ PROJECT SCREENSHOTS GALLERY CONTROLLER (15 LIVE SCREENSHOTS)
     -------------------------------------------------------------------------- */
  const awaazScreenshots = [
    {
      id: 0, num: 1, title: 'Homepage', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/home page.jpeg',
      desc: 'Displays the main blogging interface with available blog posts and navigation options. Users can explore published blogs and browse content.'
    },
    {
      id: 1, num: 2, title: 'Index Page', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/index page.jpeg',
      desc: 'Introduces the application and provides access to its main features and navigation.'
    },
    {
      id: 2, num: 3, title: 'Login Page', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/login.jpeg',
      desc: 'Allows registered users to securely access their accounts using their login credentials.'
    },
    {
      id: 3, num: 4, title: 'Sign Up Page', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/sign up.jpeg',
      desc: 'Enables new users to create an account and register for the blogging platform.'
    },
    {
      id: 4, num: 5, title: 'Create Blog', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/create page.jpeg',
      desc: 'Allows users to write and publish blog content using text input and voice-based input.'
    },
    {
      id: 5, num: 6, title: 'Edit Blog', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/edit blog.jpeg',
      desc: 'Enables users to modify and update their previously created blog posts.'
    },
    {
      id: 6, num: 7, title: 'My Blogs', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/myblogs.jpeg',
      desc: 'Displays the user\'s own blog posts and provides access to their published and submitted content.'
    },
    {
      id: 7, num: 8, title: 'Support Page', category: 'User Interface', catKey: 'ui',
      file: 'assets/images/support.jpeg',
      desc: 'Provides users with a way to seek assistance and submit support-related queries.'
    },
    {
      id: 8, num: 9, title: 'Admin Dashboard', category: 'Admin Dashboard', catKey: 'admin',
      file: 'assets/images/admin dashboard.jpeg',
      desc: 'Provides administrators with an overview of platform activities and management options.'
    },
    {
      id: 9, num: 10, title: 'Blog Approval', category: 'Admin Dashboard', catKey: 'admin',
      file: 'assets/images/admin blogapprove.jpeg',
      desc: 'Allows administrators to review submitted blog posts and approve or reject them before publication.'
    },
    {
      id: 10, num: 11, title: 'User Management', category: 'Admin Dashboard', catKey: 'admin',
      file: 'assets/images/admin viewusers.jpeg',
      desc: 'Displays registered users and allows administrators to view and manage user information.'
    },
    {
      id: 11, num: 12, title: 'Complaint Management', category: 'Admin Dashboard', catKey: 'admin',
      file: 'assets/images/admin complaint.jpeg',
      desc: 'Enables administrators to review and manage complaints submitted by users.'
    },
    {
      id: 12, num: 13, title: 'Feedback Management', category: 'Admin Dashboard', catKey: 'admin',
      file: 'assets/images/admin feedback.jpeg',
      desc: 'Allows administrators to view and manage feedback received from users.'
    },
    {
      id: 13, num: 14, title: 'Payment Plans', category: 'Payment', catKey: 'payment',
      file: 'assets/images/payment plan.jpeg',
      desc: 'Displays the available subscription or premium plans offered by the application.'
    },
    {
      id: 14, num: 15, title: 'Make Payment', category: 'Payment', catKey: 'payment',
      file: 'assets/images/make payment.jpeg',
      desc: 'Provides users with the interface to proceed with a selected payment plan.'
    }
  ];

  let currentAwaazSlide = 0;

  window.switchAwaazView = function(view) {
    const gridContainer = document.getElementById('awaazGridContainer');
    const lightboxContainer = document.getElementById('awaazLightboxContainer');
    const filterToolbar = document.getElementById('galleryFilterToolbar');
    const btnGrid = document.getElementById('btnViewGrid');
    const btnLightbox = document.getElementById('btnViewLightbox');

    if (view === 'grid') {
      if (gridContainer) gridContainer.style.display = 'block';
      if (lightboxContainer) lightboxContainer.style.display = 'none';
      if (filterToolbar) filterToolbar.style.display = 'block';
      if (btnGrid) btnGrid.classList.add('active');
      if (btnLightbox) btnLightbox.classList.remove('active');
    } else {
      if (gridContainer) gridContainer.style.display = 'none';
      if (lightboxContainer) lightboxContainer.style.display = 'block';
      if (filterToolbar) filterToolbar.style.display = 'none';
      if (btnGrid) btnGrid.classList.remove('active');
      if (btnLightbox) btnLightbox.classList.add('active');
      renderAwaazSlide(currentAwaazSlide);
    }
  };

  window.filterAwaazCategory = function(cat) {
    const filterButtons = document.querySelectorAll('.gallery-filter-pill');
    filterButtons.forEach(btn => {
      if (btn.getAttribute('data-filter') === cat) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    const catGroups = document.querySelectorAll('.gallery-cat-group');
    catGroups.forEach(group => {
      const groupCat = group.getAttribute('data-category');
      if (cat === 'all' || cat === groupCat) {
        group.style.display = 'block';
      } else {
        group.style.display = 'none';
      }
    });
  };

  window.openAwaazSlide = function(index) {
    currentAwaazSlide = index;
    switchAwaazView('lightbox');
  };

  function renderAwaazSlide(index) {
    if (index < 0) index = awaazScreenshots.length - 1;
    if (index >= awaazScreenshots.length) index = 0;
    currentAwaazSlide = index;

    const data = awaazScreenshots[currentAwaazSlide];
    const imgEl = document.getElementById('awaazActiveImg');
    const titleEl = document.getElementById('awaazActiveTitle');
    const descEl = document.getElementById('awaazActiveDesc');
    const categoryEl = document.getElementById('awaazSlideCategory');
    const counterEl = document.getElementById('awaazSlideCounter');

    if (imgEl) {
      imgEl.src = data.file;
      imgEl.alt = data.title;
    }
    if (titleEl) titleEl.textContent = `${data.num}. ${data.title}`;
    if (descEl) descEl.textContent = data.desc;
    if (categoryEl) categoryEl.textContent = data.category;
    if (counterEl) counterEl.textContent = `${currentAwaazSlide + 1} of ${awaazScreenshots.length}`;
  }

  window.prevAwaazSlide = function() {
    renderAwaazSlide(currentAwaazSlide - 1);
  };

  window.nextAwaazSlide = function() {
    renderAwaazSlide(currentAwaazSlide + 1);
  };

  // Keyboard navigation and reset on modal open
  const screenshotsModal = document.getElementById('screenshotsModal');
  if (screenshotsModal) {
    screenshotsModal.addEventListener('shown.bs.modal', () => {
      switchAwaazView('grid');
      filterAwaazCategory('all');
    });

    document.addEventListener('keydown', (e) => {
      if (!screenshotsModal.classList.contains('show')) return;
      const lightboxContainer = document.getElementById('awaazLightboxContainer');
      if (lightboxContainer && lightboxContainer.style.display !== 'none') {
        if (e.key === 'ArrowLeft') {
          prevAwaazSlide();
        } else if (e.key === 'ArrowRight') {
          nextAwaazSlide();
        } else if (e.key === 'Escape') {
          switchAwaazView('grid');
        }
      }
    });
  }

  /* --------------------------------------------------------------------------
     7. REUSABLE MODAL GALLERY LIGHTBOX CONTROLLER (HOUSE PRICES EDA & SOFTRONIICS BI)
     -------------------------------------------------------------------------- */
  function createModalGalleryController({
    modalId,
    gridId,
    lightboxId,
    imgId,
    titleId,
    descId,
    counterId,
    items,
    globalPrefix
  }) {
    let currentSlide = 0;

    function renderSlide(index) {
      if (index < 0) index = items.length - 1;
      if (index >= items.length) index = 0;
      currentSlide = index;

      const item = items[currentSlide];
      const imgEl = document.getElementById(imgId);
      const titleEl = document.getElementById(titleId);
      const descEl = document.getElementById(descId);
      const counterEl = document.getElementById(counterId);

      if (imgEl) {
        imgEl.src = item.file;
        imgEl.alt = item.title;
      }
      if (titleEl) titleEl.textContent = `${item.num}. ${item.title}`;
      if (descEl) descEl.textContent = item.desc;
      if (counterEl) counterEl.textContent = `${currentSlide + 1} of ${items.length}`;
    }

    function openSlide(index) {
      currentSlide = index;
      const gridEl = document.getElementById(gridId);
      const lightboxEl = document.getElementById(lightboxId);
      if (gridEl) gridEl.style.display = 'none';
      if (lightboxEl) lightboxEl.style.display = 'block';
      renderSlide(currentSlide);
    }

    function closeSlide() {
      const gridEl = document.getElementById(gridId);
      const lightboxEl = document.getElementById(lightboxId);
      if (lightboxEl) lightboxEl.style.display = 'none';
      if (gridEl) gridEl.style.display = 'block';
    }

    function prevSlide() {
      renderSlide(currentSlide - 1);
    }

    function nextSlide() {
      renderSlide(currentSlide + 1);
    }

    window[`open${globalPrefix}`] = openSlide;
    window[`close${globalPrefix}`] = closeSlide;
    window[`prev${globalPrefix}`] = prevSlide;
    window[`next${globalPrefix}`] = nextSlide;

    const modalEl = document.getElementById(modalId);
    if (modalEl) {
      modalEl.addEventListener('shown.bs.modal', closeSlide);

      document.addEventListener('keydown', (e) => {
        if (!modalEl.classList.contains('show')) return;
        const lightboxEl = document.getElementById(lightboxId);
        if (lightboxEl && lightboxEl.style.display !== 'none') {
          if (e.key === 'ArrowLeft') {
            prevSlide();
          } else if (e.key === 'ArrowRight') {
            nextSlide();
          } else if (e.key === 'Escape') {
            closeSlide();
          }
        }
      });
    }
  }

  createModalGalleryController({
    modalId: 'ibmTelcoModal',
    gridId: 'ibmTelcoDashboardsGrid',
    lightboxId: 'ibmTelcoDashboardLightbox',
    imgId: 'ibmTelcoActiveImg',
    titleId: 'ibmTelcoActiveTitle',
    descId: 'ibmTelcoActiveDesc',
    counterId: 'ibmTelcoSlideCounter',
    globalPrefix: 'IbmTelcoDashboard',
    items: [
      {
        num: 1,
        title: 'Cover Page',
        file: 'assets/images/cover page.png',
        desc: 'Introduction to the IBM Telco customer churn and revenue analysis dashboards.'
      },
      {
        num: 2,
        title: 'Customer Overview',
        file: 'assets/images/Customer overview.png',
        desc: 'Overview of customer demographics, services, subscription patterns, and customer profile measures.'
      },
      {
        num: 3,
        title: 'Customer Behaviour & Churn Analysis',
        file: 'assets/images/Customer behaviour and churn analysis.png',
        desc: 'Explores customer behaviour and the service, contract, and payment patterns associated with churn.'
      },
      {
        num: 4,
        title: 'Revenue & Customer Retention',
        file: 'assets/images/revenue and customer retention.png',
        desc: 'Examines revenue performance alongside customer tenure, retention, and churn-related revenue loss.'
      },
      {
        num: 5,
        title: 'Key Findings & Insights',
        file: 'assets/images/key findings and insights.png',
        desc: 'Summarises the dashboard analysis and presents retention opportunities and business recommendations.'
      }
    ]
  });

  createModalGalleryController({
    modalId: 'projectModal2',
    gridId: 'houseEdaGrid',
    lightboxId: 'houseEdaLightbox',
    imgId: 'houseEdaActiveImg',
    titleId: 'houseEdaActiveTitle',
    descId: 'houseEdaActiveDesc',
    counterId: 'houseEdaSlideCounter',
    globalPrefix: 'HouseEdaVisual',
    items: [
      {
        num: 1,
        title: 'Distribution of Price',
        file: 'assets/images/Distribution of Price.png',
        desc: 'Histogram showing the right-skewed frequency distribution of house selling prices across 4,600 property records.'
      },
      {
        num: 2,
        title: 'Living Area vs Price',
        file: 'assets/images/Living Area vs Price.png',
        desc: 'Scatter plot illustrating the positive relationship between living area (sqft_living) and house selling price.'
      },
      {
        num: 3,
        title: 'Correlation Heatmap',
        file: 'assets/images/Correlation Heatmap.png',
        desc: 'Heatmap displaying pairwise correlations across numeric property attributes including price, sqft_living, sqft_above, and bathrooms.'
      },
      {
        num: 4,
        title: 'Average House Price by City',
        file: 'assets/images/Average House Price by City.png',
        desc: 'Bar chart comparing average residential property prices across top cities, highlighting location-based price variations.'
      },
      {
        num: 5,
        title: 'Price Box Plot',
        file: 'assets/images/Price Box Plot.png',
        desc: 'Box plot highlighting price spread, median range, and extreme high-value property outliers in the dataset.'
      },
      {
        num: 6,
        title: 'Average House Price by Number of Bedrooms',
        file: 'assets/images/Average House Price by Number of Bedrooms.png',
        desc: 'Bar chart showing how average house prices vary across properties with different bedroom counts.'
      },
      {
        num: 7,
        title: 'Lot Area vs Price',
        file: 'assets/images/Lot Area vs Price.png',
        desc: 'Scatter plot exploring property lot area (sqft_lot) against selling price, highlighting extreme lot-size outliers.'
      }
    ]
  });

  createModalGalleryController({
    modalId: 'projectModal3',
    gridId: 'biDashboardsGrid',
    lightboxId: 'biDashboardLightbox',
    imgId: 'biActiveImg',
    titleId: 'biActiveTitle',
    descId: 'biActiveDesc',
    counterId: 'biSlideCounter',
    globalPrefix: 'BiDashboard',
    items: [
      {
        num: 1,
        title: 'Executive Overview Dashboard',
        file: 'assets/images/Excecutive_overview.png',
        desc: 'Provides a consolidated view of overall business performance through key performance indicators and business metrics.'
      },
      {
        num: 2,
        title: 'Student Enrollment Dashboard',
        file: 'assets/images/Student_enrollment.png',
        desc: 'Highlights student enrollment patterns, course preferences, and enrollment trends.'
      },
      {
        num: 3,
        title: 'Marketing Analysis Dashboard',
        file: 'assets/images/Marketing_analysis.png',
        desc: 'Evaluates marketing performance, lead generation, and conversion trends to understand campaign effectiveness.'
      },
      {
        num: 4,
        title: 'Fees & Financial Dashboard',
        file: 'assets/images/Fees and financial.png',
        desc: 'Provides insights into fee collection, outstanding payments, revenue, and overall financial performance.'
      },
      {
        num: 5,
        title: 'Student Placement Dashboard',
        file: 'assets/images/Student_placement.png',
        desc: 'Examines placement performance, student employment outcomes, and placement trends.'
      },
      {
        num: 6,
        title: 'Employee & Branch Dashboard',
        file: 'assets/images/Employee and branch.png',
        desc: 'Analyses employee performance and branch-level operations to understand workforce distribution and operational performance.'
      }
    ]
  });

  createModalGalleryController({
    modalId: 'projectModal4',
    gridId: 'vehicleEdaGrid',
    lightboxId: 'vehicleEdaLightbox',
    imgId: 'vehicleEdaActiveImg',
    titleId: 'vehicleEdaActiveTitle',
    descId: 'vehicleEdaActiveDesc',
    counterId: 'vehicleEdaSlideCounter',
    globalPrefix: 'VehicleEdaVisual',
    items: [
      {
        num: 1,
        title: 'Number of Shipments by Vehicle Type',
        file: 'assets/images/Number of Shipments by Vehicle Type.png',
        desc: 'Comparison of shipment volumes across vehicle types, highlighting Sedan as the most frequently shipped category (530,701 shipments).'
      },
      {
        num: 2,
        title: 'Number of Shipments by Shipment Mode',
        file: 'assets/images/Number of Shipments by Shipment Mode.png',
        desc: 'Breakdown of global shipment counts across transportation modes, led by sea transportation with 938,116 shipments.'
      },
      {
        num: 3,
        title: 'Number of Shipments by Delivery Status',
        file: 'assets/images/Number of Shipments by Delivery Status.png',
        desc: 'Distribution of shipment outcomes showing delivered shipments as the largest status category, followed by delayed and in-transit records.'
      },
      {
        num: 4,
        title: 'Distribution of Shipping Cost',
        file: 'assets/images/Distribution of Shipping Cost.png',
        desc: 'Frequency distribution illustrating shipping cost spread across global vehicle shipments with an average cost of approximately $4,676.'
      },
      {
        num: 5,
        title: 'Number of Shipments by Shipment Year',
        file: 'assets/images/Number of Shipments by Shipment Year.png',
        desc: 'Annual shipment volume trend from 2015 to 2024, peaking in 2018 with 215,662 shipments.'
      },
      {
        num: 6,
        title: 'Distance vs Shipping Cost',
        file: 'assets/images/Distance vs Shipping Cost.png',
        desc: 'Relationship between transportation distance (km) and shipping cost (USD), showing a moderate positive correlation (0.372).'
      },
      {
        num: 7,
        title: 'Distance vs Delivery Days',
        file: 'assets/images/Distance vs Delivery Days.png',
        desc: 'Relationship between shipping distance and delivery duration, demonstrating a strong positive correlation (0.656).'
      },
      {
        num: 8,
        title: 'Correlation Matrix of Numerical Variables',
        file: 'assets/images/Correlation Matrix of Numerical Variables.png',
        desc: 'Correlation heatmap across numerical variables including distance, vehicle weight, shipping cost, vehicle price, delivery days, and customer rating.'
      }
    ]
  });

  console.log('Swetha P Portfolio initialized successfully with Bootstrap 5.');
});
