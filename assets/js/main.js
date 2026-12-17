(function () {
  var root = document.documentElement;

  // ---- Dark mode toggle ----
  var themeBtn = document.getElementById('theme-toggle');
  function isDark() {
    if (root.dataset.theme) return root.dataset.theme === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  function syncIcon() {
    if (!themeBtn) return;
    themeBtn.querySelector('i').className = isDark() ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = isDark() ? 'light' : 'dark';
      root.dataset.theme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      syncIcon();
    });
    syncIcon();
  }

  // ---- Mobile menu ----
  var burger = document.getElementById('nav-burger');
  var links = document.getElementById('nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', open);
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- News: show all ----
  var newsBtn = document.getElementById('news-toggle');
  var newsList = document.getElementById('news-list');
  if (newsBtn && newsList) {
    newsBtn.addEventListener('click', function () {
      var open = newsList.classList.toggle('is-open');
      newsBtn.setAttribute('aria-expanded', open);
      newsBtn.firstChild.nodeValue = open ? 'Show less ' : 'Show all news ';
    });
  }

  // ---- Click a publication figure to enlarge ----
  var box = document.createElement('dialog');
  box.className = 'lightbox';
  var boxImg = document.createElement('img');
  box.appendChild(boxImg);
  document.body.appendChild(box);
  box.addEventListener('click', function () { box.close(); });
  document.querySelectorAll('.pub-media img').forEach(function (img) {
    img.addEventListener('click', function () {
      if (!box.showModal) return;
      boxImg.src = img.src;
      boxImg.alt = img.alt;
      box.showModal();
    });
  });

  // ---- Highlight current section in nav ----
  var navLinks = links ? links.querySelectorAll('a') : [];
  var sections = Array.prototype.map.call(navLinks, function (a) {
    return document.getElementById(a.hash.slice(1));
  });
  if ('IntersectionObserver' in window && sections.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var i = sections.indexOf(entry.target);
        navLinks.forEach(function (a, j) { a.classList.toggle('is-active', i === j); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { if (s) io.observe(s); });
  }
})();
