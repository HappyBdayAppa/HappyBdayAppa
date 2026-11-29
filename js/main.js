// Builds the page from js/content.js. You shouldn't need to edit this file.
(function () {
  "use strict";
  var S = window.SITE || {};
  var DIMS = window.PHOTO_DIMS || {};
  var $ = function (id) { return document.getElementById(id); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PATH = { sm: "images/sm/", lg: "images/lg/", tile: "images/tile/" };
  var ICON = {
    play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/></svg>',
    pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5v13L14.5 12zM16 5.5h3v13h-3z" fill="currentColor"/></svg>',
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 5.5v13L9.5 12zM5 5.5h3v13H5z" fill="currentColor"/></svg>',
    hand: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.24V7.5C9 6.12 10.12 5 11.5 5S14 6.12 14 7.5v3.74c1.21-.81 2-2.18 2-3.74C16 5.01 13.99 3 11.5 3S7 5.01 7 7.5c0 1.56.79 2.93 2 3.74zm9.84 4.63-4.54-2.26c-.17-.07-.35-.11-.54-.11H13v-6c0-.83-.67-1.5-1.5-1.5S10 6.67 10 7.5v10.74l-3.43-.72c-.08-.01-.15-.03-.24-.03-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27c.01-.07.02-.14.02-.2 0-.62-.38-1.16-.91-1.38z" fill="currentColor"/></svg>',
  };
  // Run fn once, the first time node is mostly on screen
  function onceVisible(node, fn, threshold) {
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); fn(); } });
    }, { threshold: threshold || 0.5 });
    io.observe(node);
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function has(v) { return typeof v === "string" ? v.trim() !== "" : v != null && v !== false; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function img(id, size, alt, eager) {
    var i = new Image();
    i.src = PATH[size] + id + ".jpg";
    i.alt = alt || "";
    i.decoding = "async";
    if (!eager) i.loading = "lazy";
    var d = DIMS[id];
    if (d && size !== "tile") { i.width = d.w; i.height = d.h; }
    return i;
  }
  function lockScroll(on) { document.documentElement.classList.toggle("locked", on); }

  if (has(S.pageTitle)) document.title = S.pageTitle;

  // =========================================================
  // Photo viewer (lightbox) — prev/next, swipe, keyboard
  // =========================================================
  var lb = $("lightbox"), lbImg = $("lb-img"), group = [], gi = 0, lbFocus = null;
  function showLB() {
    var it = group[gi];
    lbImg.src = PATH.lg + it.id + ".jpg";
    lbImg.alt = it.caption || "";
    $("lb-cap").textContent = it.caption || "";
    var multi = group.length > 1;
    $("lb-prev").hidden = !multi;
    $("lb-next").hidden = !multi;
    $("lb-count").textContent = multi ? (gi + 1) + " / " + group.length : "";
  }
  function openLB(list, index) {
    group = list; gi = index; lbFocus = document.activeElement;
    showLB();
    lb.hidden = false;
    lockScroll(true);
    $("lb-close").focus();
  }
  function closeLB() {
    lb.hidden = true;
    lbImg.removeAttribute("src");
    if ($("person").hidden) lockScroll(false);
    if (lbFocus) lbFocus.focus();
  }
  function lbStep(n) { gi = (gi + n + group.length) % group.length; showLB(); }
  $("lb-close").addEventListener("click", closeLB);
  $("lb-prev").addEventListener("click", function () { lbStep(-1); });
  $("lb-next").addEventListener("click", function () { lbStep(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbImg) closeLB(); });
  swipe(lb, function (dir) { if (group.length > 1) lbStep(dir); });
  function clickable(node, list, index) {
    node.tabIndex = 0;
    node.setAttribute("role", "button");
    node.setAttribute("aria-label", "View photo" + (list[index].caption ? ": " + list[index].caption : ""));
    node.addEventListener("click", function () { openLB(list, index); });
    node.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(list, index); }
    });
  }
  // Horizontal swipe helper: calls fn(+1) for swipe-left (next), fn(-1) for swipe-right (prev)
  function swipe(node, fn) {
    var x0 = null, y0 = null;
    node.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    node.addEventListener("touchend", function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      x0 = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { node._swiped = Date.now(); fn(dx < 0 ? 1 : -1); }
    });
  }
  function justSwiped(node) { return node._swiped && Date.now() - node._swiped < 400; }

  // =========================================================
  // Opening + "50" mosaic
  // =========================================================
  $("hero-date").textContent = S.date || "";
  $("hero-headline").textContent = S.headline || "Happy Birthday,";
  $("hero-name").textContent = S.name || "";
  $("hero-intro").textContent = S.intro || "";

  (function mosaic() {
    var FIVE = ["11111", "10000", "11110", "00001", "00001", "10001", "01110"];
    var ZERO = ["01110", "10001", "10001", "10001", "10001", "10001", "01110"];
    var skip = S.mosaicExclude || [];
    var pool = shuffle(Object.keys(DIMS).filter(function (id) { return skip.indexOf(id) < 0; }));
    if (!pool.length) return;
    var m = $("mosaic"), list = [], k = 0;
    for (var r = 0; r < 7; r++) {
      for (var c = 0; c < 11; c++) {
        var on = c < 5 ? FIVE[r][c] === "1" : c > 5 ? ZERO[r][c - 6] === "1" : false;
        var cell = el("span", on ? "mt" : "mt off");
        if (on) {
          var id = pool[k % pool.length];
          list.push({ id: id, caption: "" });
          cell.appendChild(img(id, "tile", "", true));
          cell.style.setProperty("--d", Math.round(Math.random() * 1100) + "ms");
          clickable(cell, list, k);
          k++;
        }
        m.appendChild(cell);
      }
    }
  })();

  // =========================================================
  // 1. Through the years — card deck
  // =========================================================
  (function deck() {
    var items = (S.years || []).filter(function (y) { return has(y.photo); });
    if (!items.length) { $("years").hidden = true; return; }
    var stage = $("deck-stage"), cur = 0;
    var cards = items.map(function (y, i) {
      var card = el("figure", "deck-card");
      var ph = el("div", "deck-photo");
      var im = new Image();
      im.alt = y.title || "";
      im.decoding = "async";
      im.dataset.src = PATH.sm + y.photo + ".jpg";
      ph.appendChild(im);
      card.appendChild(ph);
      var cap = el("figcaption");
      cap.appendChild(el("span", "deck-title", y.title || ""));
      if (has(y.sub)) cap.appendChild(el("span", "deck-sub", y.sub));
      card.appendChild(cap);
      card.addEventListener("click", function () {
        if (justSwiped($("deck"))) return;
        if (i === cur) go(cur === items.length - 1 ? 0 : cur + 1);
        else go(i);
      });
      stage.appendChild(card);
      return card;
    });
    function load(i) {
      var c = cards[i];
      if (!c) return;
      var im = c.querySelector("img");
      if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; }
    }
    function layout() {
      cards.forEach(function (c, i) {
        var o = i - cur, a = Math.abs(o);
        var x = o * 66, s = a === 0 ? 1 : a === 1 ? 0.84 : 0.7;
        var r = o === 0 ? 0 : (o > 0 ? 1 : -1) * (a === 1 ? 5 : 8);
        var y = a === 0 ? 0 : a === 1 ? 14 : 30;
        c.style.transform = "translate(calc(-50% + " + x + "%), " + y + "px) scale(" + s + ") rotate(" + r + "deg)";
        c.style.zIndex = String(50 - a);
        c.style.opacity = a > 1 ? "0" : "1";
        c.style.pointerEvents = a > 1 ? "none" : "auto";
        c.classList.toggle("is-current", o === 0);
        c.setAttribute("aria-hidden", o === 0 ? "false" : "true");
      });
      for (var k = cur - 1; k <= cur + 2; k++) load(k);
      $("deck-count").textContent = (cur + 1) + " / " + items.length;
      $("deck-fill").style.width = ((cur + 1) / items.length * 100) + "%";
      $("deck-prev").disabled = cur === 0;
    }
    function go(i) { cur = Math.max(0, Math.min(items.length - 1, i)); layout(); }
    $("deck-prev").addEventListener("click", function () { go(cur - 1); });
    $("deck-next").addEventListener("click", function () { go(cur === items.length - 1 ? 0 : cur + 1); });
    $("deck").addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
    });
    swipe($("deck"), function (dir) { go(cur + dir); });
    layout();

    // First time it comes into view: a hand swipes across and the top card follows
    var deckEl = $("deck"), hand = deckEl.querySelector(".hint-hand"), touched = false, hintTimer;
    hand.innerHTML = ICON.hand;
    function stopHint() { clearTimeout(hintTimer); deckEl.classList.remove("hinting"); }
    ["pointerdown", "touchstart", "keydown"].forEach(function (ev) {
      deckEl.addEventListener(ev, function () { touched = true; stopHint(); }, { passive: true });
    });
    onceVisible(deckEl, function () {
      if (touched || reduceMotion || cur !== 0) return;
      setTimeout(function () {
        if (touched) return;
        deckEl.classList.add("hinting");
        hintTimer = setTimeout(stopHint, 3300);
      }, 500);
    }, 0.6);
  })();

  // =========================================================
  // 2. Family photo + person cards
  // =========================================================
  (function family() {
    var F = S.family || {};
    var people = (F.people || []).filter(function (p) { return has(p.name); });
    if (!has(F.photo)) { $("family").hidden = true; return; }
    var fam = $("fam");
    fam.appendChild(img(F.photo, "lg", "The family together"));
    var cur = -1, lastFocus = null;

    people.forEach(function (p, i) {
      var b = p.box || [0, 0, 0, 0], c = p.chip || [b[0] + b[2] / 2, b[1] + b[3] / 2];
      var hs = el("button", "hotspot");
      hs.type = "button";
      hs.style.left = b[0] + "%";
      hs.style.top = b[1] + "%";
      hs.style.width = b[2] + "%";
      hs.style.height = b[3] + "%";
      hs.style.zIndex = String(10 + (b[2] < 17 ? 5 : 0));
      hs.setAttribute("aria-label", "Open " + p.name + "'s card");
      var chip = el("span", "chip");
      chip.style.left = ((c[0] - b[0]) / b[2] * 100) + "%";
      chip.style.top = ((c[1] - b[1]) / b[3] * 100) + "%";
      chip.style.setProperty("--d", (i * 0.35) + "s");
      chip.appendChild(el("span", "chip-dot"));
      chip.appendChild(el("span", "chip-name", p.name));
      hs.appendChild(chip);
      hs.addEventListener("click", function () { open(i); });
      fam.appendChild(hs);
    });

    // A finger visits each name and taps it, so it's obvious the names do something
    var hand = el("span", "hint-hand tap");
    hand.setAttribute("aria-hidden", "true");
    hand.innerHTML = ICON.hand;
    fam.appendChild(hand);
    var stopTour = false;
    fam.addEventListener("pointerdown", function () { stopTour = true; hand.classList.remove("show"); }, { passive: true });
    onceVisible(fam, function () {
      if (reduceMotion) return;
      var chips = Array.prototype.slice.call(fam.querySelectorAll(".chip")), k = 0;
      function at(x, y) { hand.style.transform = "translate(" + x + "px," + y + "px)"; }
      var fr = fam.getBoundingClientRect();
      at(fr.width * 0.8, fr.height * 0.92);
      setTimeout(function () { if (!stopTour) hand.classList.add("show"); step(); }, 450);
      function step() {
        if (stopTour || k >= chips.length) { hand.classList.remove("show"); return; }
        var f = fam.getBoundingClientRect(), r = chips[k].getBoundingClientRect();
        at(r.left - f.left + r.width * 0.55, r.top - f.top + r.height * 0.55);
        setTimeout(function () {
          if (stopTour) return step();
          hand.classList.add("tapping");
          chips[k].classList.add("tapped");
          setTimeout(function () {
            hand.classList.remove("tapping");
            chips[k].classList.remove("tapped");
            k++;
            step();
          }, 480);
        }, 700);
      }
    }, 0.6);

    function spans(n) {
      if (n === 1) return [6];
      if (n === 2) return [3, 3];
      if (n === 4) return [3, 3, 3, 3];
      var a = n % 3 === 1 ? [6] : n % 3 === 2 ? [3, 3] : [];
      while (a.length < n) a.push(2);
      return a;
    }
    var modal = $("person"), card = $("person-card");
    function render(i) {
      cur = i;
      var p = people[i];
      card.style.setProperty("--tilt", (i % 2 ? 2.2 : -2.4) + "deg");
      $("pc-tag").textContent = p.tag || "";
      $("pc-name").textContent = p.name;
      var list = (p.photos || []).map(function (id) { return { id: id, caption: p.name + " & Appa" }; });
      $("pc-sub").textContent = list.length ? "You & " + p.name + ", over the years" : "";
      // Tight collage: every row is filled (spans out of a 6-column grid)
      var grid = $("pc-photos"), sp = spans(list.length);
      grid.replaceChildren();
      list.forEach(function (it, k) {
        var t = el("div", "pc-photo" + (sp[k] === 6 ? " wide" : ""));
        t.style.gridColumn = "span " + sp[k];
        t.appendChild(img(it.id, "sm", ""));
        clickable(t, list, k);
        grid.appendChild(t);
      });
      var env = $("pc-env");
      env.classList.remove("opening");
      env.disabled = !has(p.video);
      env.classList.toggle("later", !has(p.video));
      $("pc-env-label").textContent = has(p.video) ? "Open " + p.name + "'s message" : p.name + "'s message is on its way";
      var prev = people[(i - 1 + people.length) % people.length], next = people[(i + 1) % people.length];
      $("pc-prev").textContent = "← " + prev.name;
      $("pc-next").textContent = next.name + " →";
      card.scrollTop = 0;
      card.classList.remove("swap");
      void card.offsetWidth;
      card.classList.add("swap");
    }
    function open(i) {
      lastFocus = document.activeElement;
      render(i);
      modal.hidden = false;
      lockScroll(true);
      requestAnimationFrame(function () { modal.classList.add("open"); });
      $("pc-close").focus();
    }
    function close() {
      modal.classList.remove("open");
      card.querySelectorAll("video").forEach(function (v) { v.pause(); });
      lockScroll(false);
      setTimeout(function () { modal.hidden = true; }, reduceMotion ? 0 : 260);
      if (lastFocus) lastFocus.focus();
    }
    $("pc-close").addEventListener("click", close);

    // Envelope -> flap opens, letter rises, then their message plays (with a letter beside it if there is one)
    var msg = $("message"), mv = $("msg-video");
    $("pc-env").addEventListener("click", function () {
      var p = people[cur];
      if (!has(p.video)) return;
      $("pc-env").classList.add("opening");
      mv.src = p.video;  // start loading while the envelope opens
      setTimeout(function () { openMessage(p); }, reduceMotion ? 0 : 850);
    });
    function openMessage(p) {
      var hasLetter = has(p.letter);
      $("msg-letter").hidden = !hasLetter;
      $("msg-letter").classList.remove("zoomed");
      if (hasLetter) $("msg-letter-img").src = p.letter;
      $("msg-inner").classList.toggle("with-letter", hasLetter);
      $("msg-from").textContent = "From " + p.name + ", with love";
      msg.hidden = false;
      requestAnimationFrame(function () { msg.classList.add("open"); });
      var pr = mv.play();
      if (pr && pr.catch) pr.catch(function () {});
      $("msg-close").focus();
    }
    function closeMessage() {
      mv.pause();
      mv.removeAttribute("src");
      mv.load();
      msg.classList.remove("open");
      msg.hidden = true;
      $("pc-env").classList.remove("opening");
      $("pc-env").focus();
    }
    $("msg-close").addEventListener("click", closeMessage);
    msg.addEventListener("click", function (e) { if (e.target === msg) closeMessage(); });
    $("msg-letter").addEventListener("click", function () { $("msg-letter").classList.toggle("zoomed"); });
    document.addEventListener("keydown", function (e) {
      if (msg.hidden) return;
      if (e.key === "Escape") { e.stopImmediatePropagation(); closeMessage(); }
    }, true);
    $("pc-prev").addEventListener("click", function () { render((cur - 1 + people.length) % people.length); });
    $("pc-next").addEventListener("click", function () { render((cur + 1) % people.length); });
    modal.addEventListener("click", function (e) { if (e.target === modal) close(); });
    document.addEventListener("keydown", function (e) {
      if (modal.hidden || !lb.hidden || !$("message").hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") render((cur + 1) % people.length);
      else if (e.key === "ArrowLeft") render((cur - 1 + people.length) % people.length);
    });
  })();

  // =========================================================
  // 3. All of us — slowly rising photo wall
  // =========================================================
  (function reel() {
    // Every photo except Appa's solo shots (those live in the timeline)
    var skip = (S.years || []).map(function (y) { return y.photo; }).concat(S.everyoneExclude || []);
    var ids = shuffle(Object.keys(DIMS).filter(function (id) { return skip.indexOf(id) < 0; }));
    if (!ids.length) { $("everyone").hidden = true; return; }
    var track = $("reel-track"), reelEl = $("reel");
    var list = ids.map(function (id) { return { id: id, caption: "" }; });
    var builtCols = 0;
    function cols() { return innerWidth >= 1000 ? 6 : innerWidth >= 700 ? 5 : innerWidth >= 480 ? 4 : 3; }
    function build() {
      var n = cols();
      if (n === builtCols) return;
      builtCols = n;
      track.replaceChildren();
      track.style.setProperty("--cols", n);
      // Fill the last row with little decorative tiles (never repeated photos),
      // so each loop ends on a full row and the seam is invisible
      var extra = (n - list.length % n) % n;
      var decos = [];
      for (var d = 0; d < extra; d++) decos.push(Math.round((d + 1) * list.length / (extra + 1)));
      for (var copy = 0; copy < 2; copy++) {
        var block = el("div", "reel-block");
        if (copy) block.setAttribute("aria-hidden", "true");
        list.forEach(function (it, j) {
          decos.forEach(function (pos, di) { if (pos === j) block.appendChild(el("div", "reel-tile deco", di % 2 ? "\u2665" : "50")); });
          var t = el("div", "reel-tile");
          t.appendChild(img(it.id, "tile", "", false));
          if (copy) { t.addEventListener("click", function () { openLB(list, j); }); }
          else clickable(t, list, j);
          block.appendChild(t);
        });
        track.appendChild(block);
      }
      var rows = (list.length + extra) / n;
      track.style.setProperty("--dur", Math.round(rows * 3.2) + "s");
    }
    build();
    var t;
    window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(build, 200); });
    // Pause while a finger is on it (hover pauses on desktop via CSS)
    reelEl.addEventListener("touchstart", function () { reelEl.classList.add("paused"); }, { passive: true });
    reelEl.addEventListener("touchend", function () { setTimeout(function () { reelEl.classList.remove("paused"); }, 1200); });
    // Only animate while on screen
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (e) { reelEl.classList.toggle("offscreen", !e.isIntersecting); });
      }).observe(reelEl);
    }
  })();

  // =========================================================
  // 4. The surprise: wishes + player
  // =========================================================
  (function wishes() {
    var W = S.wishes || {};
    var all = (W.items || []).filter(function (w) { return has(w.src); });
    var list = all.filter(function (w) { return w.type !== "voice"; }).concat(all.filter(function (w) { return w.type === "voice"; }));
    if (!list.length) { $("gift").hidden = true; return; }
    var VOICE_IMG = "media/wishes/voice.jpg";
    function pic(w) { return has(w.poster) ? w.poster : w.type === "voice" ? VOICE_IMG : ""; }
    $("gift-teaser").textContent = W.teaser || "One more thing…";
    $("wishes-intro").textContent = W.intro || "";

    list.forEach(function (w, i) {
      var b = el("button", "wish-card" + (w.type === "voice" ? " voice" : ""));
      b.type = "button";
      b.style.setProperty("--i", i);
      b.style.setProperty("--r", ((i * 37) % 7 - 3) + "deg");
      b.setAttribute("aria-label", "Play wish " + (i + 1) + (w.type === "voice" ? " (voice message)" : ""));
      var th = el("span", "wish-thumb");
      var p = pic(w);
      if (p) { var im = new Image(); im.src = p; im.alt = ""; im.loading = "lazy"; th.appendChild(im); }
      var badge = el("span", "wish-badge");
      badge.innerHTML = ICON.play;
      th.appendChild(badge);
      b.appendChild(th);
      b.addEventListener("click", function () { openTheater(i); });
      $(w.type === "voice" ? "voice-grid" : "wish-grid").appendChild(b);
      if (w.type === "voice") $("voice-label").hidden = false;
    });

    $("gift-box").addEventListener("click", function () {
      var section = $("gift");
      if (section.classList.contains("opened")) return;
      section.classList.add("opened");
      $("gift-box").setAttribute("aria-label", "Surprise opened");
      burst(200);
      setTimeout(function () {
        $("wishes").hidden = false;
        requestAnimationFrame(function () { requestAnimationFrame(function () { $("wishes").classList.add("show"); }); });
      }, 650);
    });
    $("wishes-play").addEventListener("click", function () { openTheater(0); });

    // One <video> element plays every wish (voice notes too), so moving to the
    // next one automatically keeps working on phones after the first tap.
    var th = $("theater"), v = $("th-video"), cur = 0, lastFocus = null, timer = null;
    $("th-prev").innerHTML = ICON.prev;
    $("th-next").innerHTML = ICON.next;
    var dots = list.map(function (w, i) {
      var d = el("button", "th-dot");
      d.type = "button";
      d.setAttribute("aria-label", "Go to wish " + (i + 1));
      d.addEventListener("click", function () { load(i); });
      $("th-dots").appendChild(d);
      return d;
    });
    function setIcon() {
      var playing = !v.paused && !v.ended;
      $("th-play").innerHTML = playing ? ICON.pause : ICON.play;
      $("th-play").setAttribute("aria-label", playing ? "Pause" : "Play");
      $("th-tap").hidden = playing || !$("th-end").hidden;
      th.classList.toggle("playing", playing);
    }
    function load(i) {
      clearTimeout(timer);
      cur = i;
      var w = list[i];
      $("th-end").hidden = true;
      th.classList.toggle("is-voice", w.type === "voice");
      $("th-voice-img").src = pic(w) || VOICE_IMG;
      if (w.type === "voice" || !has(w.poster)) v.removeAttribute("poster"); else v.poster = w.poster;
      v.src = w.src;
      $("th-count").textContent = (i + 1) + " of " + list.length;
      dots.forEach(function (d, j) { d.classList.toggle("on", j === i); d.classList.toggle("seen", j < i); });
      var p = v.play();
      if (p && p.catch) p.catch(setIcon);
    }
    function showEnd() {
      $("th-end").hidden = false;
      th.classList.remove("is-voice");
      $("th-count").textContent = "";
      dots.forEach(function (d) { d.classList.remove("on"); d.classList.add("seen"); });
      setIcon();
      burst(220);
    }
    function openTheater(i) {
      lastFocus = document.activeElement;
      th.hidden = false;
      lockScroll(true);
      load(i);
      $("th-close").focus();
    }
    function closeTheater() {
      clearTimeout(timer);
      v.pause();
      v.removeAttribute("src");
      v.load();
      th.hidden = true;
      lockScroll(false);
      if (lastFocus) lastFocus.focus();
    }
    function toggle() {
      if (!$("th-end").hidden) return;
      if (v.paused) v.play(); else v.pause();
    }
    function go(n) {
      var j = cur + n;
      if (j < 0) j = 0;
      if (j >= list.length) { v.pause(); showEnd(); return; }
      load(j);
    }
    v.addEventListener("play", setIcon);
    v.addEventListener("pause", setIcon);
    v.addEventListener("ended", function () { setIcon(); timer = setTimeout(function () { go(1); }, 900); });
    v.addEventListener("error", function () { if (!th.hidden && v.getAttribute("src")) timer = setTimeout(function () { go(1); }, 600); });
    $("th-play").addEventListener("click", toggle);
    $("th-stage").addEventListener("click", function (e) {
      if (justSwiped($("th-stage"))) return;
      if (e.target === v || e.target.closest(".th-voice") || e.target === $("th-tap")) toggle();
    });
    swipe($("th-stage"), function (dir) { if ($("th-end").hidden) go(dir); });
    $("th-prev").addEventListener("click", function () { go(-1); });
    $("th-next").addEventListener("click", function () { go(1); });
    $("th-again").addEventListener("click", function () { load(0); });
    $("th-close").addEventListener("click", closeTheater);
    document.addEventListener("keydown", function (e) {
      if (th.hidden) return;
      if (e.key === "Escape") closeTheater();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === " " && e.target === document.body) { e.preventDefault(); toggle(); }
    });
  })();

  // Lightbox keys (checked last so it wins when it's on top)
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") { e.stopImmediatePropagation(); closeLB(); }
    else if (e.key === "ArrowLeft") lbStep(-1);
    else if (e.key === "ArrowRight") lbStep(1);
  }, true);

  // =========================================================
  // Closing note
  // =========================================================
  (function closing() {
    var c = S.closing || {}, h = $("closing-heading"), sec = $("closing");
    $("closing-text").textContent = c.text || "";
    $("closing-sign").textContent = c.signOff || "";
    h.setAttribute("aria-label", c.heading || "");
    var dot = null;
    (c.heading || "").split(" ").forEach(function (w, wi, arr) {
      var isFifty = /fift/i.test(w);
      var word = el(isFifty ? "em" : "span", "cl-word");
      word.setAttribute("aria-hidden", "true");
      word.style.setProperty("--w", wi);
      var at = isFifty ? w.toLowerCase().indexOf("i") : -1;
      if (at >= 0 && !dot) {
        word.appendChild(document.createTextNode(w.slice(0, at)));
        var iw = el("span", "cl-i", "\u0131");
        dot = el("span", "cl-dot");
        iw.appendChild(dot);
        word.appendChild(iw);
        word.appendChild(document.createTextNode(w.slice(at + 1)));
      } else {
        word.textContent = w;
      }
      h.appendChild(word);
      if (wi < arr.length - 1) h.appendChild(document.createTextNode(" "));
    });
    var pin = $("pinned");
    if (has(c.photo)) $("pinned-photo").appendChild(img(c.photo, "sm", "All of us together"));
    else pin.hidden = true;
    var words = h.querySelectorAll(".cl-word").length;

    function finish() { sec.classList.add("done"); }
    if (reduceMotion || !("IntersectionObserver" in window)) { sec.classList.add("go", "popped", "pinned-in"); finish(); return; }
    onceVisible(sec, function () {
      sec.classList.add("go");
      var t = words * 160 + 650;
      setTimeout(function () { if (dot) dot.classList.add("pulse"); }, t);
      setTimeout(pop, t + 550);
    }, 0.45);

    function pop() {
      if (pin.hidden) return finish();
      var pr = pin.getBoundingClientRect();
      var from = dot ? dot.getBoundingClientRect() : h.getBoundingClientRect();
      var dx = from.left + from.width / 2 - (pr.left + pr.width / 2);
      var dy = from.top + from.height / 2 - (pr.top + pr.height / 2);
      sec.classList.add("popped");
      var a = pin.animate([
        { transform: "translate(" + dx + "px," + dy + "px) scale(.03) rotate(0deg)", opacity: 1 },
        { transform: "translate(" + dx * 0.3 + "px," + (dy * 0.3 - 50) + "px) scale(.75) rotate(14deg)", offset: 0.5 },
        { transform: "translate(0,0) scale(1.07) rotate(-7deg)", offset: 0.82 },
        { transform: "translate(0,0) scale(1) rotate(-3deg)" },
      ], { duration: 1150, easing: "cubic-bezier(.25,.85,.3,1)" });
      a.onfinish = function () {
        sec.classList.add("pinned-in");
        setTimeout(function () { burst(70); finish(); }, 420);
      };
    }
  })();

  // =========================================================
  // Reveal on scroll
  // =========================================================
  var nodes = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
    nodes.forEach(function (n) { io.observe(n); });
  } else {
    nodes.forEach(function (n) { n.classList.add("in"); });
  }

  // =========================================================
  // Confetti (time-based, so slow phones don't drag it out)
  // =========================================================
  var canvas = $("confetti");
  var ctx = canvas.getContext("2d");
  var parts = [], raf = null, last = 0;
  var colors = ["#c4862a", "#e8b44c", "#22355c", "#d65a4a", "#5fa37a", "#f1dcb4", "#7a9cd6"];
  function resize() {
    var d = window.devicePixelRatio || 1;
    canvas.width = innerWidth * d;
    canvas.height = innerHeight * d;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();
  function burst(n) {
    if (reduceMotion) return;
    n = n || 160;
    for (var i = 0; i < n; i++) {
      parts.push({
        x: Math.random() * innerWidth, y: -20 - Math.random() * innerHeight * 0.6,
        w: 6 + Math.random() * 6, h: 9 + Math.random() * 8,
        vx: (Math.random() - 0.5) * 2.4, vy: 2.2 + Math.random() * 3,
        r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.2,
        s: Math.random() * Math.PI * 2, c: colors[i % colors.length],
      });
    }
    if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }
  function tick(now) {
    var k = Math.min((now - last) / 16.7, 30);
    last = now;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) { return p.y < innerHeight + 30; });
    parts.forEach(function (p) {
      p.s += 0.05 * k; p.x += (p.vx + Math.sin(p.s) * 0.6) * k; p.y += p.vy * k; p.r += p.vr * k;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.r);
      ctx.fillStyle = p.c;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.s)));
      ctx.restore();
    });
    if (parts.length) raf = requestAnimationFrame(tick);
    else { ctx.clearRect(0, 0, innerWidth, innerHeight); raf = null; }
  }
  window.addEventListener("load", function () { setTimeout(function () { burst(180); }, 900); });
})();
