// Horizontal gallery: reveal panels on scroll, counter, arrow buttons, wheel -> sideways.
(function () {
  var gallery = document.getElementById('gallery');
  if (!gallery) return;
  var panels = Array.prototype.slice.call(gallery.querySelectorAll('.panel'));
  var counter = document.getElementById('counter');
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');
  var track = gallery.querySelector('.track-shapes');
  var total = panels.length;

  // Random shapes across the whole scrolling width
  function buildShapes() {
    track.innerHTML = '';
    track.style.width = gallery.scrollWidth + 'px';
    track.setAttribute('data-avoid', 'band');
    if (window.fillShapes) window.fillShapes(track, total * 3);
  }
  buildShapes();

  // Reveal each panel as it slides into view
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { root: gallery, threshold: 0.2 });
    panels.forEach(function (p) { io.observe(p); });
  } else {
    panels.forEach(function (p) { p.classList.add('in'); });
  }
  panels[0].classList.add('in');

  function current() {
    var mid = gallery.scrollLeft + gallery.clientWidth / 2, best = 0, dist = Infinity;
    panels.forEach(function (p, i) {
      var d = Math.abs(p.offsetLeft + p.offsetWidth / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
    return best;
  }
  function update() {
    var i = current();
    counter.textContent = ('0' + (i + 1)).slice(-2) + ' / ' + ('0' + total).slice(-2);
    prev.disabled = gallery.scrollLeft <= 4;
    next.disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 4;
  }
  function go(i) {
    i = Math.max(0, Math.min(total - 1, i));
    var p = panels[i];
    gallery.scrollTo({ left: p.offsetLeft - (gallery.clientWidth - p.offsetWidth) / 2, behavior: 'smooth' });
  }
  prev.addEventListener('click', function () { go(current() - 1); });
  next.addEventListener('click', function () { go(current() + 1); });

  var ticking = false;
  gallery.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { update(); ticking = false; });
  });
  update();

  // Mouse wheel scrolls sideways (only while the gallery can still move that way)
  gallery.addEventListener('wheel', function (e) {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    var max = gallery.scrollWidth - gallery.clientWidth;
    if ((e.deltaY > 0 && gallery.scrollLeft >= max - 1) || (e.deltaY < 0 && gallery.scrollLeft <= 0)) return;
    e.preventDefault();
    gallery.scrollBy({ left: e.deltaY * 1.2, behavior: 'auto' });
  }, { passive: false });

  window.addEventListener('resize', function () { buildShapes(); update(); });
})();
