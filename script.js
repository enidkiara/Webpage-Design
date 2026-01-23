const topNav = document.querySelector('.top-nav');
const heroHeight = document.querySelector('.hero-banner').offsetHeight;

window.addEventListener('scroll', () => {
  if (window.scrollY > heroHeight) {
    topNav.classList.add('show');
  } else {
    topNav.classList.remove('show');
  }
});


