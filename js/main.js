/* -------------------------------------------------------------
   Jaynesh Shingala - Full Stack Software Engineer Portfolio
   Premium JS Functionality - Interactive UI/UX
   ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize all functions
  initCustomCursor();
  initScrollEffects();
  initMobileMenu();
  initTypingEffect();
  initSkillsTabs();
  initCardGlowEffects();
  initContactForm();
});

/**
 * Custom Cursor Logic
 * Creates a modern magnetic glow effect following the cursor
 */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.custom-cursor-dot');
  
  if (!cursor || !dot) return;

  let mouseX = 0;
  let mouseY = 0;
  let cursorX = 0;
  let cursorY = 0;
  
  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot moves instantly
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth lerp animation for outer circle
  const tick = () => {
    const dx = mouseX - cursorX;
    const dy = mouseY - cursorY;
    
    // Adjust interpolation speed (0.15 is smooth)
    cursorX += dx * 0.15;
    cursorY += dy * 0.15;
    
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;
    
    requestAnimationFrame(tick);
  };
  tick();

  // Add hover effect to interactive items
  const interactives = document.querySelectorAll('a, button, .skills-tab-btn, .form-input, .form-textarea, .social-btn');
  interactives.forEach(item => {
    item.addEventListener('mouseenter', () => {
      cursor.classList.add('hover');
    });
    item.addEventListener('mouseleave', () => {
      cursor.classList.remove('hover');
    });
  });
}

/**
 * Scroll Progress & Active Header Control
 */
function initScrollEffects() {
  const header = document.querySelector('header');
  const progressBar = document.querySelector('.scroll-progress');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav a');

  // Handle scroll events
  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // 1. Scroll Progress Bar
    if (docHeight > 0) {
      const scrollPercent = (scrollTop / docHeight) * 100;
      progressBar.style.width = `${scrollPercent}%`;
    }
    
    // 2. Sticky Header shrinking
    if (scrollTop > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 3. Navigation Highlight based on scroll position
    let currentId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      // Triggers slightly before reaching the section
      if (scrollTop >= (sectionTop - 200)) {
        currentId = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentId}`) {
        link.classList.add('active');
      }
    });
  });

  // 4. Custom intersection observer for scroll reveal animations
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve after showing
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * Responsive Mobile Menu Controller
 */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-nav a');

  if (!toggleBtn || !mobileNav) return;

  const toggleMenu = () => {
    toggleBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  };

  toggleBtn.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (mobileNav.classList.contains('active')) {
        toggleMenu();
      }
    });
  });
}

/**
 * Headline Typing Text Effect
 */
function initTypingEffect() {
  const target = document.querySelector('.typed-text');
  if (!target) return;

  const phrases = [
    'Full Stack Software Engineer',
    'Enterprise SaaS Builder',
    'API & Integration Architect',
    'Database Performance Specialist'
  ];
  
  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;

  const type = () => {
    const currentPhrase = phrases[phraseIndex];
    
    if (isDeleting) {
      target.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 40; // delete faster
    } else {
      target.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 100; // standard typing speed
    }

    // Wait at complete phrase
    if (!isDeleting && charIndex === currentPhrase.length) {
      isDeleting = true;
      typeSpeed = 1800; // wait before delete
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typeSpeed = 400; // pause before next word
    }

    setTimeout(type, typeSpeed);
  };

  // Start typewriter
  setTimeout(type, 800);
}

/**
 * Tab switcher for Technical Skills Matrix
 */
function initSkillsTabs() {
  const tabs = document.querySelectorAll('.skills-tab-btn');
  const panes = document.querySelectorAll('.skills-pane');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const category = tab.getAttribute('data-tab');
      
      // Deactivate current tabs
      tabs.forEach(t => t.classList.remove('active'));
      panes.forEach(p => p.classList.remove('active'));
      
      // Activate clicked
      tab.classList.add('active');
      const targetPane = document.getElementById(`skills-${category}`);
      if (targetPane) {
        targetPane.classList.add('active');
      }
    });
  });
}

/**
 * Vercel-like Hover Radial Gradient Glow Effects for Cards
 */
function initCardGlowEffects() {
  const cards = document.querySelectorAll('.project-card, .service-card, .why-card, .visual-canvas');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside element
      const y = e.clientY - rect.top;  // y position inside element
      
      // Inject radial background positioning into inline styles
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      
      // Also apply a subtle 3D tilt effect for premium responsiveness
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((centerY - y) / centerY) * 4; // limit rotation to 4 deg
      const rotateY = ((x - centerX) / centerX) * 4;
      
      card.style.transform = `perspective(1000px) translateY(-5px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.setProperty('--mouse-x', `-999px`);
      card.style.setProperty('--mouse-y', `-999px`);
    });
  });
}

/**
 * Premium Interactive Contact Form Validation & Submission
 */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const statusMessage = document.getElementById('statusMessage');

  if (!form || !submitBtn || !statusMessage) return;

  const inputs = form.querySelectorAll('.form-input, .form-textarea');

  // Input validation
  const validateField = (field) => {
    const errorMsg = field.nextElementSibling;
    let isValid = true;

    if (field.hasAttribute('required') && !field.value.trim()) {
      isValid = false;
    } else if (field.getAttribute('type') === 'email' && field.value.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(field.value)) {
        isValid = false;
      }
    }

    if (!isValid) {
      field.classList.add('error');
      if (errorMsg && errorMsg.classList.contains('error-message')) {
        errorMsg.classList.add('active');
      }
    } else {
      field.classList.remove('error');
      if (errorMsg && errorMsg.classList.contains('error-message')) {
        errorMsg.classList.remove('active');
      }
    }

    return isValid;
  };

  // Blur validation triggers
  inputs.forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) {
        validateField(input);
      }
    });
  });

  // Handle Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isFormValid = true;
    inputs.forEach(input => {
      if (!validateField(input)) {
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      statusMessage.className = 'form-status error';
      statusMessage.textContent = 'Please fill out all required fields correctly.';
      return;
    }

    // Process Mock Submission with Premium Loading UI
    submitBtn.disabled = true;
    submitBtn.style.opacity = '0.7';
    submitBtn.innerHTML = 'Sending Message... <span class="hero-badge-pulse" style="margin-left: 5px;"></span>';
    statusMessage.style.display = 'none';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.style.opacity = '1';
      submitBtn.textContent = 'Send Message';
      
      // Success feedback
      statusMessage.className = 'form-status success';
      statusMessage.textContent = 'Thank you! Your message has been sent successfully. Jaynesh will get back to you shortly.';
      
      form.reset();
    }, 1800);
  });
}
