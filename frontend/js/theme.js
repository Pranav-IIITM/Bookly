// theme.js
function applyTheme(theme) {
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
}

// Initial check to prevent FOUC (Flash of unstyled content)
const savedTheme = localStorage.getItem('bookly-theme') || 'dark'; // Default to dark liquid glass
applyTheme(savedTheme);

// When DOM loads, attach the click handler
document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('theme-toggle');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.hasAttribute('data-theme');
      const newTheme = isDark ? 'light' : 'dark';
      applyTheme(newTheme);
      localStorage.setItem('bookly-theme', newTheme);
    });
  }
});

// --- Background Interactive Effects ---

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mouse Follower Orb
  const orb = document.createElement('div');
  orb.className = 'cursor-glow';
  document.body.appendChild(orb);

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let orbX = mouseX;
  let orbY = mouseY;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth follow using requestAnimationFrame
  function animateOrb() {
    // Easing function for smooth follow
    orbX += (mouseX - orbX) * 0.1;
    orbY += (mouseY - orbY) * 0.1;
    orb.style.transform = `translate(${orbX}px, ${orbY}px)`;
    requestAnimationFrame(animateOrb);
  }
  animateOrb();

  // 2. Click Ripple Effect
  window.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = `${e.clientX}px`;
    ripple.style.top = `${e.clientY}px`;
    document.body.appendChild(ripple);
    
    // Remove after animation completes
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });
});
