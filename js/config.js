/* =========================================================
   EDIT HERE – settings used by the website's scripts.
   (All invitation wording lives directly in index.html.)
   ========================================================= */
window.INVITE = {
  // Countdown target: Dhaara Muhurtha, 23-12-2026, 8:00 AM IST
  countdownTo: "2026-12-23T08:00:00+05:30",
  countdownDoneText: "ಶುಭ ಮುಹೂರ್ತ ಸಂಪನ್ನವಾಯಿತು – ನಿಮ್ಮ ಆಶೀರ್ವಾದ ಸದಾ ಇರಲಿ",

  // Google Maps links. Replace "url" with the exact pin link
  // (Google Maps → Share → Copy link). If "url" is empty, a search
  // for "query" is opened instead.
  maps: {
    temple: { url: "", query: "Sri Panchadurga Parameshwari Temple, Kakyapadavu" },
    hall:   { url: "", query: "Suvarna Sabhabhavana, Kakyapadavu" }
  },

  // WhatsApp share message. The page link is added at the end.
  // Leave siteUrl empty to use the address the page is opened from.
  siteUrl: "",
  shareText:
    "🙏 ಶುಭ ವಿವಾಹ ಆಮಂತ್ರಣ 🙏\n" +
    "ಚಿ|| ಸೌ|| ಶುಭ ❖ ಅಭಿಷೇಕ್\n" +
    "ಧಾರಾ ಮುಹೂರ್ತ: ತಾ. 23-12-2026, ಬುಧವಾರ ದಿವಾ ಗಂಟೆ 8-00ಕ್ಕೆ\n" +
    "ಸ್ಥಳ: ಶ್ರೀ ಪಂಚದುರ್ಗಾಪರಮೇಶ್ವರಿ ದೇವಸ್ಥಾನ, ಕಕ್ಯಪದವು\n" +
    "‘ಆಶೀರ್ವಾದವೇ ಉಡುಗೊರೆ’\n",

  // Show the opening doors only once per visit (true) or every reload (false)
  openOncePerSession: true
};
