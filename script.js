// Toast notification for copied server IPs
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

// Copy IP buttons
document.querySelectorAll('[data-copy-ip]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const ip = btn.getAttribute('data-copy-ip');
    try {
      await navigator.clipboard.writeText(ip);
      showToast(`IP kopiert: ${ip}`);
    } catch {
      showToast(`Server-IP: ${ip}`);
    }
  });
});

// Mobile menu toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navLinks = document.getElementById('nav-links');
if (mobileToggle && navLinks) {
  mobileToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
}

// Server category filter (server.html)
const filterButtons = document.querySelectorAll('[data-filter]');
const serverCards = document.querySelectorAll('[data-category]');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const target = btn.getAttribute('data-filter');

    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    serverCards.forEach((card) => {
      const category = card.getAttribute('data-category');
      if (target === 'all' || category === target) {
        card.style.display = 'block';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// FAQ Accordion (guides.html)
document.querySelectorAll('.faq-question').forEach((btn) => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    if (item) {
      item.classList.toggle('open');
    }
  });
});
