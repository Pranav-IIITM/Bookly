// nav.js
document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelector('.nav-links');
  const indicator = document.querySelector('.nav-indicator');
  const items = document.querySelectorAll('.nav-item');
  const activeItem = document.querySelector('.nav-item[aria-current="page"]');

  if (!navLinks || !indicator || items.length === 0) return;

  // Function to move indicator to a specific item
  function moveIndicatorTo(element) {
    if (!element) {
      indicator.style.opacity = '0';
      return;
    }
    
    // Calculate the left offset relative to the .nav-links container
    const containerRect = navLinks.getBoundingClientRect();
    const elementRect = element.getBoundingClientRect();
    const offsetLeft = elementRect.left - containerRect.left;
    const width = elementRect.width;

    indicator.style.opacity = '1';
    indicator.style.transform = \`translateX(\${offsetLeft}px)\`;
    indicator.style.width = \`\${width}px\`;
  }

  // Initialize indicator on the active item (if any)
  if (activeItem) {
    // Small delay to ensure CSS has loaded and layout is calculated
    setTimeout(() => {
      indicator.style.transition = 'none'; // Snap instantly on load
      moveIndicatorTo(activeItem);
      // Re-enable transitions after snapping
      setTimeout(() => {
        indicator.style.transition = '';
      }, 50);
    }, 100);
  }

  // Add hover listeners to slide indicator
  items.forEach(item => {
    item.addEventListener('mouseenter', () => {
      moveIndicatorTo(item);
    });
  });

  // When mouse leaves the entire nav area, slide back to active item
  navLinks.addEventListener('mouseleave', () => {
    moveIndicatorTo(activeItem);
  });
  
  // Handle window resize to re-calculate positions
  window.addEventListener('resize', () => {
    if (navLinks.matches(':hover')) return; // let hover handle it if currently hovering
    const target = document.querySelector('.nav-item:hover') || activeItem;
    if (target) {
      indicator.style.transition = 'none';
      moveIndicatorTo(target);
      setTimeout(() => {
        indicator.style.transition = '';
      }, 50);
    }
  });
});
