document.addEventListener('DOMContentLoaded', () => {
  const SALON_WHATSAPP = '919717432533';

  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Highlight Active Nav Link on Scroll
  const sections = document.querySelectorAll('main section[id]');
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      const correspondingLink = document.querySelector(`.nav-link[href="#${id}"]`);

      if (correspondingLink) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((l) => l.classList.remove('active'));
          correspondingLink.classList.add('active');
        }
      }
    });
  };
  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // 3. Interactive Service Category Tabs
  const tabButtons = document.querySelectorAll('.tab-btn');
  const serviceCards = document.querySelectorAll('.service-card');

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.category;

      tabButtons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
      });

      button.classList.add('active');
      button.setAttribute('aria-selected', 'true');

      serviceCards.forEach((card) => {
        const cardCategory = card.dataset.category;
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.classList.remove('is-hidden');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });

  // 4. Booking Form Validation, Instant Confirmation & WhatsApp Pre-fill
  const bookingForm = document.getElementById('bookingForm');
  const whatsappBookingBtn = document.getElementById('whatsappBookingBtn');
  const formFeedback = document.getElementById('formFeedback');

  const clientName = document.getElementById('clientName');
  const clientPhone = document.getElementById('clientPhone');
  const serviceCategory = document.getElementById('serviceCategory');
  const preferredDate = document.getElementById('preferredDate');
  const preferredTime = document.getElementById('preferredTime');
  const bookingNotes = document.getElementById('bookingNotes');

  // Set minimum date to today
  if (preferredDate) {
    const today = new Date().toISOString().split('T')[0];
    preferredDate.setAttribute('min', today);
  }

  const clearErrors = () => {
    document.getElementById('nameError').textContent = '';
    document.getElementById('phoneError').textContent = '';
    document.getElementById('serviceError').textContent = '';
    document.getElementById('dateError').textContent = '';
    document.getElementById('timeError').textContent = '';
    formFeedback.className = 'form-feedback';
    formFeedback.innerHTML = '';
  };

  const validateBookingForm = () => {
    clearErrors();
    let isValid = true;

    const nameVal = clientName.value.trim();
    const phoneDigits = clientPhone.value.replace(/\D/g, '');
    const serviceVal = serviceCategory.value;
    const dateVal = preferredDate.value;
    const timeVal = preferredTime.value;

    if (nameVal.length < 2) {
      document.getElementById('nameError').textContent = 'Please enter your full name.';
      isValid = false;
    }

    if (phoneDigits.length < 10 || phoneDigits.length > 12) {
      document.getElementById('phoneError').textContent =
        'Enter a valid 10-digit mobile number.';
      isValid = false;
    }

    if (!serviceVal) {
      document.getElementById('serviceError').textContent =
        'Please select a service category.';
      isValid = false;
    }

    if (!dateVal) {
      document.getElementById('dateError').textContent = 'Please choose a date.';
      isValid = false;
    }

    if (!timeVal) {
      document.getElementById('timeError').textContent = 'Please choose a preferred time.';
      isValid = false;
    }

    return isValid;
  };

  const buildWhatsAppUrl = () => {
    const nameVal = clientName.value.trim();
    const phoneVal = clientPhone.value.trim();
    const serviceVal = serviceCategory.value;
    const dateVal = preferredDate.value;
    const timeVal = preferredTime.value;
    const notesVal = bookingNotes.value.trim() || 'None';

    const message = [
      'Hello Hair Circle Unisex Salon Sec 35,',
      'I would like to book an appointment:',
      `• Name: ${nameVal}`,
      `• Phone: ${phoneVal}`,
      `• Service: ${serviceVal}`,
      `• Date: ${dateVal}`,
      `• Time: ${timeVal}`,
      `• Notes: ${notesVal}`,
    ].join('\n');

    return `https://wa.me/${SALON_WHATSAPP}?text=${encodeURIComponent(message)}`;
  };

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!validateBookingForm()) return;

      const waUrl = buildWhatsAppUrl();
      formFeedback.className = 'form-feedback success';
      formFeedback.innerHTML = `
        <strong>Appointment Inquiry Received!</strong><br />
        Thank you, ${clientName.value.trim()}. Your request for <strong>${serviceCategory.value}</strong>
        on <strong>${preferredDate.value}</strong> at <strong>${preferredTime.value}</strong> is ready.
        <br /><br />
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="text-link" style="margin-top:0;">
          Click here to send this instantly on WhatsApp &rarr;
        </a>
      `;
    });
  }

  if (whatsappBookingBtn) {
    whatsappBookingBtn.addEventListener('click', () => {
      if (!validateBookingForm()) return;
      window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    });
  }

  // 5. Dynamic Footer Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});