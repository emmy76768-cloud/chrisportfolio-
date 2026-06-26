const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');

function updateToggleState() {
  const isOpen = nav?.classList.contains('open');
  if (!navToggle) return;
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  navToggle.textContent = isOpen ? 'Close' : 'Menu';
}

navToggle?.addEventListener('click', () => {
  nav?.classList.toggle('open');
  updateToggleState();
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav?.classList.remove('open');
    updateToggleState();
  });
});

// Initialize AOS
if (window.AOS) {
  AOS.init({
    duration: 800,
    easing: 'ease-in-out',
    once: true,
    offset: 100,
    disable: false
  });
}

const counters = document.querySelectorAll('.metric-value');
const metricsSection = document.querySelector('.metrics');
let hasCounted = false;

function animateCounter(element) {
  const target = Number(element.dataset.target ?? 0);
  let current = 0;
  const step = Math.max(1, Math.floor(target / 60));

  function update() {
    current += step;
    if (current >= target) {
      element.textContent = `${target}+`;
      return;
    }
    element.textContent = `${current}+`;
    requestAnimationFrame(update);
  }

  update();
}

if (metricsSection && counters.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasCounted) {
        counters.forEach(animateCounter);
        hasCounted = true;
        observer.disconnect();
      }
    });
  }, { threshold: 0.4 });

  observer.observe(metricsSection);
}

updateToggleState();
