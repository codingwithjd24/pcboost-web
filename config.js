// Links used by the Buy and Download buttons. Change "mode" to "test" to try test purchases. Push to redeploy.
window.PCBOOST = {
  mode: "live",
  checkout: {
    live: "https://checkout.dodopayments.com/buy/pdt_0NuPoq76Bu0jUzkpjo5b9?quantity=1",
    test: "https://test.checkout.dodopayments.com/buy/pdt_0NuPk9nkbV2JSjozwEtTI?quantity=1",
  },
  // Latest GitHub Release of this repo. The file must be named PCBoost-Setup.exe.
  downloadUrl: "https://github.com/codingwithjd24/pcboost-web/releases/latest/download/PCBoost-Setup.exe",
  // Analytics (Umami Cloud, free, no cookies). Paste your Website ID here; leave empty to switch analytics off.
  analytics: { websiteId: "d626a1b1-bb40-4f44-9e42-bc69e611bec4", src: "https://cloud.umami.is/script.js" },
  email: "codingwithjd24@gmail.com",
};
