(function () {
  var a = (window.PCBOOST || {}).analytics || {};
  if (!a.websiteId) return;                                   // off until a Website ID is set
  if (navigator.doNotTrack === "1") return;                   // respect Do Not Track
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return; // never count local testing
  var s = document.createElement("script");
  s.defer = true; s.src = a.src; s.setAttribute("data-website-id", a.websiteId);
  document.head.appendChild(s);
})();
