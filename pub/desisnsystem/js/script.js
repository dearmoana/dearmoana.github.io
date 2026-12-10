document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const checkScrolled = () => header.classList.toggle('is-scrolled', window.scrollY > 0);

  // initial state
  checkScrolled();

  window.addEventListener('scroll', checkScrolled);
});