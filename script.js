/* ==========================================================================
   MIND OF BILLIONAIR — INTERACTIVE LOGIC & AMBIENT ANIMATIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. GOLDEN FLOATING PARTICLES CANVAS (Lightweight & Mobile-Friendly)
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById('goldParticlesCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 28 : 58;

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    class GoldParticle {
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.2 + 0.6;
        this.speedY = -(Math.random() * 0.35 + 0.12);
        this.speedX = (Math.random() - 0.5) * 0.25;
        this.alpha = Math.random() * 0.55 + 0.15;
      }
      update() {
        this.y += this.speedY;
        this.x += this.speedX;
        if (this.y < -10) {
          this.y = canvas.height + 10;
          this.x = Math.random() * canvas.width;
        }
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(214, 183, 121, ${this.alpha})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new GoldParticle());
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      requestAnimationFrame(animateParticles);
    }
    animateParticles();
  }

  /* ------------------------------------------------------------------------
     2. STICKY NAVBAR & ACTIVE LINK HIGHLIGHTING
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    let currentId = '';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 150;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  /* ------------------------------------------------------------------------
     3. MOBILE NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawer = document.getElementById('closeDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  function openMobileMenu() {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
  }

  function closeMobileMenu() {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
  }

  mobileToggle?.addEventListener('click', openMobileMenu);
  closeDrawer?.addEventListener('click', closeMobileMenu);
  drawerBackdrop?.addEventListener('click', closeMobileMenu);
  mobileLinks.forEach((link) => link.addEventListener('click', closeMobileMenu));

  /* ------------------------------------------------------------------------
     4. REVEAL-ON-SCROLL & ANIMATED COUNTERS
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');
  const statNumbers = document.querySelectorAll('.stat-number');
  const animatedCounters = new Set();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');

          // Trigger number counters inside visible containers
          entry.target.querySelectorAll('.stat-number').forEach((counter) => {
            if (!animatedCounters.has(counter)) {
              animatedCounters.add(counter);
              animateCounter(counter);
            }
          });
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => observer.observe(el));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1400;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target;
      }
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     5. COURSE CATEGORY FILTERING
     ------------------------------------------------------------------------ */
  const categoryPills = document.querySelectorAll('.cat-pill');
  const courseCards = document.querySelectorAll('.course-card');

  categoryPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      categoryPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');

      const filter = pill.getAttribute('data-filter');
      courseCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.classList.remove('hidden-course');
        } else {
          card.classList.add('hidden-course');
        }
      });
    });
  });

  /* ------------------------------------------------------------------------
     6. COURSE DETAILS MODAL DATA & HANDLER
     ------------------------------------------------------------------------ */
  const courseDatabase = [
    {
      title: 'Digital Marketing Foundations',
      category: 'Digital Marketing',
      modules: '12 Structured Video Modules',
      level: 'Beginner to Intermediate',
      overview:
        'A comprehensive introduction to digital ecosystems, online audience psychology, content funnels, and ethical promotion strategies.',
      syllabus: [
        'Module 1: Introduction to Digital Marketing Ecosystems',
        'Module 2: Understanding Audience Needs & Value Proposition',
        'Module 3: Organic Reach vs. Paid Awareness Basics',
        'Module 4: Structuring Landing Pages & Lead Capture',
        'Module 5: Analytics, Tracking & Continuous Improvement'
      ]
    },
    {
      title: 'Personal Branding & Profile Mastery',
      category: 'Social Media & Branding',
      modules: '10 Structured Video Modules',
      level: 'All Levels',
      overview:
        'Learn how to position yourself with authority, optimize social media bios, and maintain consistent visual storytelling.',
      syllabus: [
        'Module 1: Defining Your Niche & Brand Voice',
        'Module 2: Instagram & LinkedIn Profile Optimization',
        'Module 3: Content Pillars & Weekly Posting Systems',
        'Module 4: Community Engagement & Trust Building'
      ]
    },
    {
      title: 'Short-Form Video & Mobile Editing',
      category: 'Content & Video Creation',
      modules: '14 Structured Video Modules',
      level: 'Hands-On Practical',
      overview:
        'Master hook writing, clean lighting, crisp mobile audio, and modern transitions to produce educational short-form videos.',
      syllabus: [
        'Module 1: Scripting High-Retention 30–60s Videos',
        'Module 2: Framing, Lighting & Smartphone Camera Settings',
        'Module 3: Cuts, Captions, B-Roll & Sound Design',
        'Module 4: Exporting in High Definition for Reels & Shorts'
      ]
    },
    {
      title: 'Persuasive Communication & Etiquette',
      category: 'Sales & Communication',
      modules: '9 Structured Video Modules',
      level: 'Essential Core Skill',
      overview:
        'Develop clarity, active listening, and ethical consultation techniques for one-on-one and group conversations.',
      syllabus: [
        'Module 1: Active Listening & Needs Discovery',
        'Module 2: Presenting Solutions With Clarity & Integrity',
        'Module 3: Handling Questions Professionally',
        'Module 4: Structured Follow-Up Etiquette'
      ]
    },
    {
      title: 'Affiliate Ecosystem & Lead Nurturing',
      category: 'Digital Marketing',
      modules: '11 Structured Video Modules',
      level: 'Structured Track',
      overview:
        'Understand how digital educational affiliate platforms function, compliance guidelines, and value-first audience building.',
      syllabus: [
        'Module 1: How Digital Affiliate Ecosystems Operate',
        'Module 2: Ethical Disclosure & Transparent Communication',
        'Module 3: Building Educational Communities',
        'Module 4: Long-Term Relationship Management'
      ]
    },
    {
      title: 'Visual Design & Brand Typography',
      category: 'Content & Video Creation',
      modules: '8 Structured Video Modules',
      level: 'Creative Track',
      overview:
        'Create cohesive social media carousels, covers, and promotional graphics using balanced typography and luxury color palettes.',
      syllabus: [
        'Module 1: Color Harmony & Contrast Principles',
        'Module 2: Font Pairing & Visual Hierarchy',
        'Module 3: Designing Multi-Slide Educational Carousels',
        'Module 4: Maintaining Brand Consistency Across Platforms'
      ]
    }
  ];

  const courseModal = document.getElementById('courseModal');
  const courseModalContent = document.getElementById('courseModalContent');

  document.querySelectorAll('.view-course-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.getAttribute('data-course'), 10);
      const c = courseDatabase[idx];
      if (!c) return;

      courseModalContent.innerHTML = `
        <span class="section-kicker">${c.category}</span>
        <h2 style="font-family: var(--font-display); margin-bottom: 10px;">${c.title}</h2>
        <p style="color: var(--gold); font-size: 0.9rem; margin-bottom: 16px;">
          <i class="ri-book-open-line"></i> ${c.modules} &nbsp;•&nbsp; <i class="ri-bar-chart-line"></i> ${c.level}
        </p>
        <p style="color: var(--ivory-muted); margin-bottom: 20px;">${c.overview}</p>
        <h4 style="font-family: var(--font-display); color: var(--gold); margin-bottom: 12px;">Key Curriculum Highlights</h4>
        <ul style="display: grid; gap: 10px; margin-bottom: 24px;">
          ${c.syllabus
            .map(
              (item) =>
                `<li style="display:flex; gap:8px; align-items:center; font-size:0.92rem;">
                  <i class="ri-checkbox-circle-fill" style="color:var(--gold);"></i> ${item}
                </li>`
            )
            .join('')}
        </ul>
        <a href="#packages" class="btn btn-gold w-100" onclick="document.getElementById('courseModal').classList.remove('open')">
          Choose a Package to Access This Course
        </a>
      `;
      openModal('courseModal');
    });
  });

  /* ------------------------------------------------------------------------
     7. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-item').forEach((item) => {
    const qBtn = item.querySelector('.faq-question');
    qBtn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((el) => el.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ------------------------------------------------------------------------
     8. MODALS MANAGEMENT (AUTH, DASHBOARD, CERTIFICATE, ENROLL, LEGAL)
     ------------------------------------------------------------------------ */
  function openModal(id) {
    document.getElementById(id)?.classList.add('open');
  }

  function closeModal(id) {
    document.getElementById(id)?.classList.remove('open');
  }

  document.querySelectorAll('.modal-close').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeModal(btn.getAttribute('data-close'));
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        backdrop.classList.remove('open');
      }
    });
  });

  // Trigger buttons
  ['openAuthBtn', 'mobileAuthBtn', 'ctaAuthBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      closeMobileMenu();
      openModal('authModal');
    });
  });

  ['openDashboardBtn', 'mobileDashboardBtn'].forEach((id) => {
    document.getElementById(id)?.addEventListener('click', () => {
      closeMobileMenu();
      openModal('dashboardModal');
    });
  });

  document.getElementById('openCertificateBtn')?.addEventListener('click', () => {
    openModal('certificateModal');
  });

  document.getElementById('dashViewCertBtn')?.addEventListener('click', () => {
    closeModal('dashboardModal');
    openModal('certificateModal');
  });

  // Auth Tabs & Password Show/Hide
  const authTabs = document.querySelectorAll('.auth-tab');
  const authForms = document.querySelectorAll('.auth-form');
  const authFeedback = document.getElementById('authFeedback');

  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      authTabs.forEach((t) => t.classList.remove('active'));
      authForms.forEach((f) => f.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById(tab.getAttribute('data-auth-view'))?.classList.add('active');
      if (authFeedback) authFeedback.textContent = '';
    });
  });

  document.querySelectorAll('.toggle-pass').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.getAttribute('data-target'));
      const icon = btn.querySelector('i');
      if (!input) return;
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'ri-eye-off-line';
      } else {
        input.type = 'password';
        icon.className = 'ri-eye-line';
      }
    });
  });

  // Demo Auth Form Submissions
  document.getElementById('loginView')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const nameGuess = email.split('@')[0];
    document.getElementById('dashUserName').textContent = nameGuess;
    document.getElementById('certRecipientName').textContent = nameGuess.toUpperCase();
    authFeedback.textContent = 'Demo login successful! Opening Student Dashboard preview...';
    setTimeout(() => {
      closeModal('authModal');
      openModal('dashboardModal');
      authFeedback.textContent = '';
    }, 900);
  });

  document.getElementById('signupView')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('signupName').value;
    document.getElementById('dashUserName').textContent = fullName;
    document.getElementById('certRecipientName').textContent = fullName.toUpperCase();
    authFeedback.textContent = `Demo profile created for ${fullName}! Opening Student Dashboard preview...`;
    setTimeout(() => {
      closeModal('authModal');
      openModal('dashboardModal');
      authFeedback.textContent = '';
    }, 900);
  });

  document.getElementById('forgotView')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('forgotEmail').value;
    authFeedback.textContent = `Demo notice: If ${email} were connected to a live backend, a password reset link would be dispatched.`;
  });

  // Package Enrollment Modal
  document.querySelectorAll('.enroll-pkg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.getAttribute('data-pkg');
      const price = btn.getAttribute('data-price');
      document.getElementById('selectedPkgName').textContent = pkg;
      document.getElementById('selectedPkgPrice').textContent = price;
      document.getElementById('checkoutFeedback').textContent = '';
      openModal('enrollModal');
    });
  });

  document.getElementById('demoCheckoutForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const studentName = document.getElementById('checkoutName').value;
    const pkgName = document.getElementById('selectedPkgName').textContent;
    document.getElementById('checkoutFeedback').textContent =
      `Demo Preview Confirmed: Thank you, ${studentName}. Your selection for ${pkgName} has been simulated. Connect a payment gateway in production to process live enrollments.`;
  });

  // Privacy Policy & Terms Modal
  const legalModalContent = document.getElementById('legalModalContent');
  document.querySelectorAll('.footer-link-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.getAttribute('data-legal');
      if (type === 'privacy') {
        legalModalContent.innerHTML = `
          <span class="section-kicker">LEGAL INFORMATION</span>
          <h2 style="font-family: var(--font-display); margin-bottom: 14px;">Privacy Policy — MIND OF BILLIONAIR</h2>
          <p style="color: var(--ivory-muted); margin-bottom: 12px;">
            MIND OF BILLIONAIR respects learner privacy. Basic registration information such as name and email address is used strictly for course access, learner support, and completion certification.
          </p>
          <p style="color: var(--ivory-muted);">
            We do not sell personal learner records to third parties. For privacy inquiries, contact support@mindofbillionair.com.
          </p>
        `;
      } else {
        legalModalContent.innerHTML = `
          <span class="section-kicker">LEGAL INFORMATION</span>
          <h2 style="font-family: var(--font-display); margin-bottom: 14px;">Terms & Conditions — MIND OF BILLIONAIR</h2>
          <p style="color: var(--ivory-muted); margin-bottom: 12px;">
            All video lessons, graphics, and study resources on MIND OF BILLIONAIR are provided for personal educational use by enrolled learners. Redistribution or unauthorized resale of course materials is prohibited.
          </p>
          <p style="color: var(--ivory-muted);">
            MIND OF BILLIONAIR provides skill-based education and training; individual outcomes depend on personal dedication and practical application.
          </p>
        `;
      }
      openModal('legalModal');
    });
  });
});