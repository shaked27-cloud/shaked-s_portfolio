// Load the YouTube player only when the visitor clicks play (keeps the page fast).
document.querySelectorAll('.video-poster').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + btn.dataset.videoId + '?autoplay=1&rel=0';
    iframe.title = 'Puss in Boots – The Shrocks (fan animation)';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture';
    iframe.allowFullscreen = true;
    btn.replaceWith(iframe);
  });
});
