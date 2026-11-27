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
  };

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
  function fmt(s) {
    if (!isFinite(s)) return "";
    s = Math.round(s);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  // Normalise ["id", {photo, caption}] into [{id, caption}]
  function items(list) {
    return (list || []).map(function (p) {
      return typeof p === "string" ? { id: p, caption: "" } : { id: p.photo, caption: p.caption || p.when || "" };
    }).filter(function (p) { return has(p.id); });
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

  if (has(S.pageTitle)) document.title = S.pageTitle;

  // ---------- Lightbox (with prev/next + swipe) ----------
  var lb = $("lightbox"), lbImg = $("lb-img"), group = [], gi = 0, lastFocus = null;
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
    group = list; gi = index; lastFocus = document.activeElement;
    showLB();
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    $("lb-close").focus();
  }
  function closeLB() {
    lb.hidden = true;
    document.body.style.overflow = "";
    lbImg.removeAttribute("src");
    if (lastFocus) lastFocus.focus();
  }
  function step(n) { gi = (gi + n + group.length) % group.length; showLB(); }
  $("lb-close").addEventListener("click", closeLB);
  $("lb-prev").addEventListener("click", function () { step(-1); });
  $("lb-next").addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target === lbImg) closeLB(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLB();
    else if (e.key === "ArrowLeft") step(-1);
    else if (e.key === "ArrowRight") step(1);
  });
  var tx = null;
  lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tx == null || group.length < 2) return;
    var dx = e.changedTouches[0].clientX - tx;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    tx = null;
  });
  function clickable(node, list, index) {
    node.tabIndex = 0;
    node.setAttribute("role", "button");
    node.setAttribute("aria-label", "View photo" + (list[index].caption ? ": " + list[index].caption : ""));
    node.addEventListener("click", function () { openLB(list, index); });
    node.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLB(list, index); }
    });
  }

  // ---------- Hero + "50" mosaic ----------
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

  // ---------- 1. Timeline ----------
  var journey = items(S.journey);
  (S.journey || []).forEach(function (item, i) {
    var li = el("li", "tl-item reveal");
    var fig = el("figure", "tl-card");
    var ph = el("div", "photo");
    ph.appendChild(img(item.photo, "sm", item.caption));
    clickable(ph, journey, i);
    fig.appendChild(ph);
    var cap = el("figcaption");
    cap.appendChild(el("span", "tl-when", item.when));
    if (has(item.caption)) cap.appendChild(el("p", null, item.caption));
    fig.appendChild(cap);
    li.appendChild(el("span", "tl-dot"));
    li.appendChild(fig);
    $("timeline-list").appendChild(li);
  });
  if (!journey.length) $("journey").hidden = true;

  // ---------- Voice players (only one sound at a time) ----------
  var allAudio = [];
  function newAudio() {
    var a = document.createElement("audio");
    a.preload = "metadata";
    document.body.appendChild(a);
    allAudio.push(a);
    return a;
  }
  document.addEventListener("play", function (e) {
    allAudio.forEach(function (a) { if (a !== e.target) a.pause(); });
  }, true);

  function voicePlayer(src, label) {
    var wrap = el("div", "voice");
    var btn = el("button", "voice-btn");
    btn.type = "button";
    btn.innerHTML = ICON.play;
    btn.setAttribute("aria-label", "Play " + label);
    var meta = el("div", "voice-meta");
    meta.appendChild(el("span", "voice-label", label));
    var bar = el("span", "voice-bar"), fill = el("span");
    bar.appendChild(fill);
    meta.appendChild(bar);
    var time = el("span", "voice-time", "");
    meta.appendChild(time);
    wrap.appendChild(btn);
    wrap.appendChild(meta);
    if (!has(src)) {
      wrap.classList.add("pending");
      btn.disabled = true;
      time.textContent = "Voice note coming soon";
      return wrap;
    }
    var a = newAudio();
    a.src = src;
    btn.addEventListener("click", function () { if (a.paused) a.play(); else a.pause(); });
    a.addEventListener("play", function () { wrap.classList.add("playing"); btn.innerHTML = ICON.pause; btn.setAttribute("aria-label", "Pause"); });
    function stop() { wrap.classList.remove("playing"); btn.innerHTML = ICON.play; btn.setAttribute("aria-label", "Play " + label); }
    a.addEventListener("pause", stop);
    a.addEventListener("ended", function () { stop(); fill.style.width = "0"; a.currentTime = 0; });
    a.addEventListener("loadedmetadata", function () { time.textContent = fmt(a.duration); });
    a.addEventListener("timeupdate", function () {
      if (a.duration) fill.style.width = (a.currentTime / a.duration * 100) + "%";
      time.textContent = fmt(a.currentTime) + " / " + fmt(a.duration);
    });
    a.addEventListener("error", function () { wrap.classList.add("pending"); btn.disabled = true; time.textContent = "Couldn't load this one"; });
    return wrap;
  }

  // ---------- 2. Mom & Dad ----------
  var mom = S.mom || {};
  var momList = items([{ photo: mom.feature, caption: mom.featureCaption }].concat(mom.photos || []));
  if (momList.length) {
    var feat = $("mom-feature");
    feat.appendChild(img(momList[0].id, "lg", momList[0].caption));
    if (has(mom.featureCaption)) feat.appendChild(el("figcaption", null, mom.featureCaption));
    clickable(feat, momList, 0);
    momList.slice(1).forEach(function (p, i) {
      var t = el("div", "sq");
      t.appendChild(img(p.id, "sm", p.caption));
      t.classList.add("reveal");
      clickable(t, momList, i + 1);
      $("mom-grid").appendChild(t);
    });
    $("mom-text").textContent = mom.message || "";
    $("mom-from").textContent = has(mom.from) ? "— " + mom.from : "";
    $("mom-voice").appendChild(voicePlayer(mom.audio, "Listen to " + (mom.from || "Mom")));
  } else {
    $("mom").hidden = true;
  }

  // ---------- 3. Me & Dad ----------
  (S.kids || []).forEach(function (k) {
    var card = el("article", "kid reveal");
    var list = items(k.photos);
    var strip = el("div", "kid-strip");
    list.forEach(function (p, i) {
      var f = el("div", "kid-photo");
      f.appendChild(img(p.id, "sm", ""));
      clickable(f, list, i);
      strip.appendChild(f);
    });
    card.appendChild(strip);
    var body = el("div", "kid-body");
    body.appendChild(el("h3", "kid-name", k.name));
    if (has(k.message)) body.appendChild(el("p", "kid-msg", k.message));
    body.appendChild(voicePlayer(k.audio, "Listen to " + k.name));
    card.appendChild(body);
    $("kids-list").appendChild(card);
  });
  if (!$("kids-list").children.length) $("kids").hidden = true;

  // ---------- 4. Jukebox ----------
  (function jukebox() {
    var list = (S.voices || []).filter(function (v) { return has(v.audio); });
    if (!list.length) { $("voices").hidden = true; return; }
    var a = newAudio();
    var order = [], pos = -1, cur = -1, played = {};
    var playBtn = $("jb-play"), nextBtn = $("jb-next"), chips = [];
    playBtn.innerHTML = ICON.play;
    nextBtn.innerHTML = ICON.next;

    function initials(name) {
      return name.split(/\s+/).filter(Boolean).slice(0, 2).map(function (w) { return w[0].toUpperCase(); }).join("");
    }
    list.forEach(function (v, i) {
      var li = el("li");
      var b = el("button", "jb-chip");
      b.type = "button";
      b.appendChild(el("span", "jb-chip-name", v.from));
      if (has(v.relation)) b.appendChild(el("span", "jb-chip-rel", v.relation));
      b.addEventListener("click", function () { playAt(i); });
      li.appendChild(b);
      $("jb-list").appendChild(li);
      chips.push(b);
    });
    $("jb-state").textContent = list.length + " voices · random order";

    function playAt(i) {
      cur = i;
      played[i] = true;
      var v = list[i];
      a.src = v.audio;
      a.play();
      $("jb-name").textContent = v.from;
      $("jb-rel").textContent = v.relation || "";
      $("jb-initials").textContent = initials(v.from) || "♫";
      $("jb-state").textContent = "Now playing";
      chips.forEach(function (c, j) { c.classList.toggle("current", j === i); c.classList.toggle("done", !!played[j] && j !== i); });
    }
    function next() {
      if (!order.length) { order = shuffle(list.map(function (_, i) { return i; })); pos = -1; }
      while (++pos < order.length) {
        if (!played[order[pos]]) { playAt(order[pos]); return; }
      }
      finished();
    }
    function finished() {
      cur = -1; order = []; played = {};
      $("jb-name").textContent = "That's everyone!";
      $("jb-rel").textContent = "Press play to hear them all again.";
      $("jb-initials").textContent = "♥";
      $("jb-state").textContent = "All " + list.length + " played";
      $("jb-fill").style.width = "0";
      chips.forEach(function (c) { c.classList.remove("current"); c.classList.add("done"); });
    }
    playBtn.addEventListener("click", function () {
      if (cur === -1) { chips.forEach(function (c) { c.classList.remove("done"); }); next(); }
      else if (a.paused) a.play();
      else a.pause();
    });
    nextBtn.addEventListener("click", next);
    a.addEventListener("play", function () { $("jukebox").classList.add("playing"); playBtn.innerHTML = ICON.pause; playBtn.setAttribute("aria-label", "Pause"); });
    a.addEventListener("pause", function () { $("jukebox").classList.remove("playing"); playBtn.innerHTML = ICON.play; playBtn.setAttribute("aria-label", "Play"); });
    a.addEventListener("ended", function () { setTimeout(next, 700); });
    a.addEventListener("error", function () { if (cur !== -1) setTimeout(next, 300); });
    a.addEventListener("timeupdate", function () { if (a.duration) $("jb-fill").style.width = (a.currentTime / a.duration * 100) + "%"; });
  })();

  // ---------- 5 & 6. Galleries ----------
  function gallery(gridId, sectionId, ids) {
    var list = items(ids);
    list.forEach(function (p, i) {
      var f = el("div", "g-item reveal");
      f.appendChild(img(p.id, "sm", ""));
      clickable(f, list, i);
      $(gridId).appendChild(f);
    });
    if (!list.length) $(sectionId).hidden = true;
  }
  gallery("family-grid", "family", S.family);
  gallery("friends-grid", "friends", S.friends);

  // ---------- 7. Flip cards ----------
  (S.loves || []).forEach(function (l, i) {
    var b = el("button", "flip reveal");
    b.type = "button";
    b.setAttribute("aria-pressed", "false");
    var inner = el("span", "flip-inner");
    var front = el("span", "flip-face flip-front");
    front.appendChild(el("span", "flip-num", String(i + 1).padStart(2, "0")));
    front.appendChild(el("span", "flip-title", l.front));
    front.appendChild(el("span", "flip-hint", "tap"));
    inner.appendChild(front);
    inner.appendChild(el("span", "flip-face flip-back", l.back));
    b.appendChild(inner);
    b.addEventListener("click", function () {
      var on = b.classList.toggle("flipped");
      b.setAttribute("aria-pressed", String(on));
    });
    $("loves-list").appendChild(b);
  });
  if (!$("loves-list").children.length) $("loves").hidden = true;

  // ---------- Gift ----------
  var g = S.gift || {};
  if (g.enabled) {
    $("gift-teaser").textContent = g.teaser || "One more thing…";
    $("gift-box").addEventListener("click", function () {
      var section = $("gift");
      if (section.classList.contains("opened")) return;
      section.classList.add("opened");
      $("gift-reveal").textContent = g.reveal || "";
      $("gift-box").setAttribute("aria-label", "Gift opened");
      burst(200);
    });
  } else {
    $("gift").hidden = true;
  }

  // ---------- Closing ----------
  var c = S.closing || {};
  $("closing-heading").textContent = c.heading || "";
  $("closing-text").textContent = c.text || "";
  $("closing-sign").textContent = c.signOff || "";
  if (has(c.photo)) {
    $("closing").style.backgroundImage =
      "linear-gradient(rgba(20,30,55,.78), rgba(20,30,55,.9)), url(" + PATH.lg + c.photo + ".jpg)";
  }
  $("celebrate").addEventListener("click", function () { burst(220); });

  // ---------- Reveal on scroll ----------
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

  // ---------- Confetti ----------
  var canvas = $("confetti");
  var ctx = canvas.getContext("2d");
  var parts = [], raf = null;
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
  var last = 0;
  function tick(now) {
    // Move by elapsed time (in 60fps "frames") so slow devices don't stretch the animation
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
