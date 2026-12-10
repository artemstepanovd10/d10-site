/* D10 Design — site scripts (no libraries). */
(function () {
  'use strict';

  // Width of the vertical scrollbar, so the layout scales exactly like the Tilda version
  var setSbw = function () { document.documentElement.style.setProperty('--sbw', (window.innerWidth - document.documentElement.clientWidth) + 'px'); };
  setSbw(); window.addEventListener('resize', setSbw);

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var em = function (px) { return (px / 10) + 'em'; };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  /* ---------------- Project cards ---------------- */
  function cardHTML(p) {
    var layers = p.layers.map(function (l, i) {
      var alt = l.role === 'base' ? esc(p.title + (p.publisher ? ' — ' + p.publisher : '')) : '';
      return '<img class="pcard__layer pcard__layer--' + l.role + '" src="' + l.src + '" alt="' + alt + '"' +
        ' loading="lazy" decoding="async" style="left:' + em(l.x) + ';top:' + em(l.y) + ';width:' + em(l.w) + ';height:' + em(l.h) + '">';
    }).join('');
    var attrs = ' class="pcard" data-slug="' + p.slug + '"';
    if (!p.link) return '<div' + attrs + '>' + layers + '</div>';
    if (p.link.indexOf('#popup-') === 0) {
      return '<button type="button"' + attrs + ' data-details="' + p.link.slice(7) + '" aria-label="' + esc(p.title) + ': project details">' + layers + '</button>';
    }
    return '<a' + attrs + ' href="' + esc(p.link) + '" target="_blank" rel="noopener" aria-label="' + esc(p.title) + '">' + layers + '</a>';
  }

  var projects = window.PROJECTS || [];

  // Portfolio grid + filters
  var grid = $('[data-portfolio]');
  if (grid) {
    var tabs = { tab1: 'all', tab2: 'graphic', tab3: 'kickstarter', tab4: 'video', tab5: 'website' };
    var render = function (tag) {
      grid.innerHTML = projects.filter(function (p) { return tag === 'all' || p.tags.indexOf(tag) !== -1; }).map(cardHTML).join('');
      $$('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.filter === tag)); });
    };
    $$('[data-filter]').forEach(function (b) {
      b.addEventListener('click', function () {
        render(b.dataset.filter);
        var hash = Object.keys(tabs).filter(function (k) { return tabs[k] === b.dataset.filter; })[0];
        history.replaceState(null, '', hash === 'tab1' ? location.pathname : '#' + hash);
      });
    });
    render(tabs[location.hash.slice(1)] || 'all');
  }

  /* ---------------- Modals ---------------- */
  function openModal(dlg) {
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    document.documentElement.style.overflow = 'hidden';
  }
  function closeModal(dlg) {
    if (typeof dlg.close === 'function') dlg.close(); else dlg.removeAttribute('open');
  }
  $$('dialog.modal').forEach(function (dlg) {
    dlg.addEventListener('close', function () { document.documentElement.style.overflow = ''; });
    dlg.addEventListener('click', function (e) {
      // click on the dimmed area (outside the white panel) closes the window
      if (e.target === dlg || e.target.classList.contains('modal__wrap') || e.target.closest('.modal__close')) closeModal(dlg);
    });
  });

  // "Project details"
  var details = $('#details-modal');
  var detailsGrid = details && $('.details__grid', details);
  function openDetails(slug) {
    var tiles = (window.PROJECT_DETAILS || {})[slug];
    if (!tiles || !details) return;
    var narrow = window.matchMedia('(max-width: 767px)').matches;
    var regular = tiles.filter(function (t) { return !t.wide; }).length;
    detailsGrid.innerHTML = tiles.map(function (t) {
      var img = narrow && t.imgNarrow ? t.imgNarrow : t.img;
      var cls = 'tile' + (t.wide ? ' tile--wide' : regular === 2 ? ' tile--half' : '');
      var icon = t.icon === 'amazon' ? 'assets/img/icons/amazon.png' : 'assets/img/icons/' + t.icon + '.svg';
      return '<a class="' + cls + '" href="' + esc(t.href) + '" target="_blank" rel="noopener" style="background-image:url(\'' + img + '\')">' +
        '<span class="tile__label"><img src="' + icon + '" alt="">' + esc(t.label) + '</span></a>';
    }).join('');
    openModal(details);
  }
  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-details]');
    if (card) { e.preventDefault(); openDetails(card.dataset.details); return; }
    var opener = e.target.closest('[data-open]');
    if (opener) { e.preventDefault(); openModal(document.getElementById(opener.dataset.open)); }
  });

  /* ---------------- Carousels: Kickstarter pages and videos ---------------- */
  var PLAY_ICON = '<svg viewBox="0 0 68 48" aria-hidden="true"><path d="M66.5 7.7c-.8-2.9-3-5.2-5.9-6C55.3.3 34 .3 34 .3S12.7.3 7.4 1.7c-2.9.8-5.1 3.1-5.9 6C.1 13 .1 24 .1 24s0 11 1.4 16.3c.8 2.9 3 5.2 5.9 6C12.7 47.7 34 47.7 34 47.7s21.3 0 26.6-1.4c2.9-.8 5.1-3.1 5.9-6C67.9 35 67.9 24 67.9 24s0-11-1.4-16.3z" fill="#f00"/><path d="M45 24 27 14v20" fill="#fff"/></svg>';

  // Video slide: poster with a play button; the player loads only after a click
  function showPoster(slide) {
    slide.classList.remove('is-playing');
    slide.innerHTML = '<img class="vslide__poster" src="' + slide.dataset.poster + '" alt="" loading="lazy">' +
      '<button class="vslide__play" type="button" aria-label="Play: ' + esc(slide.dataset.title) + '">' + PLAY_ICON + '</button>';
  }
  function play(slide) {
    slide.classList.add('is-playing');
    slide.innerHTML = slide.dataset.youtube
      ? '<iframe src="https://www.youtube.com/embed/' + slide.dataset.youtube + '?autoplay=1&rel=0" title="' + esc(slide.dataset.title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'
      : '<video src="' + slide.dataset.mp4 + '" poster="' + slide.dataset.poster + '" controls autoplay playsinline></video>';
  }

  $$('[data-carousel]').forEach(function (root) {
    var vp = $('[data-carousel-viewport]', root);
    var track = vp.querySelector('ul');
    var loop = root.hasAttribute('data-carousel-loop');   // endless, current item centred (videos)
    var dotsBox = $('[data-carousel-dots]', root);
    var originals = Array.prototype.slice.call(track.children);
    var n = originals.length;
    var CLONES = loop ? Math.min(2, n) : 0;

    // Endless mode: copies of the last items before the first one and of the first items after the last one
    if (loop) {
      originals.slice(-CLONES).reverse().forEach(function (li) { var c = li.cloneNode(true); c.dataset.clone = '1'; c.setAttribute('aria-hidden', 'true'); track.insertBefore(c, track.firstChild); });
      originals.slice(0, CLONES).forEach(function (li) { var c = li.cloneNode(true); c.dataset.clone = '1'; c.setAttribute('aria-hidden', 'true'); track.appendChild(c); });
    }
    var items = Array.prototype.slice.call(track.children);
    items.forEach(function (li, k) {
      li.dataset.real = String(loop ? ((k - CLONES) % n + n) % n : k);
      if (li.classList.contains('vslide')) showPoster(li);
    });

    var stepW = function () {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return items[0].offsetWidth + gap;
    };
    var perView = function () { return loop ? 1 : Math.max(1, Math.round((vp.clientWidth - 24) / stepW())); };
    var pages = function () { return loop ? n : Math.max(1, n - perView() + 1); };
    var domIndex = function () { return Math.max(0, Math.min(items.length - 1, Math.round(vp.scrollLeft / stepW()))); };
    var current = function () { return loop ? Number(items[domIndex()].dataset.real) : Math.min(pages() - 1, domIndex()); };
    var scrollToDom = function (i, instant) { vp.scrollTo({ left: i * stepW(), behavior: instant ? 'instant' : 'smooth' }); };
    var goTo = function (i) {
      if (loop) { scrollToDom(domIndex() + (i - current())); return; }
      var p = pages(); scrollToDom((i + p) % p);   // wrap around at the ends
    };
    var step = function (d) { if (loop) scrollToDom(domIndex() + d); else goTo(current() + d); };

    var renderDots = function () {
      if (!dotsBox) return;
      var p = pages();
      if (dotsBox.children.length !== p) {
        dotsBox.innerHTML = '';
        for (var i = 0; i < p; i++) {
          var b = document.createElement('button');
          b.type = 'button'; b.setAttribute('aria-label', 'Go to ' + (i + 1));
          b.addEventListener('click', goTo.bind(null, i));
          dotsBox.appendChild(b);
        }
      }
      dotsBox.hidden = p < 2;
    };

    var last = -1;
    var update = function () {
      var i = current(), di = domIndex();
      if (dotsBox) Array.prototype.forEach.call(dotsBox.children, function (b, k) { b.setAttribute('aria-current', String(k === i)); });
      if (loop) items.forEach(function (li, k) { li.classList.toggle('is-active', k === di); });
      if (i !== last) {
        // stop a video that is no longer in the middle
        items.forEach(function (li, k) { if (k !== di && li.classList.contains('is-playing')) showPoster(li); });
        last = i;
      }
      var single = pages() < 2;
      $$('[data-carousel-prev], [data-carousel-next]', root).forEach(function (b) { b.hidden = single; });
    };
    // when the scroll stops on a copy, jump to the real item without animation
    var settle = function () {
      if (!loop) return;
      var di = domIndex();
      if (di < CLONES) scrollToDom(di + n, true);
      else if (di >= CLONES + n) scrollToDom(di - n, true);
    };

    $$('[data-carousel-prev]', root).forEach(function (b) { b.addEventListener('click', function () { step(-1); }); });
    $$('[data-carousel-next]', root).forEach(function (b) { b.addEventListener('click', function () { step(1); }); });
    items.forEach(function (li, k) {
      li.addEventListener('click', function (e) {
        if (loop && k !== domIndex()) { e.preventDefault(); scrollToDom(k); return; }   // a side video: bring it to the middle
        if (li.classList.contains('vslide') && e.target.closest('.vslide__play')) play(li);
      });
    });

    var ticking = false, settleTimer;
    vp.addEventListener('scroll', function () {
      clearTimeout(settleTimer); settleTimer = setTimeout(settle, 140);
      if (ticking) return; ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', function () { renderDots(); scrollToDom(loop ? CLONES + current() : current(), true); update(); });
    if (loop) scrollToDom(CLONES, true);
    renderDots(); update();
  });

  /* ---------------- Reveal on scroll ---------------- */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();
