// Splash screen: closes on click, on Enter/Escape, or by itself after a few seconds.
(function () {
  var splash = document.getElementById('splash');
  if (!splash || !document.documentElement.classList.contains('splash-on')) return;

  var closed = false;
  function close() {
    if (closed) return;
    closed = true;
    try { sessionStorage.setItem('splashSeen', '1'); } catch (e) {}
    splash.classList.add('out');
    setTimeout(function () { document.documentElement.classList.remove('splash-on'); }, 650);
  }

  splash.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === 'Escape') close(); });
  document.getElementById('splash-enter').focus({ preventScroll: true });
  setTimeout(close, 4500);
})();
