/* =========================================================
   ENGLISH TRANSLATION – edit the English wording here.
   The Kannada wording stays in index.html (it is the default).
   Each key matches a data-i18n="..." attribute in index.html.
   Open the page with ?lang=en to share a link that starts in English.
   ========================================================= */
window.I18N_EN = {
  pageTitle: "Abhishek ❤ Shubha | Wedding Invitation",

  // Intro & navigation
  openerKicker: "Wedding Invitation",
  openerNames: "Abhishek <span>&amp;</span> Shubha",
  navInvite: "Invitation", navEvents: "Ceremonies", navVenue: "Venue", navFamily: "Family",

  // Hero
  prasanna1: "|| Sri Kuladevata Prasanna ||",
  prasanna2: "|| Sri Gopalakrishna Prasanna ||",
  heroKicker: "The Wedding of",
  groomName: "Abhishek",
  brideName: "Shubha",
  heroMeta: "Wednesday · Dhaara Muhurtha at 8:00 AM",
  heroPlace: "Sri Panchadurga Parameshwari Temple, Kakyapadavu",
  days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds",
  countdownDone: "The auspicious moment has arrived – thank you for your blessings",
  scrollCue: "Read the invitation",

  // Invitation
  secInvite: "The Invitation",
  salutation: "Dear Loved Ones,",
  verse1:
    "With the blessings of our elders,<br>" +
    "lighting a lamp of joy for my beautiful life<br>" +
    "and my sweetest feelings, she comes<br>" +
    "as the light of my life –",
  bride: "Chi. Sow. Shubha",
  verse2:
    "At this nectar-filled, auspicious moment<br>" +
    "when I accept her as my life partner,<br>" +
    "we warmly invite you to grace the occasion<br>" +
    "and bless us with your good wishes.<br>" +
    "Eagerly awaiting your presence,",
  groom: "Abhishek",
  groomPlace: "Vidyapura, Tekkaru",

  // Ceremonies
  secEvents: "Ceremonies",
  ev1Period: "AM", ev1Title: "Dibbana Departs", ev1Sub: "The wedding procession sets out",
  ev1Time: "Wednesday, 23-12-2026",
  ev2Period: "AM", ev2Title: "Dhaara Muhurtha", ev2Sub: "The auspicious wedding moment",
  ev2Time: "Wednesday, 23-12-2026",
  ev3Period: "Noon", ev3Title: "Reception Feast", ev3Sub: "Wedding lunch with family and friends",
  ev3Time: "Sunday, 27-12-2026",
  ev3Place: "Suvarna Sabhabhavana, Kakyapadavu",

  // Venues
  venueTitle: "Venues &amp; Directions",
  venue1Event: "Dibbana · Dhaara Muhurtha",
  venue1Name: "Sri Panchadurga Parameshwari Temple, Kakyapadavu",
  venue1Addr: '<span class="ph">[Full address / PIN code]</span>',
  venue1When: "Wednesday, 23-12-2026",
  venue2Event: "Reception Feast",
  venue2Name: "Suvarna Sabhabhavana, Kakyapadavu",
  venue2Addr: '<span class="ph">[Full address / PIN code]</span>',
  venue2When: "Sunday, 27-12-2026",
  mapBtn: "Get directions",

  // Family
  coupleTitle: "The Bride &amp; Groom",
  groomRole: "Groom",
  brideRole: "Bride",
  bridePlace: '<span class="ph">[Bride\'s home town]</span>',
  groomParents: 'Son of<br>Sri <span class="ph">[Groom\'s father\'s name]</span><br>&amp; Smt. <span class="ph">[Groom\'s mother\'s name]</span>',
  brideParents: 'Daughter of<br>Sri <span class="ph">[Bride\'s father\'s name]</span><br>&amp; Smt. <span class="ph">[Bride\'s mother\'s name]</span>',

  // Closing & sharing
  blessing: "‘Your blessings are our only gift’",
  shareTitle: "Share the invitation",
  waBtn: "Send on WhatsApp",
  copyLink: "Copy link",
  copied: "Link copied ✓",
  dockMap: "Directions",
  dockShare: "Share",
  footerNames: "Abhishek &amp; Shubha · 23-12-2026",

  shareText:
    "🙏 Wedding Invitation 🙏\n" +
    "Chi. Sow. Shubha & Abhishek\n" +
    "Dhaara Muhurtha: Wednesday, 23-12-2026, 8:00 AM\n" +
    "Venue: Sri Panchadurga Parameshwari Temple, Kakyapadavu\n" +
    "‘Your blessings are our only gift’\n"
};

/* ---------- Language switching (no need to edit below) ---------- */
(function () {
  "use strict";
  var EN = window.I18N_EN;
  var KN = { pageTitle: document.title, copied: "ನಕಲಿಸಲಾಗಿದೆ ✓" };
  var nodes = document.querySelectorAll("[data-i18n]");
  nodes.forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in KN)) KN[k] = el.innerHTML;   // remember the Kannada original
  });

  var api = window.I18N = {
    lang: "kn",
    t: function (key) { var d = api.lang === "en" ? EN : KN; return d[key] != null ? d[key] : KN[key]; },
    set: function (lang) {
      api.lang = lang === "en" ? "en" : "kn";
      var dict = api.lang === "en" ? EN : KN;
      nodes.forEach(function (el) {
        var k = el.getAttribute("data-i18n");
        if (dict[k] != null) el.innerHTML = dict[k];
      });
      document.documentElement.lang = api.lang;
      document.title = dict.pageTitle;
      document.querySelectorAll(".lang__btn").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === api.lang));
      });
      try { localStorage.setItem("invite-lang", api.lang); } catch (e) {}
      document.dispatchEvent(new CustomEvent("langchange", { detail: api.lang }));
    }
  };

  var start = "kn";
  var q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "kn") start = q;
  else { try { start = localStorage.getItem("invite-lang") || "kn"; } catch (e) {} }

  document.querySelectorAll(".lang__btn").forEach(function (b) {
    b.addEventListener("click", function () { api.set(b.getAttribute("data-lang")); });
  });
  api.set(start);
})();
