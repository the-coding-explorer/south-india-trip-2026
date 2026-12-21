/* =========================================================================
   South India ’26 — app.js
   Renders the page from window.TRIP (js/itinerary.js) + window.TRIP_PHOTOS
   (js/photos.js). No dependencies, no build step, works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var TRIP = window.TRIP;
  var PHOTOS = window.TRIP_PHOTOS || {};
  if (!TRIP) return;

  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ── Tiny helpers ─────────────────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function cleanCredit(c) { return String(c || "Wikimedia Commons contributor").replace(/^by\s+/i, "").trim(); }
  function scrollBehavior() { return reduceMotion ? "auto" : "smooth"; }

  var ICON = {
    play: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>',
    bed: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18V7m0 7h18v4M3 11h18v3"/><path d="M7 11V9a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 13 9v2"/></svg>',
    fork: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v6.5a2 2 0 0 0 4 0V3M9 3v18M17 3c-1.5 1.5-2 3.5-2 6 0 1.5.7 2.5 1.9 2.5H17V21"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.1 6.3 1.9-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.9L12 2Z"/></svg>'
  };

  /* ── Hero ─────────────────────────────────────────────────────────── */
  function renderHero() {
    var heroPhoto = PHOTOS[TRIP.hero.photo];
    var img = $("#hero-img");
    if (img && heroPhoto) {
      if (!img.getAttribute("src")) img.src = heroPhoto.src;
      img.alt = TRIP.hero.alt || "";
    }
    var lead = $("#hero-lead");
    if (lead) lead.textContent = TRIP.hero.lead;

    var route = $("#hero-route");
    if (route) {
      var stops = TRIP.hero.stops || [];
      route.innerHTML = stops.map(function (s, i) {
        var chip = '<li class="hero-stop">' + esc(s.name) + " <small>" + esc(s.sub) + "</small></li>";
        var arrow = i < stops.length - 1 ? '<li class="hero-arrow" aria-hidden="true">→</li>' : "";
        return chip + arrow;
      }).join("");
    }
  }

  /* ── Countdown ────────────────────────────────────────────────────── */
  function initCountdown() {
    var numEl = $("#countdown-num"), textEl = $("#countdown-text");
    if (!numEl || !textEl) return;
    var start = new Date(TRIP.meta.startISO).getTime();
    var end = new Date(TRIP.meta.endISO || TRIP.meta.startISO).getTime();
    var during = ["Madurai", "Madurai → Rameswaram", "Rameswaram", "Kanyakumari", "Kanyakumari → Poovar", "Poovar & Trivandrum", "Trivandrum"];

    function tick() {
      var now = Date.now();
      if (now < start) {
        var diff = start - now;
        var day = 86400000, hr = 3600000, min = 60000;
        if (diff >= day) {
          var d = Math.ceil(diff / day);
          numEl.textContent = String(d);
          textEl.innerHTML = "<strong>day" + (d === 1 ? "" : "s") + " to go</strong> until Madurai · 23 Dec";
        } else if (diff >= hr) {
          var h = Math.floor(diff / hr);
          numEl.textContent = String(h);
          textEl.innerHTML = "<strong>hour" + (h === 1 ? "" : "s") + " to go</strong> until we fly";
        } else {
          var m = Math.max(1, Math.floor(diff / min));
          numEl.textContent = String(m);
          textEl.innerHTML = "<strong>minute" + (m === 1 ? "" : "s") + " to go</strong> — safe travels!";
        }
      } else if (now < end) {
        var dayNum = Math.max(1, Math.min(7, Math.floor((now - start) / 86400000) + 1));
        numEl.textContent = "Day " + dayNum;
        textEl.innerHTML = "of 7 · " + esc(during[dayNum - 1] || "on the road");
      } else {
        numEl.textContent = "✈";
        textEl.innerHTML = 'Trip complete — <a href="#plan">relive the week</a>';
      }
    }
    tick();
    setInterval(tick, 30000);
  }

  /* ── Header, mobile menu, section highlight ───────────────────────── */
  function initHeader() {
    var header = $("#site-header");
    if (!header) return;

    function onScroll() { header.classList.toggle("scrolled", window.scrollY > 24); }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = $("#menu-toggle"), menu = $("#mobile-menu");
    if (toggle && menu) {
      function setMenu(open) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        header.classList.toggle("menu-open", open);
        menu.hidden = !open;
      }
      toggle.addEventListener("click", function () { setMenu(menu.hidden); });
      menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !menu.hidden) { setMenu(false); toggle.focus(); }
      });
      document.addEventListener("click", function (e) {
        if (!menu.hidden && !header.contains(e.target)) setMenu(false);
      });
      window.addEventListener("resize", function () {
        if (window.innerWidth >= 900 && !menu.hidden) setMenu(false);
      });
    }
  }

  function initSectionSpy() {
    var links = $$(".site-nav a");
    if (!links.length || !("IntersectionObserver" in window)) return;
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var link = byId[en.target.id];
        if (link && en.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("active", a === link); });
        }
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    ["route", "plan", "gallery", "watch", "reading", "know"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* ── Reveal on scroll ─────────────────────────────────────────────── */
  function initReveal() {
    var els = $$("[data-reveal]");
    if (!els.length) return;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ── Route ────────────────────────────────────────────────────────── */
  function renderRoute() {
    var list = $("#route-list");
    if (!list || !TRIP.route) return;
    var stops = TRIP.route.stops || [], legs = TRIP.route.legs || [];
    var html = "";
    stops.forEach(function (s, i) {
      html += '<li class="route-stop" data-tone="' + esc(s.tone || i + 1) + '" data-reveal>' +
        '<div class="route-num" aria-hidden="true">' + (i + 1) + "</div>" +
        '<div class="route-body">' +
          '<p class="route-meta"><span>Stop ' + (i + 1) + '</span><span class="nights">' + esc(s.nights) + "</span></p>" +
          '<h3 class="route-name">' + esc(s.name) + ' <span class="route-native">' + esc(s.native) + "</span></h3>" +
          '<p class="route-desc">' + esc(s.desc) + "</p>" +
          '<p class="route-stay"><span class="stay-label">Stay</span> <strong>' + esc(s.stay) + "</strong></p>" +
        "</div></li>";
      if (legs[i]) {
        html += '<li class="route-leg" data-reveal>' +
          '<div class="route-leg-rail"><span aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v15m0 0-5-5m5 5 5-5"/></svg>' +
          "</span></div>" +
          '<div class="route-leg-info"><div class="route-leg-chips">' +
            legs[i].chips.map(function (c, ci) { return '<span class="leg-chip' + (ci ? " is-soft" : "") + '">' + esc(c) + "</span>"; }).join("") +
          "</div><p>" + esc(legs[i].text) + "</p></div></li>";
      }
    });
    list.innerHTML = html;
  }

  /* ── Day tabs + stacked day panels ────────────────────────────────── */
  function dayHTML(d) {
    var timeline = (d.timeline || []).map(function (it) {
      var tag = it.tag ? '<div class="tl-tags"><span class="tag tag-' + esc(it.tag.kind) + '">' + esc(it.tag.label) + "</span></div>" : "";
      return '<li class="tl-item">' +
        '<span class="tl-time">' + esc(it.time) + "</span>" +
        '<div class="tl-body"><h4 class="tl-title">' + esc(it.title) + "</h4>" +
        '<p class="tl-desc">' + esc(it.desc) + "</p>" + tag + "</div></li>";
    }).join("");

    var stay = d.hotel
      ? '<div class="side-card stay-card"><p class="side-label">' + ICON.bed + ' Where we stay</p>' +
        '<p class="stay-name">' + esc(d.hotel.name) + "</p>" +
        '<p class="stay-note">' + esc(d.hotel.note) + "</p>" +
        (d.hotel.map ? '<a class="stay-link" href="' + esc(d.hotel.map) + '" target="_blank" rel="noopener">Open in Google Maps ↗</a>' : "") +
        "</div>"
      : "";
    var food = d.food && d.food.length
      ? '<div class="side-card"><p class="side-label">' + ICON.fork + ' What to eat</p><ul class="food-list">' +
        d.food.map(function (f) {
          return '<li class="food-item"><span class="food-name">' + esc(f.name) + '</span><span class="food-note">' + esc(f.note) + "</span></li>";
        }).join("") + "</ul></div>"
      : "";
    var tip = d.tip
      ? '<div class="side-card"><p class="side-label">' + ICON.spark + ' Good to know today</p><p class="day-tip">' + esc(d.tip) + "</p></div>"
      : "";

    var total = TRIP.days.length;
    var foot = '<div class="day-foot">' +
      '<button type="button" class="day-nav-btn" data-goto="' + (d.num - 1) + '"' + (d.num === 1 ? " disabled" : "") + ">← " + (d.num > 1 ? "Day " + (d.num - 1) : "Start") + "</button>" +
      '<span class="day-count">Day ' + d.num + " of " + total + "</span>" +
      '<button type="button" class="day-nav-btn" data-goto="' + (d.num + 1) + '"' + (d.num === total ? " disabled" : "") + ">" + (d.num < total ? "Day " + (d.num + 1) : "End") + " →</button>" +
      "</div>";

    var kicker = (d.kicker || []).map(function (k) { return esc(k); }).concat([esc(d.dateLong)]).join('<span class="dot" aria-hidden="true"></span>');

    return '<article class="day-panel" id="' + esc(d.id) + '" aria-labelledby="' + esc(d.id) + '-title">' +
      '<header class="day-head">' +
        '<p class="day-kicker">' + kicker + "</p>" +
        '<h3 class="day-title" id="' + esc(d.id) + '-title">' + esc(d.title) + "</h3>" +
        '<p class="day-stayline">' + esc(d.stayline) + "</p>" +
        '<p class="day-summary">' + esc(d.summary) + "</p>" +
      "</header>" +
      '<div class="day-layout">' +
        '<ol class="timeline" aria-label="Day ' + d.num + ' — hour by hour">' + timeline + "</ol>" +
        '<aside class="day-aside" aria-label="Day ' + d.num + ' — stay, food and tips">' + stay + food + tip + "</aside>" +
      "</div>" + foot + "</article>";
  }

  function initDays() {
    var tabsEl = $("#day-tabs"), panelsEl = $("#day-panels"), tabsSticky = $("#tabs-sticky"), header = $("#site-header");
    if (!tabsEl || !panelsEl) return;
    var days = TRIP.days || [];
    if (!days.length) return;

    tabsEl.innerHTML = days.map(function (d) {
      return '<a class="day-tab" href="#' + esc(d.id) + '" data-day="' + d.num + '" aria-label="Day ' + d.num + " — " + esc(d.dateLong) + '">' +
        '<span class="day-tab-num">Day ' + d.num + '</span><span class="day-tab-date">' + esc(d.tabDate) + "</span></a>";
    }).join("");
    panelsEl.innerHTML = days.map(dayHTML).join("");

    var tabLinks = $$(".day-tab", tabsEl);
    var panels = days.map(function (d) { return document.getElementById(d.id); });
    var activeNum = 0;

    function offsetFor() {
      return (header ? header.offsetHeight : 0) + (tabsSticky ? tabsSticky.offsetHeight : 0);
    }

    function setActive(num, opts) {
      opts = opts || {};
      if (num === activeNum && !opts.force) return;
      activeNum = num;
      tabLinks.forEach(function (a, i) {
        if (i === num - 1) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      if (opts.scrollTab === false) return;
      if (tabsEl.scrollWidth > tabsEl.clientWidth + 2) {
        var t = tabLinks[num - 1];
        if (!t) return;
        var tr = t.getBoundingClientRect(), cr = tabsEl.getBoundingClientRect();
        var left = tabsEl.scrollLeft + (tr.left - cr.left) - (tabsEl.clientWidth - tr.width) / 2;
        left = Math.max(0, Math.min(left, tabsEl.scrollWidth - tabsEl.clientWidth));
        if (reduceMotion) tabsEl.scrollLeft = left;
        else if (tabsEl.scrollTo) tabsEl.scrollTo({ left: left, behavior: "smooth" });
        else tabsEl.scrollLeft = left;
      }
    }

    function scrollToDay(num, opts) {
      opts = opts || {};
      var panel = panels[num - 1];
      if (!panel) return;
      var top = panel.getBoundingClientRect().top + window.pageYOffset - offsetFor() - 4;
      window.scrollTo({ top: Math.max(0, top), behavior: scrollBehavior() });
      setActive(num, { force: true });
      if (opts.updateHash !== false && history.replaceState) {
        history.replaceState(null, "", "#" + days[num - 1].id);
      }
    }

    tabLinks.forEach(function (a, i) {
      a.addEventListener("click", function (e) { e.preventDefault(); scrollToDay(i + 1); });
    });

    panelsEl.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-goto]") : null;
      if (!btn || btn.disabled) return;
      var n = Number(btn.getAttribute("data-goto"));
      if (n >= 1 && n <= days.length) scrollToDay(n);
    });

    function spy() {
      var line = offsetFor() + 26;
      var current = 0;
      for (var i = 0; i < panels.length; i++) {
        if (panels[i].getBoundingClientRect().top <= line) current = i + 1; else break;
      }
      if (!current) {
        var planEl = document.getElementById("plan");
        current = (planEl && planEl.getBoundingClientRect().top < window.innerHeight * 0.6) ? 1 : (activeNum || 1);
      }
      setActive(current);
    }

    var ticking = false;
    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; spy(); });
    }, { passive: true });
    window.addEventListener("resize", function () { setActive(activeNum, { force: true, scrollTab: false }); spy(); });

    setActive(1, { force: true, scrollTab: false });
    spy();

    // Deep link like …/#day-5
    var hash = (window.location.hash || "").replace(/^#/, "");
    var startIdx = -1;
    days.forEach(function (d, i) { if (d.id === hash) startIdx = i; });
    if (startIdx >= 0) {
      window.setTimeout(function () { scrollToDay(startIdx + 1, { updateHash: false }); }, 80);
    }
  }

  /* ── Gallery + lightbox ───────────────────────────────────────────── */
  function initGallery() {
    var grid = $("#gallery-grid"), filterRow = $("#gallery-filters");
    if (!grid || !TRIP.gallery) return;
    var filters = TRIP.gallery.filters || ["All"];
    var items = [];
    (TRIP.gallery.photos || []).forEach(function (p) {
      var ph = PHOTOS[p.key];
      if (!ph) return;
      items.push({
        key: p.key, place: p.place, title: p.title, alt: p.alt || p.title,
        src: ph.src, remote: ph.remote || "", page: ph.page, credit: cleanCredit(ph.credit), license: ph.license || "", wide: !!ph.wide
      });
    });
    if (!items.length) {
      grid.innerHTML = '<p class="gallery-empty">Photos are on their way — add them in js/photos.js.</p>';
      return;
    }

    grid.innerHTML = items.map(function (it, i) {
      return '<button type="button" class="gallery-tile' + (it.wide ? " is-wide" : "") + '" data-place="' + esc(it.place) + '" data-index="' + i + '" aria-label="Enlarge photo: ' + esc(it.title) + '">' +
        '<img src="' + esc(it.src) + '" data-remote="' + esc(it.remote) + '" data-step="0" alt="' + esc(it.alt) + '" loading="lazy" decoding="async">' +
        '<span class="gallery-cap">' + esc(it.title) + "</span></button>";
    }).join("");

    // Missing local file? Fall back to the Wikimedia original (and once more to the canonical host if needed).
    function retryRemote(img) {
      if (!img || img.tagName !== "IMG") return;
      var remote = img.getAttribute("data-remote");
      if (!remote) return;
      var step = Number(img.getAttribute("data-step") || 0);
      if (step === 0) {
        img.setAttribute("data-step", "1");
        img.src = remote;
      } else if (step === 1 && remote.indexOf("thumb.wikimedia.org") > -1) {
        img.setAttribute("data-step", "2");
        img.src = remote.replace("thumb.wikimedia.org", "upload.wikimedia.org");
      }
    }
    grid.addEventListener("error", function (e) { retryRemote(e.target); }, true);

    if (filterRow) {
      filterRow.innerHTML = filters.map(function (f, i) {
        return '<button type="button" class="gallery-chip" data-filter="' + esc(f) + '" aria-pressed="' + (i === 0) + '">' + esc(f) + "</button>";
      }).join("");
    }

    var tiles = $$(".gallery-tile", grid);
    var visible = tiles.map(function (_, i) { return i; });

    if (filterRow) {
      filterRow.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest(".gallery-chip") : null;
        if (!btn) return;
        var f = btn.getAttribute("data-filter");
        $$(".gallery-chip", filterRow).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        tiles.forEach(function (tile) {
          tile.hidden = !(f === filters[0] || tile.getAttribute("data-place") === f);
        });
        visible = $$(".gallery-tile:not([hidden])", grid).map(function (t) { return Number(t.getAttribute("data-index")); });
      });
    }

    /* Lightbox */
    var lb = $("#lightbox"), lbImg = $("#lightbox-img"), lbTitle = $("#lightbox-title"),
        lbMeta = $("#lightbox-meta"), lbLink = $("#lightbox-link"), lbClose = $(".lightbox-close", lb || document);
    if (!lb || !lbImg) return;
    var lbPos = 0, lastFocus = null;

    function openAt(pos, opener) {
      if (!visible.length) return;
      lbPos = ((pos % visible.length) + visible.length) % visible.length;
      var it = items[visible[lbPos]];
      lbImg.setAttribute("data-step", "0");
      lbImg.setAttribute("data-remote", it.remote || "");
      lbImg.src = it.src;
      lbImg.alt = it.alt;
      lbTitle.textContent = it.title;
      lbMeta.textContent = "Photo: " + it.credit + " · " + it.license + " · Wikimedia Commons";
      if (it.page) { lbLink.href = it.page; lbLink.hidden = false; } else { lbLink.hidden = true; }
      if (lb.hidden) {
        lastFocus = opener || document.activeElement;
        lb.hidden = false;
        document.body.classList.add("no-scroll");
        if (lbClose) lbClose.focus({ preventScroll: true });
      }
    }

    function close() {
      if (lb.hidden) return;
      lb.hidden = true;
      document.body.classList.remove("no-scroll");
      lbImg.removeAttribute("src");
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }

    grid.addEventListener("click", function (e) {
      var tile = e.target.closest ? e.target.closest(".gallery-tile") : null;
      if (!tile || tile.hidden) return;
      var idx = Number(tile.getAttribute("data-index"));
      var pos = visible.indexOf(idx);
      openAt(pos < 0 ? 0 : pos, tile);
    });
    var prevBtn = $("#lightbox-prev"), nextBtn = $("#lightbox-next");
    lbImg.addEventListener("error", function () { retryRemote(lbImg); });
    if (prevBtn) prevBtn.addEventListener("click", function () { openAt(lbPos - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { openAt(lbPos + 1); });
    $$("[data-close]", lb).forEach(function (b) { b.addEventListener("click", close); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); openAt(lbPos - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); openAt(lbPos + 1); }
      else if (e.key === "Tab") {
        var f = $$("button, a[href]", lb).filter(function (el) { return !el.hidden && el.getClientRects().length; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && (document.activeElement === first || !lb.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    // swipe left/right on touch screens
    var tx = null, ty = null;
    lb.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      var t = e.touches[0];
      if (t.target.closest && t.target.closest("button, a")) return;
      tx = t.clientX; ty = t.clientY;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (tx === null) return;
      var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty;
      tx = ty = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) openAt(lbPos + (dx < 0 ? 1 : -1));
    }, { passive: true });
  }

  /* ── Videos (click-to-play facades) ───────────────────────────────── */
  function initVideos() {
    var grid = $("#video-grid");
    if (!grid) return;
    var videos = TRIP.videos || [];
    grid.innerHTML = videos.map(function (v) {
      var chip = [v.place, v.category].filter(Boolean).join(" · ");
      var meta = [v.channel, v.lang].filter(Boolean).join(" · ");
      return '<article class="video-card">' +
        '<div class="video-stage">' +
          '<button type="button" class="video-facade" data-video="' + esc(v.id) + '" aria-label="Play video: ' + esc(v.title) + " (" + esc(v.duration) + ') — loads the YouTube player">' +
            '<img class="video-thumb" data-yt="' + esc(v.id) + '" data-step="0" src="assets/videos/' + esc(v.id) + '.jpg" alt="" loading="lazy" decoding="async">' +
            '<span class="video-chip">' + esc(chip) + "</span>" +
            '<span class="video-play">' + ICON.play + "</span>" +
            '<span class="video-dur">' + esc(v.duration) + "</span>" +
          "</button>" +
        "</div>" +
        '<div class="video-body">' +
          '<h3 class="video-title">' + esc(v.title) + "</h3>" +
          '<p class="video-meta">' + esc(meta) + "</p>" +
          (v.blurb ? '<p class="video-meta">' + esc(v.blurb) + "</p>" : "") +
          '<a class="video-link" href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener">Watch on YouTube ↗</a>' +
        "</div></article>";
    }).join("");

    // Poster is bundled in assets/videos/<id>.jpg; if it's missing (e.g. a newly added video),
    // try YouTube's own thumbnails in descending quality.
    grid.addEventListener("error", function (e) {
      var img = e.target;
      if (!img || img.tagName !== "IMG" || !img.getAttribute("data-yt")) return;
      var id = img.getAttribute("data-yt");
      if (!/^[A-Za-z0-9_-]{6,20}$/.test(id)) return;
      var seq = ["https://i.ytimg.com/vi/" + id + "/hq720.jpg", "https://i.ytimg.com/vi/" + id + "/maxresdefault.jpg", "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg"];
      var step = Number(img.getAttribute("data-step") || 0);
      if (step < seq.length) {
        img.setAttribute("data-step", String(step + 1));
        img.src = seq[step];
      }
    }, true);

    grid.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".video-facade") : null;
      if (!btn) return;
      var id = btn.getAttribute("data-video");
      var stage = btn.parentNode;
      var v = null;
      videos.forEach(function (x) { if (x.id === id) v = x; });
      if (!/^[A-Za-z0-9_-]{6,20}$/.test(id || "")) return;
      var frame = document.createElement("iframe");
      frame.className = "video-frame";
      frame.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0&modestbranding=1";
      frame.title = v ? v.title : "YouTube video";
      frame.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share");
      frame.setAttribute("allowfullscreen", "");
      frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      stage.removeChild(btn);
      stage.appendChild(frame);
      frame.focus();
    });
  }

  /* ── Reading ──────────────────────────────────────────────────────── */
  function initReading() {
    var grid = $("#reading-grid");
    if (!grid) return;
    grid.innerHTML = (TRIP.reading || []).map(function (r) {
      var links = (r.links || []).map(function (l) {
        return '<li><a class="reading-link" href="' + esc(l.url) + '" target="_blank" rel="noopener">' +
          '<span class="rl-body"><span class="rl-title">' + esc(l.title) + "</span>" +
          '<span class="rl-meta"><span class="rl-kind">' + esc(l.kind || "Link") + "</span> · " + esc(l.source || "") + "</span></span>" +
          '<span class="rl-arrow" aria-hidden="true">↗</span></a></li>';
      }).join("");
      var blogs = (r.blogs || []).map(function (b) {
        return '<li><a class="reading-link" href="' + esc(b.url) + '" target="_blank" rel="noopener">' +
          '<span class="rl-body"><span class="rl-title">' + esc(b.title) + "</span>" +
          '<span class="rl-meta"><span class="rl-kind">Blog</span> · ' + esc(b.source || "Personal blog") + "</span></span>" +
          '<span class="rl-arrow" aria-hidden="true">↗</span></a></li>';
      }).join("");
      var slot = blogs || '<li class="reading-slot"><span class="rl-body"><span class="rl-title">Blogs &amp; personal trip notes</span>' +
        '<span class="rl-meta">We’ll add our favourite reads here soon.</span></span></li>';
      return '<article class="reading-card" data-reveal>' +
        '<div class="reading-head"><h3>' + esc(r.place) + '</h3><span class="reading-native">' + esc(r.native || "") + "</span></div>" +
        '<p class="reading-intro">' + esc(r.intro) + "</p>" +
        '<ul class="reading-list">' + links + slot + "</ul></article>";
    }).join("");
  }

  /* ── Good to know ─────────────────────────────────────────────────── */
  function initKnow() {
    var grid = $("#know-grid");
    if (!grid) return;
    grid.innerHTML = (TRIP.know || []).map(function (k) {
      return '<article class="know-card" data-reveal><span class="know-icon" aria-hidden="true">' + esc(k.icon) + "</span>" +
        "<div><h3>" + esc(k.title) + "</h3><p>" + k.html + "</p></div></article>";
    }).join("");
  }

  /* ── Go ───────────────────────────────────────────────────────────── */
  function init() {
    renderHero();
    renderRoute();
    initVideos();
    initReading();
    initKnow();
    var note = $("#plan-note");
    if (note) note.textContent = TRIP.planNote || "";
    initHeader();
    initSectionSpy();
    initCountdown();
    initGallery();
    initDays();
    initReveal();   // last: picks up data-reveal elements created above
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
