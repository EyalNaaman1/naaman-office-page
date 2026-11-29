(function(){
        // Guard: if the EmailJS CDN is blocked (ad-blockers, network), the rest of the site must still work
        if (window.emailjs) emailjs.init("8Wh5LSV3nex318hJ7");
      })();

      // Cookie Banner Logic
      document.addEventListener("DOMContentLoaded", function() {
          if (!localStorage.getItem("cookiesAccepted")) {
              setTimeout(() => {
                  document.getElementById("cookieBanner").classList.add("show");
              }, 1500);
          }

          document.getElementById("acceptCookies").addEventListener("click", function() {
              localStorage.setItem("cookiesAccepted", "true");
              document.getElementById("cookieBanner").classList.remove("show");
          });

          document.getElementById("declineCookies").addEventListener("click", function() {
              document.getElementById("cookieBanner").classList.remove("show");
          });
      });

      // Mobile nav toggle
      const navToggle = document.getElementById('navToggle');
      const mobileNav = document.getElementById('mobileNav');
      navToggle.addEventListener('click', (e) => {
          e.stopPropagation();
          const isOpen = mobileNav.classList.toggle('open');
          navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          navToggle.setAttribute('aria-label', isOpen ? 'סגור תפריט ניווט' : 'פתח תפריט ניווט');
      });

      // Close mobile nav when clicking outside of it
      document.addEventListener('click', (e) => {
          if (!mobileNav.classList.contains('open')) return;
          const clickedInsideNav = mobileNav.contains(e.target) || navToggle.contains(e.target);
          if (!clickedInsideNav) {
              mobileNav.classList.remove('open');
              navToggle.setAttribute('aria-expanded', 'false');
              navToggle.setAttribute('aria-label', 'פתח תפריט ניווט');
          }
      });

      // Smooth scrolling + close mobile nav on click
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                  const offsetTop = target.offsetTop - 80;
                  window.scrollTo({ top: offsetTop, behavior: 'smooth' });
              }
              mobileNav.classList.remove('open');
              navToggle.setAttribute('aria-expanded', 'false');
          });
      });

      // Intersection Observer for animations
      const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
      const observer = new IntersectionObserver(function(entries) {
          entries.forEach(entry => {
              if (entry.isIntersecting) entry.target.classList.add('visible');
          });
      }, observerOptions);
      document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => observer.observe(el));

      // FAQ functionality
      document.querySelectorAll('.faq-question').forEach((question) => {
          question.addEventListener('click', function() {
              const faqItem = this.parentElement;
              const answer = faqItem.querySelector('.faq-answer');
              const isActive = answer.classList.contains('active');

              document.querySelectorAll('.faq-item').forEach((item) => {
                  if (item !== faqItem) {
                      const otherAnswer = item.querySelector('.faq-answer');
                      const otherQuestion = item.querySelector('.faq-question');
                      if (otherAnswer && otherQuestion) {
                          otherAnswer.classList.remove('active');
                          otherQuestion.classList.remove('active');
                          otherQuestion.setAttribute('aria-expanded', 'false');
                      }
                  }
              });

              if (isActive) {
                  answer.classList.remove('active');
                  this.classList.remove('active');
                  this.setAttribute('aria-expanded', 'false');
              } else {
                  answer.classList.add('active');
                  this.classList.add('active');
                  this.setAttribute('aria-expanded', 'true');
              }
          });
      });

      // Active nav state on scroll
      const sections = document.querySelectorAll('section[id]');
      const navItems = document.querySelectorAll('.floating-nav-item');

      function updateActiveNav() {
          let current = '';
          const scrollPos = window.scrollY + 120;
          sections.forEach(section => {
              if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.clientHeight) {
                  current = section.getAttribute('id');
              }
          });
          navItems.forEach(item => {
              item.classList.remove('active');
              if (item.getAttribute('href') === `#${current}`) item.classList.add('active');
          });
      }

      // Notification system
      function showNotification(message, type = 'success') {
          document.querySelectorAll('.notification').forEach(n => n.remove());
          const notification = document.createElement('div');
          notification.className = `notification ${type}`;
          notification.textContent = message;
          notification.setAttribute('role', 'alert');
          document.body.appendChild(notification);
          setTimeout(() => notification.classList.add('show'), 100);
          setTimeout(() => {
              notification.classList.remove('show');
              setTimeout(() => notification.remove(), 300);
          }, 5000);
      }

      // Form field validation helpers (Updated for Checkbox)
      const contactForm = document.getElementById('contactForm');
      const requiredFields = contactForm.querySelectorAll('input[required], textarea[required]');

      function isFieldValid(field) {
          if (field.type === 'checkbox') {
              return field.checked;
          }
          if (field.type === 'email') {
              return field.value.trim() !== '' && field.checkValidity();
          }
          return field.value.trim() !== '';
      }

      requiredFields.forEach(field => {
          field.addEventListener('input', () => {
              if (isFieldValid(field)) {
                  field.classList.remove('input-error');
              }
          });
          if (field.type === 'checkbox') {
              field.addEventListener('change', () => {
                  if (isFieldValid(field)) {
                      field.classList.remove('input-error');
                  }
              });
          }
      });

      // Contact form with EmailJS
      contactForm.addEventListener('submit', function(e) {
          e.preventDefault();
          const formData = new FormData(this);
          const data = Object.fromEntries(formData);

          let hasError = false;
          requiredFields.forEach(field => {
              if (!isFieldValid(field)) {
                  field.classList.add('input-error');
                  hasError = true;
              } else {
                  field.classList.remove('input-error');
              }
          });

          if (hasError) {
              showNotification('אנא מלא כראוי את כל השדות המסומנים ואשר את התקנון', 'error');
              return;
          }

          const button = this.querySelector('.submit-button');
          const originalText = button.textContent;
          button.textContent = 'שולח הודעה...';
          button.disabled = true;

          const whatsappFollowup = document.getElementById('whatsappFollowup');
          whatsappFollowup.innerHTML = '';

          if (typeof emailjs === 'undefined') {
              showNotification('מערכת השליחה בטעינה, אנא נסה שוב בעוד רגע', 'error');
              button.textContent = originalText;
              button.disabled = false;
              return;
          }

          const templateParams = {
              from_name: data.name,
              from_phone: data.phone,
              from_email: data.email,
              subject: data.subject,
              message: data.message,
              name: data.name,
              email: data.email
          };

          emailjs.send("service_zjb8pns", "template_9e6prma", templateParams, "8Wh5LSV3nex318hJ7")
              .then(function(response) {
                  showNotification('ההודעה נשלחה בהצלחה!', 'success');

                  const whatsappMessage = `שלום עו"ד נעמן,

פנייה חדשה מהאתר:

📝 שם: ${data.name}
📞 טלפון: ${data.phone}
📧 דואר: ${data.email}
🏷️ נושא: ${data.subject}

💬 הודעה:
${data.message}`;
                  const whatsappLink = `https://wa.me/972544679144?text=${encodeURIComponent(whatsappMessage)}`;

                  const waBtn = document.createElement('a');
                  waBtn.href = whatsappLink;
                  waBtn.target = '_blank';
                  waBtn.rel = 'noopener';
                  waBtn.className = 'whatsapp-followup-btn';
                  waBtn.innerHTML = `
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                      <span>הטופס נשלח בהצלחה! לחץ כאן לשליחה גם בווטסאפ (אופציונלי)</span>
                  `;
                  whatsappFollowup.innerHTML = '';
                  whatsappFollowup.appendChild(waBtn);
                  requestAnimationFrame(() => waBtn.classList.add('show'));

                  e.target.reset();
              }, function(error) {
                  console.error("שגיאה בשליחת אימייל:", error);
                  showNotification('אירעה שגיאה בשליחת ההודעה, נסה שוב', 'error');
              }).finally(() => {
                  button.textContent = originalText;
                  button.disabled = false;
              });
      });

      // Back to top button
      const backToTopBtn = document.getElementById('backToTopBtn');
      function updateBackToTop() {
          if (window.scrollY > 300) {
              backToTopBtn.hidden = false;
              requestAnimationFrame(() => backToTopBtn.classList.add('show'));
          } else {
              backToTopBtn.classList.remove('show');
              backToTopBtn.hidden = true;
          }
      }
      backToTopBtn.addEventListener('click', () => {
          const target = document.getElementById('hero');
          const offsetTop = target ? target.offsetTop : 0;
          window.scrollTo({ top: offsetTop, behavior: 'smooth' });
      });

      // Scroll handling
      let ticking = false;
      function requestTick() {
          if (!ticking) {
              requestAnimationFrame(() => { updateActiveNav(); updateBackToTop(); ticking = false; });
              ticking = true;
          }
      }
      window.addEventListener('scroll', requestTick, { passive: true });

      document.addEventListener('DOMContentLoaded', function() {
          setTimeout(() => {
              document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right').forEach(el => {
                  if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('visible');
              });
          }, 100);
          updateActiveNav();
          updateBackToTop();
      });

      // Keyboard navigation for FAQ (Escape closes open answers)
      document.addEventListener('keydown', function(e) {
          if (e.key === 'Escape') {
              document.querySelectorAll('.faq-answer.active').forEach(answer => {
                  answer.classList.remove('active');
                  const question = answer.parentElement.querySelector('.faq-question');
                  question.classList.remove('active');
                  question.setAttribute('aria-expanded', 'false');
              });
          }
      });
      
      window.addEventListener('load', () => {
        const fixAllAccessibility = setInterval(() => {
            const heBtn = document.querySelector('[data-enable-lang="he_IL"]');
            const enBtn = document.querySelector('[data-enable-lang="en_US"]');
            const modal = document.getElementById('enable-modal');
            if (heBtn) heBtn.setAttribute('aria-label', 'שנה שפה לעברית');
            if (enBtn) enBtn.setAttribute('aria-label', 'Change language to English');
            if (modal) modal.setAttribute('aria-label', 'תפריט נגישות');

            const toolbar = document.getElementById('enable-toolbar-buttons');
            if (toolbar) {
                toolbar.setAttribute('aria-labelledby', 'enable-toolbar-trigger');
                toolbar.removeAttribute('aria-labeledby');
                toolbar.setAttribute('role', 'menu');
            }

            if (heBtn && toolbar) clearInterval(fixAllAccessibility);
        }, 500);

        setTimeout(() => clearInterval(fixAllAccessibility), 5000);
    });

