const topNav = document.querySelector('.top-nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) { // navbar shows after scrolling 100px
    topNav.classList.add('show');
  } else {
    topNav.classList.remove('show');
  }
});




