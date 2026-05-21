const revealElements = document.querySelectorAll('.reveal');
const cursorGlow = document.querySelector('.cursor-glow');
const toggleBtn = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const mobileLinks = document.querySelectorAll('.mobile-menu a');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.18 });

revealElements.forEach((el) => observer.observe(el));

window.addEventListener('mousemove', (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

if (toggleBtn && mobileMenu) {
  toggleBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    toggleBtn.classList.toggle('active');
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      mobileMenu.classList.remove('active');
      toggleBtn.classList.remove('active');
    });
  });
}

const typeTarget = document.querySelector('.hero .eyebrow');
if (typeTarget) {
  const fullText = typeTarget.textContent;
  typeTarget.textContent = '';
  let index = 0;

  const typeLoop = () => {
    if (index <= fullText.length) {
      typeTarget.textContent = fullText.slice(0, index);
      index += 1;
      setTimeout(typeLoop, 45);
    }
  };

  setTimeout(typeLoop, 300);
}

const parallaxItems = document.querySelectorAll('.floating-card, .orb-1, .orb-2');
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  parallaxItems.forEach((item, i) => {
    const speed = (i + 1) * 0.04;
    item.style.transform = `translateY(${scrollY * speed}px)`;
  });
}, { passive: true });