window.addEventListener('load', () => {
    const fixAllAccessibility = setInterval(() => {
        // --- 1. תיקוני טקסטים להנגשה ---
        const heBtn = document.querySelector('[data-enable-lang="he_IL"]');
        const enBtn = document.querySelector('[data-enable-lang="en_US"]');
        const modal = document.getElementById('enable-modal');
        if (heBtn) heBtn.setAttribute('aria-label', 'שנה שפה לעברית');
        if (enBtn) enBtn.setAttribute('aria-label', 'Change language to English');
        if (modal) modal.setAttribute('aria-label', 'תפריט נגישות');

        const toolbar = document.getElementById('enable-toolbar-buttons');
        if (toolbar) {
            toolbar.setAttribute('aria-labelledby', 'enable-toolbar-trigger');
            toolbar.removeAttribute('aria-labeledby');
            toolbar.setAttribute('role', 'menu');
        }

        // --- 2. אכיפת מיקום אגרסיבית למובייל ---
        const trigger = document.getElementById('enable-toolbar-trigger') || document.getElementById('enable-floating-btn');
        if (trigger && window.innerWidth <= 768) {
            trigger.style.setProperty('top', 'auto', 'important');
            trigger.style.setProperty('bottom', '25px', 'important');
            trigger.style.setProperty('left', '20px', 'important');
            trigger.style.setProperty('right', 'auto', 'important');
            // ביטול המרכוז האוטומטי שהתוסף מנסה לעשות
            trigger.style.setProperty('transform', 'none', 'important'); 
        }

        // ברגע שמצאנו את הכפתור והחלנו הכל - אפשר לעצור את הלולאה
        if (heBtn && toolbar && trigger) {
            clearInterval(fixAllAccessibility);
        }
    }, 500);

    // עצירת ביטחון אחרי 5 שניות כדי לא להעמיס על הדפדפן
    setTimeout(() => clearInterval(fixAllAccessibility), 5000);
});

