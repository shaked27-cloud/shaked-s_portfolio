// Scatters random geometric shapes (half circles, quarter circles, drops...) in the site's palette.
// Any element with data-shapes="N" gets N random shapes.
(function () {
  var COLORS = ['#df623e', '#edbb45', '#edbb45', '#df623e', '#0d0d0d'];
  var SOFT = ['#df623e', '#edbb45', '#edbb45'];   // page background: no black, so text stays easy to read
  var TYPES = ['semi', 'quarter', 'drop', 'circle', 'leaf'];
  function r(a, b) { return a + Math.random() * (b - a); }
  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

  function make(type, s, soft) {
    var d = document.createElement('div');
    d.className = 'shape';
    var w = s, h = s, br = '0';
    if (type === 'semi')    { h = s / 2; br = s + 'px ' + s + 'px 0 0'; }
    if (type === 'quarter') { br = s + 'px 0 0 0'; }
    if (type === 'drop')    { br = s / 2 + 'px ' + s / 2 + 'px ' + s / 2 + 'px 0'; }
    if (type === 'circle')  { br = '50%'; }
    if (type === 'leaf')    { br = s + 'px 0 ' + s + 'px 0'; }
    d.style.width = w + 'px';
    d.style.height = h + 'px';
    d.style.borderRadius = br;
    d.style.background = pick(soft ? SOFT : COLORS);
    d.style.transform = 'rotate(' + (Math.floor(Math.random() * 4) * 90) + 'deg)';
    return d;
  }

  function fill(box, n) {
    var small = window.innerWidth < 700;
    var soft = !box.closest('#splash');
    var mode = box.getAttribute('data-avoid');     // null | '' (middle) | 'sides' | 'band'
    if (mode === 'sides' && small) mode = null;     // too narrow on phones; shapes are softened instead
    for (var i = 0; i < n; i++) {
      var s = Math.round(r(small ? 50 : 70, small ? 120 : 190));
      var d = make(pick(TYPES), s, soft);
      var x, y, tries = 0;
      do {
        x = r(-3, 97); y = r(-3, 97); tries++;
      } while (mode !== null && tries < 40 && (
        (mode === ''      && x > 4  && x < 78 && y > 24 && y < 66) ||
        (mode === 'sides' && x > 14 && x < 76) ||
        (mode === 'band'  && y > 18 && y < 80)));
      d.style.left = x + '%';
      d.style.top = y + '%';
      box.appendChild(d);
    }
  }
  window.fillShapes = fill;
  document.querySelectorAll('[data-shapes]').forEach(function (box) {
    fill(box, parseInt(box.getAttribute('data-shapes'), 10) || 12);
  });
})();
