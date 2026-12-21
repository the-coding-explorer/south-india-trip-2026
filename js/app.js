/* =========================================================================
   South India ’26 — app.js
   App-style shell: hash-routed screens (Home · Plan · Day · Places · Watch · Info),
   bottom tabs on phones/tablets, side rail on desktop, Add to Home Screen sheet.
   Everything is rendered from window.TRIP (js/itinerary.js) + window.TRIP_PHOTOS
   (js/photos.js). No dependencies, no build step, works from file://.
   ========================================================================= */
(function () {
  "use strict";

  var TRIP = window.TRIP;
  var PHOTOS = window.TRIP_PHOTOS || {};
  if (!TRIP) return;

  var days = TRIP.days || [];
  var reduceMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var scrollBehavior = function () { return reduceMotion ? "auto" : "smooth"; };

  /* ── Tiny helpers ─────────────────────────────────────────────────── */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function cleanCredit(c) { return String(c || "Wikimedia Commons contributor").replace(/^by\s+/i, "").trim(); }
  function plural(n, word) { return n + " " + word + (n === 1 ? "" : "s"); }
  function trapFocus(container, e) {
    var f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return !el.closest("[hidden]") && el.getClientRects().length > 0; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || !container.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  var ICON = {
    bed: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 18V7m0 7h18v4M3 11h18v3"/><path d="M7 11V9a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 13 9v2"/></svg>',
    fork: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3v6.5a2 2 0 0 0 4 0V3M9 3v18M17 3c-1.5 1.5-2 3.5-2 6 0 1.5.7 2.5 1.9 2.5H17V21"/></svg>',
    spark: '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 2l2.2 6.1 6.3 1.9-6.3 2.2L12 18.5l-2.2-6.3L3.5 10l6.3-1.9L12 2Z"/></svg>',
    play: '<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>',
    car: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 16.5V12l1.7-4.3A1.5 1.5 0 0 1 8.1 6.7h7.8a1.5 1.5 0 0 1 1.4.96L19 12v4.5"/><path d="M3.5 12h17v4.5h-17z"/><circle cx="7.3" cy="16.5" r="1.5"/><circle cx="16.7" cy="16.5" r="1.5"/></svg>'
  };

  /* ── Dates & tones ────────────────────────────────────────────────── */
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var monthShort = MONTHS[Math.max(0, Math.min(11, Number(String(TRIP.meta.startISO || "2026-12-23").slice(5, 7)) - 1))] || "Dec";

  function dateParts(d) {
    // tabDate looks like "Wed 23" → { wd: "Wed", num: "23" }
    var m = /^([A-Za-z]+)\.?\s+(\d{1,2})$/.exec(String(d.tabDate || "").trim());
    if (m) return { wd: m[1], num: m[2].padStart(2, "0") };
    var n = String(d.num || 1).padStart(2, "0");
    return { wd: "Day", num: n };
  }
  function dayTone(d) {
    // The tone follows where the day ends: 1 Madurai · 2 Rameswaram · 3 Kanyakumari · 4 Poovar / Trivandrum
    var k = (d.kicker && d.kicker[0]) || "";
    var target = k.indexOf("→") > -1 ? k.split("→").pop() : k;
    if (/Trivandrum|Poovar/i.test(target)) return 4;
    if (/Kanyakumari/i.test(target)) return 3;
    if (/Rameswaram/i.test(target)) return 2;
    return 1;
  }
  function dayLabel(d) { return dateParts(d).wd + " " + dateParts(d).num + " " + monthShort; }

  /* ── Shared UI state ──────────────────────────────────────────────── */
  var ui = {
    closeLightbox: null,
    closeSheet: null,
    stopVideos: null,
    lightboxOpen: function () { var lb = $("#lightbox"); return !!(lb && !lb.hidden); },
    sheetOpen: function () { var sh = $("#install-sheet"); return !!(sh && !sh.hidden); }
  };
  function syncBodyLock() {
    document.body.classList.toggle("no-scroll", ui.lightboxOpen() || ui.sheetOpen());
  }

  /* ── HOME ─────────────────────────────────────────────────────────── */
  function renderHome() {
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

    var rail = $("#stops-rail");
    if (rail && TRIP.route) {
      rail.innerHTML = (TRIP.route.stops || []).map(function (s, i) {
        return '<li class="stop-card tone-' + esc(s.tone || i + 1) + '">' +
          '<div class="stop-top">' +
            '<div class="stop-top-row"><span class="stop-index">Stop ' + (i + 1) + '</span><span class="stop-nights">' + esc(s.nights) + "</span></div>" +
            '<h3 class="stop-name">' + esc(s.name) + "</h3>" +
            '<p class="stop-native">' + esc(s.native) + "</p>" +
          "</div>" +
          '<div class="stop-body">' +
            '<p class="stop-stay"><span>Stay</span><strong>' + esc(s.stay) + "</strong></p>" +
            '<p class="stop-desc">' + esc(s.desc) + "</p>" +
          "</div></li>";
      }).join("");
    }

    var legs = $("#legs");
    if (legs && TRIP.route) {
      var rs = TRIP.route.stops || [];
      legs.innerHTML = (TRIP.route.legs || []).map(function (leg, i) {
        var from = rs[i] ? rs[i].name : "", to = rs[i + 1] ? rs[i + 1].name : "";
        return '<li class="leg-row">' +
          '<span class="leg-ico" aria-hidden="true">' + ICON.car + "</span>" +
          '<div class="leg-body">' +
            '<p class="leg-route">' + esc(from) + ' <span class="leg-arrow" aria-hidden="true">→</span><span class="sr-only">to</span> ' + esc(to) + "</p>" +
            '<div class="leg-chips">' + (leg.chips || []).map(function (c, ci) {
              return '<span class="leg-chip' + (ci ? " is-soft" : "") + '">' + esc(c) + "</span>";
            }).join("") + "</div>" +
            '<p class="leg-text">' + esc(leg.text) + "</p>" +
          "</div></li>";
      }).join("");
    }
  }

  /* ── PLAN list ────────────────────────────────────────────────────── */
  function renderPlan() {
    var list = $("#day-list");
    if (list) {
      list.innerHTML = days.map(function (d) {
        var dp = dateParts(d), tone = dayTone(d), items = (d.timeline || []).length;
        return '<li><a class="day-card tone-' + tone + '" href="#' + esc(d.id) + '">' +
          '<span class="day-date" aria-hidden="true"><span class="day-date-wd">' + esc(dp.wd) + '</span><span class="day-date-num">' + esc(dp.num) + '</span><span class="day-date-mon">' + esc(monthShort) + "</span></span>" +
          '<span class="day-card-body">' +
            '<span class="sr-only">' + esc(d.dateLong) + ". </span>" +
            '<span class="day-card-route">' + esc((d.kicker && d.kicker[0]) || "") + "</span>" +
            '<span class="day-card-title">' + esc(d.title) + "</span>" +
            '<span class="day-card-summary">' + esc(d.summary) + "</span>" +
            '<span class="day-card-meta"><span class="meta-pill">' + esc(plural(items, "stop")) + '</span><span class="meta-stay">' + esc(d.stayline) + "</span></span>" +
          "</span>" +
          '<span class="day-card-go" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5.5 6.5 6.5L9 18.5"/></svg></span>' +
        "</a></li>";
      }).join("");
    }
    var note = $("#plan-note");
    if (note) note.textContent = TRIP.planNote || "";
  }

  /* ── DAY detail screens ───────────────────────────────────────────── */
  function asideHTML(d) {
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
      ? '<div class="side-card tip-card"><p class="side-label">' + ICON.spark + ' Good to know today</p><p class="day-tip">' + esc(d.tip) + "</p></div>"
      : "";
    return stay + food + tip;
  }

  function dayScreenHTML(d) {
    var total = days.length, tone = dayTone(d);
    var timeline = (d.timeline || []).map(function (it) {
      var tag = it.tag ? '<div class="tl-tags"><span class="tag tag-' + esc(it.tag.kind) + '">' + esc(it.tag.label) + "</span></div>" : "";
      return '<li class="tl-item">' +
        '<span class="tl-time">' + esc(it.time) + "</span>" +
        '<div class="tl-body"><h4 class="tl-title">' + esc(it.title) + "</h4>" +
        '<p class="tl-desc">' + esc(it.desc) + "</p>" + tag + "</div></li>";
    }).join("");

    var pager = days.map(function (x) {
      var xp = dateParts(x);
      var cur = x.num === d.num;
      return '<a class="day-pill' + (cur ? " is-current" : "") + '" href="#' + esc(x.id) + '" data-replace aria-label="Day ' + x.num + ", " + esc(x.dateLong) + '"' + (cur ? ' aria-current="page"' : "") + ">" +
        '<span class="day-pill-wd">' + esc(xp.wd) + '</span><span class="day-pill-num">' + esc(xp.num) + "</span></a>";
    }).join("");

    var prev = days[d.num - 2], next = days[d.num];
    var prevBtn = prev
      ? '<a class="day-nav-btn" href="#' + esc(prev.id) + '" data-replace>← <span class="day-nav-long">Day ' + prev.num + '</span><span class="day-nav-short">Day ' + prev.num + "</span></a>"
      : '<span class="day-nav-btn is-disabled" aria-disabled="true">← Start</span>';
    var nextBtn = next
      ? '<a class="day-nav-btn" href="#' + esc(next.id) + '" data-replace><span class="day-nav-long">Day ' + next.num + '</span><span class="day-nav-short">Day ' + next.num + "</span> →</a>"
      : '<span class="day-nav-btn is-disabled" aria-disabled="true">End →</span>';

    return '<section class="screen screen-day tone-' + tone + '" id="screen-' + esc(d.id) + '" data-screen="day" data-day="' + d.num + '" aria-labelledby="' + esc(d.id) + '-title" hidden>' +
      '<div class="pane">' +
        '<header class="day-hero">' +
          '<div class="day-hero-top"><span class="day-badge">Day ' + d.num + " of " + total + '</span><span class="day-date-long">' + esc(d.dateLong) + "</span></div>" +
          '<h1 class="day-title" id="' + esc(d.id) + '-title" tabindex="-1">' + esc(d.title) + "</h1>" +
          '<p class="day-stayline">' + esc(d.stayline) + "</p>" +
          '<p class="day-summary">' + esc(d.summary) + "</p>" +
        "</header>" +
        '<nav class="day-pager" aria-label="Jump to a day">' + pager + "</nav>" +
        '<div class="day-layout">' +
          '<div class="panel timeline-panel">' +
            '<h2 class="panel-title">The day, hour by hour</h2>' +
            '<ol class="timeline" aria-label="Day ' + d.num + ' — hour by hour">' + timeline + "</ol>" +
          "</div>" +
          '<aside class="day-aside" aria-label="Day ' + d.num + ' — stay, food and tips">' + asideHTML(d) + "</aside>" +
        "</div>" +
        '<div class="day-foot">' + prevBtn + '<span class="day-count">Day ' + d.num + " of " + total + "</span>" + nextBtn + "</div>" +
      "</div></section>";
  }

  function renderDayScreens() {
    var wrap = $("#day-screens");
    if (wrap) wrap.innerHTML = days.map(dayScreenHTML).join("");
  }

  /* ── Countdown (home card + desktop rail) ─────────────────────────── */
  function initCountdown() {
    var nums = $$(".js-cd-num"), texts = $$(".js-cd-text");
    if (!nums.length) return;
    var start = new Date(TRIP.meta.startISO).getTime();
    var end = new Date(TRIP.meta.endISO || TRIP.meta.startISO).getTime();
    var during = ["Madurai", "Madurai → Rameswaram", "Rameswaram", "Kanyakumari", "Kanyakumari → Poovar", "Poovar & Trivandrum", "Trivandrum"];

    function paint(num, html) {
      nums.forEach(function (el) { el.textContent = num; });
      texts.forEach(function (el) { el.innerHTML = html; });
    }
    function tick() {
      var now = Date.now();
      if (now < start) {
        var diff = start - now, day = 86400000, hr = 3600000, min = 60000;
        if (diff >= day) {
          var d = Math.ceil(diff / day);
          paint(String(d), "<strong>" + plural(d, "day") + " to go</strong> until Madurai · 23 Dec");
        } else if (diff >= hr) {
          var h = Math.floor(diff / hr);
          paint(String(h), "<strong>" + plural(h, "hour") + " to go</strong> until we fly");
        } else {
          var m = Math.max(1, Math.floor(diff / min));
          paint(String(m), "<strong>" + plural(m, "minute") + " to go</strong> — safe travels!");
        }
      } else if (now < end) {
        var dayNum = Math.max(1, Math.min(days.length || 7, Math.floor((now - start) / 86400000) + 1));
        paint("Day " + dayNum, "of " + (days.length || 7) + " · " + esc(during[dayNum - 1] || "on the road"));
      } else {
        paint("✈", 'Trip complete — <a href="#plan">relive the week</a>');
      }
    }
    tick();
    window.setInterval(tick, 30000);
  }

  /* ── Gallery + lightbox ───────────────────────────────────────────── */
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

  function initGallery() {
    var grid = $("#gallery-grid"), filterRow = $("#gallery-filters"), countEl = $("#gallery-count");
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
    grid.addEventListener("error", function (e) { retryRemote(e.target); }, true);

    if (filterRow) {
      filterRow.innerHTML = filters.map(function (f, i) {
        return '<button type="button" class="chip" data-filter="' + esc(f) + '" aria-pressed="' + (i === 0) + '">' + esc(f) + "</button>";
      }).join("");
    }

    var tiles = $$(".gallery-tile", grid);
    var visible = tiles.map(function (_, i) { return i; });
    var currentFilter = filters[0];

    function updateCount() {
      if (!countEl) return;
      var label = currentFilter === filters[0] ? "All places" : currentFilter;
      countEl.textContent = label + " · " + plural(visible.length, "photo");
    }
    updateCount();

    if (filterRow) {
      filterRow.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest(".chip") : null;
        if (!btn) return;
        var f = btn.getAttribute("data-filter");
        currentFilter = f;
        $$(".chip", filterRow).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        tiles.forEach(function (tile) {
          tile.hidden = !(f === filters[0] || tile.getAttribute("data-place") === f);
        });
        visible = $$(".gallery-tile:not([hidden])", grid).map(function (t) { return Number(t.getAttribute("data-index")); });
        updateCount();
      });
    }

    /* Lightbox */
    var lb = $("#lightbox"), lbImg = $("#lightbox-img"), lbTitle = $("#lightbox-title"),
        lbMeta = $("#lightbox-meta"), lbLink = $("#lightbox-link"), lbCount = $("#lightbox-count"),
        lbClose = $(".lightbox-close", lb || document);
    if (!lb || !lbImg) return;
    var lbPos = 0, lastFocus = null;

    function openAt(pos) {
      if (!visible.length) return;
      lbPos = ((pos % visible.length) + visible.length) % visible.length;
      var it = items[visible[lbPos]];
      lbImg.setAttribute("data-step", "0");
      lbImg.setAttribute("data-remote", it.remote || "");
      lbImg.src = it.src;
      lbImg.alt = it.alt;
      lbTitle.textContent = it.title;
      lbMeta.textContent = "Photo: " + it.credit + " · " + it.license + " · Wikimedia Commons";
      if (lbCount) lbCount.textContent = (lbPos + 1) + " / " + visible.length;
      if (it.page) { lbLink.href = it.page; lbLink.hidden = false; } else { lbLink.hidden = true; }
    }

    function openFrom(pos, opener) {
      var wasHidden = lb.hidden;
      openAt(pos);
      if (wasHidden) {
        lastFocus = opener || document.activeElement;
        lb.hidden = false;
        syncBodyLock();
        if (lbClose) lbClose.focus({ preventScroll: true });
      }
    }

    function close(opts) {
      if (lb.hidden) return;
      lb.hidden = true;
      lbImg.removeAttribute("src");
      syncBodyLock();
      if (!(opts && opts.silent) && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    ui.closeLightbox = close;

    grid.addEventListener("click", function (e) {
      var tile = e.target.closest ? e.target.closest(".gallery-tile") : null;
      if (!tile || tile.hidden) return;
      var idx = Number(tile.getAttribute("data-index"));
      var pos = visible.indexOf(idx);
      openFrom(pos < 0 ? 0 : pos, tile);
    });
    var prevBtn = $("#lightbox-prev"), nextBtn = $("#lightbox-next");
    lbImg.addEventListener("error", function () { retryRemote(lbImg); });
    if (prevBtn) prevBtn.addEventListener("click", function () { openAt(lbPos - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { openAt(lbPos + 1); });
    $$("[data-close]", lb).forEach(function (b) { b.addEventListener("click", function () { close(); }); });

    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); close(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); openAt(lbPos - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); openAt(lbPos + 1); }
      else if (e.key === "Tab") { trapFocus(lb, e); }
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

  /* ── WATCH: click-to-play facades + type filter ───────────────────── */
  function initVideos() {
    var grid = $("#video-grid"), filterRow = $("#video-filters"), countEl = $("#video-count");
    if (!grid) return;
    var videos = TRIP.videos || [];
    if (!videos.length) {
      grid.innerHTML = '<p class="small-note">Videos are on their way.</p>';
      return;
    }

    var TYPE_LABEL = { Guide: "Guides", History: "History", Itinerary: "Itineraries", Food: "Food" };
    var TYPE_ORDER = ["Guide", "History", "Itinerary", "Food"];
    var cats = [];
    videos.forEach(function (v) {
      if (v.category && cats.indexOf(v.category) < 0) cats.push(v.category);
    });
    cats.sort(function (a, b) {
      var ia = TYPE_ORDER.indexOf(a), ib = TYPE_ORDER.indexOf(b);
      return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
    });

    function facadeHTML(v) {
      var chip = [v.place, v.category].filter(Boolean).join(" · ");
      return '<button type="button" class="video-facade" data-video="' + esc(v.id) + '" aria-label="Play video: ' + esc(v.title) + " (" + esc(v.duration) + ') — loads the YouTube player">' +
        '<img class="video-thumb" data-yt="' + esc(v.id) + '" data-step="0" src="assets/videos/' + esc(v.id) + '.jpg" alt="" loading="lazy" decoding="async">' +
        '<span class="video-chip">' + esc(chip) + "</span>" +
        '<span class="video-play">' + ICON.play + "</span>" +
        '<span class="video-dur">' + esc(v.duration) + "</span>" +
      "</button>";
    }

    grid.innerHTML = videos.map(function (v, i) {
      var meta = [v.channel, v.lang].filter(Boolean).join(" · ");
      return '<article class="video-card" data-category="' + esc(v.category || "") + '" data-idx="' + i + '">' +
        '<div class="video-stage">' + facadeHTML(v) + "</div>" +
        '<div class="video-body">' +
          '<h3 class="video-title">' + esc(v.title) + "</h3>" +
          '<p class="video-meta">' + esc(meta) + "</p>" +
          (v.blurb ? '<p class="video-meta">' + esc(v.blurb) + "</p>" : "") +
          '<a class="video-link" href="https://www.youtube.com/watch?v=' + esc(v.id) + '" target="_blank" rel="noopener">Watch on YouTube ↗</a>' +
        "</div></article>";
    }).join("");

    var cards = $$(".video-card", grid);
    function restoreFacade(card) {
      var stage = $(".video-stage", card);
      if (stage && $(".video-frame", stage)) stage.innerHTML = facadeHTML(videos[Number(card.getAttribute("data-idx"))]);
    }
    ui.stopVideos = function () { cards.forEach(restoreFacade); };

    if (filterRow) {
      filterRow.innerHTML = '<button type="button" class="chip" data-cat="All" aria-pressed="true">All</button>' +
        cats.map(function (c) {
          return '<button type="button" class="chip" data-cat="' + esc(c) + '" aria-pressed="false">' + esc(TYPE_LABEL[c] || c + "s") + "</button>";
        }).join("");
      var currentCat = "All";
      function updateVideoCount() {
        if (!countEl) return;
        var shown = cards.filter(function (c) { return !c.hidden; }).length;
        countEl.textContent = (currentCat === "All" ? "All videos" : (TYPE_LABEL[currentCat] || currentCat)) + " · " + plural(shown, "video");
      }
      updateVideoCount();
      filterRow.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest(".chip") : null;
        if (!btn) return;
        currentCat = btn.getAttribute("data-cat");
        $$(".chip", filterRow).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        cards.forEach(function (card) {
          var hide = !(currentCat === "All" || card.getAttribute("data-category") === currentCat);
          if (hide) restoreFacade(card); // don't let a hidden video keep playing
          card.hidden = hide;
        });
        updateVideoCount();
      });
    }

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

  /* ── READING & GOOD TO KNOW ───────────────────────────────────────── */
  function renderReading() {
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
      return '<article class="reading-card">' +
        '<div class="reading-head"><h3>' + esc(r.place) + '</h3><span class="reading-native">' + esc(r.native || "") + "</span></div>" +
        '<p class="reading-intro">' + esc(r.intro) + "</p>" +
        '<ul class="reading-list">' + links + slot + "</ul></article>";
    }).join("");
  }

  function renderKnow() {
    var grid = $("#know-grid");
    if (!grid) return;
    grid.innerHTML = (TRIP.know || []).map(function (k) {
      return '<article class="know-card"><span class="know-icon" aria-hidden="true">' + esc(k.icon) + "</span>" +
        "<div><h3>" + esc(k.title) + "</h3><p>" + k.html + "</p></div></article>";
    }).join("");
  }

  /* ── Info segmented control (Reading / Good to know) ──────────────── */
  function setInfoMode(mode) {
    mode = mode === "know" ? "know" : "reading";
    var segs = $$(".seg-btn");
    segs.forEach(function (b) {
      var on = b.getAttribute("data-seg") === mode;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });
    var pr = $("#panel-reading"), pk = $("#panel-know");
    if (pr) pr.hidden = mode !== "reading";
    if (pk) pk.hidden = mode !== "know";
    return mode;
  }

  function initInfoTabs() {
    var tablist = $(".segmented");
    var segs = $$(".seg-btn");
    if (!tablist || !segs.length) return;
    segs.forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (btn.getAttribute("aria-selected") === "true") return;
        go(btn.getAttribute("data-seg"), { replace: true, focus: false });
      });
    });
    tablist.addEventListener("keydown", function (e) {
      var idx = segs.indexOf(document.activeElement);
      if (idx < 0) return;
      var next = -1;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % segs.length;
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + segs.length) % segs.length;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = segs.length - 1;
      if (next >= 0) { e.preventDefault(); segs[next].focus(); segs[next].click(); }
    });
  }

  /* ── Add to Home Screen ───────────────────────────────────────────── */
  function initInstall() {
    var sheet = $("#install-sheet"), nativeBtn = $("#install-native");
    if (!sheet) return;
    var deferredPrompt = null, lastFocus = null;

    function isStandalone() {
      return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
    }
    function syncStandalone() {
      document.body.classList.toggle("is-standalone", !!isStandalone());
      if (nativeBtn) nativeBtn.hidden = !deferredPrompt || sheet.hidden;
    }
    syncStandalone();
    if (window.matchMedia) {
      try {
        var mq = window.matchMedia("(display-mode: standalone)");
        if (mq.addEventListener) mq.addEventListener("change", syncStandalone);
      } catch (e) { /* older browsers */ }
    }

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredPrompt = e;
      syncStandalone();
    });
    window.addEventListener("appinstalled", function () {
      deferredPrompt = null;
      syncStandalone();
      closeSheet({ silent: true });
    });

    function openSheet(opener) {
      if (isStandalone()) return;
      lastFocus = opener || document.activeElement;
      if (nativeBtn) {
        nativeBtn.hidden = !deferredPrompt;
        nativeBtn.textContent = "Install on this device";
      }
      sheet.hidden = false;
      syncBodyLock();
      var closeBtn = $(".sheet-close", sheet);
      if (closeBtn) closeBtn.focus({ preventScroll: true });
    }
    function closeSheet(opts) {
      if (sheet.hidden) return;
      sheet.hidden = true;
      syncBodyLock();
      if (!(opts && opts.silent) && lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    ui.closeSheet = closeSheet;
    ui.openSheet = openSheet;

    document.addEventListener("click", function (e) {
      var opener = e.target.closest ? e.target.closest("[data-install]") : null;
      if (opener) { e.preventDefault(); openSheet(opener); return; }
      if (!sheet.hidden && e.target.closest && e.target.closest("[data-sheet-close]")) closeSheet();
    });

    if (nativeBtn) nativeBtn.addEventListener("click", function () {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function (choice) {
        deferredPrompt = null;
        syncStandalone();
        if (choice && choice.outcome === "accepted") closeSheet();
      });
    });

    document.addEventListener("keydown", function (e) {
      if (sheet.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeSheet(); }
      else if (e.key === "Tab") trapFocus(sheet, e);
    });
  }

  /* ── Router ───────────────────────────────────────────────────────── */
  var current = null;          // active route object
  var dayEntryFromList = false; // true when the day screen was opened from inside the app
  var TITLE_BASE = "South India Family Trip 2026";

  function routeFor(hash) {
    var h = String(hash == null ? (window.location.hash || "") : hash).replace(/^#\/?/, "").toLowerCase();
    if (!h || h === "home" || h === "top" || h === "route") return { name: "home", hash: "home" };
    if (h === "plan" || h === "days") return { name: "plan", hash: "plan" };
    var m = /^day-(\d+)$/.exec(h);
    if (m) {
      var n = Number(m[1]);
      if (n >= 1 && n <= days.length) return { name: "day", day: n, hash: "day-" + n };
      return null;
    }
    if (h === "places" || h === "gallery" || h === "photos") return { name: "places", hash: "places" };
    if (h === "watch" || h === "videos") return { name: "watch", hash: "watch" };
    if (h === "info") return { name: "info", info: "reading", hash: "reading" };
    if (h === "reading") return { name: "info", info: "reading", hash: "reading" };
    if (h === "know" || h === "good-to-know") return { name: "info", info: "know", hash: "know" };
    return null;
  }

  function screenFor(r) {
    if (r.name === "day") return document.getElementById("screen-day-" + r.day);
    return document.getElementById("screen-" + r.name);
  }

  function titleFor(r) {
    if (r.name === "home") return "South India Family Trip · 23–29 Dec 2026 · Madurai → Rameshwaram → Kanyakumari → Poovar";
    if (r.name === "plan") return "Day-by-day plan · " + TITLE_BASE;
    if (r.name === "day") { var d = days[r.day - 1]; return "Day " + d.num + " · " + d.title + " · " + TITLE_BASE; }
    if (r.name === "places") return "Places in pictures · " + TITLE_BASE;
    if (r.name === "watch") return "Watch before you go · " + TITLE_BASE;
    if (r.name === "info") return (r.info === "know" ? "Good to know" : "History & reading") + " · " + TITLE_BASE;
    return TITLE_BASE;
  }

  function updateChrome(r) {
    var titleEl = $("#appbar-title"), brandEl = $("#appbar-brand"), backEl = $("#appbar-back");
    function show(el, on) { if (el) el.hidden = !on; }
    if (r.name === "home") {
      show(brandEl, true); show(titleEl, false); show(backEl, false);
    } else if (r.name === "day") {
      var d = days[r.day - 1];
      show(brandEl, false); show(backEl, true); show(titleEl, true);
      if (titleEl) titleEl.textContent = "Day " + d.num + " · " + dayLabel(d);
    } else {
      var labels = { plan: "Plan", places: "Places", watch: "Watch", info: "Info" };
      show(brandEl, false); show(backEl, false); show(titleEl, true);
      if (titleEl) titleEl.textContent = labels[r.name] || "";
    }
    var activeNav = r.name === "day" ? "plan" : r.name;
    $$("[data-nav]").forEach(function (el) {
      if (el.getAttribute("data-nav") === activeNav) el.setAttribute("aria-current", "page");
      else el.removeAttribute("aria-current");
    });
    document.title = titleFor(r);
  }

  function applyRoute(r, opts) {
    opts = opts || {};
    var old = current;
    var target = screenFor(r);
    if (!target) return;

    // Leaving Watch while a video plays: put the poster back so audio stops.
    if (old && old.name === "watch" && r.name !== "watch" && ui.stopVideos) ui.stopVideos();
    // Any route change closes overlays.
    if (ui.closeLightbox) ui.closeLightbox({ silent: true });
    if (ui.closeSheet) ui.closeSheet({ silent: true });

    var sameScreen = !!(old && screenFor(old) === target);
    if (r.name === "info") r.info = setInfoMode(r.info);

    if (!sameScreen) {
      $$(".screen").forEach(function (s) { s.hidden = s !== target; });
      target.hidden = false;
      if (opts.focus) {
        var heading = $("h1", target);
        if (heading) { heading.focus({ preventScroll: true }); }
      }
    }

    if (r.name === "day" && old && old.name !== "day") dayEntryFromList = (old.name === "plan");
    current = r;
    updateChrome(r);

    var y = opts.scroll === "restore" ? ((history.state && history.state.scroll) || 0) : 0;
    window.scrollTo(0, y);
  }

  function saveScroll() {
    try {
      if (history.state && history.state.app) {
        var st = history.state;
        history.replaceState({ app: true, scroll: Math.round(window.scrollY), day: st.day }, "", window.location.href);
      }
    } catch (e) { /* history may be unavailable on some file:// setups */ }
  }

  function go(hash, opts) {
    opts = opts || {};
    var r = routeFor(hash);
    if (!r) return false;
    var targetHash = "#" + r.hash;
    if (current && r.hash === current.hash) {
      window.scrollTo({ top: 0, behavior: scrollBehavior() });
      return true;
    }
    saveScroll();
    var state = { app: true, scroll: 0 };
    if (opts.replace) history.replaceState(state, "", targetHash);
    else history.pushState(state, "", targetHash);
    applyRoute(r, { focus: opts.focus !== false, scroll: "top" });
    return true;
  }

  function onLocationChange() {
    var parsed = routeFor(window.location.hash);
    var r = parsed || routeFor("#home");
    if (!parsed) {
      try { history.replaceState({ app: true, scroll: 0 }, "", "#home"); } catch (e) { /* ignore */ }
    }
    if (current && r.hash === current.hash) return;
    var st = history.state;
    applyRoute(r, { focus: true, scroll: st && st.app ? "restore" : "top" });
  }

  function initRouter() {
    var initial = routeFor(window.location.hash) || routeFor("#home");
    var canonical = "#" + initial.hash;
    if (!(history.state && history.state.app) || window.location.hash !== canonical) {
      try { history.replaceState({ app: true, scroll: 0 }, "", canonical); } catch (e) { /* ignore */ }
    }
    applyRoute(initial, { focus: false, scroll: "top" });
    window.addEventListener("popstate", onLocationChange);
    window.addEventListener("hashchange", onLocationChange);

    // In-app links (#home, #plan, #day-3, #places, #watch, #reading, #know …)
    document.addEventListener("click", function (e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      var a = e.target.closest ? e.target.closest("a[href]") : null;
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      var href = a.getAttribute("href") || "";
      if (href.charAt(0) !== "#") return;
      if (!routeFor(href)) return; // e.g. skip link → #main
      e.preventDefault();
      go(href, { replace: a.hasAttribute("data-replace") });
    });

    // Skip link moves focus straight to the content without touching the route hash.
    var skip = $(".skip-link");
    if (skip) skip.addEventListener("click", function (e) {
      e.preventDefault();
      var mainEl = $("#main");
      if (mainEl) { mainEl.focus({ preventScroll: true }); mainEl.scrollIntoView(); }
    });

    // Back arrow on a day screen: return to the plan (using history when we came from it).
    var back = $("#appbar-back");
    if (back) back.addEventListener("click", function (e) {
      e.preventDefault();
      if (dayEntryFromList) history.back();
      else go("plan", { replace: true });
    });
  }

  /* ── Go ───────────────────────────────────────────────────────────── */
  function init() {
    renderHome();
    renderPlan();
    renderDayScreens();
    renderReading();
    renderKnow();
    initGallery();
    initVideos();
    initInfoTabs();
    initInstall();
    initCountdown();
    initRouter();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
