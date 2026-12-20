// Click-to-load video: swap the poster for the real player only when asked, so a
// page of embeds does not load a YouTube player per video up front.
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.video-facade').forEach(function(facade) {
    const link = facade.querySelector('.video-facade-link');
    if (!link) return;

    link.addEventListener('click', function(event) {
      event.preventDefault();

      const iframe = document.createElement('iframe');
      iframe.className = 'resp-iframe';
      iframe.src = 'https://www.youtube-nocookie.com/embed/' +
        encodeURIComponent(facade.dataset.youtubeId) +
        '?autoplay=1&start=' + (parseInt(facade.dataset.youtubeStart, 10) || 0);
      iframe.title = link.getAttribute('aria-label') || 'Video';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;

      facade.replaceChildren(iframe);
    });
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
