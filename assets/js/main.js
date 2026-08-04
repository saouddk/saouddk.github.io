document.addEventListener('DOMContentLoaded', function() {
  // Find the hamburger menu button
  const hamburger = document.querySelector('.hamburger-menu');
  const navList = document.querySelector('.nav-list');
  
  // Only add the event if the hamburger exists
  if (hamburger) {
    hamburger.addEventListener('click', function() {
      // Toggle active class on the nav list
      if (navList) {
        navList.classList.toggle('active');
        hamburger.classList.toggle('active');
      }
    });
  }
  
  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    const isClickInside = hamburger.contains(event.target) || navList.contains(event.target);
    if (!isClickInside && navList.classList.contains('active')) {
      navList.classList.remove('active');
      hamburger.classList.remove('active');
    }
  });
});

// Registered separately so a failure above cannot stop the tracking below.
document.addEventListener('DOMContentLoaded', function() {
  const forms = document.querySelectorAll(
    '.subscription-container form, .floating-subscribe form, .site-footer .footer-subscribe form'
  );

  forms.forEach(function(form) {
    form.addEventListener('submit', function() {
      if (typeof gtag !== 'function') return;

      let placement = 'inline';
      if (form.closest('.site-footer')) {
        placement = 'footer';
      } else if (form.closest('.floating-subscribe')) {
        placement = 'floating';
      }

      // The form targets a new tab, so this page stays alive long enough to send.
      gtag('event', 'newsletter_subscribe', {
        placement: placement,
        page_location: window.location.pathname
      });
    });
  });
});
