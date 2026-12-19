(function () {
  var c = window.PCBOOST || {};
  document.querySelectorAll("[data-buy]").forEach(function (a) { if (c.checkoutUrl) a.href = c.checkoutUrl; });
  document.querySelectorAll("[data-download]").forEach(function (a) { if (c.downloadUrl) { a.href = c.downloadUrl; a.setAttribute("download", ""); } });
})();
