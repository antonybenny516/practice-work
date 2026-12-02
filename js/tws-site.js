/*! TWS — The Web Studio · Performance helpers
 * 1. Background videos (data-tws-lazy-video) only download when they come near the screen.
 * 2. The menu showreel (data-tws-menu-video) only downloads when the menu is opened.
 */
(function () {
  'use strict';

  function load(video) {
    if (video.dataset.twsLoaded) return;
    video.dataset.twsLoaded = '1';
    video.querySelectorAll('source[data-src]').forEach(function (s) {
      s.src = s.getAttribute('data-src');
      s.removeAttribute('data-src');
    });
    video.load();
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  function init() {
    var lazy = [].slice.call(document.querySelectorAll('video[data-tws-lazy-video]'));
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { load(e.target); io.unobserve(e.target); }
        });
      }, { rootMargin: '300px 0px' });
      lazy.forEach(function (v) { io.observe(v); });
    } else {
      lazy.forEach(load);
    }

    var menuVideo = document.querySelector('video[data-tws-menu-video]');
    var toggle = document.querySelector('[data-menu-toggle]');
    if (menuVideo && toggle) {
      toggle.addEventListener('click', function () { load(menuVideo); }, { once: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
