/**
 * Gudipudi Riteesh Kumar - AI/ML Engineer Portfolio Interactive Scripts
 * Handles:
 * 1. Theme Management (Light / Dark Mode with System Preference Sync)
 * 2. Sticky Header & ScrollSpy Navigation
 * 3. Mobile Navigation Drawer
 * 4. Hero Code Terminal Interactive Tab Switcher & Code Copy
 * 5. Project Category Filtering
 * 6. Live Skills Search & Filtering
 * 7. Modals Management (Project Details, Research Deep Dive, Resume Sheet)
 * 8. Copy Email to Clipboard with Toast Notification
 * 9. Interactive Contact Form Handler
 * 10. Toast Notification Utility
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Theme Management (Light / Dark Mode)
  // --------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlElement = document.documentElement;

  function getEffectiveTheme() {
    const saved = localStorage.getItem('theme-preference');
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark'; // Default to modern sleek dark theme
  }

  function applyTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
  }

  // Initial state check
  applyTheme(getEffectiveTheme());

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = htmlElement.getAttribute('data-theme') || getEffectiveTheme();
      const newTheme = current === 'dark' ? 'light' : 'dark';
      
      localStorage.setItem('theme-preference', newTheme);
      applyTheme(newTheme);
      showToast(`Switched to ${newTheme} mode`);
    });
  }

  // Listen to OS theme changes
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
      if (!localStorage.getItem('theme-preference')) {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. Sticky Header & ScrollSpy
  // --------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');

  function handleScroll() {
    const scrollY = window.pageYOffset;

    // Header shadow & height compression
    if (scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scrollspy active link
    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const mobileResumeBtn = document.getElementById('mobile-resume-btn');

  if (mobileMenuToggle && mobileDrawer) {
    mobileMenuToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
      const isOpen = mobileDrawer.classList.contains('open');
      mobileMenuToggle.innerHTML = isOpen 
        ? '<i class="fa-solid fa-xmark"></i>' 
        : '<i class="fa-solid fa-bars"></i>';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });

    if (mobileResumeBtn) {
      mobileResumeBtn.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileMenuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
        openModal('resume-modal');
      });
    }
  }

  // --------------------------------------------------------------------------
  // 4. Hero Code Terminal Interactive Tabs & Copy
  // --------------------------------------------------------------------------
  const codeTabs = document.querySelectorAll('.code-tab');
  const tabContents = document.querySelectorAll('.code-tab-content');
  const copyCodeBtn = document.getElementById('copy-code-btn');

  codeTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetTab = tab.getAttribute('data-tab');
      
      codeTabs.forEach(t => t.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      tab.classList.add('active');
      const activeContent = document.getElementById(`tab-${targetTab}`);
      if (activeContent) {
        activeContent.classList.add('active');
      }
    });
  });

  if (copyCodeBtn) {
    copyCodeBtn.addEventListener('click', async () => {
      const activeCodeBlock = document.querySelector('.code-tab-content.active');
      if (activeCodeBlock) {
        const textToCopy = activeCodeBlock.innerText;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(textToCopy);
          } else {
            fallbackCopyText(textToCopy);
          }
          showToast('Code snippet copied to clipboard!');
        } catch (err) {
          showToast('Snippet copy failed.');
        }
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. Project Category Filtering
  // --------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filterValue === 'all' || category === filterValue) {
          card.style.display = 'flex';
          card.style.animation = 'fadeIn 0.35s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 6. Live Skills Search & Filtering
  // --------------------------------------------------------------------------
  const skillsSearchInput = document.getElementById('skills-search');
  const skillsClearBtn = document.getElementById('skills-search-clear');
  const skillChips = document.querySelectorAll('.skill-chip');
  const categoryCards = document.querySelectorAll('.skill-category-card');

  if (skillsSearchInput) {
    skillsSearchInput.addEventListener('input', (e) => {
      const query = e.target.value.trim().toLowerCase();

      if (query.length > 0) {
        skillsClearBtn.style.display = 'block';
      } else {
        skillsClearBtn.style.display = 'none';
      }

      skillChips.forEach(chip => {
        const skillName = chip.querySelector('.chip-name').textContent.toLowerCase();
        const skillBadge = chip.querySelector('.chip-badge').textContent.toLowerCase();
        const skillAttr = (chip.getAttribute('data-skill') || '').toLowerCase();

        const isMatch = skillName.includes(query) || skillBadge.includes(query) || skillAttr.includes(query);

        if (!query) {
          chip.classList.remove('match-highlight', 'dimmed');
        } else if (isMatch) {
          chip.classList.add('match-highlight');
          chip.classList.remove('dimmed');
        } else {
          chip.classList.remove('match-highlight');
          chip.classList.add('dimmed');
        }
      });
    });

    if (skillsClearBtn) {
      skillsClearBtn.addEventListener('click', () => {
        skillsSearchInput.value = '';
        skillsClearBtn.style.display = 'none';
        skillChips.forEach(chip => {
          chip.classList.remove('match-highlight', 'dimmed');
        });
        skillsSearchInput.focus();
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. Modals Management
  // --------------------------------------------------------------------------
  const openModalBtns = document.querySelectorAll('.open-modal-btn');
  const viewResumeBtn = document.getElementById('view-resume-btn');
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  const modalCloseBtns = document.querySelectorAll('.modal-close-btn');

  function openModal(modalId) {
    const targetModal = document.getElementById(modalId);
    if (targetModal) {
      targetModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal(modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-modal');
      openModal(modalId);
    });
  });

  if (viewResumeBtn) {
    viewResumeBtn.addEventListener('click', () => {
      openModal('resume-modal');
    });
  }

  modalCloseBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = e.target.closest('.modal-overlay');
      if (modal) closeModal(modal);
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modalOverlays.forEach(modal => {
        if (modal.classList.contains('active')) {
          closeModal(modal);
        }
      });
    }
  });

  // --------------------------------------------------------------------------
  // 8. Copy Email to Clipboard
  // --------------------------------------------------------------------------
  const copyEmailBtn = document.getElementById('copy-email-btn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'riteeshgudipudi@gmail.com';
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          fallbackCopyText(email);
        }
        showToast('Email address copied to clipboard!');
      } catch (err) {
        showToast('Email: riteeshgudipudi@gmail.com');
      }
    });
  }

  function fallbackCopyText(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.opacity = '0';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }

  // --------------------------------------------------------------------------
  // 9. Interactive Contact Form Handler
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const subject = document.getElementById('subject').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        showToast('Please fill out all required fields.');
        return;
      }

      // Pre-fill mailto link as direct fallback
      const mailtoLink = `mailto:riteeshgudipudi@gmail.com?subject=${encodeURIComponent(
        `[Portfolio Inquiry] ${subject} - from ${name}`
      )}&body=${encodeURIComponent(
        `Hi Riteesh,\n\n${message}\n\nFrom: ${name} (${email})`
      )}`;

      showToast('Opening your email client to send message...');
      
      setTimeout(() => {
        window.location.href = mailtoLink;
      }, 500);

      contactForm.reset();
    });
  }

  // --------------------------------------------------------------------------
  // 10. Toast Notification Utility
  // --------------------------------------------------------------------------
  const toast = document.getElementById('toast');
  let toastTimeout;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');

    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
});
