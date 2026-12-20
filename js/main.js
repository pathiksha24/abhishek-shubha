/* Kannada Wedding Invitation – behaviour
   Intro · nav & dock · scroll reveal · countdown · maps · sharing · gold dust */
(function () {
  "use strict";

  var cfg = window.INVITE || {};
  var i18n = window.I18N || { lang: "kn", t: function () { return null; } };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- Intro splash ---------- */
  var intro = $("intro");
  var seen = false;
  try { seen = cfg.openOncePerSession && sessionStorage.getItem("invite-opened") === "1"; } catch (e) {}
  function ready() { body.classList.remove("is-intro"); body.classList.add("is-ready"); }
  function endIntro() {
    if (intro.classList.contains("is-done")) return;
    try { sessionStorage.setItem("invite-opened", "1"); } catch (e) {}
    intro.classList.add("is-done");
    ready();
  }
  if (seen || reduceMotion) { intro.classList.add("is-done"); ready(); }
  else {
    body.classList.add("is-intro");
    intro.addEventListener("click", endIntro);
    setTimeout(endIntro, 3000);
  }

  /* ---------- Nav background & mobile dock ---------- */
  var nav = $("nav"), dock = $("dock"), hero = document.querySelector(".hero");
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    dock.classList.toggle("is-visible", y > hero.offsetHeight * 0.6);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveal ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Countdown ---------- */
  var target = new Date(cfg.countdownTo || "2026-12-23T08:00:00+05:30").getTime();
  var cdBox = $("countdown"), cdDone = $("countdownDone"), units = {};
  ["d", "h", "m", "s"].forEach(function (u) { units[u] = cdBox.querySelector('[data-unit="' + u + '"]'); });
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      cdBox.hidden = true;
      cdDone.hidden = false;
      cdDone.textContent = i18n.lang === "en" ? i18n.t("countdownDone") : (cfg.countdownDoneText || "");
      return false;
    }
    var s = Math.floor(diff / 1000);
    units.d.textContent = pad(Math.floor(s / 86400));
    units.h.textContent = pad(Math.floor(s % 86400 / 3600));
    units.m.textContent = pad(Math.floor(s % 3600 / 60));
    units.s.textContent = pad(s % 60);
    return true;
  }
  if (tick()) { var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000); }

  /* ---------- Google Maps ---------- */
  var maps = cfg.maps || {};
  function mapLink(m) { return m.url || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m.query); }
  document.querySelectorAll("[data-map]").forEach(function (a) {
    var m = maps[a.getAttribute("data-map")];
    if (m) a.href = mapLink(m);
  });
  var embed = $("mapEmbed");
  if (embed && maps.temple) {
    embed.src = "https://maps.google.com/maps?q=" + encodeURIComponent(maps.temple.embedQuery || maps.temple.query) + "&z=14&output=embed";
  }

  /* ---------- Sharing ---------- */
  var pageUrl = cfg.siteUrl || location.href.split("#")[0].split("?")[0];
  function updateShare() {
    var en = i18n.lang === "en";
    var text = en ? i18n.t("shareText") : cfg.shareText;
    var url = en ? pageUrl + "?lang=en" : pageUrl;
    var href = "https://wa.me/?text=" + encodeURIComponent((text || "") + url);
    $("waShare").href = href;
    $("waShareDock").href = href;
  }
  updateShare();
  document.addEventListener("langchange", function () { updateShare(); if (!cdDone.hidden) tick(); });

  var copyBtn = $("copyLink");
  copyBtn.addEventListener("click", function () {
    var label = copyBtn.querySelector("span");
    function done() {
      label.textContent = i18n.t("copied");
      setTimeout(function () { label.innerHTML = i18n.t("copyLink"); }, 2000);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(pageUrl).then(done, function () { window.prompt("Copy link:", pageUrl); });
    } else {
      window.prompt("Copy link:", pageUrl);
    }
  });

  /* ---------- Gold dust in the hero ---------- */
  var canvas = $("particles");
  if (reduceMotion || !canvas.getContext) { canvas.remove(); return; }
  var ctx = canvas.getContext("2d"), W, H, dots = [], visible = true;
  function rand(a, b) { return a + Math.random() * (b - a); }
  function dot(any) { return { x: rand(0, W), y: any ? rand(0, H) : H + 6, r: rand(.5, 1.6), vy: rand(.12, .35), tw: rand(0, 6.28), ts: rand(.008, .02) }; }
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.offsetWidth; H = hero.offsetHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    dots = [];
    for (var i = 0, n = Math.min(40, Math.round(W * H / 30000)); i < n; i++) dots.push(dot(true));
  }
  function frame() {
    if (!visible) return;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < dots.length; i++) {
      var p = dots[i];
      p.y -= p.vy; p.tw += p.ts;
      if (p.y < -6) dots[i] = p = dot(false);
      ctx.beginPath();
      ctx.fillStyle = "rgba(233,214,168," + (.25 + .45 * Math.sin(p.tw)).toFixed(3) + ")";
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  resize();
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 200); });
  // Pause when the hero is off-screen or the tab is hidden
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (e) {
      var was = visible; visible = e[0].isIntersecting && !document.hidden;
      if (visible && !was) requestAnimationFrame(frame);
    }).observe(hero);
  }
  document.addEventListener("visibilitychange", function () {
    var was = visible; visible = !document.hidden;
    if (visible && !was) requestAnimationFrame(frame);
  });
  requestAnimationFrame(frame);
})();
