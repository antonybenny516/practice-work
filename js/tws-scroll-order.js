/*! TWS — The Web Studio · Scroll order fix
 * The homepage combines pinned sections from several template pages.
 * GSAP measures pinned sections in the order the template's scripts create them,
 * not in page order, so a pin lower on the page can be measured before the pins
 * above it have added their scroll space. This re-sorts every ScrollTrigger into
 * page (DOM) order and refreshes once, after the page and fonts have loaded.
 */
(function () {
  'use strict';

  function reorder() {
    if (!window.ScrollTrigger) return;
    var all = ScrollTrigger.getAll();
    if (!all.length) return;

    var items = all.map(function (st, i) {
      var el = st.trigger || st.pin || null;
      if (typeof el === 'string') el = document.querySelector(el);
      return { st: st, el: el, i: i };
    });

    items.sort(function (a, b) {
      if (!a.el && !b.el) return a.i - b.i;
      if (!a.el) return -1;
      if (!b.el) return 1;
      if (a.el === b.el) return a.i - b.i;
      var pos = a.el.compareDocumentPosition(b.el);
      if (pos & Node.DOCUMENT_POSITION_FOLLOWING) return -1;
      if (pos & Node.DOCUMENT_POSITION_PRECEDING) return 1;
      return a.i - b.i;
    });

    // higher refreshPriority refreshes first, so the top of the page wins
    var n = items.length;
    items.forEach(function (item, idx) { item.st.vars.refreshPriority = n - idx; });
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }

  function schedule() {
    requestAnimationFrame(function () { requestAnimationFrame(reorder); });
  }

  window.addEventListener('load', function () {
    schedule();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  });
  window.addEventListener('themechange', schedule);
})();
