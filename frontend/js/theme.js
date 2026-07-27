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
