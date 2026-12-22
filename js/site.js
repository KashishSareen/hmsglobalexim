AOS.init({ once: true, offset: 70, duration: 800, easing: 'ease-out-cubic' });

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const header = document.getElementById('site-header');
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

function syncHeaderOffset() {
  if (!header) return;
  const bar = header.querySelector(':scope > div > div');
  const border = parseFloat(getComputedStyle(header).borderBottomWidth) || 0;
  const height = bar
    ? Math.round(bar.getBoundingClientRect().height + border)
    : header.offsetHeight;
  document.body.style.paddingTop = `${height}px`;
}

syncHeaderOffset();
window.addEventListener('resize', syncHeaderOffset);
window.addEventListener('load', syncHeaderOffset);

function closeMobileMenu() {
  if (!mobileMenu || !menuBtn) return;
  mobileMenu.classList.remove('open');
  menuBtn.classList.remove('active');
  menuBtn.setAttribute('aria-expanded', 'false');
  syncHeaderOffset();
}

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    const open = mobileMenu.classList.toggle('open');
    menuBtn.classList.toggle('active', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    syncHeaderOffset();
  });

  document.querySelectorAll('.mobile-link').forEach((el) => el.addEventListener('click', closeMobileMenu));

  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (mobileMenu.classList.contains('open') && Math.abs(y - lastY) > 8) closeMobileMenu();
    lastY = y;
  }, { passive: true });
}

const form = document.querySelector('.whatsappBookingForm');
const mobileInput = document.getElementById('mobile');
if (mobileInput) {
  mobileInput.addEventListener('input', () => {
    mobileInput.value = mobileInput.value.replace(/\D/g, '');
  });
}
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value.trim();
    const text = encodeURIComponent(
      `Inquiry from website\nName: ${name}\nEmail: ${email}\nMobile: ${mobile}\nService: ${service}\nMessage: ${message}`
    );
    window.open(`https://wa.me/918806684842?text=${text}`, '_blank', 'noopener');
    form.reset();
  });

  window.addEventListener('pageshow', () => form.reset());
}
