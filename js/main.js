/**
 * Riskon Architecture & Interior Designer Pvt Ltd - Main JS Controller
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- Navigation Scroll Effect ---
  const header = document.querySelector('.header');
  const scrollThreshold = 50;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Call once initially in case page loaded scrolled down

  // --- Mobile Navigation Menu ---
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const body = document.body;

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      body.classList.toggle('menu-open', isOpen);
      
      // Update menu icon (hamburger to close icon)
      const icon = menuToggle.querySelector('i');
      if (icon) {
        if (isOpen) {
          icon.className = 'fas fa-times';
        } else {
          icon.className = 'fas fa-bars';
        }
      }
    });

    // Close menu when clicking navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        body.classList.remove('menu-open');
        const icon = menuToggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }

  // --- Dark / Light Theme Switcher ---
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'dark'; // Dark is default

  // Set initial theme
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggle) return;
    const icon = themeToggle.querySelector('i');
    if (icon) {
      if (theme === 'light') {
        icon.className = 'fas fa-moon';
      } else {
        icon.className = 'fas fa-sun';
      }
    }
  }

  // --- Intersection Observer for Scroll Reveals ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  if ('IntersectionObserver' in window && revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once it reveals, we don't need to observe it anymore
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15, // Elements activate when 15% visible
      rootMargin: '0px 0px -50px 0px' // Adjust trigger margin
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    // Fallback if IntersectionObserver isn't supported
    revealElements.forEach(element => element.classList.add('active'));
  }

  // --- Portfolio Category Filter ---
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const selectedFilter = button.getAttribute('data-filter');

        portfolioItems.forEach(item => {
          const itemCategory = item.getAttribute('data-category');
          
          if (selectedFilter === 'all' || itemCategory === selectedFilter) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // --- Portfolio Lightbox Gallery ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxClose = document.querySelector('.lightbox-close');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  const portfolioViewBtns = document.querySelectorAll('.portfolio-view-btn, .portfolio-img');

  if (lightbox && lightboxImg && lightboxClose) {
    portfolioViewBtns.forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Find the portfolio item container
        const itemContainer = trigger.closest('.portfolio-item');
        if (!itemContainer) return;

        const imgElement = itemContainer.querySelector('.portfolio-img');
        const titleElement = itemContainer.querySelector('.portfolio-item-title');
        
        if (imgElement) {
          lightboxImg.src = imgElement.src;
          lightboxImg.alt = imgElement.alt || 'Project Showcase';
          if (lightboxCaption && titleElement) {
            lightboxCaption.textContent = titleElement.textContent;
          }
          
          lightbox.classList.add('active');
          body.style.overflow = 'hidden'; // Lock background scroll
        }
      });
    });

    // Close Lightbox
    const closeLightbox = () => {
      lightbox.classList.remove('active');
      body.style.overflow = ''; // Unlock background scroll
    };

    lightboxClose.addEventListener('click', closeLightbox);
    
    // Close on click outside the image
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('container') || e.target.tagName === 'DIV') {
        // If they click on empty space or the lightbox parent div itself
        closeLightbox();
      }
    });

    // Close on escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // --- Contact Form Submission Handler ---
  const contactForm = document.getElementById('riskon-contact-form');
  const formSuccessMsg = document.getElementById('form-success-msg');

  if (contactForm && formSuccessMsg) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Retrieve form values for styling/logging
      const name = document.getElementById('form-name').value;
      const email = document.getElementById('form-email').value;
      const phone = document.getElementById('form-phone').value;
      const projectType = document.getElementById('form-project-type').value;
      const message = document.getElementById('form-message').value;

      // Basic validation check
      if (!name || !email || !phone || !message) {
        alert('Please fill out all required fields.');
        return;
      }

      // Simulate API submit delay
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending message <i class="fas fa-spinner fa-spin"></i>';

      setTimeout(() => {
        // Display Success Message
        formSuccessMsg.classList.add('success');
        formSuccessMsg.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        
        // Reset form controls
        contactForm.reset();

        // Restore submit button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Hide success message after 6 seconds
        setTimeout(() => {
          formSuccessMsg.classList.remove('success');
        }, 6000);
      }, 1500);
    });
  }
});
