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