/* ===== Motion & visual upgrade ===== */
(function () {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const nav = document.querySelector('.floating-nav');

    // Header state + scroll progress
    function onScroll() {
        const y = window.scrollY;
        if (nav) nav.classList.toggle('scrolled', y > 40);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Stagger reveal delays inside grids
    document.querySelectorAll('.services-grid, .why-grid, .process-steps, .stats-grid, .faq-container').forEach(grid => {
        [...grid.children].forEach((el, i) => el.style.setProperty('--d', (i * 0.09) + 's'));
    });

    // Reveal-up items + process line
    const io = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (!e.isIntersecting) return;
            e.target.classList.add(e.target.classList.contains('process-steps') ? 'in-view' : 'visible');
            if (e.target.classList.contains('stat')) countUp(e.target.querySelector('.stat-num'));
            io.unobserve(e.target);
        });
    }, { threshold: 0.25 });
    document.querySelectorAll('.reveal-up, .process-steps').forEach(el => io.observe(el));

    // Count-up numbers
    function countUp(el) {
        if (!el || !el.dataset.count) return;
        const end = parseInt(el.dataset.count, 10), suffix = el.dataset.suffix || '';
        if (reduce) { el.textContent = end + suffix; return; }
        const dur = 1400, t0 = performance.now();
        (function tick(t) {
            const p = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
            el.textContent = Math.round(end * eased) + suffix;
            if (p < 1) requestAnimationFrame(tick);
        })(t0);
    }
    document.querySelectorAll('.stat-num[data-count]').forEach(el => { if (!reduce) el.textContent = '0' + (el.dataset.suffix || ''); });
})();
