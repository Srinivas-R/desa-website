// Mobile navigation toggle
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');

  // toggle nav on click
  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });

  // close nav when clicking outside (on small screens)
  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove('active');
    }
  });
});