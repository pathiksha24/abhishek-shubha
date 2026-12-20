/* Kannada Wedding Invitation – behaviour
   Opening doors · scroll reveal · countdown · maps · sharing · gold particles */
(function () {
  "use strict";

  var cfg = window.INVITE || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;

  /* ---------- Opening doors ---------- */
  var opener = document.getElementById("opener");
  var openBtn = document.getElementById("openBtn");
  var seen = false;
  try { seen = cfg.openOncePerSession && sessionStorage.getItem("invite-opened") === "1"; } catch (e) {}

  function reveal() {
    body.classList.remove("is-locked");
    body.classList.add("is-ready");
  }
  function openInvite() {
    try { sessionStorage.setItem("invite-opened", "1"); } catch (e) {}
    if (reduceMotion) { opener.classList.add("is-gone"); reveal(); return; }
    opener.classList.add("is-open");
    setTimeout(reveal, 500);
    setTimeout(function () { opener.classList.add("is-gone"); }, 1700);
  }
  if (seen) { opener.classList.add("is-gone"); reveal(); }
  else {
    openBtn.addEventListener("click", openInvite);
    openBtn.focus({ preventScroll: true });
  }

  /* ---------- Scroll reveal ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Countdown ---------- */
  var target = new Date(cfg.countdownTo || "2026-12-23T08:00:00+05:30").getTime();
  var cdBox = document.getElementById("countdown");
  var cdDone = document.getElementById("countdownDone");
  var units = {};
  ["d", "h", "m", "s"].forEach(function (u) { units[u] = cdBox.querySelector('[data-unit="' + u + '"]'); });
  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      cdBox.hidden = true;
      cdDone.hidden = false;
      cdDone.textContent = (window.I18N && window.I18N.lang === "en") ? window.I18N.t("countdownDone") : (cfg.countdownDoneText || "");
      return false;
    }
    var s = Math.floor(diff / 1000);
    units.d.textContent = pad(Math.floor(s / 86400));
    units.h.textContent = pad(Math.floor(s % 86400 / 3600));
    units.m.textContent = pad(Math.floor(s % 3600 / 60));
    units.s.textContent = pad(s % 60);
    return true;
  }
  if (tick()) {
    var timer = setInterval(function () { if (!tick()) clearInterval(timer); }, 1000);
  }

  /* ---------- Google Maps links ---------- */
  var maps = cfg.maps || {};
  document.querySelectorAll("[data-map]").forEach(function (a) {
    var m = maps[a.getAttribute("data-map")];
    if (!m) return;
    a.href = m.url || "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(m.query);
  });

  /* ---------- Sharing ---------- */
  var pageUrl = cfg.siteUrl || location.href.split("#")[0].split("?")[0];
  var i18n = window.I18N || { lang: "kn", t: function () { return null; } };
  function updateShare() {
    var text = i18n.lang === "en" ? i18n.t("shareText") : cfg.shareText;
    var url = i18n.lang === "en" ? pageUrl.split("?")[0] + "?lang=en" : pageUrl;
    document.getElementById("waShare").href = "https://wa.me/?text=" + encodeURIComponent((text || "") + url);
  }
  updateShare();
  document.addEventListener("langchange", function () {
    updateShare();
    if (!cdDone.hidden) tick();
  });

  var copyBtn = document.getElementById("copyLink");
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

  /* ---------- Gold particles & drifting petals ---------- */
  var canvas = document.getElementById("particles");
  if (reduceMotion || !canvas.getContext) { canvas.remove(); return; }
  var ctx = canvas.getContext("2d");
  var W, H, dpr, dots = [], petals = [], running = true;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function makeDot(anywhere) {
    return { x: rand(0, W), y: anywhere ? rand(0, H) : H + 10, r: rand(.6, 2.1), vy: rand(.15, .45), vx: rand(-.12, .12), tw: rand(0, 6.28), ts: rand(.01, .03) };
  }
  function makePetal(anywhere) {
    return { x: rand(0, W), y: anywhere ? rand(-H, H) : -20, s: rand(5, 9), vy: rand(.35, .7), sway: rand(0, 6.28), rot: rand(0, 6.28), vr: rand(-.01, .01),
             c: Math.random() < .5 ? "rgba(242,140,40,.75)" : "rgba(214,40,46,.7)" };
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var nDots = Math.min(55, Math.round(W * H / 22000));
    var nPetals = W < 600 ? 4 : 7;
    dots = []; petals = [];
    for (var i = 0; i < nDots; i++) dots.push(makeDot(true));
    for (var j = 0; j < nPetals; j++) petals.push(makePetal(true));
  }
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (var i = 0; i < dots.length; i++) {
      var p = dots[i];
      p.y -= p.vy; p.x += p.vx; p.tw += p.ts;
      if (p.y < -10) dots[i] = p = makeDot(false);
      var a = .35 + .45 * Math.sin(p.tw);
      ctx.beginPath();
      ctx.fillStyle = "rgba(255,214,120," + a.toFixed(3) + ")";
      ctx.shadowColor = "rgba(255,200,90,.9)";
      ctx.shadowBlur = 6;
      ctx.arc(p.x, p.y, p.r, 0, 6.283);
      ctx.fill();
    }
    ctx.shadowBlur = 0;
    for (var k = 0; k < petals.length; k++) {
      var q = petals[k];
      q.y += q.vy; q.sway += .012; q.rot += q.vr;
      var x = q.x + Math.sin(q.sway) * 18;
      if (q.y > H + 20) petals[k] = makePetal(false);
      ctx.save();
      ctx.translate(x, q.y); ctx.rotate(q.rot + Math.sin(q.sway) * .6);
      ctx.fillStyle = q.c;
      ctx.beginPath(); ctx.ellipse(0, 0, q.s * .55, q.s, 0, 0, 6.283); ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  resize();
  var rt;
  window.addEventListener("resize", function () { clearTimeout(rt); rt = setTimeout(resize, 200); });
  document.addEventListener("visibilitychange", function () {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });
  requestAnimationFrame(frame);
})();
