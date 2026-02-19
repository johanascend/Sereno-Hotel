// js/script.js

document.addEventListener('DOMContentLoaded', function() {
  // ----- DOM Elements -----
  const header = document.getElementById('main-header');
  const menuBtn = document.getElementById('menu-btn');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');
  const mobileMenu = document.getElementById('mobile-menu');
  const modal = document.getElementById('booking-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeModalBtn = document.getElementById('close-modal');
  const bookBtns = document.querySelectorAll('.book-btn'); // all book buttons

  // Set current year in footer
  document.getElementById('current-year').textContent = new Date().getFullYear();

  // Set min dates for arrival/departure inputs
  const today = new Date().toISOString().split('T')[0];
  const arrivalInput = document.getElementById('arrival-date');
  const departureInput = document.getElementById('departure-date');
  if (arrivalInput) arrivalInput.min = today;
  if (departureInput) departureInput.min = today;

  // ----- State -----
  let isMenuOpen = false;
  let isScrolled = false;

  // ----- Functions -----
  function updateHeaderBackground() {
    if (isMenuOpen || isScrolled) {
      header.classList.add('bg-brand-dark');
    } else {
      header.classList.remove('bg-brand-dark');
    }
  }

  function toggleMenu(open) {
    isMenuOpen = open;
    if (isMenuOpen) {
      mobileMenu.classList.remove('hidden');
      menuIcon.classList.add('hidden');
      closeIcon.classList.remove('hidden');
    } else {
      mobileMenu.classList.add('hidden');
      menuIcon.classList.remove('hidden');
      closeIcon.classList.add('hidden');
    }
    updateHeaderBackground();
  }

  function openModal() {
    modal.classList.remove('hidden');
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  // ----- Event Listeners -----
  // Scroll effect
  window.addEventListener('scroll', function() {
    isScrolled = window.scrollY > 10;
    updateHeaderBackground();
  });

  // Mobile menu toggle
  menuBtn.addEventListener('click', function() {
    toggleMenu(!isMenuOpen);
  });

  // Close mobile menu when clicking a link (optional)
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function() {
      toggleMenu(false);
    });
  });

  // Book buttons: open modal
  bookBtns.forEach(btn => {
    btn.addEventListener('click', openModal);
  });

  // Close modal via backdrop or close button
  backdrop.addEventListener('click', closeModal);
  closeModalBtn.addEventListener('click', closeModal);

  // Close modal on Escape key
  window.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Optional: close mobile menu on window resize if > lg breakpoint
  window.addEventListener('resize', function() {
    if (window.innerWidth >= 1024 && isMenuOpen) {
      toggleMenu(false);
    }
  });
});