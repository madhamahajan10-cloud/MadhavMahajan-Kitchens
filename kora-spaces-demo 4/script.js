// Single configuration value for the WhatsApp recipient.
// Leave empty ('') while running this as a fictional demo.
// For a real client, enter digits only with country code (e.g. '919876543210').
const WHATSAPP_NUMBER = '';

function isRealWhatsAppNumber(value) {
  const digits = value.replace(/\D/g, '');
  if (digits.length < 10) return false;
  if (/^0+$/.test(digits) || digits === '919800000000') return false;
  return true;
}

// Mobile navigation toggle
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

function setMobileMenuOpen(open) {
  if (!menuToggle || !mobileNav) return;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  mobileNav.hidden = !open;
}

if (menuToggle && mobileNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenuOpen(!isOpen);
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });
}

// Concept gallery category filter
const tabBtns = document.querySelectorAll('.tab-btn');
const cards = document.querySelectorAll('.project-card');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-pressed', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-pressed', 'true');

    const filter = btn.dataset.filter;
    cards.forEach(card => {
      const shouldShow = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('hidden', !shouldShow);
    });
  });
});

// Inquiry form handler
const quoteForm = document.getElementById('quoteForm');
const formStatus = document.getElementById('formStatus');

function showStatus(heading, detail, isError) {
  if (!formStatus) return;
  formStatus.textContent = '';
  formStatus.classList.toggle('is-error', Boolean(isError));

  const title = document.createElement('strong');
  title.textContent = heading;
  formStatus.appendChild(title);

  if (detail) {
    const body = document.createElement('span');
    body.className = 'form-status-preview';
    body.textContent = detail;
    formStatus.appendChild(body);
  }

  formStatus.hidden = false;
}

if (quoteForm) {
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const location = document.getElementById('location').value.trim();
    const scope = document.getElementById('scope').value;
    const notes = document.getElementById('notes').value.trim();

    if (!name || !phone || !location) {
      showStatus('Please enter your name, phone number, and area/city.', '', true);
      return;
    }

    const lines = [
      'Hi, I would like to request a quote.',
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Area: ${location}`,
      `Scope: ${scope}`
    ];

    if (notes) {
      lines.push(`Notes: ${notes}`);
    }

    const message = lines.join('\n');

    if (!isRealWhatsAppNumber(WHATSAPP_NUMBER)) {
      showStatus(
        'Demo mode: no WhatsApp number is configured, so nothing was sent.',
        `Preview message:\n${message}`,
        false
      );
      return;
    }

    const recipient = WHATSAPP_NUMBER.replace(/\D/g, '');
    const url = `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
    showStatus('Opening WhatsApp with your prepared inquiry...', '', false);
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
