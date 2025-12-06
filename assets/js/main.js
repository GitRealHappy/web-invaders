// Web Invaders - Main Script
// Handles the mobile navigation toggle

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      // Toggle the 'active' class on the nav list
      navLinks.classList.toggle('active');
    });
  }
});

