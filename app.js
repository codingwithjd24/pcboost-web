(function () {
  var c = window.PCBOOST || {};
  var url = c.checkout && c.checkout[c.mode];
  document.querySelectorAll("[data-buy]").forEach(function (a) { if (url) a.href = url; });
  document.querySelectorAll("[data-download]").forEach(function (a) { if (c.downloadUrl) { a.href = c.downloadUrl; a.setAttribute("download", ""); } });
})();
