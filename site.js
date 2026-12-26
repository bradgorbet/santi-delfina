(function () {
  var data = window.ACCOMPLISHMENTS;
  var CATS = [
    { key: "awards", label: "Awards" },
    { key: "sports", label: "Sports" },
    { key: "school", label: "School" },
    { key: "art", label: "Art" },
    { key: "music", label: "Music" },
    { key: "milestones", label: "Milestones" },
    { key: "projects", label: "Projects" }
  ];
  var KIDS = ["santi", "delfina"];
  var MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  var page = document.body.getAttribute("data-page");

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmtWhen(v) {
    if (!v) return "";
    var m = /^(\d{4})-(\d{2})$/.exec(v);
    return m ? MONTHS[+m[2] - 1] + " " + m[1] : v;
  }
  function entriesFor(kid, cat) {
    return data[kid].entries.filter(function (e) { return e.cat === cat; })
      .sort(function (a, b) { return (b.when || "").localeCompare(a.when || ""); });
  }
  function countLabel(n) { return n === 1 ? "1 accomplishment" : n + " accomplishments"; }

  function album() { var f = window.FAMILY; return f && f.gallery && f.gallery.length ? f : null; }

  function chaptersOf(items) {
    var chapters = [];
    items.forEach(function (g, i) {
      if (g.chapter || !chapters.length) chapters.push({ label: g.chapter || "", lead: g.lead || "", items: [] });
      chapters[chapters.length - 1].items.push(i);
    });
    return chapters.map(function (c) {
      return (c.lead ? '<h2 class="lead">' + esc(c.lead) + '</h2>' : '') + '<section class="chapter"><h3>' + esc(c.label) + '</h3><div class="rows" data-items="' + c.items.join(",") + '"></div></section>';
    }).join("");
  }

  function renderFamily() {
    var fam = album();
    if (!fam) return '<div class="wrap">' + nav() + '</div>';
    return '<div class="album">' + nav() + '<header class="album-head"><h1>' + esc(fam.galleryTitle) + '</h1></header>' +
      '<main class="gallery">' + chaptersOf(fam.gallery) + '</main>' + viewer() + '</div>';
  }

  function nav() {
    return '<nav class="sitenav" aria-label="Site"><a class="home" href="/"' + (page === "home" ? ' aria-current="page"' : '') + '>Gorbejar</a>' +
      KIDS.map(function (k) {
        return '<a href="/' + k + '/"' + (page === k ? ' aria-current="page"' : '') + '>' + esc(data[k].name) + '</a>';
      }).join("") + '<a href="/clarisa/">Clarisa</a><a href="/analia/">Analia</a>' + (album() ? '<a href="/family/"' + (page === "family" ? ' aria-current="page"' : '') + '>Family</a>' : '') + '</nav>';
  }

  function renderHome() {
    var fam = window.FAMILY || { name: "Gorbejar", parents: [] };
    var everyone = fam.parents.concat(KIDS.map(function (k) { return data[k].name; }));
    var names = everyone.length > 1 ? everyone.slice(0, -1).join(", ") + " & " + everyone[everyone.length - 1] : everyone.join("");
    var h = '<div class="wrap">' + nav();
    h += '<header class="family">';
    h += '<div class="family-text"><p class="eyebrow">Our family</p><h1>The ' + esc(fam.name) + 's</h1>' +
      '<p class="family-names">' + esc(names) + '</p>' +
      (fam.about ? '<p class="lede">' + esc(fam.about) + '</p>' : '<p class="lede">A place for grandparents, family and friends to keep up with what we\'ve been up to.</p>') +
      '</div>';
    if (fam.photo) h += '<figure class="family-photo"><img src="' + esc(fam.photo) + '" alt="' + esc(fam.photoAlt || "") + '" width="480" height="360"></figure>';
    h += '</header>';
    if (album()) h += '<p class="album-link"><a href="/family/">See our family photos through the&nbsp;years&nbsp;→</a></p>';
    h += '<h2 class="section-title">Meet the kids</h2>';
    h += '<div class="kids">' + KIDS.map(function (k) {
      var kid = data[k];
      return '<a class="kidcard ' + k + '" href="/' + k + '/"><span class="name">' + esc(kid.name) + '</span>' +
        (kid.about ? '<p class="about">' + esc(kid.about) + '</p>' : '') +
        (kid.entries.length ? '<span class="meta">' + countLabel(kid.entries.length) + '</span>' : '') +
        '<span class="go">See ' + esc(kid.name) + '\'s page →</span></a>';
    }).join("") + '</div>';
    h += '<p class="album-link after"><a href="/santi/album/">Santi\'s soccer photos through the years →</a></p>';
    h += '<p class="album-link after"><a href="/clarisa/">Clarisa\'s life in science →</a></p>';
    h += '<p class="album-link after"><a href="/analia/">Analia, a surgeon in Punta Cana →</a></p>';
    h += '</div>';
    return h;
  }

  function shot(g, i) {
    var ratio = g.w / g.h;
    return '<button type="button" class="shot" data-i="' + i + '" style="--r:' + ratio.toFixed(4) + '" aria-label="' + (g.video ? "Play video: " : "Open photo: ") + esc(g.alt) + '">' +
      '<img src="' + esc(g.video ? g.poster : g.src) + '" alt="" width="' + g.w + '" height="' + g.h + '" loading="lazy" decoding="async">' +
      (g.video ? '<span class="play" aria-hidden="true"></span>' : '') +
      '<span class="cap">' + esc(g.caption) + '</span></button>';
  }

  // Full-bleed page: big name with a cut-out photo, then the gallery in chapters.
  function renderHero(k) {
    var kid = data[k], hero = kid.hero;
    return '<div class="feature" data-kid="' + k + '">' + nav() +
      '<header class="hero">' + (hero.letters ? '<h1 aria-label="' + esc(kid.name) + '">' + kid.name.split("").map(function (c) { return '<span aria-hidden="true">' + esc(c) + '</span>'; }).join("") + '</h1>' : '<h1>' + esc(kid.name) + '</h1>') +
      '<img class="cutout" src="' + esc(hero.src) + '" width="' + hero.w + '" height="' + hero.h + '" alt="' + esc(hero.alt) + '" fetchpriority="high"></header>' +
      '<main class="gallery"><h2 class="lead">' + esc(kid.galleryTitle) + '</h2>' + chaptersOf(kid.gallery) + '</main>' + viewer() + '</div>';
  }

  // Break photos into full rows, choosing the breaks that keep row heights most even.
  function layoutRows(items) {
    document.querySelectorAll(".rows").forEach(function (el) {
      var ids = el.getAttribute("data-items").split(",").map(Number), W = el.clientWidth, target = W < 560 ? 230 : W < 1000 ? 300 : 400;
      var best = [{ cost: 0 }];
      for (var end = 1; end <= ids.length; end++) {
        best[end] = { cost: Infinity };
        for (var start = end - 1; start >= 0; start--) {
          var sum = ids.slice(start, end).reduce(function (s, i) { return s + items[i].w / items[i].h; }, 0);
          var off = Math.log(W / sum / target), cost = best[start].cost + off * off;
          if (cost < best[end].cost) best[end] = { cost: cost, from: start };
        }
      }
      var rows = [];
      for (var e = ids.length; e > 0; e = best[e].from) rows.unshift(ids.slice(best[e].from, e));
      var key = rows.map(function (r) { return r.length; }).join();
      if (el.getAttribute("data-key") === key) return;
      el.setAttribute("data-key", key);
      el.innerHTML = rows.map(function (r) { return '<div class="row">' + r.map(function (i) { return shot(items[i], i); }).join("") + '</div>'; }).join("");
    });
  }

  function renderKid(k) {
    var kid = data[k];
    if (kid.hero && kid.gallery) return renderHero(k);
    var h = '<div class="wrap kid" data-kid="' + k + '">' + nav();
    h += '<div class="intro"><h1 style="font-size:clamp(40px,8vw,64px);color:var(--accent)">' + esc(kid.name) + '</h1>';
    if (kid.about) h += '<p class="about">' + esc(kid.about) + '</p>';
    if (kid.entries.length) h += '<p class="tally">' + countLabel(kid.entries.length) + '</p>';
    h += '</div>';

    var shown = CATS.filter(function (c) { return entriesFor(k, c.key).length; });
    var gallery = kid.gallery || [];
    if (!shown.length && !gallery.length) {
      h += '<div class="coming">' + esc(kid.name) + '\'s accomplishments are on their way. Check back soon.</div>';
    } else if (shown.length) {
      h += '<div class="shelves">' + shown.map(function (c) {
        var list = entriesFor(k, c.key);
        return '<div class="shelf"><h2 class="shelf-title">' + c.label + ' <span class="count">' + list.length + '</span></h2>' +
          '<div class="cards">' + list.map(function (e) {
            return '<article class="card">' + (e.when ? '<span class="when">' + esc(fmtWhen(e.when)) + '</span>' : '') +
              '<h3>' + esc(e.title) + '</h3>' + (e.details ? '<p>' + esc(e.details) + '</p>' : '') + '</article>';
          }).join("") + '</div></div>';
      }).join("") + '</div>';
    }
    if (gallery.length) h += renderGallery(kid, gallery);
    h += '</div>';
    return h;
  }

  function renderGallery(kid, items) {
    return '<section class="gallery-section"><h2 class="section-title">' + esc(kid.galleryTitle || "Photos") + '</h2><div class="gallery">' +
      items.map(shot).join("") + '</div></section>' + viewer();
  }

  function viewer() {
    return '<dialog class="viewer" aria-label="Photo viewer"><div class="stage"></div><p class="viewer-cap" aria-live="polite"></p>' +
      '<div class="viewer-nav"><button type="button" class="small" data-go="-1">Previous</button><button type="button" class="small" data-go="1">Next</button><button type="button" class="small" data-close>Close</button></div></dialog>';
  }

  function wireGallery(items) {
    var box = document.querySelector(".viewer");
    if (!box) return;
    var stage = box.querySelector(".stage"), cap = box.querySelector(".viewer-cap"), at = 0;
    function show(i) {
      at = (i + items.length) % items.length;
      var g = items[at];
      stage.innerHTML = g.video
        ? '<video src="' + esc(g.video) + '" poster="' + esc(g.poster) + '" controls autoplay muted playsinline aria-label="' + esc(g.alt) + '"></video>'
        : '<img src="' + esc(g.src) + '" alt="' + esc(g.alt) + '">';
      cap.textContent = g.caption;
    }
    document.querySelector(".gallery").addEventListener("click", function (e) {
      var b = e.target.closest(".shot");
      if (b) { show(+b.getAttribute("data-i")); box.showModal(); }
    });
    box.addEventListener("click", function (e) {
      var go = e.target.getAttribute("data-go");
      if (go) show(at + +go);
      else if (e.target === box || e.target.hasAttribute("data-close")) box.close();
    });
    box.addEventListener("keydown", function (e) {
      if (e.target.tagName === "VIDEO") return;
      if (e.key === "ArrowLeft") show(at - 1);
      if (e.key === "ArrowRight") show(at + 1);
    });
    box.addEventListener("close", function () { stage.innerHTML = ""; });
  }

  document.getElementById("app").innerHTML = KIDS.indexOf(page) >= 0 ? renderKid(page) : page === "family" ? renderFamily() : renderHome();
  var source = page === "family" ? album() : data[page];
  if (source && source.gallery) {
    var pics = source.gallery;
    if (document.querySelector(".rows")) {
      layoutRows(pics);
      window.addEventListener("resize", function () { layoutRows(pics); });
    }
    wireGallery(pics);
  }
})();
