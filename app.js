(function () {
  var S = window.SITE;
  var PAIRS = [["#5b8e7d", "#3d6a5b"], ["#bc4b51", "#8f3238"], ["#f4a249", "#d9822b"], ["#3d6a5b", "#5b8e7d"]];
  var CAT_CLASS = { personal: "c-orange", activities: "c-green", resume: "c-red", academics: "c-deep" };

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }
  function catsOf(it) { return it.cats || [it.cat]; }
  function inCat(it, id) { return catsOf(it).indexOf(id) > -1; }
  function catOf(id) { return S.categories.filter(function (c) { return c.id === id; })[0]; }
  function itemOf(id) { return S.items.filter(function (i) { return i.id === id; })[0]; }

  function placeholder(item, n) {
    var c = PAIRS[(S.items.indexOf(item) + n) % PAIRS.length];
    var svg = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 600 600'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='" + c[0] + "'/><stop offset='1' stop-color='" + c[1] + "'/></linearGradient></defs>" +
      "<rect width='600' height='600' fill='url(#g)'/>" +
      "<circle cx='490' cy='110' r='90' fill='#fff' fill-opacity='.14'/><circle cx='100' cy='510' r='150' fill='#fff' fill-opacity='.1'/>" +
      "<text x='40' y='96' font-family='sans-serif' font-size='52' font-weight='800' fill='#fff' fill-opacity='.9'>Photo " + n + "</text>" +
      "<text x='40' y='548' font-family='sans-serif' font-size='28' font-weight='700' fill='#fff' fill-opacity='.9'>" + esc(item.title) + "</text></svg>";
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  function photo(item, n, alt) {
    var im = new Image();
    im.alt = alt || item.title + " photo " + n;
    im.decoding = "async";
    im.onerror = function () { im.onerror = null; im.src = placeholder(item, n); };
    im.src = "images/" + item.id + "/" + n + "." + S.ext;
    return im;
  }

  function logoEl() {
    var d = document.createElement("div");
    d.className = "logo-cover";
    d.innerHTML = "<svg viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='1.8' stroke-linecap='round' aria-label='Instagram logo' role='img'><rect x='3' y='3' width='18' height='18' rx='5.5'/><circle cx='12' cy='12' r='4.2'/><circle cx='17.4' cy='6.6' r='1.1' fill='#fff' stroke='none'/></svg>";
    return d;
  }

  function h(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function header(withSearch) {
    var top = h("div", "topbar");
    top.innerHTML = '<div class="wrap topbar-in"><span>' + esc(S.tagline) + '</span>' +
      '<span class="topbar-links"><a href="' + S.contact.github + '">GitHub</a>' +
      '<a href="mailto:' + S.contact.email + '">' + esc(S.contact.email) + '</a></span></div>';
    var head = h("header", "head");
    head.innerHTML = '<div class="wrap head-in"><a class="logo" href="index.html"><span class="logo-mark">MY</span><span>' + esc(S.name) + '</span></a>' +
      (withSearch ? '<label class="search" for="q"><input id="q" type="search" placeholder="Search my work" autocomplete="off"><span class="search-btn">Search</span></label>' : '<span class="head-gap"></span>') + '</div>';
    return [top, head];
  }

  function card(item) {
    var cat = catOf(item.cat);
    var a = h("a", "card");
    a.href = "product.html#" + item.id;
    var media = h("div", "media");
    var imgs = [];
    for (var n = 1; n <= item.photos; n++) {
      var im = photo(item, n);
      if (n === 1) im.className = "on";
      im.loading = "lazy";
      media.appendChild(im);
      imgs.push(im);
    }
    if (item.logo) media.appendChild(logoEl());
    if (item.blank) media.appendChild(h("div", "blank-cover", esc(item.blank)));
    var badges = h("div", "badges");
    if (item.soon) badges.appendChild(h("span", "badge c-ink", "Coming soon"));
    catsOf(item).forEach(function (id) { badges.appendChild(h("span", "badge " + CAT_CLASS[id], esc(catOf(id).label))); });
    media.appendChild(badges);
    var dots = h("div", "dots");
    for (var d = 0; d < item.photos; d++) dots.appendChild(h("i", d === 0 ? "on" : ""));
    media.appendChild(dots);

    function show(i) {
      for (var k = 0; k < imgs.length; k++) {
        imgs[k].classList.toggle("on", k === i);
        dots.children[k].classList.toggle("on", k === i);
      }
    }
    media.addEventListener("mousemove", function (e) {
      var r = media.getBoundingClientRect();
      var i = Math.min(imgs.length - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * imgs.length)));
      show(i);
    });
    a.addEventListener("mouseleave", function () { show(0); });

    media.appendChild(h("span", "card-title", esc(item.title)));
    a.setAttribute("aria-label", item.title);
    a.appendChild(media);
    return a;
  }

  function footer() {
    var f = h("footer", "foot");
    f.innerHTML = '<div class="wrap foot-in"><span>' + esc(S.name) + ' - portfolio</span><span><a href="mailto:' + S.contact.email + '">' + esc(S.contact.email) + '</a></span></div>';
    return f;
  }

  /* ---------- home ---------- */
  function home() {
    var root = document.getElementById("app");
    header(true).forEach(function (n) { root.appendChild(n); });
    var main = h("main", "wrap");
    var hero = h("section", "hero");
    hero.innerHTML = '<div><p class="eyebrow">Resume</p><h1>' + esc(S.name) + '</h1><p class="lead">Everything I have made and studied, one shelf at a time. Hover a card to flip through photos, click it to open the full page.</p></div>';
    main.appendChild(hero);

    var tiles = h("section", "tiles");
    tiles.setAttribute("aria-label", "Categories");
    main.appendChild(tiles);
    var bar = h("div", "results-bar");
    var title = h("h2", "", "All items");
    var count = h("span", "count", "");
    bar.appendChild(title); bar.appendChild(count);
    main.appendChild(bar);
    var grid = h("section", "grid");
    main.appendChild(grid);
    var empty = h("p", "empty", "Nothing matches your search.");
    empty.hidden = true;
    main.appendChild(empty);
    root.appendChild(main);
    root.appendChild(footer());

    var state = { cat: "all", q: "" };
    var cards = S.items.map(function (it) { return { it: it, el: card(it) }; });
    cards.forEach(function (c) { grid.appendChild(c.el); });

    var tileBtns = [];
    function mkTile(id, label, note, cls, n) {
      var b = h("button", "tile " + cls);
      b.type = "button";
      b.innerHTML = '<strong>' + esc(label) + '</strong><span>' + esc(note) + '</span><em>' + n + '</em>';
      b.addEventListener("click", function () { state.cat = id; location.hash = id === "all" ? "" : id; apply(); });
      b.dataset.id = id;
      tiles.appendChild(b);
      tileBtns.push(b);
    }
    mkTile("all", "All", "Everything on the shelf", "c-ink", S.items.length);
    S.categories.forEach(function (c) {
      mkTile(c.id, c.label, c.note, CAT_CLASS[c.id], S.items.filter(function (i) { return inCat(i, c.id); }).length);
    });

    function apply() {
      var shown = 0;
      cards.forEach(function (c) {
        var okCat = state.cat === "all" || inCat(c.it, state.cat);
        var hay = (c.it.title + " " + c.it.tag + " " + catsOf(c.it).map(function (x) { return catOf(x).label; }).join(" ")).toLowerCase();
        var ok = okCat && (!state.q || hay.indexOf(state.q) > -1);
        c.el.hidden = !ok;
        if (ok) shown++;
      });
      tileBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.id === state.cat)); });
      var cat = state.cat === "all" ? null : catOf(state.cat);
      title.textContent = cat ? cat.label : "All items";
      count.textContent = shown + (shown === 1 ? " item" : " items");
      empty.hidden = shown !== 0;
    }
    document.getElementById("q").addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); apply(); });
    function fromHash() {
      var id = location.hash.slice(1);
      state.cat = catOf(id) ? id : "all";
      apply();
    }
    window.addEventListener("hashchange", fromHash);
    fromHash();
  }

  /* ---------- product ---------- */
  function product() {
    var root = document.getElementById("app");
    function render() {
      root.innerHTML = "";
      header(false).forEach(function (n) { root.appendChild(n); });
      var id = location.hash.slice(1);
      var item = itemOf(id);
      var main = h("main", "wrap");
      root.appendChild(main);
      if (!item) {
        main.appendChild(h("p", "empty", 'Item not found. <a href="index.html">Back to all items</a>'));
        root.appendChild(footer());
        return;
      }
      document.title = item.title + " - " + S.name;
      var cat = catOf(catsOf(item)[0]);
      main.appendChild(h("nav", "crumbs", '<a href="index.html">Home</a><span>/</span><a href="index.html#' + cat.id + '">' + esc(cat.label) + '</a><span>/</span><b>' + esc(item.title) + '</b>'));

      var wrapEl = h("section", "detail");
      var gal = h("div", "gallery");
      var thumbs = h("div", "thumbs");
      var stage = h("div", "stage");
      var prev = h("button", "nav prev", "&#8249;"); prev.type = "button"; prev.setAttribute("aria-label", "Previous photo");
      var next = h("button", "nav next", "&#8250;"); next.type = "button"; next.setAttribute("aria-label", "Next photo");
      var cur = 0, bigs = [], ths = [];
      for (var n = 1; n <= item.photos; n++) {
        var big = photo(item, n);
        if (item.contain) big.style.objectFit = "contain";
        stage.appendChild(big); bigs.push(big);
        var t = h("button", "thumb"); t.type = "button"; t.setAttribute("aria-label", "Show photo " + n);
        t.appendChild(photo(item, n, ""));
        (function (i) { t.addEventListener("click", function () { go(i); }); })(n - 1);
        thumbs.appendChild(t); ths.push(t);
      }
      var counter = h("span", "counter", "");
      if (item.logo) stage.appendChild(logoEl());
      if (item.blank) stage.appendChild(h("div", "blank-cover", esc(item.blank)));
      if (item.photos > 0) { stage.appendChild(prev); stage.appendChild(next); stage.appendChild(counter); }
      function go(i) {
        if (!item.photos) return;
        cur = (i + item.photos) % item.photos;
        bigs.forEach(function (b, k) { b.classList.toggle("on", k === cur); });
        ths.forEach(function (b, k) { b.classList.toggle("on", k === cur); });
        counter.textContent = (cur + 1) + " / " + item.photos;
      }
      prev.addEventListener("click", function () { go(cur - 1); });
      next.addEventListener("click", function () { go(cur + 1); });
      document.onkeydown = function (e) {
        if (e.key === "ArrowLeft") go(cur - 1);
        if (e.key === "ArrowRight") go(cur + 1);
      };
      if (item.photos > 0) gal.appendChild(thumbs);
      gal.appendChild(stage);
      go(0);

      var info = h("div", "info");
      var facts = (item.facts || []).map(function (f) { return "<div><dt>" + esc(f[0]) + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("");
      var pts = (item.points || []).map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");
      var badgeHtml = (item.soon ? '<span class="badge inline c-ink">Coming soon</span>' : '') +
        catsOf(item).map(function (id) { return '<span class="badge inline ' + CAT_CLASS[id] + '">' + esc(catOf(id).label) + '</span>'; }).join("");
      var teaser = item.soon ? '<div class="teaser"><span>Trailer</span><strong>Coming soon</strong><p>' + esc(item.soon) + '</p></div>' : '';
      var links = (item.links || []).map(function (l) {
        var inner = esc(l.label) + ' <span aria-hidden="true">&#8599;</span>';
        return l.url ? '<a class="link-btn" href="' + l.url + '" target="_blank" rel="noopener">' + inner + '</a>' : '<span class="link-btn" role="link" aria-disabled="true">' + inner + '</span>';
      }).join("");
      var secs = (item.sections || []).map(function (sec) {
        return '<h2>' + esc(sec.h) + '</h2>' + (sec.text ? '<p>' + esc(sec.text) + '</p>' : '') +
          (sec.items ? '<ul>' + sec.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join("") + '</ul>' : '');
      }).join("");
      info.innerHTML =
        '<div class="badge-row">' + badgeHtml + '</div>' +
        '<h1>' + esc(item.title) + '</h1>' + (item.tag ? '<p class="tagline">' + esc(item.tag) + '</p>' : '') +
        teaser +
        (facts ? '<dl class="facts">' + facts + '</dl>' : '') +
        (item.about ? '<h2>About</h2><p>' + esc(item.about) + '</p>' : '') +
        secs +
        (pts ? '<h2>Highlights</h2><ul>' + pts + '</ul>' : '') +
        '<div class="ask"><span>Want to know more about this?</span><a class="contact-btn" href="mailto:' + S.contact.email + '">Contact me</a></div>';
      wrapEl.appendChild(gal);
      if (links) wrapEl.appendChild(h("div", "links links-under", links));
      wrapEl.appendChild(info);
      main.appendChild(wrapEl);

      var more = S.items.filter(function (i) { return i.id !== item.id; });
      more.sort(function (a, b) { return catsOf(b).filter(function (x) { return inCat(item, x); }).length - catsOf(a).filter(function (x) { return inCat(item, x); }).length; });
      main.appendChild(h("h2", "more-h", "More from my shelf"));
      var grid = h("section", "grid");
      more.slice(0, 4).forEach(function (m) { grid.appendChild(card(m)); });
      main.appendChild(grid);
      root.appendChild(footer());
      window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", render);
    render();
  }

  window.addEventListener("DOMContentLoaded", function () {
    document.body.dataset.page === "product" ? product() : home();
  });
})();
