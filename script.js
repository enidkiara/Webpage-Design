  const header = document.getElementById('main-header');

  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) { // scroll down 100px
      header.classList.add('show'); // show nav
    } else {
      header.classList.remove('show'); // hide nav at top
    }

    lastScroll = currentScroll;
  });

