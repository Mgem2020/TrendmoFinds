/* Trendmo Finds site script */
(function () {
  // mobile nav
  var t = document.getElementById('navToggle'), n = document.getElementById('mainNav');
  if (t && n) t.addEventListener('click', function () { n.classList.toggle('open'); });

  // affiliate: add the Amazon Associates tag to Amazon search links (set it in js/affiliate-config.js)
  var cfg = window.TM_AFFILIATE || {};
  if (cfg.amazonTag) {
    document.querySelectorAll('a[data-amazon-search]').forEach(function (a) {
      try {
        var u = new URL(a.href);
        u.searchParams.set('tag', cfg.amazonTag);
        a.href = u.toString();
      } catch (e) {}
    });
  }

  // site search over the page index in js/search-index.js
  var input = document.getElementById('siteSearch'), box = document.getElementById('searchResults');
  if (input && box && window.TM_INDEX) {
    input.addEventListener('input', function () {
      var q = this.value.toLowerCase().trim();
      if (q.length < 2) { box.style.display = 'none'; return; }
      var words = q.split(/\s+/);
      var hits = window.TM_INDEX.filter(function (p) {
        var s = (p.t + ' ' + p.d).toLowerCase();
        return words.every(function (w) { return s.indexOf(w) > -1; });
      }).slice(0, 6);
      box.innerHTML = hits.length ? hits.map(function (p) {
        return '<a href="' + p.u + '">' + p.t + '<small>' + p.k + '</small></a>';
      }).join('') : '<a href="#">No results</a>';
      box.style.display = 'block';
    });
    document.addEventListener('click', function (e) { if (!e.target.closest('.search-box')) box.style.display = 'none'; });
  }

  // hero search (homepage) mirrors the header search
  var hi = document.getElementById('heroSearch'), hb = document.getElementById('heroResults');
  if (hi && hb && window.TM_INDEX) {
    function heroRun() {
      var q = hi.value.toLowerCase().trim();
      if (q.length < 2) { hb.style.display = 'none'; return; }
      var words = q.split(/\s+/);
      var hits = window.TM_INDEX.filter(function (p) {
        var s = (p.t + ' ' + p.d).toLowerCase();
        return words.every(function (w) { return s.indexOf(w) > -1; });
      }).slice(0, 6);
      hb.innerHTML = hits.length ? hits.map(function (p) {
        return '<a href="' + p.u + '">' + p.t + '<small>' + p.k + '</small></a>';
      }).join('') : '<a href="#">No results for that search</a>';
      hb.style.display = 'block';
    }
    hi.addEventListener('input', heroRun);
    hi.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); heroRun(); }
    });
    var hbtn = document.getElementById('heroSearchBtn');
    if (hbtn) hbtn.addEventListener('click', heroRun);
    document.addEventListener('click', function (e) { if (!e.target.closest('.hero2-search')) hb.style.display = 'none'; });
  }

  // product images: if Mo drops a matching file into /products-images/, show it instead of the icon.
  // IMG_VER is a cache buster for browsers that stored a 404 for a photo before it existed (that
  // happened once: a long max-age on /products-images/* also cached the misses). A new query string
  // forces a fresh request, so the photo appears without asking anyone to clear their cache.
  // Bump IMG_VER whenever product images are added or replaced.
  var IMG_VER = '?v=20261209';
  document.querySelectorAll('.picon[data-img]').forEach(function (el) {
    var base = el.getAttribute('data-img').replace(/\.webp$/, '');
    var exts = ['.webp', '.jpg', '.jpeg', '.png'];
    var i = 0;
    (function tryNext() {
      if (i >= exts.length) return;
      var img = new Image();
      img.onload = function () {
        el.innerHTML = '';
        img.alt = el.getAttribute('data-alt') || '';
        img.width = 150; img.height = 150; img.loading = 'lazy';
        el.appendChild(img);
      };
      img.onerror = function () { i++; tryNext(); };
      img.src = base + exts[i] + IMG_VER;
    })();
  });
})();
